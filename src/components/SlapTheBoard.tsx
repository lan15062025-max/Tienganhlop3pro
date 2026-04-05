import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data';
import { playSound } from '../lib/sounds';
import { updateWordProgress } from '../lib/progress';
import { Trophy, Timer, Zap, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface SlapTheBoardProps {
  words: Word[];
  onComplete?: () => void;
}

export const SlapTheBoard: React.FC<SlapTheBoardProps> = ({ words, onComplete }) => {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [options, setOptions] = useState<Word[]>([]);
  const [targetWord, setTargetWord] = useState<Word | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong', id: string } | null>(null);

  const startNewRound = useCallback(() => {
    if (words.length < 4) return;
    
    // Pick 4 random words
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 4);
    const target = selected[Math.floor(Math.random() * selected.length)];
    
    setOptions(selected);
    setTargetWord(target);
    setFeedback(null);
  }, [words]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameState('playing');
    startNewRound();
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('finished');
      playSound('win');
      if (onComplete) onComplete();
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  const handleSlap = (word: Word) => {
    if (gameState !== 'playing' || feedback) return;

    if (word.id === targetWord?.id) {
      setScore(s => s + 1);
      setFeedback({ type: 'correct', id: word.id });
      playSound('correct');
      updateWordProgress(word.id, true);
      setTimeout(startNewRound, 600);
    } else {
      setFeedback({ type: 'wrong', id: word.id });
      playSound('incorrect');
      updateWordProgress(targetWord!.id, false);
      setTimeout(() => setFeedback(null), 600);
    }
  };

  if (gameState === 'idle') {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-xl border-4 border-orange-100 max-w-2xl mx-auto">
        <div className="w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center mb-6 shadow-lg animate-bounce">
          <Zap size={48} className="text-white" />
        </div>
        <h2 className="text-3xl font-black text-slate-800 mb-4">Đập Bảng (Slap the Board)</h2>
        <p className="text-slate-500 text-center mb-8 font-medium">
          Nghe hoặc đọc từ vựng và đập vào hình ảnh đúng thật nhanh nhé! Bạn có 30 giây.
        </p>
        <button
          onClick={startGame}
          className="px-12 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-black text-xl shadow-xl transition-all transform hover:scale-105 active:scale-95"
        >
          Bắt đầu ngay!
        </button>
      </div>
    );
  }

  if (gameState === 'finished') {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-orange-400 text-center max-w-md mx-auto"
      >
        <Trophy size={80} className="text-orange-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Hết giờ rồi!</h2>
        <p className="text-slate-500 mb-4 font-bold uppercase tracking-widest">Điểm của bạn</p>
        <p className="text-6xl font-black text-orange-600 mb-8">{score}</p>
        <button 
          onClick={() => setGameState('idle')}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl text-xl font-bold transition-all shadow-lg"
        >
          Chơi lại
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto w-full px-4">
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-2xl shadow-md border-2 border-orange-100">
        <div className="flex items-center gap-2 text-orange-600 font-black text-xl">
          <Timer size={24} />
          <span>{timeLeft}s</span>
        </div>
        <div className="text-slate-800 font-black text-2xl">
          Điểm: {score}
        </div>
      </div>

      <div className="text-center mb-12">
        <motion.div
          key={targetWord?.id}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex flex-col items-center gap-4 px-12 py-6 bg-slate-800 text-white rounded-3xl shadow-2xl border-b-8 border-slate-900"
        >
          {targetWord?.image && (
            <img 
              src={targetWord.image} 
              alt={targetWord.english} 
              className="w-32 h-32 object-cover rounded-2xl border-4 border-white/20 shadow-lg"
              referrerPolicy="no-referrer"
            />
          )}
          <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
            {targetWord?.english}
          </h3>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:gap-8">
        {options.map((word) => (
          <motion.button
            key={word.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSlap(word)}
            className={`relative aspect-square bg-white rounded-3xl shadow-xl overflow-hidden border-4 transition-all ${
              feedback?.id === word.id 
                ? feedback.type === 'correct' 
                  ? 'border-green-500 ring-8 ring-green-100' 
                  : 'border-red-500 ring-8 ring-red-100'
                : 'border-slate-100 hover:border-orange-400'
            }`}
          >
            <img 
              src={word.image} 
              alt={word.english}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <AnimatePresence>
              {feedback?.id === word.id && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className={`absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-sm`}
                >
                  {feedback.type === 'correct' ? (
                    <div className="bg-green-500 text-white p-4 rounded-full shadow-lg">
                      <Zap size={48} />
                    </div>
                  ) : (
                    <div className="bg-red-500 text-white p-4 rounded-full shadow-lg">
                      <AlertCircle size={48} />
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
    </div>
  );
};
