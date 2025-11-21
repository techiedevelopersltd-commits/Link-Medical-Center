import React from 'react';
import { useStore } from '../context/StoreContext';
import { DoctorStatus } from '../types';
import { MapPin, Phone, Clock } from 'lucide-react';

const Doctors: React.FC = () => {
  const { doctors, toggleDoctorStatus } = useStore();

  const getStatusColor = (status: DoctorStatus) => {
    switch (status) {
      case DoctorStatus.Available: return 'bg-emerald-100 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-900/30 dark:text-emerald-400';
      case DoctorStatus.Busy: return 'bg-amber-100 text-amber-700 ring-amber-600/20 dark:bg-amber-900/30 dark:text-amber-400';
      case DoctorStatus.OffDuty: return 'bg-slate-100 text-slate-600 ring-slate-500/20 dark:bg-slate-700 dark:text-slate-400';
      default: return 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Medical Staff</h1>
        <p className="text-slate-500 dark:text-slate-400">Manage doctor availability and specialties.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {doctors.map((doctor) => (
          <div key={doctor.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden hover:shadow-md transition-all">
            <div className="p-6 flex items-start gap-4">
              <img src={doctor.image} alt={doctor.name} className="w-16 h-16 rounded-full object-cover bg-slate-100 dark:bg-slate-700" />
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate">{doctor.name}</h3>
                <p className="text-blue-600 dark:text-blue-400 text-sm font-medium mb-2">{doctor.specialty}</p>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset ${getStatusColor(doctor.status)}`}>
                  {doctor.status}
                </span>
              </div>
            </div>
            
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-700/30 border-t border-slate-100 dark:border-slate-700 grid grid-cols-2 gap-4">
               <div className="flex flex-col items-center p-2 bg-white dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
                 <span className="text-xs text-slate-400 font-medium">Patients</span>
                 <span className="text-lg font-bold text-slate-700 dark:text-slate-200">24</span>
               </div>
               <div className="flex flex-col items-center p-2 bg-white dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
                 <span className="text-xs text-slate-400 font-medium">Rating</span>
                 <span className="text-lg font-bold text-slate-700 dark:text-slate-200">4.8</span>
               </div>
            </div>

            <div className="p-4 border-t border-slate-100 dark:border-slate-700">
              <button 
                onClick={() => toggleDoctorStatus(doctor.id)}
                className="w-full py-2 px-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-slate-300 dark:hover:border-slate-500 transition-colors"
              >
                Change Status
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Doctors;