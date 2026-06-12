import React from 'react';
import { Calendar, Phone, PhoneCall, ShieldCheck, Download } from 'lucide-react';
import { Patient } from '../types';

interface PatientProfileProps {
  patient: Patient | undefined;
}

export function PatientProfile({ patient }: PatientProfileProps) {
  if (!patient) return null;

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="bg-white rounded-3xl p-6 shadow-sm flex flex-col items-center">
        <img 
          src={patient.profilePicture} 
          alt={patient.name} 
          className="w-40 h-40 rounded-full object-cover mb-4"
        />
        <h2 className="text-2xl font-bold text-[#072635] mb-6">{patient.name}</h2>
        
        <div className="w-full space-y-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#F6F7F8] rounded-full">
              <Calendar className="w-5 h-5 text-[#072635]" />
            </div>
            <div>
              <p className="text-xs text-[#072635] font-medium">Date Of Birth</p>
              <p className="text-sm font-bold text-[#072635]">{patient.dateOfBirth}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#F6F7F8] rounded-full">
              {/* Replace with a generic gender icon if needed, but a user icon or simple generic is fine. Using circle as fallback for gender */}
              <div className="w-5 h-5 border-2 border-[#072635] rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-[#072635] rounded-full"></div>
              </div>
            </div>
            <div>
              <p className="text-xs text-[#072635] font-medium">Gender</p>
              <p className="text-sm font-bold text-[#072635]">{patient.gender}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#F6F7F8] rounded-full">
              <Phone className="w-5 h-5 text-[#072635]" />
            </div>
            <div>
              <p className="text-xs text-[#072635] font-medium">Contact Info.</p>
              <p className="text-sm font-bold text-[#072635]">{patient.phone}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#F6F7F8] rounded-full">
              <PhoneCall className="w-5 h-5 text-[#072635]" />
            </div>
            <div>
              <p className="text-xs text-[#072635] font-medium">Emergency Contacts</p>
              <p className="text-sm font-bold text-[#072635]">{patient.emergencyContact}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#F6F7F8] rounded-full">
              <ShieldCheck className="w-5 h-5 text-[#072635]" />
            </div>
            <div>
              <p className="text-xs text-[#072635] font-medium">Insurance Provider</p>
              <p className="text-sm font-bold text-[#072635]">{patient.insuranceProvider}</p>
            </div>
          </div>
        </div>
        
        <button className="w-full bg-[#01F0D0] hover:bg-[#01E0C0] text-black font-bold py-3 rounded-full transition-colors">
          Show All Information
        </button>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm flex-1 overflow-hidden flex flex-col">
        <h2 className="text-xl font-bold mb-4">Lab Results</h2>
        <div className="overflow-y-auto custom-scrollbar flex-1 pr-2 space-y-2">
          {patient.labResults.map((result, index) => (
            <div key={index} className="flex items-center justify-between p-3 hover:bg-[#F6F7F8] rounded-lg transition-colors cursor-pointer group">
              <span className="text-sm font-semibold text-[#072635]">{result.name}</span>
              <button className="text-slate-400 group-hover:text-[#072635] transition-colors">
                <Download className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
