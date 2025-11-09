import { Level, ContentType, Format, Course, Lesson, ExerciseType, ContentItem } from './types';

export const ALL_LEVELS: Level[] = [Level.A1, Level.A2, Level.B1, Level.B2, Level.C1, Level.C2];

const LESSONS_DATA: Lesson[] = [
    {
        id: 'a1-lesson-1',
        type: ContentType.Lesson,
        title: 'Greetings and Introductions',
        description: 'Learn how to say hello and introduce yourself in German.',
        level: Level.A1,
        duration: '15 min',
        tags: ['Basics', 'Speaking'],
        thumbnail: 'https://picsum.photos/seed/a1-lesson-1/400/225',
        format: Format.Audio,
        audioSrc: '/mock-audio.mp3',
        transcript: [
            { timestamp: 0, text: 'Hallo! Wie geht es Ihnen?' },
            { timestamp: 3, text: 'Mir geht es gut, danke. Und Ihnen?' },
            { timestamp: 6, text: 'Auch gut. Ich heiße Anna.' },
            { timestamp: 9, text: 'Freut mich, ich bin Klaus.' },
        ],
        exercises: [
            {
                id: 'ex1',
                type: ExerciseType.MultipleChoice,
                question: 'How do you say "Hello" formally?',
                options: ['Tschüss', 'Hallo', 'Guten Tag', 'Danke'],
                correctAnswer: 'Guten Tag'
            },
            {
                id: 'ex2',
                type: ExerciseType.FillInTheBlank,
                question: 'Ich heiße ______.',
                blanks: ['name'],
                correctAnswer: 'Klaus'
            }
        ]
    },
    {
        id: 'a1-lesson-2',
        type: ContentType.Lesson,
        title: 'Asking for Directions',
        description: 'Learn the basic phrases to ask for and understand directions.',
        level: Level.A1,
        duration: '20 min',
        tags: ['Travel', 'Vocabulary'],
        thumbnail: 'https://picsum.photos/seed/a1-lesson-2/400/225',
        format: Format.Video,
        videoSrc: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        transcript: [
            { timestamp: 0, text: 'Entschuldigung, wo ist der Bahnhof?' },
            { timestamp: 4, text: 'Gehen Sie geradeaus und dann links.' },
            { timestamp: 8, text: 'Vielen Dank!' },
        ],
        exercises: []
    },
    {
        id: 'a2-lesson-1',
        type: ContentType.Lesson,
        title: 'Talking about the Past',
        description: 'Learn how to form and use the Perfekt tense to describe past events.',
        level: Level.A2,
        duration: '25 min',
        tags: ['Grammar', 'Speaking', 'A2'],
        thumbnail: 'https://picsum.photos/seed/a2-lesson-1/400/225',
        format: Format.Audio,
        audioSrc: '/mock-audio.mp3',
        transcript: [
            { timestamp: 0, text: 'Was hast du gestern gemacht?' },
            { timestamp: 3, text: 'Ich habe Fußball gespielt.' },
            { timestamp: 6, text: 'Und du? Bist du ins Kino gegangen?' },
            { timestamp: 9, text: 'Ja, ich bin mit Freunden ins Kino gegangen.' },
        ],
        exercises: [
            {
                id: 'ex-a2-1',
                type: ExerciseType.FillInTheBlank,
                question: 'Ich ______ gestern einen Film ______. (sehen)',
                blanks: ['habe', 'gesehen'],
                correctAnswer: 'habe gesehen'
            },
        ]
    },
    {
        id: 'b1-lesson-1',
        type: ContentType.Lesson,
        title: 'Discussing Hobbies',
        description: 'Expand your vocabulary to talk about your hobbies and interests.',
        level: Level.B1,
        duration: '25 min',
        tags: ['Conversation', 'Vocabulary'],
        thumbnail: 'https://picsum.photos/seed/b1-lesson-1/400/225',
        format: Format.Audio,
        audioSrc: '/mock-audio.mp3',
        transcript: [
            { timestamp: 0, text: 'Was sind deine Hobbys?' },
            { timestamp: 3, text: 'Ich spiele gern Fußball und lese Bücher.' },
        ],
        exercises: [
            {
                id: 'ex3',
                type: ExerciseType.Matching,
                question: 'Match the hobby to the activity.',
                pairs: [
                    { term: 'Lesen', definition: 'Reading' },
                    { term: 'Schwimmen', definition: 'Swimming' },
                    { term: 'Kochen', definition: 'Cooking' },
                    { term: 'Reisen', definition: 'Traveling' },
                ]
            }
        ]
    },
    {
        id: 'b2-lesson-1',
        type: ContentType.Lesson,
        title: 'Expressing Opinions and Debating',
        description: 'Learn advanced phrases and structures for expressing opinions, agreeing, and disagreeing in formal discussions.',
        level: Level.B2,
        duration: '30 min',
        tags: ['Speaking', 'Advanced', 'Debate'],
        thumbnail: 'https://picsum.photos/seed/b2-lesson-1/400/225',
        format: Format.Audio,
        audioSrc: '/mock-audio.mp3',
        transcript: [
            { timestamp: 0, text: 'Meiner Meinung nach ist dieses Thema sehr komplex.' },
            { timestamp: 4, text: 'Ich stimme Ihnen vollkommen zu.' },
            { timestamp: 8, text: 'Da bin ich anderer Meinung.' },
        ],
        exercises: [
            {
                id: 'ex-b2-1',
                type: ExerciseType.FillInTheBlank,
                question: 'Ich bin der ______, dass wir mehr tun sollten. (Meinung)',
                blanks: ['Meinung'],
                correctAnswer: 'Meinung'
            }
        ]
    },
];

