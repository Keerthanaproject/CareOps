import { useState } from 'react';
import { AlertTriangle, Clock, Users, Activity, CheckCircle2, ChevronDown, ChevronUp, Phone, RefreshCw, Edit2, Save, X, Plus } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface WaitingPatient {
  id: number;
  name: string;
  checkin: string;
  waitMins: number;
  dept: string;
  status: 'Pending Physician Assignment' | 'In Consultation' | 'In Triage' | 'Registered';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  phone: string;
}

const WAIT_THRESHOLD = 30;

const initialWaitingPatients: WaitingPatient[] = [
  { id: 1, name: 'Priya Sharma',    checkin: '09:15 AM', waitMins: 12, dept: 'Cardiology',  status: 'Registered',                 priority: 'Medium',   phone: '+1 (555) 012-3456' },
  { id: 2, name: 'Robert Chen',     checkin: '09:02 AM', waitMins: 42, dept: 'Emergency',   status: 'Pending Physician Assignment', priority: 'High',     phone: '+1 (555) 234-5678' },
  { id: 3, name: 'Maria Garcia',    checkin: '09:28 AM', waitMins: 8,  dept: 'Pediatrics',  status: 'In Triage',                  priority: 'Low',      phone: '+1 (555) 345-6789' },
  { id: 4, name: 'James Wilson',    checkin: '08:55 AM', waitMins: 35, dept: 'Neurology',   status: 'Pending Physician Assignment', priority: 'Critical', phone: '+1 (555) 456-7890' },
  { id: 5, name: 'Anita Patel',     checkin: '09:35 AM', waitMins: 5,  dept: 'Gynecology',  status: 'Registered',                 priority: 'Low',      phone: '+1 (555) 567-8901' },
  { id: 6, name: 'David Kim',       checkin: '09:20 AM', waitMins: 18, dept: 'Ortho',       status: 'In Consultation',            priority: 'Medium',   phone: '+1 (555) 678-9012' },
  { id: 7, name: 'Sarah Johnson',   checkin: '09:10 AM', waitMins: 27, dept: 'ICU',         status: 'In Triage',                  priority: 'Critical', phone: '+1 (555) 789-0123' },
  { id: 8, name: 'Mohammed Ali',    checkin: '09:42 AM', waitMins: 3,  dept: 'Cardiology',  status: 'Registered',                 priority: 'Low',      phone: '+1 (555) 890-1234' },
  { id: 9, name: 'Emily Thompson',  checkin: '09:05 AM', waitMins: 38, dept: 'Emergency',   status: 'Pending Physician Assignment', priority: 'High',     phone: '+1 (555) 901-2345' },
  { id: 10, name: 'Carlos Rivera',  checkin: '09:50 AM', waitMins: 2,  dept: 'Ortho',       status: 'Registered',                 priority: 'Low',      phone: '+1 (555) 012-3457' },
];

const priorityColors: Record<string, string> = {
  Low:      'bg-green-100 text-green-700 border-green-300',
  Medium:   'bg-yellow-100 text-yellow-700 border-yellow-300',
  High:     'bg-orange-100 text-orange-700 border-orange-300',
  Critical: 'bg-red-100 text-red-700 border-red-300',
};

const statusColors: Record<string, string> = {
  'Pending Physician Assignment': 'bg-amber-100 text-amber-800 border-amber-300',
  'In Consultation':              'bg-blue-100 text-blue-800 border-blue-300',
  'In Triage':                    'bg-purple-100 text-purple-800 border-purple-300',
  'Registered':                   'bg-gray-100 text-gray-700 border-gray-300',
};

