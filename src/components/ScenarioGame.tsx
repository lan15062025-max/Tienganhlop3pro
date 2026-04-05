import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data';
import { playSound } from '../lib/sounds';
import { CheckCircle2, XCircle, Trophy, ArrowRight, MessageCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ScenarioGameProps {
  words: Word[];
  onComplete?: (score: number, coins: number, exp: number) => void;
}

interface ScenarioQuestion {
  image: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

const SCENARIOS: ScenarioQuestion[] = [
  {
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&h=400&fit=crop',
    question: 'Where is the mother cooking?',
    options: ['In the living room', 'In the kitchen', 'In the garden', 'In the bedroom'],
    correctAnswer: 'In the kitchen',
    explanation: 'Mẹ đang nấu ăn trong phòng bếp (Kitchen).'
  },
  {
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&h=400&fit=crop',
    question: 'What are there in the garden?',
    options: ['There are cars', 'There are flowers', 'There are beds', 'There are TVs'],
    correctAnswer: 'There are flowers',
    explanation: 'Có rất nhiều hoa (flowers) trong vườn.'
  },
  {
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop',
    question: 'What do we do in the living room?',
    options: ['We sleep', 'We watch TV', 'We cook', 'We shower'],
    correctAnswer: 'We watch TV',
    explanation: 'Chúng ta xem TV ở phòng khách (Living room).'
  },
  {
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop',
    question: 'What are these?',
    options: ['They are hats', 'They are shoes', 'They are shirts', 'They are pants'],
    correctAnswer: 'They are shoes',
    explanation: 'Đây là những đôi giày (shoes).'
  },
  {
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop',
    question: 'What sport is this?',
    options: ['Basketball', 'Soccer', 'Tennis', 'Badminton'],
    correctAnswer: 'Soccer',
    explanation: 'Đây là môn bóng đá (Soccer).'
  }
];

export const ScenarioGame: React.FC<ScenarioGameProps> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = SCENARIOS[currentIndex];

  const handleOptionSelect = (option: string) => {
    if (isSubmitted) return;
    setSelectedOption(option);
  };

  const handleSubmit = () => {
    if (!selectedOption || isSubmitted) return;
    
    setIsSubmitted(true);
    if (selectedOption === currentQuestion.correctAnswer) {
      setScore(s => s + 1);
      playSound('correct');
      confetti({ particleCount: 50, spread: 40, origin: { y: 0.8 } });
    } else {
      playSound('incorrect');
    }
  };

  const handleNext = () => {
    if (currentIndex < SCENARIOS.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setShowResult(true);
      if (onComplete) onComplete(score, score * 20, score * 25);
      playSound('win');
      confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
    }
  };

  if (showResult) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-indigo-400 text-center max-w-md mx-auto"
      >
        <MessageCircle size={80} className="text-indigo-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Tình huống Xong!</h2>
        <p className="text-5xl font-black text-indigo-600 mb-4">{score}/{SCENARIOS.length}</p>
        <button 
          onClick={() => { setCurrentIndex(0); setScore(0); setShowResult(false); setSelectedOption(null); setIsSubmitted(false); }}
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-4 rounded-2xl text-xl font-bold transition-all shadow-lg"
        >
          Chơi lại
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto w-full px-4">
      <div className="mb-8 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border-2 border-indigo-100">
        <div className="text-indigo-600 font-black text-xl">Tình huống {currentIndex + 1}/{SCENARIOS.length}</div>
        <div className="text-slate-500 font-bold">Đúng: {score}</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <motion.div
          key={currentIndex}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-white p-4 rounded-3xl shadow-xl border-4 border-indigo-50 sticky top-24"
        >
          <img 
            src={currentQuestion.image} 
            alt="Scenario" 
            className="w-full aspect-video object-cover rounded-2xl shadow-inner mb-6"
            referrerPolicy="no-referrer"
          />
          <div className="p-6 bg-indigo-50 rounded-2xl border-2 border-indigo-100">
            <h3 className="text-2xl font-black text-slate-800 leading-tight">
              {currentQuestion.question}
            </h3>
          </div>
        </motion.div>

        <div className="flex flex-col gap-4">
          {currentQuestion.options.map((option) => (
            <button
              key={option}
              onClick={() => handleOptionSelect(option)}
              className={`p-6 rounded-2xl text-left font-black text-xl transition-all border-4 ${
                selectedOption === option
                  ? isSubmitted
                    ? option === currentQuestion.correctAnswer
                      ? 'bg-green-500 text-white border-green-600'
                      : 'bg-red-500 text-white border-red-600'
                    : 'bg-indigo-500 text-white border-indigo-600 shadow-lg scale-[1.02]'
                  : isSubmitted && option === currentQuestion.correctAnswer
                    ? 'bg-green-100 border-green-400 text-green-700'
                    : 'bg-white text-slate-700 border-slate-100 hover:border-indigo-200 hover:bg-indigo-50'
              }`}
            >
              {option}
            </button>
          ))}

          {!isSubmitted ? (
            <button
              disabled={!selectedOption}
              onClick={handleSubmit}
              className={`mt-4 py-5 rounded-2xl font-black text-2xl shadow-lg transition-all ${
                selectedOption 
                  ? 'bg-indigo-500 text-white hover:bg-indigo-600 active:scale-95' 
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Kiểm tra
            </button>
          ) : (
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className={`mt-4 p-8 rounded-3xl border-4 ${
                selectedOption === currentQuestion.correctAnswer 
                  ? 'bg-green-50 border-green-400 text-green-700' 
                  : 'bg-red-50 border-red-400 text-red-700'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                {selectedOption === currentQuestion.correctAnswer ? <CheckCircle2 size={40} /> : <XCircle size={40} />}
                <span className="text-3xl font-black">
                  {selectedOption === currentQuestion.correctAnswer ? 'Chính xác!' : 'Chưa đúng rồi!'}
                </span>
              </div>
              <p className="text-xl font-bold opacity-90 mb-6">{currentQuestion.explanation}</p>
              
              <button 
                onClick={handleNext}
                className={`w-full py-5 rounded-2xl font-black text-xl text-white transition-all flex items-center justify-center gap-2 shadow-md ${
                  selectedOption === currentQuestion.correctAnswer ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
                }`}
              >
                {currentIndex === SCENARIOS.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'} <ArrowRight size={28} />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
