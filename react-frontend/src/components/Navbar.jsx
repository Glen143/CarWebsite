import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PrimaryButton from './PrimaryButton';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    {
      id: 'home',
      label: 'Home',
      onClick: () => handleHomeClick(),
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
      )
    },
    {
      id: 'models',
      label: 'Models',
      onClick: () => scrollToSection('models'),
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
      )
    },
    {
      id: 'features',
      label: 'Features',
      onClick: () => scrollToSection('features'),
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
      )
    },
    {
      id: 'listing',
      label: 'Browse Cars',
      onClick: () => navigate('/listing'),
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
      )
    }
  ];

    // Function to scroll to top of page
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Handle home click - go to home page AND scroll to top
    const handleHomeClick = () => {
        navigate('/');
        // Scroll to top after a brief delay to ensure page is loaded
        setTimeout(() => {
            scrollToTop();
        }, 100);
    };

    // Function to scroll to sections on the landing page
    const scrollToSection = (sectionId) => {
        if (location.pathname === '/') {
            // If we're on the home page, scroll to the section
            setTimeout(() => {
                const element = document.getElementById(sectionId);
                if (element) {
                    const offset = 80; // Account for navbar height
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }, 50);
        } else {
            // If we're on another page, go to home and then scroll
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById(sectionId);
                if (element) {
                    const offset = 80; // Account for navbar height
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }, 500);
        }
    };

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (itemId) => {
        if (itemId === 'home' && location.pathname === '/') return true;
        if (itemId === 'listing' && location.pathname === '/listing') return true;
        // For section links, only show as active on the homepage
        if (location.pathname === '/' && (itemId === 'models' || itemId === 'features')) return false; // Or some other logic
        return false;
    };

    return (
        <>
            <nav className={`w-full flex justify-between items-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-3 transition-all duration-300 sticky top-0 z-50 ${isScrolled
                ? 'bg-white/80 backdrop-blur-lg shadow-md border-b border-gray-200'
                : 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100'
                }`}>
                {/* Logo Section */}
                <div
                    className="flex items-center space-x-3 cursor-pointer group flex-shrink-0"
                    onClick={handleHomeClick}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleHomeClick()}
                >
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-full flex items-center justify-center text-white font-bold text-xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg shadow-md">
                        M
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent leading-tight">
                            Macasa Motors
                        </h1>
                        <span className="text-xs text-gray-500 hidden sm:block">Your Drive, Redefined.</span>
                    </div>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-1">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={item.onClick}
                            className={`px-5 py-2.5 rounded-xl transition-all duration-200 font-medium relative group ${isActive(item.id)
                                ? (item.id === 'listing' ? 'text-pink-500 font-semibold' : 'text-blue-600 font-semibold')
                                : 'text-gray-600 hover:text-blue-600'
                                }`}
                        >
                            {/* Active indicator */}
                            {isActive(item.id) && (
                                <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 ${item.id === 'listing' ? 'bg-pink-500' : 'bg-blue-600'} rounded-full`}></div>
                            )}
                            {/* Hover effect */}
                            <div className={`absolute inset-0 rounded-xl transition-all duration-200 ${isActive(item.id)
                                ? (item.id === 'listing' ? 'bg-pink-500/10' : 'bg-blue-500/10')
                                : 'group-hover:bg-gray-100'
                                }`}></div>
                            <span className="relative z-10">{item.label}</span>
                        </button>
                    ))}
                </div>

                {/* CTA Button & Mobile Menu */}
                <div className="flex items-center space-x-3"></div>
            </nav>

            {/* Mobile Bottom Navigation */}
            <div className="fixed bottom-0 left-0 right-0 h-20 bg-white/95 backdrop-blur-lg border-t border-gray-200 shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.05)] z-50 md:hidden">
                <div className="flex justify-around items-center h-full">
                    {navItems.map((item) => (
                    <button
                            key={item.id}
                            onClick={item.onClick}
                            className={`flex flex-col items-center justify-center space-y-1 transition-all duration-200 w-full h-full ${isActive(item.id) ? (item.id === 'listing' ? 'text-pink-500' : 'text-blue-600') : 'text-gray-500 hover:text-blue-600'}`}
                    >
                            {item.icon}
                            <span className={`text-xs font-medium ${isActive(item.id) ? 'font-bold' : ''}`}>{item.label}</span>
                    </button>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Navbar;