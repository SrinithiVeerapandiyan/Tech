import React from 'react';
import { Search, MoreHorizontal } from 'lucide-react';
import { patients } from '../data';

interface SidebarProps {
  selectedPatientId: string;
  onSelectPatient: (id: string) => void;
}

export function Sidebar({ selectedPatientId, onSelectPatient }: SidebarProps) {
  return (
    <aside className="bg-white rounded-3xl p-4 flex flex-col h-[calc(100vh-100px)] shadow-sm">
      <div className="flex items-center justify-between mb-6 px-2 pt-2">
        <h2 className="text-xl font-bold">Patients</h2>
        <button className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
          <Search className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-1 relative pr-2 custom-scrollbar">
        {patients.map(patient => {
          const isSelected = patient.id === selectedPatientId;
          return (
            <div 
              key={patient.id} 
              onClick={() => onSelectPatient(patient.id)}
              className={`flex items-center justify-between p-3 cursor-pointer transition-colors duration-200 ${
                isSelected ? 'bg-[#D8FCF7] rounded-lg' : 'hover:bg-slate-50 rounded-lg'
              }`}
            >
              <div className="flex items-center gap-3">
                <img 
                  src={patient.profilePicture} 
                  alt={patient.name} 
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className={`font-semibold text-sm ${isSelected ? 'text-black' : 'text-slate-800'}`}>
                    {patient.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {patient.gender}, {patient.age}
                  </p>
                </div>
              </div>
              <button className="p-1 hover:bg-black/5 rounded-full transition-colors">
                <MoreHorizontal className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
