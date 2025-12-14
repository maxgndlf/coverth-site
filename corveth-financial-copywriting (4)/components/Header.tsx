
import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { industryData } from '../data/industryData';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isIndustriesOpen, setIndustriesOpen] = useState(false);
  const industriesRef = useRef<HTMLLIElement>(null);

  const navLinkClasses = "text-gray-700 hover:text-brand-accent transition-colors duration-200 py-2";
  const activeLinkClasses = "text-brand-accent";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (industriesRef.current && !industriesRef.current.contains(event.target as Node)) {
        setIndustriesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const closeAllMenus = () => {
    setMobileMenuOpen(false);
    setIndustriesOpen(false);
  };

  return (
    <header className="bg-brand-light/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-xl font-bold tracking-tighter text-brand-dark" onClick={closeAllMenus}>
              CORVETH
            </Link>
          </div>
          <nav className="hidden md:flex md:items-center md:space-x-8">
            <NavLink to="/" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`} end>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>About</NavLink>
            <NavLink to="/portfolio" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>Portfolio</NavLink>
            <div className="relative" ref={industriesRef as any}>
              <button
                onClick={() => setIndustriesOpen(!isIndustriesOpen)}
                className={`${navLinkClasses} flex items-center`}
              >
                Industries
                <svg className={`w-4 h-4 ml-1 transform transition-transform duration-200 ${isIndustriesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              {isIndustriesOpen && (
                <div className="absolute top-full mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1">
                  {industryData.map((industry) => (
                    <NavLink
                      key={industry.slug}
                      to={`/industries/${industry.slug}`}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-brand-accent"
                      onClick={() => setIndustriesOpen(false)}
                    >
                      {industry.name}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
            <NavLink to="/contact" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>Contact</NavLink>
          </nav>
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-700 hover:text-brand-accent">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
            <NavLink to="/" className={({ isActive }) => `${navLinkClasses} px-3 ${isActive ? activeLinkClasses : ''}`} onClick={closeAllMenus} end>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => `${navLinkClasses} px-3 ${isActive ? activeLinkClasses : ''}`} onClick={closeAllMenus}>About</NavLink>
            <NavLink to="/portfolio" className={({ isActive }) => `${navLinkClasses} px-3 ${isActive ? activeLinkClasses : ''}`} onClick={closeAllMenus}>Portfolio</NavLink>
            {industryData.map((industry) => (
                <NavLink key={industry.slug} to={`/industries/${industry.slug}`} className="pl-6 pr-3 text-gray-700 hover:text-brand-accent transition-colors duration-200 py-2" onClick={closeAllMenus}>{industry.name}</NavLink>
            ))}
            <NavLink to="/contact" className={({ isActive }) => `${navLinkClasses} px-3 ${isActive ? activeLinkClasses : ''}`} onClick={closeAllMenus}>Contact</NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
