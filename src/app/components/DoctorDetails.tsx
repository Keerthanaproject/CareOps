import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ChevronDown, ChevronUp, UserCheck, UserX, Edit, Plus, X, Check } from 'lucide-react';
import { Doctor } from '../utils/mockData';
import { ScrollArea } from './ui/scroll-area';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';

interface DoctorDetailsProps {
  doctors: Doctor[];
  onUpdateDoctor: (doctor: Doctor) => void;
  onAddDoctor: (doctor: Doctor) => void;
}

export function DoctorDetails({ doctors, onUpdateDoctor, onAddDoctor }: DoctorDetailsProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editForm, setEditForm] = useState<Doctor | null>(null);
  const [newDoctorForm, setNewDoctorForm] = useState<Partial<Doctor>>({
    name: '',
    department: 'Cardiology',
    specialization: 'Cardiologist',
    available: true,
    shift: 'Day',
    patientsAssigned: 0,
    experience: 0,
    status: 'Active',
  });

  const departments = ['Cardiology', 'Ortho', 'Pediatrics', 'ICU', 'Emergency', 'Neurology', 'Gynecology'];
  const specializations = ['Cardiologist', 'Orthopedic Surgeon', 'Pediatrician', 'Intensivist', 'Emergency Medicine', 'Neurologist', 'Gynecologist'];
  const shifts: ('Day' | 'Night' | 'Both')[] = ['Day', 'Night', 'Both'];

  const handleEdit = (doctor: Doctor) => {
    setEditingId(doctor.id);
    setEditForm({ ...doctor });
    setShowAddForm(false);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm(null);
  };

  const handleSaveEdit = () => {
    if (editForm) {
      onUpdateDoctor(editForm);
      toast.success('Doctor updated successfully!');
      setEditingId(null);
      setEditForm(null);
    }
  };

  const handleAddDoctor = () => {
    if (newDoctorForm.name && newDoctorForm.name.trim()) {
      const newId = `D${String(doctors.length + 1).padStart(3, '0')}`;
      const newDoctor: Doctor = {
        id: newId,
        name: newDoctorForm.name,
        department: newDoctorForm.department || 'Cardiology',
        specialization: newDoctorForm.specialization || 'Cardiologist',
        available: newDoctorForm.available ?? true,
        shift: newDoctorForm.shift || 'Day',
        patientsAssigned: newDoctorForm.patientsAssigned || 0,
        experience: newDoctorForm.experience || 0,
        status: newDoctorForm.status || 'Active',
      };
      onAddDoctor(newDoctor);
      toast.success('Doctor added successfully!');
      setShowAddForm(false);
      setNewDoctorForm({
        name: '',
        department: 'Cardiology',
        specialization: 'Cardiologist',
        available: true,
        shift: 'Day',
        patientsAssigned: 0,
        experience: 0,
        status: 'Active',
      });
    } else {
      toast.error('Please enter doctor name');
    }
  };

  return (
    <Card style={{ backgroundColor: '#c2dfe3' }}>
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <Button
            onClick={() => setIsExpanded(!isExpanded)}
            variant="ghost"
            className="flex-1 flex items-center justify-between"
          >
            <span className="text-lg font-semibold text-gray-900">
              Doctor Details ({doctors.length} Doctors)
            </span>
            {isExpanded ? <ChevronUp /> : <ChevronDown />}
          </Button>
          {isExpanded && (
            <Button
              onClick={() => {
                setShowAddForm(!showAddForm);
                setEditingId(null);
              }}
              className="ml-2 bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Doctor
            </Button>
          )}
        </div>
      </div>
      
      {isExpanded && (
        <ScrollArea className="h-[500px] p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Add Doctor Form */}
            {showAddForm && (
              <Card className="p-4 border-2 border-blue-300 bg-blue-50">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold text-lg text-gray-900">Add New Doctor</h3>
                    <Button variant="ghost" size="sm" onClick={() => setShowAddForm(false)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div>
                      <label className="text-gray-600 block mb-1">Name:</label>
                      <Input
                        name="name"
                        value={newDoctorForm.name}
                        onChange={(e) => setNewDoctorForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Dr. Name"
                      />
                    </div>
                    
                    <div>
                      <label className="text-gray-600 block mb-1">Department:</label>
                      <Select
                        value={newDoctorForm.department}
                        onValueChange={(value) => setNewDoctorForm(prev => ({ ...prev, department: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map(dept => (
                            <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="text-gray-600 block mb-1">Specialization:</label>
                      <Select
                        value={newDoctorForm.specialization}
                        onValueChange={(value) => setNewDoctorForm(prev => ({ ...prev, specialization: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {specializations.map(spec => (
                            <SelectItem key={spec} value={spec}>{spec}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="text-gray-600 block mb-1">Shift:</label>
                      <Select
                        value={newDoctorForm.shift}
                        onValueChange={(value: 'Day' | 'Night' | 'Both') => setNewDoctorForm(prev => ({ ...prev, shift: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {shifts.map(shift => (
                            <SelectItem key={shift} value={shift}>{shift}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="text-gray-600 block mb-1">Patients Assigned:</label>
                      <Input
                        type="number"
                        value={newDoctorForm.patientsAssigned}
                        onChange={(e) => setNewDoctorForm(prev => ({ ...prev, patientsAssigned: parseInt(e.target.value) || 0 }))}
                      />
                    </div>
                    
                    <div>
                      <label className="text-gray-600 block mb-1">Experience (years):</label>
                      <Input
                        type="number"
                        value={newDoctorForm.experience}
                        onChange={(e) => setNewDoctorForm(prev => ({ ...prev, experience: parseInt(e.target.value) || 0 }))}
                      />
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={newDoctorForm.available}
                        onChange={(e) => setNewDoctorForm(prev => ({ ...prev, available: e.target.checked }))}
                        className="h-4 w-4"
                      />
                      <label className="text-sm text-gray-900">Available</label>
                    </div>
                  </div>
                  
                  <Button onClick={handleAddDoctor} className="w-full bg-green-600 hover:bg-green-700">
                    <Check className="h-4 w-4 mr-2" />
                    Add Doctor
                  </Button>
                </div>
              </Card>
            )}
            
            {/* Doctor Cards */}
            {doctors.map((doctor) => (
              <Card key={doctor.id} className={`p-4 border-2 hover:shadow-md transition-shadow ${editingId === doctor.id ? 'border-blue-300 bg-blue-50' : ''}`}>
                {editingId === doctor.id && editForm ? (
                  // Edit Mode
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold text-lg text-gray-900">Edit Doctor</h3>
                      <Button variant="ghost" size="sm" onClick={handleCancelEdit}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div>
                        <label className="text-gray-600 block mb-1">Name:</label>
                        <Input
                          value={editForm.name}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                        />
                      </div>
                      
                      <div>
                        <label className="text-gray-600 block mb-1">Department:</label>
                        <Select
                          value={editForm.department}
                          onValueChange={(value) => setEditForm({ ...editForm, department: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {departments.map(dept => (
                              <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <label className="text-gray-600 block mb-1">Specialization:</label>
                        <Select
                          value={editForm.specialization}
                          onValueChange={(value) => setEditForm({ ...editForm, specialization: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {specializations.map(spec => (
                              <SelectItem key={spec} value={spec}>{spec}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <label className="text-gray-600 block mb-1">Shift:</label>
                        <Select
                          value={editForm.shift}
                          onValueChange={(value: 'Day' | 'Night' | 'Both') => setEditForm({ ...editForm, shift: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {shifts.map(shift => (
                              <SelectItem key={shift} value={shift}>{shift}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <label className="text-gray-600 block mb-1">Patients:</label>
                        <Input
                          type="number"
                          value={editForm.patientsAssigned}
                          onChange={(e) => setEditForm({ ...editForm, patientsAssigned: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                      
                      <div>
                        <label className="text-gray-600 block mb-1">Experience:</label>
                        <Input
                          type="number"
                          value={editForm.experience}
                          onChange={(e) => setEditForm({ ...editForm, experience: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={editForm.available}
                          onChange={(e) => setEditForm({ ...editForm, available: e.target.checked })}
                          className="h-4 w-4"
                        />
                        <label className="text-sm text-gray-900">Available</label>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button onClick={handleSaveEdit} className="flex-1 bg-green-600 hover:bg-green-700">
                        <Check className="h-4 w-4 mr-2" />
                        Save
                      </Button>
                      <Button onClick={handleCancelEdit} variant="outline" className="flex-1">
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900">{doctor.name}</h3>
                        <p className="text-sm text-gray-600">{doctor.specialization}</p>
                      </div>
                      {doctor.available ? (
                        <UserCheck className="h-5 w-5 text-green-600" />
                      ) : (
                        <UserX className="h-5 w-5 text-red-600" />
                      )}
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Department:</span>
                        <span className="font-medium text-gray-900">{doctor.department}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-600">Shift:</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          doctor.shift === 'Day' ? 'bg-yellow-100 text-yellow-700' :
                          doctor.shift === 'Night' ? 'bg-blue-100 text-blue-700' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          {doctor.shift}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          doctor.available 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {doctor.available ? 'Available' : 'Unavailable'}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-600">Patients:</span>
                        <span className="font-medium text-gray-900">{doctor.patientsAssigned}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-600">Experience:</span>
                        <span className="font-medium text-gray-900">{doctor.experience} years</span>
                      </div>
                    </div>
                    
                    <Button
                      onClick={() => handleEdit(doctor)}
                      variant="outline"
                      className="w-full"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </ScrollArea>
      )}
    </Card>
  );
}