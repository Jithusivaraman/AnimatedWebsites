"use client";
import { motion } from "framer-motion";

export default function Sections() {
  return (
    <div id="scroll-container" className="relative w-full z-10">
      {/* Section 1: Hero */}
      <section className="h-screen w-full flex flex-col items-center justify-center text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-5xl md:text-7xl font-serif tracking-widest text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
        >
          SPIRIT OF BIG BANG
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-6 text-lg tracking-[0.4em] uppercase text-[#D4AF37]"
        >
          Titanium Ceramic
        </motion.p>
      </section>

      {/* Section 2 & 3: Explosion Space */}
      <section className="h-[200vh] w-full pointer-events-none">
        {/* Empty space to let user scroll and trigger the explosion */}
      </section>

      {/* Section 4: Highlights */}
      <section className="h-[150vh] w-full relative flex flex-col items-center justify-center">
        <div className="sticky top-1/2 -translate-y-1/2 w-full max-w-7xl px-8 flex justify-between z-20">
          <div className="w-1/3 space-y-48">
             <div className="group relative bg-black/70 backdrop-blur-md border border-white/10 p-8 rounded-lg shadow-2xl transition-all duration-500 hover:border-[#D4AF37]/50 hover:bg-black/80 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(212,175,55,0.1)] overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/0 via-[#D4AF37]/5 to-[#D4AF37]/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
               <h3 className="relative z-10 text-white text-3xl font-serif transition-transform duration-500 group-hover:translate-x-2 group-hover:text-[#D4AF37]">Micro-blasted Black Ceramic</h3>
               <p className="relative z-10 text-md text-gray-400 mt-4 leading-relaxed transition-all duration-500 group-hover:text-gray-200">The iconic tonneau case is forged from high-tech ceramic, offering unparalleled scratch resistance and a stealthy, matte finish.</p>
             </div>
             <div className="group relative bg-black/70 backdrop-blur-md border border-white/10 p-8 rounded-lg shadow-2xl transition-all duration-500 hover:border-[#D4AF37]/50 hover:bg-black/80 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(212,175,55,0.1)] overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/0 via-[#D4AF37]/5 to-[#D4AF37]/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
               <h3 className="relative z-10 text-white text-3xl font-serif transition-transform duration-500 group-hover:translate-x-2 group-hover:text-[#D4AF37]">Sapphire Dial</h3>
               <p className="relative z-10 text-md text-gray-400 mt-4 leading-relaxed transition-all duration-500 group-hover:text-gray-200">Revealing the mechanical heart. The skeletonized dial offers an unobstructed view into the complex, hand-finished movement.</p>
             </div>
          </div>
          <div className="w-1/3 flex items-center pt-32">
             <div className="group relative bg-black/70 backdrop-blur-md border border-white/10 p-8 rounded-lg shadow-2xl transition-all duration-500 hover:border-[#D4AF37]/50 hover:bg-black/80 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(212,175,55,0.1)] overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/0 via-[#D4AF37]/5 to-[#D4AF37]/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
               <h3 className="relative z-10 text-white text-3xl font-serif transition-transform duration-500 group-hover:translate-x-2 group-hover:text-[#D4AF37]">HUB4700 Caliber</h3>
               <p className="relative z-10 text-md text-gray-400 mt-4 leading-relaxed transition-all duration-500 group-hover:text-gray-200">A high-frequency skeleton chronograph movement, beating at 5Hz (36,000 vph) with a 50-hour power reserve.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Section 5: Reassembly Space */}
      <section className="h-[100vh] w-full pointer-events-none">
      </section>

      {/* Section 6: CTA */}
      <section className="h-screen w-full flex flex-col items-center justify-center bg-black/20 backdrop-blur-xl border-t border-white/5 z-20 relative shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <h2 className="text-5xl md:text-6xl font-serif text-white mb-12 tracking-wide drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
          The Art of Fusion
        </h2>
        <button className="group relative px-10 py-5 overflow-hidden rounded-full border border-white/20 bg-white/5 backdrop-blur-xl text-white font-medium tracking-[0.2em] uppercase text-sm hover:border-[#D4AF37] transition-all duration-700 cursor-pointer pointer-events-auto shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/0 via-[#D4AF37]/10 to-[#D4AF37]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
          <span className="relative z-10 flex items-center gap-3 group-hover:text-[#D4AF37] transition-colors duration-500">
            Explore Collection
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform transition-transform duration-500 group-hover:translate-x-1">
              <path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
            </svg>
          </span>
        </button>
      </section>
    </div>
  );
}
