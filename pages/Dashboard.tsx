import React from 'react';
import { Link } from 'react-router-dom';
import { COURSES_DATA } from '../constants';

const Dashboard = () => {
  const coursesInProgress = COURSES_DATA.slice(0, 2);
  
  return (
    <div>
      <h1 className="text-4xl font-bold font-serif mb-8">Your Dashboard</h1>

      {/* Courses in Progress */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold font-serif mb-4">Courses in Progress</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {coursesInProgress.map((course, index) => (
            <div key={course.id} className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-bold text-lg">{course.title}</h3>
              <p className="text-sm text-brand-gray">{course.lessonCount} lessons</p>
              <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
                <div className="bg-brand-primary h-2.5 rounded-full" style={{ width: `${index === 0 ? '45%' : '75%'}` }}></div>
              </div>
              <p className="text-right text-sm text-brand-gray mt-1">{index === 0 ? '45%' : '75%'} complete</p>
              <Link to={`/lesson/${course.lessons[0].id}`} className="inline-block mt-4 bg-brand-secondary text-brand-dark font-semibold py-2 px-4 rounded-md hover:bg-yellow-400 transition-colors">
                Continue Learning
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Next Lesson */}
      <section>
        <h2 className="text-2xl font-bold font-serif mb-4">Recommended for You</h2>
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
            <div>
                <p className="text-sm text-brand-primary font-semibold">NEXT LESSON</p>
                <h3 className="font-bold text-xl mt-1">{COURSES_DATA[0].lessons[1].title}</h3>
                <p className="text-brand-gray mt-1">{COURSES_DATA[0].lessons[1].description}</p>
            </div>
             <Link to={`/lesson/${COURSES_DATA[0].lessons[1].id}`} className="bg-brand-primary text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors flex-shrink-0 ml-4">
                Start Lesson
              </Link>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
