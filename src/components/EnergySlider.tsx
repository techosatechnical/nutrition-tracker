'use client';

import React from 'react';

type Props = {
  type: 'morning' | 'evening';
  value: number | null;
  onChange: (value: number) => void;
};

const EMOJIS = ['😴', '😪', '😐', '😊', '⚡'];
const LABELS = ['Totally drained', 'Pretty tired', 'Just okay', 'Feeling good!', 'Totally energized!'];

export default function EnergySlider({ type, value, onChange }: Props) {
  const title = "How's your energy right now?";

  return (
    <div className="w-full mt-4">
      <h2 className="text-xl font-bold font-display text-slate-800 mb-4">{title}</h2>
      
      <div className="grid grid-cols-5 gap-2 w-full">
        {EMOJIS.map((emoji, index) => {
          const rating = index + 1;
          const isSelected = value === rating;
          
          return (
            <button
              key={rating}
              onClick={() => onChange(rating)}
              className={`flex flex-col items-center justify-center p-2 rounded-xl border-2 transition-all duration-200 h-28 ${
                isSelected 
                  ? 'border-indigo-500 bg-indigo-50 shadow-sm' 
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <span className={`text-3xl mb-2 transition-transform duration-200 ${isSelected ? 'scale-110' : ''}`}>
                {emoji}
              </span>
              <span className={`text-[10px] font-bold text-center leading-tight px-1 ${
                isSelected ? 'text-indigo-600' : 'text-slate-400'
              }`}>
                {LABELS[index]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
