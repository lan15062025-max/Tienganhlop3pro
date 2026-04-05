import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, Trophy, ArrowRight, Undo2, LayoutList } from 'lucide-react';
import { playSound } from '../lib/sounds';

interface SentenceBuilderProps {
  words: Word[];
  onComplete?: () => void;
}

export const SentenceBuilder: React.FC<SentenceBuilderProps> = ({ words, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scrambledWords, setScrambledWords] = useState<string[]>([]);
  const [userSentence, setUserSentence] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentWord = words[currentIndex];
  const targetSentence = currentWord.sentence;

  useEffect(() => {
    if (!showResult) {
      // Split sentence into words, removing punctuation for simplicity in matching
      const cleanWords = targetSentence.replace(/[.?!]/g, '').split(' ');
      let shuffled = [...cleanWords].sort(() => Math.random() - 0.5);
      
      // Ensure it's actually scrambled
      while (shuffled.join(' ') === cleanWords.join(' ') && cleanWords.length > 1) {
        shuffled = [...cleanWords].sort(() => Math.random() - 0.5);
      }
      
      setScrambledWords(shuffled);
      setUserSentence([]);
      setIsSubmitted(false);
      setIsCorrect(null);
    }
  }, [currentIndex, showResult]);

  const handleWordClick = (word: string, index: number) => {
    if (isSubmitted) return;
    setUserSentence([...userSentence, word]);
    const newScrambled = [...scrambledWords];
    newScrambled.splice(index, 1);
    setScrambledWords(newScrambled);
  };

  const handleUndo = () => {
    if (isSubmitted || userSentence.length === 0) return;
    const lastWord = userSentence[userSentence.length - 1];
    setUserSentence(userSentence.slice(0, -1));
    setScrambledWords([...scrambledWords, lastWord]);
  };

  const checkAnswer = () => {
    const cleanTarget = targetSentence.replace(/[.?!]/g, '').toLowerCase();
    const cleanUser = userSentence.join(' ').toLowerCase();
    
    const correct = cleanUser === cleanTarget;
    setIsCorrect(correct);
    setIsSubmitted(true);
    
    if (correct) {
      setScore(s => s + 1);
      playSound('correct');
      confetti({
        particleCount: 100,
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
        className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-orange-400 text-center max-w-md mx-auto"
      >
        <Trophy size={80} className="text-orange-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Sắp xếp câu</h2>
        <p className="text-5xl font-black text-orange-600 mb-4">{score}/{words.length}</p>
        <button 
          onClick={() => { setCurrentIndex(0); setScore(0); setShowResult(false); }}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl text-xl font-bold transition-all"
        >
          Làm lại
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto w-full p-4">
      <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border-2 border-orange-100">
        <div className="text-orange-600 font-bold">Câu {currentIndex + 1}/{words.length}</div>
        <div className="text-slate-500 font-bold">Đúng: {score}</div>
      </div>

      <motion.div 
        key={currentIndex}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl border-2 border-orange-50 mb-6"
      >
        <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
          <img 
            src={currentWord.image} 
            alt="Hint" 
            className="w-32 h-32 object-cover rounded-2xl border-4 border-orange-50 shadow-sm"
            referrerPolicy="no-referrer"
          />
          <div className="text-center md:text-left">
            <p className="text-2xl font-black text-slate-800 mb-1">{currentWord.vietnamese}</p>
            <p className="text-slate-500 font-medium italic">"{currentWord.sentence}"</p>
          </div>
        </div>
        
        {/* User Sentence Area */}
        <div className="flex flex-wrap justify-center gap-2 min-h-[80px] mb-8 p-6 bg-orange-50/50 rounded-2xl border-2 border-dashed border-orange-200">
          <AnimatePresence>
            {userSentence.map((word, idx) => (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                key={`${word}-${idx}`}
                className={`px-4 py-2 rounded-xl text-xl font-bold shadow-sm
                  ${isSubmitted 
                    ? (isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white') 
                    : 'bg-white text-orange-600 border-2 border-orange-200'}`}
              >
                {word}
              </motion.div>
            ))}
          </AnimatePresence>
          {userSentence.length === 0 && !isSubmitted && (
            <div className="flex items-center gap-2 text-orange-300 font-bold self-center italic">
              <LayoutList size={20} />
              Chạm vào các từ bên dưới để xếp câu...
            </div>
          )}
        </div>

        {/* Scrambled Words */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <AnimatePresence>
            {scrambledWords.map((word, idx) => (
              <motion.button
                key={`${word}-${idx}`}
                layout
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleWordClick(word, idx)}
                disabled={isSubmitted}
                className="px-5 py-3 bg-orange-500 text-white rounded-xl text-lg font-bold shadow-md hover:bg-orange-600 transition-colors disabled:opacity-50"
              >
                {word}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={handleUndo}
            disabled={isSubmitted || userSentence.length === 0}
            className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all disabled:opacity-30"
          >
            <Undo2 size={20} /> Quay lại
          </button>
          <button 
            onClick={checkAnswer}
            disabled={isSubmitted || scrambledWords.length > 0}
            className="flex-[2] bg-orange-500 text-white py-4 rounded-2xl font-bold text-xl shadow-lg hover:bg-orange-600 transition-all disabled:opacity-50"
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
            <span className="text-2xl font-black">{isCorrect ? 'Giỏi lắm!' : 'Chưa đúng rồi!'}</span>
          </div>
          {!isCorrect && (
            <div className="mt-2">
              <p className="text-lg font-bold">Đáp án đúng:</p>
              <p className="text-xl font-black underline">{targetSentence}</p>
            </div>
          )}
          
          <button 
            onClick={handleNext}
            className={`mt-6 px-10 py-4 rounded-2xl font-black text-white transition-all flex items-center gap-2 mx-auto shadow-lg ${
              isCorrect ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
            }`}
          >
            {currentIndex === words.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'} <ArrowRight size={24} />
          </button>
        </motion.div>
      )}
    </div>
  );
};
