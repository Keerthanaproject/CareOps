import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Bed, Edit, Check, X, Plus, Minus } from 'lucide-react';
import { Input } from './ui/input';
import { toast } from 'sonner';

interface BedOccupancyManagerProps {
  totalBeds: number;
  occupiedBeds: number;
  occupancyRate: number;
  onUpdateBeds: (newTotal: number) => void;
}

export function BedOccupancyManager({ 
  totalBeds, 
  occupiedBeds, 
  occupancyRate, 
  onUpdateBeds 
}: BedOccupancyManagerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(totalBeds);

  const handleSave = () => {
    if (editValue > 0 && editValue >= occupiedBeds) {
      onUpdateBeds(editValue);
      toast.success(`Total beds updated to ${editValue}`);
      setIsEditing(false);
    } else if (editValue < occupiedBeds) {
      toast.error(`Total beds cannot be less than occupied beds (${occupiedBeds})`);
    } else {
      toast.error('Total beds must be greater than 0');
    }
  };

  const handleCancel = () => {
    setEditValue(totalBeds);
    setIsEditing(false);
  };

  const adjustBeds = (delta: number) => {
    const newValue = editValue + delta;
    if (newValue > 0 && newValue >= occupiedBeds) {
      setEditValue(newValue);
    }
  };

  return (
    <Card className={`bg-white p-6 ${occupancyRate > 90 ? 'border-2 border-red-300' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-lg ${
            occupancyRate > 90 ? 'bg-red-100' : 'bg-violet-100'
          }`}>
            <Bed className={`h-6 w-6 ${
              occupancyRate > 90 ? 'text-red-600' : 'text-[#8B5CF6]'
            }`} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Bed Occupancy Management</h3>
            <p className="text-sm text-gray-600">Track and manage CareOps bed capacity</p>
          </div>
        </div>
        {!isEditing && (
          <Button
            onClick={() => setIsEditing(true)}
            variant="outline"
            size="sm"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Beds */}
        <div className="bg-violet-50 p-4 rounded-lg border border-violet-200">
          <div className="text-sm text-violet-700 mb-2">Total Beds</div>
          {isEditing ? (
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => adjustBeds(-10)}
                className="h-8 w-8 p-0"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                type="number"
                value={editValue}
                onChange={(e) => setEditValue(parseInt(e.target.value) || 0)}
                className="text-center font-bold text-2xl h-10"
                min="0"
              />
              <Button
                size="sm"
                variant="outline"
                onClick={() => adjustBeds(10)}
                className="h-8 w-8 p-0"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="text-3xl font-bold text-violet-900">{totalBeds}</div>
          )}
        </div>

        {/* Occupied Beds */}
        <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
          <div className="text-sm text-orange-700 mb-2">Occupied Beds</div>
          <div className="text-3xl font-bold text-orange-900">{occupiedBeds}</div>
        </div>

        {/* Occupancy Rate */}
        <div className={`p-4 rounded-lg border ${
          occupancyRate > 90 
            ? 'bg-red-50 border-red-200' 
            : 'bg-violet-50 border-violet-200'
        }`}>
          <div className={`text-sm mb-2 ${
            occupancyRate > 90 ? 'text-red-700' : 'text-violet-700'
          }`}>
            Occupancy Rate
          </div>
          <div className={`text-3xl font-bold ${
            occupancyRate > 90 ? 'text-red-900' : 'text-[#8B5CF6]'
          }`}>
            {occupancyRate}%
          </div>
        </div>
      </div>

      {/* Available Beds */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">Available Beds</span>
          <span className="text-xl font-bold text-gray-900">
            {isEditing ? editValue - occupiedBeds : totalBeds - occupiedBeds}
          </span>
        </div>
      </div>

      {/* Edit Actions */}
      {isEditing && (
        <div className="mt-4 flex gap-2">
          <Button
            onClick={handleSave}
            className="flex-1 bg-green-600 hover:bg-green-700"
          >
            <Check className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
          <Button
            onClick={handleCancel}
            variant="outline"
            className="flex-1"
          >
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
        </div>
      )}

      {/* Warning */}
      {occupancyRate > 90 && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800 font-medium">
            ⚠️ High occupancy alert! Consider adding more beds or expediting discharges.
          </p>
        </div>
      )}
    </Card>
  );
}