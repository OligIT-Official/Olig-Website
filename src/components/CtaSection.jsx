// src/components/CtaSection.jsx
import React from 'react';

export default function CtaSection() {
  return (
    <section className="flex justify-center w-full px-6 py-20 bg-white">
      <div className="w-full max-w-6xl relative overflow-hidden rounded-[2.5rem] bg-[#1a1a1a] flex flex-col md:flex-row items-center justify-between p-10 md:p-16 shadow-2xl min-h-[400px]">
        
        {/* Dark Grid Background */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{ 
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.15) 1px, transparent 1px)', 
            backgroundSize: '40px 40px' 
          }}
        />

        {/* Left Content (Text & Button) */}
        <div className="relative z-10 flex flex-col items-start w-full gap-4 md:w-1/2">
          <h2 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
            <span className="text-[#E85D26] italic font-serif pr-2">Start</span> 
            <span className="text-[#8c8c8c]">to Build</span><br/>
            <span className="text-[#8c8c8c]">Your </span>
            {/* Outline Text Effect */}
            <span 
              className="font-sans text-transparent" 
              style={{ WebkitTextStroke: '2px #E85D26' }}
            >
              Project.
            </span>
          </h2>
          
          <p className="max-w-md mt-2 text-sm font-medium leading-relaxed text-gray-400 md:text-base">
            A bold, dark-themed website for a next-generation social music platform that connects
          </p>

          <button className="mt-6 bg-white text-black px-10 py-3.5 rounded-full font-bold text-sm hover:bg-[#E85D26] hover:text-white transition-colors duration-300 w-fit">
            talk to us
          </button>
        </div>

        {/* Right Content (3D Cards) */}
        <div className="relative z-10 flex justify-center w-full h-full mt-16 md:w-1/2 md:mt-0 md:justify-end">
          <div className="relative w-full max-w-[320px] aspect-video">
            {/* Back Card */}
            <div className="absolute top-0 right-10 w-52 h-36 bg-gradient-to-br from-[#c45223] to-[#261005] rounded-[2rem] shadow-2xl opacity-90 transform translate-x-4 -translate-y-4"></div>
            {/* Front Card */}
            <div className="absolute top-12 right-0 w-60 h-40 bg-gradient-to-br from-[#d95c27] to-[#361608] rounded-[2rem] shadow-2xl z-10"></div>
          </div>
        </div>

      </div>
    </section>
  );
}