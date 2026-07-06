'use client';

import React, { useState } from 'react';

type Props = {
  value: number | null;
  onChange: (val: number) => void;
};

export default function SleepSlider({ value, onChange }: Props) {
  const [localVal, setLocalVal] = useState(value || 7); // Default to 7 for smooth UX if null
  const [isDragging, setIsDragging] = useState(false);

  const handleUpdate = (val: number) => {
    setLocalVal(val);
  };

  const handleCommit = (val: number) => {
    onChange(val);
  };

  // The more sleep, the more stars!
  const starsCount = Math.min(Math.max(localVal - 4, 0) * 3, 20); // 0 at 4 hours, up to 20 at 10+ hours
  
  return (
    <div className="bg-slate-900 rounded-3xl p-6 shadow-md text-white relative overflow-hidden mt-6 border border-slate-700">
      
      {/* Dynamic Starry Night Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-80">
        {Array.from({ length: 20 }).map((_, i) => (
          <div 
            key={i}
            className={`absolute rounded-full bg-white transition-opacity duration-1000 ${i < starsCount ? 'opacity-100' : 'opacity-0'}`}
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animation: `pulse ${Math.random() * 2 + 1}s infinite ${Math.random()}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        <h2 className="text-xl font-bold font-display mb-2 flex items-center">
          <span className="text-amber-200 mr-2">🌙</span> Last Night's Sleep
        </h2>
        
        <div className="flex items-end mb-6">
           <span className="text-4xl font-black font-display text-indigo-300">{localVal}</span>
           <span className="text-sm font-bold text-slate-400 ml-2 mb-1">hours</span>
        </div>
        
        <input 
          type="range" 
          min="0" 
          max="12" 
          step="1"
          value={localVal}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={(e) => {
            setIsDragging(false);
            handleCommit(parseInt((e.target as HTMLInputElement).value));
          }}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={(e) => {
            setIsDragging(false);
            handleCommit(parseInt((e.target as HTMLInputElement).value));
          }}
          onChange={(e) => handleUpdate(parseInt(e.target.value))}
          className="w-full h-3 bg-slate-700 rounded-full appearance-none cursor-pointer accent-indigo-400"
        />
        
        <div className="flex justify-between mt-2 text-xs font-bold text-slate-500">
          <span>0h</span>
          <span>8h+</span>
          <span>12h</span>
        </div>

        {value !== null && localVal >= 8 && !isDragging && (
           <p className="mt-4 text-sm font-medium text-amber-200 animate-fade-in bg-indigo-900/50 p-2 rounded-xl text-center border border-indigo-800">
             Awesome! Great sleep equals a strong brain! ✨
           </p>
        )}
      </div>
    </div>
  );
}
