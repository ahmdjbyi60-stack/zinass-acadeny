import React from 'react';
import { Link } from 'react-router-dom';
import UniversityIcon from '../components/icons/UniversityIcon';
import VisaIcon from '../components/icons/VisaIcon';
import AccommodationIcon from '../components/icons/AccommodationIcon';
import BriefcaseIcon from '../components/icons/BriefcaseIcon';
import LandmarkIcon from '../components/icons/LandmarkIcon';
import PhoneIcon from '../components/icons/PhoneIcon';

const servicesData = [
    {
        Icon: UniversityIcon,
        title: 'University Admission Support',
        description: 'We guide you through the entire university application process, from choosing the right program to preparing your documents.',
    },
    {
        Icon: VisaIcon,
        title: 'Visa & Immigration Assistance',
        description: 'Our experts provide step-by-step support for your student visa application, ensuring all requirements are met.',
    },
    {
        Icon: AccommodationIcon,
        title: 'Accommodation Services',
        description: 'We help you find safe and affordable housing, from student dormitories to private apartments, before you arrive in Germany.',
    },
    {
        Icon: BriefcaseIcon,
        title: 'Career & Job Placement',
        description: 'Get help with resume building, interview preparation, and connecting with potential employers in Germany.',
    },
    {
        Icon: LandmarkIcon,
        title: 'Cultural Integration Programs',
        description: 'Join our workshops and events to learn about German culture, customs, and daily life for a smooth transition.',
    },
    {
        Icon: PhoneIcon,
        title: 'Ongoing Support',
        description: 'Once in Germany, you can rely on our continued support for any questions or challenges you might face.',
    },
];

// FIX: Explicitly type ServiceCard as React.FC to ensure the 'key' prop is handled correctly by TypeScript.
const ServiceCard: React.FC<{ Icon: React.FC<{className?: string}>, title: string, description: string }> = ({ Icon, title, description }) => (
    <div className="bg-white rounded-lg shadow-lg p-8 text-center transform hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center">
        <Icon className="w-16 h-16 text-brand-red mb-6" />
        <h3 className="text-xl font-semibold text-brand-dark mb-2">{title}</h3>
        <p className="text-brand-gray text-sm flex-grow">{description}</p>
    </div>
);


const Services = () => {
    return (
        <div>
            {/* Hero Section */}
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold font-serif text-brand-dark">Our Services / خدماتنا</h1>
                <p className="text-lg text-brand-gray mt-4 max-w-3xl mx-auto">
                    Beyond language courses, we offer a complete support system to help you succeed in your journey to Germany.
                </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                {servicesData.map((service, index) => (
                    <ServiceCard key={index} {...service} />
                ))}
            </div>

            {/* Detailed Section */}
            <section className="bg-brand-light py-20 rounded-lg">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                        <div className="order-2 lg:order-1">
                             <h2 className="text-3xl font-bold font-serif text-brand-dark mb-4">
                                Your Gateway to German Universities
                            </h2>
                            <p className="text-brand-gray mb-4">
                                Navigating the German higher education system can be complex. Our dedicated team simplifies the process by providing personalized counseling, helping you select the best universities and courses that match your academic profile and career aspirations.
                            </p>
                            <p className="text-brand-gray">
                                From verifying your documents and filling out application forms to preparing you for admission interviews, we stand by you at every step, maximizing your chances of acceptance into your dream university.
                            </p>
                             <Link 
                                to="/contact" 
                                className="mt-8 inline-block bg-brand-primary text-white font-bold py-3 px-6 rounded-md hover:bg-blue-700 transition-colors"
                            >
                                Get Admission Help
                            </Link>
                        </div>
                         <div className="order-1 lg:order-2">
                            <img 
                                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                                alt="Students celebrating graduation"
                                className="rounded-lg shadow-2xl w-full h-auto object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>
            
            {/* CTA Section */}
            <section className="bg-brand-dark text-white py-20 mt-24 text-center rounded-lg">
                 <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold font-serif mb-4">Ready to Start Your Journey?</h2>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
                        Let us handle the details so you can focus on your studies. Contact us today for a free consultation and let's plan your future in Germany together.
                    </p>
                    <Link to="/contact" className="bg-brand-red text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-red-700 transition-colors">
                        Book a Free Consultation
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Services;
