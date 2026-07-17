"use client";

import React from 'react';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Navbar({ searchQuery, setSearchQuery }: NavbarProps) {
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="bg-[#FDFBF7] border-b border-[#e8dfd1] px-6 py-4 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        <div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => scrollToSection('home')} 
        >
          <span className="text-2xl font-extrabold text-[#D96C4A] tracking-tight">
            Vyc Recipe
          </span>
        </div>

        <ul className="hidden md:flex items-center gap-8 text-[#3E2723] font-semibold text-sm">
        <li className="hover:text-[#D96C4A] transition-colors border-b-2 border-transparent hover:border-[#D96C4A] pb-1">
            <a href="#home">Home</a>
          </li>
          <li 
            className="hover:text-[#D96C4A] cursor-pointer transition-colors border-b-2 border-transparent hover:border-[#D96C4A] pb-1">
            <a href="#category">Category</a>
          </li>
          <li 
            className="hover:text-[#D96C4A] cursor-pointer transition-colors border-b-2 border-transparent hover:border-[#D96C4A] pb-1">
            <a href="#recipes">Recipes</a>
          </li>
          <li 
            className="hover:text-[#D96C4A] cursor-pointer transition-colors border-b-2 border-transparent hover:border-[#D96C4A] pb-1">
            <a href="#about">About Me</a>
          </li>
        </ul>

        <div className="w-56 md:w-64">
          <input
            type="text"
            placeholder="Search recipes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 rounded-full border border-[#d2c4b1] bg-white focus:outline-none focus:ring-2 focus:ring-[#D96C4A] text-sm text-[#3E2723] shadow-sm transition-all"
          />
        </div>

      </div>
    </nav>
  );
}