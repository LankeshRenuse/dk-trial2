export type AppointmentStatus =
  | 'Scheduled'
  | 'Checked in'
  | 'With doctor'
  | 'Done'
  | 'No-show';

export type DoctorStatus = 'available' | 'with patient' | 'on break';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  room: string;
  status: DoctorStatus;
  delayMinutes: number;
}

export interface Appointment {
  id: string;
  time: string;
  patientName: string;
  phone: string;
  doctorId: string;
  visitType: string;
  status: AppointmentStatus;
  waitMinutes: number;
}

export const CLINIC_NAME = 'Arogya Care Clinic';

export const DOCTORS: Doctor[] = [
  {
    id: 'doc-sharma',
    name: 'Dr. Kavita Sharma',
    specialty: 'General Medicine',
    room: 'Room 101',
    status: 'with patient',
    delayMinutes: 15,
  },
  {
    id: 'doc-iyer',
    name: 'Dr. Arvind Iyer',
    specialty: 'Pediatrics',
    room: 'Room 102',
    status: 'available',
    delayMinutes: 0,
  },
  {
    id: 'doc-deshmukh',
    name: 'Dr. Sneha Deshmukh',
    specialty: 'Dermatology',
    room: 'Room 104',
    status: 'with patient',
    delayMinutes: 0,
  },
  {
    id: 'doc-nair',
    name: 'Dr. Rajesh Nair',
    specialty: 'Orthopedics',
    room: 'Room 105',
    status: 'on break',
    delayMinutes: 20,
  },
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-01',
    time: '09:00 AM',
    patientName: 'Aarav Kulkarni',
    phone: '+91 98201 44120',
    doctorId: 'doc-sharma',
    visitType: 'Follow-up',
    status: 'Done',
    waitMinutes: 8,
  },
  {
    id: 'apt-02',
    time: '09:15 AM',
    patientName: 'Meera Krishnan',
    phone: '+91 98450 31892',
    doctorId: 'doc-iyer',
    visitType: 'Vaccination',
    status: 'Done',
    waitMinutes: 5,
  },
  {
    id: 'apt-03',
    time: '09:30 AM',
    patientName: 'Rohan Malhotra',
    phone: '+91 99102 67411',
    doctorId: 'doc-deshmukh',
    visitType: 'Consultation',
    status: 'Done',
    waitMinutes: 12,
  },
  {
    id: 'apt-04',
    time: '09:45 AM',
    patientName: 'Priya Chatterjee',
    phone: '+91 98300 55219',
    doctorId: 'doc-nair',
    visitType: 'X-ray review',
    status: 'No-show',
    waitMinutes: 0,
  },
  {
    id: 'apt-05',
    time: '10:00 AM',
    patientName: 'Siddharth Verma',
    phone: '+91 98111 72034',
    doctorId: 'doc-sharma',
    visitType: 'Fever & cold',
    status: 'Done',
    waitMinutes: 14,
  },
  {
    id: 'apt-06',
    time: '10:15 AM',
    patientName: 'Ananya Joshi',
    phone: '+91 97654 11908',
    doctorId: 'doc-iyer',
    visitType: 'Growth check',
    status: 'Done',
    waitMinutes: 6,
  },
  {
    id: 'apt-07',
    time: '10:30 AM',
    patientName: 'Vikramaditya Rao',
    phone: '+91 98490 88321',
    doctorId: 'doc-nair',
    visitType: 'Knee pain',
    status: 'Checked in',
    waitMinutes: 28,
  },
  {
    id: 'apt-08',
    time: '10:45 AM',
    patientName: 'Neha Bansal',
    phone: '+91 98712 34098',
    doctorId: 'doc-sharma',
    visitType: 'Lab review',
    status: 'With doctor',
    waitMinutes: 19,
  },
  {
    id: 'apt-09',
    time: '11:00 AM',
    patientName: 'Karthik Subramanian',
    phone: '+91 98401 66745',
    doctorId: 'doc-deshmukh',
    visitType: 'Skin allergy',
    status: 'With doctor',
    waitMinutes: 11,
  },
  {
    id: 'apt-10',
    time: '11:15 AM',
    patientName: 'Divya Menon',
    phone: '+91 98950 22317',
    doctorId: 'doc-sharma',
    visitType: 'Annual checkup',
    status: 'Checked in',
    waitMinutes: 24,
  },
  {
    id: 'apt-11',
    time: '11:30 AM',
    patientName: 'Arjun Sengupta',
    phone: '+91 98311 90456',
    doctorId: 'doc-iyer',
    visitType: 'Follow-up',
    status: 'Checked in',
    waitMinutes: 15,
  },
  {
    id: 'apt-12',
    time: '11:45 AM',
    patientName: 'Pooja Patel',
    phone: '+91 98250 77812',
    doctorId: 'doc-nair',
    visitType: 'Post-op review',
    status: 'Checked in',
    waitMinutes: 22,
  },
  {
    id: 'apt-13',
    time: '12:00 PM',
    patientName: 'Nikhil Agarwal',
    phone: '+91 98109 53210',
    doctorId: 'doc-sharma',
    visitType: 'BP monitoring',
    status: 'Checked in',
    waitMinutes: 10,
  },
  {
    id: 'apt-14',
    time: '12:15 PM',
    patientName: 'Shruti Deshpande',
    phone: '+91 98220 14876',
    doctorId: 'doc-deshmukh',
    visitType: 'Follow-up',
    status: 'Scheduled',
    waitMinutes: 0,
  },
  {
    id: 'apt-15',
    time: '12:30 PM',
    patientName: 'Manish Tiwari',
    phone: '+91 99350 40912',
    doctorId: 'doc-nair',
    visitType: 'Back strain',
    status: 'No-show',
    waitMinutes: 0,
  },
  {
    id: 'apt-16',
    time: '02:00 PM',
    patientName: 'Lakshmi Narayanan',
    phone: '+91 98410 61239',
    doctorId: 'doc-iyer',
    visitType: 'Consultation',
    status: 'Scheduled',
    waitMinutes: 0,
  },
  {
    id: 'apt-17',
    time: '02:15 PM',
    patientName: 'Harshvardhan Singh',
    phone: '+91 98290 83415',
    doctorId: 'doc-sharma',
    visitType: 'Diabetes review',
    status: 'Scheduled',
    waitMinutes: 0,
  },
  {
    id: 'apt-18',
    time: '02:30 PM',
    patientName: 'Ritu Kapoor',
    phone: '+91 98180 27543',
    doctorId: 'doc-deshmukh',
    visitType: 'Consultation',
    status: 'Scheduled',
    waitMinutes: 0,
  },
  {
    id: 'apt-19',
    time: '02:45 PM',
    patientName: 'Suresh Hegde',
    phone: '+91 98451 99014',
    doctorId: 'doc-nair',
    visitType: 'Follow-up',
    status: 'Scheduled',
    waitMinutes: 0,
  },
  {
    id: 'apt-20',
    time: '03:00 PM',
    patientName: 'Kavya Nambiar',
    phone: '+91 98470 51289',
    doctorId: 'doc-iyer',
    visitType: 'Vaccination',
    status: 'Scheduled',
    waitMinutes: 0,
  },
];
