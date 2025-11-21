
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Doctor, Patient, Appointment, Invoice, SystemSettings, DoctorStatus, AppointmentStatus, User, Drug, LabRequest, Bed } from '../types';

// Mock Data - Ugandan Context
const MOCK_DOCTORS: Doctor[] = [
  { id: 'd1', name: 'Dr. Aseu Micheal', specialty: 'Lead Surgeon', status: DoctorStatus.Available, image: 'https://picsum.photos/id/1005/100/100' },
  { id: 'd2', name: 'Dr. Nalwanga Sarah', specialty: 'Pediatrics', status: DoctorStatus.Busy, image: 'https://picsum.photos/id/1011/100/100' },
  { id: 'd3', name: 'Dr. Okello David', specialty: 'Cardiology', status: DoctorStatus.OffDuty, image: 'https://picsum.photos/id/1012/100/100' },
  { id: 'd4', name: 'Dr. Namukasa Joy', specialty: 'General Medicine', status: DoctorStatus.Available, image: 'https://picsum.photos/id/1027/100/100' },
];

const MOCK_PATIENTS: Patient[] = [
  { id: 'p1', name: 'Kato John', age: 45, gender: 'Male', contact: '077-123-4567', lastVisit: '2023-10-15', history: 'Hypertension, Seasonal Allergies. Patient reports frequent headaches.' },
  { id: 'p2', name: 'Babirye Mary', age: 32, gender: 'Female', contact: '075-987-6543', lastVisit: '2023-10-20', history: 'No significant history. Regular checkup.' },
  { id: 'p3', name: 'Musoke Peter', age: 58, gender: 'Male', contact: '070-555-0125', lastVisit: '2023-09-05', history: 'Type 2 Diabetes. Insulin dependent. Needs regular foot exams.' },
  { id: 'p4', name: 'Nakato Grace', age: 24, gender: 'Female', contact: '078-222-3344', lastVisit: '2023-10-25', history: 'Malaria treatment follow-up.' },
];

const MOCK_APPOINTMENTS: Appointment[] = [
  { id: 'a1', patientId: 'p1', doctorId: 'd1', date: new Date().toISOString().split('T')[0], time: '09:00', status: AppointmentStatus.Scheduled, notes: 'Regular checkup' },
  { id: 'a2', patientId: 'p2', doctorId: 'd2', date: new Date().toISOString().split('T')[0], time: '10:30', status: AppointmentStatus.Completed, notes: 'Child vaccination' },
  { id: 'a3', patientId: 'p4', doctorId: 'd4', date: new Date().toISOString().split('T')[0], time: '14:00', status: AppointmentStatus.Scheduled, notes: 'Malaria test review' },
];

const MOCK_DRUGS: Drug[] = [
  { id: 'rx1', name: 'Coartem 80/480', category: 'Antimalarial', stock: 150, price: 15000, status: 'In Stock', expiry: '2025-12-01' },
  { id: 'rx2', name: 'Panadol Extra', category: 'Pain Relief', stock: 500, price: 5000, status: 'In Stock', expiry: '2026-05-15' },
  { id: 'rx3', name: 'Amoxicillin 500mg', category: 'Antibiotics', stock: 0, price: 12000, status: 'Out of Stock', expiry: '2024-11-30' },
  { id: 'rx4', name: 'Cetirizine', category: 'Antihistamine', stock: 8, price: 3000, status: 'Low Stock', expiry: '2025-08-20' },
  { id: 'rx5', name: 'Metronidazole', category: 'Antibiotics', stock: 200, price: 8000, status: 'In Stock', expiry: '2025-01-10' },
];

const MOCK_INVOICES: Invoice[] = [
  { 
    id: 'inv1', 
    patientId: 'p1', 
    date: '2023-10-26', 
    items: [{ id: 'i1', description: 'General Consultation', cost: 50000 }, { id: 'i2', description: 'Blood Test', cost: 30000 }], 
    total: 80000, 
    status: 'Paid' 
  },
  { 
    id: 'inv2', 
    patientId: 'p2', 
    date: '2023-10-27', 
    items: [{ id: 'i3', description: 'X-Ray Scan', cost: 150000 }], 
    total: 150000, 
    status: 'Pending' 
  }
];

const MOCK_LAB_REQUESTS: LabRequest[] = [
  { id: 'lr1', patientId: 'p1', doctorName: 'Dr. Aseu Micheal', testName: 'Malaria RDT', status: 'Pending', resultNotes: '', timestamp: new Date().toISOString() },
  { id: 'lr2', patientId: 'p3', doctorName: 'Dr. Okello David', testName: 'Blood Sugar (Fasting)', status: 'Completed', resultNotes: '110 mg/dL - Elevated', timestamp: '2023-10-25T08:30:00Z' },
];

const MOCK_BEDS: Bed[] = [
  { id: 'b1', wardName: 'General', bedNumber: 'G-01', isOccupied: true, patientId: 'p3', admissionDate: '2023-10-24' },
  { id: 'b2', wardName: 'General', bedNumber: 'G-02', isOccupied: false, patientId: null, admissionDate: null },
  { id: 'b3', wardName: 'General', bedNumber: 'G-03', isOccupied: false, patientId: null, admissionDate: null },
  { id: 'b4', wardName: 'ICU', bedNumber: 'ICU-01', isOccupied: false, patientId: null, admissionDate: null },
  { id: 'b5', wardName: 'Maternity', bedNumber: 'M-01', isOccupied: true, patientId: 'p2', admissionDate: '2023-10-26' },
  { id: 'b6', wardName: 'Maternity', bedNumber: 'M-02', isOccupied: false, patientId: null, admissionDate: null },
];

