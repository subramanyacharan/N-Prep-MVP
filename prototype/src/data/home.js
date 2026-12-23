export const quizzes = [
  {
    id: 'quiz-1',
    question: 'Q1. Which is a statement true related to emergency contraceptive?',
    option: 'Consume just after menstrual blee...',
    attempted: '7054 Nurses attempted today',
  },
  {
    id: 'quiz-2',
    question: 'Q1. Which vitamin deficiency causes night blindness?',
    option: 'Vitamin A deficiency...',
    attempted: '6120 Nurses attempted today',
  },
  {
    id: 'quiz-3',
    question: 'Q1. The normal respiratory rate in adults is?',
    option: '12-20 breaths per minute...',
    attempted: '5884 Nurses attempted today',
  },
]

export const shortcuts = [
  { id: 'mpsc', label: 'MPSC DMER', icon: 'target' },
  { id: 'strategy', label: 'Strategy', icon: 'bulb' },
  { id: 'highyield', label: 'HighYield', icon: 'film' },
  { id: 'learn', label: 'Learn', icon: 'book', to: '/videos' },
  { id: 'achievers', label: 'Achievers', icon: 'chat' },
]

export const toppers = [
  { id: 't1', rank: 'AIR 4', name: 'Mehpara Rashid', plan: 'GOLD PLAN STUDENT' },
  { id: 't2', rank: 'AIR 20', name: 'Ayushi Rakhasya', plan: 'GOLD PLAN STUDENT' },
  { id: 't3', rank: 'AIR 11', name: 'NPrep Topper', plan: 'GOLD PLAN STUDENT' },
]

export const continueWatching = {
  title: 'Health care associated infections',
  duration: '96min',
}

export const notesItem = {
  title: 'Health care Associated infections',
}

export const resourceCards = [
  {
    id: 'lectures',
    title: 'Lectures',
    copy: 'Learn every concept with complete clarity',
    to: '/videos',
    tone: 'blue',
    isFree: true,
    freeLabel: '12 sample free videos',
  },
  {
    id: 'qbank',
    title: 'QBank',
    copy: 'Practice until every concept feels easy',
    to: '/qbank',
    tone: 'indigo',
    isFree: true,
    freeLabel: '8 sample free topics',
  },
  {
    id: 'tests',
    title: 'Tests',
    copy: 'Practice like real exams knowing you’re ready',
    to: '/tests',
    tone: 'sky',
    isFree: true,
    freeLabel: '6 sample free tests',
  },
  {
    id: 'mpsc',
    title: 'MPSC DMER',
    copy: 'One GOLD Plan for Prelims and Mains',
    to: '/buy',
    tone: 'navy',
    isFree: false,
  },
]
