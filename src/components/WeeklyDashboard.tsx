'use client';

import React, { useEffect, useState } from 'react';
import { getWeeklyLogs, getTodayDateString, DayLog } from '@/lib/storage';

export default function WeeklyDashboard() {
  const [logs, setLogs] = useState<DayLog[]>([]);

  useEffect(() => {
    const fetchLogs = () => {
      setLogs(getWeeklyLogs(getTodayDateString()));
    };

    fetchLogs();
    
    window.addEventListener('fuelup-data-updated', fetchLogs);
    return () => window.removeEventListener('fuelup-data-updated', fetchLogs);
  }, []);

  if (logs.length === 0) return null;

  // Calculate Streak
  let streak = 0;
  for (let i = logs.length - 1; i >= 0; i--) {
    const log = logs[i];
    const allColors = [...log.plateCategories.breakfast, ...log.plateCategories.lunch, ...log.plateCategories.dinner];
    const hasActivity = log.hydrationTaps > 0 || allColors.length > 0 || log.morningEnergy !== null;
    if (hasActivity) {
      streak++;
    } else if (i !== logs.length - 1) {
      break;
    }
  }

  // Color diversity metrics
  let totalColorsThisWeek = 0;
  let greensDays = 0;
  let proteinDays = 0;
  let carbsDays = 0;
  let fruitsDays = 0;

  logs.forEach(log => {
    const all = new Set([...log.plateCategories.breakfast, ...log.plateCategories.lunch, ...log.plateCategories.dinner]);
    totalColorsThisWeek += all.size;
    if (all.has('greens')) greensDays++;
    if (all.has('proteins')) proteinDays++;
    if (all.has('carbs')) carbsDays++;
    if (all.has('fruits')) fruitsDays++;
  });

  return (
    <div className="flex flex-col gap-6 w-full pb-20">
      
      <div>
        <h1 className="text-3xl font-black font-display text-slate-800">Your Week 📅</h1>
        <p className="text-slate-500 font-medium mt-1">Patterns from the last 7 days</p>
      </div>

      {/* Hydration mini thermoses */}
      <div>
        <h2 className="font-bold text-lg text-slate-800 mb-3 flex items-center">
          <span className="text-blue-500 mr-2 text-xl">💧</span> Hydration
        </h2>
        <div className="bg-blue-50/50 border border-blue-100 rounded-3xl p-4 flex justify-between">
          {logs.map((log, idx) => {
            const height = Math.min((log.hydrationTaps / log.hydrationTarget) * 100, 100);
            const dateObj = new Date(log.date);
            const dayStr = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
            const isToday = idx === logs.length - 1;
            
            return (
              <div key={idx} className="flex flex-col items-center gap-2">
                <div className={`w-8 h-12 bg-blue-100 rounded-lg relative overflow-hidden ${isToday ? 'ring-2 ring-[#FF6B2C] ring-offset-2' : ''}`}>
                  <div 
                    className="absolute bottom-0 left-0 w-full bg-blue-400 transition-all duration-1000 rounded-b-lg"
                    style={{ height: `${height}%` }}
                  />
                </div>
                <span className={`text-[10px] font-bold ${isToday ? 'text-[#FF6B2C]' : 'text-slate-400'}`}>{dayStr}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Color Diversity */}
      <div>
        <h2 className="font-bold text-lg text-slate-800 mb-3 flex items-center">
          <span className="text-emerald-500 mr-2 text-xl">🌈</span> Color Diversity
        </h2>
        <div className="bg-[#FFF8F0] border-2 border-orange-100 rounded-3xl p-5">
          <div className="flex items-end mb-3">
            <span className="text-4xl font-black font-display text-[#FF6B2C] leading-none">{totalColorsThisWeek}</span>
            <div className="ml-3 mb-0.5">
              <span className="text-sm font-bold text-slate-800 block">color categories collected</span>
              <span className="text-[10px] font-bold text-slate-400 block">out of 28 possible this week</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-1.5 mb-5">
           {Array.from({ length: 28 }).map((_, i) => (
             <div key={i} className={`w-2.5 h-2.5 rounded-full ${i < totalColorsThisWeek ? 'bg-[#FF6B2C]' : 'bg-orange-200/40'}`}></div>
           ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="bg-emerald-50 rounded-xl p-2 flex items-center">
              <span className="text-lg mr-2">🥦</span>
              <div>
                <p className="text-xs font-bold text-emerald-800">Greens</p>
                <p className="text-[10px] text-emerald-600">{greensDays} of 7 days</p>
              </div>
            </div>
            <div className="bg-indigo-50 rounded-xl p-2 flex items-center">
              <span className="text-lg mr-2">🥚</span>
              <div>
                <p className="text-xs font-bold text-indigo-800">Protein</p>
                <p className="text-[10px] text-indigo-600">{proteinDays} of 7 days</p>
              </div>
            </div>
            <div className="bg-amber-50 rounded-xl p-2 flex items-center">
              <span className="text-lg mr-2">🍞</span>
              <div>
                <p className="text-xs font-bold text-amber-800">Carbs</p>
                <p className="text-[10px] text-amber-600">{carbsDays} of 7 days</p>
              </div>
            </div>
            <div className="bg-rose-50 rounded-xl p-2 flex items-center">
              <span className="text-lg mr-2">🍓</span>
              <div>
                <p className="text-xs font-bold text-rose-800">Fruits</p>
                <p className="text-[10px] text-rose-600">{fruitsDays} of 7 days</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Energy Pattern */}
      <div>
        <h2 className="font-bold text-lg text-slate-800 mb-3 flex items-center">
          <span className="text-amber-500 mr-2 text-xl">⚡</span> Energy Pattern
        </h2>
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 text-center">
          <p className="text-sm font-bold text-indigo-800">Log a few more days and I'll spot patterns for you! ✨</p>
        </div>
      </div>

      {/* Holistic Health: Sleep & Screen Time */}
      <div>
        <h2 className="font-bold text-lg text-slate-800 mb-3 flex items-center">
          <span className="text-purple-500 mr-2 text-xl">🌙</span> Rest & Recharge
        </h2>
        
        <div className="bg-white border-2 border-purple-100 rounded-3xl p-5 shadow-sm">
          <div className="grid grid-cols-2 gap-4 mb-4">
            
            {/* Avg Sleep */}
            <div className="bg-slate-900 rounded-2xl p-3 text-white relative overflow-hidden">
              <div className="absolute top-1 right-2 text-xs opacity-50">✨</div>
              <p className="text-[10px] font-bold text-indigo-300 uppercase">Avg Sleep</p>
              <div className="flex items-end mt-1">
                <span className="text-2xl font-black">{logs.reduce((acc, l) => acc + (l.sleepHours || 0), 0) / (logs.filter(l => l.sleepHours !== null).length || 1) | 0}</span>
                <span className="text-xs font-bold text-indigo-400 ml-1 mb-1">hrs</span>
              </div>
            </div>

            {/* Avg Screen Time */}
            <div className="bg-indigo-50 rounded-2xl p-3 text-indigo-900">
              <p className="text-[10px] font-bold text-indigo-500 uppercase">Avg Screen Time</p>
              <div className="flex items-end mt-1">
                <span className="text-2xl font-black text-indigo-600">{logs.reduce((acc, l) => acc + (l.screenTime || 0), 0) / (logs.filter(l => l.screenTime !== null).length || 1) | 0}</span>
                <span className="text-xs font-bold text-indigo-400 ml-1 mb-1">hrs</span>
              </div>
            </div>

          </div>

          <div className="bg-purple-50 rounded-xl p-3 flex items-start">
            <span className="text-xl mr-2">💡</span>
            <p className="text-xs font-bold text-purple-800 leading-tight">
              Tip: Balancing screen time and sleep is a super-cheat-code for a powerful brain!
            </p>
          </div>
        </div>
      </div>

      {/* Streak Banner */}
      <div className="bg-[#FF6B2C] rounded-3xl p-5 text-white text-center shadow-lg mt-2 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 text-8xl -mt-4 -mr-4 transform rotate-12">🌱</div>
        <span className="text-3xl block mb-1">🌱</span>
        <p className="font-black font-display text-xl">{streak} days logged this week</p>
        <p className="text-orange-100 text-xs font-bold mt-1">Every day is a new chance to fuel up!</p>
      </div>

    </div>
  );
}
