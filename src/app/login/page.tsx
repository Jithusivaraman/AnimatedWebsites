"use client";
import { useState, useRef, useEffect } from "react";
import { Settings } from "lucide-react";
import gsap from "gsap";
import Link from "next/link";

export default function LoginPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const userGearRef = useRef<SVGSVGElement>(null);
  const passGearRef = useRef<SVGSVGElement>(null);
  const userBorderRef = useRef<HTMLDivElement>(null);
  const passBorderRef = useRef<HTMLDivElement>(null);
  
  const [isError, setIsError] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".geneva-stripes", {
        rotation: 360,
        duration: 200,
        repeat: -1,
        ease: "none",
      });

      gsap.from(containerRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 1.5,
        ease: "elastic.out(1, 0.5)",
      });

      gsap.from(".fly-in", {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "back.out(1.7)",
        delay: 0.5,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleFocus = (gearRef: React.RefObject<SVGSVGElement>, borderRef: React.RefObject<HTMLDivElement>) => {
    gsap.to(gearRef.current, { rotation: "+=360", duration: 1, ease: "power2.out" });
    gsap.to(borderRef.current, { scaleX: 1, duration: 0.8, ease: "power3.out" });
  };

  const handleBlur = (borderRef: React.RefObject<HTMLDivElement>) => {
    gsap.to(borderRef.current, { scaleX: 0, duration: 0.5, ease: "power2.in" });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    gsap.to(containerRef.current, {
      x: "random(-5, 5, 1)",
      y: "random(-5, 5, 1)",
      duration: 0.1,
      yoyo: true,
      repeat: 3,
      onComplete: () => gsap.set(containerRef.current, { x: 0, y: 0 })
    });

    if (username !== "admin" || password !== "admin") {
      setTimeout(() => setIsError(true), 400);
    } else {
      setIsError(false);
    }
  };

  const bezelShadow = isError 
    ? "inset 0 1px 1px rgba(255,255,255,0.2), 0 10px 40px rgba(155, 17, 30, 0.6), 0 0 20px #9B111E"
    : "inset 0 1px 1px rgba(255,255,255,0.2), 0 10px 30px rgba(0,0,0,0.8), 0 0 15px rgba(212,175,55,0.15)";

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[radial-gradient(ellipse_at_center,_#2C3E50_0%,_#0a0a0a_100%)] flex items-center justify-center font-sans">
      <Link href="/" className="absolute top-28 left-8 text-[#F7E7CE] uppercase tracking-[0.2em] text-sm hover:text-[#D4AF37] transition-colors z-50">
        ← Back
      </Link>

      <div 
        className="geneva-stripes absolute inset-[-50%] opacity-20 pointer-events-none"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)",
        }}
      />

      <div 
        ref={containerRef}
        className="relative z-10 w-full max-w-md p-10 backdrop-blur-2xl bg-white/5 rounded-[3rem] transition-shadow duration-700 border border-white/10"
        style={{ boxShadow: bezelShadow }}
      >
        <div className="text-center mb-12 fly-in">
          <h1 className="text-3xl uppercase tracking-[0.3em] text-[#F7E7CE] font-serif mb-2">Complication</h1>
          <p className="text-xs uppercase tracking-[0.4em] text-gray-400">Chronometer Certified</p>
        </div>

        <form ref={formRef} onSubmit={handleLogin} className="space-y-8">
          <div className="relative fly-in">
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#F7E7CE]/70 mb-2 font-serif">
              Identification
            </label>
            <div className="relative flex items-center">
              <Settings ref={userGearRef} size={16} className="absolute left-0 text-[#F7E7CE]/50" />
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onFocus={() => handleFocus(userGearRef, userBorderRef)}
                onBlur={() => handleBlur(userBorderRef)}
                className="w-full bg-transparent border-b border-white/20 pl-8 pb-2 text-[#F7E7CE] tracking-widest focus:outline-none placeholder-white/10 text-sm"
                placeholder="USERNAME"
              />
              <div ref={userBorderRef} className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4AF37] origin-left scale-x-0" />
            </div>
          </div>

          <div className="relative fly-in">
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#F7E7CE]/70 mb-2 font-serif">
              Security Code
            </label>
            <div className="relative flex items-center">
              <Settings ref={passGearRef} size={16} className="absolute left-0 text-[#F7E7CE]/50" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => handleFocus(passGearRef, passBorderRef)}
                onBlur={() => handleBlur(passBorderRef)}
                className="w-full bg-transparent border-b border-white/20 pl-8 pb-2 text-[#F7E7CE] tracking-[0.3em] focus:outline-none placeholder-white/10 text-sm"
                placeholder="••••••••"
              />
              <div ref={passBorderRef} className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4AF37] origin-left scale-x-0" />
            </div>
          </div>

          <div className="pt-8 fly-in space-y-4">
            <button 
              type="submit"
              className="group relative w-full overflow-hidden rounded-md border border-[#2C3E50] bg-gradient-to-b from-[#2C3E50] to-black py-4 uppercase tracking-[0.3em] text-[#F7E7CE] text-xs font-serif shadow-[0_5px_15px_rgba(0,0,0,0.5),_inset_0_1px_rgba(255,255,255,0.1)] transition-transform active:scale-95 active:shadow-inner"
            >
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.2) 2px, rgba(255,255,255,0.2) 4px)"
                }}
              />
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-1000 ease-in-out skew-x-[45deg]" />
              <span className="relative z-10 font-bold">Authenticate</span>
            </button>
            <Link 
              href="/signup"
              className="group relative w-full flex justify-center items-center overflow-hidden rounded-md border border-white/20 bg-transparent py-4 uppercase tracking-[0.3em] text-[#F7E7CE] text-xs font-serif transition-all duration-300 active:scale-95 hover:bg-white/5 hover:border-[#D4AF37]/50"
            >
              <span className="relative z-10 font-bold">Sign Up</span>
            </Link>
          </div>
        </form>

        {isError && (
          <div className="absolute -bottom-10 left-0 w-full text-center">
            <p className="text-[#9B111E] text-xs uppercase tracking-[0.2em] font-serif">Movement Error: Validation Failed</p>
          </div>
        )}
      </div>
    </div>
  );
}