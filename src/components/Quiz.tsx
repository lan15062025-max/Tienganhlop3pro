import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, Trophy, ArrowRight } from 'lucide-react';
import { updateWordProgress } from '../lib/progress';

interface QuizProps {
  words: Word[];
}

export const Quiz: React.FC<QuizProps> = ({ words }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentWord = words[currentIndex];

  const generateOptions = () => {
    const correct = currentWord.vietnamese;
    const others = words
      .filter(w => w.id !== currentWord.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(w => w.vietnamese);
    
    setOptions([...others, correct].sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    if (!showResult) {
      generateOptions();
      setSelectedOption(null);
      setIsCorrect(null);
    }
  }, [currentIndex, showResult]);

  const handleOptionClick = (option: string) => {
    if (selectedOption) return;
    
    setSelectedOption(option);
    const correct = option === currentWord.vietnamese;
    setIsCorrect(correct);
    updateWordProgress(currentWord.id, correct);
    
    if (correct) {
      setScore(s => s + 1);
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.8 },
        colors: ['#4ade80', '#22c55e']
      });
    }
  };

  const handleNext = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowResult(true);
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 }
      });
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-sky-400 text-center max-w-md mx-auto"
      >
        <Trophy size={80} className="text-yellow-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Kết quả học tập</h2>
        <p className="text-5xl font-black text-sky-600 mb-4">{score}/{words.length}</p>
        <p className="text-slate-600 mb-8 font-medium">
          {score === words.length ? 'Xuất sắc! Bạn là thiên tài!' : 'Khá lắm! Cố gắng thêm chút nữa nhé!'}
        </p>
        <button 
          onClick={restart}
          className="w-full bg-sky-500 hover:bg-sky-600 text-white py-4 rounded-2xl text-xl font-bold transition-all"
        >
          Làm lại bài tập
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto w-full p-4">
      <div className="mb-8 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
        <div className="text-slate-500 font-bold">Câu hỏi {currentIndex + 1}/{words.length}</div>
        <div className="h-3 w-48 bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-sky-400"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
          />
        </div>
      </div>

      <motion.div 
        key={currentIndex}
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl border-2 border-sky-100 mb-8 text-center"
      >
        <img 
          src={currentWord.image} 
          alt="Quiz" 
          className="w-48 h-48 object-cover rounded-2xl mx-auto mb-6 border-4 border-sky-50"
          referrerPolicy="no-referrer"
        />
        <h2 className="text-4xl font-black text-sky-600 mb-2">{currentWord.english}</h2>
        <p className="text-slate-400 font-medium">Nghĩa là gì nhỉ?</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleOptionClick(option)}
            disabled={!!selectedOption}
            className={`
              p-5 rounded-2xl text-xl font-bold transition-all flex items-center justify-between border-2
              ${!selectedOption ? 'bg-white border-slate-100 hover:border-sky-300 hover:bg-sky-50' : ''}
              ${selectedOption === option && isCorrect ? 'bg-green-100 border-green-500 text-green-700' : ''}
              ${selectedOption === option && !isCorrect ? 'bg-red-100 border-red-500 text-red-700' : ''}
              ${selectedOption && option === currentWord.vietnamese && !isCorrect ? 'bg-green-50 border-green-300 text-green-600' : ''}
              ${selectedOption && option !== currentWord.vietnamese && selectedOption !== option ? 'opacity-50 bg-slate-50 border-transparent' : ''}
            `}
          >
            {option}
            {selectedOption === option && isCorrect && <CheckCircle2 className="text-green-500" />}
            {selectedOption === option && !isCorrect && <XCircle className="text-red-500" />}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selectedOption && (
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            onClick={handleNext}
            className="mt-8 w-full bg-sky-600 text-white py-5 rounded-2xl text-2xl font-black shadow-lg flex items-center justify-center gap-3 hover:bg-sky-700 transition-all"
          >
            {currentIndex === words.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'} <ArrowRight size={28} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
