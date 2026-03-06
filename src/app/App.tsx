import { useState, useMemo } from 'react';
import { Activity, Clock, AlertTriangle, Users, TrendingUp, Bed } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { MetricCard } from './components/MetricCard';
import { FilterBar } from './components/FilterBar';
import { WorkloadHeatmap } from './components/WorkloadHeatmap';
import { ResolutionTrendChart } from './components/ResolutionTrendChart';
import { OpenVsResolvedChart } from './components/OpenVsResolvedChart';
import { AppointmentsChart } from './components/AppointmentsChart';
import { DischargeChart } from './components/DischargeChart';
import { PatientDataTable } from './components/PatientDataTable';
import { PatientDetailsPanel } from './components/PatientDetailsPanel';
import { PatientVisitFilters } from './components/PatientVisitFilters';
import { PatientSegmentation } from './components/PatientSegmentation';
import { StaffManagement } from './components/StaffManagement';
import { DepartmentWorkflow } from './components/DepartmentWorkflow';
import { DoctorDetails } from './components/DoctorDetails';
import { DailyAppointments } from './components/DailyAppointments';
import { DischargeSummaries } from './components/DischargeSummaries';
import { DepartmentPatientStatus } from './components/DepartmentPatientStatus';
import { BedOccupancyModal } from './components/BedOccupancyModal';
import { FeedbackModal, FeedbackButton } from './components/FeedbackModal';
import { WaitingRoomMonitor } from './components/WaitingRoomMonitor';
import { Toaster } from './components/ui/sonner';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { 
  patientRecords as initialPatientRecords,
  doctorsList as initialDoctorsList,
  filterByDateRange, 
  filterByDepartment, 
  filterByPriority, 
  filterByPatientName,
  getPatientHistory,
  PatientRecord,
  Doctor 
} from './utils/mockData';
import { startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear } from 'date-fns';
import { PatientsView } from './components/views/PatientsView';
import { StaffView } from './components/views/StaffView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { AppointmentsView } from './components/views/AppointmentsView';
import { SettingsView } from './components/SettingsView';

