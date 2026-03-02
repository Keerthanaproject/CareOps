import { Card } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { PatientRecord } from '../utils/mockData';

interface OpenVsResolvedChartProps {
  data: PatientRecord[];
}

const departments = ['Cardiology', 'Ortho', 'Pediatrics', 'ICU', 'Emergency', 'Neurology', 'Gynecology'];

export function OpenVsResolvedChart({ data }: OpenVsResolvedChartProps) {
  const chartData = departments.map(dept => {
    const deptRecords = data.filter(r => r.department === dept);
    return {
      name: dept,
      open: deptRecords.filter(r => r.status === 'Open').length,
      resolved: deptRecords.filter(r => r.status === 'Resolved').length,
    };
  });

  return (
    <Card className="p-6 bg-white">
      <h3 className="text-lg font-semibold mb-4 text-gray-900">Open vs Resolved Cases by Department</h3>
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
          <Bar dataKey="open" fill="#ef4444" name="Open" stackId="a" />
          <Bar dataKey="resolved" fill="#10b981" name="Resolved" stackId="a" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
