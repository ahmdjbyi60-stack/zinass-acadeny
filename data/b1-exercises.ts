import { A1ExerciseCategory } from '../types';

export const B1_EXERCISES_CATEGORIES: A1ExerciseCategory[] = [
  {
    id: 'cat_b1_1',
    name: 'Work & Daily Life',
    exercises: [
      {
        id: 'ex_b1_1_1',
        title: 'Im Büro (At the Office)',
        objective: 'Talk about work routines, tasks, and responsibilities.',
        examples: [
          'Ich schreibe jeden Tag viele E-Mails.',
          'Mein Chef hat heute gute Laune.',
        ],
        questions: [
          {
            id: 'q_b1_1_1_a',
            type: 'fill-in-the-blank',
            text: 'Ich ______ viele E-Mails am Morgen.',
            correctAnswer: 'schreibe',
          },
          {
            id: 'q_b1_1_1_b',
            type: 'multiple-choice',
            text: 'Er ______ das Projekt gestern abgeschlossen.',
            options: ['hat', 'ist', 'wird'],
            correctAnswer: 'hat',
          },
          {
            id: 'q_b1_1_1_c',
            type: 'matching',
            text: 'Match the terms to their meanings:',
            pairs: [
              { term: 'der Kollege', definition: 'colleague' },
              { term: 'das Meeting', definition: 'meeting' },
            ],
            correctAnswer: [],
          },
        ],
      },
    ],
  },
];
