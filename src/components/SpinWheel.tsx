import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data';
import { playSound } from '../lib/sounds';
import { updateWordProgress } from '../lib/progress';
import { RotateCw, Trophy, Coins, CheckCircle2, XCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface SpinWheelProps {
  words: Word[];
  onComplete: (score: number, coins: number, exp: number) => void;
}

export const SpinWheel: React.FC<SpinWheelProps> = ({ words, onComplete }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedWord, setSelectedWord] = useState<Word | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [spinsLeft, setSpinsLeft] = useState(5);
  const [showResult, setShowResult] = useState(false);

  const spin = () => {
    if (isSpinning || spinsLeft <= 0) return;

    setIsSpinning(true);
    setSelectedWord(null);
    setIsCorrect(null);
    
    const extraRotation = 1800 + Math.random() * 360;
    const newRotation = rotation + extraRotation;
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const finalAngle = newRotation % 360;
      const index = Math.floor(((360 - finalAngle) % 360) / (360 / words.length));
      const word = words[index];
      setSelectedWord(word);
      
      const others = words
        .filter(w => w.id !== word.id)
        .map(w => w.vietnamese)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      setOptions([...others, word.vietnamese].sort(() => Math.random() - 0.5));
      
      setSpinsLeft(s => s - 1);
    }, 3000);
  };

  const handleAnswer = (option: string) => {
    if (isCorrect !== null) return;

    const correct = option === selectedWord?.vietnamese;
    setIsCorrect(correct);
    if (selectedWord) {
      updateWordProgress(selectedWord.id, correct);
    }

    if (correct) {
      setScore(s => s + 1);
      playSound('correct');
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
    } else {
      playSound('incorrect');
    }

    if (spinsLeft === 0) {
      setTimeout(() => {
        setShowResult(true);
        onComplete(score, score * 10, score * 15);
        playSound('win');
        confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
      }, 1500);
    }
  };

  if (showResult) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-indigo-400 text-center max-w-md mx-auto"
      >
        <Trophy size={80} className="text-indigo-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Vòng Quay May Mắn Xong!</h2>
        <div className="flex justify-center gap-8 my-6">
          <div>
            <p className="text-slate-400 font-bold text-xs uppercase">Đúng</p>
            <p className="text-4xl font-black text-slate-800">{score}</p>
          </div>
          <div>
            <p className="text-indigo-500 font-bold text-xs uppercase">Coins</p>
            <p className="text-4xl font-black text-indigo-500">+{score * 10}</p>
          </div>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-4 rounded-2xl text-xl font-bold transition-all shadow-lg"
        >
          Tiếp tục
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto w-full px-4 flex flex-col items-center">
      <div className="mb-8 flex justify-between items-center w-full bg-white p-4 rounded-2xl shadow-md border-2 border-indigo-100">
        <div className="text-indigo-600 font-black text-xl">Lượt quay: {spinsLeft}</div>
        <div className="text-slate-500 font-bold">Điểm: {score}</div>
      </div>

      <div className="relative mb-12">
        <motion.div
          animate={{ rotate: rotation }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="w-64 h-64 md:w-80 md:h-80 rounded-full border-8 border-indigo-500 shadow-2xl relative overflow-hidden bg-white"
        >
          {words.map((word, i) => (
            <div
              key={word.id}
              className="absolute top-0 left-1/2 w-1/2 h-1/2 origin-bottom-left"
              style={{
                transform: `rotate(${i * (360 / words.length)}deg) skewY(${90 - (360 / words.length)}deg)`,
                backgroundColor: i % 2 === 0 ? '#f8fafc' : '#e2e8f0'
              }}
            />
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 bg-indigo-500 rounded-full border-4 border-white shadow-lg z-10" />
          </div>
        </motion.div>
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-12 bg-red-500 clip-path-triangle z-20 shadow-lg" 
             style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }} />
      </div>

      {!selectedWord && !isSpinning && (
        <button
          onClick={spin}
          disabled={spinsLeft === 0}
          className="flex items-center gap-3 px-12 py-5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-3xl font-black text-2xl shadow-xl transition-all transform hover:scale-105 active:scale-95 disabled:bg-slate-300"
        >
          <RotateCw size={32} className={isSpinning ? 'animate-spin' : ''} />
          QUAY NGAY!
        </button>
      )}

      <AnimatePresence>
        {selectedWord && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border-4 border-indigo-50 text-center"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="mb-6"
            >
              <img 
                src={selectedWord.image} 
                alt="Selected" 
                className="w-32 h-32 object-cover rounded-2xl mx-auto border-4 border-indigo-100 shadow-sm"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            
            <h3 className="text-4xl font-black text-indigo-600 mb-6 uppercase tracking-tighter">
              {selectedWord.english}
            </h3>
            <p className="text-slate-500 font-bold mb-6 italic">Nghĩa là gì nhỉ?</p>
            
            <div className="grid grid-cols-2 gap-4">
              {options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  className={`p-4 rounded-2xl font-black text-lg transition-all border-4 ${
                    isCorrect !== null
                      ? option === selectedWord.vietnamese
                        ? 'bg-green-500 text-white border-green-600'
                        : option === option && isCorrect === false
                          ? 'bg-red-500 text-white border-red-600'
                          : 'bg-white text-slate-400 border-slate-100'
                      : 'bg-white text-slate-700 border-slate-100 hover:border-indigo-300 hover:bg-indigo-50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
