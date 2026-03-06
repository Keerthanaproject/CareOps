import { Card } from './ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { PatientRecord } from '../utils/mockData';

interface PatientSegmentationProps {
  data: PatientRecord[];
}

const COLORS = ['#3b82f6', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4'];

export function PatientSegmentation({ data }: PatientSegmentationProps) {
  // Gender distribution
  const genderData = [
    { name: 'Male', value: data.filter(r => r.gender === 'Male').length },
    { name: 'Female', value: data.filter(r => r.gender === 'Female').length },
  ];

  // Age distribution
  const children = data.filter(r => r.age < 18).length;
  const adults = data.filter(r => r.age >= 18 && r.age < 65).length;
  const elderly = data.filter(r => r.age >= 65).length;
  
  const ageData = [
    { name: 'Children (<18)', value: children },
    { name: 'Adults (18-64)', value: adults },
    { name: 'Elderly (65+)', value: elderly },
  ];

  // Patient type distribution
  const typeData = [
    { name: 'Inpatient', value: data.filter(r => r.patientType === 'Inpatient').length },
    { name: 'Outpatient', value: data.filter(r => r.patientType === 'Outpatient').length },
    { name: 'Emergency', value: data.filter(r => r.patientType === 'Emergency').length },
    { name: 'ICU', value: data.filter(r => r.patientType === 'ICU').length },
    { name: 'General Ward', value: data.filter(r => r.patientType === 'General Ward').length },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="p-6 bg-white">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">Gender Distribution</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={genderData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {genderData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === 0 ? '#3b82f6' : '#ec4899'} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-6 bg-white">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">Age Distribution</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={ageData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
            >
              {ageData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-6 bg-white">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">Patient Type Distribution</h3>
        <div className="space-y-2">
          {typeData.map((type, index) => {
            const total = data.length;
            const percentage = total > 0 ? ((type.value / total) * 100).toFixed(1) : '0';
            return (
              <div key={type.name} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">{type.name}</span>
                  <span className="font-medium text-gray-900">{type.value} ({percentage}%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: COLORS[index % COLORS.length],
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
