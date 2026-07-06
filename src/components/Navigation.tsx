'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Droplets, UtensilsCrossed, Moon, BarChart2 } from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-100 pb-safe shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.05)] z-50">
      <div className="max-w-md mx-auto flex justify-between items-center px-4 py-2">
        <Link 
          href="/" 
          className={`flex flex-col items-center p-2 transition-colors ${
            pathname === '/' ? 'text-[#FF6B2C]' : 'text-slate-400 hover:text-[#FF6B2C]'
          }`}
        >
          <Sun className="w-6 h-6 mb-1" strokeWidth={pathname === '/' ? 2.5 : 2} />
          <span className="text-[10px] font-bold font-display">Morning</span>
        </Link>
        <Link 
          href="/hydration" 
          className={`flex flex-col items-center p-2 transition-colors ${
            pathname === '/hydration' ? 'text-blue-500' : 'text-slate-400 hover:text-blue-400'
          }`}
        >
          <Droplets className="w-6 h-6 mb-1" strokeWidth={pathname === '/hydration' ? 2.5 : 2} />
          <span className="text-[10px] font-bold font-display">Water</span>
        </Link>
        <Link 
          href="/food" 
          className={`flex flex-col items-center p-2 transition-colors ${
            pathname === '/food' ? 'text-emerald-500' : 'text-slate-400 hover:text-emerald-400'
          }`}
        >
          <UtensilsCrossed className="w-6 h-6 mb-1" strokeWidth={pathname === '/food' ? 2.5 : 2} />
          <span className="text-[10px] font-bold font-display">Plate</span>
        </Link>
        <Link 
          href="/evening" 
          className={`flex flex-col items-center p-2 transition-colors ${
            pathname === '/evening' ? 'text-indigo-500' : 'text-slate-400 hover:text-indigo-400'
          }`}
        >
          <Moon className="w-6 h-6 mb-1" strokeWidth={pathname === '/evening' ? 2.5 : 2} />
          <span className="text-[10px] font-bold font-display">Evening</span>
        </Link>
        <Link 
          href="/dashboard" 
          className={`flex flex-col items-center p-2 transition-colors ${
            pathname === '/dashboard' ? 'text-rose-500' : 'text-slate-400 hover:text-rose-400'
          }`}
        >
          <BarChart2 className="w-6 h-6 mb-1" strokeWidth={pathname === '/dashboard' ? 2.5 : 2} />
          <span className="text-[10px] font-bold font-display">Week</span>
        </Link>
      </div>
    </nav>
  );
}
