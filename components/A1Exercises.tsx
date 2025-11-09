import React, { useState } from 'react';
import { A1_EXERCISES_CATEGORIES } from '../data/a1-exercises';
import { A1Question, A1Exercise, A1ExerciseCategory } from '../types';

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);


// FIX: Explicitly type QuestionComponent as React.FC to ensure the 'key' prop is handled correctly by TypeScript.
const QuestionComponent: React.FC<{ question: A1Question }> = ({ question }) => {
    const [userAnswer, setUserAnswer] = useState('');
    const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

    const checkAnswer = () => {
        if (question.type === 'multiple-choice' || question.type === 'fill-in-the-blank') {
            if (typeof question.correctAnswer === 'string' && userAnswer.toLowerCase() === question.correctAnswer.toLowerCase()) {
                setFeedback('correct');
            } else {
                 setFeedback('incorrect');
            }
        }
    };
    
    const renderQuestion = () => {
        switch (question.type) {
            case 'multiple-choice':
                return (
                    <div className="space-y-2">
                        {question.options?.map((option, index) => (
                            <label key={index} className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-100 cursor-pointer">
                                <input type="radio" name={question.id} value={option} onChange={(e) => setUserAnswer(e.target.value)} className="form-radio h-4 w-4 text-brand-primary focus:ring-brand-primary" />
                                <span>{option}</span>
                            </label>
                        ))}
                    </div>
                );
            case 'fill-in-the-blank':
                return (
                     <p className="text-lg flex items-center flex-wrap">
                        {question.text.split('______').map((part, i) =>
                            <React.Fragment key={i}>
                                {part}
                                {i < question.text.split('______').length - 1 && <input type="text" onChange={(e) => setUserAnswer(e.target.value)} className="mx-2 w-32 border-b-2 border-gray-300 focus:border-brand-primary outline-none bg-transparent" placeholder="Antwort hier..." />}
                            </React.Fragment>
                        )}
                    </p>
                );
            case 'matching':
                return (
                    <p className="text-sm text-gray-500 italic">Matching exercises are for practice. Compare your answers with the pairs shown.</p>
                );
            case 'dialogue':
                return (
                    <div className="space-y-2 p-3 bg-blue-50 rounded-md">
                        {question.dialogue?.map((line, i) => <p key={i}><strong>{line.speaker}:</strong> {line.line}</p>)}
                    </div>
                );
            default: return null;
        }
    }

    return (
        <div className="p-4 border-l-4 border-gray-200">
            <p className="font-medium text-gray-800 mb-3">{question.text}</p>
            {renderQuestion()}
            {(question.type === 'multiple-choice' || question.type === 'fill-in-the-blank') && (
                <div className="mt-3 flex items-center">
                    <button onClick={checkAnswer} className="bg-brand-secondary text-brand-dark px-3 py-1 text-sm font-semibold rounded-md hover:bg-yellow-400 transition-colors">Check</button>
                    {feedback === 'correct' && <CheckIcon />}
                    {feedback === 'incorrect' && <XIcon />}
                </div>
            )}
        </div>
    )
};

// FIX: Explicitly type ExerciseCard as React.FC to ensure the 'key' prop is handled correctly by TypeScript.
const ExerciseCard: React.FC<{ exercise: A1Exercise }> = ({ exercise }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6">
                <h4 className="text-xl font-bold text-brand-dark">{exercise.title}</h4>
                <p className="text-sm text-brand-gray mt-1">{exercise.objective}</p>
                 {exercise.examples.length > 0 && (
                    <div className="my-4 p-3 bg-gray-50 rounded-md border border-gray-200">
                        <h5 className="text-sm font-semibold text-gray-600 mb-2">Examples:</h5>
                        {exercise.examples.map((ex, i) => <p key={i} className="text-gray-700 italic">"{ex}"</p>)}
                    </div>
                 )}
            </div>
            <div className="px-6 pb-6 space-y-4">
                {exercise.questions.map(q => <QuestionComponent key={q.id} question={q} />)}
            </div>
        </div>
    );
};

const A1Exercises = () => {
    return (
        <div>
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark">
                    Interactive A1 German Exercises
                </h2>
                <p className="text-lg text-brand-gray mt-2 max-w-3xl mx-auto">
                    Practice what you've learned with these interactive exercises designed for beginners.
                </p>
            </div>
            <div className="space-y-16">
                {A1_EXERCISES_CATEGORIES.map(category => (
                    <section key={category.id}>
                        <h3 className="text-2xl font-bold font-serif mb-6 border-b-2 border-brand-primary pb-3">{category.name}</h3>
                        <div className="space-y-8">
                            {category.exercises.map(exercise => (
                                <ExerciseCard key={exercise.id} exercise={exercise} />
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
};

export default A1Exercises;
