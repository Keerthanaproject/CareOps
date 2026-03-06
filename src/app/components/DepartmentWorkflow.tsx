import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Edit2, Save, X } from 'lucide-react';
import { PatientRecord } from '../utils/mockData';
import { useLanguage } from '../contexts/LanguageContext';

interface DepartmentWorkflowProps {
  data: PatientRecord[];
}

interface DepartmentData {
  name: string;
  resolved: number;
  escalated: number;
  pending: number;
}

const COLORS = {
  resolved: '#10B981',  // Green
  escalated: '#EF4444', // Red
  pending: '#F59E0B',   // Amber
};

const defaultDepartments: DepartmentData[] = [
  { name: 'Cardiology', resolved: 45, escalated: 8, pending: 12 },
  { name: 'Emergency', resolved: 38, escalated: 15, pending: 22 },
  { name: 'Pediatrics', resolved: 52, escalated: 5, pending: 8 },
  { name: 'Neurology', resolved: 33, escalated: 12, pending: 18 },
  { name: 'Ortho', resolved: 41, escalated: 6, pending: 14 },
  { name: 'ICU', resolved: 28, escalated: 20, pending: 15 },
];

const headerColors = [
  '#3B82F6', // Blue
  '#EF4444', // Red
  '#10B981', // Green
  '#F59E0B', // Amber
  '#8B5CF6', // Purple
  '#EC4899', // Pink
];

export function DepartmentWorkflow({ data }: DepartmentWorkflowProps) {
  const { t } = useLanguage();
  const [departments, setDepartments] = useState<DepartmentData[]>(defaultDepartments);
  const [isEditing, setIsEditing] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editValues, setEditValues] = useState<DepartmentData | null>(null);

  const handleEditClick = (index: number) => {
    setEditingIndex(index);
    setEditValues({ ...departments[index] });
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editingIndex !== null && editValues) {
      const newDepartments = [...departments];
      newDepartments[editingIndex] = editValues;
      setDepartments(newDepartments);
      setEditingIndex(null);
      setEditValues(null);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditingIndex(null);
    setEditValues(null);
    setIsEditing(false);
  };

  const handleInputChange = (field: 'resolved' | 'escalated' | 'pending', value: string) => {
    if (editValues) {
      const numValue = Math.max(0, parseInt(value) || 0);
      setEditValues({ ...editValues, [field]: numValue });
    }
  };

  return (
    <div className="w-full">
      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mb-6 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: COLORS.resolved }} />
          <span className="text-sm font-medium text-gray-700">RESOLVED</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: COLORS.escalated }} />
          <span className="text-sm font-medium text-gray-700">ESCALATED</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: COLORS.pending }} />
          <span className="text-sm font-medium text-gray-700">PENDING</span>
        </div>
      </div>

      {/* Department Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {departments.map((dept, index) => {
          const isCurrentlyEditing = editingIndex === index;
          const displayData = isCurrentlyEditing && editValues ? editValues : dept;
          const total = displayData.resolved + displayData.escalated + displayData.pending;
          
          const chartData = [
            { name: 'Resolved', value: displayData.resolved, color: COLORS.resolved },
            { name: 'Escalated', value: displayData.escalated, color: COLORS.escalated },
            { name: 'Pending', value: displayData.pending, color: COLORS.pending },
          ];

          return (
            <div
              key={dept.name}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
            >
              {/* Colored Header */}
              <div
                className="px-4 py-3 flex items-center justify-between"
                style={{ backgroundColor: headerColors[index] }}
              >
                <h3 className="text-white font-semibold text-sm">{dept.name}</h3>
                <button
                  onClick={() => isCurrentlyEditing ? handleCancel() : handleEditClick(index)}
                  className="text-white hover:bg-white/20 p-1.5 rounded-md transition-colors"
                  disabled={isEditing && !isCurrentlyEditing}
                >
                  {isCurrentlyEditing ? (
                    <X className="w-4 h-4" />
                  ) : (
                    <Edit2 className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Donut Chart */}
              <div className="p-4">
                <div className="relative">
                  <ResponsiveContainer width="100%" height={140}>
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={35}
                        outerRadius={55}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {chartData.map((entry, i) => (
                          <Cell key={`cell-${i}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Center Total */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">{total}</p>
                      <p className="text-xs text-gray-500">Total</p>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                {isCurrentlyEditing ? (
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-medium text-gray-600">Resolved:</label>
                      <input
                        type="number"
                        min="0"
                        value={editValues?.resolved || 0}
                        onChange={(e) => handleInputChange('resolved', e.target.value)}
                        className="w-16 px-2 py-1 text-xs border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-medium text-gray-600">Escalated:</label>
                      <input
                        type="number"
                        min="0"
                        value={editValues?.escalated || 0}
                        onChange={(e) => handleInputChange('escalated', e.target.value)}
                        className="w-16 px-2 py-1 text-xs border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-medium text-gray-600">Pending:</label>
                      <input
                        type="number"
                        min="0"
                        value={editValues?.pending || 0}
                        onChange={(e) => handleInputChange('pending', e.target.value)}
                        className="w-16 px-2 py-1 text-xs border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <button
                      onClick={handleSave}
                      className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-medium rounded-lg transition-colors"
                    >
                      <Save className="w-3 h-3" />
                      Save
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.resolved }} />
                        <span className="text-xs text-gray-600">Resolved</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{displayData.resolved}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.escalated }} />
                        <span className="text-xs text-gray-600">Escalated</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{displayData.escalated}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.pending }} />
                        <span className="text-xs text-gray-600">Pending</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{displayData.pending}</span>
                    </div>
                    
                    {/* Percentages */}
                    <div className="pt-2 border-t border-gray-100 mt-3">
                      <div className="grid grid-cols-3 gap-1 text-center">
                        <div>
                          <p className="text-xs font-semibold text-green-600">
                            {((displayData.resolved / total) * 100).toFixed(0)}%
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-red-600">
                            {((displayData.escalated / total) * 100).toFixed(0)}%
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-amber-600">
                            {((displayData.pending / total) * 100).toFixed(0)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}