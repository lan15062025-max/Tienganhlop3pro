import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, Trophy, ArrowRight, RefreshCw, Undo2 } from 'lucide-react';
import { playSound } from '../lib/sounds';
import { updateWordProgress } from '../lib/progress';

interface WordScrambleProps {
  words: Word[];
  onComplete?: () => void;
}

export const WordScramble: React.FC<WordScrambleProps> = ({ words, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scrambled, setScrambled] = useState<string[]>([]);
  const [answer, setAnswer] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentWord = words[currentIndex];

  useEffect(() => {
    if (!showResult) {
      const letters = currentWord.english.toUpperCase().split('');
      let shuffled = [...letters].sort(() => Math.random() - 0.5);
      // Ensure it's actually scrambled
      while (shuffled.join('') === letters.join('') && letters.length > 1) {
        shuffled = [...letters].sort(() => Math.random() - 0.5);
      }
      setScrambled(shuffled);
      setAnswer([]);
      setIsSubmitted(false);
      setIsCorrect(null);
    }
  }, [currentIndex, showResult]);

  const handleLetterClick = (letter: string, index: number) => {
    if (isSubmitted) return;
    setAnswer([...answer, letter]);
    const newScrambled = [...scrambled];
    newScrambled.splice(index, 1);
    setScrambled(newScrambled);
  };

  const handleUndo = () => {
    if (isSubmitted || answer.length === 0) return;
    const lastLetter = answer[answer.length - 1];
    setAnswer(answer.slice(0, -1));
    setScrambled([...scrambled, lastLetter]);
  };

  const checkAnswer = () => {
    const finalAnswer = answer.join('');
    const correct = finalAnswer === currentWord.english.toUpperCase();
    setIsCorrect(correct);
    setIsSubmitted(true);
    updateWordProgress(currentWord.id, correct);
    
    if (correct) {
      setScore(s => s + 1);
      playSound('correct');
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 }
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
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 }
      });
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
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Sắp xếp chữ cái</h2>
        <p className="text-5xl font-black text-indigo-600 mb-4">{score}/{words.length}</p>
        <button 
          onClick={() => { setCurrentIndex(0); setScore(0); setShowResult(false); }}
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-4 rounded-2xl text-xl font-bold transition-all"
        >
          Làm lại
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto w-full p-4">
      <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border-2 border-indigo-100">
        <div className="text-indigo-600 font-bold">Từ {currentIndex + 1}/{words.length}</div>
        <div className="text-slate-500 font-bold">Điểm: {score}</div>
      </div>

      <motion.div 
        key={currentIndex}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl border-2 border-indigo-50 mb-6 text-center"
      >
        <img 
          src={currentWord.image} 
          alt="Hint" 
          className="w-40 h-40 object-cover rounded-2xl mx-auto mb-4 border-4 border-indigo-50"
          referrerPolicy="no-referrer"
        />
        <p className="text-slate-400 font-bold mb-6">({currentWord.vietnamese})</p>
        
        {/* Answer Area */}
        <div className="flex flex-wrap justify-center gap-2 min-h-[60px] mb-8 p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
          {answer.map((letter, idx) => (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              key={idx}
              className={`w-12 h-12 flex items-center justify-center rounded-xl text-2xl font-black shadow-sm
                ${isSubmitted 
                  ? (isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white') 
                  : 'bg-white text-indigo-600 border-2 border-indigo-200'}`}
            >
              {letter}
            </motion.div>
          ))}
          {answer.length === 0 && !isSubmitted && <span className="text-slate-300 self-center font-bold">Ghép chữ vào đây...</span>}
        </div>

        {/* Scrambled Letters */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <AnimatePresence>
            {scrambled.map((letter, idx) => (
              <motion.button
                key={`${letter}-${idx}`}
                layout
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleLetterClick(letter, idx)}
                disabled={isSubmitted}
                className="w-12 h-12 bg-indigo-500 text-white rounded-xl text-2xl font-black shadow-md hover:bg-indigo-600 transition-colors disabled:opacity-50"
              >
                {letter}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={handleUndo}
            disabled={isSubmitted || answer.length === 0}
            className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all disabled:opacity-30"
          >
            <Undo2 size={20} /> Quay lại
          </button>
          <button 
            onClick={checkAnswer}
            disabled={isSubmitted || scrambled.length > 0}
            className="flex-[2] bg-indigo-500 text-white py-4 rounded-2xl font-bold text-xl shadow-lg hover:bg-indigo-600 transition-all disabled:opacity-50"
          >
            Kiểm tra
          </button>
        </div>
      </motion.div>

      {isSubmitted && (
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`p-6 rounded-3xl border-4 text-center ${
            isCorrect ? 'bg-green-50 border-green-400 text-green-700' : 'bg-red-50 border-red-400 text-red-700'
          }`}
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            {isCorrect ? <CheckCircle2 size={32} /> : <XCircle size={32} />}
            <span className="text-2xl font-black">{isCorrect ? 'Tuyệt vời!' : 'Sai rồi!'}</span>
          </div>
          {!isCorrect && <p className="text-lg font-bold">Đáp án đúng: <span className="underline">{currentWord.english.toUpperCase()}</span></p>}
          
          <button 
            onClick={handleNext}
            className={`mt-4 px-8 py-3 rounded-xl font-bold text-white transition-all flex items-center gap-2 mx-auto ${
              isCorrect ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
            }`}
          >
            {currentIndex === words.length - 1 ? 'Xem kết quả' : 'Từ tiếp theo'} <ArrowRight size={20} />
          </button>
        </motion.div>
      )}
    </div>
  );
};
