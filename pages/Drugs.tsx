
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Pill, Search, Filter, Plus, AlertCircle } from 'lucide-react';

const Drugs: React.FC = () => {
  const { drugs, settings, patients, dispenseDrug } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | 'In Stock' | 'Out of Stock' | 'Low Stock'>('All');
  
  // Dispense Modal State
  const [showDispenseModal, setShowDispenseModal] = useState(false);
  const [selectedDrugId, setSelectedDrugId] = useState('');
  const [dispenseData, setDispenseData] = useState({ patientId: '', quantity: 1 });
  const [dispenseError, setDispenseError] = useState('');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-UG', { 
      style: 'currency', 
      currency: settings.currency,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const filteredDrugs = drugs.filter(drug => {
    const matchesSearch = drug.name.toLowerCase().includes(searchTerm.toLowerCase()) || drug.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || drug.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleOpenDispense = (drugId: string) => {
    setSelectedDrugId(drugId);
    setDispenseData({ patientId: '', quantity: 1 });
    setDispenseError('');
    setShowDispenseModal(true);
  };

  const handleDispense = (e: React.FormEvent) => {
    e.preventDefault();
    const drug = drugs.find(d => d.id === selectedDrugId);
    if (!drug) return;

    if (dispenseData.quantity > drug.stock) {
      setDispenseError(`Cannot dispense ${dispenseData.quantity}. Only ${drug.stock} in stock.`);
      return;
    }

    dispenseDrug(selectedDrugId, dispenseData.quantity);
    setShowDispenseModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Pharmacy Inventory</h1>
           <p className="text-slate-500 dark:text-slate-400">Manage medicine stock and dispensing.</p>
        </div>
        <div className="flex gap-2">
             <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-blue-600/20 flex items-center gap-2 transition-colors">
                <Plus className="w-4 h-4" />
                Add Item
            </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row gap-4 transition-colors">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search drugs by name or category..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
             {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map((status) => (
                 <button
                    key={status}
                    onClick={() => setFilterStatus(status as any)}
                    className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                        filterStatus === status 
                        ? 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900' 
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600'
                    }`}
                 >
                     {status}
                 </button>
             ))}
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Drug Name</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Category</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Stock Level</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Unit Price</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Expiry</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {filteredDrugs.map(drug => (
                        <tr key={drug.id} className={`hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors ${drug.stock < 10 ? 'bg-red-50/50 dark:bg-red-900/10' : ''}`}>
                            <td className="px-6 py-4">
                                <div className="font-bold text-slate-900 dark:text-white">{drug.name}</div>
                                {drug.stock < 10 && <div className="text-xs text-red-500 font-semibold flex items-center gap-1 mt-1"><AlertCircle className="w-3 h-3"/> Low Stock</div>}
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">{drug.category}</td>
                            <td className="px-6 py-4">
                                <span className={`font-mono font-medium ${drug.stock === 0 ? 'text-red-600' : drug.stock < 10 ? 'text-amber-600' : 'text-slate-700 dark:text-slate-200'}`}>
                                    {drug.stock}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-200">{formatCurrency(drug.price)}</td>
                            <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{drug.expiry}</td>
                            <td className="px-6 py-4">
                                <button 
                                    onClick={() => handleOpenDispense(drug.id)}
                                    disabled={drug.stock === 0}
                                    className="px-3 py-1.5 text-xs font-medium bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    Dispense
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
             {filteredDrugs.length === 0 && <div className="p-12 text-center text-slate-400">No drugs found matching your search.</div>}
        </div>
      </div>

      {/* Dispense Modal */}
      {showDispenseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md p-6 transition-colors">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4">Dispense Medicine</h2>
            {dispenseError && (
                <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" /> {dispenseError}
                </div>
            )}
            <form onSubmit={handleDispense} className="space-y-4">
              <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Drug</label>
                  <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-xl text-slate-600 dark:text-slate-300">
                      {drugs.find(d => d.id === selectedDrugId)?.name}
                  </div>
              </div>
              
              <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Select Patient</label>
                  <select 
                    required 
                    className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl"
                    value={dispenseData.patientId}
                    onChange={e => setDispenseData({...dispenseData, patientId: e.target.value})}
                  >
                    <option value="">-- Choose Patient --</option>
                    {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
              </div>

              <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Quantity</label>
                  <input 
                    type="number" 
                    min="1"
                    required 
                    className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl"
                    value={dispenseData.quantity}
                    onChange={e => setDispenseData({...dispenseData, quantity: Number(e.target.value)})}
                  />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowDispenseModal(false)} className="flex-1 py-2.5 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20">Confirm Dispense</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Drugs;
