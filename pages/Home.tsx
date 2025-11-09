import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import LocationPinIcon from '../components/icons/LocationPinIcon';
import ClockIcon from '../components/icons/ClockIcon';
import UserIcon from '../components/icons/UserIcon';
import { COURSES_DATA } from '../constants';
import BusIcon from '../components/icons/BusIcon';
import TramIcon from '../components/icons/TramIcon';
import PhoneIcon from '../components/icons/PhoneIcon';
import ClassroomIcon from '../components/icons/ClassroomIcon';
import LibraryIcon from '../components/icons/LibraryIcon';
import LabIcon from '../components/icons/LabIcon';
import LoungeIcon from '../components/icons/LoungeIcon';

const Home = () => {
    const [isAnimated, setIsAnimated] = useState(false);

    useEffect(() => {
        // Trigger animation shortly after component mounts
        const timer = setTimeout(() => {
            setIsAnimated(true);
        }, 100);

        return () => clearTimeout(timer); // Cleanup on unmount
    }, []);
    
    const facilities = [
        {
            Icon: ClassroomIcon,
            title: 'Modern Classrooms',
            description: 'Equipped with the latest technology to enhance your learning experience.',
        },
        {
            Icon: LibraryIcon,
            title: 'Library & Resource Center',
            description: 'Access a wide range of German books, media, and interactive learning materials to support your studies and expand your knowledge.',
        },
        {
            Icon: LabIcon,
            title: 'Computer Labs',
            description: 'Access modern labs with high-speed internet and language learning software.',
        },
        {
            Icon: LoungeIcon,
            title: 'Student Lounge',
            description: 'A comfortable space to relax, socialize, and practice German with peers.',
        },
    ];

    const whyChooseUsData = [
      {
        imgSrc: "https://i.postimg.cc/0Ng0q3Yn/Whats-App-Image-2025-11-07-a-16-40-24-9aa590eb.jpg",
        alt: "Expert Instructors",
        title: "Expert Instructors",
        description: "Learn from certified, native-speaking teachers with years of experience in guiding students to fluency."
      },
      {
        imgSrc: "https://i.postimg.cc/N07mv0f5/Whats-App-Image-2025-11-07-a-16-40-57-55ab2598.jpg",
        alt: "Comprehensive Curriculum",
        title: "Comprehensive Curriculum",
        description: "Our curriculum is aligned with the CEFR framework, ensuring you receive a structured and effective education."
      },
      {
        imgSrc: "https://i.postimg.cc/SN29NdNG/Whats-App-Image-2025-11-07-a-16-41-18-2f37faec.jpg",
        alt: "Proven Success",
        title: "Proven Success",
        description: "Join thousands of successful alumni who have achieved their language goals and unlocked new opportunities."
      }
    ];

    return (
        <div>
            {/* Hero Section */}
            <div className="h-screen w-full relative">
                {/* Background Image */}
                <img
                    src="https://i.postimg.cc/02PywNVK/website.jpg"
                    alt="A student learning German online"
                    className="w-full h-full object-cover"
                />
                {/* Dark Overlay for contrast */}
                <div className="absolute inset-0 bg-black/40"></div>

                {/* Centered Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4 overflow-hidden">
                    <h1
                        className={`text-5xl md:text-7xl font-bold font-serif mb-8 transform transition-all duration-1000 ease-out ${
                            isAnimated ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
                        }`}
                    >
                        ZINASS <span className="text-brand-red">ACADEMY</span>
                    </h1>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            to="/lesson/a1-lesson-1"
                            className={`bg-brand-red text-white font-bold py-3 px-8 rounded-full text-lg transform transition-all duration-1000 ease-out ${
                                isAnimated ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
                            }`}
                        >
                            Start your journey
                        </Link>
                        <Link
                            to="/courses"
                            className={`bg-white/20 backdrop-blur-sm border border-white text-white font-bold py-3 px-8 rounded-full text-lg transform transition-all duration-1000 ease-out ${
                                isAnimated ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
                            }`}
                        >
                            View courses
                        </Link>
                    </div>
                    
                    {/* Stats Section */}
                    <div className={`mt-20 md:mt-24 flex space-x-8 md:space-x-16 text-center transform transition-all duration-1000 ease-out delay-300 ${isAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <div>
                            <p className="text-4xl md:text-5xl font-bold">500+</p>
                            <p className="text-sm md:text-base text-gray-200 tracking-wider">Students</p>
                        </div>
                        <div>
                            <p className="text-4xl md:text-5xl font-bold">15+</p>
                            <p className="text-sm md:text-base text-gray-200 tracking-wider">Years</p>
                        </div>
                        <div>
                            <p className="text-4xl md:text-5xl font-bold">95%</p>
                            <p className="text-sm md:text-base text-gray-200 tracking-wider">Success Rate</p>
                        </div>
                    </div>

                </div>
            </div>

            {/* About Section */}
            <section className="bg-brand-light py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark mb-4">
                            About <span className="text-brand-red">ZINASS Academy</span>
                        </h2>
                        <p className="max-w-3xl mx-auto text-lg text-brand-gray">
                            We are a premier German language academy dedicated to helping students achieve their dreams of studying, working, or living in Germany.
                        </p>
                    </div>
                    
                    <div className="max-w-6xl mx-auto mt-16 grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <img 
                                src="https://i.postimg.cc/CM8rBG1S/Whats-App-Image-2025-11-07-a-16-28-36-f4a2b47a.jpg" 
                                alt="ZINASS Academy students learning German"
                                className="rounded-lg shadow-2xl w-full h-auto object-cover"
                            />
                        </div>
                        <div className="text-left">
                            <h3 className="text-2xl font-semibold font-serif text-brand-dark mb-4">
                                Your Partner in German Language Excellence
                            </h3>
                            <p className="text-brand-gray mb-4">
                                At ZINASS Academy, we understand that learning a new language opens doors to incredible opportunities. Our comprehensive programs are designed to take you from beginner to fluent, with a focus on practical communication skills.
                            </p>
                            <p className="text-brand-gray">
                                Whether you're preparing for university admission, job opportunities, or immigration to Germany, our experienced instructors guide you every step of the way with proven teaching methods and personalized support.
                            </p>

                            <div className="mt-8 flex flex-col sm:flex-row justify-start items-start sm:items-center gap-x-8 gap-y-4">
                                <div className="flex items-center gap-2 text-brand-dark">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span className="font-semibold">ISO Certified Institution</span>
                                </div>
                                <div className="flex items-center gap-2 text-brand-dark">
                                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span className="font-semibold">Trusted by thousands of students</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Facilities Section */}
            <section className="bg-white py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto">
                         <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-red mb-4">
                            Our Facilities
                        </h2>
                        <p className="text-lg text-brand-gray">
                            We provide a world-class learning environment to help you succeed.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
                        {facilities.map((facility, index) => (
                           <div key={index} className="bg-white rounded-lg shadow-lg p-8 text-center transform hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center">
                                <facility.Icon className="w-16 h-16 text-brand-red mb-6" />
                                <h3 className="text-xl font-semibold text-brand-dark mb-2">{facility.title}</h3>
                                <p className="text-brand-gray text-sm">{facility.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="bg-brand-light py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark mb-4">
                            Why Choose ZINASS Academy?
                        </h2>
                        <p className="text-lg text-brand-gray">
                            We are committed to providing the highest quality German language education.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                        {whyChooseUsData.map((item, index) => (
                            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                                <img src={item.imgSrc} alt={item.alt} className="w-full h-56 object-cover" />
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-brand-dark mb-2">{item.title}</h3>
                                    <p className="text-brand-gray">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Courses Section */}
            <section className="bg-white py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-red mb-4">
                            Unsere Deutschkurse
                        </h2>
                        <p className="text-lg text-brand-gray">
                            Find the perfect course to match your learning goals, from beginner to advanced levels.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 max-w-5xl mx-auto">
                        {COURSES_DATA.map((course) => (
                            <div key={course.id} className="bg-brand-light rounded-lg shadow-lg overflow-hidden flex flex-col group">
                                <div className="overflow-hidden">
                                    <img src={course.thumbnail} alt={course.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full self-start bg-blue-100 text-blue-800`}>
                                            {course.level}
                                        </span>
                                        <span className="text-sm text-brand-gray">{course.lessonCount} Lessons</span>
                                    </div>
                                    <h3 className="text-xl font-semibold text-brand-dark mb-2">{course.title}</h3>
                                    <p className="text-brand-gray flex-grow">{course.description}</p>
                                    <Link 
                                        to={`/courses?level=${course.level}`} 
                                        className="mt-6 block w-full text-center bg-brand-primary text-white font-semibold py-3 px-4 rounded-md hover:bg-blue-700 transition-colors"
                                    >
                                        Start Learning
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Exam Prep Section */}
            <section className="bg-white py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark mb-4">Official Exam Preparation Center</h2>
                    <p className="text-lg text-brand-gray max-w-3xl mx-auto">We are a certified preparation center for all major German language exams, ensuring you have the best chance of success.</p>
                    <div className="flex justify-center items-center gap-8 md:gap-16 mt-12 flex-wrap grayscale">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Goethe-Institut_Logo.svg/1200px-Goethe-Institut_Logo.svg.png" alt="Goethe Institut Logo" className="h-12"/>
                        <img src="https://www.bildungsakademie-sachsen.de/fileadmin/_processed_/9/1/csm_telc_logo_a8dd2c1f0f.png" alt="TELC Logo" className="h-12"/>
                        <img src="https://www.testdaf.de/fileadmin/template/img/testdaf-logo.png" alt="TestDaF Logo" className="h-12"/>
                    </div>
                    <Link to="/exams" className="mt-12 inline-block bg-brand-red text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-red-700 transition-colors">
                        Explore Exam Resources
                    </Link>
                </div>
            </section>

            {/* Location Section */}
            <section className="bg-white py-16 md:py-24" dir="rtl">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark mb-4">
                            موقعنا في الدار البيضاء (Standort)
                        </h2>
                        <p className="text-lg text-brand-gray">
                            ZINASS Academy – مركز سهل الوصول إليه في قلب المدينة.
                        </p>
                    </div>

                    <div className="max-w-6xl mx-auto mt-12 grid lg:grid-cols-2 gap-12 items-center">
                        <div className="rounded-lg h-96 w-full overflow-hidden shadow-2xl">
                           <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.504286125078!2d-7.618684024844111!3d33.59223384151249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d2b635f5a8cb%3A0x5e5b8e9b6e8a0f5a!2sZinass%20Academy!5e0!3m2!1sen!2sma!4v1716309825130!5m2!1sen!2sma"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="ZINASS Academy Location"
                            ></iframe>
                        </div>
                        <div className="text-right">
                             <h3 className="text-2xl font-semibold text-brand-dark mb-6">معلومات الاتصال</h3>
                            <ul className="space-y-4 text-brand-dark">
                                <li className="flex items-start">
                                    <LocationPinIcon className="w-6 h-6 text-brand-primary ml-4 flex-shrink-0 mt-1" />
                                    <div>
                                        <strong className="font-bold">العنوان:</strong>
                                        <p>Angle BD Anoual et, Rue de la Rochefoucault, Casablanca 20250</p>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <ClockIcon className="w-6 h-6 text-brand-primary ml-4 flex-shrink-0 mt-1" />
                                    <div>
                                        <strong className="font-bold">أوقات العمل:</strong>
                                        <p>الإثنين - الجمعة (09:00 - 18:00)</p>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <PhoneIcon className="w-6 h-6 text-brand-primary ml-4 flex-shrink-0 mt-1" />
                                    <div>
                                        <strong className="font-bold">الهاتف:</strong>
                                        <p dir="ltr">0616 37 29 00</p>
                                        <p dir="ltr">0676 09 53 63</p>
                                    </div>
                                </li>
                                <li className="pt-4 mt-4 border-t border-gray-200">
                                    <strong className="font-bold mb-2 block">كيفية الوصول:</strong>
                                    <div className="flex flex-col space-y-3">
                                        <a href="https://maps.app.goo.gl/xq5WbdY7oK2zXLV38" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-brand-primary transition-colors">
                                            <BusIcon className="w-6 h-6 text-brand-primary ml-3 flex-shrink-0" />
                                            <span>محطة الحافلات (Bus Station)</span>
                                        </a>
                                        <a href="https://maps.app.goo.gl/kug3Y5CH1nkT6gbx6" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-brand-primary transition-colors">
                                            <TramIcon className="w-6 h-6 text-brand-primary ml-3 flex-shrink-0" />
                                            <span>محطة الترامواي (Tramway Station)</span>
                                        </a>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Student Life Section */}
            <section className="bg-brand-light py-16 md:py-24" dir="rtl">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark mb-4">
                           الحياة داخل الأكاديمية
                        </h2>
                        <p className="text-lg text-brand-gray">
                            تعلم ليس مجرد فصول دراسية، بل تجربة متكاملة!
                        </p>
                    </div>
                    
                    <div className="mt-12 max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg text-center">
                       <UserIcon className="w-16 h-16 mx-auto text-brand-primary -mt-16 bg-white rounded-full p-2 border-4 border-brand-light" />
                        <blockquote className="text-xl text-brand-dark italic mt-4">
                           "بفضل ZINASS Academy، تمكنت من الحصول على شهادة B2 في وقت قياسي. الأجواء رائعة والأساتذة محترفون جداً."
                        </blockquote>
                        <p className="mt-4 font-semibold text-brand-dark">— سارة م.، خريجة دورة B2</p>
                    </div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="bg-brand-dark py-16 md:py-24 text-white" dir="rtl">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4">
                           ابدأ رحلتك الآن! (Anmeldung)
                        </h2>
                    </div>
                    <form action="#" method="POST" className="mt-12 max-w-2xl mx-auto space-y-6">
                         <input 
                            type="text" 
                            name="name" 
                            placeholder="الاسم الكامل" 
                            required 
                            className="w-full bg-gray-700 border-gray-600 text-white rounded-md p-3 focus:ring-brand-primary focus:border-brand-primary transition"
                        />
                        <input 
                            type="email" 
                            name="email" 
                            placeholder="البريد الإلكتروني" 
                            required 
                            className="w-full bg-gray-700 border-gray-600 text-white rounded-md p-3 focus:ring-brand-primary focus:border-brand-primary transition"
                        />
                         <input 
                            type="tel" 
                            name="phone" 
                            placeholder="رقم الهاتف" 
                            required 
                            className="w-full bg-gray-700 border-gray-600 text-white rounded-md p-3 focus:ring-brand-primary focus:border-brand-primary transition"
                        />
                        <select 
                            name="level" 
                            required
                            className="w-full bg-gray-700 border-gray-600 text-white rounded-md p-3 focus:ring-brand-primary focus:border-brand-primary transition"
                        >
                            <option value="" disabled selected>المستوى الحالي (A1, B1, لا يوجد)</option>
                            <option value="A1">A1</option>
                            <option value="B1">B1</option>
                            <option value="None">لا يوجد</option>
                        </select>
                        <textarea 
                            name="message" 
                            placeholder="رسالة قصيرة أو ملاحظات" 
                            rows={4}
                            className="w-full bg-gray-700 border-gray-600 text-white rounded-md p-3 focus:ring-brand-primary focus:border-brand-primary transition"
                        ></textarea>
                        <button 
                            type="submit"
                            className="w-full bg-brand-primary hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md transition-colors text-lg"
                        >
                            إرسال طلب التسجيل
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default Home;