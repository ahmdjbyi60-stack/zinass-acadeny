import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Courses from './pages/Courses';
import LessonDetail from './pages/LessonDetail';
import PodcastsVideos from './pages/PodcastsVideos';
import GrammarNews from './pages/GrammarNews';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import Exams from './pages/Exams';
import Contact from './pages/Contact';
import Services from './pages/Services';

const App = () => {
    return (
        <HashRouter>
            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/courses" element={<Courses />} />
                    <Route path="/lesson/:lessonId" element={<LessonDetail />} />
                    <Route path="/podcasts-videos" element={<PodcastsVideos />} />
                    <Route path="/grammar-news" element={<GrammarNews />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    {/* Placeholder routes */}
                    <Route path="/exercises" element={<div>Exercises Page Coming Soon</div>} />
                    <Route path="/about" element={<div>About Page Coming Soon</div>} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/exams" element={<Exams />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Layout>
        </HashRouter>
    );
};

export default App;