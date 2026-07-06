'use client';

import React, { useEffect, useState } from 'react';
import { getDayLog, updateDayLog, getTodayDateString, DayLog } from '@/lib/storage';
import RainbowPlate from '@/components/RainbowPlate';

export default function FoodPage() {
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

  const handlePlateToggle = (meal: 'breakfast' | 'lunch' | 'dinner', category: string) => {
    const currentCats = log.plateCategories[meal];
    const isIncluded = currentCats.includes(category);
    const newCats = isIncluded ? currentCats.filter(c => c !== category) : [...currentCats, category];
    
    updateDayLog(log.date, {
      plateCategories: {
        ...log.plateCategories,
        [meal]: newCats
      }
    });
  };

  const totalColorsCollected = 
    log.plateCategories.breakfast.length + 
    log.plateCategories.lunch.length + 
    log.plateCategories.dinner.length;

  return (
    <div className="flex flex-col gap-4 pb-20">
      <div>
        <h1 className="text-3xl font-black font-display text-slate-800">Color Collection</h1>
        <p className="text-slate-500 font-medium mt-1">Eat the rainbow!</p>
      </div>

      <div className="bg-orange-50 border-2 border-orange-100 rounded-3xl p-5 mb-2">
        <div className="flex items-end mb-2">
          <span className="text-4xl font-black font-display text-[#FF6B2C] leading-none">{totalColorsCollected}</span>
          <span className="text-sm font-bold text-orange-800 ml-2 mb-1">colors collected today</span>
        </div>
        <div className="flex flex-wrap gap-1">
           {Array.from({ length: 12 }).map((_, i) => (
             <div key={i} className={`w-3 h-3 rounded-full ${i < totalColorsCollected ? 'bg-[#FF6B2C]' : 'bg-orange-200/50'}`}></div>
           ))}
        </div>
      </div>
      
      <div className="mt-2">
        <RainbowPlate meal="breakfast" categories={log.plateCategories.breakfast} onToggle={handlePlateToggle} />
        <RainbowPlate meal="lunch" categories={log.plateCategories.lunch} onToggle={handlePlateToggle} />
        <RainbowPlate meal="dinner" categories={log.plateCategories.dinner} onToggle={handlePlateToggle} />
      </div>
    </div>
  );
}