export function WaitingRoomMonitor() {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(true);
  const [lastRefresh] = useState(new Date());
  const [waitingPatients, setWaitingPatients] = useState<WaitingPatient[]>(initialWaitingPatients);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingPatient, setEditingPatient] = useState<WaitingPatient | null>(null);

  const breachedPatients = waitingPatients.filter(p => p.waitMins > WAIT_THRESHOLD);
  const avgWait = Math.round(waitingPatients.reduce((sum, p) => sum + p.waitMins, 0) / waitingPatients.length);

  const formatTime = (date: Date) =>
    date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const handleEditPatient = (patient: WaitingPatient) => {
    setEditingPatient({ ...patient });
  };

  const handleSavePatient = () => {
    if (editingPatient) {
      setWaitingPatients(prev =>
        prev.map(p => p.id === editingPatient.id ? editingPatient : p)
      );
      setEditingPatient(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingPatient(null);
  };

  const handleAddPatient = () => {
    const newId = Math.max(...waitingPatients.map(p => p.id)) + 1;
    const newPatient: WaitingPatient = {
      id: newId,
      name: 'New Patient',
      checkin: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      waitMins: 0,
      dept: 'Cardiology',
      status: 'Registered',
      priority: 'Low',
      phone: '+1 (555) 000-0000',
    };
    setWaitingPatients(prev => [...prev, newPatient]);
    setEditingPatient(newPatient);
  };

  const handleDeletePatient = (id: number) => {
    setWaitingPatients(prev => prev.filter(p => p.id !== id));
    if (editingPatient?.id === id) {
      setEditingPatient(null);
    }
  };

  const handleInputChange = (field: keyof WaitingPatient, value: any) => {
    if (editingPatient) {
      setEditingPatient({ ...editingPatient, [field]: value });
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-slate-50 to-blue-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-sm">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-gray-900">{t('waitroom.title')}</h2>
              <span className="px-2 py-0.5 bg-blue-600 text-white text-xs font-semibold rounded-full">
                {t('waitroom.actionableInsights')}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">{t('waitroom.subtitle')}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Edit Mode Toggle */}
          <button
            onClick={() => {
              setIsEditMode(!isEditMode);
              setEditingPatient(null);
            }}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
              isEditMode
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Edit2 className="w-4 h-4" />
            <span className="text-xs font-medium">{isEditMode ? 'Exit Edit' : 'Edit'}</span>
          </button>
          
          {/* Last Refresh */}
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <RefreshCw className="w-3 h-3" />
            <span>{t('waitroom.lastRefreshed')}: {formatTime(lastRefresh)}</span>
          </div>
          <button
            onClick={() => setExpanded(v => !v)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-500"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 divide-x divide-gray-100 border-b border-gray-100">
        <div className="px-6 py-3 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">{t('waitroom.totalWaiting')}</p>
            <p className="text-xl font-bold text-gray-900">{waitingPatients.length}</p>
          </div>
        </div>
        <div className="px-6 py-3 flex items-center gap-3">
          <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
            <Clock className="w-4 h-4 text-green-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">{t('waitroom.avgWait')}</p>
            <p className="text-xl font-bold text-gray-900">{avgWait} {t('waitroom.mins')}</p>
          </div>
        </div>
        <div className="px-6 py-3 flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${breachedPatients.length > 0 ? 'bg-amber-50' : 'bg-green-50'}`}>
            {breachedPatients.length > 0
              ? <AlertTriangle className="w-4 h-4 text-amber-500" />
              : <CheckCircle2 className="w-4 h-4 text-green-600" />
            }
          </div>
          <div>
            <p className="text-xs text-gray-500">{t('waitroom.breaches')}</p>
            <p className={`text-xl font-bold ${breachedPatients.length > 0 ? 'text-amber-600' : 'text-green-600'}`}>
              {breachedPatients.length}
            </p>
          </div>
        </div>
      </div>

      {/* Patient List */}
      {expanded && (
        <div className="overflow-x-auto">
          {/* Add Patient Button */}
          {isEditMode && (
            <div className="px-6 py-3 bg-green-50 border-b border-green-100">
              <button
                onClick={handleAddPatient}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add New Patient
              </button>
            </div>
          )}

          {/* Table Header */}
          <div className="grid grid-cols-12 px-6 py-2 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wide">
            <div className="col-span-3">{t('waitroom.patient')}</div>
            <div className="col-span-1 text-center">{t('waitroom.checkin')}</div>
            <div className="col-span-2 text-center">{t('waitroom.waitTime')}</div>
            <div className="col-span-2">{t('waitroom.department')}</div>
            <div className="col-span-3">{t('waitroom.status')}</div>
            <div className="col-span-1 text-center">{isEditMode ? 'Actions' : t('waitroom.priority')}</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-gray-50">
            {waitingPatients.map((patient) => {
              const isBreached = patient.waitMins > WAIT_THRESHOLD;
              const isEditing = editingPatient?.id === patient.id;
              
              return (
                <div
                  key={patient.id}
                  className={`grid grid-cols-12 px-6 py-3 items-center transition-all ${
                    isBreached
                      ? 'bg-amber-50/70 shadow-[inset_0_0_0_1px_rgba(245,158,11,0.3)] hover:bg-amber-50'
                      : 'hover:bg-gray-50'
                  } ${isEditing ? 'bg-blue-50 border-l-4 border-blue-500' : ''}`}
                  style={isBreached && !isEditing ? { boxShadow: 'inset 3px 0 0 #f59e0b' } : {}}
                >
                  {/* Patient Name */}
                  <div className="col-span-3 flex items-center gap-2">
                    {isBreached && !isEditing && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
                      </span>
                    )}
                    <div className="flex-1">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editingPatient.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        <p className="text-sm font-medium text-gray-900">{patient.name}</p>
                      )}
                      {isEditing ? (
                        <input
                          type="text"
                          value={editingPatient.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="w-full mt-1 px-2 py-1 text-xs border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        <a
                          href={`tel:${patient.phone}`}
                          className="text-xs text-blue-500 hover:underline flex items-center gap-1"
                          onClick={e => e.stopPropagation()}
                        >
                          <Phone className="w-3 h-3" />
                          {patient.phone}
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Check-In */}
                  <div className="col-span-1 text-center text-xs text-gray-500 font-mono">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editingPatient.checkin}
                        onChange={(e) => handleInputChange('checkin', e.target.value)}
                        className="w-20 px-2 py-1 text-xs border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 text-center"
                      />
                    ) : (
                      patient.checkin
                    )}
                  </div>

                  {/* Wait Time */}
                  <div className="col-span-2 text-center">
                    {isEditing ? (
                      <input
                        type="number"
                        min="0"
                        value={editingPatient.waitMins}
                        onChange={(e) => handleInputChange('waitMins', parseInt(e.target.value) || 0)}
                        className="w-16 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 text-center mx-auto"
                      />
                    ) : (
                      <>
                        <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-semibold ${
                          isBreached
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {isBreached && <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />}
                          <Clock className="w-3 h-3" />
                          {patient.waitMins} {t('waitroom.mins')}
                        </div>
                        {isBreached && (
                          <p className="text-xs text-amber-600 mt-1 font-medium">
                            {t('waitroom.breach')}: {patient.waitMins} {t('waitroom.mins')} ({t('waitroom.threshold')}: {WAIT_THRESHOLD} {t('waitroom.mins')})
                          </p>
                        )}
                      </>
                    )}
                  </div>

                  {/* Department */}
                  <div className="col-span-2">
                    {isEditing ? (
                      <select
                        value={editingPatient.dept}
                        onChange={(e) => handleInputChange('dept', e.target.value)}
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                      >
                        <option>Cardiology</option>
                        <option>Emergency</option>
                        <option>Pediatrics</option>
                        <option>Neurology</option>
                        <option>Gynecology</option>
                        <option>Ortho</option>
                        <option>ICU</option>
                      </select>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <Activity className="w-3 h-3 text-gray-400" />
                        <span className="text-sm text-gray-700">{patient.dept}</span>
                      </div>
                    )}
                  </div>

                  {/* Status */}
                  <div className="col-span-3">
                    {isEditing ? (
                      <select
                        value={editingPatient.status}
                        onChange={(e) => handleInputChange('status', e.target.value)}
                        className="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                      >
                        <option>Registered</option>
                        <option>In Triage</option>
                        <option>In Consultation</option>
                        <option>Pending Physician Assignment</option>
                      </select>
                    ) : (
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${statusColors[patient.status]}`}>
                        {patient.status === 'Pending Physician Assignment' && (
                          <AlertTriangle className="w-3 h-3 mr-1" />
                        )}
                        {patient.status === 'In Consultation' && (
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                        )}
                        {t(`waitroom.status.${patient.status.toLowerCase().replace(/ /g, '_')}`)}
                      </span>
                    )}
                  </div>

                  {/* Priority / Actions */}
                  <div className="col-span-1 flex justify-center gap-2">
                    {isEditMode ? (
                      <>
                        {isEditing ? (
                          <>
                            <button
                              onClick={handleSavePatient}
                              className="p-1.5 bg-green-600 hover:bg-green-700 text-white rounded transition-colors"
                              title="Save"
                            >
                              <Save className="w-3 h-3" />
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="p-1.5 bg-gray-600 hover:bg-gray-700 text-white rounded transition-colors"
                              title="Cancel"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleEditPatient(patient)}
                              className="p-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
                              title="Edit"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleDeletePatient(patient.id)}
                              className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
                              title="Delete"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </>
                        )}
                      </>
                    ) : (
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${priorityColors[patient.priority]}`}>
                        {t(`priority.${patient.priority.toLowerCase()}`)}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
        <p className="text-xs text-gray-400">
          {t('waitroom.thresholdNote')}: <span className="font-semibold text-gray-600">{WAIT_THRESHOLD} {t('waitroom.mins')}</span>
        </p>
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> {t('waitroom.breachLabel')}</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400 inline-block" /> {t('waitroom.normalLabel')}</span>
        </div>
      </div>
    </div>
  );
}