import React, { useState, useEffect } from 'react';
import { motion, Reorder, AnimatePresence } from 'motion/react';
import { Word } from '../data';
import { playSound } from '../lib/sounds';
import { updateWordProgress } from '../lib/progress';
import { Trophy, ArrowRight, CheckCircle2, XCircle, ListOrdered } from 'lucide-react';
import confetti from 'canvas-confetti';

interface SequenceGameProps {
  words: Word[];
  onComplete?: (score: number, coins: number, exp: number) => void;
}

export const SequenceGame: React.FC<SequenceGameProps> = ({ words, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [items, setItems] = useState<Word[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const initLevel = () => {
    // Pick 4 random words
    const selected = [...words].sort(() => Math.random() - 0.5).slice(0, 4);
    // Scramble them
    let shuffled = [...selected].sort(() => Math.random() - 0.5);
    
    // Ensure it's not already correct (alphabetical order)
    const correctOrder = [...selected].sort((a, b) => a.english.localeCompare(b.english));
    while (shuffled.map(w => w.id).join(',') === correctOrder.map(w => w.id).join(',') && selected.length > 1) {
      shuffled = [...selected].sort(() => Math.random() - 0.5);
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
    const correctOrder = [...items].sort((a, b) => a.english.localeCompare(b.english));
    const isOrderedCorrectly = items.map(w => w.id).join(',') === correctOrder.map(w => w.id).join(',');
    
    setIsCorrect(isOrderedCorrectly);
    setIsSubmitted(true);
    
    // Update progress for all words in the sequence
    items.forEach(word => {
      updateWordProgress(word.id, isOrderedCorrectly);
    });
    
    if (isOrderedCorrectly) {
      setScore(s => s + 1);
      playSound('correct');
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.7 } });
    } else {
      playSound('incorrect');
    }
  };

  const handleNext = () => {
    if (currentIndex < 4) { // Play 5 rounds
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowResult(true);
      if (onComplete) onComplete(score, score * 15, score * 20);
      playSound('win');
      confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
    }
  };

  if (showResult) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-blue-400 text-center max-w-md mx-auto"
      >
        <ListOrdered size={80} className="text-blue-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Sắp xếp thứ tự Xong!</h2>
        <p className="text-5xl font-black text-blue-600 mb-4">{score}/5</p>
        <button 
          onClick={() => { setCurrentIndex(0); setScore(0); setShowResult(false); }}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 rounded-2xl text-xl font-bold transition-all shadow-lg"
        >
          Chơi lại
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto w-full p-4">
      <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border-2 border-blue-100">
        <div className="text-blue-600 font-black text-xl">Vòng {currentIndex + 1}/5</div>
        <div className="text-slate-500 font-bold">Đúng: {score}</div>
      </div>

      <motion.div 
        key={currentIndex}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl border-2 border-blue-50 mb-6 text-center"
      >
        <h3 className="text-2xl font-black text-slate-800 mb-2">Sắp xếp theo bảng chữ cái (A-Z)</h3>
        <p className="text-slate-500 font-medium mb-8 italic">Kéo thả các thẻ để sắp xếp đúng thứ tự nhé!</p>

        <div className="bg-blue-50/50 p-6 rounded-3xl border-2 border-dashed border-blue-200 mb-8">
          <Reorder.Group 
            axis="y" 
            values={items} 
            onReorder={setItems}
            className="flex flex-col gap-3"
          >
            {items.map((word) => (
              <Reorder.Item
                key={word.id}
                value={word}
                disabled={isSubmitted}
                className={`
                  flex items-center gap-6 p-5 rounded-3xl shadow-md cursor-grab active:cursor-grabbing select-none transition-all
                  ${isSubmitted 
                    ? (isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white') 
                    : 'bg-white text-blue-600 border-2 border-blue-100 hover:border-blue-300'}
                `}
              >
                <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border-4 border-blue-50 shadow-sm">
                  <img src={word.image} alt={word.english} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <span className="text-2xl font-black uppercase tracking-tight flex-1 text-left">{word.english}</span>
                <ListOrdered size={28} className="opacity-30" />
              </Reorder.Item>
            ))}
          </Reorder.Group>
        </div>

        {!isSubmitted ? (
          <button 
            onClick={checkAnswer}
            className="w-full bg-blue-500 text-white py-5 rounded-2xl font-black text-2xl shadow-lg hover:bg-blue-600 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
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
              <span className="text-2xl font-black">{isCorrect ? 'Chính xác!' : 'Chưa đúng rồi!'}</span>
            </div>
            {!isCorrect && (
              <div className="mt-4">
                <p className="text-lg font-bold mb-3">Thứ tự đúng là:</p>
                <div className="flex flex-wrap justify-center gap-3">
                  {[...items].sort((a, b) => a.english.localeCompare(b.english)).map(w => (
                    <div key={w.id} className="flex flex-col items-center gap-1">
                      <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-green-200">
                        <img src={w.image} alt={w.english} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <span className="text-xs font-black uppercase">{w.english}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <button 
              onClick={handleNext}
              className={`mt-6 px-10 py-4 rounded-xl font-black text-white transition-all flex items-center gap-2 mx-auto shadow-md ${
                isCorrect ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
              }`}
            >
              {currentIndex === 4 ? 'Xem kết quả' : 'Vòng tiếp theo'} <ArrowRight size={24} />
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
