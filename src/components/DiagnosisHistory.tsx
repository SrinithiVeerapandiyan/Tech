import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChevronDown, Wind, Thermometer, Heart } from 'lucide-react';
import { Patient } from '../types';

interface DiagnosisHistoryProps {
  patient: Patient | undefined;
}

export function DiagnosisHistory({ patient }: DiagnosisHistoryProps) {
  if (!patient) return null;

  // Extract the latest blood pressure for the top right cards
  const latestBP = patient.bloodPressureHistory[patient.bloodPressureHistory.length - 1];

  return (
    <div className="flex flex-col gap-6">
      {/* Diagnosis History Chart & Vitals Card */}
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <h2 className="text-xl font-bold mb-6">Diagnosis History</h2>
        
        <div className="bg-[#F4F0FE] rounded-2xl p-4 flex flex-col md:flex-row gap-6 mb-6">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-[#072635]">Blood Pressure</h3>
              <div className="flex items-center gap-2 text-sm text-[#072635] cursor-pointer">
                <span>Last 6 months</span>
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
            
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={patient.bloodPressureHistory} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis 
                    dataKey="monthFull" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#707070' }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#707070' }}
                    domain={[60, 180]}
                    ticks={[60, 80, 100, 120, 140, 160, 180]}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="systolic.value" 
                    stroke="#E66FD2" 
                    strokeWidth={2} 
                    dot={{ r: 4, fill: '#E66FD2', strokeWidth: 2, stroke: '#fff' }} 
                    activeDot={{ r: 6 }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="diastolic.value" 
                    stroke="#8C6FE6" 
                    strokeWidth={2} 
                    dot={{ r: 4, fill: '#8C6FE6', strokeWidth: 2, stroke: '#fff' }} 
                    activeDot={{ r: 6 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="w-full md:w-48 flex flex-col justify-center gap-6">
            <div>
              <div className="flex items-center gap-2 mb-1 border-b border-white border-opacity-40 pb-2">
                <div className="w-3 h-3 rounded-full bg-[#E66FD2]"></div>
                <span className="text-sm font-semibold text-[#072635]">Systolic</span>
              </div>
              <p className="text-2xl font-bold text-[#072635]">{latestBP.systolic.value}</p>
              <div className="flex items-center gap-1 text-xs text-[#072635] mt-1">
                <span className="inline-block w-2 h-2 border-b-2 border-r-2 border-black transform -rotate-135 -mt-1"></span>
                <span>{latestBP.systolic.levels}</span>
              </div>
            </div>
            
            <div className="border-t border-[#cbc8d4] pt-4">
              <div className="flex items-center gap-2 mb-1 border-b border-white border-opacity-40 pb-2">
                <div className="w-3 h-3 rounded-full bg-[#8C6FE6]"></div>
                <span className="text-sm font-semibold text-[#072635]">Diastolic</span>
              </div>
              <p className="text-2xl font-bold text-[#072635]">{latestBP.diastolic.value}</p>
              <div className="flex items-center gap-1 text-xs text-[#072635] mt-1">
                <span className="inline-block w-2 h-2 border-b-2 border-l-2 border-black transform -rotate-45 mb-1"></span>
                <span>{latestBP.diastolic.levels}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Vitals Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Respiratory */}
          <div className="bg-[#E0F3FA] rounded-2xl p-4 shadow-sm">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4">
              <Wind className="w-6 h-6 text-[#2890B9]" />
            </div>
            <p className="text-sm font-medium text-[#072635] mb-1">Respiratory Rate</p>
            <p className="text-3xl font-bold text-[#072635] mb-3">{patient.vitals[0].value} <span className="text-lg font-normal">{patient.vitals[0].unit}</span></p>
            <p className="text-sm text-[#072635]">{patient.vitals[0].levels}</p>
          </div>
          
          {/* Temperature */}
          <div className="bg-[#FFE6E9] rounded-2xl p-4 shadow-sm">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4">
              <Thermometer className="w-6 h-6 text-[#E66FD2]" />
            </div>
            <p className="text-sm font-medium text-[#072635] mb-1">Temperature</p>
            <p className="text-3xl font-bold text-[#072635] mb-3">{patient.vitals[1].value}<span className="text-lg font-normal">{patient.vitals[1].unit}</span></p>
            <p className="text-sm text-[#072635]">{patient.vitals[1].levels}</p>
          </div>
          
          {/* Heart Rate */}
          <div className="bg-[#FFE6F1] rounded-2xl p-4 shadow-sm">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-[#FF637D]" />
            </div>
            <p className="text-sm font-medium text-[#072635] mb-1">Heart Rate</p>
            <p className="text-3xl font-bold text-[#072635] mb-3">{patient.vitals[2].value} <span className="text-lg font-normal">{patient.vitals[2].unit}</span></p>
            <div className="flex items-center gap-1 text-sm text-[#072635]">
              <span className="inline-block w-2 h-2 border-b-2 border-l-2 border-black transform -rotate-45 mb-1"></span>
              <span>{patient.vitals[2].levels}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Diagnostic List Card */}
      <div className="bg-white rounded-3xl p-6 shadow-sm overflow-hidden flex flex-col">
        <h2 className="text-xl font-bold mb-6">Diagnostic List</h2>
        <div className="overflow-x-auto custom-scrollbar h-full flex flex-col">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F6F7F8] rounded-full">
                <th className="py-3 px-4 font-bold text-sm text-[#072635] rounded-l-full">Problem/Diagnosis</th>
                <th className="py-3 px-4 font-bold text-sm text-[#072635]">Description</th>
                <th className="py-3 px-4 font-bold text-sm text-[#072635] rounded-r-full">Status</th>
              </tr>
            </thead>
            <tbody>
              {patient.diagnosticList.map((item, index) => (
                <tr key={index} className="border-b border-[#F6F7F8] last:border-0 hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 text-sm text-[#072635]">{item.name}</td>
                  <td className="py-3 px-4 text-sm text-[#072635]">{item.description}</td>
                  <td className="py-3 px-4 text-sm text-[#072635]">{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
