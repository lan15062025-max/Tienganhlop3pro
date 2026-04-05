import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Gamepad2, GraduationCap, ChevronLeft, ChevronRight, Sparkles, LayoutGrid, Type, SortAsc, Volume2, AlignLeft, MousePointer2, Zap, BrainCircuit, Coins, Trophy, Timer, RotateCw, CheckCircle, Users, Search, ListOrdered, MessageCircle, BarChart3 } from 'lucide-react';
import { UNITS } from './data';
import { Flashcard } from './components/Flashcard';
import { MatchingGame } from './components/MatchingGame';
import { Quiz } from './components/Quiz';
import { FillInBlank } from './components/FillInBlank';
import { WordScramble } from './components/WordScramble';
import { ListeningQuiz } from './components/ListeningQuiz';
import { SentenceBuilder } from './components/SentenceBuilder';
import { LetterScramble } from './components/LetterScramble';
import { SlapTheBoard } from './components/SlapTheBoard';
import { GrammarChallenge } from './components/GrammarChallenge';
import { QuizRush } from './components/QuizRush';
import { TrueFalseGame } from './components/TrueFalseGame';
import { SpinWheel } from './components/SpinWheel';
import { FindMistake } from './components/FindMistake';
import { SequenceGame } from './components/SequenceGame';
import { ScenarioGame } from './components/ScenarioGame';
import { ProgressDashboard } from './components/ProgressDashboard';
import { playSound } from './lib/sounds';
import { updateUnitProgress } from './lib/progress';

