import React from 'react';
import { NavLink } from 'react-router-dom';
import ChevronDownIcon from './icons/ChevronDownIcon';
import GlobeIcon from './icons/GlobeIcon';

const HomeIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5" />
  </svg>
);

const Header = () => {
  const exams = [
    { name: 'A1 – Start Deutsch 1', germanTitle: 'Goethe-Institut A1 Übungssatz 01', description: 'نموذج امتحان A1 للمبتدئين.', path: '#' },
    { name: 'A2 – Modellsatz Erwachsene', germanTitle: 'Goethe-Institut A2 Modellsatz', description: 'نموذج امتحان A2 (المستوى التالي).', path: '#' },
    { name: 'B1 – Modell-/Übungssatz Erwachsene', germanTitle: 'Goethe-Institut B1 Modellsatz', description: 'نموذج امتحان B1 للبالغين.', path: '#' },
    { name: 'B2 – Modellsatz Erwachsene', germanTitle: 'Goethe-Institut B2 Modellsatz', description: 'نموذج امتحان B2.', path: '#' },
    { name: 'C1 – Modellsatz', germanTitle: 'Goethe-Institut C1 Modellsatz', description: 'نموذج امتحان C1 للمستوى المتقدم.', path: '#' },
    { name: 'telc A1', germanTitle: 'telc/Goethe Start Deutsch 1 Übungstest', description: 'نموذج اختبار A1 بواسطة telc.', path: '#' },
    { name: 'telc A2', germanTitle: 'Übungstest A2 (Start Deutsch 2)', description: 'اختبار A2.', path: '#' },
    { name: 'telc B1', germanTitle: 'Übungstest telc Deutsch B1', description: 'نموذج اختبار B1.', path: '#' },
    { name: 'telc B2', germanTitle: 'Übungstest telc Deutsch B2', description: 'اختبار B2.', path: '#' },
    { name: 'Zusatzmaterial • Arbeitsblätter A1-C1', germanTitle: 'telc Unterrichtsmaterialien Download-Bereich', description: 'مجموعة أوراق عمل وموارد تعليمية إضافية.', path: '#' },
  ];

  const navLinks = [
    { name: 'Über uns / من نحن', path: '/about' },
    { name: 'Programme / البرامج', path: '/courses' },
    { name: 'Services / الخدمات', path: '/services' },
    { name: 'Prüfungen / الامتحانات', path: '/exams', dropdown: exams },
    { name: 'Kontakt / التواصل', path: '/contact' },
  ];
  
  const languages = [
    { name: 'Deutsch', flag: '🇩🇪' },
    { name: 'Français', flag: '🇫🇷' },
    { name: 'العربية', flag: '🇦🇪' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50">
      {/* Main Navigation */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-end items-center h-20">
          <nav className="hidden lg:flex items-center space-x-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-brand-dark hover:text-brand-primary transition-colors ${isActive ? 'text-brand-primary' : ''}`
              }
              aria-label="Home"
            >
              <HomeIcon className="w-6 h-6" />
            </NavLink>
            {navLinks.map((link) => (
              link.dropdown ? (
                <div key={link.name} className="relative group">
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `text-base font-medium text-brand-dark hover:text-brand-primary transition-colors flex items-center cursor-pointer ${isActive ? 'text-brand-primary' : ''}`
                    }
                  >
                    {link.name}
                    <ChevronDownIcon className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:rotate-180" />
                  </NavLink>
                  <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-96 bg-white rounded-lg shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 invisible group-hover:visible z-50 transform group-hover:translate-y-0 translate-y-2">
                    <div className="p-2">
                      {link.dropdown.map((item) => (
                        <a
                          key={item.name}
                          href={item.path}
                          className="block px-4 py-3 rounded-md text-sm text-brand-dark hover:bg-brand-light transition-colors"
                        >
                          <p className="font-bold">{item.name}</p>
                          <p className="text-xs text-brand-gray">{item.germanTitle}</p>
                          <p className="text-xs text-brand-gray italic">{item.description}</p>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-base font-medium text-brand-dark hover:text-brand-primary transition-colors ${isActive ? 'text-brand-primary' : ''}`
                  }
                >
                  {link.name}
                </NavLink>
              )
            ))}
            
            {/* Language Switcher */}
            <div className="pl-4 ml-4 border-l border-gray-300">
                <div className="relative group">
                  <button className="flex items-center text-brand-dark hover:text-brand-primary transition-colors focus:outline-none">
                    <GlobeIcon className="w-5 h-5" />
                    <ChevronDownIcon className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:rotate-180" />
                  </button>
                  <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 invisible group-hover:visible z-50 transform group-hover:translate-y-0 translate-y-2">
                    <div className="p-2">
                      {languages.map((lang) => (
                        <a
                          key={lang.name}
                          href="#"
                          className="flex items-center w-full text-left px-4 py-2 rounded-md text-sm text-brand-dark hover:bg-brand-light transition-colors"
                        >
                          <span className="mr-3 text-lg">{lang.flag}</span>
                          <span>{lang.name}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
