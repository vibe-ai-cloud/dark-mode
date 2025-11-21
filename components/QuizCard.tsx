import React, { useState, useEffect } from 'react';
import { QuizQuestion, QuizOption } from '../types';
import { ChevronRight, Lock, Info } from 'lucide-react';

interface QuizCardProps {
  data: QuizQuestion;
  onAnswer: (value: string) => void;
  isVisible: boolean;
}

export const QuizCard: React.FC<QuizCardProps> = ({ data, onAnswer, isVisible }) => {
  const [clickedIndex, setClickedIndex] = useState<number | null>(null);

  // Reset local state when data changes (new question)
  useEffect(() => {
    setClickedIndex(null);
  }, [data]);

  const handleOptionClick = (index: number, value: string) => {
    setClickedIndex(index);
    // Slight delay to show selection before moving on
    setTimeout(() => {
      onAnswer(value);
    }, 300);
  };

  if (!isVisible) return null;

  return (
    <div className={`w-full max-w-2xl mx-auto px-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      
      {/* Question Header */}
      <div className="mb-8 text-center">
        <h2 className="text-2xl md:text-4xl font-bold text-[#F2F2F2] leading-tight tracking-tight drop-shadow-lg">
          {data.question}
        </h2>
      </div>

      {/* Options */}
      <div className="flex flex-col space-y-4">
        {data.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleOptionClick(idx, option.value)}
            className={`
              group relative w-full p-5 md:p-6 text-left rounded-xl border transition-all duration-300 flex items-center justify-between overflow-hidden
              ${clickedIndex === idx 
                ? 'bg-white text-black border-white scale-[1.02]' 
                : 'bg-[#0A0A0A]/60 border-white/10 text-[#F2F2F2] hover:border-white/40 hover:bg-white/5 hover:scale-[1.01]'
              }
            `}
          >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[100%] group-hover:animate-[shimmer_1.5s_infinite]" />

            <span className="text-base md:text-lg font-medium z-10 relative">
              {option.text}
            </span>
            
            <div className={`z-10 transition-transform duration-300 ${clickedIndex === idx ? 'translate-x-1' : 'group-hover:translate-x-1'}`}>
              <ChevronRight size={20} className={clickedIndex === idx ? 'text-black' : 'text-gray-400 group-hover:text-white'} />
            </div>
          </button>
        ))}
      </div>

      {/* Context / Storytelling Widget */}
      {data.context && (
        <div className="mt-10 animate-fade-in-up">
          <div className="bg-[#151515] border-l-2 border-white/20 p-4 rounded-r-lg relative overflow-hidden">
            <div className="flex items-start gap-3">
              <div className="mt-1 p-1 bg-white/10 rounded-full">
                <Lock size={14} className="text-gray-400" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
                  {data.context.title}
                </p>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {data.context.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer Trust Signal */}
      <div className="mt-12 flex items-center justify-center gap-2 opacity-30">
        <div className="w-2 h-2 rounded-full bg-green-500"></div>
        <span className="text-xs uppercase tracking-widest">Ambiente Seguro & Criptografado</span>
      </div>
    </div>
  );
};