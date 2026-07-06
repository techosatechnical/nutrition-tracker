'use client';

import React, { useState } from 'react';

type Props = {
  value: number | null;
  onChange: (val: number) => void;
};

export default function ScreenTimeSlider({ value, onChange }: Props) {
  const [localVal, setLocalVal] = useState(value || 2);
  
  const handleUpdate = (val: number) => {
    setLocalVal(val);
  };

  const handleCommit = (val: number) => {
    onChange(val);
  };
  
  return (
    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-6 shadow-sm border border-indigo-100 mt-6">
      
      <div className="relative z-10">
        <h2 className="text-xl font-bold font-display text-indigo-900 mb-2 flex items-center">
          <span className="text-indigo-400 mr-2">📱</span> Screen Time
        </h2>
        <p className="text-indigo-700/80 text-sm font-medium mb-4">Time spent on screens for fun today</p>
        
        <div className="flex items-end mb-4">
           <span className="text-4xl font-black font-display text-indigo-500">{localVal}</span>
           <span className="text-sm font-bold text-indigo-400 ml-2 mb-1">hours</span>
        </div>
        
        <input 
          type="range" 
          min="0" 
          max="8" 
          step="1"
          value={localVal}
          onMouseUp={(e) => handleCommit(parseInt((e.target as HTMLInputElement).value))}
          onTouchEnd={(e) => handleCommit(parseInt((e.target as HTMLInputElement).value))}
          onChange={(e) => handleUpdate(parseInt(e.target.value))}
          className="w-full h-3 bg-indigo-200 rounded-full appearance-none cursor-pointer accent-indigo-500"
        />
        
        <div className="flex justify-between mt-2 text-xs font-bold text-indigo-400">
          <span>0h</span>
          <span>4h</span>
          <span>8h+</span>
        </div>
      </div>
    </div>
  );
}
