// Mock data generation for CareOps dashboard

export interface PatientRecord {
  id: string;
  patientName: string;
  department: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  appointmentDate: Date;
  dischargeDate: Date | null;
  status: 'Open' | 'Resolved';
  resolutionTime: number; // in hours
  age: number;
  gender: 'Male' | 'Female';
  patientType: 'Inpatient' | 'Outpatient' | 'Emergency' | 'ICU' | 'General Ward';
  assignedDoctor: string;
  doctorAssigned: string; // Added for consistency with appointments
  shift: 'Day' | 'Night';
  noShow: boolean;
  dischargeReason?: string;
  outcome?: string;
  followUpDate?: Date | null;
  phoneNumber: string; // Added for call functionality
  complaints?: string; // Added for appointment reason
}

export interface Doctor {
  id: string;
  name: string;
  department: string;
  specialization: string;
  available: boolean;
  shift: 'Day' | 'Night' | 'Both';
  patientsAssigned: number;
  experience: number; // years
  status?: 'Active' | 'On Leave'; // Added for staff tracking
}

const departments = ['Cardiology', 'Ortho', 'Pediatrics', 'ICU', 'Emergency', 'Neurology', 'Gynecology'];
const priorities: ('Low' | 'Medium' | 'High' | 'Critical')[] = ['Low', 'Medium', 'High', 'Critical'];
const patientTypes: ('Inpatient' | 'Outpatient' | 'Emergency' | 'ICU' | 'General Ward')[] = ['Inpatient', 'Outpatient', 'Emergency', 'ICU', 'General Ward'];
const firstNames = ['John', 'Sarah', 'Michael', 'Emma', 'James', 'Olivia', 'Robert', 'Ava', 'William', 'Isabella', 
  'David', 'Sophia', 'Richard', 'Charlotte', 'Joseph', 'Mia', 'Thomas', 'Amelia', 'Charles', 'Harper',
  'Daniel', 'Evelyn', 'Matthew', 'Abigail', 'Anthony', 'Emily', 'Donald', 'Elizabeth', 'Mark', 'Sofia',
  'Paul', 'Avery', 'Steven', 'Ella', 'Andrew', 'Scarlett', 'Joshua', 'Grace', 'Kenneth', 'Chloe',
  'Kevin', 'Victoria', 'Brian', 'Riley', 'George', 'Aria', 'Edward', 'Lily', 'Ronald', 'Aubrey'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
  'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
  'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson',
  'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores'];
const doctors = ['Dr. Anderson', 'Dr. Brown', 'Dr. Chen', 'Dr. Davis', 'Dr. Evans', 'Dr. Foster', 'Dr. Garcia', 'Dr. Hall', 'Dr. Ito', 'Dr. Jackson'];
const dischargeReasons = ['Recovery Complete', 'Transferred', 'Home Care', 'Specialist Referral', 'Patient Request', 'Insurance Change'];
const outcomes = ['Fully Recovered', 'Improving', 'Stable', 'Requires Follow-up', 'Transferred'];

const doctorSpecializations = [
  'Cardiologist', 'Orthopedic Surgeon', 'Pediatrician', 'Intensivist', 
  'Emergency Medicine', 'Neurologist', 'Gynecologist'
];

// Generate doctors data
function generateDoctors(): Doctor[] {
  const doctorsList: Doctor[] = [
    { id: 'D001', name: 'Dr. Anderson', department: 'Cardiology', specialization: 'Cardiologist', available: true, shift: 'Day', patientsAssigned: 12, experience: 15, status: 'Active' },
    { id: 'D002', name: 'Dr. Brown', department: 'Ortho', specialization: 'Orthopedic Surgeon', available: true, shift: 'Day', patientsAssigned: 8, experience: 12, status: 'Active' },
    { id: 'D003', name: 'Dr. Chen', department: 'Pediatrics', specialization: 'Pediatrician', available: false, shift: 'Night', patientsAssigned: 15, experience: 10, status: 'On Leave' },
    { id: 'D004', name: 'Dr. Davis', department: 'ICU', specialization: 'Intensivist', available: true, shift: 'Both', patientsAssigned: 20, experience: 18, status: 'Active' },
    { id: 'D005', name: 'Dr. Evans', department: 'Emergency', specialization: 'Emergency Medicine', available: true, shift: 'Day', patientsAssigned: 25, experience: 8, status: 'Active' },
    { id: 'D006', name: 'Dr. Foster', department: 'Neurology', specialization: 'Neurologist', available: false, shift: 'Day', patientsAssigned: 10, experience: 20, status: 'On Leave' },
    { id: 'D007', name: 'Dr. Garcia', department: 'Gynecology', specialization: 'Gynecologist', available: true, shift: 'Night', patientsAssigned: 14, experience: 14, status: 'Active' },
    { id: 'D008', name: 'Dr. Hall', department: 'Cardiology', specialization: 'Cardiologist', available: true, shift: 'Night', patientsAssigned: 11, experience: 9, status: 'Active' },
    { id: 'D009', name: 'Dr. Ito', department: 'Ortho', specialization: 'Orthopedic Surgeon', available: false, shift: 'Both', patientsAssigned: 13, experience: 16, status: 'On Leave' },
    { id: 'D010', name: 'Dr. Jackson', department: 'Emergency', specialization: 'Emergency Medicine', available: true, shift: 'Both', patientsAssigned: 22, experience: 11, status: 'Active' },
  ];
  return doctorsList;
}

