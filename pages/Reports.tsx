
import React from 'react';
import { useStore } from '../context/StoreContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, Users, BedDouble, DollarSign } from 'lucide-react';

const Reports: React.FC = () => {
  const { invoices, patients, beds, settings } = useStore();

  // 1. Revenue Calculation
  const totalRevenue = invoices.reduce((acc, inv) => acc + inv.total, 0);
  const formatCurrency = (amount: number) => new Intl.NumberFormat('en-UG', { style: 'currency', currency: settings.currency, maximumFractionDigits: 0 }).format(amount);

  // 2. Occupancy Rate
  const occupiedBeds = beds.filter(b => b.isOccupied).length;
  const occupancyRate = Math.round((occupiedBeds / beds.length) * 100) || 0;

  // 3. Patient Demographics Data for Pie Chart
  const genderData = [
      { name: 'Male', value: patients.filter(p => p.gender === 'Male').length },
      { name: 'Female', value: patients.filter(p => p.gender === 'Female').length },
      { name: 'Other', value: patients.filter(p => p.gender === 'Other').length },
  ].filter(d => d.value > 0);

  const COLORS = ['#3b82f6', '#ec4899', '#f59e0b'];

  // 4. Revenue Data (Mocked Monthly for Demo based on invoices)
  const revenueData = [
      { name: 'Week 1', revenue: totalRevenue * 0.2 },
      { name: 'Week 2', revenue: totalRevenue * 0.3 },
      { name: 'Week 3', revenue: totalRevenue * 0.15 },
      { name: 'Week 4', revenue: totalRevenue * 0.35 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Reports & Analytics</h1>
        <p className="text-slate-500 dark:text-slate-400">Business intelligence and hospital performance metrics.</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
                      <DollarSign className="w-6 h-6" />
                  </div>
                  <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Total Revenue</p>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{formatCurrency(totalRevenue)}</h3>
                  </div>
              </div>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl">
                      <BedDouble className="w-6 h-6" />
                  </div>
                  <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Bed Occupancy</p>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{occupancyRate}%</h3>
                  </div>
              </div>
              <div className="mt-3 w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${occupancyRate}%` }}></div>
              </div>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-4">
                  <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl">
                      <Users className="w-6 h-6" />
                  </div>
                  <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Total Patients</p>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{patients.length}</h3>
                  </div>
              </div>
          </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Revenue Trends</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" strokeOpacity={0.1} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                        <Tooltip 
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: '#1e293b', color: '#fff' }}
                        />
                        <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                </ResponsiveContainer>
              </div>
          </div>

          {/* Demographics Chart */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Patient Demographics</h3>
              <div className="h-72 w-full flex justify-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={genderData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {genderData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', backgroundColor: '#1e293b', color: '#fff' }} />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
              </div>
          </div>
      </div>
    </div>
  );
};

export default Reports;
