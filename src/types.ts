export type Role = 'admin' | 'boshliq' | 'director' | 'teacher' | 'iqtisodchi' | 'parent' | 'guest';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: Role;
  kindergartenId?: string;
  telegramId?: string;
  status: 'active' | 'blocked';
  createdAt: string;
}

export interface Kindergarten {
  id: string;
  name: string;
  region: string;
  district: string;
  address: string;
  latitude: number;
  longitude: number;
  directorId: string;
  createdAt: string;
}

export interface Group {
  id: string;
  name: string;
  kindergartenId: string;
  teacherId: string;
  ageRange: string;
  capacity: number;
}

export interface Child {
  id: string;
  fullName: string;
  birthDate: string;
  gender: 'male' | 'female';
  groupId: string;
  kindergartenId: string;
  parentId: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Club {
  id: string;
  name: string;
  teacherId: string;
  kindergartenId: string;
  price: number;
  capacity: number;
  schedule: string;
  createdAt: string;
}

export interface Attendance {
  id: string;
  childId: string;
  date: string;
  status: 'present' | 'absent';
  markedBy: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  childId: string;
  serviceType: 'kindergarten' | 'club';
  amount: number;
  dueDate: string;
  status: 'pending' | 'paid' | 'cancelled';
  createdAt: string;
}

export interface Transaction {
  id: string;
  paymentId: string;
  provider: 'payme' | 'click' | 'paynet';
  transactionId: string;
  amount: number;
  status: string;
  createdAt: string;
}
