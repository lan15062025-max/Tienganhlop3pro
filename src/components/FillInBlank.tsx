import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, Trophy, ArrowRight, RefreshCw } from 'lucide-react';
import { playSound } from '../lib/sounds';
import { updateWordProgress } from '../lib/progress';

interface FillInBlankProps {
  words: Word[];
  onComplete?: () => void;
}

export const FillInBlank: React.FC<FillInBlankProps> = ({ words, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [scrambledLetters, setScrambledLetters] = useState<string[]>([]);

  const currentWord = words[currentIndex];

  useEffect(() => {
    if (!showResult) {
      setUserInput('');
      setIsSubmitted(false);
      setIsCorrect(null);
      // Generate scrambled letters including the target word's letters
      const letters = currentWord.english.toLowerCase().split('');
      const randomLetters = 'abcdefghijklmnopqrstuvwxyz'.split('').sort(() => Math.random() - 0.5).slice(0, 4);
      setScrambledLetters([...letters, ...randomLetters].sort(() => Math.random() - 0.5));
    }
  }, [currentIndex, showResult]);

  const handleSubmit = () => {
    if (isSubmitted) return;
    
    const correct = userInput.toLowerCase().trim() === currentWord.english.toLowerCase();
    setIsCorrect(correct);
    setIsSubmitted(true);
    updateWordProgress(currentWord.id, correct);
    
    if (correct) {
      setScore(s => s + 1);
      playSound('correct');
      confetti({
        particleCount: 60,
        spread: 60,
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
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  };

  const addLetter = (letter: string) => {
    if (isSubmitted) return;
    setUserInput(prev => prev + letter);
  };

  const clearInput = () => {
    if (isSubmitted) return;
    setUserInput('');
  };

  if (showResult) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-amber-400 text-center max-w-md mx-auto"
      >
        <Trophy size={80} className="text-amber-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Hoàn thành thử thách!</h2>
        <p className="text-5xl font-black text-amber-600 mb-4">{score}/{words.length}</p>
        <button 
          onClick={() => { setCurrentIndex(0); setScore(0); setShowResult(false); }}
          className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl text-xl font-bold transition-all"
        >
          Chơi lại từ đầu
        </button>
      </motion.div>
    );
  }

  const escapedWord = currentWord.english.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(^|[^a-zA-Z0-9-])${escapedWord}([^a-zA-Z0-9-]|$)`, 'gi');
  const displaySentence = currentWord.sentence.replace(regex, (match, p1, p2) => `${p1}___${p2}`);
  const sentenceParts = displaySentence.split('___');

  return (
    <div className="max-w-2xl mx-auto w-full p-4">
      <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border-2 border-amber-100">
        <div className="text-amber-600 font-bold">Câu {currentIndex + 1}/{words.length}</div>
        <div className="text-slate-500 font-bold">Điểm: {score}</div>
      </div>

      <motion.div 
        key={currentIndex}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl border-2 border-amber-50 mb-6 text-center"
      >
        <img 
          src={currentWord.image} 
          alt="Hint" 
          className="w-40 h-40 object-cover rounded-2xl mx-auto mb-6 border-4 border-amber-50"
          referrerPolicy="no-referrer"
        />
        
        <div className="text-2xl md:text-3xl font-bold text-slate-700 leading-relaxed mb-4">
          {sentenceParts[0]}
          <span className={`inline-block min-w-[120px] border-b-4 mx-2 px-2 pb-1 transition-colors ${
            isSubmitted ? (isCorrect ? 'text-green-500 border-green-500' : 'text-red-500 border-red-500') : 'text-amber-600 border-amber-300'
          }`}>
            {userInput || '...'}
          </span>
          {sentenceParts[1]}
        </div>
        
        <p className="text-slate-400 italic font-medium">({currentWord.vietnamese})</p>
      </motion.div>

      {!isSubmitted ? (
        <div className="space-y-6">
          <div className="flex flex-wrap justify-center gap-2">
            {scrambledLetters.map((letter, idx) => (
              <button
                key={idx}
                onClick={() => addLetter(letter)}
                className="w-12 h-12 bg-white border-2 border-amber-200 rounded-xl text-xl font-bold text-amber-700 hover:bg-amber-50 hover:border-amber-400 transition-all active:scale-90"
              >
                {letter}
              </button>
            ))}
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={clearInput}
              className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all"
            >
              <RefreshCw size={20} /> Xóa
            </button>
            <button 
              onClick={handleSubmit}
              disabled={!userInput}
              className="flex-[2] bg-amber-500 text-white py-4 rounded-2xl font-bold text-xl shadow-lg hover:bg-amber-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Kiểm tra
            </button>
          </div>
        </div>
      ) : (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`p-6 rounded-3xl border-4 text-center ${
            isCorrect ? 'bg-green-50 border-green-400 text-green-700' : 'bg-red-50 border-red-400 text-red-700'
          }`}
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            {isCorrect ? <CheckCircle2 size={32} /> : <XCircle size={32} />}
            <span className="text-2xl font-black">{isCorrect ? 'Chính xác!' : 'Chưa đúng rồi!'}</span>
          </div>
          {!isCorrect && <p className="text-lg font-bold">Đáp án đúng là: <span className="underline">{currentWord.english}</span></p>}
          
          <button 
            onClick={handleNext}
            className={`mt-4 px-8 py-3 rounded-xl font-bold text-white transition-all flex items-center gap-2 mx-auto ${
              isCorrect ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
            }`}
          >
            {currentIndex === words.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'} <ArrowRight size={20} />
          </button>
        </motion.div>
      )}
    </div>
  );
};
