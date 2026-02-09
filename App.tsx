
import React, { useState, useEffect } from 'react';
import Header from './components/Header.tsx';
import Theory from './components/Theory.tsx';
import ExerciseCard from './components/ExerciseCard.tsx';
import MathText from './components/MathText.tsx';
import { AppState, UserAnswer } from './types.ts';
import { TASKS } from './constants.ts';

const App: React.FC = () => {
  const [view, setView] = useState<AppState>(AppState.THEORY);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#practice') setView(AppState.PRACTICE);
      else if (hash === '#results') setView(AppState.RESULTS);
      else setView(AppState.THEORY);
    };
    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleNextQuestion = (isCorrect: boolean, answer: string | string[]) => {
    const newAnswer: UserAnswer = {
      questionId: TASKS[currentIndex].id,
      answer,
      isCorrect
    };
    setUserAnswers([...userAnswers, newAnswer]);

    if (currentIndex < TASKS.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setView(AppState.RESULTS);
      window.location.hash = '#results';
    }
  };

  const resetTrainer = () => {
    setCurrentIndex(0);
    setUserAnswers([]);
    setView(AppState.PRACTICE);
    window.location.hash = '#practice';
  };

  const score = userAnswers.filter(a => a.isCorrect).length;

  return (
    <div className="min-h-screen pb-20">
      <Header 
        currentView={view} 
        setView={(s) => {
          setView(s);
          window.location.hash = s.toLowerCase();
        }}
        score={score}
        total={TASKS.length}
      />

      <main className="container mx-auto px-4 mt-6">
        {view === AppState.THEORY && <Theory />}

        {view === AppState.PRACTICE && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-100">
              <span className="text-sm font-bold text-slate-500">Вопрос {currentIndex + 1} из {TASKS.length}</span>
              <div className="flex-1 mx-4 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 transition-all duration-500"
                  style={{ width: `${((currentIndex + 1) / TASKS.length) * 100}%` }}
                ></div>
              </div>
              <span className="text-sm font-bold text-indigo-600">{Math.round(((currentIndex + 1) / TASKS.length) * 100)}%</span>
            </div>
            <ExerciseCard 
              question={TASKS[currentIndex]} 
              onNext={handleNextQuestion}
            />
          </div>
        )}

        {view === AppState.RESULTS && (
          <div className="max-w-2xl mx-auto py-10 text-center">
            <div className="bg-white rounded-3xl p-10 shadow-xl border border-indigo-50">
              <div className="w-24 h-24 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
                🏆
              </div>
              <h2 className="text-3xl font-bold text-slate-800 mb-2">Тренировка завершена!</h2>
              <p className="text-slate-500 mb-8">Ваш результат:</p>
              
              <div className="text-6xl font-black text-indigo-600 mb-4">
                {score} / {TASKS.length}
              </div>
              <p className="text-lg font-medium text-slate-600 mb-10">
                {score === TASKS.length ? 'Идеально! Вы отлично знаете пропорции.' : 
                 score > TASKS.length * 0.7 ? 'Хороший результат! Но есть над чем поработать.' : 
                 'Стоит еще раз изучить теорию.'}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={resetTrainer}
                  className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition"
                >
                  Попробовать снова
                </button>
                <button 
                  onClick={() => setView(AppState.THEORY)}
                  className="bg-slate-100 text-slate-700 px-8 py-4 rounded-xl font-bold hover:bg-slate-200 transition"
                >
                  Вернуться к теории
                </button>
              </div>
            </div>

            <div className="mt-12 text-left bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="font-bold text-xl mb-6 flex items-center gap-2">
                <span className="text-indigo-500">🔍</span> Подробный отчет
              </h3>
              <div className="space-y-4">
                {userAnswers.map((ua, idx) => {
                  const q = TASKS.find(t => t.id === ua.questionId);
                  
                  const renderCorrect = () => {
                    if (Array.isArray(q?.correctAnswer)) {
                      return q.correctAnswer.join(' и ');
                    }
                    const str = String(q?.correctAnswer);
                    return str.includes('/') ? `{${str}}` : str;
                  };

                  return (
                    <div key={idx} className={`p-4 rounded-lg border-l-4 ${ua.isCorrect ? 'bg-green-50 border-green-400' : 'bg-red-50 border-red-400'}`}>
                      <div className="font-semibold text-slate-800 mb-1">
                        <MathText text={q?.problem || ''} />
                      </div>
                      <div className="text-sm">
                        <span className="text-slate-500">Ваш ответ:</span> <span className="font-bold text-slate-700">{Array.isArray(ua.answer) ? ua.answer.join(' и ') : ua.answer}</span>
                        {!ua.isCorrect && (
                          <div className="mt-1">
                            <span className="text-slate-500">Правильно:</span> 
                            <span className="font-bold text-indigo-600 ml-1">
                              <MathText text={renderCorrect()} />
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
