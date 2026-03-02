import { Card } from './ui/card';
import { Users, UserCheck, Stethoscope, UserCog } from 'lucide-react';
import { PatientRecord } from '../utils/mockData';

interface StaffManagementProps {
  data: PatientRecord[];
}

export function StaffManagement({ data }: StaffManagementProps) {
  // Mock staff data
  const doctors = 45;
  const nurses = 60;
  const workers = 20;
  const administrators = 15;
  const totalStaff = doctors + nurses + workers + administrators;

  const activePatients = data.filter(r => r.status === 'Open').length;
  const patientToStaffRatio = (activePatients / totalStaff).toFixed(2);

  // Patients per doctor
  const doctorsList = Array.from(new Set(data.map(r => r.assignedDoctor)));
  const doctorPatients = doctorsList.map(doctor => ({
    doctor,
    patients: data.filter(r => r.assignedDoctor === doctor && r.status === 'Open').length,
  }));

  // Shift distribution
  const dayShift = data.filter(r => r.shift === 'Day' && r.status === 'Open').length;
  const nightShift = data.filter(r => r.shift === 'Night' && r.status === 'Open').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4" style={{ backgroundColor: '#c2dfe3' }}>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Stethoscope className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Doctors</p>
              <p className="text-2xl font-semibold text-gray-900">{doctors}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4" style={{ backgroundColor: '#c2dfe3' }}>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <UserCheck className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Nurses</p>
              <p className="text-2xl font-semibold text-gray-900">{nurses}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4" style={{ backgroundColor: '#c2dfe3' }}>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-50 rounded-lg">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Workers</p>
              <p className="text-2xl font-semibold text-gray-900">{workers}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4" style={{ backgroundColor: '#c2dfe3' }}>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-50 rounded-lg">
              <UserCog className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Administrators</p>
              <p className="text-2xl font-semibold text-gray-900">{administrators}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6" style={{ backgroundColor: '#c2dfe3' }}>
          <h3 className="text-lg font-semibold mb-4 text-gray-900">Patient-to-Staff Ratio</h3>
          <div className="text-center">
            <p className="text-5xl font-semibold text-blue-600">{patientToStaffRatio}:1</p>
            <p className="text-sm text-gray-500 mt-2">
              {activePatients} active patients / {totalStaff} total staff
            </p>
          </div>
        </Card>

        <Card className="p-6" style={{ backgroundColor: '#c2dfe3' }}>
          <h3 className="text-lg font-semibold mb-4 text-gray-900">Shift Distribution</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-700">Day Shift</span>
                <span className="font-medium text-gray-900">{dayShift} patients</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-yellow-500 h-3 rounded-full"
                  style={{ width: `${(dayShift / (dayShift + nightShift)) * 100}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-700">Night Shift</span>
                <span className="font-medium text-gray-900">{nightShift} patients</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-indigo-600 h-3 rounded-full"
                  style={{ width: `${(nightShift / (dayShift + nightShift)) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6" style={{ backgroundColor: '#c2dfe3' }}>
        <h3 className="text-lg font-semibold mb-4 text-gray-900">Active Patients per Doctor</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {doctorPatients.map((item) => (
            <div key={item.doctor} className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">{item.doctor}</p>
              <p className="text-2xl font-semibold text-blue-600 mt-1">{item.patients}</p>
              <p className="text-xs text-gray-500">patients</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}