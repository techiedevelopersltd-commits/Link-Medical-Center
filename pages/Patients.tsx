import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Patient } from '../types';
import { Search, Plus, MoreVertical, FileText, Sparkles } from 'lucide-react';
import { analyzeMedicalHistory } from '../services/gemini';

const Patients: React.FC = () => {
  const { patients, addPatient } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.contact.includes(searchTerm)
  );

  const handleAnalyze = async (patient: Patient) => {
    setIsAnalyzing(true);
    setAiAnalysis('Analyzing medical history with Gemini AI...');
    const result = await analyzeMedicalHistory(patient.history);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  // Simple Form State
  const [newPatient, setNewPatient] = useState({ name: '', age: '', gender: 'Male', contact: '', history: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addPatient({
      id: `p${Date.now()}`,
      name: newPatient.name,
      age: Number(newPatient.age),
      gender: newPatient.gender as any,
      contact: newPatient.contact,
      lastVisit: new Date().toISOString().split('T')[0],
      history: newPatient.history
    });
    setShowModal(false);
    setNewPatient({ name: '', age: '', gender: 'Male', contact: '', history: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Patient Management</h1>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          Add New Patient
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex gap-4 transition-colors">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search patients by name or contact..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>
      </div>

      {/* Patients Grid/Table */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPatients.map(patient => (
          <div key={patient.id} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-lg">
                {patient.name.charAt(0)}
              </div>
              <button 
                onClick={() => { setSelectedPatient(patient); setAiAnalysis(''); }}
                className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 p-1 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
              >
                <FileText className="w-5 h-5" />
              </button>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{patient.name}</h3>
            <div className="mt-2 space-y-1 text-sm text-slate-500 dark:text-slate-400">
              <p>Age: <span className="text-slate-700 dark:text-slate-200 font-medium">{patient.age}</span> • {patient.gender}</p>
              <p>Contact: <span className="text-slate-700 dark:text-slate-200 font-medium">{patient.contact}</span></p>
              <p>Last Visit: <span className="text-slate-700 dark:text-slate-200 font-medium">{patient.lastVisit}</span></p>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-50 dark:border-slate-700">
              <p className="text-xs text-slate-400 line-clamp-2 italic">"{patient.history}"</p>
            </div>
          </div>
        ))}
      </div>

      {/* Patient Details Modal with AI */}
      {selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] transition-colors">
            <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-700/50">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">Medical Record: {selectedPatient.name}</h2>
              <button onClick={() => setSelectedPatient(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-2xl leading-none">&times;</button>
            </div>
            <div className="p-6 overflow-y-auto">
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-400 uppercase">Demographics</span>
                  <p className="text-sm text-slate-700 dark:text-slate-200">Age: {selectedPatient.age}</p>
                  <p className="text-sm text-slate-700 dark:text-slate-200">Gender: {selectedPatient.gender}</p>
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-400 uppercase">Contact</span>
                  <p className="text-sm text-slate-700 dark:text-slate-200">{selectedPatient.contact}</p>
                </div>
              </div>
              
              <div className="mb-6">
                <span className="text-xs font-semibold text-slate-400 uppercase">Full Medical History</span>
                <p className="mt-2 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl text-slate-700 dark:text-slate-200 text-sm leading-relaxed border border-slate-100 dark:border-slate-700">
                  {selectedPatient.history}
                </p>
              </div>

              {/* AI Section */}
              <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-xl p-5 border border-indigo-100 dark:border-indigo-800/50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-bold">
                    <Sparkles className="w-5 h-5" />
                    Gemini AI Insights
                  </div>
                  {!aiAnalysis && (
                    <button 
                      onClick={() => handleAnalyze(selectedPatient)}
                      disabled={isAnalyzing}
                      className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
                    >
                      {isAnalyzing ? 'Analyzing...' : 'Analyze History'}
                    </button>
                  )}
                </div>
                {aiAnalysis ? (
                  <div className="text-sm text-indigo-900 dark:text-indigo-200 leading-relaxed prose prose-sm max-w-none">
                    <pre className="whitespace-pre-wrap font-sans bg-transparent border-none p-0">{aiAnalysis}</pre>
                  </div>
                ) : (
                  <p className="text-sm text-indigo-400 dark:text-indigo-400 italic">Click analyze to generate a summary and risk assessment based on patient history.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Patient Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg p-6 transition-colors">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4">Add New Patient</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input required type="text" placeholder="Full Name" className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl" value={newPatient.name} onChange={e => setNewPatient({...newPatient, name: e.target.value})} />
                <input required type="number" placeholder="Age" className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl" value={newPatient.age} onChange={e => setNewPatient({...newPatient, age: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <select className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl" value={newPatient.gender} onChange={e => setNewPatient({...newPatient, gender: e.target.value})}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <input required type="text" placeholder="Contact Number" className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl" value={newPatient.contact} onChange={e => setNewPatient({...newPatient, contact: e.target.value})} />
              </div>
              <textarea required placeholder="Medical History Notes..." className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl h-24 resize-none" value={newPatient.history} onChange={e => setNewPatient({...newPatient, history: e.target.value})}></textarea>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20">Save Patient</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Patients;