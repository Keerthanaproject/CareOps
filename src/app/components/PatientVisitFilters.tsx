import { Card } from './ui/card';
import { Button } from './ui/button';
import { Users } from 'lucide-react';

interface PatientVisitFiltersProps {
  selectedPeriod: 'daily' | 'weekly' | 'monthly' | 'yearly';
  onPeriodChange: (period: 'daily' | 'weekly' | 'monthly' | 'yearly') => void;
  count: number;
}

export function PatientVisitFilters({ selectedPeriod, onPeriodChange, count }: PatientVisitFiltersProps) {
  return (
    <Card className="p-6 bg-white">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Total Patients Visited</h3>
        </div>
        <p className="text-3xl font-semibold text-blue-600">{count}</p>
      </div>
      
      <div className="flex gap-2">
        <Button
          size="sm"
          variant={selectedPeriod === 'daily' ? 'default' : 'outline'}
          onClick={() => onPeriodChange('daily')}
          className={selectedPeriod === 'daily' ? 'bg-blue-600' : ''}
        >
          Daily
        </Button>
        <Button
          size="sm"
          variant={selectedPeriod === 'weekly' ? 'default' : 'outline'}
          onClick={() => onPeriodChange('weekly')}
          className={selectedPeriod === 'weekly' ? 'bg-blue-600' : ''}
        >
          Weekly
        </Button>
        <Button
          size="sm"
          variant={selectedPeriod === 'monthly' ? 'default' : 'outline'}
          onClick={() => onPeriodChange('monthly')}
          className={selectedPeriod === 'monthly' ? 'bg-blue-600' : ''}
        >
          Monthly
        </Button>
        <Button
          size="sm"
          variant={selectedPeriod === 'yearly' ? 'default' : 'outline'}
          onClick={() => onPeriodChange('yearly')}
          className={selectedPeriod === 'yearly' ? 'bg-blue-600' : ''}
        >
          Yearly
        </Button>
      </div>
    </Card>
  );
}
