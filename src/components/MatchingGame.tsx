import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Word } from '../data';
import confetti from 'canvas-confetti';
import { Trophy, RefreshCw } from 'lucide-react';
import { playSound } from '../lib/sounds';
import { updateWordProgress } from '../lib/progress';

interface Card {
  id: number;
  wordId: string;
  content: string;
  image?: string;
  type: 'english' | 'image';
  isFlipped: boolean;
  isMatched: boolean;
}

interface MatchingGameProps {
  words: Word[];
  onComplete?: () => void;
}

export const MatchingGame: React.FC<MatchingGameProps> = ({ words, onComplete }) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const initGame = () => {
    const gameWords = [...words].sort(() => Math.random() - 0.5).slice(0, 6);
    const initialCards: Card[] = [];
    
    gameWords.forEach((word) => {
      initialCards.push({
        id: initialCards.length,
        wordId: word.id,
        content: word.english,
        type: 'english',
        isFlipped: false,
        isMatched: false
      });
      initialCards.push({
        id: initialCards.length,
        wordId: word.id,
        content: word.english,
        image: word.image,
        type: 'image',
        isFlipped: false,
        isMatched: false
      });
    });

    setCards(initialCards.sort(() => Math.random() - 0.5).map((card, idx) => ({ ...card, id: idx })));
    setFlippedCards([]);
    setMoves(0);
    setIsWon(false);
  };

  useEffect(() => {
    initGame();
  }, [words]);

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2 || cards[id].isFlipped || cards[id].isMatched) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [firstId, secondId] = newFlipped;
      
      if (cards[firstId].wordId === cards[secondId].wordId) {
        // Match!
        playSound('correct');
        updateWordProgress(cards[firstId].wordId, true);
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[firstId].isMatched = true;
          matchedCards[secondId].isMatched = true;
          setCards(matchedCards);
          setFlippedCards([]);
          
          if (matchedCards.every(c => c.isMatched)) {
            setIsWon(true);
            playSound('win');
            if (onComplete) onComplete();
            confetti({
              particleCount: 150,
              spread: 70,
              origin: { y: 0.6 }
            });
          }
        }, 500);
      } else {
        // No match
        playSound('incorrect');
        updateWordProgress(cards[firstId].wordId, false);
        updateWordProgress(cards[secondId].wordId, false);
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[firstId].isFlipped = false;
          resetCards[secondId].isFlipped = false;
          setCards(resetCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto p-4">
      <div className="flex justify-between w-full mb-6 items-center bg-white p-4 rounded-2xl shadow-sm border-2 border-sky-100">
        <div className="text-xl font-bold text-sky-600">Lượt đi: {moves}</div>
        <button 
          onClick={initGame}
          className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-xl transition-colors font-bold"
        >
          <RefreshCw size={20} /> Chơi lại
        </button>
      </div>

      {isWon ? (
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-3xl shadow-2xl border-4 border-yellow-400 text-center flex flex-col items-center"
        >
          <Trophy size={80} className="text-yellow-500 mb-4 animate-bounce" />
          <h2 className="text-4xl font-bold text-slate-800 mb-2">Tuyệt vời!</h2>
          <p className="text-xl text-slate-600 mb-6">Bạn đã hoàn thành trong {moves} lượt!</p>
          <button 
            onClick={initGame}
            className="bg-yellow-400 hover:bg-yellow-500 text-yellow-900 px-8 py-3 rounded-2xl text-xl font-bold transition-transform hover:scale-105"
          >
            Chơi ván mới
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-3 md:grid-cols-4 gap-4 w-full">
          {cards.map((card) => (
            <motion.div
              key={card.id}
              whileHover={{ scale: card.isMatched ? 1 : 1.05 }}
              whileTap={{ scale: card.isMatched ? 1 : 0.95 }}
              onClick={() => handleCardClick(card.id)}
              className={`
                aspect-square cursor-pointer rounded-2xl flex items-center justify-center p-2 text-center font-bold text-sm md:text-lg transition-all duration-300
                ${card.isFlipped || card.isMatched 
                  ? (card.type === 'english' ? 'bg-sky-100 text-sky-700 border-2 border-sky-300' : 'bg-amber-100 text-amber-700 border-2 border-amber-300') 
                  : 'bg-white shadow-md border-2 border-slate-100 hover:border-sky-200'}
                ${card.isMatched ? 'opacity-40 grayscale-50' : ''}
              `}
            >
              {(card.isFlipped || card.isMatched) ? (
                card.type === 'image' ? (
                  <img 
                    src={card.image} 
                    alt="Card" 
                    className="w-full h-full object-cover rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  card.content
                )
              ) : (
                <div className="text-3xl text-slate-300">?</div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
