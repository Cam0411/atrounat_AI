
import React from 'react';

const AnimatedHeroText: React.FC = () => {
  return (
    <section className="h-screen flex flex-col items-center justify-center text-center relative overflow-hidden px-4">
       <iframe 
        src="https://player.vimeo.com/video/1162943652?background=1&autoplay=1&loop=1&muted=1&title=0&byline=0&portrait=0"
        frameBorder="0" 
        allow="autoplay; fullscreen; picture-in-picture"
        className="absolute z-0 top-0 left-0 w-full h-full object-cover"
        title="Astronaut AI Intro Video"
      ></iframe>
      <div className="absolute inset-0 bg-slate-900/50 z-10 backdrop-blur-sm"></div>

      <div className="relative z-20 flex flex-col items-center">
        <h1 className="font-black text-7xl md:text-9xl my-4 tracking-wider animated-gradient-text animate-backgroundPan">
          ASTRONAUT AI
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl font-medium leading-relaxed">
          Sản Xuất Video & Hình Ảnh Sáng Tạo Bằng AI
        </p>
      </div>
    </section>
  );
};

export default AnimatedHeroText;