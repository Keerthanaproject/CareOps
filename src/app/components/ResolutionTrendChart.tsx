import { Card } from './ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { PatientRecord } from '../utils/mockData';
import { format, subDays, startOfDay } from 'date-fns';

interface ResolutionTrendChartProps {
  data: PatientRecord[];
}

export function ResolutionTrendChart({ data }: ResolutionTrendChartProps) {
  // Generate trend data for last 30 days
  const today = new Date();
  const trendData = [];

  for (let i = 29; i >= 0; i--) {
    const date = startOfDay(subDays(today, i));
    const dateStr = format(date, 'MM/dd');
    
    const dayRecords = data.filter(record => {
      const recordDate = startOfDay(record.appointmentDate);
      return recordDate.getTime() === date.getTime();
    });

    const resolved = dayRecords.filter(r => r.status === 'Resolved').length;
    const open = dayRecords.filter(r => r.status === 'Open').length;

    trendData.push({
      date: dateStr,
      resolved,
      open,
      total: resolved + open,
    });
  }

  return (
    <Card className="p-6 bg-white">
      <h3 className="text-lg font-semibold mb-4 text-gray-900">Resolution Trend (Last 30 Days)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={trendData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 12 }}
            stroke="#6b7280"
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
          <Line 
            type="monotone" 
            dataKey="resolved" 
            stroke="#10b981" 
            strokeWidth={2}
            name="Resolved"
            dot={{ r: 3 }}
          />
          <Line 
            type="monotone" 
            dataKey="open" 
            stroke="#ef4444" 
            strokeWidth={2}
            name="Open"
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
