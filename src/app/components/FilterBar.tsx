import { Calendar as CalendarIcon, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { format, parse } from 'date-fns';
import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface FilterBarProps {
  selectedDate: Date | undefined;
  onDateSelect: (date: Date | undefined) => void;
  department: string;
  onDepartmentChange: (dept: string) => void;
  priority: string;
  onPriorityChange: (priority: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onTodayClick: () => void;
}

const departments = ['All', 'Cardiology', 'Ortho', 'Pediatrics', 'ICU', 'Emergency', 'Neurology', 'Gynecology'];
const priorities = ['All', 'Low', 'Medium', 'High', 'Critical'];

const priorityColors = {
  Low: 'bg-green-100 text-green-700 border-green-300',
  Medium: 'bg-yellow-100 text-yellow-700 border-yellow-300',
  High: 'bg-orange-100 text-orange-700 border-orange-300',
  Critical: 'bg-red-100 text-red-700 border-red-300',
};

export function FilterBar({
  selectedDate,
  onDateSelect,
  department,
  onDepartmentChange,
  priority,
  onPriorityChange,
  searchTerm,
  onSearchChange,
  onTodayClick,
}: FilterBarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [dateInput, setDateInput] = useState('');
  const { t } = useLanguage();

  // Update current date/time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  // Sync date input with selected date
  useEffect(() => {
    if (selectedDate) {
      setDateInput(format(selectedDate, 'MM/dd/yyyy'));
    } else {
      setDateInput('');
    }
  }, [selectedDate]);

  // Handle manual date input
  const handleDateInputChange = (value: string) => {
    setDateInput(value);
    
    if (!value) {
      onDateSelect(undefined);
      return;
    }

    // Try to parse different date formats
    const formats = ['MM/dd/yyyy', 'yyyy-MM-dd', 'MMM dd, yyyy', 'M/d/yyyy'];
    for (const formatStr of formats) {
      try {
        const parsedDate = parse(value, formatStr, new Date());
        if (!isNaN(parsedDate.getTime()) && value.length >= 6) {
          onDateSelect(parsedDate);
          return;
        }
      } catch (e) {
        // Continue to next format
      }
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 space-y-4">
      {/* Daily Update Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-md p-3 mb-2">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-blue-900">{t('filter.dailyUpdate')}</h3>
            <p className="text-xs text-blue-700">
              {format(currentDate, 'EEEE, MMMM d, yyyy')}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-blue-600">{t('filter.lastUpdated')}</p>
            <p className="text-sm font-medium text-blue-900">
              {format(currentDate, 'h:mm a')}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        {/* Calendar Widget with Type Input */}
        <div className="flex items-center gap-2">
          <Input
            placeholder="MM/DD/YYYY"
            value={dateInput}
            onChange={(e) => handleDateInputChange(e.target.value)}
            className="w-[140px]"
          />
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="justify-start text-left">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {selectedDate ? format(selectedDate, 'PPP') : t('filter.selectDate')}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => {
                  onDateSelect(date);
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Today Button */}
        <Button onClick={onTodayClick} variant="default" className="bg-blue-600 hover:bg-blue-700">
          {t('filter.today')}
        </Button>

        {/* Department Dropdown */}
        <Select value={department} onValueChange={onDepartmentChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder={t('filter.department')} />
          </SelectTrigger>
          <SelectContent>
            {departments.map((dept) => (
              <SelectItem key={dept} value={dept}>
                {dept === 'All' ? t('filter.department') : dept}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Priority Dropdown */}
        <Select value={priority} onValueChange={onPriorityChange}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder={t('filter.priority')} />
          </SelectTrigger>
          <SelectContent>
            {priorities.map((pri) => (
              <SelectItem key={pri} value={pri}>
                <div className="flex items-center gap-2">
                  {pri !== 'All' && (
                    <span className={`w-3 h-3 rounded-full ${
                      pri === 'Low' ? 'bg-green-500' :
                      pri === 'Medium' ? 'bg-yellow-500' :
                      pri === 'High' ? 'bg-orange-500' :
                      'bg-red-500'
                    }`} />
                  )}
                  {pri === 'All' ? t('filter.priority') : pri}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Search Box */}
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder={t('filter.searchPatient')}
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>
    </div>
  );
}