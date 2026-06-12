import { Patient, BloodPressureRecord, VitalSign, DiagnosticItem, LabResult } from './types';

const defaultBloodPressureHistory: BloodPressureRecord[] = [
  { month: 'Oct', monthFull: 'Oct, 2023', year: 2023, systolic: { value: 120, levels: 'Normal' }, diastolic: { value: 110, levels: 'Normal' } },
  { month: 'Nov', monthFull: 'Nov, 2023', year: 2023, systolic: { value: 118, levels: 'Normal' }, diastolic: { value: 65, levels: 'Lower than Average' } },
  { month: 'Dec', monthFull: 'Dec, 2023', year: 2023, systolic: { value: 160, levels: 'Higher than Average' }, diastolic: { value: 110, levels: 'Higher than Average' } },
  { month: 'Jan', monthFull: 'Jan, 2024', year: 2024, systolic: { value: 112, levels: 'Normal' }, diastolic: { value: 90, levels: 'Normal' } },
  { month: 'Feb', monthFull: 'Feb, 2024', year: 2024, systolic: { value: 150, levels: 'Higher than Average' }, diastolic: { value: 70, levels: 'Lower than Average' } },
  { month: 'Mar', monthFull: 'Mar, 2024', year: 2024, systolic: { value: 160, levels: 'Higher than Average' }, diastolic: { value: 78, levels: 'Lower than Average' } }
];

const defaultVitals: VitalSign[] = [
  { id: '1', type: 'respiratory', value: '20', unit: 'bpm', levels: 'Normal' },
  { id: '2', type: 'temperature', value: '98.6', unit: '°F', levels: 'Normal' },
  { id: '3', type: 'heart', value: '78', unit: 'bpm', levels: 'Lower than Average' },
];

const defaultDiagnosticList: DiagnosticItem[] = [
  { name: 'Hypertension', description: 'Chronic high blood pressure', status: 'Under Observation' },
  { name: 'Type 2 Diabetes', description: 'Insulin resistance and elevated blood sugar', status: 'Cured' },
  { name: 'Asthma', description: 'Bronchial inflammation', status: 'Inactive' },
];

const defaultLabResults: LabResult[] = [
  { name: 'Blood Tests' },
  { name: 'CT Scans' },
  { name: 'Radiology Reports' },
  { name: 'X-Rays' },
  { name: 'Urine Test' },
];

export const patients: Patient[] = [
  { id: '1', name: 'Emily Williams', gender: 'Female', age: 18, profilePicture: 'https://i.pravatar.cc/150?u=emily', dateOfBirth: 'March 14, 2006', phone: '(415) 555-1234', emergencyContact: '(415) 555-5678', insuranceProvider: 'Sunrise Health Assurance', bloodPressureHistory: defaultBloodPressureHistory, vitals: defaultVitals, diagnosticList: defaultDiagnosticList, labResults: defaultLabResults },
  { id: '2', name: 'Ryan Johnson', gender: 'Male', age: 45, profilePicture: 'https://i.pravatar.cc/150?u=ryan', dateOfBirth: 'June 5, 1979', phone: '(415) 555-9876', emergencyContact: '(415) 555-8765', insuranceProvider: 'Blue Cross', bloodPressureHistory: defaultBloodPressureHistory, vitals: defaultVitals, diagnosticList: defaultDiagnosticList, labResults: defaultLabResults },
  { id: '3', name: 'Brandon Mitchell', gender: 'Male', age: 36, profilePicture: 'https://i.pravatar.cc/150?u=brandon', dateOfBirth: 'October 12, 1988', phone: '(415) 555-4321', emergencyContact: '(415) 555-1234', insuranceProvider: 'Medicare', bloodPressureHistory: defaultBloodPressureHistory, vitals: defaultVitals, diagnosticList: defaultDiagnosticList, labResults: defaultLabResults },
  { id: '4', name: 'Jessica Taylor', gender: 'Female', age: 28, profilePicture: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80', dateOfBirth: 'August 23, 1996', phone: '(415) 555-1234', emergencyContact: '(415) 555-5678', insuranceProvider: 'Sunrise Health Assurance', bloodPressureHistory: defaultBloodPressureHistory, vitals: defaultVitals, diagnosticList: defaultDiagnosticList, labResults: defaultLabResults },
  { id: '5', name: 'Samantha Johnson', gender: 'Female', age: 56, profilePicture: 'https://i.pravatar.cc/150?u=samantha', dateOfBirth: 'January 2, 1968', phone: '(415) 555-1111', emergencyContact: '(415) 555-2222', insuranceProvider: 'Horizon Health', bloodPressureHistory: defaultBloodPressureHistory, vitals: defaultVitals, diagnosticList: defaultDiagnosticList, labResults: defaultLabResults },
  { id: '6', name: 'Ashley Martinez', gender: 'Female', age: 54, profilePicture: 'https://i.pravatar.cc/150?u=ashley', dateOfBirth: 'April 15, 1970', phone: '(415) 555-3333', emergencyContact: '(415) 555-4444', insuranceProvider: 'Sunrise Health Assurance', bloodPressureHistory: defaultBloodPressureHistory, vitals: defaultVitals, diagnosticList: defaultDiagnosticList, labResults: defaultLabResults },
  { id: '7', name: 'Olivia Brown', gender: 'Female', age: 32, profilePicture: 'https://i.pravatar.cc/150?u=olivia', dateOfBirth: 'December 20, 1992', phone: '(415) 555-5555', emergencyContact: '(415) 555-6666', insuranceProvider: 'Blue Cross', bloodPressureHistory: defaultBloodPressureHistory, vitals: defaultVitals, diagnosticList: defaultDiagnosticList, labResults: defaultLabResults },
  { id: '8', name: 'Tyler Davis', gender: 'Male', age: 19, profilePicture: 'https://i.pravatar.cc/150?u=tyler', dateOfBirth: 'May 10, 2005', phone: '(415) 555-7777', emergencyContact: '(415) 555-8888', insuranceProvider: 'Medicare', bloodPressureHistory: defaultBloodPressureHistory, vitals: defaultVitals, diagnosticList: defaultDiagnosticList, labResults: defaultLabResults },
  { id: '9', name: 'Kevin Anderson', gender: 'Male', age: 30, profilePicture: 'https://i.pravatar.cc/150?u=kevin', dateOfBirth: 'September 1, 1994', phone: '(415) 555-9999', emergencyContact: '(415) 555-0000', insuranceProvider: 'Horizon Health', bloodPressureHistory: defaultBloodPressureHistory, vitals: defaultVitals, diagnosticList: defaultDiagnosticList, labResults: defaultLabResults },
  { id: '10', name: 'Dylan Thompson', gender: 'Male', age: 24, profilePicture: 'https://i.pravatar.cc/150?u=dylan', dateOfBirth: 'July 14, 2000', phone: '(415) 555-1212', emergencyContact: '(415) 555-3434', insuranceProvider: 'Blue Cross', bloodPressureHistory: defaultBloodPressureHistory, vitals: defaultVitals, diagnosticList: defaultDiagnosticList, labResults: defaultLabResults },
];
