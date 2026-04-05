import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data';
import { playSound } from '../lib/sounds';
import { updateWordProgress } from '../lib/progress';
import { Timer, Zap, Trophy, Coins, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizRushProps {
  words: Word[];
  onComplete: (score: number, coins: number, exp: number) => void;
}

export const QuizRush: React.FC<QuizRushProps> = ({ words, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(7);
  const [options, setOptions] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [streak, setStreak] = useState(0);

  const currentWord = words[currentIndex];

  const generateOptions = useCallback(() => {
    const correct = currentWord.vietnamese;
    const others = words
      .filter(w => w.id !== currentWord.id)
      .map(w => w.vietnamese)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    
    setOptions([...others, correct].sort(() => Math.random() - 0.5));
  }, [currentWord, words]);

  useEffect(() => {
    generateOptions();
    setTimeLeft(7);
    setSelectedOption(null);
    setIsCorrect(null);
  }, [currentIndex, generateOptions]);

  useEffect(() => {
    if (isFinished || selectedOption) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleAnswer(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, isFinished, selectedOption]);

  const handleAnswer = (option: string | null) => {
    if (selectedOption || isFinished) return;

    setSelectedOption(option || 'TIME_UP');
    const correct = option === currentWord.vietnamese;
    setIsCorrect(correct);
    updateWordProgress(currentWord.id, correct);

    if (correct) {
      setScore(s => s + 1);
      setStreak(s => s + 1);
      playSound('correct');
      if (streak > 2) {
        confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
      }
    } else {
      setStreak(0);
      playSound('incorrect');
    }

    setTimeout(() => {
      if (currentIndex < words.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        finishGame();
      }
    }, 1000);
  };

  const finishGame = () => {
    setIsFinished(true);
    const earnedCoins = score * 5 + (streak > 3 ? 20 : 0);
    const earnedExp = score * 10;
    onComplete(score, earnedCoins, earnedExp);
    playSound('win');
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
  };

  if (isFinished) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-amber-400 text-center max-w-md mx-auto"
      >
        <Zap size={80} className="text-amber-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Quiz Rush Xong!</h2>
        <div className="flex justify-center gap-8 my-6">
          <div>
            <p className="text-slate-400 font-bold text-xs uppercase">Điểm</p>
            <p className="text-4xl font-black text-slate-800">{score}</p>
          </div>
          <div>
            <p className="text-amber-500 font-bold text-xs uppercase">Coins</p>
            <p className="text-4xl font-black text-amber-500">+{score * 5}</p>
          </div>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl text-xl font-bold transition-all shadow-lg"
        >
          Tiếp tục
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto w-full px-4">
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-2xl shadow-md border-2 border-amber-100">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${timeLeft < 3 ? 'bg-red-500 animate-pulse' : 'bg-amber-500'}`}>
            <Timer className="text-white" size={24} />
          </div>
          <div className="text-2xl font-black text-slate-800">{timeLeft}s</div>
        </div>
        <div className="flex flex-col items-end">
          <div className="text-slate-400 font-bold text-xs uppercase">Chuỗi thắng</div>
          <div className="text-2xl font-black text-amber-500 flex items-center gap-1">
            <Zap size={20} fill="currentColor" /> {streak}
          </div>
        </div>
      </div>

      <motion.div
        key={currentIndex}
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl border-2 border-amber-50 mb-8 text-center"
      >
        <div className="text-slate-400 font-bold mb-2">Câu {currentIndex + 1}/{words.length}</div>
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-6"
        >
          <img 
            src={currentWord.image} 
            alt="Quiz" 
            className="w-32 h-32 object-cover rounded-2xl mx-auto border-4 border-amber-100 shadow-sm"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <h3 className="text-5xl font-black text-slate-800 mb-8 uppercase tracking-tighter">
          {currentWord.english}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {options.map((option) => (
            <button
              key={option}
              disabled={!!selectedOption}
              onClick={() => handleAnswer(option)}
              className={`p-6 rounded-2xl text-xl font-black transition-all border-4 ${
                selectedOption === option
                  ? isCorrect
                    ? 'bg-green-500 text-white border-green-600'
                    : 'bg-red-500 text-white border-red-600'
                  : selectedOption && option === currentWord.vietnamese
                    ? 'bg-green-100 border-green-400 text-green-700'
                    : 'bg-white text-slate-700 border-slate-100 hover:border-amber-300 hover:bg-amber-50'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </motion.div>

      {selectedOption === 'TIME_UP' && (
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-red-500 text-white p-4 rounded-2xl text-center font-black text-xl shadow-lg"
        >
          HẾT GIỜ RỒI! ⏰
        </motion.div>
      )}
    </div>
  );
};
