import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { playSound } from '../lib/sounds';
import { CheckCircle2, XCircle, ArrowRight, HelpCircle, Sparkles, BookOpen, ChevronLeft, LayoutGrid, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Question {
  id: number;
  image: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

interface GrammarTopic {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  questions: Question[];
}

const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'there-is-are',
    title: 'Is there / Are there',
    description: 'Hỏi về sự tồn tại của đồ vật',
    icon: <HelpCircle className="text-emerald-500" />,
    questions: [
      {
        id: 1,
        image: 'https://images.unsplash.com/photo-1580007613393-ac3f9996747b?w=400&h=300&fit=crop',
        question: 'Is there an onion?',
        options: ['Yes, there is.', 'No, there isn\'t.', 'Yes, there are.', 'No, there aren\'t.'],
        correctAnswer: 'Yes, there is.',
        explanation: 'Dùng "Is there...?" cho danh từ số ít (an onion). Trả lời "Yes, there is."'
      },
      {
        id: 2,
        image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=300&fit=crop',
        question: 'Are there any tomatoes?',
        options: ['Yes, there are.', 'No, there aren\'t.', 'Yes, there is.', 'No, there isn\'t.'],
        correctAnswer: 'No, there aren\'t.',
        explanation: 'Dùng "Are there any...?" cho danh từ số nhiều (tomatoes). Trả lời "No, there aren\'t."'
      },
      {
        id: 3,
        image: 'https://images.unsplash.com/photo-1528750951218-4587340bc127?w=400&h=300&fit=crop',
        question: 'Are there any potatoes?',
        options: ['Yes, there are.', 'No, there aren\'t.', 'Yes, there is.', 'No, there isn\'t.'],
        correctAnswer: 'Yes, there are.',
        explanation: 'Dùng "Are there any...?" cho danh từ số nhiều (potatoes). Trả lời "Yes, there are."'
      },
      {
        id: 4,
        image: 'https://images.unsplash.com/photo-1582722472747-441a23d27cbf?w=400&h=300&fit=crop',
        question: 'Is there an egg?',
        options: ['Yes, there is.', 'No, there isn\'t.', 'Yes, there are.', 'No, there aren\'t.'],
        correctAnswer: 'No, there isn\'t.',
        explanation: 'Dùng "Is there...?" cho danh từ số ít (an egg). Trả lời "No, there isn\'t."'
      },
      {
        id: 5,
        image: 'https://images.unsplash.com/photo-1591921237191-2d93a2bb52f2?w=400&h=300&fit=crop',
        question: 'Is there a lime?',
        options: ['Yes, there is.', 'No, there isn\'t.', 'Yes, there are.', 'No, there aren\'t.'],
        correctAnswer: 'Yes, there is.',
        explanation: 'Dùng "Is there...?" cho danh từ số ít (a lime). Trả lời "Yes, there is."'
      }
    ]
  },
  {
    id: 'prepositions',
    title: 'Prepositions of Place',
    description: 'Giới từ chỉ vị trí (In, On, Under, Next to)',
    icon: <BookOpen className="text-blue-500" />,
    questions: [
      {
        id: 1,
        image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=400&h=300&fit=crop',
        question: 'Where is the teddy bear?',
        options: ['It is on the bed.', 'It is under the bed.', 'It is in the box.', 'It is next to the chair.'],
        correctAnswer: 'It is on the bed.',
        explanation: '"On" nghĩa là ở trên bề mặt của vật gì đó.'
      },
      {
        id: 2,
        image: 'https://images.unsplash.com/photo-1580087444147-22b42a6228d8?w=400&h=300&fit=crop',
        question: 'Where is the ball?',
        options: ['It is under the table.', 'It is in the box.', 'It is on the floor.', 'It is next to the wall.'],
        correctAnswer: 'It is on the floor.',
        explanation: '"On" dùng để chỉ vị trí trên sàn nhà.'
      },
      {
        id: 3,
        image: 'https://images.unsplash.com/photo-1533055640609-24b498dfd74c?w=400&h=300&fit=crop',
        question: 'Where is the hat?',
        options: ['It is on the head.', 'It is in the bag.', 'It is under the chair.', 'It is next to the shoes.'],
        correctAnswer: 'It is on the head.',
        explanation: 'Mũ thường được đội "trên" (on) đầu.'
      }
    ]
  },
  {
    id: 'pronouns',
    title: 'Pronouns',
    description: 'Đại từ nhân xưng (He, She, It, They)',
    icon: <Sparkles className="text-purple-500" />,
    questions: [
      {
        id: 1,
        image: 'https://images.unsplash.com/photo-1539008835171-3c5224a132c0?w=400&h=300&fit=crop',
        question: '... is wearing a beautiful dress.',
        options: ['He', 'She', 'It', 'They'],
        correctAnswer: 'She',
        explanation: 'Dùng "She" cho phái nữ (cô ấy).'
      },
      {
        id: 2,
        image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=300&fit=crop',
        question: '... is playing basketball.',
        options: ['He', 'She', 'It', 'They'],
        correctAnswer: 'He',
        explanation: 'Dùng "He" cho phái nam (anh ấy).'
      },
      {
        id: 3,
        image: 'https://images.unsplash.com/photo-1580087444147-22b42a6228d8?w=400&h=300&fit=crop',
        question: '... is a round ball.',
        options: ['He', 'She', 'It', 'They'],
        correctAnswer: 'It',
        explanation: 'Dùng "It" cho đồ vật hoặc con vật số ít.'
      }
    ]
  },
  {
    id: 'toys-possession',
    title: 'I have a...',
    description: 'Nói về đồ chơi của em',
    icon: <LayoutGrid className="text-orange-500" />,
    questions: [
      {
        id: 1,
        image: 'https://images.unsplash.com/photo-1535378973443-e1ad14c51234?w=400&h=300&fit=crop',
        question: 'I ... a cool robot.',
        options: ['have', 'has', 'am', 'is'],
        correctAnswer: 'have',
        explanation: 'Dùng "I have" để nói mình có cái gì đó.'
      },
      {
        id: 2,
        image: 'https://images.unsplash.com/photo-1558449133-d29752299793?w=400&h=300&fit=crop',
        question: 'She ... a pretty doll.',
        options: ['have', 'has', 'am', 'is'],
        correctAnswer: 'has',
        explanation: 'Dùng "She has" cho ngôi thứ 3 số ít.'
      },
      {
        id: 3,
        image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=400&h=300&fit=crop',
        question: 'Do you ... a teddy bear?',
        options: ['have', 'has', 'am', 'is'],
        correctAnswer: 'have',
        explanation: 'Trong câu hỏi với "Do you", ta dùng động từ nguyên mẫu "have".'
      }
    ]
  },
  {
    id: 'clothes-wearing',
    title: 'Wearing',
    description: 'Đang mặc trang phục gì',
    icon: <Sparkles className="text-pink-500" />,
    questions: [
      {
        id: 1,
        image: 'https://images.unsplash.com/photo-1596755094514-f870ed4afac6?w=400&h=300&fit=crop',
        question: 'He is ... a blue shirt.',
        options: ['wearing', 'wear', 'wears', 'worn'],
        correctAnswer: 'wearing',
        explanation: 'Cấu trúc "is + wearing" để chỉ hành động đang diễn ra.'
      },
      {
        id: 2,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
        question: 'I am wearing ... shoes.',
        options: ['a', 'an', 'the', 'some'],
        correctAnswer: 'some',
        explanation: 'Shoes là danh từ số nhiều, không dùng "a/an".'
      },
      {
        id: 3,
        image: 'https://images.unsplash.com/photo-1539008835171-3c5224a132c0?w=400&h=300&fit=crop',
        question: 'What ... she wearing?',
        options: ['is', 'am', 'are', 'do'],
        correctAnswer: 'is',
        explanation: 'Dùng "is" cho chủ ngữ "she".'
      }
    ]
  },
  {
    id: 'house-rooms',
    title: 'In the...',
    description: 'Vị trí trong ngôi nhà',
    icon: <BookOpen className="text-indigo-500" />,
    questions: [
      {
        id: 1,
        image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=400&h=300&fit=crop',
        question: 'Mom is ... the kitchen.',
        options: ['in', 'on', 'at', 'under'],
        correctAnswer: 'in',
        explanation: 'Dùng "in" cho không gian bên trong phòng.'
      },
      {
        id: 2,
        image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&h=300&fit=crop',
        question: 'There are flowers ... the garden.',
        options: ['in', 'on', 'at', 'next to'],
        correctAnswer: 'in',
        explanation: 'Dùng "in the garden" để nói trong vườn.'
      },
      {
        id: 3,
        image: 'https://images.unsplash.com/photo-1505691938895-1758d7351168?w=400&h=300&fit=crop',
        question: 'Where ... you sleep?',
        options: ['do', 'does', 'is', 'are'],
        correctAnswer: 'do',
        explanation: 'Dùng trợ động từ "do" cho chủ ngữ "you".'
      }
    ]
  },
  {
    id: 'sports-likes',
    title: 'I like...',
    description: 'Nói về sở thích thể thao',
    icon: <Zap className="text-yellow-500" />,
    questions: [
      {
        id: 1,
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop',
        question: 'I like ... soccer.',
        options: ['playing', 'play', 'plays', 'played'],
        correctAnswer: 'playing',
        explanation: 'Sau "like" thường dùng động từ thêm -ing (V-ing).'
      },
      {
        id: 2,
        image: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=400&h=300&fit=crop',
        question: 'I go ... in the pool.',
        options: ['swimming', 'swim', 'swims', 'swam'],
        correctAnswer: 'swimming',
        explanation: 'Dùng "go + V-ing" cho các hoạt động thể thao như swimming, running.'
      }
    ]
  }
];

