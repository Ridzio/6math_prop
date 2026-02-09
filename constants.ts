
import { Question, QuestionType } from './types';

export const THEORY_CONTENT = {
  title: "Отношения и пропорции (6 класс)",
  sections: [
    {
      subtitle: "Отношение двух чисел",
      content: "Отношение двух чисел a и b — это их частное. Обозначается a : b или {a/b}. Оно показывает, во сколько раз первое число больше второго или какую часть первое число составляет от второго.",
      formula: "a : b = {a/b}"
    },
    {
      subtitle: "Обратное отношение",
      content: "Отношение b : a называют обратным отношению a : b.",
      example: "Для 3 : 7 обратным будет 7 : 3."
    },
    {
      subtitle: "Пропорция",
      content: "Пропорция — это равенство двух отношений.",
      formula: "{a/b} = {c/d}"
    },
    {
      subtitle: "Основное свойство пропорции",
      content: "В верной пропорции произведение крайних членов равно произведению средних членов.",
      formula: "a · d = b · c"
    },
    {
      subtitle: "Нахождение неизвестного члена",
      formula: "a = {b · c/d}  или  b = {a · d/c}"
    }
  ]
};

export const TASKS: Question[] = [
  // 1. Неизвестный член
  {
    id: 1,
    type: QuestionType.SINGLE_INPUT,
    title: "Найди x",
    problem: "x : 5 = 12 : 15",
    correctAnswer: "4",
    explanation: "Используем основное свойство пропорции: x = {5 · 12/15} = {60/15} = 4"
  },
  {
    id: 2,
    type: QuestionType.SINGLE_INPUT,
    title: "Найди y",
    problem: "7 : 9 = y : 27",
    correctAnswer: "21",
    explanation: "Используем основное свойство пропорции: y = {7 · 27/9} = 7 · 3 = 21"
  },
  {
    id: 3,
    type: QuestionType.SINGLE_INPUT,
    title: "Найди t",
    problem: "4 : 11 = 20 : t",
    correctAnswer: "55",
    explanation: "Используем основное свойство пропорции: t = {11 · 20/4} = 11 · 5 = 55"
  },
  // 2. Проверка пропорции
  {
    id: 4,
    type: QuestionType.BOOLEAN,
    title: "Является ли равенство пропорцией?",
    problem: "6 : 3 = 14 : 7",
    correctAnswer: "true",
    explanation: "Проверим: 6 · 7 = 42 и 3 · 14 = 42. Произведения равны (42 = 42), значит это пропорция."
  },
  {
    id: 5,
    type: QuestionType.BOOLEAN,
    title: "Является ли равенство пропорцией?",
    problem: "5 : 8 = 20 : 30",
    correctAnswer: "false",
    explanation: "Проверим: 5 · 30 = 150, а 8 · 20 = 160. 150 ≠ 160, значит это не пропорция."
  },
  // 3. Составь и реши
  {
    id: 6,
    type: QuestionType.SINGLE_INPUT,
    title: "Меньшее число",
    problem: "Числа относятся как 3 : 7. Большее число равно 56. Найди меньшее.",
    correctAnswer: "24",
    explanation: "Одна часть: {56/7} = 8. Меньшее число: 3 · 8 = 24."
  },
  {
    id: 7,
    type: QuestionType.SINGLE_INPUT,
    title: "Ширина прямоугольника",
    problem: "Длина и ширина относятся как 5 : 2. Длина равна 25 см. Найди ширину.",
    correctAnswer: "10",
    explanation: "Одна часть: {25/5} = 5 см. Ширина: 2 · 5 = 10 см."
  },
  // 4. Десятичные и сложные
  {
    id: 8,
    type: QuestionType.SINGLE_INPUT,
    title: "Реши пропорцию",
    problem: "0,8 : x = 4 : 10",
    correctAnswer: "2",
    explanation: "x = {0,8 · 10/4} = {8/4} = 2"
  },
  {
    id: 9,
    type: QuestionType.SINGLE_INPUT,
    title: "Реши пропорцию",
    problem: "12 : y = 18 : 6",
    correctAnswer: "4",
    explanation: "y = {12 · 6/18} = {72/18} = 4"
  },
  // 5. Текстовые задачи
  {
    id: 10,
    type: QuestionType.SINGLE_INPUT,
    title: "Вода в растворе",
    problem: "Вещество и вода относятся как 2 : 5. Сколько нужно воды (кг), если вещества 8 кг?",
    correctAnswer: "20",
    explanation: "Составим пропорцию 2 : 5 = 8 : x. x = {5 · 8/2} = 20 кг."
  },
  {
    id: 11,
    type: QuestionType.MULTIPLE_INPUT,
    title: "Масса металлов",
    problem: "Медь и цинк относятся как 3 : 2. Общая масса 50 кг. Найди массу меди и цинка.",
    placeholder: ["Медь (кг)", "Цинк (кг)"],
    correctAnswer: ["30", "20"],
    explanation: "Всего частей: 3 + 2 = 5. Одна часть: {50/5} = 10 кг. Медь: 3 · 10 = 30 кг, цинк: 2 · 10 = 20 кг."
  },
  // 6. Дополнительные задания
  {
    id: 12,
    type: QuestionType.CHOICE,
    title: "Обратное отношение",
    problem: "Найди обратное отношение к 3 : 7.",
    options: ["3 : 7", "7 : 3", "1 : 3", "1 : 7"],
    correctAnswer: "7 : 3",
    explanation: "В обратном отношении члены меняются местами: {a/b} становится {b/a}."
  },
  {
    id: 13,
    type: QuestionType.SINGLE_INPUT,
    title: "Сокращение отношения",
    problem: "Запиши отношение 8 : 24 в виде сокращенной дроби (например, {1/3}).",
    correctAnswer: "1/3",
    explanation: "8 : 24 = {8/24}. Сокращаем дробь на 8: {8:8/24:8} = {1/3}."
  },
  {
    id: 14,
    type: QuestionType.MULTIPLE_INPUT,
    title: "Сумма чисел",
    problem: "Два числа относятся как 4 : 9, а их сумма 52. Найди эти числа.",
    placeholder: ["Меньшее", "Большее"],
    correctAnswer: ["16", "36"],
    explanation: "Всего частей: 4 + 9 = 13. Одна часть: {52/13} = 4. Числа: 4 · 4 = 16 и 9 · 4 = 36."
  },
  {
    id: 15,
    type: QuestionType.SINGLE_INPUT,
    title: "Отношение времени",
    problem: "Найди отношение 1 часа к 15 минутам (в виде целого числа или дроби).",
    correctAnswer: "4",
    explanation: "1 час = 60 минут. Отношение {60/15} = 4."
  },
  {
    id: 16,
    type: QuestionType.SINGLE_INPUT,
    title: "Координата точки C",
    problem: "A(2) и B(18). Найди C, если AC : CB = 2 : 3.",
    correctAnswer: "8,4",
    explanation: "Длина AB = 18 - 2 = 16. Всего 2 + 3 = 5 частей. Одна часть = {16/5} = 3,2. AC = 2 · 3,2 = 6,4. Координата C = 2 + 6,4 = 8,4."
  }
];
