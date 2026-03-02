import { Card } from './ui/card';
import { PatientRecord } from '../utils/mockData';

interface DepartmentWorkflowProps {
  data: PatientRecord[];
}

const departments = ['Cardiology', 'Ortho', 'Pediatrics', 'ICU', 'Emergency', 'Neurology', 'Gynecology'];

export function DepartmentWorkflow({ data }: DepartmentWorkflowProps) {
  const departmentStats = departments.map(dept => {
    const deptRecords = data.filter(r => r.department === dept);
    return {
      department: dept,
      resolved: deptRecords.filter(r => r.status === 'Resolved').length,
      open: deptRecords.filter(r => r.status === 'Open').length,
      escalated: deptRecords.filter(r => r.priority === 'Critical').length,
      total: deptRecords.length,
    };
  });

  return (
    <Card className="p-6" style={{ backgroundColor: '#9db4c0' }}>
      <h3 className="text-lg font-semibold mb-4 text-gray-900">Department-wise Patient Status</h3>
      <div className="space-y-4">
        {departmentStats.map((dept) => (
          <div key={dept.department} className="border border-gray-300 rounded-lg p-4 bg-white/50">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900">{dept.department}</h4>
              <span className="text-sm text-gray-700">Total: {dept.total}</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-green-50 p-3 rounded-lg text-center">
                <p className="text-2xl font-semibold text-green-700">{dept.resolved}</p>
                <p className="text-xs text-green-600">Resolved</p>
              </div>
              <div className="bg-yellow-50 p-3 rounded-lg text-center">
                <p className="text-2xl font-semibold text-yellow-700">{dept.open}</p>
                <p className="text-xs text-yellow-600">Pending</p>
              </div>
              <div className="bg-red-50 p-3 rounded-lg text-center">
                <p className="text-2xl font-semibold text-red-700">{dept.escalated}</p>
                <p className="text-xs text-red-600">Escalated</p>
              </div>
            </div>
            <div className="mt-3">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="flex h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-green-500"
                    style={{ width: `${(dept.resolved / dept.total) * 100}%` }}
                  />
                  <div
                    className="bg-yellow-500"
                    style={{ width: `${(dept.open / dept.total) * 100}%` }}
                  />
                  <div
                    className="bg-red-500"
                    style={{ width: `${(dept.escalated / dept.total) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}