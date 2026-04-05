import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data';
import { RotateCcw } from 'lucide-react';

interface FlashcardProps {
  word: Word;
}

export const Flashcard: React.FC<FlashcardProps> = ({ word }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative w-64 h-80 cursor-pointer perspective-1000 group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative transition-all duration-500"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front Side (English) */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-white rounded-3xl shadow-xl border-4 border-sky-400 flex flex-col items-center justify-center p-6">
          <img 
            src={word.image} 
            alt={word.english} 
            className="w-32 h-32 object-cover rounded-2xl mb-4 border-2 border-sky-100"
            referrerPolicy="no-referrer"
          />
          <h3 className="text-3xl font-bold text-sky-600 mb-2">{word.english}</h3>
          <p className="text-slate-400 text-sm flex items-center gap-1">
            <RotateCcw size={14} /> Chạm để lật
          </p>
        </div>

        {/* Back Side (Vietnamese) */}
        <div 
          className="absolute inset-0 w-full h-full backface-hidden bg-amber-100 rounded-3xl shadow-xl border-4 border-amber-400 flex flex-col items-center justify-center p-6"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <h3 className="text-3xl font-bold text-amber-600 mb-4">{word.vietnamese}</h3>
          <div className="w-16 h-1 bg-amber-300 rounded-full mb-4"></div>
          <p className="text-amber-700 font-medium text-lg italic">"{word.english}"</p>
        </div>
      </motion.div>
    </div>
  );
};
