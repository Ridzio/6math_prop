
import React, { useState, useEffect } from 'react';
import { Question, QuestionType } from '../types.ts';
import MathText from './MathText.tsx';

interface ExerciseCardProps {
  question: Question;
  onNext: (isCorrect: boolean, answer: string | string[]) => void;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ question, onNext }) => {
  const [answer, setAnswer] = useState<string>('');
  const [multiAnswers, setMultiAnswers] = useState<string[]>(['', '']);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    setAnswer('');
    setMultiAnswers(['', '']);
    setShowFeedback(false);
  }, [question]);

  const checkAnswer = () => {
    let correct = false;
    let finalAnswer: string | string[] = answer;

    if (question.type === QuestionType.SINGLE_INPUT || question.type === QuestionType.BOOLEAN || question.type === QuestionType.CHOICE) {
      const normalizedInput = answer.trim().toLowerCase().replace(',', '.');
      const normalizedCorrect = String(question.correctAnswer).toLowerCase().replace(',', '.');
      correct = normalizedInput === normalizedCorrect;
      finalAnswer = answer;
    } else if (question.type === QuestionType.MULTIPLE_INPUT) {
      const answers = multiAnswers.map(a => a.trim().replace(',', '.'));
      const correctAnswers = (question.correctAnswer as string[]).map(a => a.replace(',', '.'));
      correct = answers.every((val, index) => val === correctAnswers[index]);
      finalAnswer = multiAnswers;
    }

    setIsCorrect(correct);
    setShowFeedback(true);
  };

  const handleNext = () => {
    onNext(isCorrect, question.type === QuestionType.MULTIPLE_INPUT ? multiAnswers : answer);
  };

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-md border border-slate-100 max-w-2xl mx-auto transition-all animate-in fade-in slide-in-from-bottom-4">
      <div className="mb-6">
        <h4 className="text-sm font-bold text-indigo-500 uppercase tracking-wider mb-2">{question.title}</h4>
        <div className="math-font text-2xl md:text-3xl text-slate-800 font-medium">
          <MathText text={question.problem} />
        </div>
      </div>

      <div className="space-y-4">
        {question.type === QuestionType.SINGLE_INPUT && (
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !showFeedback && answer && checkAnswer()}
            disabled={showFeedback}
            placeholder="Введите ответ"
            className="w-full p-4 bg-slate-900 text-white border-2 border-slate-700 rounded-xl focus:border-indigo-400 focus:outline-none text-xl font-semibold placeholder:text-slate-400 transition-colors"
          />
        )}

        {question.type === QuestionType.BOOLEAN && (
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setAnswer('true')}
              disabled={showFeedback}
              className={`p-4 rounded-xl border-2 font-bold text-lg transition ${
                answer === 'true' ? 'bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-100' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-200'
              }`}
            >
              Да
            </button>
            <button
              onClick={() => setAnswer('false')}
              disabled={showFeedback}
              className={`p-4 rounded-xl border-2 font-bold text-lg transition ${
                answer === 'false' ? 'bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-100' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-200'
              }`}
            >
              Нет
            </button>
          </div>
        )}

        {question.type === QuestionType.MULTIPLE_INPUT && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(question.placeholder as string[]).map((ph, idx) => (
              <input
                key={idx}
                type="text"
                value={multiAnswers[idx]}
                disabled={showFeedback}
                onChange={(e) => {
                  const newArr = [...multiAnswers];
                  newArr[idx] = e.target.value;
                  setMultiAnswers(newArr);
                }}
                placeholder={ph}
                className="w-full p-4 bg-slate-900 text-white border-2 border-slate-700 rounded-xl focus:border-indigo-400 focus:outline-none font-semibold placeholder:text-slate-400 transition-colors"
              />
            ))}
          </div>
        )}

        {question.type === QuestionType.CHOICE && (
          <div className="grid grid-cols-1 gap-2">
            {question.options?.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => setAnswer(opt)}
                disabled={showFeedback}
                className={`p-4 rounded-xl border-2 text-left font-semibold transition ${
                  answer === opt ? 'bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-100' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}
      </div>

      {!showFeedback ? (
        <button
          onClick={checkAnswer}
          disabled={!answer && multiAnswers.some(a => !a) && question.type === QuestionType.MULTIPLE_INPUT}
          className="w-full mt-8 bg-indigo-600 text-white p-4 rounded-xl font-bold text-lg hover:bg-indigo-700 disabled:opacity-50 transition shadow-lg shadow-indigo-100"
        >
          Проверить
        </button>
      ) : (
        <div className={`mt-8 p-6 rounded-xl border-2 animate-in zoom-in-95 duration-300 ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
          <div className="flex items-center gap-3 mb-2">
            {isCorrect ? (
              <span className="text-2xl">✅</span>
            ) : (
              <span className="text-2xl">❌</span>
            )}
            <h5 className={`font-bold text-xl ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
              {isCorrect ? 'Правильно!' : 'Ошибка'}
            </h5>
          </div>
          <div className="text-slate-700 mb-4 leading-relaxed">
            <MathText text={question.explanation || ''} />
          </div>
          <button
            onClick={handleNext}
            className="w-full bg-slate-800 text-white p-3 rounded-lg font-bold hover:bg-slate-900 transition shadow-md"
          >
            Следующий вопрос
          </button>
        </div>
      )}
    </div>
  );
};

export default ExerciseCard;