function AppContent() {
  const { t } = useLanguage();
  const [patientRecords, setPatientRecords] = useState<PatientRecord[]>(initialPatientRecords);
  const [doctorsList, setDoctorsList] = useState<Doctor[]>(initialDoctorsList);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [department, setDepartment] = useState('All');
  const [priority, setPriority] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord | null>(null);
  const [visitPeriod, setVisitPeriod] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('monthly');
  const [totalBeds, setTotalBeds] = useState(200);
  const [showFeedback, setShowFeedback] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [showBedModal, setShowBedModal] = useState(false);

  const handleUpdateRecord = (updatedRecord: PatientRecord) => {
    setPatientRecords(prevRecords =>
      prevRecords.map(record =>
        record.id === updatedRecord.id ? updatedRecord : record
      )
    );
  };

  const handleAddRecord = (newRecord: PatientRecord) => {
    setPatientRecords(prevRecords => [newRecord, ...prevRecords]);
  };

  const handleUpdateDoctor = (updatedDoctor: Doctor) => {
    setDoctorsList(prevDoctors =>
      prevDoctors.map(doctor =>
        doctor.id === updatedDoctor.id ? updatedDoctor : doctor
      )
    );
  };

  const handleAddDoctor = (newDoctor: Doctor) => {
    setDoctorsList(prevDoctors => [...prevDoctors, newDoctor]);
  };

  const filteredData = useMemo(() => {
    let filtered = [...patientRecords];
    if (selectedDate) {
      const dayStart = startOfDay(selectedDate);
      const dayEnd = endOfDay(selectedDate);
      filtered = filterByDateRange(filtered, dayStart, dayEnd);
    }
    filtered = filterByDepartment(filtered, department);
    filtered = filterByPriority(filtered, priority);
    filtered = filterByPatientName(filtered, searchTerm);
    return filtered;
  }, [patientRecords, selectedDate, department, priority, searchTerm]);

  const visitCount = useMemo(() => {
    const today = new Date();
    let periodStart: Date;
    const periodEnd: Date = endOfDay(today);
    switch (visitPeriod) {
      case 'daily':   periodStart = startOfDay(today);   break;
      case 'weekly':  periodStart = startOfWeek(today);  break;
      case 'monthly': periodStart = startOfMonth(today); break;
      case 'yearly':  periodStart = startOfYear(today);  break;
    }
    return patientRecords.filter(r => {
      const date = r.appointmentDate;
      return date >= periodStart && date <= periodEnd;
    }).length;
  }, [patientRecords, visitPeriod]);

  const metrics = useMemo(() => {
    const activeCases = filteredData.filter(r => r.status === 'Open').length;
    const resolvedCases = filteredData.filter(r => r.status === 'Resolved');
    const avgResolutionTime = resolvedCases.length > 0
      ? (resolvedCases.reduce((sum, r) => sum + r.resolutionTime, 0) / resolvedCases.length).toFixed(1)
      : '0.0';
    const backlogCount = filteredData.filter(r => r.status === 'Open').length;
    const totalStaff = 140;
    const staffToPatientRatio = activeCases > 0 ? (totalStaff / activeCases).toFixed(2) : '0.00';
    const occupiedBeds = filteredData.filter(r =>
      r.status === 'Open' && (r.patientType === 'Inpatient' || r.patientType === 'ICU')
    ).length;
    const bedOccupancyRate = ((occupiedBeds / totalBeds) * 100).toFixed(1);
    return {
      activeCases,
      avgResolutionTime,
      backlogCount,
      staffToPatientRatio,
      bedOccupancyRate: parseFloat(bedOccupancyRate),
      occupiedBeds,
      totalStaff,
      currentTreatment: activeCases,
    };
  }, [filteredData, totalBeds]);

  const handleTodayClick = () => setSelectedDate(new Date());
  const handlePatientClick = (patient: PatientRecord) => setSelectedPatient(patient);
  const patientHistory = selectedPatient
    ? getPatientHistory(patientRecords, selectedPatient.patientName)
    : [];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-50">
      <Toaster />

      {/* Sidebar */}
      <div className="sticky top-0 h-screen">
        <Sidebar activeSection={activeSection} onNavigate={setActiveSection} />
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="container mx-auto p-4 md:p-6 space-y-6">

          {/* ── OVERVIEW ── */}
          {activeSection === 'overview' && (
            <>
              <div className="sticky top-0 z-10 bg-gradient-to-br from-blue-50 via-green-50 to-blue-50 pb-4 mb-4">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">{t('dashboard.title')}</h1>
                  <p className="text-gray-600">{t('dashboard.subtitle')}</p>
                </div>
              </div>

              <FilterBar
                selectedDate={selectedDate}
                onDateSelect={setSelectedDate}
                department={department}
                onDepartmentChange={setDepartment}
                priority={priority}
                onPriorityChange={setPriority}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                onTodayClick={handleTodayClick}
              />

              {/* Top Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                  title={t('metrics.activeCases')}
                  value={metrics.activeCases}
                  icon={Activity}
                  subtitle={t('metrics.activeCases.subtitle')}
                  color="blue"
                />
                <MetricCard
                  title={t('metrics.avgResolution')}
                  value={`${metrics.avgResolutionTime}h`}
                  icon={Clock}
                  subtitle={t('metrics.avgResolution.subtitle')}
                  color="blue"
                />
                <MetricCard
                  title={t('metrics.backlog')}
                  value={metrics.backlogCount}
                  icon={AlertTriangle}
                  subtitle={t('metrics.backlog.subtitle')}
                  alert={metrics.backlogCount > 30}
                  color="blue"
                />
                <MetricCard
                  title={t('metrics.staffRatio')}
                  value={`1:${(1 / parseFloat(metrics.staffToPatientRatio)).toFixed(1)}`}
                  icon={Users}
                  subtitle={`${metrics.totalStaff} ${t('metrics.staffRatio.subtitle')}`}
                  color="blue"
                />
              </div>

              {/* Additional Metrics Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <PatientVisitFilters
                  selectedPeriod={visitPeriod}
                  onPeriodChange={setVisitPeriod}
                  count={visitCount}
                />
                <MetricCard
                  title={t('metrics.patientsTreatment')}
                  value={metrics.currentTreatment}
                  icon={TrendingUp}
                  subtitle={t('metrics.patientsTreatment.subtitle')}
                  color="blue"
                />
                <div onClick={() => setShowBedModal(true)} className="cursor-pointer">
                  <MetricCard
                    title={t('metrics.bedOccupancy')}
                    value={`${metrics.bedOccupancyRate}%`}
                    icon={Bed}
                    subtitle={t('metrics.bedOccupancy.subtitle')}
                    alert={metrics.bedOccupancyRate > 90}
                    color="blue"
                  />
                </div>
              </div>

              <BedOccupancyModal
                isOpen={showBedModal}
                onClose={() => setShowBedModal(false)}
                totalBeds={totalBeds}
                occupiedBeds={metrics.occupiedBeds}
                occupancyRate={metrics.bedOccupancyRate}
                onUpdateBeds={setTotalBeds}
              />

              <div className="space-y-4">
                <DailyAppointments data={patientRecords} />
                <DischargeSummaries data={patientRecords} onUpdateRecord={handleUpdateRecord} />
                <DepartmentPatientStatus data={filteredData} />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <WorkloadHeatmap data={filteredData} />
                <div className="space-y-6">
                  <ResolutionTrendChart data={filteredData} />
                  <OpenVsResolvedChart data={filteredData} />
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">{t('dashboard.staffShift')}</h2>
                <StaffManagement data={filteredData} />
              </div>

              <PatientDataTable
                data={filteredData}
                onPatientClick={handlePatientClick}
                onUpdateRecord={handleUpdateRecord}
                onAddRecord={handleAddRecord}
              />

              {selectedPatient && (
                <PatientDetailsPanel
                  patient={selectedPatient}
                  patientHistory={patientHistory}
                  onClose={() => setSelectedPatient(null)}
                />
              )}
            </>
          )}

          {/* ── PATIENTS ── */}
          {activeSection === 'patients' && (
            <PatientsView
              patientRecords={patientRecords}
              onUpdateRecord={handleUpdateRecord}
              onAddRecord={handleAddRecord}
              filteredData={filteredData}
              selectedDate={selectedDate}
              onDateSelect={setSelectedDate}
              department={department}
              onDepartmentChange={setDepartment}
              priority={priority}
              onPriorityChange={setPriority}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onTodayClick={handleTodayClick}
            />
          )}

          {/* ── STAFF ── */}
          {activeSection === 'staff' && (
            <StaffView
              filteredData={filteredData}
              doctorsList={doctorsList}
              onUpdateDoctor={handleUpdateDoctor}
              onAddDoctor={handleAddDoctor}
            />
          )}

          {/* ── ANALYTICS ── */}
          {activeSection === 'analytics' && (
            <AnalyticsView filteredData={filteredData} />
          )}

          {/* ── APPOINTMENTS ── */}
          {activeSection === 'appointments' && (
            <AppointmentsView
              patientRecords={patientRecords}
              onUpdateRecord={handleUpdateRecord}
              onAddRecord={handleAddRecord}
            />
          )}

          {/* ── ALERTS → Waiting Room Monitor ── */}
          {activeSection === 'alerts' && (
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-6">{t('dashboard.alertsTitle')}</h1>
              <WaitingRoomMonitor />
            </div>
          )}

          {/* ── SETTINGS ── */}
          {activeSection === 'settings' && (
            <SettingsView
              totalBeds={totalBeds}
              occupiedBeds={metrics.occupiedBeds}
              occupancyRate={metrics.bedOccupancyRate}
              onUpdateBeds={setTotalBeds}
            />
          )}

          <FeedbackButton onClick={() => setShowFeedback(true)} />
          <FeedbackModal isOpen={showFeedback} onClose={() => setShowFeedback(false)} />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}