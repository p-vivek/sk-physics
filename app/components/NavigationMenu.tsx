"use client";

import Image from "next/image";
import { X, ArrowUpRight } from "lucide-react";
import { useEffect } from "react";

interface NavigationMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  ["01", "HOME", "#home", "ACADEMY OVERVIEW"],
  ["02", "COURSE", "/courses", "JEE • NEET • FOUNDATION"],
  ["03", "JOURNEY", "/journey", "PEDAGOGY & ETHOS"],
  ["04", "HOSTEL", "/hostel", "BOYS & GIRLS RESIDENCE"],
  ["05", "CAREER COUNSELLING", "/counselling", "1-ON-1 MENTORSHIP"],
  ["06", "LIBRARY", "/library", "24/7 IMMERSIVE READING"],
  ["07", "TESTIMONIAL", "/testimonials", "RANKERS & PARENT REVIEWS"],
  ["08", "CONTACT US", "/contact", "ADMISSIONS & VISITS"],
];

export default function NavigationMenu({
  isOpen,
  onClose,
}: NavigationMenuProps) {

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-[999] flex flex-col overflow-y-auto bg-[#0e0e10]/98 p-8 backdrop-blur-2xl transition-all duration-300 lg:p-16 ${
        isOpen
          ? "pointer-events-auto visible opacity-100"
          : "pointer-events-none invisible opacity-0"
      }`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="mx-auto flex w-full max-w-[1920px] flex-1 flex-col justify-between">

        <div className="flex items-center justify-between border-b border-white/10 pb-6">

          <div className="flex items-center gap-4">
            <Image
              src="/images/logo.png"
              alt="SK Physics"
              width={36}
              height={44}
            />

            <div>
              <h2 className="text-sm font-bold tracking-widest text-white">
                PHYSICS <span className="text-[#adc6ff]">BY SK DWIVEDI</span>
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/60">
                Residential Academy & Research Library
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="flex items-center gap-3 border border-white/20 bg-[#1c1b1d] px-4 py-2 font-mono text-xs text-white hover:border-[#adc6ff]"
          >
            CLOSE
            <X size={16} className="text-[#adc6ff]" />
          </button>

        </div>

        <div className="my-auto grid grid-cols-1 items-start gap-10 py-8 lg:grid-cols-12 lg:gap-16 lg:py-12">

          <nav className="flex flex-col gap-2 lg:col-span-8">
            {navigation.map(([number, title, href, description]) => (
              <a
                key={number}
                href={href}
                onClick={onClose}
                tabIndex={isOpen ? 0 : -1}
                className="group flex items-baseline justify-between border-b border-white/10 py-3 transition hover:border-[#adc6ff]/50"
              >
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-xs text-[#adc6ff]">
                    {number}
                  </span>

                  <span className="text-2xl font-black uppercase tracking-tight text-white transition group-hover:text-[#adc6ff] sm:text-4xl lg:text-5xl">
                    {title}
                  </span>
                </div>

                <span className="hidden font-mono text-[10px] uppercase tracking-widest text-white/50 transition group-hover:text-white/80 sm:inline">
                  {description}
                </span>
              </a>
            ))}
          </nav>

          <aside className="flex flex-col gap-8 border-t border-white/10 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">

            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-white/60">
                Campus & Hostel Location
              </span>

              <h3 className="mt-4 text-base font-semibold text-white">
                Fulmati Sadan, Beohari (M.P.)
              </h3>

              <p className="mt-2 font-mono text-xs text-white/70">
                Ward 5, Godawal Road, Beohari (M.P.)
              </p>

              <p className="mt-3 font-mono text-xs text-[#adc6ff]">
                {/* +91 94140 00000
                <br /> */}
                +91 99819 33791
              </p>
            </div>

            <div className="border-t border-white/10 pt-6">
              <span className="font-mono text-[11px] uppercase tracking-widest text-white/60">
                Direct Academic Liaison
              </span>

              <a
                href="mailto:admissions@skphysics.edu"
                className="mt-3 block text-sm text-[#adc6ff] hover:text-white"
              >
                admissions@skphysics.edu
              </a>

              <p className="mt-4 text-xs leading-relaxed text-white/70">
                Admissions open for JEE Main & Advanced,
                NEET-UG and 9th–12th Foundation cohorts.
              </p>

              <a
                href="https://wa.me/919414000000"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 bg-[#adc6ff] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#002e6a] hover:bg-white"
              >
                WHATSAPP ADMISSIONS
                <ArrowUpRight size={14} />
              </a>
            </div>
          </aside>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[10px] text-white/60 sm:flex-row">
          <span>SK PHYSICS ACADEMY • BEOHARI (M.P.)</span>
          <span>© 2026 SK PHYSICS ACADEMY</span>
        </div>

      </div>
    </div>
  );
}