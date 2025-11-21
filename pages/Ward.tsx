
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { BedDouble, UserPlus, LogOut, AlertCircle } from 'lucide-react';

const Ward: React.FC = () => {
  const { beds, patients, admitPatientToBed, dischargePatientFromBed } = useStore();
  const [selectedBedId, setSelectedBedId] = useState<string | null>(null);
  const [showAdmitModal, setShowAdmitModal] = useState(false);
  const [showDischargeModal, setShowDischargeModal] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState('');

  const handleBedClick = (bed: any) => {
      setSelectedBedId(bed.id);
      if (bed.isOccupied) {
          setShowDischargeModal(true);
      } else {
          setShowAdmitModal(true);
          setSelectedPatientId('');
      }
  };

  const handleAdmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (selectedBedId && selectedPatientId) {
          admitPatientToBed(selectedBedId, selectedPatientId);
          setShowAdmitModal(false);
      }
  };

  const handleDischarge = () => {
      if (selectedBedId) {
          dischargePatientFromBed(selectedBedId);
          setShowDischargeModal(false);
      }
  };

  // Group beds by ward
  const wards = ['General', 'ICU', 'Maternity'];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
             <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Inpatient Ward Management</h1>
             <p className="text-slate-500 dark:text-slate-400">Track bed occupancy and patient admissions.</p>
        </div>
        <div className="flex gap-4">
            <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-emerald-500"></div>
                <span className="text-sm text-slate-600 dark:text-slate-300">Available</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-red-500"></div>
                <span className="text-sm text-slate-600 dark:text-slate-300">Occupied</span>
            </div>
        </div>
      </div>

      {wards.map(wardName => (
          <div key={wardName}>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 border-l-4 border-blue-600 pl-3">{wardName} Ward</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                  {beds.filter(b => b.wardName === wardName).map(bed => {
                      const patient = patients.find(p => p.id === bed.patientId);
                      return (
                        <button 
                            key={bed.id}
                            onClick={() => handleBedClick(bed)}
                            className={`relative p-4 rounded-2xl border-2 transition-all duration-200 hover:scale-105 hover:shadow-md text-left
                                ${bed.isOccupied 
                                    ? 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-900/50' 
                                    : 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-900/50'
                                }
                            `}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <BedDouble className={`w-6 h-6 ${bed.isOccupied ? 'text-red-500' : 'text-emerald-500'}`} />
                                <span className={`text-xs font-bold px-2 py-0.5 rounded ${bed.isOccupied ? 'bg-red-200 text-red-800' : 'bg-emerald-200 text-emerald-800'}`}>
                                    {bed.bedNumber}
                                </span>
                            </div>
                            {bed.isOccupied ? (
                                <div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{patient?.name || 'Unknown'}</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Since: {bed.admissionDate}</p>
                                </div>
                            ) : (
                                <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400 mt-2">Available</p>
                            )}
                        </button>
                      );
                  })}
              </div>
          </div>
      ))}

      {/* Admit Modal */}
      {showAdmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md p-6 transition-colors">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4">Admit Patient</h2>
            <p className="text-sm text-slate-500 mb-4">Select a patient to admit to bed <span className="font-bold text-blue-600">{beds.find(b => b.id === selectedBedId)?.bedNumber}</span></p>
            <form onSubmit={handleAdmit} className="space-y-4">
              <select required className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl" value={selectedPatientId} onChange={e => setSelectedPatientId(e.target.value)}>
                <option value="">Select Patient</option>
                {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAdmitModal(false)} className="flex-1 py-2.5 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700">Admit</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Discharge Modal */}
      {showDischargeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md p-6 transition-colors text-center">
            <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600 dark:text-amber-400">
                <LogOut className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Discharge Patient?</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6">
                Are you sure you want to discharge the patient from bed <span className="font-bold">{beds.find(b => b.id === selectedBedId)?.bedNumber}</span>? This will mark the bed as available.
            </p>
            <div className="flex gap-3">
                <button onClick={() => setShowDischargeModal(false)} className="flex-1 py-2.5 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700">Cancel</button>
                <button onClick={handleDischarge} className="flex-1 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700">Confirm Discharge</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Ward;
