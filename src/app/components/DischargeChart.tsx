import { Card } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell, ComposedChart, Line } from 'recharts';
import { PatientRecord } from '../utils/mockData';

interface DischargeChartProps {
  data: PatientRecord[];
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export function DischargeChart({ data }: DischargeChartProps) {
  const dischargedPatients = data.filter(r => r.dischargeDate !== null);
  
  // Count discharge reasons
  const reasonCounts: { [key: string]: number } = {};
  dischargedPatients.forEach(patient => {
    if (patient.dischargeReason) {
      reasonCounts[patient.dischargeReason] = (reasonCounts[patient.dischargeReason] || 0) + 1;
    }
  });

  const pieData = Object.entries(reasonCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, value]) => ({ name, value }));

  // Calculate average discharge delay
  const delays = dischargedPatients.map(p => {
    if (p.dischargeDate && p.appointmentDate) {
      const hours = (p.dischargeDate.getTime() - p.appointmentDate.getTime()) / (1000 * 60 * 60);
      const expectedHours = 48; // Expected 48 hours
      return Math.max(0, hours - expectedHours);
    }
    return 0;
  });

  const avgDelay = delays.length > 0 
    ? (delays.reduce((a, b) => a + b, 0) / delays.length).toFixed(1)
    : '0.0';

  return (
    <Card className="p-6" style={{ backgroundColor: '#cdb4db' }}>
      <h3 className="text-lg font-semibold mb-4 text-gray-900">Discharge Summaries</h3>
      
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div>
          <p className="text-sm text-gray-500">Total Discharges</p>
          <p className="text-3xl font-semibold text-gray-900">{dischargedPatients.length}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Avg. Discharge Delay</p>
          <p className="text-3xl font-semibold text-orange-600">{avgDelay}h</p>
        </div>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Top 5 Discharge Reasons</h4>
        <div className="flex gap-6">
          <ResponsiveContainer width="50%" height={200}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex-1 space-y-2">
            {pieData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <span className="text-sm text-gray-700">{entry.name}</span>
                <span className="text-sm font-medium text-gray-900 ml-auto">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}