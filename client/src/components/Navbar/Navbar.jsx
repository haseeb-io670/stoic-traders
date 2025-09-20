import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import VariableProximity from '../VariableProximity/VariableProximity';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navbarRef = useRef(null);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavigation = (path, sectionId = null) => {
    if (path === '/') {
      navigate('/');
      if (sectionId) {
        // Small delay to ensure page loads before scrolling
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    } else {
      navigate(path);
    }
    setIsMenuOpen(false);
  };

  return (
    <nav ref={navbarRef} className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm border-b border-gray-dark/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-20">
          {/* Left Side - Desktop Navigation */}
          <div className="hidden md:flex flex-1 justify-start">
            <div className="flex items-baseline space-x-8">
              <button
                onClick={() => handleNavigation('/', 'home')}
                className="nav-link"
              >
                Home
              </button>
              <button
                onClick={() => handleNavigation('/products')}
                className="nav-link"
              >
                Products
              </button>
              <button
                onClick={() => handleNavigation('/about')}
                className="nav-link"
              >
                About
              </button>
              <button
                onClick={() => handleNavigation('/contact')}
                className="nav-link"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Center - Animated Logo */}
          <div className="flex-shrink-0 absolute left-1/2 transform -translate-x-1/2 md:relative md:left-auto md:transform-none">
            <VariableProximity
              label="StoicTrader"
              fromFontVariationSettings="'wght' 400, 'opsz' 14"
              toFontVariationSettings="'wght' 900, 'opsz' 144"
              containerRef={navbarRef}
              radius={80}
              falloff="exponential"
              className="text-2xl font-semibold text-primary cursor-pointer"
              onClick={() => handleNavigation('/')}
              style={{
                fontFamily: '"Roboto Flex", sans-serif',
                letterSpacing: '0.02em'
              }}
            />
          </div>

          {/* Right Side - Cart */}
          <div className="hidden md:flex flex-1 justify-end">
            <button className="flex items-center space-x-2 text-primary hover:text-gray-medium transition-colors duration-200">
              <svg 
                className="w-6 h-6" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9M17 21a2 2 0 100-4 2 2 0 000 4zM9 21a2 2 0 100-4 2 2 0 000 4z" 
                />
              </svg>
              <span className="text-sm font-medium">Cart (0)</span>
            </button>
          </div>

          {/* Mobile menu button and cart */}
          <div className="md:hidden flex items-center space-x-4">
            <button className="flex items-center space-x-1 text-primary hover:text-gray-medium transition-colors duration-200">
              <svg 
                className="w-5 h-5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9M17 21a2 2 0 100-4 2 2 0 000 4zM9 21a2 2 0 100-4 2 2 0 000 4z" 
                />
              </svg>
              <span className="text-xs">0</span>
            </button>
            <button
              onClick={toggleMenu}
              className="text-primary hover:text-gray-medium focus:outline-none focus:text-gray-medium"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 border-t border-gray-dark">
              <button
                onClick={() => handleNavigation('/', 'home')}
                className="block w-full text-left px-3 py-2 nav-link"
              >
                Home
              </button>
              <button
                onClick={() => handleNavigation('/products')}
                className="block w-full text-left px-3 py-2 nav-link"
              >
                Products
              </button>
              <button
                onClick={() => handleNavigation('/about')}
                className="block w-full text-left px-3 py-2 nav-link"
              >
                About
              </button>
              <button
                onClick={() => handleNavigation('/contact')}
                className="block w-full text-left px-3 py-2 nav-link"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;