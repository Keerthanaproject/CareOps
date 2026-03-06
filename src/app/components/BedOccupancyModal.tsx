import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Card } from './ui/card';
import { Bed, Activity, AlertCircle, TrendingUp, Minus, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface BedOccupancyModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalBeds: number;
  occupiedBeds: number;
  occupancyRate: number;
  onUpdateBeds: (newTotal: number) => void;
}

export function BedOccupancyModal({
  isOpen,
  onClose,
  totalBeds,
  occupiedBeds,
  occupancyRate,
  onUpdateBeds,
}: BedOccupancyModalProps) {
  const { t } = useLanguage();
  const [editMode, setEditMode] = useState(false);
  const [newTotal, setNewTotal] = useState(totalBeds);

  const availableBeds = totalBeds - occupiedBeds;
  const criticalLevel = occupancyRate > 90;
  const warningLevel = occupancyRate > 80 && occupancyRate <= 90;

  const handleSave = () => {
    onUpdateBeds(newTotal);
    setEditMode(false);
  };

  const handleCancel = () => {
    setNewTotal(totalBeds);
    setEditMode(false);
  };

  const incrementBeds = () => {
    setNewTotal(prev => prev + 10);
  };

  const decrementBeds = () => {
    if (newTotal > occupiedBeds + 10) {
      setNewTotal(prev => prev - 10);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Bed className="h-6 w-6 text-blue-600" />
            {t('bed.title')}
          </DialogTitle>
          <p className="text-sm text-gray-600">{t('bed.subtitle')}</p>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className={`p-4 ${criticalLevel ? 'bg-red-50 border-red-200' : warningLevel ? 'bg-yellow-50 border-yellow-200' : 'bg-green-50 border-green-200'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{t('bed.rate')}</p>
                  <p className={`text-3xl font-bold ${criticalLevel ? 'text-red-600' : warningLevel ? 'text-yellow-600' : 'text-green-600'}`}>
                    {occupancyRate.toFixed(1)}%
                  </p>
                </div>
                <Activity className={`h-8 w-8 ${criticalLevel ? 'text-red-600' : warningLevel ? 'text-yellow-600' : 'text-green-600'}`} />
              </div>
              <div className="mt-2">
                {criticalLevel && (
                  <div className="flex items-center gap-1 text-red-600 text-xs">
                    <AlertCircle className="h-3 w-3" />
                    <span>Critical Level - Immediate Action Required</span>
                  </div>
                )}
                {warningLevel && (
                  <div className="flex items-center gap-1 text-yellow-600 text-xs">
                    <AlertCircle className="h-3 w-3" />
                    <span>Warning Level - Monitor Closely</span>
                  </div>
                )}
                {!criticalLevel && !warningLevel && (
                  <div className="flex items-center gap-1 text-green-600 text-xs">
                    <TrendingUp className="h-3 w-3" />
                    <span>Normal Level - Capacity Available</span>
                  </div>
                )}
              </div>
            </Card>

            <Card className="p-4 bg-blue-50 border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{t('bed.occupied')}</p>
                  <p className="text-3xl font-bold text-blue-600">{occupiedBeds}</p>
                </div>
                <Bed className="h-8 w-8 text-blue-600" />
              </div>
              <p className="text-xs text-gray-600 mt-2">Currently in use</p>
            </Card>

            <Card className="p-4 bg-purple-50 border-purple-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{t('bed.available')}</p>
                  <p className="text-3xl font-bold text-purple-600">{availableBeds}</p>
                </div>
                <Bed className="h-8 w-8 text-purple-600" />
              </div>
              <p className="text-xs text-gray-600 mt-2">Ready for patients</p>
            </Card>
          </div>

          {/* Bed Management Section */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{t('bed.total')}</h3>
                <p className="text-sm text-gray-600">Manage total bed capacity</p>
              </div>
              {!editMode && (
                <Button
                  onClick={() => setEditMode(true)}
                  variant="outline"
                  size="sm"
                >
                  {t('common.edit')}
                </Button>
              )}
            </div>

            {editMode ? (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Button
                    onClick={decrementBeds}
                    variant="outline"
                    size="icon"
                    disabled={newTotal <= occupiedBeds + 10}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <div className="flex-1">
                    <Label htmlFor="totalBeds">Total Beds</Label>
                    <Input
                      id="totalBeds"
                      type="number"
                      value={newTotal}
                      onChange={(e) => setNewTotal(Math.max(occupiedBeds, parseInt(e.target.value) || 0))}
                      min={occupiedBeds}
                      className="text-center text-xl font-bold"
                    />
                  </div>
                  <Button
                    onClick={incrementBeds}
                    variant="outline"
                    size="icon"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={handleSave}
                    className="flex-1"
                  >
                    {t('common.save')}
                  </Button>
                  <Button
                    onClick={handleCancel}
                    variant="outline"
                    className="flex-1"
                  >
                    {t('common.cancel')}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-5xl font-bold text-blue-600">{totalBeds}</p>
                <p className="text-sm text-gray-600 mt-2">Total bed capacity</p>
              </div>
            )}
          </Card>

          {/* Visual Representation */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Visual Bed Distribution</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex-1 h-8 bg-gray-200 rounded-lg overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      criticalLevel ? 'bg-red-500' : warningLevel ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${occupancyRate}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-700 w-16">{occupancyRate.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>0 beds</span>
                <span>{totalBeds} beds</span>
              </div>
            </div>

            {/* Legend */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span className="text-xs text-gray-600">Normal (&lt;80%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                <span className="text-xs text-gray-600">Warning (80-90%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
                <span className="text-xs text-gray-600">Critical (&gt;90%)</span>
              </div>
            </div>
          </Card>

          {/* Detailed Breakdown */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('bed.details')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-600">Total Capacity:</span>
                <span className="font-semibold">{totalBeds} beds</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-600">Occupied:</span>
                <span className="font-semibold text-blue-600">{occupiedBeds} beds</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-600">Available:</span>
                <span className="font-semibold text-purple-600">{availableBeds} beds</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-600">Occupancy Rate:</span>
                <span className={`font-semibold ${criticalLevel ? 'text-red-600' : warningLevel ? 'text-yellow-600' : 'text-green-600'}`}>
                  {occupancyRate.toFixed(1)}%
                </span>
              </div>
            </div>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
