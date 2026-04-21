import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { Game } from '../types';
import { cn } from '../lib/utils';

export const GameInterface: React.FC<{ game: Game }> = ({ game }) => {
  const [gameState, setGameState] = useState<'playing' | 'won'>('playing');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleReset = () => {
    setGameState('playing');
    setFeedback(null);
  };

  const QuizGame = () => {
    const questions = game.content.questions;
    const [qIndex, setQIndex] = useState(0);
    const [score, setScore] = useState(0);

    const handleAnswer = (option: string) => {
      if (option === questions[qIndex].answer) {
        setScore(score + 1);
        setFeedback('To\'g\'ri!');
      } else {
        setFeedback(`Noto'g'ri. To'g'ri javob: ${questions[qIndex].answer}`);
      }

      setTimeout(() => {
        setFeedback(null);
        if (qIndex + 1 < questions.length) {
          setQIndex(qIndex + 1);
        } else {
          setGameState('won');
        }
      }, 1500);
    };

    if (gameState === 'won') {
      return (
        <div className="text-center p-8 bg-sage-50 rounded-2xl border-2 border-sage-200">
          <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Tabriklaymiz!</h3>
          <p className="text-gray-600 mb-6">Siz barcha savollarga javob berdingiz!</p>
          <p className="text-3xl font-bold text-sage-600 mb-6">{score} / {questions.length}</p>
          <button 
            onClick={() => { setQIndex(0); setScore(0); handleReset(); }}
            className="flex items-center gap-2 mx-auto px-6 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors"
          >
            <RotateCcw className="w-4 h-4" /> Qaytadan boshlash
          </button>
        </div>
      );
    }

    const currentQ = questions[qIndex];

    return (
      <div className="space-y-6">
        <div className="text-center">
          <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">Savol {qIndex + 1} / {questions.length}</span>
          <h4 className="text-xl font-serif font-medium text-gray-800 mt-2">{currentQ.text}</h4>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {currentQ.options.map((opt: string) => (
            <button
              key={opt}
              disabled={!!feedback}
              onClick={() => handleAnswer(opt)}
              className={cn(
                "p-4 text-left rounded-xl border-2 transition-all",
                feedback && opt === currentQ.answer ? "bg-green-50 border-green-500 text-green-700" : 
                feedback && opt !== currentQ.answer ? "bg-red-50 border-red-200 text-red-700 opacity-50" :
                "bg-white border-gray-100 hover:border-gray-900 text-gray-700"
              )}
            >
              {opt}
            </button>
          ))}
        </div>
        {feedback && (
          <motion.p 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className={cn("text-center font-medium", feedback === 'To\'g\'ri!' ? "text-green-600" : "text-red-500")}
          >
            {feedback}
          </motion.p>
        )}
      </div>
    );
  };

  const MatchGame = () => {
    const [pairs] = useState(game.content.items);
    const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
    const [matches, setMatches] = useState<string[]>([]);

    const handleLeftClick = (id: string) => {
      if (matches.includes(id)) return;
      setSelectedLeft(id);
    };

    const handleRightClick = (id: string) => {
      if (selectedLeft === id) {
        setMatches([...matches, id]);
        setSelectedLeft(null);
        if (matches.length + 1 === pairs.length) {
          setTimeout(() => setGameState('won'), 500);
        }
      } else if (selectedLeft) {
        setFeedback('Xato! Qaytadan urinib ko\'ring.');
        setSelectedLeft(null);
        setTimeout(() => setFeedback(null), 1000);
      }
    };

    if (gameState === 'won') {
      return (
        <div className="text-center p-8 bg-blue-50 rounded-2xl border-2 border-blue-200">
          <CheckCircle2 className="w-16 h-16 text-blue-500 mx-auto mb-4" />
          <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Barchasini topdingiz!</h3>
          <p className="text-gray-600 mb-6">Til o\'rganishda davom eting!</p>
          <button 
            onClick={() => { setMatches([]); handleReset(); }}
            className="flex items-center gap-2 mx-auto px-6 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors"
          >
            <RotateCcw className="w-4 h-4" /> Qaytadan
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-8">
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center mb-4">English</h5>
            {pairs.map((p: any) => (
              <button
                key={p.id}
                onClick={() => handleLeftClick(p.id)}
                className={cn(
                  "w-full p-4 rounded-xl border-2 transition-all text-sm font-medium",
                  matches.includes(p.id) ? "bg-green-50 border-green-200 text-green-700 opacity-50 cursor-default" :
                  selectedLeft === p.id ? "bg-gray-900 border-gray-900 text-white shadow-lg scale-105" :
                  "bg-white border-gray-100 hover:border-gray-300 text-gray-700"
                )}
              >
                {p.left}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center mb-4">O'zbekcha</h5>
            {[...pairs].sort(() => Math.random() - 0.5).map((p: any) => (
              <button
                key={p.id}
                onClick={() => handleRightClick(p.id)}
                className={cn(
                  "w-full p-4 rounded-xl border-2 transition-all text-sm font-medium",
                  matches.includes(p.id) ? "bg-green-50 border-green-200 text-green-700 opacity-50 cursor-default" :
                  "bg-white border-gray-100 hover:border-gray-300 text-gray-700"
                )}
              >
                {p.right}
              </button>
            ))}
          </div>
        </div>
        {feedback && <p className="text-center text-red-500 font-medium">{feedback}</p>}
      </div>
    );
  };

  const ScrambleGame = () => {
    const [wordIndex, setWordIndex] = useState(0);
    const targetWord = game.content.words[wordIndex];
    const [scrambled, setScrambled] = useState(targetWord.split('').sort(() => Math.random() - 0.5).join(''));
    const [input, setInput] = useState('');

    const checkAnswer = () => {
      if (input.toUpperCase() === targetWord) {
        setFeedback('To\'g\'ri!');
        setTimeout(() => {
          setFeedback(null);
          setInput('');
          if (wordIndex + 1 < game.content.words.length) {
            setWordIndex(wordIndex + 1);
            const nextWord = game.content.words[wordIndex + 1];
            setScrambled(nextWord.split('').sort(() => Math.random() - 0.5).join(''));
          } else {
            setGameState('won');
          }
        }, 1000);
      } else {
        setFeedback('Noto\'g\'ri, qayta urinib ko\'ring!');
        setTimeout(() => setFeedback(null), 1500);
      }
    };

    if (gameState === 'won') {
      return (
        <div className="text-center p-8 bg-amber-50 rounded-2xl border-2 border-amber-200">
          <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Ajoyib!</h3>
          <p className="text-gray-600 mb-6">Siz so\'zlarni jamlash mahoratiga egasiz!</p>
          <button 
            onClick={() => { setWordIndex(0); handleReset(); }}
            className="flex items-center gap-2 mx-auto px-6 py-3 bg-gray-900 text-white rounded-full"
          >
            <RotateCcw className="w-4 h-4" /> Qaytadan
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-6 text-center">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{wordIndex + 1} / {game.content.words.length} SO'Z</span>
        <div className="flex justify-center gap-2">
          {scrambled.split('').map((char: string, i: number) => (
            <motion.div 
              key={i} 
              className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-lg text-2xl font-bold text-amber-800 border-b-4 border-amber-300"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: i * 0.1 }}
            >
              {char}
            </motion.div>
          ))}
        </div>
        <div className="max-w-xs mx-auto space-y-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value.toUpperCase())}
            onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
            placeholder="So'zni kiriting..."
            className="w-full p-4 border-2 border-gray-200 rounded-xl text-center text-xl font-bold focus:border-amber-500 outline-none transition-colors"
          />
          <button 
            onClick={checkAnswer}
            className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all"
          >
            TEKSHIRISH
          </button>
        </div>
        {feedback && <p className={cn("font-medium", feedback === 'To\'g\'ri!' ? "text-green-600" : "text-red-500")}>{feedback}</p>}
      </div>
    );
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50 min-h-[400px] flex flex-col justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={game.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="w-full"
        >
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-serif font-bold text-gray-900">{game.name}</h2>
            <p className="text-gray-500 italic mt-1">{game.description}</p>
          </div>

          {game.type === 'quiz' && <QuizGame />}
          {game.type === 'match' && <MatchGame />}
          {game.type === 'scramble' && <ScrambleGame />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
