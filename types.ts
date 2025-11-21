
export enum DoctorStatus {
  Available = 'Available',
  Busy = 'Busy',
  OffDuty = 'Off Duty',
}

export enum AppointmentStatus {
  Scheduled = 'Scheduled',
  Completed = 'Completed',
  Cancelled = 'Cancelled',
}

export interface User {
  id: string;
  name: string;
  role: 'Admin' | 'Doctor' | 'Nurse';
  email: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  status: DoctorStatus;
  image: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  contact: string;
  lastVisit: string;
  history: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string; // ISO string
  time: string;
  status: AppointmentStatus;
  notes?: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  cost: number;
}

export interface Invoice {
  id: string;
  patientId: string;
  date: string;
  items: InvoiceItem[];
  total: number;
  status: 'Paid' | 'Pending';
}

export interface Drug {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  status: 'In Stock' | 'Out of Stock' | 'Low Stock';
  expiry: string;
}

export interface LabRequest {
  id: string;
  patientId: string;
  doctorName: string;
  testName: string;
  status: 'Pending' | 'Processing' | 'Completed';
  resultNotes: string;
  timestamp: string;
}

export interface Bed {
  id: string;
  wardName: string; // 'General', 'ICU', 'Maternity'
  bedNumber: string;
  isOccupied: boolean;
  patientId: string | null;
  admissionDate: string | null;
}

export interface SystemSettings {
  hospitalName: string;
  address: string;
  email: string;
  phone: string;
  currency: string;
  taxRate: number;
}

export interface KpiStats {
  totalPatients: number;
  activeDoctors: number;
  appointmentsToday: number;
  totalRevenue: number;
}

export type View = 'dashboard' | 'patients' | 'doctors' | 'appointments' | 'billing' | 'settings' | 'drugs' | 'laboratory' | 'ward' | 'reports';
