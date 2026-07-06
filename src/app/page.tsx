'use client';

import React, { useEffect, useState } from 'react';
import { getDayLog, updateDayLog, getTodayDateString, DayLog } from '@/lib/storage';
import Mascot from '@/components/Mascot';
import EnergySlider from '@/components/EnergySlider';
import SleepSlider from '@/components/SleepSlider';

export default function Home() {
  const [log, setLog] = useState<DayLog | null>(null);

  useEffect(() => {
    setLog(getDayLog(getTodayDateString()));
    const handleUpdate = () => {
      setLog(getDayLog(getTodayDateString()));
    };
    window.addEventListener('fuelup-data-updated', handleUpdate);
    return () => window.removeEventListener('fuelup-data-updated', handleUpdate);
  }, []);

  if (!log) return null;

  const handleMorningEnergy = (val: number) => {
    updateDayLog(log.date, { morningEnergy: val });
  };

  const handleSleep = (val: number) => {
    updateDayLog(log.date, { sleepHours: val });
  };

  const handleTargetToggle = () => {
    const newTarget = log.hydrationTarget === 7 ? 9 : 7;
    updateDayLog(log.date, { hydrationTarget: newTarget });
  };

  const plateScore = 
    log.plateCategories.breakfast.length + 
    log.plateCategories.lunch.length + 
    log.plateCategories.dinner.length;
  
  const hydrationScore = Math.floor(log.hydrationTaps / 2);
  const totalScore = plateScore + hydrationScore + (log.morningEnergy ? 1 : 0) + (log.eveningEnergy ? 1 : 0);
  const level = Math.floor(totalScore / 3) + 1;

  const todayDateStr = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  return (
    <div className="flex flex-col gap-6 pb-20">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-black font-display text-slate-800">FuelUp ⚡</h1>
          <p className="text-slate-500 font-medium">{todayDateStr}</p>
        </div>
        <Mascot level={level} />
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold font-display text-slate-800 mb-4">Good morning! ☀️</h2>
        <EnergySlider type="morning" value={log.morningEnergy} onChange={handleMorningEnergy} />
      </div>

      <SleepSlider value={log.sleepHours} onChange={handleSleep} />

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold font-display text-slate-800 mb-2">Today's hydration target</h2>
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-1">
            {Array.from({ length: log.hydrationTarget }).map((_, i) => (
              <div key={i} className="w-3 h-4 bg-blue-100 rounded-full"></div>
            ))}
          </div>
          <span className="font-bold text-blue-600">{log.hydrationTarget} sips</span>
        </div>
        
        <label className="flex items-center space-x-3 cursor-pointer">
          <input 
            type="checkbox" 
            checked={log.hydrationTarget === 9}
            onChange={handleTargetToggle}
            className="w-5 h-5 rounded text-[#FF6B2C] focus:ring-[#FF6B2C] border-slate-300" 
          />
          <span className="font-medium text-slate-600 text-sm">It's hot outside today (+2 sips)</span>
        </label>
      </div>

      <div className="bg-[#FFF8F0] border-2 border-orange-100 rounded-3xl p-5 text-center">
        <p className="font-bold text-orange-800 text-sm">💡 Morning Tip</p>
        <p className="text-orange-700 text-sm font-medium mt-1">Drink a glass of water right when you wake up to kickstart your brain!</p>
      </div>

      {/* Daily Snapshot */}
      <div className="bg-slate-800 rounded-3xl p-5 text-white shadow-md mt-4">
        <h2 className="text-lg font-bold font-display mb-3 text-slate-100">Live Snapshot 📸</h2>
        <div className="flex items-center justify-between">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-black text-blue-400">{log.hydrationTaps}</span>
            <span className="text-xs font-medium text-slate-400">Sips</span>
          </div>
          <div className="h-8 w-px bg-slate-700"></div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-black text-emerald-400">
              {new Set([...log.plateCategories.breakfast, ...log.plateCategories.lunch, ...log.plateCategories.dinner]).size}
            </span>
            <span className="text-xs font-medium text-slate-400">Colors</span>
          </div>
          <div className="h-8 w-px bg-slate-700"></div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-black text-amber-400">{level}</span>
            <span className="text-xs font-medium text-slate-400">Level</span>
          </div>
        </div>
      </div>
    </div>
  );
}
