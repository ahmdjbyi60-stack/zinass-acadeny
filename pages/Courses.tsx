import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { COURSES_DATA } from '../constants';
import { Level, Format, Course } from '../types';
import BookOpenIcon from '../components/icons/BookOpenIcon';
import ClockIcon from '../components/icons/ClockIcon';
import ExerciseIcon from '../components/icons/ExerciseIcon';
import A1Exercises from '../components/A1Exercises';
import A2Exercises from '../components/A2Exercises';
import B1Exercises from '../components/B1Exercises';

const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
    const totalExercises = course.lessons.reduce((acc, lesson) => acc + lesson.exercises.length, 0);

    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
            <img src={course.thumbnail} alt={course.title} className="w-full h-48 object-cover"/>
            <div className="p-6 flex flex-col flex-grow">
                <span className={`px-2 py-1 mb-2 text-xs font-semibold rounded-full self-start bg-blue-100 text-blue-800`}>
                    {course.level}
                </span>
                <h3 className="text-xl font-bold text-brand-dark">{course.title}</h3>
                <p className="text-brand-gray mt-2 flex-grow">{course.description}</p>
                <div className="flex justify-between items-center mt-4 text-sm text-brand-dark border-t pt-4">
                    <div className="flex items-center space-x-2">
                        <BookOpenIcon className="w-5 h-5 text-brand-gray"/>
                        <span>{course.lessonCount} Lessons</span>
                    </div>
                     <div className="flex items-center space-x-2">
                        <ExerciseIcon className="w-5 h-5 text-brand-gray"/>
                        <span>{totalExercises} Exercises</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <ClockIcon className="w-5 h-5 text-brand-gray"/>
                        <span>~{course.estimatedHours}h</span>
                    </div>
                </div>
                <a href={`/#/lesson/${course.lessons[0].id}`} className="mt-6 w-full text-center bg-brand-primary text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                    Open Course
                </a>
            </div>
        </div>
    );
};

const Courses = () => {
    const [searchParams] = useSearchParams();
    const initialLevel = searchParams.get('level') as Level | null;

    const [levelFilter, setLevelFilter] = useState<Level | 'all'>(initialLevel || 'all');
    const [formatFilter, setFormatFilter] = useState<Format | 'all'>('all');
    const [topicFilter, setTopicFilter] = useState<string>('all');

    const filteredCourses = useMemo(() => {
        return COURSES_DATA.filter(course => {
            if (levelFilter !== 'all' && course.level !== levelFilter) return false;
            // More filters can be added here
            return true;
        });
    }, [levelFilter, formatFilter, topicFilter]);

    return (
        <div>
            <h1 className="text-4xl font-bold font-serif mb-8">Courses</h1>

            <div className="bg-white p-4 rounded-lg shadow-sm mb-8 flex flex-col md:flex-row gap-4">
                {/* Filter Controls */}
                <div className="flex-1">
                    <label htmlFor="level-filter" className="block text-sm font-medium text-gray-700">Level</label>
                    <select id="level-filter" value={levelFilter} onChange={e => setLevelFilter(e.target.value as Level | 'all')} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm rounded-md">
                        <option value="all">All Levels</option>
                        {Object.values(Level).map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                </div>
                 <div className="flex-1">
                    <label htmlFor="format-filter" className="block text-sm font-medium text-gray-700">Format</label>
                    <select id="format-filter" value={formatFilter} onChange={e => setFormatFilter(e.target.value as Format | 'all')} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm rounded-md">
                        <option value="all">All Formats</option>
                         {Object.values(Format).map(f => <option key={f} value={f}>{f}</option>)}
                    </select>
                </div>
                 <div className="flex-1">
                    <label htmlFor="topic-filter" className="block text-sm font-medium text-gray-700">Topic</label>
                    <select id="topic-filter" value={topicFilter} onChange={e => setTopicFilter(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm rounded-md">
                        <option value="all">All Topics</option>
                        <option value="travel">Travel</option>
                        <option value="business">Business</option>
                        <option value="grammar">Grammar</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCourses.map(course => (
                    <CourseCard key={course.id} course={course} />
                ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-12">
                <nav className="inline-flex rounded-md shadow">
                    <a href="#" className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-l-md hover:bg-gray-50">Previous</a>
                    <a href="#" className="px-4 py-2 text-sm font-medium text-white bg-brand-primary border border-brand-primary">1</a>
                    <a href="#" className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border-t border-b border-gray-300 hover:bg-gray-50">2</a>
                    <a href="#" className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-r-md hover:bg-gray-50">Next</a>
                </nav>
            </div>

            <div className="mt-20 pt-16 border-t border-gray-200">
                <A1Exercises />
            </div>
            
            <div className="mt-20 pt-16 border-t border-gray-200">
                <A2Exercises />
            </div>

            <div className="mt-20 pt-16 border-t border-gray-200">
                <B1Exercises />
            </div>
        </div>
    );
};

export default Courses;