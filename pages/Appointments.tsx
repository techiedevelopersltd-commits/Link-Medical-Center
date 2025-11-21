import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { AppointmentStatus } from '../types';
import { Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';

const Appointments: React.FC = () => {
  const { appointments, doctors, patients, addAppointment, updateAppointmentStatus } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState<AppointmentStatus | 'All'>('All');

  const [newAppt, setNewAppt] = useState({
    patientId: '',
    doctorId: '',
    date: '',
    time: '',
    notes: ''
  });

  const filteredAppts = filter === 'All' 
    ? appointments 
    : appointments.filter(a => a.status === filter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAppointment({
      id: `a${Date.now()}`,
      status: AppointmentStatus.Scheduled,
      ...newAppt
    });
    setShowModal(false);
    setNewAppt({ patientId: '', doctorId: '', date: '', time: '', notes: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Appointments</h1>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-blue-600/20 transition-colors"
        >
          Book Appointment
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {([
          'All',
          AppointmentStatus.Scheduled,
          AppointmentStatus.Completed,
          AppointmentStatus.Cancelled
        ] as const).map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              filter === status 
                ? 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900' 
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Patient</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Doctor</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Date & Time</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredAppts.map(appt => {
                const patient = patients.find(p => p.id === appt.patientId);
                const doctor = doctors.find(d => d.id === appt.doctorId);
                return (
                  <tr key={appt.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900 dark:text-white">{patient?.name || 'Unknown'}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{patient?.contact}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {doctor && <img src={doctor.image} alt="" className="w-6 h-6 rounded-full" />}
                        <span className="text-slate-700 dark:text-slate-200 text-sm">{doctor?.name || 'Unassigned'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col text-sm text-slate-600 dark:text-slate-300">
                        <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {appt.date}</span>
                        <span className="flex items-center gap-1.5 mt-1"><Clock className="w-3 h-3" /> {appt.time}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                        ${appt.status === AppointmentStatus.Scheduled ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 
                          appt.status === AppointmentStatus.Completed ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 
                          'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                        {appt.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {appt.status === AppointmentStatus.Scheduled && (
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => updateAppointmentStatus(appt.id, AppointmentStatus.Completed)}
                            title="Mark Complete"
                            className="text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-900/20 p-1.5 rounded-lg transition-colors"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => updateAppointmentStatus(appt.id, AppointmentStatus.Cancelled)}
                            title="Cancel"
                            className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 p-1.5 rounded-lg transition-colors"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredAppts.length === 0 && (
            <div className="p-12 text-center text-slate-400 dark:text-slate-500">No appointments found.</div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md p-6 transition-colors">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4">Book Appointment</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <select required className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl" value={newAppt.patientId} onChange={e => setNewAppt({...newAppt, patientId: e.target.value})}>
                <option value="">Select Patient</option>
                {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              
              <select required className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl" value={newAppt.doctorId} onChange={e => setNewAppt({...newAppt, doctorId: e.target.value})}>
                <option value="">Select Doctor</option>
                {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>)}
              </select>
              
              <div className="grid grid-cols-2 gap-4">
                <input required type="date" className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl" value={newAppt.date} onChange={e => setNewAppt({...newAppt, date: e.target.value})} />
                <input required type="time" className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl" value={newAppt.time} onChange={e => setNewAppt({...newAppt, time: e.target.value})} />
              </div>

              <textarea placeholder="Notes..." className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl h-20 resize-none" value={newAppt.notes} onChange={e => setNewAppt({...newAppt, notes: e.target.value})}></textarea>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20">Book Now</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;