import { useState, useMemo } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ChevronDown, ChevronUp, Building2 } from 'lucide-react';
import { PatientRecord } from '../utils/mockData';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

interface DepartmentPatientStatusProps {
  data: PatientRecord[];
}

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6'];

export function DepartmentPatientStatus({ data }: DepartmentPatientStatusProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const departmentStatus = useMemo(() => {
    const departments = data.reduce((acc, record) => {
      if (!acc[record.department]) {
        acc[record.department] = { open: 0, resolved: 0, total: 0 };
      }
      acc[record.department].total++;
      if (record.status === 'Open') {
        acc[record.department].open++;
      } else {
        acc[record.department].resolved++;
      }
      return acc;
    }, {} as Record<string, { open: number; resolved: number; total: number }>);

    return Object.entries(departments).map(([department, stats]) => ({
      department,
      ...stats,
    }));
  }, [data]);

  const pieData = useMemo(() => {
    return departmentStatus.map(d => ({
      name: d.department,
      value: d.total,
    }));
  }, [departmentStatus]);

  const totalPatients = departmentStatus.reduce((sum, d) => sum + d.total, 0);

  return (
    <Card className="bg-sky-100">
      <div className="p-4 border-b border-gray-200">
        <Button
          onClick={() => setIsExpanded(!isExpanded)}
          variant="ghost"
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-purple-600" />
            <span className="text-lg font-semibold text-gray-900">
              Department-wise Patient Status
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">
              Total: <span className="font-bold text-purple-600">{totalPatients}</span> patients
            </span>
            {isExpanded ? <ChevronUp /> : <ChevronDown />}
          </div>
        </Button>
      </div>
      
      {isExpanded && (
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Patient Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Bar Chart - Open vs Resolved */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Status by Department</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={departmentStatus}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="open" fill="#ef4444" name="Open" />
                  <Bar dataKey="resolved" fill="#10b981" name="Resolved" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {departmentStatus.map((dept, index) => (
              <div 
                key={dept.department} 
                className="p-3 rounded-lg border-2"
                style={{ 
                  borderColor: COLORS[index % COLORS.length],
                  backgroundColor: `${COLORS[index % COLORS.length]}15`
                }}
              >
                <div className="text-xs font-medium text-gray-700">{dept.department}</div>
                <div className="text-2xl font-bold mt-1" style={{ color: COLORS[index % COLORS.length] }}>
                  {dept.total}
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  <span className="text-red-600">{dept.open}</span> / <span className="text-green-600">{dept.resolved}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}