export const COURSES_DATA: Course[] = [
    {
        id: 'a1-course',
        type: ContentType.Course,
        title: 'German for Beginners (A1)',
        description: 'Master the basics of German, from greetings to simple conversations. Your first step to fluency.',
        level: Level.A1,
        tags: ['Beginner', 'Comprehensive'],
        thumbnail: 'https://picsum.photos/seed/a1-course/400/225',
        format: Format.Audio,
        lessonCount: 2,
        estimatedHours: 10,
        lessons: [LESSONS_DATA[0], LESSONS_DATA[1]]
    },
    {
        id: 'a2-course',
        type: ContentType.Course,
        title: 'Stepping Up German (A2)',
        description: 'Expand your German skills with past tenses, dative pronouns, and more complex sentence structures.',
        level: Level.A2,
        tags: ['Intermediate', 'Comprehensive'],
        thumbnail: 'https://picsum.photos/seed/a2-course/400/225',
        format: Format.Audio,
        lessonCount: 1,
        estimatedHours: 12,
        lessons: [LESSONS_DATA[2]]
    },
    {
        id: 'b1-course',
        type: ContentType.Course,
        title: 'Intermediate German (B1)',
        description: 'Build on your knowledge and start having more complex conversations.',
        level: Level.B1,
        tags: ['Intermediate', 'Speaking'],
        thumbnail: 'https://picsum.photos/seed/b1-course/400/225',
        format: Format.Audio,
        lessonCount: 1,
        estimatedHours: 15,
        lessons: [LESSONS_DATA[3]]
    },
    {
        id: 'b2-course',
        type: ContentType.Course,
        title: 'Advanced German Discussions (B2)',
        description: 'Perfect your conversational skills for academic and professional settings. Learn to debate, persuade, and discuss complex topics with confidence.',
        level: Level.B2,
        tags: ['Advanced', 'Speaking', 'Professional'],
        thumbnail: 'https://picsum.photos/seed/b2-course/400/225',
        format: Format.Audio,
        lessonCount: 1,
        estimatedHours: 20,
        lessons: [LESSONS_DATA[4]]
    },
];

export const PODCASTS_VIDEOS_DATA: ContentItem[] = [
    {
        id: 'podcast-1',
        type: ContentType.Podcast,
        title: 'Kaffeeklatsch',
        description: 'A weekly podcast discussing German culture and everyday life.',
        level: Level.B2,
        duration: '30 min',
        tags: ['Culture', 'Listening'],
        thumbnail: 'https://picsum.photos/seed/podcast-1/400/225',
        format: Format.Audio,
    },
    {
        id: 'video-1',
        type: ContentType.Video,
        title: 'A Trip to Berlin',
        description: 'Explore the vibrant city of Berlin in this immersive video tour.',
        level: Level.A2,
        duration: '10 min',
        tags: ['Travel', 'Video'],
        thumbnail: 'https://picsum.photos/seed/video-1/400/225',
        format: Format.Video,
    },
     {
        id: 'podcast-2',
        type: ContentType.Podcast,
        title: 'Langsam Gesprochene Nachrichten',
        description: 'The latest news from Germany, spoken slowly and clearly for learners.',
        level: Level.B1,
        duration: '5 min',
        tags: ['News', 'Listening'],
        thumbnail: 'https://picsum.photos/seed/podcast-2/400/225',
        format: Format.Audio,
    },
];

export const GRAMMAR_NEWS_DATA: ContentItem[] = [
    {
        id: 'grammar-1',
        type: ContentType.Grammar,
        title: 'The Accusative Case',
        description: 'A quick guide to understanding and using the accusative case.',
        level: Level.A1,
        tags: ['Grammar', 'Cases'],
        thumbnail: 'https://picsum.photos/seed/grammar-1/400/225',
        format: Format.Text,
    },
    {
        id: 'news-1',
        type: ContentType.News,
        title: 'New Train Line Opens in Hamburg',
        description: 'Read a short summary of recent news in simple German.',
        level: Level.B1,
        tags: ['News', 'Reading'],
        thumbnail: 'https://picsum.photos/seed/news-1/400/225',
        format: Format.Text,
    },
];

export const ALL_CONTENT: ContentItem[] = [
    ...COURSES_DATA,
    ...LESSONS_DATA,
    ...PODCASTS_VIDEOS_DATA,
    ...GRAMMAR_NEWS_DATA
];

export function findLesson(lessonId: string): Lesson | undefined {
    return LESSONS_DATA.find(l => l.id === lessonId);
}