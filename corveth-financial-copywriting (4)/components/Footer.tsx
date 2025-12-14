
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-light border-t border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-4 md:space-y-0">
          <p className="text-sm text-gray-500">
            &copy; {currentYear} CORVETH. All Rights Reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-600">
            <Link to="/about" className="hover:text-brand-accent transition-colors">About</Link>
            <Link to="/portfolio" className="hover:text-brand-accent transition-colors">Portfolio</Link>
            <Link to="/contact" className="hover:text-brand-accent transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
