import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data';
import { playSound } from '../lib/sounds';
import { updateWordProgress } from '../lib/progress';
import { CheckCircle2, XCircle, Trophy, ArrowRight, Search } from 'lucide-react';
import confetti from 'canvas-confetti';

interface FindMistakeProps {
  words: Word[];
  onComplete?: (score: number, coins: number, exp: number) => void;
}

interface MistakeQuestion {
  word: Word;
  sentence: string;
  wrongWord: string;
  correctWord: string;
  options: string[];
}

export const FindMistake: React.FC<FindMistakeProps> = ({ words, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [questions, setQuestions] = useState<MistakeQuestion[]>([]);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const generatedQuestions = words.map(word => {
      const sentence = word.sentence;
      const wordsInSentence = sentence.replace(/[.?!]/g, '').split(' ');
      
      // Find the target word in the sentence
      const targetIndex = wordsInSentence.findIndex(w => 
        w.toLowerCase() === word.english.toLowerCase()
      );

      if (targetIndex === -1) {
        // Fallback if sentence doesn't contain the word exactly
        return {
          word,
          sentence: `This is a ${word.english}.`,
          wrongWord: word.english,
          correctWord: word.english,
          options: [word.english]
        };
      }

      // Create a wrong version
      const otherWords = words.filter(w => w.id !== word.id);
      const wrongWord = otherWords[Math.floor(Math.random() * otherWords.length)].english;
      
      const wrongSentence = [...wordsInSentence];
      wrongSentence[targetIndex] = wrongWord;

      return {
        word,
        sentence: wrongSentence.join(' ') + '.',
        wrongWord: wrongWord,
        correctWord: word.english,
        options: [wrongWord, word.english].sort(() => Math.random() - 0.5)
      };
    }).sort(() => Math.random() - 0.5);

    setQuestions(generatedQuestions);
  }, [words]);

  const currentQuestion = questions[currentIndex];

  const handleWordClick = (clickedWord: string) => {
    if (isCorrect !== null) return;

    const correct = clickedWord.toLowerCase() === currentQuestion.wrongWord.toLowerCase();
    setIsCorrect(correct);
    setSelectedWord(clickedWord);
    updateWordProgress(currentQuestion.word.id, correct);

    if (correct) {
      setScore(s => s + 1);
      playSound('correct');
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 } });
    } else {
      playSound('incorrect');
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedWord(null);
      setIsCorrect(null);
    } else {
      setShowResult(true);
      if (onComplete) onComplete(score, score * 10, score * 15);
      playSound('win');
      confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
    }
  };

  if (showResult) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-rose-400 text-center max-w-md mx-auto"
      >
        <Trophy size={80} className="text-rose-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Tìm lỗi sai Xong!</h2>
        <p className="text-5xl font-black text-rose-600 mb-4">{score}/{questions.length}</p>
        <button 
          onClick={() => { setCurrentIndex(0); setScore(0); setShowResult(false); setSelectedWord(null); setIsCorrect(null); }}
          className="w-full bg-rose-500 hover:bg-rose-600 text-white py-4 rounded-2xl text-xl font-bold transition-all shadow-lg"
        >
          Chơi lại
        </button>
      </motion.div>
    );
  }

  if (!currentQuestion) return null;

  const sentenceWords = currentQuestion.sentence.replace(/[.?!]/g, '').split(' ');

  return (
    <div className="max-w-3xl mx-auto w-full p-4">
      <div className="mb-8 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border-2 border-rose-100">
        <div className="text-rose-600 font-black text-xl">Câu {currentIndex + 1}/{questions.length}</div>
        <div className="text-slate-500 font-bold">Đúng: {score}</div>
      </div>

      <motion.div 
        key={currentIndex}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl border-2 border-rose-50 mb-8 text-center"
      >
        <div className="relative inline-block mb-8">
          <img 
            src={currentQuestion.word.image} 
            alt="Context" 
            className="w-64 h-64 object-cover rounded-3xl border-8 border-rose-50 shadow-lg"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -top-4 -right-4 bg-rose-500 text-white p-3 rounded-2xl shadow-lg animate-bounce">
            <Search size={24} />
          </div>
        </div>

        <p className="text-slate-500 font-bold mb-4 italic">Hãy tìm từ sai trong câu này:</p>
        
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {sentenceWords.map((word, idx) => (
            <button
              key={idx}
              onClick={() => handleWordClick(word)}
              disabled={isCorrect !== null}
              className={`px-4 py-2 rounded-xl text-2xl font-black transition-all border-b-4 ${
                selectedWord === word
                  ? isCorrect
                    ? 'bg-green-500 text-white border-green-700 scale-110'
                    : 'bg-red-500 text-white border-red-700'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-rose-50 hover:border-rose-300'
              }`}
            >
              {word}
            </button>
          ))}
          <span className="text-2xl font-black text-slate-700 self-end">.</span>
        </div>

        <AnimatePresence>
          {isCorrect !== null && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className={`p-6 rounded-2xl border-4 ${
                isCorrect ? 'bg-green-50 border-green-400 text-green-700' : 'bg-red-50 border-red-400 text-red-700'
              }`}
            >
              <div className="flex items-center justify-center gap-3 mb-2">
                {isCorrect ? <CheckCircle2 size={32} /> : <XCircle size={32} />}
                <span className="text-2xl font-black">
                  {isCorrect ? 'Đúng rồi! Từ đó bị sai.' : 'Chưa đúng! Hãy tìm từ không khớp với hình.'}
                </span>
              </div>
              <p className="text-lg font-bold">
                Câu đúng phải là: <span className="underline decoration-2 underline-offset-4 font-black">{currentQuestion.word.sentence}</span>
              </p>
              
              <button 
                onClick={handleNext}
                className={`mt-6 px-10 py-4 rounded-xl font-black text-white transition-all flex items-center gap-2 mx-auto shadow-md ${
                  isCorrect ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
                }`}
              >
                {currentIndex === questions.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'} <ArrowRight size={24} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
