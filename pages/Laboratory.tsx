
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { FlaskConical, Search, CheckCircle, Clock, Plus, FileText, ArrowRight } from 'lucide-react';

const Laboratory: React.FC = () => {
  const { labRequests, patients, doctors, addLabRequest, updateLabRequest } = useStore();
  const [activeTab, setActiveTab] = useState<'Queue' | 'Completed'>('Queue');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);
  const [selectedRequestId, setSelectedRequestId] = useState('');
  const [resultNotes, setResultNotes] = useState('');

  // New Request Form
  const [newRequest, setNewRequest] = useState({
      patientId: '',
      doctorName: '',
      testName: ''
  });

  const filteredRequests = labRequests.filter(req => 
    activeTab === 'Queue' ? req.status !== 'Completed' : req.status === 'Completed'
  );

  const handleAddSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      addLabRequest({
          id: `lr${Date.now()}`,
          status: 'Pending',
          resultNotes: '',
          timestamp: new Date().toISOString(),
          ...newRequest
      });
      setShowAddModal(false);
      setNewRequest({ patientId: '', doctorName: '', testName: '' });
  };

  const handleResultSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      updateLabRequest(selectedRequestId, 'Completed', resultNotes);
      setShowResultModal(false);
      setResultNotes('');
      setSelectedRequestId('');
  };

  const openResultModal = (id: string) => {
      setSelectedRequestId(id);
      setResultNotes('');
      setShowResultModal(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Laboratory & Diagnostics</h1>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-blue-600/20 flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Test Request
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-700">
          <button 
            onClick={() => setActiveTab('Queue')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'Queue' ? 'border-blue-600 text-blue-600 dark:text-blue-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400'}`}
          >
              Pending Queue
          </button>
          <button 
            onClick={() => setActiveTab('Completed')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'Completed' ? 'border-blue-600 text-blue-600 dark:text-blue-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400'}`}
          >
              Completed Results
          </button>
      </div>

      {/* Requests List */}
      <div className="grid grid-cols-1 gap-4">
          {filteredRequests.length === 0 && (
              <div className="p-12 text-center bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <FlaskConical className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 dark:text-slate-400">No requests found in this view.</p>
              </div>
          )}
          {filteredRequests.map(req => {
              const patient = patients.find(p => p.id === req.patientId);
              return (
                <div key={req.id} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-all">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${req.status === 'Completed' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                                {req.status === 'Completed' ? <CheckCircle className="w-6 h-6" /> : <FlaskConical className="w-6 h-6" />}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{req.testName}</h3>
                                <p className="text-slate-600 dark:text-slate-300 font-medium">Patient: {patient?.name}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                    Req by: {req.doctorName} • {new Date(req.timestamp).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                req.status === 'Pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : 
                                req.status === 'Processing' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 
                                'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                            }`}>
                                {req.status}
                            </div>
                            {req.status !== 'Completed' ? (
                                <button 
                                    onClick={() => openResultModal(req.id)}
                                    className="bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
                                >
                                    Enter Results <ArrowRight className="w-4 h-4" />
                                </button>
                            ) : (
                                <div className="text-right max-w-xs">
                                    <p className="text-xs text-slate-400 uppercase font-bold">Results:</p>
                                    <p className="text-sm text-slate-700 dark:text-slate-200">{req.resultNotes}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
              );
          })}
      </div>

      {/* Add Request Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md p-6 transition-colors">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4">New Lab Request</h2>
            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Patient</label>
                  <select required className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl" value={newRequest.patientId} onChange={e => setNewRequest({...newRequest, patientId: e.target.value})}>
                    <option value="">Select Patient</option>
                    {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
              </div>
              <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Requesting Doctor</label>
                  <select required className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl" value={newRequest.doctorName} onChange={e => setNewRequest({...newRequest, doctorName: e.target.value})}>
                    <option value="">Select Doctor</option>
                    {doctors.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                  </select>
              </div>
              <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Test Name</label>
                  <input required type="text" placeholder="e.g., CBC, Malaria RDT, X-Ray" className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl" value={newRequest.testName} onChange={e => setNewRequest({...newRequest, testName: e.target.value})} />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-2.5 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700">Create Request</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Enter Result Modal */}
      {showResultModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md p-6 transition-colors">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4">Enter Test Results</h2>
            <form onSubmit={handleResultSubmit} className="space-y-4">
              <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Result Findings</label>
                  <textarea required placeholder="Enter detailed results..." className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl h-32 resize-none" value={resultNotes} onChange={e => setResultNotes(e.target.value)}></textarea>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowResultModal(false)} className="flex-1 py-2.5 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700">Save & Complete</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Laboratory;
