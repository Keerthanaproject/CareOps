import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AlertCircle, Users, Bed, Clock, TrendingUp, Calendar, Activity, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { PatientRecord } from '../utils/mockData';
import { differenceInHours, isToday, isTomorrow } from 'date-fns';

interface SystemAlertsProps {
  data: PatientRecord[];
  totalBeds?: number;
}

export function SystemAlerts({ data, totalBeds = 200 }: SystemAlertsProps) {
  const alerts = [];

  // Check for critical cases
  const criticalCases = data.filter(r => r.priority === 'Critical' && r.status === 'Open').length;
  if (criticalCases > 5) {
    alerts.push({
      icon: AlertCircle,
      title: 'High Critical Cases',
      description: `${criticalCases} critical priority cases require immediate attention.`,
      variant: 'destructive' as const,
      priority: 1,
    });
  } else if (criticalCases > 0) {
    alerts.push({
      icon: AlertTriangle,
      title: 'Critical Cases',
      description: `${criticalCases} critical priority case${criticalCases > 1 ? 's' : ''} pending.`,
      variant: 'default' as const,
      priority: 2,
    });
  }

  // Check backlog
  const backlog = data.filter(r => r.status === 'Open').length;
  if (backlog > 30) {
    alerts.push({
      icon: Clock,
      title: 'High Backlog Alert',
      description: `${backlog} open cases pending resolution. Consider staff allocation.`,
      variant: 'destructive' as const,
      priority: 1,
    });
  } else if (backlog > 20) {
    alerts.push({
      icon: Clock,
      title: 'Moderate Backlog',
      description: `${backlog} open cases in queue.`,
      variant: 'default' as const,
      priority: 3,
    });
  }

  // Check bed occupancy
  const occupiedBeds = data.filter(r => r.status === 'Open' && (r.patientType === 'Inpatient' || r.patientType === 'ICU')).length;
  const occupancyRate = (occupiedBeds / totalBeds) * 100;
  
  if (occupancyRate > 90) {
    alerts.push({
      icon: Bed,
      title: 'Critical Bed Occupancy',
      description: `Bed occupancy at ${occupancyRate.toFixed(1)}% (${occupiedBeds}/${totalBeds}). Immediate action required.`,
      variant: 'destructive' as const,
      priority: 1,
    });
  } else if (occupancyRate > 80) {
    alerts.push({
      icon: Bed,
      title: 'High Bed Occupancy',
      description: `Bed occupancy at ${occupancyRate.toFixed(1)}% (${occupiedBeds}/${totalBeds}).`,
      variant: 'default' as const,
      priority: 2,
    });
  }

  // Check staff shortage
  const totalStaff = 140;
  const activePatients = data.filter(r => r.status === 'Open').length;
  const patientToStaffRatio = activePatients / totalStaff;
  
  if (patientToStaffRatio > 3) {
    alerts.push({
      icon: Users,
      title: 'Staff Shortage Alert',
      description: `Patient-to-staff ratio is ${patientToStaffRatio.toFixed(1)}:1. Additional staff needed urgently.`,
      variant: 'destructive' as const,
      priority: 1,
    });
  } else if (patientToStaffRatio > 2) {
    alerts.push({
      icon: Users,
      title: 'Staff Attention Required',
      description: `Patient-to-staff ratio is ${patientToStaffRatio.toFixed(1)}:1. Monitor staffing levels.`,
      variant: 'default' as const,
      priority: 3,
    });
  }

  // Check for long-waiting patients (cases open for more than 24 hours)
  const now = new Date();
  const longWaitingPatients = data.filter(r => {
    if (r.status !== 'Open') return false;
    const hoursSinceAppointment = differenceInHours(now, r.appointmentDate);
    return hoursSinceAppointment > 24;
  }).length;

  if (longWaitingPatients > 10) {
    alerts.push({
      icon: Clock,
      title: 'Extended Wait Times',
      description: `${longWaitingPatients} patients waiting over 24 hours. Review triage process.`,
      variant: 'destructive' as const,
      priority: 2,
    });
  } else if (longWaitingPatients > 5) {
    alerts.push({
      icon: Clock,
      title: 'Wait Time Notice',
      description: `${longWaitingPatients} patients have been waiting over 24 hours.`,
      variant: 'default' as const,
      priority: 3,
    });
  }

  // Check for today's appointments
  const todayAppointments = data.filter(r => isToday(r.appointmentDate)).length;
  if (todayAppointments > 50) {
    alerts.push({
      icon: Calendar,
      title: 'High Appointment Volume',
      description: `${todayAppointments} appointments scheduled for today. Ensure adequate staffing.`,
      variant: 'default' as const,
      priority: 3,
    });
  }

  // Check for tomorrow's appointments
  const tomorrowAppointments = data.filter(r => isTomorrow(r.appointmentDate)).length;
  if (tomorrowAppointments > 60) {
    alerts.push({
      icon: Calendar,
      title: 'Tomorrow\'s High Volume',
      description: `${tomorrowAppointments} appointments scheduled for tomorrow. Prepare resources.`,
      variant: 'default' as const,
      priority: 4,
    });
  }

  // Check ICU occupancy
  const icuPatients = data.filter(r => r.status === 'Open' && r.patientType === 'ICU').length;
  const icuCapacity = 30; // Mock ICU capacity
  const icuOccupancyRate = (icuPatients / icuCapacity) * 100;

  if (icuOccupancyRate > 90) {
    alerts.push({
      icon: Activity,
      title: 'Critical ICU Capacity',
      description: `ICU at ${icuOccupancyRate.toFixed(1)}% capacity (${icuPatients}/${icuCapacity}). Critical level.`,
      variant: 'destructive' as const,
      priority: 1,
    });
  } else if (icuOccupancyRate > 75) {
    alerts.push({
      icon: Activity,
      title: 'High ICU Occupancy',
      description: `ICU at ${icuOccupancyRate.toFixed(1)}% capacity (${icuPatients}/${icuCapacity}).`,
      variant: 'default' as const,
      priority: 2,
    });
  }

  // Sort alerts by priority
  alerts.sort((a, b) => a.priority - b.priority);

  return (
    <div className="space-y-3">
      {alerts.length === 0 ? (
        <Alert className="bg-green-50 border-green-200">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-800">All Systems Normal</AlertTitle>
          <AlertDescription className="text-green-700">
            No critical alerts. CareOps operations are running smoothly.
          </AlertDescription>
        </Alert>
      ) : (
        alerts.map((alert, index) => (
          <Alert key={index} variant={alert.variant}>
            <alert.icon className="h-4 w-4" />
            <AlertTitle>{alert.title}</AlertTitle>
            <AlertDescription>{alert.description}</AlertDescription>
          </Alert>
        ))
      )}
    </div>
  );
}