type Tab = 'learn' | 'play' | 'quiz' | 'select' | 'grammar' | 'rank' | 'progress';
type GameType = 'matching' | 'fillIn' | 'scramble' | 'listening' | 'sentence' | 'letterScramble' | 'slap' | 'rush' | 'truefalse' | 'wheel' | 'mistake' | 'sequence' | 'scenario';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('select');
  const [activeGame, setActiveGame] = useState<GameType>('matching');
  const [currentUnit, setCurrentUnit] = useState(UNITS[0]);
  const [currentFlashIndex, setCurrentFlashIndex] = useState(0);
  const [coins, setCoins] = useState(100);
  const [level, setLevel] = useState(1);
  const [exp, setExp] = useState(0);

  const addExp = (amount: number) => {
    const newExp = exp + amount;
    if (newExp >= 100) {
      setLevel(l => l + 1);
      setExp(newExp - 100);
      playSound('win');
    } else {
      setExp(newExp);
    }
  };

  const handleGameComplete = (score: number = 0, earnedCoins: number = 0, earnedExp: number = 0) => {
    if (earnedCoins > 0) setCoins(c => c + earnedCoins);
    if (earnedExp > 0) addExp(earnedExp);
    updateUnitProgress(currentUnit.id, activeGame);
  };

  const nextFlashcard = () => {
    setCurrentFlashIndex((prev) => (prev + 1) % currentUnit.words.length);
  };

  const prevFlashcard = () => {
    setCurrentFlashIndex((prev) => (prev - 1 + currentUnit.words.length) % currentUnit.words.length);
  };

  const selectUnit = (unit: typeof UNITS[0]) => {
    setCurrentUnit(unit);
    setCurrentFlashIndex(0);
    setActiveTab('learn');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-4 border-sky-100 p-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('select')}>
            <div className="bg-sky-500 p-2 rounded-2xl shadow-lg animate-float">
              <GraduationCap className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-2xl font-black text-sky-600 tracking-tight">Smart Start 3</h1>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Học Kỳ 2 • {currentUnit.title}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-2xl border-2 border-slate-100">
              <div className="flex items-center gap-2 text-amber-500 font-black">
                <Coins size={20} />
                <span>{coins}</span>
              </div>
              <div className="w-px h-4 bg-slate-200" />
              <div className="flex items-center gap-2 text-sky-500 font-black">
                <Trophy size={20} />
                <span>Cấp {level}</span>
              </div>
              <div className="w-20 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-sky-500 transition-all" style={{ width: `${exp}%` }} />
              </div>
            </div>

            <nav className="flex bg-slate-100 p-1.5 rounded-2xl gap-1 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveTab('select')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all whitespace-nowrap ${
                  activeTab === 'select' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <LayoutGrid size={20} /> Chủ đề
              </button>
              <button
                onClick={() => setActiveTab('learn')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all whitespace-nowrap ${
                  activeTab === 'learn' ? 'bg-white text-sky-600 shadow-sm' : 'text-slate-500 hover:text-sky-500'
                }`}
              >
                <BookOpen size={20} /> Học tập
              </button>
              <button
                onClick={() => setActiveTab('play')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all whitespace-nowrap ${
                  activeTab === 'play' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-500 hover:text-amber-500'
                }`}
              >
                <Gamepad2 size={20} /> Trò chơi
              </button>
              <button
                onClick={() => setActiveTab('quiz')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all whitespace-nowrap ${
                  activeTab === 'quiz' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-emerald-500'
                }`}
              >
                <Sparkles size={20} /> Luyện tập
              </button>
              <button
                onClick={() => setActiveTab('grammar')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all whitespace-nowrap ${
                  activeTab === 'grammar' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-indigo-500'
                }`}
              >
                <BrainCircuit size={20} /> Ngữ pháp
              </button>
              <button
                onClick={() => setActiveTab('rank')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all whitespace-nowrap ${
                  activeTab === 'rank' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500 hover:text-rose-500'
                }`}
              >
                <Users size={20} /> Xếp hạng
              </button>
              <button
                onClick={() => setActiveTab('progress')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all whitespace-nowrap ${
                  activeTab === 'progress' ? 'bg-white text-cyan-600 shadow-sm' : 'text-slate-500 hover:text-cyan-500'
                }`}
              >
                <BarChart3 size={20} /> Tiến độ
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden">
        <AnimatePresence mode="wait">
          {activeTab === 'select' && (
            <motion.div
              key="select"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl"
            >
              {UNITS.map((unit) => (
                <motion.div
                  key={unit.id}
                  whileHover={{ y: -10 }}
                  onClick={() => selectUnit(unit)}
                  className="bg-white p-8 rounded-3xl shadow-xl border-4 border-transparent hover:border-sky-400 cursor-pointer transition-all flex flex-col items-center text-center group"
                >
                  <div className="w-20 h-20 bg-sky-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-sky-500 transition-colors">
                    <BookOpen className="text-sky-500 group-hover:text-white" size={40} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-800 mb-2">{unit.title}</h3>
                  <p className="text-slate-500 font-bold">{unit.description}</p>
                  <div className="mt-6 bg-slate-50 px-4 py-2 rounded-full text-xs font-black text-slate-400 uppercase tracking-widest">
                    {unit.words.length} từ vựng
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'learn' && (
            <motion.div
              key="learn"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center gap-8 w-full"
            >
              <div className="text-center mb-4">
                <h2 className="text-4xl font-black text-slate-800 mb-2">Flashcards</h2>
                <p className="text-slate-500 font-medium">{currentUnit.title}: {currentUnit.description}</p>
              </div>

              <div className="flex items-center gap-4 md:gap-12">
                <button 
                  onClick={prevFlashcard}
                  className="p-4 bg-white rounded-full shadow-lg hover:bg-sky-50 text-sky-600 transition-all border-2 border-sky-100"
                >
                  <ChevronLeft size={32} />
                </button>
                
                <Flashcard word={currentUnit.words[currentFlashIndex]} />

                <button 
                  onClick={nextFlashcard}
                  className="p-4 bg-white rounded-full shadow-lg hover:bg-sky-50 text-sky-600 transition-all border-2 border-sky-100"
                >
                  <ChevronRight size={32} />
                </button>
              </div>

              <div className="flex gap-2 mt-4">
                {currentUnit.words.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`h-3 rounded-full transition-all ${
                      idx === currentFlashIndex ? 'w-8 bg-sky-500' : 'w-3 bg-sky-200'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'play' && (
            <motion.div
              key="play"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full flex flex-col items-center"
            >
              <div className="flex bg-amber-100 p-1.5 rounded-2xl gap-1 mb-8 shadow-inner overflow-x-auto no-scrollbar max-w-full">
                <button
                  onClick={() => setActiveGame('matching')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                    activeGame === 'matching' ? 'bg-white text-amber-600 shadow-md' : 'text-amber-700/60 hover:text-amber-700'
                  }`}
                >
                  <Gamepad2 size={18} /> Lật hình
                </button>
                <button
                  onClick={() => setActiveGame('fillIn')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                    activeGame === 'fillIn' ? 'bg-white text-amber-600 shadow-md' : 'text-amber-700/60 hover:text-amber-700'
                  }`}
                >
                  <Type size={18} /> Điền từ
                </button>
                <button
                  onClick={() => setActiveGame('scramble')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                    activeGame === 'scramble' ? 'bg-white text-amber-600 shadow-md' : 'text-amber-700/60 hover:text-amber-700'
                  }`}
                >
                  <SortAsc size={18} /> Sắp xếp
                </button>
                <button
                  onClick={() => setActiveGame('listening')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                    activeGame === 'listening' ? 'bg-white text-amber-600 shadow-md' : 'text-amber-700/60 hover:text-amber-700'
                  }`}
                >
                  <Volume2 size={18} /> Luyện nghe
                </button>
                <button
                  onClick={() => setActiveGame('sentence')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                    activeGame === 'sentence' ? 'bg-white text-amber-600 shadow-md' : 'text-amber-700/60 hover:text-amber-700'
                  }`}
                >
                  <AlignLeft size={18} /> Xếp câu
                </button>
                <button
                  onClick={() => setActiveGame('letterScramble')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                    activeGame === 'letterScramble' ? 'bg-white text-amber-600 shadow-md' : 'text-amber-700/60 hover:text-amber-700'
                  }`}
                >
                  <MousePointer2 size={18} /> Kéo chữ
                </button>
                <button
                  onClick={() => setActiveGame('slap')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                    activeGame === 'slap' ? 'bg-white text-amber-600 shadow-md' : 'text-amber-700/60 hover:text-amber-700'
                  }`}
                >
                  <Zap size={18} /> Đập bảng
                </button>
                <button
                  onClick={() => setActiveGame('rush')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                    activeGame === 'rush' ? 'bg-white text-amber-600 shadow-md' : 'text-amber-700/60 hover:text-amber-700'
                  }`}
                >
                  <Timer size={18} /> Quiz Rush
                </button>
                <button
                  onClick={() => setActiveGame('truefalse')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                    activeGame === 'truefalse' ? 'bg-white text-amber-600 shadow-md' : 'text-amber-700/60 hover:text-amber-700'
                  }`}
                >
                  <CheckCircle size={18} /> Đúng/Sai
                </button>
                <button
                  onClick={() => setActiveGame('wheel')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                    activeGame === 'wheel' ? 'bg-white text-amber-600 shadow-md' : 'text-amber-700/60 hover:text-amber-700'
                  }`}
                >
                  <RotateCw size={18} /> Vòng quay
                </button>
                <button
                  onClick={() => setActiveGame('mistake')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                    activeGame === 'mistake' ? 'bg-white text-amber-600 shadow-md' : 'text-amber-700/60 hover:text-amber-700'
                  }`}
                >
                  <Search size={18} /> Tìm lỗi sai
                </button>
                <button
                  onClick={() => setActiveGame('sequence')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                    activeGame === 'sequence' ? 'bg-white text-amber-600 shadow-md' : 'text-amber-700/60 hover:text-amber-700'
                  }`}
                >
                  <ListOrdered size={18} /> Thứ tự
                </button>
                <button
                  onClick={() => setActiveGame('scenario')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                    activeGame === 'scenario' ? 'bg-white text-amber-600 shadow-md' : 'text-amber-700/60 hover:text-amber-700'
                  }`}
                >
                  <MessageCircle size={18} /> Tình huống
                </button>
              </div>

              <div className="w-full">
                {activeGame === 'matching' && <MatchingGame words={currentUnit.words} onComplete={handleGameComplete} />}
                {activeGame === 'fillIn' && <FillInBlank words={currentUnit.words} onComplete={handleGameComplete} />}
                {activeGame === 'scramble' && <WordScramble words={currentUnit.words} onComplete={handleGameComplete} />}
                {activeGame === 'listening' && <ListeningQuiz words={currentUnit.words} onComplete={handleGameComplete} />}
                {activeGame === 'sentence' && <SentenceBuilder words={currentUnit.words} onComplete={handleGameComplete} />}
                {activeGame === 'letterScramble' && <LetterScramble words={currentUnit.words} onComplete={handleGameComplete} />}
                {activeGame === 'slap' && <SlapTheBoard words={currentUnit.words} onComplete={handleGameComplete} />}
                {activeGame === 'rush' && <QuizRush words={currentUnit.words} onComplete={handleGameComplete} />}
                {activeGame === 'truefalse' && <TrueFalseGame words={currentUnit.words} onComplete={handleGameComplete} />}
                {activeGame === 'wheel' && <SpinWheel words={currentUnit.words} onComplete={handleGameComplete} />}
                {activeGame === 'mistake' && <FindMistake words={currentUnit.words} onComplete={handleGameComplete} />}
                {activeGame === 'sequence' && <SequenceGame words={currentUnit.words} onComplete={handleGameComplete} />}
                {activeGame === 'scenario' && <ScenarioGame words={currentUnit.words} onComplete={handleGameComplete} />}
              </div>
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full"
            >
              <div className="text-center mb-8">
                <h2 className="text-4xl font-black text-slate-800 mb-2">Thử thách từ vựng</h2>
                <p className="text-slate-500 font-medium">Chủ đề: {currentUnit.description}</p>
              </div>
              <Quiz words={currentUnit.words} />
            </motion.div>
          )}

          {activeTab === 'grammar' && (
            <motion.div
              key="grammar"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full"
            >
              <div className="text-center mb-8">
                <h2 className="text-4xl font-black text-slate-800 mb-2">Thử thách Ngữ pháp</h2>
                <p className="text-slate-500 font-medium">Cấu trúc: Is there...? & Are there any...?</p>
              </div>
              <GrammarChallenge />
            </motion.div>
          )}

          {activeTab === 'rank' && (
            <motion.div
              key="rank"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-2xl border-4 border-rose-100"
            >
              <div className="text-center mb-10">
                <Trophy size={64} className="text-rose-500 mx-auto mb-4" />
                <h2 className="text-4xl font-black text-slate-800 mb-2">Bảng Xếp Hạng</h2>
                <p className="text-slate-500 font-bold">Ai là nhà vô địch tuần này?</p>
              </div>

              <div className="space-y-4">
                {[
                  { name: 'Bạn (You)', score: coins, level: level, isMe: true },
                  { name: 'Minh Anh', score: 1250, level: 15, isMe: false },
                  { name: 'Gia Bảo', score: 1100, level: 12, isMe: false },
                  { name: 'Thanh Trúc', score: 980, level: 10, isMe: false },
                  { name: 'Đức Huy', score: 850, level: 9, isMe: false },
                ].sort((a, b) => b.score - a.score).map((user, idx) => (
                  <div 
                    key={user.name}
                    className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                      user.isMe ? 'bg-rose-50 border-rose-300 scale-[1.02]' : 'bg-white border-slate-50 hover:border-rose-100'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-white ${
                        idx === 0 ? 'bg-amber-400' : idx === 1 ? 'bg-slate-400' : idx === 2 ? 'bg-orange-400' : 'bg-slate-200 text-slate-500'
                      }`}>
                        {idx + 1}
                      </div>
                      <div>
                        <p className="font-black text-slate-800">{user.name}</p>
                        <p className="text-xs font-bold text-slate-400 uppercase">Cấp {user.level}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-rose-500 font-black">
                      <Coins size={16} />
                      <span>{user.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
          {activeTab === 'progress' && (
            <motion.div
              key="progress"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full"
            >
              <div className="text-center mb-8">
                <h2 className="text-4xl font-black text-slate-800 mb-2">Tiến độ học tập</h2>
                <p className="text-slate-500 font-medium">Theo dõi sự tiến bộ của em mỗi ngày!</p>
              </div>
              <ProgressDashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-slate-400 font-bold text-sm">
        <p>© 2026 Smart Start English 3 • Designed for Kids</p>
      </footer>
    </div>
  );
}
