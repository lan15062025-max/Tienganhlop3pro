import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, CheckCircle, AlertCircle, BookOpen, Star, TrendingUp, Calendar } from 'lucide-react';
import { UNITS, Unit, Word } from '../data';
import { loadProgress, UserProgress, getUnitMastery } from '../lib/progress';

export const ProgressDashboard: React.FC = () => {
  const [progress, setProgress] = useState<UserProgress>(loadProgress());

  useEffect(() => {
    // Refresh progress on mount
    setProgress(loadProgress());
  }, []);

  const totalWords = UNITS.reduce((acc, unit) => acc + unit.words.length, 0);
  const masteredWords = Object.values(progress.words).filter((w: any) => w.mastered).length;
  const overallMastery = totalWords > 0 ? Math.round((masteredWords / totalWords) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto w-full px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Summary Stats */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white p-6 rounded-3xl shadow-xl border-4 border-sky-100 flex items-center gap-4"
        >
          <div className="w-16 h-16 bg-sky-100 rounded-2xl flex items-center justify-center text-sky-600">
            <Trophy size={32} />
          </div>
          <div>
            <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Tổng quan</p>
            <h3 className="text-2xl font-black text-slate-800">{overallMastery}% Hoàn thành</h3>
          </div>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-3xl shadow-xl border-4 border-emerald-100 flex items-center gap-4"
        >
          <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
            <CheckCircle size={32} />
          </div>
          <div>
            <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Đã thành thạo</p>
            <h3 className="text-2xl font-black text-slate-800">{masteredWords} / {totalWords} từ</h3>
          </div>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-3xl shadow-xl border-4 border-amber-100 flex items-center gap-4"
        >
          <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600">
            <TrendingUp size={32} />
          </div>
          <div>
            <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Cần luyện tập</p>
            <h3 className="text-2xl font-black text-slate-800">{totalWords - masteredWords} từ mới</h3>
          </div>
        </motion.div>
      </div>

      <div className="space-y-12">
        {UNITS.map((unit, idx) => {
          const mastery = getUnitMastery(unit);
          return (
            <motion.div 
              key={unit.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl shadow-xl border-4 border-slate-50 overflow-hidden"
            >
              <div className="p-6 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-sky-500 shadow-sm">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-slate-800">{unit.title}</h4>
                    <p className="text-slate-500 font-bold">{unit.description}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-slate-400 uppercase tracking-widest">Tiến độ:</span>
                    <span className="text-xl font-black text-sky-600">{mastery}%</span>
                  </div>
                  <div className="w-48 h-3 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${mastery}%` }}
                      className="h-full bg-sky-500"
                    />
                  </div>
                </div>
              </div>

              <div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {unit.words.map((word) => {
                  const wordProg = progress.words[word.id];
                  const isMastered = wordProg?.mastered;
                  const needsPractice = wordProg && !isMastered && wordProg.incorrectCount > 0;

                  return (
                    <div 
                      key={word.id}
                      className={`p-4 rounded-2xl border-2 flex flex-col items-center text-center transition-all ${
                        isMastered 
                          ? 'bg-emerald-50 border-emerald-200' 
                          : needsPractice 
                            ? 'bg-amber-50 border-amber-200' 
                            : 'bg-white border-slate-100'
                      }`}
                    >
                      <div className="relative mb-3">
                        <img 
                          src={word.image} 
                          alt={word.english} 
                          className={`w-16 h-16 object-cover rounded-xl shadow-sm ${isMastered ? '' : 'grayscale-[0.5]'}`}
                          referrerPolicy="no-referrer"
                        />
                        {isMastered && (
                          <div className="absolute -top-2 -right-2 bg-emerald-500 text-white p-1 rounded-full shadow-lg">
                            <Star size={12} fill="currentColor" />
                          </div>
                        )}
                      </div>
                      <p className="font-black text-slate-800 text-sm leading-tight">{word.english}</p>
                      <p className="text-xs font-bold text-slate-400 mt-1">{word.vietnamese}</p>
                      
                      {wordProg && (
                        <div className="mt-3 flex gap-1 w-full">
                          <div className="h-1 flex-1 bg-emerald-400 rounded-full" style={{ opacity: Math.min(1, wordProg.correctCount / 5) }} />
                          <div className="h-1 flex-1 bg-red-400 rounded-full" style={{ opacity: Math.min(1, wordProg.incorrectCount / 5) }} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
