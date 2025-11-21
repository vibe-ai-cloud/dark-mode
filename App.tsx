import React, { useState, useEffect } from 'react';
import { Background } from './components/Background';
import { ProgressBar } from './components/ProgressBar';
import { QuizCard } from './components/QuizCard';
import { QUESTIONS, REDIRECT_URL } from './constants';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];

  // Preload images or assets if needed here
  useEffect(() => {
    // Warm up the connection to checkout if possible
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = 'https://pay.cakto.com.br';
    document.head.appendChild(link);
  }, []);

  const handleAnswer = (value: string) => {
    // Analytics logic could go here (e.g., track event 'quiz_answer' with value)
    console.log(`Question ${currentIndex + 1} Answered: ${value}`);

    setIsTransitioning(true);

    setTimeout(() => {
      if (currentIndex < QUESTIONS.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        setIsTransitioning(false);
      } else {
        // Final question answered
        finishQuiz();
      }
    }, 400); // Wait for exit animation
  };

  const finishQuiz = () => {
    setIsRedirecting(true);
    // Final delay for dramatic effect before redirect
    setTimeout(() => {
      window.location.href = REDIRECT_URL;
    }, 1500);
  };

  if (isRedirecting) {
    return (
      <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#0A0A0A] text-[#F2F2F2]">
        <Background />
        <div className="z-10 text-center p-8 animate-pulse">
          <h2 className="text-2xl font-bold mb-4">Gerando seu acesso...</h2>
          <div className="flex justify-center mb-4">
            <Loader2 className="w-12 h-12 animate-spin text-white" />
          </div>
          <p className="text-gray-400 text-sm uppercase tracking-widest">Não feche essa página</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#0A0A0A] text-[#F2F2F2] font-sans selection:bg-white/20">
      <Background />
      
      {/* Header / Brand Area */}
      <header className="relative z-20 w-full p-6 flex justify-center">
        <div className="bg-white/5 backdrop-blur-md border border-white/5 px-4 py-1.5 rounded-full flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
          <span className="text-xs font-bold tracking-[0.2em] text-white">DARK MODE PREMIUM</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center py-10">
        
        <ProgressBar 
          current={currentIndex + 1} 
          total={QUESTIONS.length} 
        />

        <div className="w-full">
          {!isRedirecting && (
            <QuizCard 
              data={currentQuestion} 
              onAnswer={handleAnswer}
              isVisible={!isTransitioning}
            />
          )}
        </div>

      </main>

      {/* Footer Info */}
      <footer className="relative z-10 p-6 text-center">
        <p className="text-[10px] text-gray-600 uppercase tracking-widest">
          © 2024 Pedro Group. Todos os direitos reservados.
        </p>
      </footer>
    </div>
  );
};

export default App;