import React, { useState, useEffect } from 'react';
import { motion, Reorder, AnimatePresence } from 'motion/react';
import { Word } from '../data';
import confetti from 'canvas-confetti';
import { playSound } from '../lib/sounds';
import { Trophy, ArrowRight, HelpCircle, CheckCircle2, XCircle } from 'lucide-react';

interface LetterScrambleProps {
  words: Word[];
  onComplete?: () => void;
}

interface ScrambledLetter {
  id: string;
  char: string;
}

export const LetterScramble: React.FC<LetterScrambleProps> = ({ words, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [items, setItems] = useState<ScrambledLetter[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentWord = words[currentIndex];

  const initLevel = () => {
    const letters = currentWord.english.toUpperCase().split('').map((char, index) => ({
      id: `${char}-${index}-${Math.random()}`,
      char
    }));
    
    let shuffled = [...letters].sort(() => Math.random() - 0.5);
    // Ensure it's not already correct
    while (shuffled.map(l => l.char).join('') === currentWord.english.toUpperCase() && letters.length > 1) {
      shuffled = [...letters].sort(() => Math.random() - 0.5);
    }
    
    setItems(shuffled);
    setIsSubmitted(false);
    setIsCorrect(null);
  };

  useEffect(() => {
    if (!showResult) {
      initLevel();
    }
  }, [currentIndex, showResult]);

  const checkAnswer = () => {
    const result = items.map(item => item.char).join('');
    const correct = result === currentWord.english.toUpperCase();
    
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
        className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-purple-400 text-center max-w-md mx-auto"
      >
        <Trophy size={80} className="text-purple-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Thử thách hoàn tất!</h2>
        <p className="text-5xl font-black text-purple-600 mb-4">{score}/{words.length}</p>
        <button 
          onClick={() => { setCurrentIndex(0); setScore(0); setShowResult(false); }}
          className="w-full bg-purple-500 hover:bg-purple-600 text-white py-4 rounded-2xl text-xl font-bold transition-all"
        >
          Chơi lại
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto w-full p-4">
      <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border-2 border-purple-100">
        <div className="text-purple-600 font-bold">Từ {currentIndex + 1}/{words.length}</div>
        <div className="text-slate-500 font-bold">Đúng: {score}</div>
      </div>

      <motion.div 
        key={currentIndex}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl border-2 border-purple-50 mb-6 text-center"
      >
        <div className="relative inline-block mb-8">
          <img 
            src={currentWord.image} 
            alt="Hint" 
            className="w-40 h-40 object-cover rounded-3xl border-4 border-purple-100 shadow-lg"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-3 -right-3 bg-purple-500 text-white p-2 rounded-xl shadow-md">
            <HelpCircle size={24} />
          </div>
        </div>

        <p className="text-2xl font-black text-slate-700 mb-8 uppercase tracking-wide">
          {currentWord.vietnamese}
        </p>

        <div className="bg-slate-50 p-8 rounded-3xl border-2 border-dashed border-slate-200 mb-8">
          <Reorder.Group 
            axis="x" 
            values={items} 
            onReorder={setItems}
            className="flex flex-wrap justify-center gap-3"
          >
            {items.map((item) => (
              <Reorder.Item
                key={item.id}
                value={item}
                disabled={isSubmitted}
                className={`
                  w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-2xl text-2xl md:text-3xl font-black shadow-md cursor-grab active:cursor-grabbing select-none transition-colors
                  ${isSubmitted 
                    ? (isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white') 
                    : 'bg-white text-purple-600 border-2 border-purple-200 hover:border-purple-400'}
                `}
              >
                {item.char}
              </Reorder.Item>
            ))}
          </Reorder.Group>
          <p className="mt-4 text-slate-400 font-bold text-sm italic">
            {isSubmitted ? 'Kết quả của bạn' : 'Kéo thả các chữ cái để sắp xếp!'}
          </p>
        </div>

        {!isSubmitted ? (
          <button 
            onClick={checkAnswer}
            className="w-full bg-purple-500 text-white py-5 rounded-2xl font-black text-2xl shadow-lg hover:bg-purple-600 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Kiểm tra
          </button>
        ) : (
          <motion.div 
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={`p-6 rounded-2xl border-4 ${
              isCorrect ? 'bg-green-50 border-green-400 text-green-700' : 'bg-red-50 border-red-400 text-red-700'
            }`}
          >
            <div className="flex items-center justify-center gap-3 mb-2">
              {isCorrect ? <CheckCircle2 size={32} /> : <XCircle size={32} />}
              <span className="text-2xl font-black">{isCorrect ? 'Chính xác!' : 'Chưa đúng!'}</span>
            </div>
            {!isCorrect && (
              <p className="text-lg font-bold">
                Đáp án đúng: <span className="underline decoration-2 underline-offset-4">{currentWord.english.toUpperCase()}</span>
              </p>
            )}
            
            <button 
              onClick={handleNext}
              className={`mt-6 px-10 py-4 rounded-xl font-black text-white transition-all flex items-center gap-2 mx-auto shadow-md ${
                isCorrect ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
              }`}
            >
              {currentIndex === words.length - 1 ? 'Xem kết quả' : 'Từ tiếp theo'} <ArrowRight size={24} />
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
