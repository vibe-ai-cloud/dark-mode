import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = Math.min(100, Math.max(0, (current / total) * 100));

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <div className="flex justify-between text-xs font-semibold text-gray-500 mb-2 uppercase tracking-widest">
        <span>Progresso</span>
        <span>{Math.round(percentage)}%</span>
      </div>
      <div className="h-1 w-full bg-gray-900 rounded-full overflow-hidden">
        <div 
          className="h-full bg-white transition-all duration-700 ease-out shadow-[0_0_10px_rgba(255,255,255,0.5)]"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};