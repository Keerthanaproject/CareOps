import { Card } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { PatientRecord } from '../utils/mockData';

interface AppointmentsChartProps {
  data: PatientRecord[];
}

const departments = ['Cardiology', 'Ortho', 'Pediatrics', 'ICU', 'Emergency', 'Neurology', 'Gynecology'];

export function AppointmentsChart({ data }: AppointmentsChartProps) {
  const chartData = departments.map(dept => {
    const deptRecords = data.filter(r => r.department === dept);
    const total = deptRecords.length;
    const noShows = deptRecords.filter(r => r.noShow).length;
    const completed = total - noShows;
    const noShowRate = total > 0 ? ((noShows / total) * 100).toFixed(1) : '0.0';
    
    return {
      name: dept,
      completed,
      noShows,
      noShowRate: `${noShowRate}%`,
    };
  });

  const totalNoShows = data.filter(r => r.noShow).length;
  const totalAppointments = data.length;
  const overallNoShowRate = totalAppointments > 0 
    ? ((totalNoShows / totalAppointments) * 100).toFixed(1) 
    : '0.0';

  return (
    <Card className="p-6" style={{ backgroundColor: '#cdb4db' }}>
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Daily Appointments by Department</h3>
        <div className="text-right">
          <p className="text-xs text-gray-500">No-Show Rate</p>
          <p className="text-xl font-semibold text-red-600">{overallNoShowRate}%</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="name" 
            tick={{ fontSize: 11 }}
            stroke="#6b7280"
            angle={-15}
            textAnchor="end"
            height={80}
          />
          <YAxis tick={{ fontSize: 12 }} stroke="#6b7280" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px'
            }}
          />
          <Legend />
          <Bar dataKey="completed" fill="#10b981" name="Completed" />
          <Bar dataKey="noShows" fill="#ef4444" name="No-Shows" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}