'use client';

import React, { useState, useEffect } from 'react';

type MealType = 'breakfast' | 'lunch' | 'dinner';

type Props = {
  meal: MealType;
  categories: string[];
  onToggle: (meal: MealType, category: string) => void;
};

const CATEGORIES = [
  { 
    id: 'greens', 
    label: 'Greens', 
    emoji: '🥦', 
    emptyBg: 'bg-slate-100',
    filledBg: 'bg-emerald-400',
    facts: ["Greens give your brain extra focus!", "Leafy veggies are like armor for your immune system.", "Broccoli is basically a tiny tree of power."]
  },
  { 
    id: 'proteins', 
    label: 'Protein', 
    emoji: '🥚', 
    emptyBg: 'bg-slate-100',
    filledBg: 'bg-indigo-400',
    facts: ["Protein helps your muscles level up!", "Protein is the building block for growing taller.", "Eggs and beans are superchargers for your body."]
  },
  { 
    id: 'carbs', 
    label: 'Carbs', 
    emoji: '🍞', 
    emptyBg: 'bg-slate-100',
    filledBg: 'bg-amber-400',
    facts: ["Carbs are pure brain fuel!", "Whole grains give you long-lasting energy for recess.", "Carbs are your body's favorite energy source."]
  },
  { 
    id: 'fruits', 
    label: 'Fruits', 
    emoji: '🍓', 
    emptyBg: 'bg-slate-100',
    filledBg: 'bg-rose-400',
    facts: ["Fruits are nature's candy!", "Berries are packed with antioxidants to keep you sharp.", "An apple a day really does keep the doctor away!"]
  },
];

export default function RainbowPlate({ meal, categories, onToggle }: Props) {
  const [activeFact, setActiveFact] = useState<string | null>(null);
  const [showPowerPlate, setShowPowerPlate] = useState(false);

  const mealTitle = meal.charAt(0).toUpperCase() + meal.slice(1);
  const isPowerPlate = categories.length >= 3;

  useEffect(() => {
    if (isPowerPlate && !showPowerPlate) {
      setShowPowerPlate(true);
      setTimeout(() => setShowPowerPlate(false), 3000); // Hide celebration after 3s
    }
  }, [categories.length, isPowerPlate, showPowerPlate]);

  const handleToggle = (catId: string) => {
    onToggle(meal, catId);
    
    // Pick a random fact for this category if we are adding it
    const cat = CATEGORIES.find(c => c.id === catId);
    if (cat && !categories.includes(catId)) {
      const randomFact = cat.facts[Math.floor(Math.random() * cat.facts.length)];
      setActiveFact(randomFact);
    } else {
      setActiveFact(null);
    }
  };

  return (
    <div className="mb-8 relative">
      
      {/* Power Plate Celebration Overlay */}
      {showPowerPlate && (
        <div className="absolute inset-0 bg-emerald-500 z-20 flex flex-col items-center justify-center rounded-3xl animate-fade-in shadow-xl">
          <span className="text-5xl mb-2 animate-bounce">⚡</span>
          <h3 className="text-2xl font-black font-display text-white">Power Bento!</h3>
          <p className="text-emerald-100 font-bold text-sm">Balanced meal unlocked!</p>
        </div>
      )}

      <div className="flex items-center justify-between mb-3 px-2">
        <h3 className="text-xl font-bold font-display text-slate-800">{mealTitle} Box</h3>
        {isPowerPlate && !showPowerPlate && (
           <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-full flex items-center shadow-sm">
             ⚡ Power Bento
           </span>
        )}
      </div>
      
      {/* The Bento Box */}
      <div className="bg-[#e2c7a8] p-3 rounded-3xl shadow-[inset_0_-8px_0_rgba(0,0,0,0.1),_0_8px_16px_rgba(0,0,0,0.1)] border-4 border-[#cfa57c]">
        <div className="grid grid-cols-2 gap-3 aspect-square bg-[#d4b48c] p-3 rounded-2xl shadow-[inset_0_4px_8px_rgba(0,0,0,0.1)]">
          {CATEGORIES.map((cat, idx) => {
            const isActive = categories.includes(cat.id);
            // Different border radius for different corners of the bento box
            let roundedClass = "rounded-xl";
            if (idx === 0) roundedClass = "rounded-tl-2xl rounded-tr-md rounded-bl-md rounded-br-md";
            if (idx === 1) roundedClass = "rounded-tr-2xl rounded-tl-md rounded-bl-md rounded-br-md";
            if (idx === 2) roundedClass = "rounded-bl-2xl rounded-tl-md rounded-tr-md rounded-br-md";
            if (idx === 3) roundedClass = "rounded-br-2xl rounded-tl-md rounded-tr-md rounded-bl-md";

            return (
              <button
                key={cat.id}
                onClick={() => handleToggle(cat.id)}
                className={`relative overflow-hidden transition-all duration-300 ${roundedClass} shadow-[inset_0_4px_8px_rgba(0,0,0,0.1)] flex flex-col items-center justify-center ${
                  isActive ? cat.filledBg : cat.emptyBg
                }`}
              >
                {/* 3D Inner effect */}
                <div className="absolute inset-0 shadow-[inset_0_-4px_0_rgba(0,0,0,0.1)] pointer-events-none rounded-[inherit]"></div>

                <div className={`transition-all duration-500 transform ${isActive ? 'scale-100 translate-y-0 opacity-100 animate-bounce' : 'scale-50 translate-y-4 opacity-0'}`}>
                  <span className="text-4xl drop-shadow-md block mb-1">{cat.emoji}</span>
                </div>
                
                <span className={`font-bold text-sm z-10 transition-colors duration-300 ${isActive ? 'text-white drop-shadow-md' : 'text-slate-400'}`}>
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brain Fact Tooltip */}
      {activeFact && (
        <div className="bg-white border-2 border-indigo-100 rounded-2xl p-4 text-center animate-fade-in mt-4 shadow-sm relative">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-t-2 border-l-2 border-indigo-100 transform rotate-45"></div>
          <p className="text-xs font-black text-indigo-800 uppercase tracking-wider">🧠 Brain Fact!</p>
          <p className="text-sm text-indigo-600 font-bold mt-1">{activeFact}</p>
        </div>
      )}
    </div>
  );
}
