'use client';

import React from 'react';
import WeeklyDashboard from '@/components/WeeklyDashboard';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-center mb-4">
        <h1 className="text-2xl font-black text-slate-800">Your Progress</h1>
        <p className="text-slate-500 font-medium">See how you're fueling up!</p>
      </div>

      <WeeklyDashboard />
    </div>
  );
}
