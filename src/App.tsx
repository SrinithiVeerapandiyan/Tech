import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DiagnosisHistory } from './components/DiagnosisHistory';
import { PatientProfile } from './components/PatientProfile';
import { patients } from './data';

export default function App() {
  const [selectedPatientId, setSelectedPatientId] = useState<string>('4'); // Jessica Taylor default
  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      
      <main className="flex-1 max-w-[1920px] mx-auto w-full p-4 grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] xl:grid-cols-[300px_1fr_350px] gap-6">
        {/* Left Column: Patient List */}
        <div className="hidden lg:block h-full">
          <Sidebar 
            selectedPatientId={selectedPatientId} 
            onSelectPatient={setSelectedPatientId} 
          />
        </div>

        {/* Middle Column: Diagnosis History */}
        <div className="h-full">
          <DiagnosisHistory patient={selectedPatient} />
        </div>

        {/* Right Column: Patient Profile */}
        <div className="h-full">
          <PatientProfile patient={selectedPatient} />
        </div>
      </main>
    </div>
  );
}
