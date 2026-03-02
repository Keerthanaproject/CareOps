import { Card } from './ui/card';
import { PatientRecord } from '../utils/mockData';

interface WorkloadHeatmapProps {
  data: PatientRecord[];
}

const wards = ['Cardiology', 'Ortho', 'Pediatrics', 'ICU', 'Emergency', 'Neurology', 'Gynecology'];
const shifts = ['Day', 'Night'];

export function WorkloadHeatmap({ data }: WorkloadHeatmapProps) {
  // Calculate workload distribution
  const workloadMap: { [key: string]: number } = {};
  
  wards.forEach(ward => {
    shifts.forEach(shift => {
      const key = `${ward}-${shift}`;
      workloadMap[key] = data.filter(
        record => record.department === ward && record.shift === shift
      ).length;
    });
  });

  const maxWorkload = Math.max(...Object.values(workloadMap), 1);

  const getColor = (count: number) => {
    const intensity = count / maxWorkload;
    if (intensity === 0) return 'bg-gray-100';
    if (intensity < 0.25) return 'bg-blue-200';
    if (intensity < 0.5) return 'bg-blue-300';
    if (intensity < 0.75) return 'bg-blue-400';
    return 'bg-blue-600';
  };

  return (
    <Card className="p-6" style={{ backgroundColor: '#fefae0' }}>
      <h3 className="text-lg font-semibold mb-4 text-gray-900">Workload Distribution by Ward & Shift</h3>
      <div className="space-y-2">
        <div className="grid grid-cols-3 gap-2 mb-2">
          <div className="text-sm font-medium text-gray-600">Ward</div>
          <div className="text-sm font-medium text-gray-600 text-center">Day Shift</div>
          <div className="text-sm font-medium text-gray-600 text-center">Night Shift</div>
        </div>
        {wards.map(ward => (
          <div key={ward} className="grid grid-cols-3 gap-2 items-center">
            <div className="text-sm text-gray-700">{ward}</div>
            {shifts.map(shift => {
              const count = workloadMap[`${ward}-${shift}`];
              return (
                <div
                  key={shift}
                  className={`${getColor(count)} rounded p-3 text-center transition-all hover:scale-105`}
                >
                  <span className={`text-sm font-medium ${count > maxWorkload * 0.5 ? 'text-white' : 'text-gray-900'}`}>
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
        <span>Low</span>
        <div className="flex gap-1">
          <div className="w-4 h-4 bg-gray-100 rounded"></div>
          <div className="w-4 h-4 bg-blue-200 rounded"></div>
          <div className="w-4 h-4 bg-blue-300 rounded"></div>
          <div className="w-4 h-4 bg-blue-400 rounded"></div>
          <div className="w-4 h-4 bg-blue-600 rounded"></div>
        </div>
        <span>High</span>
      </div>
    </Card>
  );
}