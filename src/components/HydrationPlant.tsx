'use client';

import React from 'react';
import { Droplets, Sprout, Flower2 } from 'lucide-react';

type Props = {
  currentTaps: number;
  targetTaps: number;
  onAdd: (amount: number) => void;
};

export default function HydrationPlant({ currentTaps, targetTaps, onAdd }: Props) {
  const percentage = Math.min(currentTaps / targetTaps, 1);
  const isGoalMet = currentTaps >= targetTaps;

  // Determine plant stage based on percentage
  const getPlantVisual = () => {
    if (percentage === 0) return <div className="text-6xl text-amber-700">🌱</div>; // Just a seed in dirt
    if (percentage < 0.3) return <div className="text-6xl text-emerald-400">🌿</div>; // Small sprout
    if (percentage < 0.6) return <div className="text-7xl text-emerald-500">🪴</div>; // Potted plant
    if (percentage < 1) return <div className="text-8xl text-emerald-600">🌳</div>; // Tree
    return <div className="text-8xl animate-bounce">🌻</div>; // Blooming flower
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col items-center w-full">
      <div className="flex justify-between w-full items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800">Water Your Plant</h2>
        <span className="text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-full text-sm">
          {currentTaps} / {targetTaps} drops
        </span>
      </div>

      <div className="relative h-40 mb-8 flex flex-col items-center justify-end w-full">
        <div className="transition-all duration-500 ease-in-out transform hover:scale-105 cursor-pointer">
          {getPlantVisual()}
        </div>
        {/* Dirt base */}
        <div className="w-24 h-4 bg-amber-900 rounded-full mt-2 opacity-50 blur-[2px]"></div>
        
        {/* Progress bar disguised as "soil moisture" */}
        <div className="w-full h-3 bg-slate-100 rounded-full mt-6 overflow-hidden">
          <div 
            className="h-full bg-blue-400 transition-all duration-1000 ease-out"
            style={{ width: `${percentage * 100}%` }}
          />
        </div>
      </div>

      <div className="w-full text-center mb-3">
        <p className="text-sm font-semibold text-slate-500">
          Did you drink water? Share it with your plant!
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 w-full">
        <button
          onClick={() => onAdd(1)}
          className="flex flex-col items-center justify-center bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-2xl py-3 px-1 transition-colors active:scale-95 border border-blue-100"
        >
          <Droplets className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-bold text-center leading-tight">Fountain<br/>Sip</span>
        </button>
        <button
          onClick={() => onAdd(2)}
          className="flex flex-col items-center justify-center bg-blue-500 hover:bg-blue-600 text-white rounded-2xl py-3 px-1 transition-colors shadow-sm active:scale-95"
        >
          <Droplets className="w-6 h-6 mb-1" />
          <span className="text-[11px] font-bold text-center leading-tight">Water<br/>Bottle</span>
        </button>
        <button
          onClick={() => onAdd(3)}
          className="flex flex-col items-center justify-center bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-2xl py-3 px-1 transition-colors active:scale-95 border border-blue-100"
        >
          <Droplets className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-bold text-center leading-tight">Big<br/>Gulp</span>
        </button>
      </div>
    </div>
  );
}
