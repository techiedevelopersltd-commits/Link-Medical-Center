
import React from 'react';
import { LayoutDashboard, Users, Stethoscope, CalendarCheck, Receipt, Settings, Activity, LogOut, Sun, Moon, ChevronLeft, ChevronRight, Pill, FlaskConical, BedDouble, BarChart3 } from 'lucide-react';
import { View } from '../types';
import { useStore } from '../context/StoreContext';

interface SidebarProps {
  currentView: View;
  onChangeView: (view: View) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  isCollapsed: boolean;
  setIsCollapsed: (isCollapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, isOpen, setIsOpen, isCollapsed, setIsCollapsed }) => {
  const { logout, isDarkMode, toggleTheme, settings } = useStore();

  const menuItems: { id: View; label: string; icon: React.ElementType }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'doctors', label: 'Doctors', icon: Stethoscope },
    { id: 'appointments', label: 'Appointments', icon: CalendarCheck },
    { id: 'ward', label: 'Inpatient Ward', icon: BedDouble },
    { id: 'laboratory', label: 'Laboratory', icon: FlaskConical },
    { id: 'drugs', label: 'Pharmacy', icon: Pill },
    { id: 'billing', label: 'Billing', icon: Receipt },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black/50 lg:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transform transition-all duration-300 ease-in-out 
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 lg:static lg:inset-auto flex flex-col
        ${isCollapsed ? 'w-20' : 'w-64'}
      `}>
        
        {/* Logo */}
        <div className={`flex items-center ${isCollapsed ? 'justify-center px-2' : 'gap-3 px-6'} h-16 border-b border-slate-100 dark:border-slate-700 transition-all`}>
          <div className="p-2 bg-blue-600 rounded-lg shrink-0">
            <Activity className="w-6 h-6 text-white" />
          </div>
          {!isCollapsed && <span className="text-lg font-bold text-slate-800 dark:text-white whitespace-nowrap overflow-hidden">{settings.hospitalName.split(' ')[0]}Med</span>}
        </div>

        {/* Menu */}
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto overflow-x-hidden">
          {!isCollapsed && (
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-3">
              Main Menu
            </div>
          )}
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onChangeView(item.id);
                if (window.innerWidth < 1024) setIsOpen(false);
              }}
              title={isCollapsed ? item.label : ''}
              className={`flex items-center w-full gap-3 px-3 py-3 text-sm font-medium rounded-xl transition-all relative group ${
                currentView === item.id
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-slate-900 dark:hover:text-slate-200'
              } ${isCollapsed ? 'justify-center' : ''}`}
            >
              <item.icon className={`w-5 h-5 shrink-0 ${currentView === item.id ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'}`} />
              {!isCollapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </button>
          ))}

          {!isCollapsed && <div className="mt-8 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-3">System</div>}
          
          <button 
            onClick={() => {
              onChangeView('settings');
              if (window.innerWidth < 1024) setIsOpen(false);
            }}
            className={`flex items-center w-full gap-3 px-3 py-3 text-sm font-medium rounded-xl transition-all relative group ${
                currentView === 'settings'
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-slate-900 dark:hover:text-slate-200'
              } ${isCollapsed ? 'justify-center' : ''}`}
             title={isCollapsed ? "Settings" : ''}
          >
            <Settings className={`w-5 h-5 shrink-0 ${currentView === 'settings' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'}`} />
            {!isCollapsed && <span>Settings</span>}
          </button>
        </nav>

        {/* Footer Controls */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-700 space-y-2">
          {/* Dark Mode Toggle */}
          <button 
             onClick={toggleTheme}
             className={`flex items-center w-full gap-3 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${isCollapsed ? 'justify-center' : ''}`}
             title={isCollapsed ? "Toggle Theme" : ''}
          >
            {isDarkMode ? <Sun className="w-5 h-5 shrink-0 text-amber-400" /> : <Moon className="w-5 h-5 shrink-0 text-slate-400" />}
            {!isCollapsed && <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>}
          </button>

          <button 
            onClick={logout}
            className={`flex items-center w-full gap-3 px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors ${isCollapsed ? 'justify-center' : ''}`}
             title={isCollapsed ? "Sign Out" : ''}
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {!isCollapsed && <span>Sign Out</span>}
          </button>
        </div>

        {/* Desktop Collapse Toggle */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex absolute -right-3 top-20 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 p-1 rounded-full shadow-sm text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </>
  );
};

export default Sidebar;
