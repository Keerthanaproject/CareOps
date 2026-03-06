import { WorkloadHeatmap } from '../WorkloadHeatmap';
import { ResolutionTrendChart } from '../ResolutionTrendChart';
import { OpenVsResolvedChart } from '../OpenVsResolvedChart';
import { AppointmentsChart } from '../AppointmentsChart';
import { DischargeChart } from '../DischargeChart';
import { PatientSegmentation } from '../PatientSegmentation';
import { DepartmentWorkflow } from '../DepartmentWorkflow';
import { PatientRecord } from '../../utils/mockData';
import { TrendingUp, TrendingDown, Activity, Users } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface AnalyticsViewProps {
  filteredData: PatientRecord[];
}

export function AnalyticsView({ filteredData }: AnalyticsViewProps) {
  const { t } = useLanguage();
  // Calculate analytics metrics
  const totalCases = filteredData.length;
  const openCases = filteredData.filter(r => r.status === 'Open').length;
  const resolvedCases = filteredData.filter(r => r.status === 'Resolved').length;
  const criticalCases = filteredData.filter(r => r.priority === 'Critical').length;
  
  const avgResolutionTime = resolvedCases > 0
    ? (filteredData.filter(r => r.status === 'Resolved').reduce((sum, r) => sum + r.resolutionTime, 0) / resolvedCases).toFixed(1)
    : '0.0';

  // Calculate trends (mock data for demonstration)
  const patientGrowth = '+12.5%';
  const resolutionImprovement = '-8.3%';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('analytics.title')}</h1>
        <p className="text-gray-600">{t('analytics.subtitle')}</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl shadow-lg text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-blue-100 text-sm">{t('analytics.totalCases')}</p>
            <Activity className="w-5 h-5 text-blue-200" />
          </div>
          <p className="text-3xl font-bold mb-1">{totalCases}</p>
          <div className="flex items-center gap-1 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>{patientGrowth} {t('analytics.fromLastMonth')}</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl shadow-lg text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-green-100 text-sm">{t('analytics.resolvedCases')}</p>
            <Users className="w-5 h-5 text-green-200" />
          </div>
          <p className="text-3xl font-bold mb-1">{resolvedCases}</p>
          <div className="flex items-center gap-1 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>{((resolvedCases / totalCases) * 100).toFixed(1)}% {t('analytics.resolutionRate')}</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-xl shadow-lg text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-orange-100 text-sm">{t('analytics.openCases')}</p>
            <Activity className="w-5 h-5 text-orange-200" />
          </div>
          <p className="text-3xl font-bold mb-1">{openCases}</p>
          <div className="flex items-center gap-1 text-sm">
            <span>{((openCases / totalCases) * 100).toFixed(1)}% {t('analytics.ofTotal')}</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 rounded-xl shadow-lg text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-red-100 text-sm">{t('analytics.avgResolution')}</p>
            <TrendingDown className="w-5 h-5 text-red-200" />
          </div>
          <p className="text-3xl font-bold mb-1">{avgResolutionTime}h</p>
          <div className="flex items-center gap-1 text-sm">
            <TrendingDown className="w-4 h-4" />
            <span>{resolutionImprovement} {t('analytics.improvement')}</span>
          </div>
        </div>
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WorkloadHeatmap data={filteredData} />
        <div className="space-y-6">
          <ResolutionTrendChart data={filteredData} />
          <OpenVsResolvedChart data={filteredData} />
        </div>
      </div>

      {/* Appointments & Discharges Section */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">{t('analytics.appointmentsDischarges')}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AppointmentsChart data={filteredData} />
          <DischargeChart data={filteredData} />
        </div>
      </div>

      {/* Patient Segmentation */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">{t('analytics.patientSegmentation')}</h2>
        <PatientSegmentation data={filteredData} />
      </div>

      {/* Department Workflow */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">{t('analytics.departmentPerformance')}</h2>
        <DepartmentWorkflow data={filteredData} />
      </div>
    </div>
  );
}