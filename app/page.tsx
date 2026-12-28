"use client";

import { useState, useCallback } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Pillars from "./components/Pillars";
import Footer from "./components/Footer";
import NavigationMenu from "./components/NavigationMenu";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const openMenu = useCallback(() => {
    setIsMenuOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#131315] font-sans text-[#e5e1e4] selection:bg-[#4d8eff] selection:text-white">

      <Header onMenuOpen={openMenu} />

      <Hero />

      <div className="mx-auto w-full max-w-[1920px] px-6 pb-6 md:px-12">
        <Pillars />
      </div>

      <Footer />

      <NavigationMenu
        isOpen={isMenuOpen}
        onClose={closeMenu}
      />

    </div>
  );
}