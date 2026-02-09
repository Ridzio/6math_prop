
import React from 'react';
import { THEORY_CONTENT } from '../constants.ts';
import MathText from './MathText.tsx';

const Theory: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-slate-100">
        <h2 className="text-3xl font-bold mb-8 text-slate-800">{THEORY_CONTENT.title}</h2>
        <div className="space-y-10">
          {THEORY_CONTENT.sections.map((section, idx) => (
            <section key={idx} className="group">
              <h3 className="text-xl font-semibold mb-3 text-indigo-700 flex items-center gap-2">
                <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
                {section.subtitle}
              </h3>
              <div className="text-slate-600 leading-relaxed mb-4">
                <MathText text={section.content} />
              </div>
              {section.formula && (
                <div className="bg-slate-50 border border-indigo-50 rounded-lg p-4 text-center">
                  <span className="math-font text-2xl text-slate-800 italic">
                    <MathText text={section.formula} />
                  </span>
                </div>
              )}
              {section.example && (
                <div className="mt-2 text-sm italic text-slate-500">
                  Пример: <MathText text={section.example} />
                </div>
              )}
            </section>
          ))}
        </div>
        
        <div className="mt-12 bg-indigo-600 rounded-xl p-6 text-white text-center">
          <p className="text-lg mb-4">Готовы проверить знания?</p>
          <button 
             className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-bold hover:bg-indigo-50 transition"
             onClick={() => window.location.hash = '#practice'}
          >
            Начать тренажер
          </button>
        </div>
      </div>
    </div>
  );
};

export default Theory;
