import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="text-center py-20">
      <h1 className="text-6xl font-bold font-serif text-brand-primary">404</h1>
      <h2 className="text-3xl font-bold text-brand-dark mt-4">Page Not Found</h2>
      <p className="text-brand-gray mt-2">Sorry, the page you are looking for does not exist.</p>
      <Link to="/" className="inline-block mt-8 bg-brand-primary text-white font-semibold py-3 px-6 rounded-md hover:bg-blue-700 transition-colors">
        Go to Homepage
      </Link>
    </div>
  );
};

export default NotFound;
