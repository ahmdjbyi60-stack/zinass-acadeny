import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    const mainClasses = isHomePage
        ? "flex-grow" // No container or padding for the homepage
        : "flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12"; // Standard layout for other pages

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
            <Header />
            <main className={mainClasses}>
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;