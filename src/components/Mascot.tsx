'use client';

import React, { useState } from 'react';

type Props = {
  level: number; // 1 to 6
};

const TIPS = [
  "You're doing great! Keep it up!",
  "Water gives me energy! 💧",
  "Eat the rainbow for maximum power! 🌈",
  "Sleep is my favorite way to recharge! 🌙",
  "Let's grow together!",
  "You are a superstar! ⭐"
];

export default function Mascot({ level }: Props) {
  const [tip, setTip] = useState<string | null>(null);

  const currentLevel = Math.max(1, Math.min(level, 6));

  const getMascotFeatures = () => {
    switch(currentLevel) {
      case 1:
        return { color: '#94a3b8', eyes: 'sad', arms: false, antennae: false, sparkles: false, animation: 'animate-none' };
      case 2:
        return { color: '#fcd34d', eyes: 'normal', arms: true, antennae: false, sparkles: false, animation: 'animate-pulse' };
      case 3:
        return { color: '#fb923c', eyes: 'happy', arms: true, antennae: true, sparkles: false, animation: 'animate-bounce' };
      case 4:
        return { color: '#FF6B2C', eyes: 'happy', arms: true, antennae: true, sparkles: false, animation: 'animate-bounce' };
      case 5:
        return { color: '#FF6B2C', eyes: 'star', arms: true, antennae: true, sparkles: false, animation: 'animate-bounce' };
      case 6:
      default:
        return { color: '#a855f7', eyes: 'star', arms: true, antennae: true, sparkles: true, animation: 'animate-bounce' };
    }
  };

  const features = getMascotFeatures();

  const handleMascotClick = () => {
    const randomTip = TIPS[Math.floor(Math.random() * TIPS.length)];
    setTip(randomTip);
    setTimeout(() => setTip(null), 4000);
  };

  return (
    <div className="relative flex flex-col items-center justify-center p-2 cursor-pointer" onClick={handleMascotClick}>
      
      {/* Speech Bubble */}
      {tip && (
        <div className="absolute -top-12 -left-16 bg-white border border-slate-200 shadow-lg rounded-2xl p-3 w-40 z-30 animate-fade-in">
          <p className="text-xs font-bold text-slate-700 leading-tight">{tip}</p>
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-b border-r border-slate-200 transform rotate-45"></div>
        </div>
      )}

      <div className={`relative ${features.animation}`}>
        {/* Sparkles */}
        {features.sparkles && (
          <>
            <div className="absolute top-0 left-2 text-yellow-400 text-xl animate-ping">✨</div>
            <div className="absolute top-4 right-0 text-yellow-400 text-xl animate-pulse">✨</div>
          </>
        )}

        <svg width="80" height="80" viewBox="0 0 100 100" className="drop-shadow-lg">
          {/* Antennae */}
          {features.antennae && (
            <g stroke={features.color} strokeWidth="4" strokeLinecap="round">
              <line x1="50" y1="20" x2="30" y2="5" />
              <circle cx="30" cy="5" r="4" fill={features.color} />
              <line x1="50" y1="20" x2="70" y2="5" />
              <circle cx="70" cy="5" r="4" fill={features.color} />
            </g>
          )}

          {/* Arms */}
          {features.arms && (
            <g stroke={features.color} strokeWidth="6" strokeLinecap="round" fill="none">
              <path d="M 20 50 Q 5 60 15 75" />
              <path d="M 80 50 Q 95 60 85 75" />
            </g>
          )}

          {/* Body */}
          <path 
            d="M 50 15 C 80 15 90 40 90 60 C 90 85 75 95 50 95 C 25 95 10 85 10 60 C 10 40 20 15 50 15 Z" 
            fill={features.color} 
            className="transition-colors duration-1000"
          />

          {/* Eyes */}
          {features.eyes === 'sad' && (
            <g stroke="#1e293b" strokeWidth="3" strokeLinecap="round">
              <line x1="35" y1="45" x2="45" y2="45" />
              <line x1="55" y1="45" x2="65" y2="45" />
            </g>
          )}
          {features.eyes === 'normal' && (
            <g fill="#1e293b">
              <circle cx="35" cy="45" r="4" />
              <circle cx="65" cy="45" r="4" />
            </g>
          )}
          {(features.eyes === 'happy' || features.eyes === 'star') && (
            <g stroke="#1e293b" strokeWidth="3" strokeLinecap="round" fill="none">
              <path d="M 30 45 Q 35 35 40 45" />
              <path d="M 60 45 Q 65 35 70 45" />
            </g>
          )}

          {/* Star additions for Star Eyes */}
          {features.eyes === 'star' && (
            <g fill="#fef08a">
              <polygon points="35,38 37,42 41,43 38,46 39,50 35,48 31,50 32,46 29,43 33,42" />
              <polygon points="65,38 67,42 71,43 68,46 69,50 65,48 61,50 62,46 59,43 63,42" />
            </g>
          )}

          {/* Mouth */}
          {features.eyes === 'sad' ? (
            <path d="M 40 65 Q 50 55 60 65" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" fill="none" />
          ) : (
            <path d="M 40 60 Q 50 70 60 60" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" fill="none" />
          )}
        </svg>
      </div>
    </div>
  );
}
