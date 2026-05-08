import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Sparkles } from 'lucide-react';

export default function WelcomePage() {
  const navigate = useNavigate();
  const [showAnimation, setShowAnimation] = useState(true);
  const [animationComplete, setAnimationComplete] = useState(false);

  const handleProceed = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-deep-white via-emerald-50 to-emerald-100 flex items-center justify-center p-4 overflow-hidden">
      {/* Animated Tree Background */}
      {showAnimation && (
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
          <div className="animate-grow-tree">
            {/* Tree Trunk */}
            <div className="flex flex-col items-center">
              {/* Tree Canopy - Layered circles */}
              <div className="relative w-40 h-40 flex items-center justify-center">
                {/* Top layer */}
                <div className="absolute w-32 h-32 rounded-full bg-emerald-900/30 blur-3xl"></div>
                {/* Middle layer */}
                <div className="absolute w-40 h-40 rounded-full bg-emerald-800/20 blur-2xl"></div>
                {/* Bottom layer */}
                <div className="absolute w-48 h-48 rounded-full bg-emerald-700/10 blur-3xl"></div>
                
                {/* Center Leaf */}
                <Leaf className="w-16 h-16 text-emerald-900 drop-shadow-lg relative z-10" strokeWidth={1} />
              </div>

              {/* Trunk */}
              <div className="w-2 h-20 bg-gradient-to-b from-emerald-800 to-emerald-900 rounded-full"></div>
            </div>
          </div>
        </div>
      )}

      {/* Welcome Content */}
      <div className={`relative z-20 text-center max-w-2xl mx-auto transition-all duration-700 ${
        showAnimation && !animationComplete ? 'opacity-0' : 'opacity-100'
      }`}>
        {/* Animated heading */}
        <div className="mb-8 animate-slide-in">
          <h1 className="text-5xl md:text-6xl font-serif font-light text-emerald-950 mb-6 leading-tight">
            Welcome to Rhythm
          </h1>
          
          <p className="text-xl md:text-2xl font-light text-emerald-800 mb-8 leading-relaxed max-w-xl mx-auto">
            Step out of the noise, find your flow, and return to your natural pace.
          </p>

          {/* Subtitle with icon */}
          <div className="flex items-center justify-center gap-2 text-emerald-700 mb-8">
            <Sparkles size={20} strokeWidth={1.5} />
            <p className="font-light text-lg">Sync with nature</p>
            <Sparkles size={20} strokeWidth={1.5} />
          </div>
        </div>

        {/* Description */}
        <div className="mb-12 space-y-4 animate-slide-in" style={{ animationDelay: '0.2s' }}>
          <p className="text-sage-700 font-light text-lg leading-relaxed">
            Rhythm helps you build meaningful habits, block digital distractions, and find your natural rhythm in a fast-paced world.
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-sm font-medium text-emerald-700 bg-emerald-50/50 rounded-2xl p-6 backdrop-blur-sm border border-emerald-200/50">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
              Build Habits
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
              Block Distractions
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
              Track Progress
            </span>
          </div>
        </div>

        {/* Proceed Button */}
        <button
          onClick={handleProceed}
          onMouseEnter={() => {
            if (showAnimation) {
              setShowAnimation(false);
              setTimeout(() => setAnimationComplete(true), 300);
            }
          }}
          className="animate-slide-in px-8 py-4 bg-emerald-900 text-deep-white rounded-2xl font-medium text-lg hover:bg-emerald-950 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 border border-emerald-800"
          style={{ animationDelay: '0.4s' }}
        >
          Proceed to Rhythm
        </button>

        {/* Breathing instruction */}
        <p className="mt-8 text-sm text-sage-600 font-light animate-pulse">
          Take a breath. Let's begin.
        </p>
      </div>

      {/* Floating particles effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-emerald-600/20 animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}
