import { useState } from 'react';
import { PatientDataTable } from '../PatientDataTable';
import { PatientDetailsPanel } from '../PatientDetailsPanel';
import { PatientSegmentation } from '../PatientSegmentation';
import { DepartmentPatientStatus } from '../DepartmentPatientStatus';
import { FilterBar } from '../FilterBar';
import { PatientRecord, getPatientHistory } from '../../utils/mockData';

interface PatientsViewProps {
  patientRecords: PatientRecord[];
  onUpdateRecord: (record: PatientRecord) => void;
  onAddRecord: (record: PatientRecord) => void;
  filteredData: PatientRecord[];
  selectedDate?: Date;
  onDateSelect: (date?: Date) => void;
  department: string;
  onDepartmentChange: (dept: string) => void;
  priority: string;
  onPriorityChange: (priority: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onTodayClick: () => void;
}

export function PatientsView({
  patientRecords,
  onUpdateRecord,
  onAddRecord,
  filteredData,
  selectedDate,
  onDateSelect,
  department,
  onDepartmentChange,
  priority,
  onPriorityChange,
  searchTerm,
  onSearchChange,
  onTodayClick,
}: PatientsViewProps) {
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord | null>(null);

  const handlePatientClick = (patient: PatientRecord) => {
    setSelectedPatient(patient);
  };

  const patientHistory = selectedPatient 
    ? getPatientHistory(patientRecords, selectedPatient.patientName)
    : [];

  // Calculate patient statistics
  const totalPatients = filteredData.length;
  const activePatients = filteredData.filter(r => r.status === 'Open').length;
  const inpatients = filteredData.filter(r => r.patientType === 'Inpatient').length;
  const outpatients = filteredData.filter(r => r.patientType === 'Outpatient').length;
  const emergencyPatients = filteredData.filter(r => r.patientType === 'Emergency').length;
  const icuPatients = filteredData.filter(r => r.patientType === 'ICU').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Patient Management</h1>
        <p className="text-gray-600">Comprehensive patient records and analytics</p>
      </div>

      {/* Filter Bar */}
      <FilterBar
        selectedDate={selectedDate}
        onDateSelect={onDateSelect}
        department={department}
        onDepartmentChange={onDepartmentChange}
        priority={priority}
        onPriorityChange={onPriorityChange}
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
        onTodayClick={onTodayClick}
      />

      {/* Patient Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-sm text-gray-500 mb-1">Total Patients</p>
          <p className="text-2xl font-bold text-gray-900">{totalPatients}</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-xl shadow-sm border border-blue-200">
          <p className="text-sm text-blue-600 mb-1">Active Cases</p>
          <p className="text-2xl font-bold text-blue-700">{activePatients}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-xl shadow-sm border border-green-200">
          <p className="text-sm text-green-600 mb-1">Inpatients</p>
          <p className="text-2xl font-bold text-green-700">{inpatients}</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-xl shadow-sm border border-purple-200">
          <p className="text-sm text-purple-600 mb-1">Outpatients</p>
          <p className="text-2xl font-bold text-purple-700">{outpatients}</p>
        </div>
        <div className="bg-red-50 p-4 rounded-xl shadow-sm border border-red-200">
          <p className="text-sm text-red-600 mb-1">Emergency</p>
          <p className="text-2xl font-bold text-red-700">{emergencyPatients}</p>
        </div>
        <div className="bg-orange-50 p-4 rounded-xl shadow-sm border border-orange-200">
          <p className="text-sm text-orange-600 mb-1">ICU</p>
          <p className="text-2xl font-bold text-orange-700">{icuPatients}</p>
        </div>
      </div>

      {/* Department Patient Status */}
      <DepartmentPatientStatus data={filteredData} />

      {/* Patient Segmentation */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Patient Demographics & Segmentation</h2>
        <PatientSegmentation data={filteredData} />
      </div>

      {/* Patient Data Table */}
      <PatientDataTable 
        data={filteredData} 
        onPatientClick={handlePatientClick}
        onUpdateRecord={onUpdateRecord}
        onAddRecord={onAddRecord}
      />

      {/* Patient Details Panel */}
      {selectedPatient && (
        <PatientDetailsPanel
          patient={selectedPatient}
          patientHistory={patientHistory}
          onClose={() => setSelectedPatient(null)}
        />
      )}
    </div>
  );
}
