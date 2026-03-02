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
import { SystemAlerts } from './components/SystemAlerts';
import { PatientVisitFilters } from './components/PatientVisitFilters';
import { PatientSegmentation } from './components/PatientSegmentation';
import { StaffManagement } from './components/StaffManagement';
import { DepartmentWorkflow } from './components/DepartmentWorkflow';
import { DoctorDetails } from './components/DoctorDetails';
import { DailyAppointments } from './components/DailyAppointments';
import { DischargeSummaries } from './components/DischargeSummaries';
import { DepartmentPatientStatus } from './components/DepartmentPatientStatus';
import { BedOccupancyManager } from './components/BedOccupancyManager';
import { FeedbackModal, FeedbackButton } from './components/FeedbackModal';
import { Toaster } from './components/ui/sonner';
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

export default function App() {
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

  // Handle record updates
  const handleUpdateRecord = (updatedRecord: PatientRecord) => {
    setPatientRecords(prevRecords =>
      prevRecords.map(record =>
        record.id === updatedRecord.id ? updatedRecord : record
      )
    );
  };

  // Handle adding new record
  const handleAddRecord = (newRecord: PatientRecord) => {
    setPatientRecords(prevRecords => [newRecord, ...prevRecords]);
  };

  // Handle doctor updates
  const handleUpdateDoctor = (updatedDoctor: Doctor) => {
    setDoctorsList(prevDoctors =>
      prevDoctors.map(doctor =>
        doctor.id === updatedDoctor.id ? updatedDoctor : doctor
      )
    );
  };

  // Handle adding new doctor
  const handleAddDoctor = (newDoctor: Doctor) => {
    setDoctorsList(prevDoctors => [...prevDoctors, newDoctor]);
  };

  // Filter data based on all criteria
  const filteredData = useMemo(() => {
    let filtered = [...patientRecords];

    // Apply single date filter
    if (selectedDate) {
      const dayStart = startOfDay(selectedDate);
      const dayEnd = endOfDay(selectedDate);
      filtered = filterByDateRange(filtered, dayStart, dayEnd);
    }

    // Apply department filter
    filtered = filterByDepartment(filtered, department);

    // Apply priority filter
    filtered = filterByPriority(filtered, priority);

    // Apply search filter
    filtered = filterByPatientName(filtered, searchTerm);

    return filtered;
  }, [patientRecords, selectedDate, department, priority, searchTerm]);

  // Calculate visit count based on selected period
  const visitCount = useMemo(() => {
    const today = new Date();
    let periodStart: Date;
    let periodEnd: Date = endOfDay(today);

    switch (visitPeriod) {
      case 'daily':
        periodStart = startOfDay(today);
        break;
      case 'weekly':
        periodStart = startOfWeek(today);
        break;
      case 'monthly':
        periodStart = startOfMonth(today);
        break;
      case 'yearly':
        periodStart = startOfYear(today);
        break;
    }

    return patientRecords.filter(r => {
      const date = r.appointmentDate;
      return date >= periodStart && date <= periodEnd;
    }).length;
  }, [patientRecords, visitPeriod]);

  // Calculate metrics
  const metrics = useMemo(() => {
    const activeCases = filteredData.filter(r => r.status === 'Open').length;
    const resolvedCases = filteredData.filter(r => r.status === 'Resolved');
    const avgResolutionTime = resolvedCases.length > 0
      ? (resolvedCases.reduce((sum, r) => sum + r.resolutionTime, 0) / resolvedCases.length).toFixed(1)
      : '0.0';
    const backlogCount = filteredData.filter(r => r.status === 'Open').length;
    
    // Mock staff data
    const totalStaff = 140; // 45 doctors + 60 nurses + 20 workers + 15 admins
    const staffToPatientRatio = activeCases > 0 ? (totalStaff / activeCases).toFixed(2) : '0.00';
    
    // Bed occupancy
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

  const handleTodayClick = () => {
    const today = new Date();
    setSelectedDate(today);
  };

  const handlePatientClick = (patient: PatientRecord) => {
    setSelectedPatient(patient);
  };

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
          {/* Render different views based on active section */}
          {activeSection === 'overview' && (
            <>
              {/* Sticky Header */}
              <div className="sticky top-0 z-10 bg-gradient-to-br from-blue-50 via-green-50 to-blue-50 pb-4 mb-4">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">CareOps Admin Analytics Dashboard</h1>
                  <p className="text-gray-600">Comprehensive patient care and operations management</p>
                </div>
              </div>

              {/* System Alerts */}
              <SystemAlerts data={filteredData} totalBeds={totalBeds} />

              {/* Filter Bar */}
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
                  title="Total Active Cases"
                  value={metrics.activeCases}
                  icon={Activity}
                  subtitle="Currently open"
                  color="blue"
                />
                <MetricCard
                  title="Avg Resolution Time"
                  value={`${metrics.avgResolutionTime}h`}
                  icon={Clock}
                  subtitle="Average hours"
                  color="blue"
                />
                <MetricCard
                  title="Backlog Count"
                  value={metrics.backlogCount}
                  icon={AlertTriangle}
                  subtitle="Pending cases"
                  alert={metrics.backlogCount > 30}
                  color="blue"
                />
                <MetricCard
                  title="Staff-to-Patient Ratio"
                  value={`1:${(1 / parseFloat(metrics.staffToPatientRatio)).toFixed(1)}`}
                  icon={Users}
                  subtitle={`${metrics.totalStaff} staff members`}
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
                  title="Patients Under Treatment"
                  value={metrics.currentTreatment}
                  icon={TrendingUp}
                  subtitle="Active treatment"
                  color="blue"
                />
                <MetricCard
                  title="Bed Occupancy Rate"
                  value={`${metrics.bedOccupancyRate}%`}
                  icon={Bed}
                  subtitle="200 total beds"
                  alert={metrics.bedOccupancyRate > 90}
                  color="blue"
                />
              </div>

              {/* New Compact Analytics Sections */}
              <div className="space-y-4">
                <DailyAppointments data={patientRecords} />
                <DischargeSummaries 
                  data={patientRecords}
                  onUpdateRecord={handleUpdateRecord}
                />
                <DepartmentPatientStatus data={filteredData} />
              </div>

              {/* Main Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column: Heatmap */}
                <WorkloadHeatmap data={filteredData} />
                
                {/* Right Column: Trend Charts */}
                <div className="space-y-6">
                  <ResolutionTrendChart data={filteredData} />
                  <OpenVsResolvedChart data={filteredData} />
                </div>
              </div>

              {/* Staff & Shift Management */}
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Staff & Shift Management</h2>
                <StaffManagement data={filteredData} />
              </div>

              {/* Patient Data Table */}
              <PatientDataTable 
                data={filteredData} 
                onPatientClick={handlePatientClick}
                onUpdateRecord={handleUpdateRecord}
                onAddRecord={handleAddRecord}
              />

              {/* Patient Details Panel */}
              {selectedPatient && (
                <PatientDetailsPanel
                  patient={selectedPatient}
                  patientHistory={patientHistory}
                  onClose={() => setSelectedPatient(null)}
                />
              )}
            </>
          )}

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

          {activeSection === 'staff' && (
            <StaffView
              filteredData={filteredData}
              doctorsList={doctorsList}
              onUpdateDoctor={handleUpdateDoctor}
              onAddDoctor={handleAddDoctor}
            />
          )}

          {activeSection === 'analytics' && (
            <AnalyticsView filteredData={filteredData} />
          )}

          {activeSection === 'appointments' && (
            <AppointmentsView
              patientRecords={patientRecords}
              onUpdateRecord={handleUpdateRecord}
              onAddRecord={handleAddRecord}
            />
          )}

          {activeSection === 'alerts' && (
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-6">System Alerts & Notifications</h1>
              <SystemAlerts data={filteredData} totalBeds={totalBeds} />
            </div>
          )}

          {activeSection === 'settings' && (
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
              <p className="text-gray-600 mb-6">Configure CareOps system preferences</p>
              <BedOccupancyManager
                totalBeds={totalBeds}
                occupiedBeds={metrics.occupiedBeds}
                occupancyRate={metrics.bedOccupancyRate}
                onUpdateBeds={setTotalBeds}
              />
            </div>
          )}

          {/* Feedback Button - Always visible */}
          <FeedbackButton
            onClick={() => setShowFeedback(true)}
          />

          {/* Feedback Modal */}
          <FeedbackModal
            isOpen={showFeedback}
            onClose={() => setShowFeedback(false)}
          />
        </div>
      </div>
    </div>
  );
}