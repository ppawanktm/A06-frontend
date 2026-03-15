import React from 'react';

export default function Banner() {
  return (
    <div className="w-full relative h-[450px]">
      <img 
        src="/img/banner.jpg" 
        alt="Banner Background" 
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="absolute inset-0 flex items-center justify-center z-10 p-4 pt-16">
        <div className="bg-white/80 p-10 max-w-2xl text-center rounded shadow-lg backdrop-blur-sm">
          <h1 className="font-serif text-[#704F54] text-4xl font-medium mb-4">where every event finds its venue</h1>
          <p className="text-sm font-light text-[#7A6568]">Experience the epitome of elegance. From romantic weddings to exclusive soirées, discover breathtaking spaces curated to make your most cherished moments truly unforgettable.</p>
        </div>
      </div>
    </div>
  );
}