import React from 'react';
import { Home, Users, Calendar, MessageSquare, CreditCard, Settings, MoreVertical } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-white rounded-full mx-4 mt-4 px-6 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 bg-white rounded-sm transform rotate-45"></div>
        </div>
        <span className="font-bold text-xl tracking-tight">Tech.Care</span>
      </div>

      <nav className="hidden lg:flex items-center gap-2">
        <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-slate-100 rounded-full text-sm font-medium transition-colors text-slate-600">
          <Home className="w-4 h-4" />
          Overview
        </a>
        <a href="#" className="flex items-center gap-2 px-4 py-2 bg-[#01F0D0] text-black rounded-full text-sm font-semibold transition-colors">
          <Users className="w-4 h-4" />
          Patients
        </a>
        <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-slate-100 rounded-full text-sm font-medium transition-colors text-slate-600">
          <Calendar className="w-4 h-4" />
          Schedule
        </a>
        <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-slate-100 rounded-full text-sm font-medium transition-colors text-slate-600">
          <MessageSquare className="w-4 h-4" />
          Message
        </a>
        <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-slate-100 rounded-full text-sm font-medium transition-colors text-slate-600">
          <CreditCard className="w-4 h-4" />
          Transactions
        </a>
      </nav>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 border-r pr-4 border-slate-200">
          <img 
            src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&h=128&q=80" 
            alt="Dr. Jose Simmons" 
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="hidden md:block">
            <p className="text-sm font-bold">Dr. Jose Simmons</p>
            <p className="text-xs text-slate-500">General Practitioner</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <button className="p-1 hover:bg-slate-100 rounded-full transition-colors"><Settings className="w-5 h-5" /></button>
          <button className="p-1 hover:bg-slate-100 rounded-full transition-colors"><MoreVertical className="w-5 h-5" /></button>
        </div>
      </div>
    </header>
  );
}
