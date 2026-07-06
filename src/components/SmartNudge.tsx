'use client';

import React, { useEffect, useState } from 'react';
import { getDayLog, getTodayDateString } from '@/lib/storage';
import { Bell } from 'lucide-react';

export default function SmartNudge() {
  const [nudge, setNudge] = useState<{ title: string, message: string } | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only run on client
    const checkNudges = () => {
      const log = getDayLog(getTodayDateString());
      const hour = new Date().getHours();

      // Check if we should nudge
      let newNudge = null;
      
      if (hour >= 12 && hour < 15 && log.plateCategories.lunch.length === 0) {
        newNudge = { title: "Lunch time!", message: "Don't forget to log your colorful lunch." };
      } else if (hour >= 15 && hour < 18 && log.hydrationTaps < 4) {
        newNudge = { title: "Hydration check!", message: "Have you drank any water this afternoon?" };
      } else if (hour >= 18 && log.eveningEnergy === null) {
        newNudge = { title: "Evening check-in", message: "Time to wrap up the day and get your star!" };
      }

      // Check if we already showed this nudge today to avoid spamming
      if (newNudge) {
        const lastNudgeKey = `fuelup-last-nudge-${getTodayDateString()}`;
        const lastNudge = localStorage.getItem(lastNudgeKey);
        if (lastNudge !== newNudge.title) {
          setNudge(newNudge);
          setIsVisible(true);
          localStorage.setItem(lastNudgeKey, newNudge.title);
          
          // Auto hide after 5 seconds
          setTimeout(() => {
            setIsVisible(false);
          }, 5000);
        }
      }
    };

    // Delay the check slightly so it doesn't pop up instantly on first load
    const timer = setTimeout(checkNudges, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible || !nudge) return null;

  return (
    <div className="fixed top-4 left-4 right-4 z-50 animate-fade-in drop-shadow-xl max-w-md mx-auto">
      <div className="bg-white rounded-2xl p-4 flex items-center border-l-4 border-[#FF6B2C]">
        <div className="bg-orange-100 p-2 rounded-full mr-3 text-[#FF6B2C]">
          <Bell size={20} />
        </div>
        <div className="flex-1">
          <h4 className="font-bold font-display text-slate-800 text-sm">{nudge.title}</h4>
          <p className="text-slate-500 text-xs font-medium">{nudge.message}</p>
        </div>
        <button onClick={() => setIsVisible(false)} className="text-slate-400 hover:text-slate-600 p-2">
          ✕
        </button>
      </div>
    </div>
  );
}
