import React from 'react';

const TramIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-8.25V15M3.375 6.75h17.25M3.375 15h17.25M4.5 6.75v10.5c0 .621.504 1.125 1.125 1.125h11.25c.621 0 1.125-.504 1.125-1.125V6.75M6.375 18.75h11.25" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v-3m0 18v-3" />
  </svg>
);

export default TramIcon;
