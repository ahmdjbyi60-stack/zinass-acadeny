import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { findLesson } from '../constants';
import { Level, Exercise, ExerciseType } from '../types';
import AudioPlayer from '../components/AudioPlayer';

const levelColorMap: { [key in Level]: string } = {
  [Level.A1]: 'bg-green-100 text-green-800',
  [Level.A2]: 'bg-blue-100 text-blue-800',
  [Level.B1]: 'bg-yellow-100 text-yellow-800',
  [Level.B2]: 'bg-orange-100 text-orange-800',
  [Level.C1]: 'bg-red-100 text-red-800',
  [Level.C2]: 'bg-purple-100 text-purple-800',
};

const ExerciseComponent: React.FC<{ exercise: Exercise }> = ({ exercise }) => {
    // Mock state for interactivity
    const [selected, setSelected] = useState<string | null>(null);

    const renderExercise = () => {
        switch (exercise.type) {
            case ExerciseType.MultipleChoice:
                return (
                    <div>
                        <p className="font-semibold mb-2">{exercise.question}</p>
                        <div className="space-y-2">
                            {exercise.options?.map((option, index) => (
                                <label key={index} className="flex items-center space-x-2 p-2 border rounded-md hover:bg-gray-50 cursor-pointer">
                                    <input type="radio" name={exercise.id} value={option} className="form-radio text-brand-primary" />
                                    <span>{option}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                );
            case ExerciseType.FillInTheBlank:
                 return (
                    <div>
                        <p className="font-semibold mb-2">Fill in the blank:</p>
                        <p className="text-lg">{exercise.question.split('______').map((part, i) => 
                            <React.Fragment key={i}>
                                {part}
                                {i < exercise.question.split('______').length - 1 && <input type="text" className="mx-2 w-32 border-b-2 border-gray-300 focus:border-brand-primary outline-none" />}
                            </React.Fragment>
                        )}</p>
                    </div>
                 );
            case ExerciseType.Matching:
                 return (
                    <div>
                        <p className="font-semibold mb-2">{exercise.question}</p>
                        <div className="grid grid-cols-2 gap-4 mt-4">
                            <div className="space-y-2">
                                {exercise.pairs?.map(p => <div key={p.term} className="p-3 bg-blue-100 rounded-md cursor-pointer">{p.term}</div>)}
                            </div>
                             <div className="space-y-2">
                                {exercise.pairs?.map(p => <div key={p.definition} className="p-3 bg-yellow-100 rounded-md cursor-pointer">{p.definition}</div>)}
                            </div>
                        </div>
                    </div>
                 );
            default:
                return null;
        }
    }
    return <div className="bg-gray-50 p-6 rounded-lg">{renderExercise()}</div>;
}


const LessonDetail = () => {
    const { lessonId } = useParams<{ lessonId: string }>();
    const [isTranscriptOpen, setIsTranscriptOpen] = useState(true);
    
    if (!lessonId) {
        return <div>Lesson ID is missing.</div>;
    }

    const lesson = findLesson(lessonId);

    if (!lesson) {
        return (
            <div className="text-center">
                <h1 className="text-2xl font-bold">Lesson not found</h1>
                <Link to="/courses" className="text-brand-primary hover:underline mt-4 inline-block">Back to Courses</Link>
            </div>
        );
    }
    
    const { title, level, duration, audioSrc, videoSrc, transcript, exercises } = lesson;

    return (
        <div className="max-w-4xl mx-auto">
            {/* Breadcrumbs */}
            <nav className="text-sm mb-4">
                <Link to="/" className="text-brand-gray hover:text-brand-dark">Home</Link> &gt; 
                <Link to="/courses" className="text-brand-gray hover:text-brand-dark"> Courses</Link> &gt; 
                <span className="text-brand-dark"> {title}</span>
            </nav>

            <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="flex justify-between items-start mb-4">
                    <h1 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark">{title}</h1>
                    <div className="flex items-center space-x-4 flex-shrink-0 ml-4">
                        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${levelColorMap[level]}`}>{level}</span>
                        <span className="text-sm text-brand-gray">{duration}</span>
                    </div>
                </div>

                {audioSrc && <div className="my-6"><AudioPlayer src={audioSrc} /></div>}
                
                {videoSrc && (
                    <div className="my-6 aspect-w-16 aspect-h-9">
                        <iframe src={videoSrc} title={title} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full rounded-lg"></iframe>
                    </div>
                )}

                {/* Transcript Section */}
                <div className="my-8">
                    <button onClick={() => setIsTranscriptOpen(!isTranscriptOpen)} className="w-full text-left font-semibold text-lg flex justify-between items-center p-3 bg-gray-100 rounded-t-md">
                        <span>Transcript</span>
                        <svg className={`w-5 h-5 transition-transform ${isTranscriptOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </button>
                    {isTranscriptOpen && (
                        <div className="p-4 border border-t-0 rounded-b-md space-y-3 bg-white">
                            {transcript.map((line, index) => (
                                <p key={index} className="flex items-start">
                                    <span className="text-brand-primary font-mono text-sm w-12">{line.timestamp}s</span>
                                    <span className="flex-1 text-brand-dark">{line.text}</span>
                                </p>
                            ))}
                        </div>
                    )}
                </div>

                {/* Exercises Section */}
                {exercises.length > 0 && (
                    <div className="my-8">
                        <h2 className="text-2xl font-bold font-serif mb-4">Interactive Exercises</h2>
                        <div className="space-y-6">
                            {exercises.map(ex => <ExerciseComponent key={ex.id} exercise={ex} />)}
                        </div>
                    </div>
                )}

                {/* Navigation */}
                <div className="flex justify-between items-center mt-12 border-t pt-6">
                    <Link to="#" className="text-brand-primary hover:underline">&laquo; Previous Lesson</Link>
                    <Link to="#" className="text-brand-primary hover:underline">Next Lesson &raquo;</Link>
                </div>
            </div>
        </div>
    );
};

export default LessonDetail;
