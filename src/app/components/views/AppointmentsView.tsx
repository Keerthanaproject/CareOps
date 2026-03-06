import { useState } from 'react';
import { Calendar, Clock, User, MapPin, Phone, Mail, Filter, Search, Download, Plus, Stethoscope } from 'lucide-react';
import { Card } from '../ui/card';
import { DailyAppointments } from '../DailyAppointments';
import { AppointmentsChart } from '../AppointmentsChart';
import { NewAppointmentModal } from '../NewAppointmentModal';
import { PatientRecord } from '../../utils/mockData';
import { format, startOfWeek, addDays } from 'date-fns';
import { toast } from 'sonner';

interface AppointmentsViewProps {
  patientRecords: PatientRecord[];
  onUpdateRecord: (record: PatientRecord) => void;
  onAddRecord: (record: PatientRecord) => void;
}

export function AppointmentsView({ patientRecords, onUpdateRecord, onAddRecord }: AppointmentsViewProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('week');
  const [filterDepartment, setFilterDepartment] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterDoctor, setFilterDoctor] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showNewAppointmentModal, setShowNewAppointmentModal] = useState(false);

  // Function to handle call to patient
  const handleCallPatient = (patientName: string, phoneNumber: string) => {
    toast.success(`Calling ${patientName} at ${phoneNumber}`);
    // In a real app, this would initiate a call through a telephony system
    window.open(`tel:${phoneNumber}`);
  };

  // Export appointments to CSV
  const handleExport = () => {
    const headers = ['Patient Name', 'Department', 'Doctor', 'Date', 'Time', 'Priority', 'Status', 'Patient Type'];
    const csvData = filteredAppointments.map(apt => [
      apt.patientName,
      apt.department,
      apt.doctorAssigned,
      format(apt.appointmentDate, 'yyyy-MM-dd'),
      format(apt.appointmentDate, 'HH:mm'),
      apt.priority,
      apt.status,
      apt.patientType
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `appointments_${format(new Date(), 'yyyy-MM-dd')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success('Appointments exported successfully');
  };

  // Handle new appointment creation
  const handleAddAppointment = (appointment: PatientRecord) => {
    onAddRecord(appointment);
  };

  // Get current week appointments
  const weekStart = startOfWeek(selectedDate);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  // Get today's appointments
  const todayAppointments = patientRecords.filter(r => {
    const appointmentDate = r.appointmentDate;
    return (
      appointmentDate.getDate() === selectedDate.getDate() &&
      appointmentDate.getMonth() === selectedDate.getMonth() &&
      appointmentDate.getFullYear() === selectedDate.getFullYear()
    );
  });

  // Calculate appointment statistics
  const totalAppointments = patientRecords.length;
  const todayCount = todayAppointments.length;
  const upcomingCount = patientRecords.filter(r => r.appointmentDate > new Date()).length;
  const completedCount = patientRecords.filter(r => r.status === 'Resolved').length;
  const noShowCount = patientRecords.filter(r => r.noShow).length;

  // Apply filters
  const filteredAppointments = todayAppointments.filter(appointment => {
    const matchesDepartment = filterDepartment === 'All' || appointment.department === filterDepartment;
    const matchesStatus = filterStatus === 'All' || appointment.status === filterStatus;
    const matchesDoctor = filterDoctor === 'All' || appointment.doctorAssigned === filterDoctor;
    const matchesSearch = appointment.patientName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDepartment && matchesStatus && matchesDoctor && matchesSearch;
  });

  const departments = Array.from(new Set(patientRecords.map(r => r.department)));
  const doctorNames = Array.from(new Set(patientRecords.map(r => r.doctorAssigned).filter(Boolean)));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Appointments Management</h1>
        <p className="text-gray-600">Schedule and manage patient appointments</p>
      </div>

      {/* Appointment Options Bar */}
      <Card className="p-4 bg-white">
        <div className="flex flex-wrap items-center gap-4">
          {/* View Mode Selector */}
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('day')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'day'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Day
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'week'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setViewMode('month')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'month'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Month
            </button>
          </div>

          {/* Search */}
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search patient..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Department Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Status</option>
            <option value="Open">Open</option>
            <option value="Resolved">Resolved</option>
          </select>

          {/* Doctor Filter */}
          <select
            value={filterDoctor}
            onChange={(e) => setFilterDoctor(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Doctors</option>
            {doctorNames.map(doc => (
              <option key={doc} value={doc}>{doc}</option>
            ))}
          </select>

          {/* Action Buttons */}
          <button
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            onClick={() => setShowNewAppointmentModal(true)}
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Appointment</span>
          </button>

          <button
            className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            onClick={handleExport}
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </Card>

      {/* Appointment Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-blue-50 p-4 rounded-xl shadow-sm border border-blue-200">
          <p className="text-sm text-blue-600 mb-1">Today's Appointments</p>
          <p className="text-2xl font-bold text-blue-700">{todayCount}</p>
          <p className="text-xs text-blue-400 mt-1">{format(selectedDate, 'MMM dd, yyyy')}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-xl shadow-sm border border-green-200">
          <p className="text-sm text-green-600 mb-1">Completed</p>
          <p className="text-2xl font-bold text-green-700">{completedCount}</p>
          <p className="text-xs text-green-400 mt-1">{((completedCount / totalAppointments) * 100).toFixed(1)}% completion</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-xl shadow-sm border border-purple-200">
          <p className="text-sm text-purple-600 mb-1">Upcoming</p>
          <p className="text-2xl font-bold text-purple-700">{upcomingCount}</p>
          <p className="text-xs text-purple-400 mt-1">Future scheduled</p>
        </div>
        <div className="bg-orange-50 p-4 rounded-xl shadow-sm border border-orange-200">
          <p className="text-sm text-orange-600 mb-1">Total Appointments</p>
          <p className="text-2xl font-bold text-orange-700">{totalAppointments}</p>
          <p className="text-xs text-orange-400 mt-1">All records</p>
        </div>
        <div className="bg-red-50 p-4 rounded-xl shadow-sm border border-red-200">
          <p className="text-sm text-red-600 mb-1">No-Shows</p>
          <p className="text-2xl font-bold text-red-700">{noShowCount}</p>
          <p className="text-xs text-red-400 mt-1">{((noShowCount / totalAppointments) * 100).toFixed(1)}% rate</p>
        </div>
      </div>

      {/* Weekly Calendar View */}
      <Card className="p-6 bg-white">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Weekly Schedule</h2>
        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((day, index) => {
            const dayAppointments = patientRecords.filter(r => {
              const appointmentDate = r.appointmentDate;
              return (
                appointmentDate.getDate() === day.getDate() &&
                appointmentDate.getMonth() === day.getMonth() &&
                appointmentDate.getFullYear() === day.getFullYear()
              );
            });

            const isToday = day.toDateString() === new Date().toDateString();
            const isSelected = day.toDateString() === selectedDate.toDateString();

            return (
              <button
                key={index}
                onClick={() => setSelectedDate(day)}
                className={`p-3 rounded-lg text-center transition-all ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-lg'
                    : isToday
                    ? 'bg-blue-100 text-blue-700 border-2 border-blue-500'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                <p className="text-xs font-medium mb-1">{format(day, 'EEE')}</p>
                <p className="text-lg font-bold">{format(day, 'd')}</p>
                <p className="text-xs mt-1">{dayAppointments.length} appts</p>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Today's Appointment Details */}
      <Card className="p-6 bg-white">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Appointments for {format(selectedDate, 'MMMM dd, yyyy')}
        </h2>
        <div className="space-y-3">
          {filteredAppointments.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No appointments scheduled for this day</p>
          ) : (
            filteredAppointments.slice(0, 10).map((appointment) => (
              <div
                key={appointment.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                    appointment.priority === 'Critical' ? 'bg-red-500' :
                    appointment.priority === 'High' ? 'bg-orange-500' :
                    appointment.priority === 'Medium' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`}>
                    {appointment.patientName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <p className="font-semibold text-gray-900">{appointment.patientName}</p>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {appointment.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {format(appointment.appointmentDate, 'hh:mm a')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Stethoscope className="w-3 h-3" />
                        {appointment.doctorAssigned}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {appointment.phoneNumber}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {/* Call Button */}
                  <button
                    onClick={() => handleCallPatient(appointment.patientName, appointment.phoneNumber)}
                    className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    <Phone className="w-3 h-3" />
                    Call
                  </button>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    appointment.status === 'Open' ? 'bg-blue-100 text-blue-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {appointment.status}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    appointment.priority === 'Critical' ? 'bg-red-100 text-red-700' :
                    appointment.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                    appointment.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {appointment.priority}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>

      {/* Daily Appointments Summary */}
      <DailyAppointments data={patientRecords} />

      {/* Appointments Chart */}
      <AppointmentsChart data={patientRecords} />

      {/* New Appointment Modal */}
      <NewAppointmentModal
        isOpen={showNewAppointmentModal}
        onClose={() => setShowNewAppointmentModal(false)}
        onAddAppointment={handleAddAppointment}
      />
    </div>
  );
}