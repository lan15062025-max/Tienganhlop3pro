import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data';
import { playSound } from '../lib/sounds';
import { updateWordProgress } from '../lib/progress';
import { CheckCircle2, XCircle, Trophy, Coins, ArrowRight, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

interface TrueFalseGameProps {
  words: Word[];
  onComplete: (score: number, coins: number, exp: number) => void;
}

export const TrueFalseGame: React.FC<TrueFalseGameProps> = ({ words, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMatch, setIsMatch] = useState(true);
  const [displayWord, setDisplayWord] = useState<Word>(words[0]);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [streak, setStreak] = useState(0);

  const generateRound = useCallback(() => {
    const match = Math.random() > 0.5;
    setIsMatch(match);
    
    if (match) {
      setDisplayWord(words[currentIndex]);
    } else {
      const others = words.filter(w => w.id !== words[currentIndex].id);
      setDisplayWord(others[Math.floor(Math.random() * others.length)]);
    }
    
    setSelectedAnswer(null);
    setIsCorrect(null);
  }, [currentIndex, words]);

  useEffect(() => {
    if (!isFinished) {
      generateRound();
    }
  }, [currentIndex, isFinished, generateRound]);

  const handleAnswer = (answer: boolean) => {
    if (selectedAnswer !== null || isFinished) return;

    setSelectedAnswer(answer);
    const correct = answer === isMatch;
    setIsCorrect(correct);
    updateWordProgress(words[currentIndex].id, correct);

    if (correct) {
      setScore(s => s + 1);
      setStreak(s => s + 1);
      playSound('correct');
      if (streak > 3) {
        confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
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
    }, 800);
  };

  const finishGame = () => {
    setIsFinished(true);
    const earnedCoins = score * 3 + (streak > 5 ? 30 : 0);
    const earnedExp = score * 8;
    onComplete(score, earnedCoins, earnedExp);
    playSound('win');
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
  };

  if (isFinished) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-emerald-400 text-center max-w-md mx-auto"
      >
        <Trophy size={80} className="text-emerald-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Đúng hay Sai Xong!</h2>
        <div className="flex justify-center gap-8 my-6">
          <div>
            <p className="text-slate-400 font-bold text-xs uppercase">Điểm</p>
            <p className="text-4xl font-black text-slate-800">{score}</p>
          </div>
          <div>
            <p className="text-emerald-500 font-bold text-xs uppercase">Coins</p>
            <p className="text-4xl font-black text-emerald-500">+{score * 3}</p>
          </div>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-2xl text-xl font-bold transition-all shadow-lg"
        >
          Tiếp tục
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto w-full px-4">
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-2xl shadow-md border-2 border-emerald-100">
        <div className="text-emerald-600 font-black text-xl">Câu {currentIndex + 1}/{words.length}</div>
        <div className="flex items-center gap-2 text-amber-500 font-black">
          <Zap size={20} fill="currentColor" /> {streak}
        </div>
      </div>

      <motion.div
        key={currentIndex}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl border-2 border-emerald-50 mb-8 text-center"
      >
        <div className="relative inline-block mb-6">
          <img 
            src={words[currentIndex].image} 
            alt="Question" 
            className="w-64 h-64 object-cover rounded-3xl border-8 border-emerald-50 shadow-lg"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-8 py-3 rounded-2xl font-black text-3xl shadow-xl uppercase tracking-tighter">
            {displayWord.english}
          </div>
        </div>

        <p className="text-slate-500 font-bold text-lg mb-8 mt-4 italic">
          Đây có phải là <span className="text-emerald-600 font-black uppercase underline decoration-4 underline-offset-4">{displayWord.english}</span> không?
        </p>

        <div className="grid grid-cols-2 gap-6">
          <button
            disabled={selectedAnswer !== null}
            onClick={() => handleAnswer(true)}
            className={`flex flex-col items-center gap-2 p-8 rounded-3xl font-black text-2xl transition-all border-4 ${
              selectedAnswer === true
                ? isCorrect
                  ? 'bg-green-500 text-white border-green-600'
                  : 'bg-red-500 text-white border-red-600'
                : 'bg-white text-green-600 border-green-100 hover:border-green-400 hover:bg-green-50'
            }`}
          >
            <CheckCircle2 size={48} />
            ĐÚNG
          </button>
          <button
            disabled={selectedAnswer !== null}
            onClick={() => handleAnswer(false)}
            className={`flex flex-col items-center gap-2 p-8 rounded-3xl font-black text-2xl transition-all border-4 ${
              selectedAnswer === false
                ? isCorrect
                  ? 'bg-green-500 text-white border-green-600'
                  : 'bg-red-500 text-white border-red-600'
                : 'bg-white text-red-600 border-red-100 hover:border-red-400 hover:bg-red-50'
            }`}
          >
            <XCircle size={48} />
            SAI
          </button>
        </div>
      </motion.div>
    </div>
  );
};
