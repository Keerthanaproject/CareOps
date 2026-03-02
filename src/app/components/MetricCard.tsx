import { LucideIcon } from 'lucide-react';
import { Card } from './ui/card';

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  subtitle?: string;
  alert?: boolean;
  color?: 'blue' | 'teal' | 'red' | 'violet' | 'green' | 'orange';
}

const colorConfig = {
  blue: {
    bg: 'bg-blue-50',
    iconBg: 'bg-blue-100',
    icon: 'text-blue-600',
    text: 'text-blue-700',
    border: 'border-blue-300'
  },
  teal: {
    bg: 'bg-teal-50',
    iconBg: 'bg-teal-100',
    icon: 'text-teal-600',
    text: 'text-teal-700',
    border: 'border-teal-300'
  },
  red: {
    bg: 'bg-red-50',
    iconBg: 'bg-red-100',
    icon: 'text-red-600',
    text: 'text-red-700',
    border: 'border-red-300'
  },
  violet: {
    bg: 'bg-violet-50',
    iconBg: 'bg-violet-100',
    icon: 'text-[#8B5CF6]',
    text: 'text-violet-700',
    border: 'border-violet-300'
  },
  green: {
    bg: 'bg-green-50',
    iconBg: 'bg-green-100',
    icon: 'text-green-600',
    text: 'text-green-700',
    border: 'border-green-300'
  },
  orange: {
    bg: 'bg-orange-50',
    iconBg: 'bg-orange-100',
    icon: 'text-orange-600',
    text: 'text-orange-700',
    border: 'border-orange-300'
  }
};

export function MetricCard({ title, value, icon: Icon, subtitle, alert, color = 'blue' }: MetricCardProps) {
  const colors = alert ? colorConfig.red : colorConfig[color];
  
  return (
    <Card className={`p-4 ${alert ? `${colors.bg} border-2 ${colors.border}` : 'bg-white'}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-500">{title}</p>
          <p className={`text-2xl font-semibold mt-1 ${alert ? colors.text : 'text-gray-900'}`}>
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
          )}
        </div>
        <div className={`p-2 rounded-lg ${colors.iconBg}`}>
          <Icon className={`w-5 h-5 ${colors.icon}`} />
        </div>
      </div>
    </Card>
  );
}