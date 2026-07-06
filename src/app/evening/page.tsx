'use client';

import React, { useEffect, useState } from 'react';
import { getDayLog, updateDayLog, getTodayDateString, DayLog } from '@/lib/storage';
import EnergySlider from '@/components/EnergySlider';
import ScreenTimeSlider from '@/components/ScreenTimeSlider';

export default function EveningPage() {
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

  const handleEveningEnergy = (val: number) => {
    updateDayLog(log.date, { eveningEnergy: val });
  };

  const handleScreenTime = (val: number) => {
    updateDayLog(log.date, { screenTime: val });
  };

  const plateScore = 
    log.plateCategories.breakfast.length + 
    log.plateCategories.lunch.length + 
    log.plateCategories.dinner.length;
  
  const hydrationScore = Math.floor(log.hydrationTaps / 2);
  const totalScore = plateScore + hydrationScore + (log.morningEnergy ? 1 : 0) + (log.eveningEnergy ? 1 : 0);
  const level = Math.floor(totalScore / 3) + 1;

  const uniqueColors = new Set([
    ...log.plateCategories.breakfast,
    ...log.plateCategories.lunch,
    ...log.plateCategories.dinner
  ]).size;

  return (
    <div className="flex flex-col gap-6 pb-20">
      <div className="bg-slate-800 rounded-3xl p-6 shadow-md text-white">
        <h1 className="text-2xl font-black font-display mb-2">Evening check-in 🌙</h1>
        <p className="text-slate-300 font-medium mb-6">How did today treat you?</p>
        
        <EnergySlider type="evening" value={log.eveningEnergy} onChange={handleEveningEnergy} />
      </div>

      <ScreenTimeSlider value={log.screenTime} onChange={handleScreenTime} />

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold font-display text-slate-800 mb-4">Today's highlights</h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-600">Total Sips</span>
            <span className="font-black text-blue-500 text-lg">{log.hydrationTaps} 💧</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-600">Color Diversity</span>
            <span className="font-black text-emerald-500 text-lg">{uniqueColors} 🌈</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-600">Creature Energy</span>
            <span className="font-black text-amber-500 text-lg">Level {level} ⭐</span>
          </div>
        </div>
      </div>
    </div>
  );
}
