import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Plus, Download, CreditCard, CheckCircle, Clock, Trash2 } from 'lucide-react';
import { InvoiceItem } from '../types';

const Billing: React.FC = () => {
  const { invoices, patients, addInvoice, updateInvoiceStatus, settings } = useStore();
  const [showModal, setShowModal] = useState(false);

  // New Invoice State
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>([{ id: '1', description: '', cost: 0 }]);
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-UG', { 
      style: 'currency', 
      currency: settings.currency,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const calculateTotal = () => {
    return invoiceItems.reduce((sum, item) => sum + (Number(item.cost) || 0), 0);
  };

  const handleAddItem = () => {
    setInvoiceItems([...invoiceItems, { id: Date.now().toString(), description: '', cost: 0 }]);
  };

  const handleRemoveItem = (id: string) => {
    if (invoiceItems.length > 1) {
      setInvoiceItems(invoiceItems.filter(item => item.id !== id));
    }
  };

  const handleItemChange = (id: string, field: 'description' | 'cost', value: string | number) => {
    setInvoiceItems(invoiceItems.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId) return;

    const newInvoice = {
      id: `inv${Date.now()}`,
      patientId: selectedPatientId,
      date: new Date().toISOString().split('T')[0],
      items: invoiceItems.filter(i => i.description.trim() !== ''),
      total: calculateTotal(),
      status: 'Pending' as const
    };

    addInvoice(newInvoice);
    setShowModal(false);
    // Reset form
    setSelectedPatientId('');
    setInvoiceItems([{ id: '1', description: '', cost: 0 }]);
  };

  const totalBilled = invoices.reduce((acc, inv) => acc + inv.total, 0);
  const pendingAmount = invoices.filter(i => i.status === 'Pending').reduce((acc, inv) => acc + inv.total, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Billing & Invoices</h1>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-blue-600/20 flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Invoice
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Revenue</p>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{formatCurrency(totalBilled - pendingAmount)}</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Pending Payments</p>
          <h3 className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">{formatCurrency(pendingAmount)}</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Invoices</p>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{invoices.length}</h3>
        </div>
      </div>

      {/* Invoices List */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Invoice ID</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Patient</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {invoices.map(invoice => {
                const patient = patients.find(p => p.id === invoice.patientId);
                return (
                  <tr key={invoice.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-6 py-4 font-mono text-sm text-slate-600 dark:text-slate-300">#{invoice.id}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900 dark:text-white">{patient?.name || 'Unknown'}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">{invoice.date}</td>
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{formatCurrency(invoice.total)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium 
                        ${invoice.status === 'Paid' 
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' 
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                        {invoice.status === 'Paid' ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                        {invoice.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors" title="Download PDF">
                          <Download className="w-4 h-4" />
                        </button>
                        {invoice.status === 'Pending' && (
                          <button 
                            onClick={() => updateInvoiceStatus(invoice.id, 'Paid')}
                            className="p-1.5 text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors" 
                            title="Mark as Paid"
                          >
                            <CreditCard className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {invoices.length === 0 && <div className="p-12 text-center text-slate-400">No invoices found.</div>}
        </div>
      </div>

      {/* Create Invoice Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-2xl p-6 flex flex-col max-h-[90vh] transition-colors">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Generate New Invoice</h2>
            
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Select Patient</label>
                <select 
                  required 
                  className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  value={selectedPatientId} 
                  onChange={e => setSelectedPatientId(e.target.value)}
                >
                  <option value="">-- Choose Patient --</option>
                  {patients.map(p => <option key={p.id} value={p.id}>{p.name} ({p.contact})</option>)}
                </select>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Invoice Items</label>
                  <button type="button" onClick={handleAddItem} className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">+ Add Item</button>
                </div>
                
                {invoiceItems.map((item, index) => (
                  <div key={item.id} className="flex gap-3 items-start">
                    <div className="flex-1">
                      <input 
                        type="text" 
                        placeholder="Service description"
                        required
                        className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl text-sm"
                        value={item.description}
                        onChange={e => handleItemChange(item.id, 'description', e.target.value)}
                      />
                    </div>
                    <div className="w-32">
                      <input 
                        type="number" 
                        placeholder="Cost"
                        required
                        min="0"
                        className="w-full p-3 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-xl text-sm"
                        value={item.cost || ''}
                        onChange={e => handleItemChange(item.id, 'cost', Number(e.target.value))}
                      />
                    </div>
                    {invoiceItems.length > 1 && (
                      <button 
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        className="p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-xl flex justify-between items-center mb-6 border border-slate-100 dark:border-slate-700">
                <span className="font-medium text-slate-600 dark:text-slate-300">Total Amount:</span>
                <span className="text-xl font-bold text-slate-900 dark:text-white">{formatCurrency(calculateTotal())}</span>
              </div>

              <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-slate-700">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 font-medium">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20 font-medium">Create Invoice</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Billing;