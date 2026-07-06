'use client';

import React from 'react';

type Props = {
  type: 'morning' | 'evening';
  value: number | null;
  onChange: (value: number) => void;
};

const EMOJIS = ['😴', '🥱', '😐', '🙂', '🤩'];
const LABELS = ['Sleepy', 'Tired', 'Okay', 'Good', 'Awesome!'];

export default function EnergySlider({ type, value, onChange }: Props) {
  const title = type === 'morning' ? "How's your energy right now?" : "How's your energy now?";

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col items-center w-full">
      <h2 className="text-xl font-bold text-slate-800 mb-6 text-center">{title}</h2>
      
      <div className="flex justify-between w-full max-w-sm px-2">
        {EMOJIS.map((emoji, index) => {
          const rating = index + 1;
          const isSelected = value === rating;
          
          return (
            <button
              key={rating}
              onClick={() => onChange(rating)}
              className={`flex flex-col items-center transition-transform duration-200 ${
                isSelected ? 'scale-125 transform' : 'opacity-70 hover:opacity-100 hover:scale-110'
              }`}
            >
              <span className="text-4xl mb-2 filter drop-shadow-sm">{emoji}</span>
              {isSelected && (
                <span className="text-xs font-bold text-blue-500 animate-fade-in">
                  {LABELS[index]}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
