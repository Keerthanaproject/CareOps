import { useState } from 'react';
import { Card } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { ChevronDown, ChevronUp, Edit, Plus, Phone } from 'lucide-react';
import { PatientRecord } from '../utils/mockData';
import { format, parse } from 'date-fns';
import { ScrollArea } from './ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';

interface PatientDataTableProps {
  data: PatientRecord[];
  onPatientClick: (patient: PatientRecord) => void;
  onUpdateRecord?: (updatedRecord: PatientRecord) => void;
  onAddRecord?: (newRecord: PatientRecord) => void;
}

const priorityColors = {
  Low: 'bg-green-100 text-green-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  High: 'bg-orange-100 text-orange-700',
  Critical: 'bg-red-100 text-red-700',
};

const statusColors = {
  Open: 'bg-red-100 text-red-700',
  Resolved: 'bg-green-100 text-green-700',
};

export function PatientDataTable({ data, onPatientClick, onUpdateRecord, onAddRecord }: PatientDataTableProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [editingRecord, setEditingRecord] = useState<PatientRecord | null>(null);
  const [editForm, setEditForm] = useState<Partial<PatientRecord>>({});
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newPatientForm, setNewPatientForm] = useState<Partial<PatientRecord>>({
    status: 'Open',
    priority: 'Medium',
    department: 'Cardiology',
    gender: 'Male',
    patientType: 'Outpatient',
    shift: 'Day',
    noShow: false,
  });

  const handleEdit = (record: PatientRecord, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent row click
    setEditingRecord(record);
    setEditForm({ ...record });
  };

  const handleSave = () => {
    if (editingRecord && editForm) {
      const updatedRecord: PatientRecord = {
        ...editingRecord,
        ...editForm,
        appointmentDate: typeof editForm.appointmentDate === 'string' 
          ? parse(editForm.appointmentDate as string, 'yyyy-MM-dd', new Date())
          : editForm.appointmentDate || editingRecord.appointmentDate,
        dischargeDate: editForm.dischargeDate 
          ? (typeof editForm.dischargeDate === 'string'
              ? parse(editForm.dischargeDate as string, 'yyyy-MM-dd', new Date())
              : editForm.dischargeDate)
          : null,
      };

      if (onUpdateRecord) {
        onUpdateRecord(updatedRecord);
      }

      toast.success('Patient record updated successfully!');
      setEditingRecord(null);
      setEditForm({});
    }
  };

  const handleAddNew = () => {
    if (newPatientForm.patientName && newPatientForm.appointmentDate && onAddRecord) {
      const newRecord: PatientRecord = {
        id: `P${String(data.length + 1).padStart(4, '0')}`,
        patientName: newPatientForm.patientName,
        department: newPatientForm.department || 'Cardiology',
        priority: (newPatientForm.priority as any) || 'Medium',
        appointmentDate: typeof newPatientForm.appointmentDate === 'string'
          ? parse(newPatientForm.appointmentDate, 'yyyy-MM-dd', new Date())
          : newPatientForm.appointmentDate || new Date(),
        dischargeDate: newPatientForm.dischargeDate
          ? (typeof newPatientForm.dischargeDate === 'string'
              ? parse(newPatientForm.dischargeDate, 'yyyy-MM-dd', new Date())
              : newPatientForm.dischargeDate)
          : null,
        status: (newPatientForm.status as any) || 'Open',
        resolutionTime: newPatientForm.resolutionTime || 0,
        age: newPatientForm.age || 30,
        gender: (newPatientForm.gender as any) || 'Male',
        patientType: (newPatientForm.patientType as any) || 'Outpatient',
        assignedDoctor: newPatientForm.assignedDoctor || 'Dr. Anderson',
        doctorAssigned: newPatientForm.assignedDoctor || 'Dr. Anderson', // Added for consistency with appointments
        shift: (newPatientForm.shift as any) || 'Day',
        noShow: newPatientForm.noShow || false,
        dischargeReason: newPatientForm.dischargeReason,
        phoneNumber: newPatientForm.phoneNumber || `+1-${Math.floor(Math.random() * 1000)}-${Math.floor(Math.random() * 1000)}-${Math.floor(Math.random() * 10000)}`,
      };

      onAddRecord(newRecord);
      toast.success('New patient added successfully!');
      setIsAddingNew(false);
      setNewPatientForm({
        status: 'Open',
        priority: 'Medium',
        department: 'Cardiology',
        gender: 'Male',
        patientType: 'Outpatient',
        shift: 'Day',
        noShow: false,
      });
    } else {
      toast.error('Please fill in required fields (Patient Name, Appointment Date)');
    }
  };

  const handleCancel = () => {
    setEditingRecord(null);
    setEditForm({});
  };

  const handleCallPatient = (patient: PatientRecord, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent row click
    toast.success(`Initiating call to ${patient.patientName} at ${patient.phoneNumber}`);
    // In a real application, this would integrate with a telephony system
    window.location.href = `tel:${patient.phoneNumber}`;
  };

  return (
    <Card className="bg-white">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <Button
            onClick={() => setIsExpanded(!isExpanded)}
            variant="ghost"
            className="flex items-center justify-between flex-1"
          >
            <span className="text-lg font-semibold text-gray-900">
              Patient Records ({data.length})
            </span>
            {isExpanded ? <ChevronUp /> : <ChevronDown />}
          </Button>
          <Button
            onClick={() => setIsAddingNew(true)}
            className="ml-3 bg-green-600 hover:bg-green-700 flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Patient
          </Button>
        </div>
      </div>
      
      {isExpanded && (
        <ScrollArea className="h-[500px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Patient Name</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Appointment Date</TableHead>
                <TableHead>Discharge Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Resolution Time</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((record) => (
                <TableRow
                  key={record.id}
                  className="cursor-pointer hover:bg-gray-50"
                  onClick={() => onPatientClick(record)}
                >
                  <TableCell className="font-medium">{record.id}</TableCell>
                  <TableCell>{record.patientName}</TableCell>
                  <TableCell>{record.department}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${priorityColors[record.priority]}`}>
                      {record.priority}
                    </span>
                  </TableCell>
                  <TableCell>{format(record.appointmentDate, 'PP')}</TableCell>
                  <TableCell>
                    {record.dischargeDate ? format(record.dischargeDate, 'PP') : 'Not discharged'}
                  </TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[record.status]}`}>
                      {record.status}
                    </span>
                  </TableCell>
                  <TableCell>{record.resolutionTime}h</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => handleCallPatient(record, e)}
                        className="flex items-center gap-1"
                        title={`Call ${record.patientName}`}
                      >
                        <Phone className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => handleEdit(record, e)}
                        className="flex items-center gap-1"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      )}

      {/* Add New Patient Dialog */}
      <Dialog open={isAddingNew} onOpenChange={setIsAddingNew}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Patient</DialogTitle>
          </DialogHeader>
          
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="newPatientName">Patient Name *</Label>
              <Input
                id="newPatientName"
                placeholder="Enter patient name"
                value={newPatientForm.patientName || ''}
                onChange={(e) => setNewPatientForm({ ...newPatientForm, patientName: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="newAge">Age</Label>
              <Input
                id="newAge"
                type="number"
                placeholder="Age"
                value={newPatientForm.age || ''}
                onChange={(e) => setNewPatientForm({ ...newPatientForm, age: parseInt(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="newGender">Gender</Label>
              <Select
                value={newPatientForm.gender}
                onValueChange={(value: any) => setNewPatientForm({ ...newPatientForm, gender: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="newDepartment">Department</Label>
              <Select
                value={newPatientForm.department}
                onValueChange={(value) => setNewPatientForm({ ...newPatientForm, department: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {['Cardiology', 'Ortho', 'Pediatrics', 'ICU', 'Emergency', 'Neurology', 'Gynecology'].map((dept) => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="newPriority">Priority</Label>
              <Select
                value={newPatientForm.priority}
                onValueChange={(value: any) => setNewPatientForm({ ...newPatientForm, priority: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {['Low', 'Medium', 'High', 'Critical'].map((pri) => (
                    <SelectItem key={pri} value={pri}>{pri}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="newPatientType">Patient Type</Label>
              <Select
                value={newPatientForm.patientType}
                onValueChange={(value: any) => setNewPatientForm({ ...newPatientForm, patientType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {['Inpatient', 'Outpatient', 'Emergency', 'ICU', 'General Ward'].map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="newAppointmentDate">Appointment Date *</Label>
              <Input
                id="newAppointmentDate"
                type="date"
                value={
                  newPatientForm.appointmentDate
                    ? format(
                        typeof newPatientForm.appointmentDate === 'string'
                          ? parse(newPatientForm.appointmentDate, 'yyyy-MM-dd', new Date())
                          : newPatientForm.appointmentDate,
                        'yyyy-MM-dd'
                      )
                    : ''
                }
                onChange={(e) => setNewPatientForm({ ...newPatientForm, appointmentDate: e.target.value as any })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="newAssignedDoctor">Assigned Doctor</Label>
              <Select
                value={newPatientForm.assignedDoctor || 'Dr. Anderson'}
                onValueChange={(value) => setNewPatientForm({ ...newPatientForm, assignedDoctor: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {['Dr. Anderson', 'Dr. Brown', 'Dr. Chen', 'Dr. Davis', 'Dr. Evans', 'Dr. Foster', 'Dr. Garcia', 'Dr. Hall', 'Dr. Ito', 'Dr. Jackson'].map((doc) => (
                    <SelectItem key={doc} value={doc}>{doc}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddingNew(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddNew} className="bg-green-600 hover:bg-green-700">
              Add Patient
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={!!editingRecord} onOpenChange={(open) => !open && handleCancel()}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Patient Record</DialogTitle>
          </DialogHeader>
          
          {editingRecord && (
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="patientName">Patient Name</Label>
                <Input
                  id="patientName"
                  value={editForm.patientName || ''}
                  onChange={(e) => setEditForm({ ...editForm, patientName: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Select
                  value={editForm.department || editingRecord.department}
                  onValueChange={(value) => setEditForm({ ...editForm, department: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {['Cardiology', 'Ortho', 'Pediatrics', 'ICU', 'Emergency', 'Neurology', 'Gynecology'].map((dept) => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <Select
                  value={editForm.priority || editingRecord.priority}
                  onValueChange={(value: any) => setEditForm({ ...editForm, priority: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {['Low', 'Medium', 'High', 'Critical'].map((pri) => (
                      <SelectItem key={pri} value={pri}>{pri}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={editForm.status || editingRecord.status}
                  onValueChange={(value: any) => setEditForm({ ...editForm, status: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="Resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="appointmentDate">Appointment Date</Label>
                <Input
                  id="appointmentDate"
                  type="date"
                  value={
                    editForm.appointmentDate
                      ? format(
                          typeof editForm.appointmentDate === 'string'
                            ? parse(editForm.appointmentDate, 'yyyy-MM-dd', new Date())
                            : editForm.appointmentDate,
                          'yyyy-MM-dd'
                        )
                      : format(editingRecord.appointmentDate, 'yyyy-MM-dd')
                  }
                  onChange={(e) => setEditForm({ ...editForm, appointmentDate: e.target.value as any })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dischargeDate">Discharge Date</Label>
                <Input
                  id="dischargeDate"
                  type="date"
                  value={
                    editForm.dischargeDate
                      ? format(
                          typeof editForm.dischargeDate === 'string'
                            ? parse(editForm.dischargeDate, 'yyyy-MM-dd', new Date())
                            : editForm.dischargeDate,
                          'yyyy-MM-dd'
                        )
                      : editingRecord.dischargeDate
                      ? format(editingRecord.dischargeDate, 'yyyy-MM-dd')
                      : ''
                  }
                  onChange={(e) => setEditForm({ ...editForm, dischargeDate: e.target.value as any })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="resolutionTime">Resolution Time (hours)</Label>
                <Input
                  id="resolutionTime"
                  type="number"
                  value={editForm.resolutionTime !== undefined ? editForm.resolutionTime : editingRecord.resolutionTime}
                  onChange={(e) => setEditForm({ ...editForm, resolutionTime: parseFloat(e.target.value) })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ward">Patient Type</Label>
                <Select
                  value={editForm.patientType || editingRecord.patientType}
                  onValueChange={(value: any) => setEditForm({ ...editForm, patientType: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {['Inpatient', 'Outpatient', 'Emergency', 'ICU', 'General Ward'].map((type) => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="shift">Shift</Label>
                <Select
                  value={editForm.shift || editingRecord.shift}
                  onValueChange={(value: any) => setEditForm({ ...editForm, shift: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Day">Day</SelectItem>
                    <SelectItem value="Night">Night</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 col-span-2">
                <Label htmlFor="dischargeReason">Discharge Reason</Label>
                <Input
                  id="dischargeReason"
                  value={editForm.dischargeReason || editingRecord.dischargeReason || ''}
                  onChange={(e) => setEditForm({ ...editForm, dischargeReason: e.target.value })}
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}