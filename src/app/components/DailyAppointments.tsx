import { useState, useMemo } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ChevronDown, ChevronUp, Calendar } from 'lucide-react';
import { PatientRecord } from '../utils/mockData';
import { isToday } from 'date-fns';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DailyAppointmentsProps {
  data: PatientRecord[];
}

export function DailyAppointments({ data }: DailyAppointmentsProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const dailyAppointments = useMemo(() => {
    const todayData = data.filter(record => isToday(record.appointmentDate));
    
    const departmentCounts = todayData.reduce((acc, record) => {
      acc[record.department] = (acc[record.department] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(departmentCounts).map(([department, count]) => ({
      department,
      appointments: count,
    }));
  }, [data]);

  const totalToday = dailyAppointments.reduce((sum, d) => sum + d.appointments, 0);

  return (
    <Card className="bg-white">
      <div className="p-4 border-b border-gray-200">
        <Button
          onClick={() => setIsExpanded(!isExpanded)}
          variant="ghost"
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-blue-600" />
            <span className="text-lg font-semibold text-gray-900">
              Daily Appointments by Department
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">
              Today: <span className="font-bold text-blue-600">{totalToday}</span> appointments
            </span>
            {isExpanded ? <ChevronUp /> : <ChevronDown />}
          </div>
        </Button>
      </div>
      
      {isExpanded && (
        <div className="p-6">
          {dailyAppointments.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dailyAppointments}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="appointments" fill="#3b82f6" name="Appointments" />
                </BarChart>
              </ResponsiveContainer>
              
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {dailyAppointments.map(({ department, appointments }) => (
                  <div key={department} className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                    <div className="text-xs text-gray-600">{department}</div>
                    <div className="text-2xl font-bold text-blue-600">{appointments}</div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No appointments scheduled for today
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
