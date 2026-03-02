import { useState, useMemo } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ChevronDown, ChevronUp, FileText, Edit, Check, X } from 'lucide-react';
import { PatientRecord } from '../utils/mockData';
import { format, isThisWeek } from 'date-fns';
import { ScrollArea } from './ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';

interface DischargeSummariesProps {
  data: PatientRecord[];
  onUpdateRecord: (record: PatientRecord) => void;
}

export function DischargeSummaries({ data, onUpdateRecord }: DischargeSummariesProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<PatientRecord | null>(null);

  const dischargeReasons = ['Recovery Complete', 'Transferred', 'Home Care', 'Specialist Referral', 'Patient Request', 'Insurance Change'];
  const outcomes = ['Fully Recovered', 'Improving', 'Stable', 'Requires Follow-up', 'Transferred'];

  const recentDischarges = useMemo(() => {
    return data
      .filter(record => record.dischargeDate && isThisWeek(record.dischargeDate))
      .sort((a, b) => (b.dischargeDate?.getTime() || 0) - (a.dischargeDate?.getTime() || 0));
  }, [data]);

  const summaryStats = useMemo(() => {
    const total = recentDischarges.length;
    const byReason = recentDischarges.reduce((acc, record) => {
      const reason = record.dischargeReason || 'Unknown';
      acc[reason] = (acc[reason] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return { total, byReason };
  }, [recentDischarges]);

  const handleEdit = (record: PatientRecord) => {
    setEditingId(record.id);
    setEditForm({ ...record });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm(null);
  };

  const handleSaveEdit = () => {
    if (editForm) {
      onUpdateRecord(editForm);
      toast.success('Discharge summary updated successfully!');
      setEditingId(null);
      setEditForm(null);
    }
  };

  return (
    <Card style={{ backgroundColor: '#e0fbfc' }}>
      <div className="p-4 border-b border-gray-200">
        <Button
          onClick={() => setIsExpanded(!isExpanded)}
          variant="ghost"
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-green-600" />
            <span className="text-lg font-semibold text-gray-900">
              Discharge Summaries
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">
              This Week: <span className="font-bold text-green-600">{summaryStats.total}</span> discharges
            </span>
            {isExpanded ? <ChevronUp /> : <ChevronDown />}
          </div>
        </Button>
      </div>
      
      {isExpanded && (
        <div className="p-6">
          {/* Summary by Reason */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Discharge Reasons</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {Object.entries(summaryStats.byReason).map(([reason, count]) => (
                <div key={reason} className="bg-green-50 p-3 rounded-lg border border-green-200">
                  <div className="text-xs text-gray-600">{reason}</div>
                  <div className="text-xl font-bold text-green-600">{count}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed List */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Recent Discharges</h3>
            {recentDischarges.length > 0 ? (
              <ScrollArea className="h-[300px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Discharge Date</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead>Outcome</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentDischarges.map((record) => (
                      <TableRow key={record.id}>
                        {editingId === record.id && editForm ? (
                          // Edit Mode
                          <>
                            <TableCell className="font-medium">{record.patientName}</TableCell>
                            <TableCell>{record.department}</TableCell>
                            <TableCell>
                              {record.dischargeDate ? format(record.dischargeDate, 'PP') : 'N/A'}
                            </TableCell>
                            <TableCell>
                              <Select
                                value={editForm.dischargeReason || ''}
                                onValueChange={(value) => setEditForm({ ...editForm, dischargeReason: value })}
                              >
                                <SelectTrigger className="w-[150px] h-8">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {dischargeReasons.map((reason) => (
                                    <SelectItem key={reason} value={reason}>
                                      {reason}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </TableCell>
                            <TableCell>
                              <Select
                                value={editForm.outcome || ''}
                                onValueChange={(value) => setEditForm({ ...editForm, outcome: value })}
                              >
                                <SelectTrigger className="w-[150px] h-8">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {outcomes.map((outcome) => (
                                    <SelectItem key={outcome} value={outcome}>
                                      {outcome}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-1">
                                <Button
                                  size="sm"
                                  onClick={handleSaveEdit}
                                  className="h-8 w-8 p-0 bg-green-600 hover:bg-green-700"
                                >
                                  <Check className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={handleCancelEdit}
                                  className="h-8 w-8 p-0"
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </>
                        ) : (
                          // View Mode
                          <>
                            <TableCell className="font-medium">{record.patientName}</TableCell>
                            <TableCell>{record.department}</TableCell>
                            <TableCell>
                              {record.dischargeDate ? format(record.dischargeDate, 'PPp') : 'N/A'}
                            </TableCell>
                            <TableCell>
                              <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-700">
                                {record.dischargeReason || 'N/A'}
                              </span>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm text-gray-600">{record.outcome || 'N/A'}</span>
                            </TableCell>
                            <TableCell>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleEdit(record)}
                                className="h-8 w-8 p-0"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </>
                        )}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            ) : (
              <div className="text-center py-8 text-gray-500">
                No discharges this week
              </div>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}