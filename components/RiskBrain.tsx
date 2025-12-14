import React from 'react';
import { RiskLevel } from '../types';

export const RiskBrain: React.FC<{ overallRisk: RiskLevel }> = ({ overallRisk }) => {
  const getColor = (risk: RiskLevel) => {
    switch (risk) {
      case RiskLevel.CRITICAL: return 'text-red-500 shadow-red-500';
      case RiskLevel.HIGH: return 'text-orange-500 shadow-orange-500';
      case RiskLevel.MEDIUM: return 'text-yellow-500 shadow-yellow-500';
      default: return 'text-green-500 shadow-green-500';
    }
  };

  const colorClass = getColor(overallRisk);

  return (
    <div className="relative flex items-center justify-center w-full h-96 overflow-hidden">
      {/* Central Brain/Core */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className={`text-6xl font-black tracking-tighter ${colorClass} animate-pulse`}>
          {overallRisk}
        </div>
        <div className="text-cyan-400 font-mono text-sm tracking-[0.5em] mt-2 uppercase">
          Threat Level
        </div>
      </div>

      {/* Rotating Rings */}
      <div className="absolute w-64 h-64 border border-cyan-500/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
      <div className="absolute w-80 h-80 border border-dashed border-purple-500/30 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
      <div className="absolute w-[450px] h-[450px] border border-slate-700/50 rounded-full animate-pulse"></div>

      {/* Floating Particles/Nodes */}
      <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_10px_cyan] animate-bounce"></div>
      <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_10px_purple] animate-ping"></div>
      <div className="absolute top-10 right-20 w-1 h-1 bg-white rounded-full"></div>
    </div>
  );
};
