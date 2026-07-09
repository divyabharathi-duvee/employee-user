export interface Company {
  id: string;
  companyName: string;
  address: string;
  businessCategory: string;
  gstNumber: string;
  phoneNumber: string;
  email: string;
  numberOfEmployees?: number;
  username: string;
  password: string;
  createdAt: string;
}

export interface WorkHistory {
  companyName: string;
  designation: string;
  startDate: string;
  endDate: string;
  exitReason?: string;
  responsibilities?: string;
}

export interface Employee {
  id: string;
  _id?: string;
  companyId: string;
  name: string;
  photo?: string;
  aadharNumber: string;
  aadharProof?: string;
  panNumber: string;
  panProof?: string;
  dateOfBirth: string;
  joiningDate: string;
  designation: string;
  salary: number;
  phoneNumber: string;
  languagesKnown: string[];
  status: 'active' | 'resigned' | 'terminated' | 'absconded' | 'professional_transition';
  exitDate?: string;
  exitReason?: string;
  exitProofDocument?: string;
  lastDesignation?: string;
  email?: string;
  address?: string;
  emergencyContact?: string;
  emergencyContactName?: string;
  bloodGroup?: string;
  qualification?: string;
  verificationStatus?: 'verified' | 'pending' | 'disputed' | 'unverified';
  disputed?: boolean;
  disputeReason?: string;
  disputeEvidence?: string[];
  disputeDate?: string;
  employeeAcknowledged?: boolean;
  acknowledgedDate?: string;
  workHistory?: WorkHistory[];
  skills?: string[];
  certifications?: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  username: string;
  companyId: string;
  companyName: string;
}

export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface EmployeeFormData {
  name: string;
  photo?: string;
  aadharNumber: string;
  aadharProof?: string;
  panNumber: string;
  panProof?: string;
  dateOfBirth: string;
  joiningDate: string;
  designation: string;
  salary: string;
  phoneNumber: string;
  languagesKnown: string;
}