export const GrammarChallenge: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<GrammarTopic | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleTopicSelect = (topic: GrammarTopic) => {
    setSelectedTopic(topic);
    setCurrentIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsSubmitted(false);
  };

  const handleOptionSelect = (option: string) => {
    if (isSubmitted) return;
    setSelectedOption(option);
  };

  const handleSubmit = () => {
    if (!selectedOption || isSubmitted || !selectedTopic) return;
    
    setIsSubmitted(true);
    if (selectedOption === selectedTopic.questions[currentIndex].correctAnswer) {
      setScore(s => s + 1);
      playSound('correct');
      confetti({
        particleCount: 50,
        spread: 40,
        origin: { y: 0.8 }
      });
    } else {
      playSound('incorrect');
    }
  };

  const handleNext = () => {
    if (!selectedTopic) return;
    if (currentIndex < selectedTopic.questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setShowResult(true);
    }
  };

  if (!selectedTopic) {
    return (
      <div className="max-w-4xl mx-auto w-full px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-slate-800 mb-4">Luyện tập Ngữ pháp</h2>
          <p className="text-slate-500 text-xl font-medium">Chọn một chủ đề để bắt đầu thử thách nhé!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GRAMMAR_TOPICS.map((topic) => (
            <motion.button
              key={topic.id}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleTopicSelect(topic)}
              className="bg-white p-8 rounded-3xl shadow-xl border-4 border-emerald-50 text-left hover:border-emerald-400 transition-all group"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-100 transition-colors">
                {React.cloneElement(topic.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-2">{topic.title}</h3>
              <p className="text-slate-500 font-medium">{topic.description}</p>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  const currentQuestion = selectedTopic.questions[currentIndex];

  if (showResult) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-emerald-400 text-center max-w-md mx-auto"
      >
        <Sparkles size={80} className="text-emerald-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Tuyệt vời!</h2>
        <p className="text-slate-500 mb-4 font-bold uppercase tracking-widest">Kết quả: {selectedTopic.title}</p>
        <p className="text-6xl font-black text-emerald-600 mb-8">{score}/{selectedTopic.questions.length}</p>
        <div className="flex flex-col gap-3">
          <button 
            onClick={() => { setCurrentIndex(0); setScore(0); setShowResult(false); setSelectedOption(null); setIsSubmitted(false); }}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-2xl text-xl font-bold transition-all shadow-lg"
          >
            Luyện tập lại
          </button>
          <button 
            onClick={() => setSelectedTopic(null)}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 py-4 rounded-2xl text-xl font-bold transition-all"
          >
            Chọn chủ đề khác
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto w-full px-4">
      <div className="mb-8 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border-2 border-emerald-100">
        <button 
          onClick={() => setSelectedTopic(null)}
          className="flex items-center gap-2 text-slate-500 hover:text-emerald-600 font-bold transition-colors"
        >
          <ChevronLeft size={20} /> Thoát
        </button>
        <div className="text-emerald-600 font-black text-lg">Câu {currentIndex + 1}/{selectedTopic.questions.length}</div>
        <div className="text-slate-500 font-bold">Điểm: {score}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <motion.div
          key={currentIndex}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-white p-4 rounded-3xl shadow-xl border-4 border-emerald-50"
        >
          <img 
            src={currentQuestion.image} 
            alt="Grammar context" 
            className="w-full aspect-[4/3] object-cover rounded-2xl shadow-inner"
            referrerPolicy="no-referrer"
          />
          <div className="mt-6 p-4 bg-emerald-50 rounded-2xl flex items-center gap-3">
            <HelpCircle className="text-emerald-500" size={24} />
            <p className="text-xl font-black text-slate-800">{currentQuestion.question}</p>
          </div>
        </motion.div>

        <div className="flex flex-col gap-4">
          {currentQuestion.options.map((option) => (
            <button
              key={option}
              onClick={() => handleOptionSelect(option)}
              className={`p-5 rounded-2xl text-left font-black text-lg transition-all border-4 ${
                selectedOption === option
                  ? isSubmitted
                    ? option === currentQuestion.correctAnswer
                      ? 'bg-green-500 text-white border-green-600'
                      : 'bg-red-500 text-white border-red-600'
                    : 'bg-emerald-500 text-white border-emerald-600 shadow-lg scale-[1.02]'
                  : isSubmitted && option === currentQuestion.correctAnswer
                    ? 'bg-green-100 border-green-400 text-green-700'
                    : 'bg-white text-slate-700 border-slate-100 hover:border-emerald-200 hover:bg-emerald-50'
              }`}
            >
              {option}
            </button>
          ))}

          {!isSubmitted ? (
            <button
              disabled={!selectedOption}
              onClick={handleSubmit}
              className={`mt-4 py-5 rounded-2xl font-black text-xl shadow-lg transition-all ${
                selectedOption 
                  ? 'bg-emerald-500 text-white hover:bg-emerald-600 active:scale-95' 
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Kiểm tra
            </button>
          ) : (
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className={`mt-4 p-6 rounded-2xl border-4 ${
                selectedOption === currentQuestion.correctAnswer 
                  ? 'bg-green-50 border-green-400 text-green-700' 
                  : 'bg-red-50 border-red-400 text-red-700'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                {selectedOption === currentQuestion.correctAnswer ? <CheckCircle2 size={32} /> : <XCircle size={32} />}
                <span className="text-2xl font-black">
                  {selectedOption === currentQuestion.correctAnswer ? 'Chính xác!' : 'Chưa đúng rồi!'}
                </span>
              </div>
              <p className="text-lg font-bold opacity-80">{currentQuestion.explanation}</p>
              
              <button 
                onClick={handleNext}
                className={`mt-6 w-full py-4 rounded-xl font-black text-white transition-all flex items-center justify-center gap-2 shadow-md ${
                  selectedOption === currentQuestion.correctAnswer ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
                }`}
              >
                {currentIndex === selectedTopic.questions.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'} <ArrowRight size={24} />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
