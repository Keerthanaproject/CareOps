import { Card } from './ui/card';
import { X, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { PatientRecord } from '../utils/mockData';
import { format } from 'date-fns';
import { toast } from 'sonner';

interface PatientDetailsPanelProps {
  patient: PatientRecord | null;
  patientHistory: PatientRecord[];
  onClose: () => void;
}

const priorityColors = {
  Low: 'bg-green-100 text-green-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  High: 'bg-orange-100 text-orange-700',
  Critical: 'bg-red-100 text-red-700',
};

export function PatientDetailsPanel({ patient, patientHistory, onClose }: PatientDetailsPanelProps) {
  if (!patient) return null;

  const handleCallPatient = () => {
    toast.success(`Initiating call to ${patient.patientName} at ${patient.phoneNumber}`);
    // In a real application, this would integrate with a telephony system
    window.location.href = `tel:${patient.phoneNumber}`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <Card className="bg-white max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Patient Details</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Current Visit Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Current Visit Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Patient Name</p>
                <p className="text-base font-medium text-gray-900">{patient.patientName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Patient ID</p>
                <p className="text-base font-medium text-gray-900">{patient.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Department</p>
                <p className="text-base font-medium text-gray-900">{patient.department}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Priority Level</p>
                <span className={`inline-block px-2 py-1 rounded text-sm font-medium ${priorityColors[patient.priority]}`}>
                  {patient.priority}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-500">Appointment Date</p>
                <p className="text-base font-medium text-gray-900">{format(patient.appointmentDate, 'PPP')}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Discharge Date</p>
                <p className="text-base font-medium text-gray-900">
                  {patient.dischargeDate ? format(patient.dischargeDate, 'PPP') : 'Not discharged'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <p className="text-base font-medium text-gray-900">{patient.status}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Resolution Time</p>
                <p className="text-base font-medium text-gray-900">{patient.resolutionTime} hours</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Assigned Doctor</p>
                <p className="text-base font-medium text-gray-900">{patient.assignedDoctor}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Patient Type</p>
                <p className="text-base font-medium text-gray-900">{patient.patientType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Age</p>
                <p className="text-base font-medium text-gray-900">{patient.age} years</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Gender</p>
                <p className="text-base font-medium text-gray-900">{patient.gender}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone Number</p>
                <div className="flex items-center">
                  <p className="text-base font-medium text-gray-900">{patient.phoneNumber}</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-2"
                    onClick={handleCallPatient}
                  >
                    <Phone className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Patient History (Last 10 Years) */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Patient History ({patientHistory.length} {patientHistory.length === 1 ? 'visit' : 'visits'})
            </h3>
            <div className="space-y-3">
              {patientHistory.map((record, index) => (
                <div key={`${record.id}-${index}`} className="border border-gray-200 rounded-lg p-4">
                  <div className="grid grid-cols-3 gap-3 text-sm">
                    <div>
                      <p className="text-gray-500">Department</p>
                      <p className="font-medium text-gray-900">{record.department}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Appointment</p>
                      <p className="font-medium text-gray-900">{format(record.appointmentDate, 'PP')}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Discharge</p>
                      <p className="font-medium text-gray-900">
                        {record.dischargeDate ? format(record.dischargeDate, 'PP') : 'Not discharged'}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500">Priority</p>
                      <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${priorityColors[record.priority]}`}>
                        {record.priority}
                      </span>
                    </div>
                    <div>
                      <p className="text-gray-500">Status</p>
                      <p className="font-medium text-gray-900">{record.status}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Resolution Time</p>
                      <p className="font-medium text-gray-900">{record.resolutionTime}h</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}