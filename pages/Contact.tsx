import React from 'react';
import LocationPinIcon from '../components/icons/LocationPinIcon';
import ClockIcon from '../components/icons/ClockIcon';
import PhoneIcon from '../components/icons/PhoneIcon';
import FacebookIcon from '../components/icons/FacebookIcon';
import InstagramIcon from '../components/icons/InstagramIcon';

const Contact = () => {
    return (
        <div>
            <h1 className="text-4xl font-bold font-serif mb-4 text-center">Kontakt / التواصل</h1>
            <p className="text-lg text-brand-gray mb-12 max-w-3xl mx-auto text-center">
                We're here to help you start your German language journey. Reach out to us with any questions or to enroll in a course.
            </p>

            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
                {/* Contact Info and Map */}
                <div className="space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold font-serif mb-4">Our Location</h2>
                        <div className="rounded-lg h-80 w-full overflow-hidden shadow-lg">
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
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-brand-dark mb-4">Contact Details</h3>
                        <ul className="space-y-3 text-brand-dark">
                            <li className="flex items-start">
                                <LocationPinIcon className="w-5 h-5 text-brand-primary mr-3 flex-shrink-0 mt-1" />
                                <span>Angle BD Anoual et, Rue de la Rochefoucault, Casablanca 20250</span>
                            </li>
                            <li className="flex items-start">
                                <PhoneIcon className="w-5 h-5 text-brand-primary mr-3 flex-shrink-0 mt-1" />
                                <div>
                                    <p>0616-37 29 00</p>
                                    <p>0676-09 53 63</p>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <ClockIcon className="w-5 h-5 text-brand-primary mr-3 flex-shrink-0 mt-1" />
                                <span>الإثنين - الجمعة (09:00 - 18:00)</span>
                            </li>
                        </ul>
                    </div>
                     <div>
                        <h3 className="text-xl font-semibold text-brand-dark mb-4">Follow Us</h3>
                         <div className="flex space-x-4">
                            <a href="https://www.facebook.com/share/1GTkULi6oM/" target="_blank" rel="noopener noreferrer" className="text-brand-dark hover:text-brand-primary transition-colors" aria-label="Facebook">
                                <FacebookIcon className="w-7 h-7" />
                            </a>
                            <a href="https://www.instagram.com/zinass_personal?utm_source=qr&igsh=ODhzNnFlN3kzczh2" target="_blank" rel="noopener noreferrer" className="text-brand-dark hover:text-brand-primary transition-colors" aria-label="Instagram">
                                <InstagramIcon className="w-7 h-7" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white p-8 rounded-lg shadow-lg">
                     <h2 className="text-2xl font-bold font-serif mb-6 text-center" dir="rtl">
                       ابدأ رحلتك الآن! (Anmeldung)
                    </h2>
                    <form action="#" method="POST" className="space-y-6" dir="rtl">
                         <input 
                            type="text" 
                            name="name" 
                            placeholder="الاسم الكامل" 
                            required 
                            className="w-full bg-gray-100 border-gray-300 text-brand-dark rounded-md p-3 focus:ring-brand-primary focus:border-brand-primary transition"
                        />
                        <input 
                            type="email" 
                            name="email" 
                            placeholder="البريد الإلكتروني" 
                            required 
                            className="w-full bg-gray-100 border-gray-300 text-brand-dark rounded-md p-3 focus:ring-brand-primary focus:border-brand-primary transition"
                        />
                         <input 
                            type="tel" 
                            name="phone" 
                            placeholder="رقم الهاتف" 
                            required 
                            className="w-full bg-gray-100 border-gray-300 text-brand-dark rounded-md p-3 focus:ring-brand-primary focus:border-brand-primary transition"
                        />
                        <select 
                            name="level" 
                            required
                            className="w-full bg-gray-100 border-gray-300 text-brand-dark rounded-md p-3 focus:ring-brand-primary focus:border-brand-primary transition"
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
                            className="w-full bg-gray-100 border-gray-300 text-brand-dark rounded-md p-3 focus:ring-brand-primary focus:border-brand-primary transition"
                        ></textarea>
                        <button 
                            type="submit"
                            className="w-full bg-brand-primary hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md transition-colors text-lg"
                        >
                            إرسال طلب التسجيل
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
