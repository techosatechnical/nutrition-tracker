'use client';

import React, { useEffect, useState } from 'react';
import { getDayLog, updateDayLog, getTodayDateString, DayLog } from '@/lib/storage';
import HydrationThermos from '@/components/HydrationThermos';

export default function HydrationPage() {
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

  const handleHydration = (amount: number) => {
    updateDayLog(log.date, { hydrationTaps: log.hydrationTaps + amount });
  };

  return (
    <div className="flex flex-col gap-6 pb-20">
      <div>
        <h1 className="text-3xl font-black font-display text-slate-800">Hydration</h1>
        <p className="text-slate-500 font-medium mt-1">Keep your body fueled!</p>
      </div>
      
      <HydrationThermos 
        currentTaps={log.hydrationTaps} 
        targetTaps={log.hydrationTarget} 
        onAdd={handleHydration} 
      />
    </div>
  );
}
