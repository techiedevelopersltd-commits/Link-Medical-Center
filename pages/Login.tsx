
import React from 'react';
import { useStore } from '../context/StoreContext';
import { Activity, User, ShieldCheck } from 'lucide-react';

const Login: React.FC = () => {
  const { login } = useStore();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center p-4 transition-colors duration-200">
      <div className="mb-8 flex flex-col items-center">
        <div className="p-4 bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/20 mb-4">
          <Activity className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white text-center">Link Medical Center</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-center">Secure Hospital Management System</p>
      </div>

      <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700 w-full max-w-md transition-all duration-200">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6 text-center">Select Demo Account</h2>
        
        <div className="space-y-4">
          <button 
            onClick={() => login('Admin')}
            className="w-full group relative p-4 rounded-2xl border border-slate-200 dark:border-slate-600 hover:border-blue-500 dark:hover:border-blue-500 bg-slate-50 dark:bg-slate-800/50 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all text-left flex items-center gap-4"
          >
            <div className="p-3 bg-white dark:bg-slate-700 rounded-xl shadow-sm group-hover:shadow group-hover:scale-105 transition-all">
              <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Administrator</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Full system access</p>
            </div>
            <div className="ml-auto px-2 py-1 text-xs font-mono bg-slate-200 dark:bg-slate-700 rounded text-slate-600 dark:text-slate-300">
              Demo Login
            </div>
          </button>

          <button 
            onClick={() => login('Doctor')}
            className="w-full group relative p-4 rounded-2xl border border-slate-200 dark:border-slate-600 hover:border-emerald-500 dark:hover:border-emerald-500 bg-slate-50 dark:bg-slate-800/50 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all text-left flex items-center gap-4"
          >
            <div className="p-3 bg-white dark:bg-slate-700 rounded-xl shadow-sm group-hover:shadow group-hover:scale-105 transition-all">
              <User className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Dr. Aseu Micheal</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Lead Doctor Access</p>
            </div>
             <div className="ml-auto px-2 py-1 text-xs font-mono bg-slate-200 dark:bg-slate-700 rounded text-slate-600 dark:text-slate-300">
              Demo Login
            </div>
          </button>
        </div>

        <p className="text-center text-xs text-slate-400 mt-8">
          Developed by Isleeve Daniels
        </p>
      </div>
    </div>
  );
};

export default Login;