export const doctorsList = generateDoctors();

function randomDate(start: Date, end: Date): Date {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function generatePatientHistory(): PatientRecord[] {
  const records: PatientRecord[] = [];
  const today = new Date();
  const tenYearsAgo = new Date(today.getFullYear() - 10, today.getMonth(), today.getDate());
  
  // Generate 100 records spanning 10 years
  for (let i = 0; i < 100; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const patientName = `${firstName} ${lastName}`;
    
    const appointmentDate = randomDate(tenYearsAgo, today);
    const isResolved = Math.random() > 0.3; // 70% resolved
    const resolutionHours = Math.floor(Math.random() * 168) + 1; // 1-168 hours
    
    const dischargeDate = isResolved 
      ? new Date(appointmentDate.getTime() + resolutionHours * 60 * 60 * 1000)
      : null;
    
    const priority = priorities[Math.floor(Math.random() * priorities.length)];
    const department = departments[Math.floor(Math.random() * departments.length)];
    const patientType = patientTypes[Math.floor(Math.random() * patientTypes.length)];
    
    records.push({
      id: `P${String(i + 1).padStart(4, '0')}`,
      patientName,
      department,
      priority,
      appointmentDate,
      dischargeDate,
      status: isResolved ? 'Resolved' : 'Open',
      resolutionTime: resolutionHours,
      age: Math.floor(Math.random() * 80) + 1,
      gender: Math.random() > 0.5 ? 'Male' : 'Female',
      patientType,
      assignedDoctor: doctors[Math.floor(Math.random() * doctors.length)],
      doctorAssigned: doctors[Math.floor(Math.random() * doctors.length)], // Added for consistency with appointments
      shift: Math.random() > 0.5 ? 'Day' : 'Night',
      noShow: Math.random() > 0.85, // 15% no-show rate
      dischargeReason: isResolved ? dischargeReasons[Math.floor(Math.random() * dischargeReasons.length)] : undefined,
      outcome: isResolved ? outcomes[Math.floor(Math.random() * outcomes.length)] : undefined,
      followUpDate: isResolved && Math.random() > 0.5 
        ? new Date(dischargeDate!.getTime() + Math.random() * 30 * 24 * 60 * 60 * 1000) 
        : null,
      phoneNumber: `+1-${Math.floor(Math.random() * 1000)}-${Math.floor(Math.random() * 1000)}-${Math.floor(Math.random() * 10000)}`, // Added for call functionality
      complaints: `Complaint ${Math.floor(Math.random() * 10) + 1}`, // Added for appointment reason
    });
  }
  
  return records.sort((a, b) => b.appointmentDate.getTime() - a.appointmentDate.getTime());
}

export const patientRecords = generatePatientHistory();

// Helper functions for filtering
export function filterByDateRange(records: PatientRecord[], startDate: Date | null, endDate: Date | null): PatientRecord[] {
  if (!startDate && !endDate) return records;
  
  return records.filter(record => {
    const date = record.appointmentDate;
    if (startDate && endDate) {
      return date >= startDate && date <= endDate;
    } else if (startDate) {
      return date >= startDate;
    } else if (endDate) {
      return date <= endDate;
    }
    return true;
  });
}

export function filterByDepartment(records: PatientRecord[], department: string | null): PatientRecord[] {
  if (!department || department === 'All') return records;
  return records.filter(record => record.department === department);
}

export function filterByPriority(records: PatientRecord[], priority: string | null): PatientRecord[] {
  if (!priority || priority === 'All') return records;
  return records.filter(record => record.priority === priority);
}

export function filterByPatientName(records: PatientRecord[], searchTerm: string): PatientRecord[] {
  if (!searchTerm) return records;
  const lower = searchTerm.toLowerCase();
  return records.filter(record => record.patientName.toLowerCase().includes(lower));
}

export function getPatientHistory(records: PatientRecord[], patientName: string): PatientRecord[] {
  return records.filter(record => record.patientName === patientName)
    .sort((a, b) => b.appointmentDate.getTime() - a.appointmentDate.getTime());
}