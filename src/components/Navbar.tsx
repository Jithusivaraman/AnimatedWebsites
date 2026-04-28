"use client";
import Link from "next/link";
import { Search, MapPin, User } from "lucide-react";

const AnimatedLink = ({ title, href }: { title: string; href: string }) => {
  return (
    <Link href={href} className="relative overflow-hidden group inline-flex h-5">
      <div className="absolute inset-0 flex text-[#D4AF37]">
        {title.split("").map((letter, i) => (
          <span
            key={i}
            className="translate-y-[120%] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0"
            style={{ transitionDelay: `${i * 20}ms` }}
          >
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </div>
      <div className="flex">
        {title.split("").map((letter, i) => (
          <span
            key={i}
            className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-[120%]"
            style={{ transitionDelay: `${i * 20}ms` }}
          >
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </div>
    </Link>
  );
};

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 text-white transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-8 h-20 flex items-center justify-between">
        <div className="flex gap-8 text-sm uppercase tracking-widest font-semibold text-gray-300">
          <AnimatedLink title="Watches" href="/watches" />
          <AnimatedLink title="Discover" href="/discover" />
        </div>

        <div className="absolute left-1/2 -translate-x-1/2">
          <Link href="/" className="text-2xl font-serif tracking-widest text-[#D4AF37] flex items-center gap-2">
            <span>myBrand</span>
          </Link>
        </div>

        <div className="flex gap-8 items-center text-sm uppercase tracking-widest font-semibold text-gray-300">
          <AnimatedLink title="Boutiques" href="/boutiques" />
          <div className="flex items-center gap-4 text-white">
            <button className="hover:text-[#D4AF37] transition-colors"><Search size={18} /></button>
            <button className="hover:text-[#D4AF37] transition-colors"><MapPin size={18} /></button>
            <Link href="/login" className="hover:text-[#D4AF37] transition-colors"><User size={18} /></Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
