import "../style/Calendar.css";
import { useCallback, useMemo, useState } from "react";
import { Calendar, momentLocalizer, type View } from "react-big-calendar";
import {
    CustomAgendaEvent,
    CustomAgendaDate,
} from "../components/CustomCalendar";
import { useCreateTask, useTasks } from "../hooks/useTasks";
import type { TaskRequiredDTO } from "../model/TaskItemModel";
import CreateTaskModalComponent from "../components/CreateTaskModalComponent";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { motion } from "framer-motion";

moment.updateLocale("en", {
    months: [
        "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
        "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
    ],
    monthsShort: [
        "Oca", "Şub", "Mar", "Nis", "May", "Haz",
        "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"
    ],
    weekdays: [
        "Pazar", "Pazartesi", "Salı", "Çarşamba",
        "Perşembe", "Cuma", "Cumartesi"
    ],
    weekdaysShort: [
        "Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"
    ],
    week: {
        dow: 1
    }
});

const localizer = momentLocalizer(moment);

type CalendarEvent = {
    id: string;
    title: string;
    start: Date;
    end: Date;
    allDay: boolean;
    status: number;
};

function CalendarComponent() {
    const {
        data: tasks,
        isLoading,
        isError
    } = useTasks();
    const [showModal, setShowModal] = useState(false);
    const [selectedSlotDate, setSelectedSlotDate] = useState<{ start: Date; end: Date } | null>(null);
    const [currentDay, setCurrentDay] = useState<Date>(new Date());
    const [currentView, setCurrentView] = useState<View>("month");

    const handleViewChange = useCallback((newView: View) => { setCurrentView(newView); }, []);
    const handleNavigate = useCallback((newDay: Date) => { setCurrentDay(newDay); }, []);
    
    const events = useMemo<CalendarEvent[]>(() => {
        if (!tasks) return [];

        return tasks
            .filter(task => task.scheduledStartAt)
            .map(task => {
                const start = new Date(task.scheduledStartAt!); 
                const end = task.scheduledEndAt ? new Date(task.scheduledEndAt) : new Date(task.scheduledStartAt!);
                const hasNoTime = start.getHours() === 0 && start.getMinutes() === 0 && end.getHours() === 0 && end.getMinutes() === 0;
                
                return {
                    id: task.id,
                    title: task.title,
                    status: task.status,
                    start,
                    end,
                    allDay: hasNoTime
                };
            })
            .filter(event =>
                !isNaN(event.start.getTime()) &&
                !isNaN(event.end.getTime())
            );
    }, [tasks]);

    // const handleSelectEvent = () => {
    //     alert("Görev");
    // };

    const handleSelectSlot = (slotInfo: { start: Date; end: Date }) => {
        setSelectedSlotDate({
            start: slotInfo.start,
            end: slotInfo.end
        });
        setShowModal(true);
    };

    const createTaskMutation = useCreateTask();
    const createEvent = (data: TaskRequiredDTO) => {
        createTaskMutation.mutate(data, {
            onSuccess: () => { alert("Görev başarıyla eklendi."); setShowModal(false); },
            onError: () => { alert("Görev eklenirken bir hata oluştu."); }
        });
    };

    if (isLoading) {
        return <p>Görevler yükleniyor...</p>;
    }

    if (isError) {
        return <p>Görevler yüklenirken bir hata oluştu.</p>;
    }

    // Doğru format: Nesne dönmeli
    const eventPropGetter = (event: CalendarEvent) => {
        let className = "";
        if (event.status === 1) {
            className = "planlandi";
        }
        else if(event.status === 2){
            className = "devam-ediyor";
        }
        else if(event.status === 3){
            className = "tamamlandi";
        }
        return { className };
    };

    return (
        <motion.div style={currentView === "month" ? { height: "100vh", padding: "20px" } : { height: "200vh", padding: "20px" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
           <Calendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                titleAccessor="title"
                allDayAccessor="allDay"
                view={currentView}
                date={currentDay}
                onView={handleViewChange}
                onNavigate={handleNavigate}
                onSelectSlot={handleSelectSlot}
                eventPropGetter={eventPropGetter}
                selectable
                style={{ height: "100%" }}
                culture="tr"
                components={{
                    agenda: {
                        event: CustomAgendaEvent,
                        date: CustomAgendaDate,
                    }
                }}
                formats={{
                    timeGutterFormat: "HH:mm",
                    eventTimeRangeFormat: ({ start, end }, culture, localizer) =>
                        `${localizer!.format(start, "HH:mm", culture)} - ${localizer!.format(end, "HH:mm", culture)}`,
                    agendaTimeRangeFormat: ({ start, end }, culture, localizer) =>
                        `${localizer!.format(start, "HH:mm", culture)} - ${localizer!.format(end, "HH:mm", culture)}`,
                    dayFormat: "ddd DD",
                    dayHeaderFormat: "dddd DD MMMM",
                    monthHeaderFormat: "MMMM YYYY",
                    agendaDateFormat: "ddd DD MMM",
                }}
                messages={{
                    allDay: "Tüm gün",
                    previous: "Önceki",
                    next: "Sonraki",
                    today: "Bugün",
                    month: "Ay",
                    week: "Hafta",
                    day: "Gün",
                    agenda: "Gündem",
                    date: "Tarih",
                    time: "Saat",
                    event: "Etkinlik",
                    showMore: total => `+${total} etkinlik daha`,
                }}
            />
            <CreateTaskModalComponent
                isModalOpen={showModal}
                onClose={() => setShowModal(false)}
                handleSubmit={createEvent}
                selectedDateDatas={selectedSlotDate}
            />
        </motion.div>
    );
}

export default CalendarComponent;