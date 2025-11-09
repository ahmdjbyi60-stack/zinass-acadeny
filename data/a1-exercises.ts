import { A1ExerciseCategory } from '../types';

export const A1_EXERCISES_CATEGORIES: A1ExerciseCategory[] = [
  {
    id: 'cat1',
    name: 'Vocabulary & Daily Life',
    exercises: [
      {
        id: 'ex1',
        title: 'Begrüßungen und Vorstellen (Greetings and Introductions)',
        objective: 'Learn to greet people and introduce yourself.',
        examples: [
          '„Hallo! Ich heiße Lena. Wie heißt du?“',
          '„Ich komme aus Deutschland.“'
        ],
        questions: [
          { id: 'q1a', type: 'multiple-choice', text: 'Guten ______!', options: ['Morgen', 'Danke', 'Bitte'], correctAnswer: 'Morgen' },
          { id: 'q1b', type: 'fill-in-the-blank', text: 'Ich heiße ______.', correctAnswer: 'your name' },
          { id: 'q1c', type: 'multiple-choice', text: 'Choose the correct response: „Wie geht’s?“', options: ['Gut, danke.', 'Ich komme aus Berlin.'], correctAnswer: 'Gut, danke.' },
        ],
      },
      {
        id: 'ex2',
        title: 'Im Café (At the Café)',
        objective: 'Practice ordering food and drinks.',
        examples: [
          '„Ich möchte einen Kaffee, bitte.“',
          '„Was kostet das?“'
        ],
        questions: [
          { id: 'q2a', type: 'matching', text: 'Match the German words with their English meanings:', pairs: [{ term: 'Kaffee', definition: 'Coffee' }, { term: 'Milch', definition: 'Milk' }, { term: 'Wasser', definition: 'Water' }], correctAnswer: [] },
          { id: 'q2b', type: 'fill-in-the-blank', text: 'Ich möchte ______ Tee.', correctAnswer: 'einen' },
        ],
      },
    ],
  },
  {
    id: 'cat2',
    name: 'Grammar & Sentences',
    exercises: [
      {
        id: 'ex3',
        title: 'Personalpronomen (Personal Pronouns)',
        objective: 'Learn and practice German personal pronouns.',
        examples: ['ich, du, er, sie, es, wir, ihr, sie'],
        questions: [
          { id: 'q3a', type: 'fill-in-the-blank', text: '______ bin Ahmed.', correctAnswer: 'Ich' },
          { id: 'q3b', type: 'fill-in-the-blank', text: '______ bist meine Freundin.', correctAnswer: 'Du' },
          { id: 'q3c', type: 'fill-in-the-blank', text: '______ sind Lehrer.', correctAnswer: 'Wir' },
        ],
      },
      {
        id: 'ex4',
        title: 'Verben im Präsens (Verbs in Present Tense)',
        objective: 'Conjugate common verbs correctly.',
        examples: ['spielen → ich spiele, du spielst, er spielt …'],
        questions: [
          { id: 'q4a', type: 'fill-in-the-blank', text: 'Ich ______ Fußball.', correctAnswer: 'spiele' },
          { id: 'q4b', type: 'fill-in-the-blank', text: 'Du ______ gern Gitarre.', correctAnswer: 'spielst' },
          { id: 'q4c', type: 'fill-in-the-blank', text: 'Er ______ in Berlin.', correctAnswer: 'wohnt' },
        ],
      },
    ],
  },
    {
    id: 'cat3',
    name: 'Listening & Understanding',
    exercises: [
      {
        id: 'ex5',
        title: 'Short Dialogue',
        objective: 'Read a short dialogue and answer questions.',
        examples: [],
        questions: [
          { 
            id: 'q5a', 
            type: 'dialogue', 
            text: 'Read the dialogue and answer the questions below.', 
            dialogue: [
                { speaker: 'Anna', line: 'Hallo, Maria! Wie geht es dir?' },
                { speaker: 'Maria', line: 'Gut, danke. Und dir?' },
                { speaker: 'Anna', line: 'Auch gut, danke schön!' },
            ],
            correctAnswer: '',
          },
        ],
      },
    ],
  },
  {
    id: 'cat4',
    name: 'Everyday Situations',
    exercises: [
      {
        id: 'ex6',
        title: 'Einkaufen (Shopping)',
        objective: 'Practice basic shopping vocabulary and conversation.',
        examples: [
          '„Wie viel kostet das?“',
          '„Das kostet fünf Euro.“'
        ],
        questions: [
          { id: 'q6a', type: 'fill-in-the-blank', text: 'Was kostet die Milch?', correctAnswer: '2 Euro' },
          { id: 'q6b', type: 'fill-in-the-blank', text: 'Die Milch kostet ______ Euro.', correctAnswer: 'zwei' },
        ],
      },
       {
        id: 'ex7',
        title: 'Uhrzeit (Telling Time)',
        objective: 'Learn how to tell time in German.',
        examples: ['„Wie spät ist es?“ → „Es ist halb neun.“'],
        questions: [
          { id: 'q7a', type: 'matching', text: 'Match the times:', pairs: [{ term: '7:00', definition: 'sieben Uhr' }, { term: '8:30', definition: 'halb neun' }, { term: '9:15', definition: 'Viertel nach neun' }], correctAnswer: [] },
        ],
      },
    ],
  },
];