const DEFAULT_SETTINGS: SystemSettings = {
  hospitalName: 'Link Medical Center',
  address: 'Plot 42, Kampala Road, Kampala, Uganda',
  email: 'info@linkmed.ug',
  phone: '+256 772 123 456',
  currency: 'UGX',
  taxRate: 18
};

interface StoreContextType {
  user: User | null;
  login: (role: 'Admin' | 'Doctor') => void;
  logout: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  doctors: Doctor[];
  patients: Patient[];
  appointments: Appointment[];
  invoices: Invoice[];
  drugs: Drug[];
  labRequests: LabRequest[];
  beds: Bed[];
  settings: SystemSettings;
  addPatient: (patient: Patient) => void;
  updatePatient: (id: string, data: Partial<Patient>) => void;
  addAppointment: (appt: Appointment) => void;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  toggleDoctorStatus: (id: string) => void;
  addInvoice: (invoice: Invoice) => void;
  updateInvoiceStatus: (id: string, status: 'Paid' | 'Pending') => void;
  updateSettings: (newSettings: SystemSettings) => void;
  // New Actions
  dispenseDrug: (drugId: string, quantity: number) => void;
  addLabRequest: (request: LabRequest) => void;
  updateLabRequest: (id: string, status: LabRequest['status'], notes: string) => void;
  admitPatientToBed: (bedId: string, patientId: string) => void;
  dischargePatientFromBed: (bedId: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const [doctors, setDoctors] = useState<Doctor[]>(MOCK_DOCTORS);
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);
  const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);
  const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);
  const [drugs, setDrugs] = useState<Drug[]>(MOCK_DRUGS);
  const [labRequests, setLabRequests] = useState<LabRequest[]>(MOCK_LAB_REQUESTS);
  const [beds, setBeds] = useState<Bed[]>(MOCK_BEDS);
  const [settings, setSettings] = useState<SystemSettings>(DEFAULT_SETTINGS);

  // Theme Effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const login = (role: 'Admin' | 'Doctor') => {
    setUser({
      id: role === 'Admin' ? 'admin1' : 'doc1',
      name: role === 'Admin' ? 'System Administrator' : 'Dr. Aseu Micheal',
      role: role,
      email: role === 'Admin' ? 'admin@linkmed.ug' : 'aseu.micheal@linkmed.ug'
    });
  };

  const logout = () => setUser(null);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const addPatient = (patient: Patient) => {
    setPatients(prev => [...prev, patient]);
  };

  const updatePatient = (id: string, data: Partial<Patient>) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  };

  const addAppointment = (appt: Appointment) => {
    setAppointments(prev => [...prev, appt]);
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const toggleDoctorStatus = (id: string) => {
    setDoctors(prev => prev.map(d => {
      if (d.id === id) {
        const nextStatus = d.status === DoctorStatus.Available ? DoctorStatus.Busy : d.status === DoctorStatus.Busy ? DoctorStatus.OffDuty : DoctorStatus.Available;
        return { ...d, status: nextStatus };
      }
      return d;
    }));
  };

  const addInvoice = (invoice: Invoice) => {
    setInvoices(prev => [invoice, ...prev]);
  };

  const updateInvoiceStatus = (id: string, status: 'Paid' | 'Pending') => {
    setInvoices(prev => prev.map(inv => inv.id === id ? { ...inv, status } : inv));
  };

  const updateSettings = (newSettings: SystemSettings) => {
    setSettings(newSettings);
  };

  // --- New Modules Logic ---

  const dispenseDrug = (drugId: string, quantity: number) => {
    setDrugs(prev => prev.map(d => {
      if (d.id === drugId) {
        const newStock = Math.max(0, d.stock - quantity);
        const newStatus = newStock === 0 ? 'Out of Stock' : newStock < 10 ? 'Low Stock' : 'In Stock';
        return { ...d, stock: newStock, status: newStatus as any };
      }
      return d;
    }));
  };

  const addLabRequest = (request: LabRequest) => {
    setLabRequests(prev => [request, ...prev]);
  };

  const updateLabRequest = (id: string, status: LabRequest['status'], notes: string) => {
    setLabRequests(prev => prev.map(req => req.id === id ? { ...req, status, resultNotes: notes } : req));
  };

  const admitPatientToBed = (bedId: string, patientId: string) => {
    setBeds(prev => prev.map(b => {
       if (b.id === bedId) {
         return { ...b, isOccupied: true, patientId, admissionDate: new Date().toISOString().split('T')[0] };
       }
       return b;
    }));
  };

  const dischargePatientFromBed = (bedId: string) => {
    setBeds(prev => prev.map(b => {
      if (b.id === bedId) {
        return { ...b, isOccupied: false, patientId: null, admissionDate: null };
      }
      return b;
    }));
  };

  return (
    <StoreContext.Provider value={{ 
      user, login, logout, 
      isDarkMode, toggleTheme,
      doctors, patients, appointments, invoices, drugs, labRequests, beds, settings,
      addPatient, updatePatient, addAppointment, updateAppointmentStatus, toggleDoctorStatus,
      addInvoice, updateInvoiceStatus, updateSettings,
      dispenseDrug, addLabRequest, updateLabRequest, admitPatientToBed, dischargePatientFromBed
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
