'use client';

import React from 'react';
import { Droplets, Plus } from 'lucide-react';

type Props = {
  currentTaps: number;
  targetTaps: number;
  onAdd: (amount: number) => void;
};

export default function HydrationThermos({ currentTaps, targetTaps, onAdd }: Props) {
  const percentage = Math.min((currentTaps / targetTaps) * 100, 100);
  const isGoalReached = currentTaps >= targetTaps;

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col items-center w-full">
      {/* Target Dots */}
      <div className="flex gap-2 mb-6">
        {Array.from({ length: targetTaps }).map((_, i) => (
          <div 
            key={i} 
            className={`w-3 h-4 rounded-full transition-colors duration-500 ${
              i < currentTaps ? 'bg-blue-500' : 'bg-blue-100'
            }`}
          />
        ))}
      </div>

      {/* Animated Thermos */}
      <div className="relative w-32 h-48 mb-8">
        {/* Thermos Cap */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-8 bg-slate-800 rounded-t-xl z-20"></div>
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-20 h-4 bg-slate-700 z-20"></div>
        
        {/* Thermos Body */}
        <div className="absolute top-12 left-0 w-full h-36 bg-blue-50 rounded-b-3xl rounded-t-lg border-4 border-slate-200 overflow-hidden z-10">
          
          {/* Water Fill with Wave Animation */}
          <div 
            className="absolute bottom-0 left-0 w-[200%] h-full bg-blue-400 transition-transform duration-1000 ease-out origin-bottom"
            style={{ 
              transform: `translateY(${100 - percentage}%)`,
            }}
          >
            {/* SVG Wave */}
            <svg className="absolute -top-4 w-full h-4 animate-wave text-blue-400" viewBox="0 0 400 20" preserveAspectRatio="none">
              <path d="M0,10 C50,20 100,0 150,10 C200,20 250,0 300,10 C350,20 400,0 400,10 L400,20 L0,20 Z" fill="currentColor"></path>
            </svg>
          </div>
          
          {/* Text Overlay inside thermos */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <span className={`font-black text-4xl ${percentage > 50 ? 'text-white' : 'text-blue-500'} transition-colors duration-500 mix-blend-overlay`}>
              {currentTaps}
            </span>
          </div>
        </div>
      </div>

      {isGoalReached && (
        <div className="bg-amber-100 text-amber-700 px-4 py-2 rounded-full font-bold text-sm mb-6 animate-bounce">
          🎉 Hydration Goal Reached!
        </div>
      )}

      {/* Buttons */}
      <div className="grid grid-cols-2 gap-3 w-full">
        <button
          onClick={() => onAdd(1)}
          className="flex flex-col items-center justify-center bg-blue-500 hover:bg-blue-600 text-white rounded-2xl py-4 px-2 transition-transform active:scale-95 shadow-sm"
        >
          <Droplets className="w-6 h-6 mb-1" />
          <span className="font-bold text-sm">Fountain Sip (+1)</span>
        </button>
        <button
          onClick={() => onAdd(2)}
          className="flex flex-col items-center justify-center bg-blue-500 hover:bg-blue-600 text-white rounded-2xl py-4 px-2 transition-transform active:scale-95 shadow-sm"
        >
          <Droplets className="w-6 h-6 mb-1" />
          <span className="font-bold text-sm">Water Bottle (+2)</span>
        </button>
        <button
          onClick={() => onAdd(3)}
          className="flex flex-col items-center justify-center bg-blue-500 hover:bg-blue-600 text-white rounded-2xl py-4 px-2 transition-transform active:scale-95 shadow-sm"
        >
          <Droplets className="w-6 h-6 mb-1" />
          <span className="font-bold text-sm">Big Gulp (+3)</span>
        </button>
        <button
          onClick={() => onAdd(1)}
          className="flex flex-col items-center justify-center bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-2xl py-4 px-2 transition-transform active:scale-95 border-2 border-blue-100"
        >
          <Plus className="w-6 h-6 mb-1" />
          <span className="font-bold text-sm">Another sip</span>
        </button>
      </div>
    </div>
  );
}
