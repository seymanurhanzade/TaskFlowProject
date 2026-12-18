import { Pie, PieChart, Tooltip } from 'recharts';
import { useTasks } from '../hooks/useTasks';

// #region Sample data


// #endregion
export default function DoughnutChart({
  isAnimationActive,
  defaultIndex,
}: {
  isAnimationActive?: boolean;
  defaultIndex?: number;
}) {
    const {data: tasks} =useTasks();
const data01 = tasks ? [
  { name: 'Tamamlananlar', value:tasks.filter(task => task.status ===3).length, label:`${tasks.filter(task => task.status ===3).length} tamamlanan`},
  { name: 'Devam Edenler', value:tasks.filter(task => task.status ===2).length, label:`${tasks.filter(task => task.status ===3).length} tamamlanan` },
  { name: 'Planlananlar', value:tasks.filter(task => task.status ===1).length, label:`${tasks.filter(task => task.status ===3).length} tamamlanan` }
]: [];
  return (
        <PieChart
      style={{ width: '100%', height: '100%', maxWidth: '300px', maxHeight: '50vh', aspectRatio: 1 }}
      responsive
    >

      <Pie
        data={data01}
        dataKey="value"
        cx="50%"
        cy="50%"
        innerRadius="30%"
        outerRadius="60%"
        fill="#6d3dd1"
        stroke="white"
        label
        isAnimationActive={isAnimationActive}
      />
      <Tooltip defaultIndex={defaultIndex} />
    </PieChart>
  );
}