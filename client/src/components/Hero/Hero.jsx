import React from 'react';

const Hero = () => {
  const scrollToProducts = () => {
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="h-screen flex items-center justify-center bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="section-title mb-8">
            Premium Trading Apparel
          </h1>
          
          {/* Subtitle */}
          <p className="section-subtitle max-w-2xl mx-auto">
            Discover our curated collection of professional trading attire. 
            Minimal design, maximum impact. For the modern trader who values 
            both style and substance.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
            <button 
              onClick={scrollToProducts}
              className="btn-primary w-full sm:w-auto"
            >
              Shop Collection
            </button>
            <button 
              onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary w-full sm:w-auto"
            >
              Learn More
            </button>
          </div>
          

        </div>
      </div>
    </section>
  );
};

export default Hero;