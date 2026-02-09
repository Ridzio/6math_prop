
import React from 'react';
import { AppState } from '../types';

interface HeaderProps {
  currentView: AppState;
  setView: (state: AppState) => void;
  score: number;
  total: number;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView, score, total }) => {
  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
          <span className="bg-indigo-600 text-white p-1 rounded-md">6</span>
          Математика: Пропорции
        </h1>
        <nav className="flex gap-2">
          <button
            onClick={() => setView(AppState.THEORY)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              currentView === AppState.THEORY
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Теория
          </button>
          <button
            onClick={() => setView(AppState.PRACTICE)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              currentView === AppState.PRACTICE
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Тренажер
          </button>
          {currentView === AppState.RESULTS && (
            <button
              onClick={() => setView(AppState.RESULTS)}
              className="px-4 py-2 rounded-full text-sm font-medium bg-green-500 text-white"
            >
              Результаты
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
