import React from 'react';
import FacebookIcon from './icons/FacebookIcon';
import InstagramIcon from './icons/InstagramIcon';
import PhoneIcon from './icons/PhoneIcon';

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-lg font-bold">ZINASS ACADEMY</h3>
            <p className="text-sm text-gray-400 mt-2">&copy; {new Date().getFullYear()} ZINASS ACADEMY. All rights reserved.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold">Contact Us</h3>
            <div className="mt-2 space-y-2 text-gray-300">
              <p className="flex items-center justify-center md:justify-start">
                <PhoneIcon className="w-4 h-4 mr-2" />
                <span>0616-37 29 00</span>
              </p>
              <p className="flex items-center justify-center md:justify-start">
                <PhoneIcon className="w-4 h-4 mr-2" />
                <span>0676-09 53 63</span>
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold">Follow Us</h3>
            <div className="flex space-x-4 mt-2 justify-center md:justify-start">
              <a href="https://www.facebook.com/share/1GTkULi6oM/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors" aria-label="Facebook">
                <FacebookIcon className="w-6 h-6" />
              </a>
              <a href="https://www.instagram.com/zinass_personal?utm_source=qr&igsh=ODhzNnFlN3kzczh2" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors" aria-label="Instagram">
                <InstagramIcon className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
