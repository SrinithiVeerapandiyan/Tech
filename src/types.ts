export type Gender = 'Male' | 'Female' | 'Other';

export interface Patient {
  id: string;
  name: string;
  gender: Gender;
  age: number;
  profilePicture: string;
  dateOfBirth: string;
  phone: string;
  emergencyContact: string;
  insuranceProvider: string;
  bloodPressureHistory: BloodPressureRecord[];
  vitals: VitalSign[];
  diagnosticList: DiagnosticItem[];
  labResults: LabResult[];
}

export interface BloodPressureRecord {
  month: string;
  monthFull: string;
  year: number;
  systolic: {
    value: number;
    levels: string;
  };
  diastolic: {
    value: number;
    levels: string;
  };
}

export interface VitalSign {
  id: string;
  type: 'respiratory' | 'temperature' | 'heart';
  value: string;
  unit: string;
  levels: string;
}

export interface DiagnosticItem {
  name: string;
  description: string;
  status: string;
}

export interface LabResult {
  name: string;
}
