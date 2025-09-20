import React from 'react';
import FlyingPosters from './flyingposter';

const FlyingPostersSection = () => {
  const items = [
    'https://picsum.photos/500/500?grayscale', 
    'https://picsum.photos/600/600?grayscale', 
    'https://picsum.photos/400/400?grayscale'
   
  ];

  return (
    <section className="w-full h-[1500vh] bg-secondary relative">
      {/* Sticky container for the gallery */}
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0">
          <FlyingPosters 
            items={items}
            planeWidth={300}
            planeHeight={300}
            distortion={2}
            scrollEase={0.03}
            cameraFov={45}
            cameraZ={18}
          />
        </div>
        
        {/* Optional overlay content */}
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white">
            <h2 className="text-4xl md:text-6xl font-display font-light mb-4">
              Interactive Gallery
            </h2>
            <p className="text-lg md:text-xl text-gray-light max-w-2xl mx-auto">
              Scroll and interact with our floating collection
            </p>
          </div>
        </div>
        
        {/* Scroll indicator - now in black */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="text-black text-center">
            <p className="text-sm mb-2 opacity-75 font-medium">Scroll to explore</p>
            <div className="w-6 h-10 border-2 border-black rounded-full mx-auto relative">
              <div className="w-1 h-3 bg-black rounded-full absolute top-2 left-1/2 transform -translate-x-1/2 animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlyingPostersSection;