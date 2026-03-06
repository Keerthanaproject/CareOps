import { DoctorDetails } from '../DoctorDetails';
import { StaffManagement } from '../StaffManagement';
import { DepartmentWorkflow } from '../DepartmentWorkflow';
import { PatientRecord, Doctor } from '../../utils/mockData';
import { useLanguage } from '../../contexts/LanguageContext';

interface StaffViewProps {
  filteredData: PatientRecord[];
  doctorsList: Doctor[];
  onUpdateDoctor: (doctor: Doctor) => void;
  onAddDoctor: (doctor: Doctor) => void;
}

export function StaffView({
  filteredData,
  doctorsList,
  onUpdateDoctor,
  onAddDoctor,
}: StaffViewProps) {
  const { t } = useLanguage();
  // Calculate staff statistics
  const totalDoctors = doctorsList.length;
  const activeDoctors = doctorsList.filter(d => d.status === 'Active').length;
  const onLeaveDoctors = doctorsList.filter(d => d.status === 'On Leave').length;
  
  const totalStaff = 140; // 45 doctors + 60 nurses + 20 workers + 15 admins
  const nurses = 60;
  const supportStaff = 35;

  // Calculate workload distribution
  const dayShiftStaff = filteredData.filter(r => r.shift === 'Day').length;
  const nightShiftStaff = filteredData.filter(r => r.shift === 'Night').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('staff.title')}</h1>
        <p className="text-gray-600">{t('staff.subtitle')}</p>
      </div>

      {/* Staff Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-sm text-gray-500 mb-1">{t('staff.totalStaff')}</p>
          <p className="text-2xl font-bold text-gray-900">{totalStaff}</p>
          <p className="text-xs text-gray-400 mt-1">{t('staff.allEmployees')}</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-xl shadow-sm border border-blue-200">
          <p className="text-sm text-blue-600 mb-1">{t('staff.doctors')}</p>
          <p className="text-2xl font-bold text-blue-700">{totalDoctors}</p>
          <p className="text-xs text-blue-400 mt-1">{activeDoctors} {t('common.active')}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-xl shadow-sm border border-green-200">
          <p className="text-sm text-green-600 mb-1">{t('staff.nurses')}</p>
          <p className="text-2xl font-bold text-green-700">{nurses}</p>
          <p className="text-xs text-green-400 mt-1">{t('staff.nursingStaff')}</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-xl shadow-sm border border-purple-200">
          <p className="text-sm text-purple-600 mb-1">{t('staff.supportStaff')}</p>
          <p className="text-2xl font-bold text-purple-700">{supportStaff}</p>
          <p className="text-xs text-purple-400 mt-1">{t('staff.adminWorkers')}</p>
        </div>
        <div className="bg-orange-50 p-4 rounded-xl shadow-sm border border-orange-200">
          <p className="text-sm text-orange-600 mb-1">{t('staff.onLeave')}</p>
          <p className="text-2xl font-bold text-orange-700">{onLeaveDoctors}</p>
          <p className="text-xs text-orange-400 mt-1">{t('staff.currentlyAbsent')}</p>
        </div>
      </div>

      {/* Shift Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl shadow-lg text-white">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold">{t('staff.dayShift')}</h3>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-2xl">☀️</span>
            </div>
          </div>
          <p className="text-4xl font-bold mb-1">{dayShiftStaff}</p>
          <p className="text-blue-100 text-sm">{t('staff.activePatientCases')}</p>
        </div>
        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-6 rounded-xl shadow-lg text-white">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold">{t('staff.nightShift')}</h3>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-2xl">🌙</span>
            </div>
          </div>
          <p className="text-4xl font-bold mb-1">{nightShiftStaff}</p>
          <p className="text-purple-100 text-sm">{t('staff.activePatientCases')}</p>
        </div>
      </div>

      {/* Doctor Details Section */}
      <DoctorDetails 
        doctors={doctorsList}
        onUpdateDoctor={onUpdateDoctor}
        onAddDoctor={onAddDoctor}
      />

      {/* Staff & Shift Management */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">{t('staff.shiftManagement')}</h2>
        <StaffManagement data={filteredData} />
      </div>

      {/* Department Workflow */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">{t('staff.deptWorkflow')}</h2>
        <DepartmentWorkflow data={filteredData} />
      </div>
    </div>
  );
}