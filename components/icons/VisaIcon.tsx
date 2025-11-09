import React from 'react';

const VisaIcon = ({ className = 'w-12 h-12' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.5h16.5M3.75 8.25h16.5M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.25 4.5v15M18.75 4.5v15" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 8.25h4.5M9.75 12h4.5" />
  </svg>
);

export default VisaIcon;