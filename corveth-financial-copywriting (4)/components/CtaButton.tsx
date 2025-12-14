
import React from 'react';
import { Link } from 'react-router-dom';

interface CtaButtonProps {
  to: string;
  children: React.ReactNode;
  className?: string;
}

const CtaButton: React.FC<CtaButtonProps> = ({ to, children, className = '' }) => {
  return (
    <Link
      to={to}
      className={`inline-block bg-brand-accent text-white font-semibold px-8 py-3 rounded-md hover:bg-brand-accent-hover transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent ${className}`}
    >
      {children}
    </Link>
  );
};

export default CtaButton;
