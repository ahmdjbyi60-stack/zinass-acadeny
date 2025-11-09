export enum Level {
  A1 = "A1",
  A2 = "A2",
  B1 = "B1",
  B2 = "B2",
  C1 = "C1",
  C2 = "C2",
}

export enum ContentType {
  Course = "Course",
  Lesson = "Lesson",
  Podcast = "Podcast",
  Video = "Video",
  Grammar = "Grammar",
  News = "News",
}

export enum Format {
    Text = "Text",
    Audio = "Audio",
    Video = "Video",
}

export interface ContentItem {
  id: string;
  type: ContentType;
  title: string;
  description: string;
  level: Level;
  duration?: string;
  tags: string[];
  thumbnail: string;
  format: Format;
}

export interface Course extends ContentItem {
  type: ContentType.Course;
  lessonCount: number;
  estimatedHours: number;
  lessons: Lesson[];
}

export interface Lesson extends ContentItem {
  type: ContentType.Lesson;
  audioSrc?: string;
  videoSrc?: string;
  transcript: TranscriptLine[];
  exercises: Exercise[];
}

export interface TranscriptLine {
    timestamp: number;
    text: string;
}

export enum ExerciseType {
    MultipleChoice = "MultipleChoice",
    FillInTheBlank = "FillInTheBlank",
    Matching = "Matching",
}

export interface Exercise {
    id: string;
    type: ExerciseType;
    question: string;
    options?: string[];
    correctAnswer?: string | number;
    blanks?: string[];
    pairs?: { term: string; definition: string }[];
}

// A1 Exercises Types
export interface A1Question {
    id: string;
    type: 'multiple-choice' | 'fill-in-the-blank' | 'matching' | 'dialogue';
    text: string;
    options?: string[];
    correctAnswer: string | string[];
    pairs?: { term: string; definition: string }[];
    dialogue?: { speaker: string; line: string }[];
}

export interface A1Exercise {
    id: string;
    title: string;
    objective: string;
    examples: string[];
    questions: A1Question[];
}

export interface A1ExerciseCategory {
    id: string;
    name: string;
    exercises: A1Exercise[];
}