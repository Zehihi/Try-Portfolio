import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const sections = ['home', 'projects', 'about', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#projects', label: 'Projects' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 ease-in-out
                ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'}
                animate-fadeIn`}
    >
      <div className="container mx-auto px-6">
        <nav className="flex items-center justify-between h-20">
          <a 
            href="#home" 
            className="text-xl font-bold tracking-tight hover:text-gray-600 transition-colors"
          >
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center">
                <span className="font-bold text-lg">ZW</span>
              </div>
              <span className="hidden sm:block">ZAW EI WIN</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center space-x-8">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`relative py-2 text-sm uppercase tracking-wider hover:text-gray-600 transition-colors
                            ${activeSection === href.slice(1) ? 'text-black' : 'text-gray-500'}`}
                >
                  {label}
                  <span 
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-black transform origin-left transition-transform duration-300
                              ${activeSection === href.slice(1) ? 'scale-x-100' : 'scale-x-0'}`}
                  ></span>
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span 
                className={`w-full h-0.5 bg-black transform transition-all duration-300 
                          ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}
              ></span>
              <span 
                className={`w-full h-0.5 bg-black transition-opacity duration-300 
                          ${isMenuOpen ? 'opacity-0' : ''}`}
              ></span>
              <span 
                className={`w-full h-0.5 bg-black transform transition-all duration-300 
                          ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}
              ></span>
            </div>
          </button>
        </nav>

        {/* Mobile Navigation */}
        <div 
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out
                     ${isMenuOpen ? 'max-h-64 pb-6' : 'max-h-0'}`}
        >
          <ul className="space-y-4">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`block py-2 text-sm uppercase tracking-wider hover:text-gray-600 transition-colors
                            ${activeSection === href.slice(1) ? 'text-black' : 'text-gray-500'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
