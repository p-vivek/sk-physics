"use client";

import Image from "next/image";
import { Menu } from "lucide-react";

interface HeaderProps {
  onMenuOpen: () => void;
}

export default function Header({ onMenuOpen }: HeaderProps) {
  return (
    <header className="relative z-30 w-full border-b border-white/10 bg-[#131315]/95 px-6 py-3.5 backdrop-blur-md md:px-12">
      <div className="mx-auto flex max-w-[1920px] items-center justify-between gap-4">

        <a href="#home" className="flex items-center gap-3.5">
          <div className="flex h-11 w-9 items-center justify-center border border-white/20 bg-[#0e0e10] p-0.5">
            <Image
              src="/images/logo.png"
              alt="SK Physics Logo"
              width={36}
              height={44}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-widest text-white">
              PHYSICS{" "}
              <span className="text-[#adc6ff]">
                BY SK DWIVEDI
              </span>
            </span>

            <span className="font-mono text-[9px] uppercase tracking-widest text-white/60">
            Dedicated to quality education
              {/* Mentorship, Board & Competitive Entrance */}
            </span>
          </div>
        </a>

        <div className="flex items-center gap-4">

          <div className="hidden items-center gap-2 border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-300 sm:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Admissions Open
          </div>

          <a
            href="https://wa.me/919414000000"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 bg-[#adc6ff] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#002e6a] transition hover:bg-white sm:flex"
          >
            Admissions Enquiry →
          </a>

          <button
            onClick={onMenuOpen}
            className="flex items-center gap-2.5 border border-white/20 bg-[#1c1b1d] px-3.5 py-2 font-mono text-xs uppercase tracking-widest text-white transition hover:border-[#adc6ff]/50"
          >
            MENU
            <Menu size={18} className="text-[#adc6ff]" />
          </button>

        </div>
      </div>
    </header>
  );
}