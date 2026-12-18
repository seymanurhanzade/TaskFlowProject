import type { EventProps } from "react-big-calendar";

interface TaskEvents {
    id: string;
    title: string;
    start: Date;
    end: Date;
    allDay?: boolean;
    status: number;
}

function CustomAgendaEvent({event}: EventProps<TaskEvents>) {
     return (
         
         <div className="agenda-event-title">{event.title}</div>

     )
}

function CustomAgendaDate({ label }: { label: string }) {
    return (
        <span className="agenda-date-label">{label}</span>
    );
}

function CustomDayEvent({event}: EventProps<TaskEvents>){
    return (
       <div className="rbc-event-content">
           <div className="rbc-event-content-d-flex">
               <div className="rbc-event-content-title ">{event.title}</div>
                <div className="rbc-event-content-title ">
                    ...
                </div>
           </div>
       </div> 
    )
}

export {CustomAgendaDate, CustomAgendaEvent, CustomDayEvent};