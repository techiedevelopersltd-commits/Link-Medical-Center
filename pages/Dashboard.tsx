
import React from 'react';
import { useStore } from '../context/StoreContext';
import { Users, UserPlus, Calendar, DollarSign, Activity, AlertCircle, Pill, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line } from 'recharts';

const StatCard: React.FC<{ title: string; value: string; icon: React.ElementType; trend?: string; color: string }> = ({ title, value, icon: Icon, trend, color }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 transition-colors">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
    </div>
    {trend && <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-4 flex items-center">
      <span className="bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded-full">{trend}</span>
      <span className="ml-2 text-slate-400">vs last month</span>
    </p>}
  </div>
);

const Dashboard: React.FC = () => {
  const { doctors, patients, appointments, user, drugs } = useStore();

  const activeDoctors = doctors.filter(d => d.status === 'Available').length;
  const todayAppointments = appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length;
  const lowStockDrugs = drugs.filter(d => d.status === 'Low Stock' || d.status === 'Out of Stock').length;
  
  // Revenue Logic: Approx 550,000 UGX per completed appointment
  const revenueRaw = appointments.filter(a => a.status === 'Completed').length * 550000; 
  const totalRevenue = new Intl.NumberFormat('en-UG', { style: 'currency', currency: 'UGX', maximumFractionDigits: 0 }).format(revenueRaw);

  const chartData = [
    { name: 'Mon', patients: 4, revenue: 200000 },
    { name: 'Tue', patients: 7, revenue: 350000 },
    { name: 'Wed', patients: 5, revenue: 250000 },
    { name: 'Thu', patients: 10, revenue: 500000 },
    { name: 'Fri', patients: 8, revenue: 400000 },
    { name: 'Sat', patients: 3, revenue: 150000 },
    { name: 'Sun', patients: 1, revenue: 50000 },
  ];

  const isAdmin = user?.role === 'Admin';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard Overview</h1>
          <p className="text-slate-500 dark:text-slate-400">Welcome back, {user?.name}. {isAdmin ? "Here's the facility overview." : "Here's your schedule for today."}</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-blue-600/20 flex items-center gap-2">
          <Activity className="w-4 h-4" />
          Generate Report
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {isAdmin ? (
          <>
            <StatCard title="Total Revenue" value={totalRevenue} icon={DollarSign} trend="+8.1%" color="bg-emerald-500" />
            <StatCard title="Total Patients" value={patients.length.toString()} icon={Users} trend="+12.5%" color="bg-blue-500" />
            <StatCard title="Active Doctors" value={activeDoctors.toString()} icon={UserPlus} color="bg-indigo-500" />
            <StatCard title="Inventory Alert" value={`${lowStockDrugs} Items`} icon={AlertCircle} color="bg-red-500" />
          </>
        ) : (
          <>
            <StatCard title="My Appointments" value={todayAppointments.toString()} icon={Calendar} trend="Today" color="bg-blue-500" />
             <StatCard title="Pending Reports" value="3" icon={Activity} color="bg-amber-500" />
             <StatCard title="My Patients" value={patients.length.toString()} icon={Users} color="bg-indigo-500" />
             <StatCard title="Efficiency Score" value="94%" icon={TrendingUp} trend="+2%" color="bg-emerald-500" />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 transition-colors">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">{isAdmin ? 'Revenue & Patient Flow' : 'Patient Traffic'}</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {isAdmin ? (
                 <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" strokeOpacity={0.1} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: '#1e293b', color: '#fff' }}
                  />
                  <Bar dataKey="patients" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Patients" />
                  <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} name="Revenue" />
                </BarChart>
              ) : (
                 <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" strokeOpacity={0.1} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                   <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: '#1e293b', color: '#fff' }}
                  />
                  <Line type="monotone" dataKey="patients" stroke="#3b82f6" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                 </LineChart>
              )}
             
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity or Drug Alerts */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 transition-colors">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">{isAdmin ? 'Inventory Alerts' : 'Upcoming Appointments'}</h3>
          <div className="space-y-4">
            {isAdmin ? (
              drugs.filter(d => d.status !== 'In Stock').length > 0 ? (
                drugs.filter(d => d.status !== 'In Stock').map(drug => (
                  <div key={drug.id} className="flex items-center gap-4 p-3 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/30">
                     <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-400 shrink-0">
                      <Pill className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{drug.name}</p>
                      <p className="text-xs text-red-600 dark:text-red-400 font-semibold">{drug.status}</p>
                    </div>
                    <div className="ml-auto text-xs font-mono bg-white dark:bg-slate-800 px-2 py-1 rounded text-slate-500">
                      Qty: {drug.stock}
                    </div>
                  </div>
                ))
              ) : (
                 <p className="text-sm text-slate-400">Inventory is healthy.</p>
              )
            ) : (
               appointments.slice(0, 4).map((appt) => {
                const patient = patients.find(p => p.id === appt.patientId);
                return (
                  <div key={appt.id} className="flex items-start gap-4 p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 rounded-xl transition-colors">
                    <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {patient?.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                         {appt.notes || 'Regular Visit'}
                      </p>
                      <span className="text-xs text-slate-400 mt-1 block">{appt.time} - {appt.date}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
           {isAdmin && (
              <button className="w-full mt-4 py-2 text-sm text-blue-600 dark:text-blue-400 font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                View Full Inventory
              </button>
           )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
