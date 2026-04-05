import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data';
import confetti from 'canvas-confetti';
import { Volume2, CheckCircle2, XCircle, Trophy, ArrowRight } from 'lucide-react';
import { playSound } from '../lib/sounds';
import { updateWordProgress } from '../lib/progress';

interface ListeningQuizProps {
  words: Word[];
  onComplete?: () => void;
}

export const ListeningQuiz: React.FC<ListeningQuizProps> = ({ words, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState<Word[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentWord = words[currentIndex];

  const speak = () => {
    const utterance = new SpeechSynthesisUtterance(currentWord.english);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  const generateOptions = () => {
    const others = words
      .filter(w => w.id !== currentWord.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    setOptions([...others, currentWord].sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    if (!showResult) {
      generateOptions();
      setSelectedId(null);
      setIsCorrect(null);
      // Auto speak after a short delay
      const timer = setTimeout(speak, 500);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, showResult]);

  const handleOptionClick = (word: Word) => {
    if (selectedId) return;
    
    setSelectedId(word.id);
    const correct = word.id === currentWord.id;
    setIsCorrect(correct);
    updateWordProgress(currentWord.id, correct);
    
    if (correct) {
      setScore(s => s + 1);
      playSound('correct');
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });
    } else {
      playSound('incorrect');
    }
  };

  const handleNext = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowResult(true);
      playSound('win');
      if (onComplete) onComplete();
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  };

  if (showResult) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-emerald-400 text-center max-w-md mx-auto"
      >
        <Trophy size={80} className="text-emerald-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Luyện nghe</h2>
        <p className="text-5xl font-black text-emerald-600 mb-4">{score}/{words.length}</p>
        <button 
          onClick={() => { setCurrentIndex(0); setScore(0); setShowResult(false); }}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-2xl text-xl font-bold transition-all"
        >
          Làm lại
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto w-full p-4">
      <div className="mb-8 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border-2 border-emerald-100">
        <div className="text-emerald-600 font-bold">Câu {currentIndex + 1}/{words.length}</div>
        <div className="text-slate-500 font-bold">Đúng: {score}</div>
      </div>

      <div className="flex flex-col items-center mb-12">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={speak}
          className="w-32 h-32 bg-emerald-500 text-white rounded-full shadow-xl flex items-center justify-center mb-4 border-8 border-emerald-100"
        >
          <Volume2 size={60} />
        </motion.button>
        <p className="text-emerald-600 font-black text-xl">Nghe và chọn hình đúng!</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {options.map((option) => (
          <motion.button
            key={option.id}
            whileHover={{ y: -5 }}
            onClick={() => handleOptionClick(option)}
            disabled={!!selectedId}
            className={`
              relative bg-white p-4 rounded-3xl shadow-lg border-4 transition-all overflow-hidden
              ${!selectedId ? 'border-transparent hover:border-emerald-300' : ''}
              ${selectedId === option.id && isCorrect ? 'border-green-500 bg-green-50' : ''}
              ${selectedId === option.id && !isCorrect ? 'border-red-500 bg-red-50' : ''}
              ${selectedId && option.id === currentWord.id && !isCorrect ? 'border-green-300' : ''}
            `}
          >
            <img 
              src={option.image} 
              alt="Option" 
              className="w-full aspect-square object-cover rounded-2xl mb-2"
              referrerPolicy="no-referrer"
            />
            {selectedId && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/20 backdrop-blur-[1px]">
                {option.id === currentWord.id ? (
                  <CheckCircle2 size={60} className="text-green-500 drop-shadow-lg" />
                ) : selectedId === option.id ? (
                  <XCircle size={60} className="text-red-500 drop-shadow-lg" />
                ) : null}
              </div>
            )}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && (
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            onClick={handleNext}
            className="mt-12 w-full bg-emerald-600 text-white py-5 rounded-2xl text-2xl font-black shadow-lg flex items-center justify-center gap-3 hover:bg-emerald-700 transition-all"
          >
            {currentIndex === words.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'} <ArrowRight size={28} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
