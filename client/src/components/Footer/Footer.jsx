import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-primary text-secondary relative overflow-hidden">
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          <svg width="100%" height="100%" viewBox="0 0 100 100" className="absolute inset-0">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="relative border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-medium mb-6">
              Stay Ahead of the Market
            </h2>
            <p className="text-gray-400 text-lg mb-8 font-light">
              Join our exclusive community of traders. Get insights, updates, and premium content delivered directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-secondary text-primary border border-gray-300 focus:border-primary focus:outline-none transition-all duration-300"
              />
              <button className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h3 className="text-2xl font-display font-medium mb-4">
                StoicTrader
              </h3>
              <p className="text-gray-400 text-lg font-light leading-relaxed max-w-md">
                Empowering the next generation of traders with premium tools, 
                insights, and a philosophy rooted in discipline and precision.
              </p>
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-6">
              <a href="#" className="group">
                <div className="w-12 h-12 border border-gray-600 flex items-center justify-center transition-all duration-300 group-hover:border-secondary group-hover:bg-secondary">
                  <svg className="h-5 w-5 text-gray-400 group-hover:text-primary transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </div>
              </a>
              <a href="#" className="group">
                <div className="w-12 h-12 border border-gray-600 flex items-center justify-center transition-all duration-300 group-hover:border-secondary group-hover:bg-secondary">
                  <svg className="h-5 w-5 text-gray-400 group-hover:text-primary transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
              </a>
              <a href="#" className="group">
                <div className="w-12 h-12 border border-gray-600 flex items-center justify-center transition-all duration-300 group-hover:border-secondary group-hover:bg-secondary">
                  <svg className="h-5 w-5 text-gray-400 group-hover:text-primary transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.418-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.928.875 1.418 2.026 1.418 3.323s-.49 2.448-1.418 3.244c-.875.807-2.026 1.297-3.323 1.297z"/>
                  </svg>
                </div>
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-lg font-display font-medium mb-8 text-secondary">Platform</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-400 hover:text-secondary transition-colors duration-300 font-light">Home</a></li>
              <li><a href="/products" className="text-gray-400 hover:text-secondary transition-colors duration-300 font-light">Products</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-secondary transition-colors duration-300 font-light">About</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-secondary transition-colors duration-300 font-light">Contact</a></li>
            </ul>
          </div>

          {/* Trading Tools */}
          <div>
            <h4 className="text-lg font-display font-medium mb-8 text-secondary">Trading Tools</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors duration-300 font-light">Market Analysis</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors duration-300 font-light">Portfolio Tracker</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors duration-300 font-light">Risk Management</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors duration-300 font-light">Trading Signals</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-display font-medium mb-8 text-secondary">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors duration-300 font-light">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors duration-300 font-light">Documentation</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors duration-300 font-light">Community</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors duration-300 font-light">Status</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <p className="text-gray-400 text-sm font-light">
                © 2024 StoicTrader. All rights reserved.
              </p>
              <div className="hidden md:flex items-center ml-8">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                <span className="text-green-500 text-xs font-medium">All systems operational</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-8">
              <a href="#" className="text-gray-400 hover:text-secondary text-sm transition-colors duration-300 font-light">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-secondary text-sm transition-colors duration-300 font-light">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-secondary text-sm transition-colors duration-300 font-light">Security</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;