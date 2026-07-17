import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="bg-[#F5EFE6] rounded-3xl p-8 md:p-12 mb-12 flex flex-col md:flex-row items-center gap-10 shadow-sm border border-[#e8dfd1]">
      
      <div className="flex-1 space-y-6 text-center md:text-left">
        <span className="inline-block px-3 py-1 bg-[#FDFBF7] text-[#D96C4A] font-bold text-xs tracking-wider uppercase rounded-full border border-[#d2c4b1]">
          This Month Special Recipe
        </span>
        
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#3E2723] leading-tight">
          Sweet Surprise for your <br className="hidden md:block" /> beloved
        </h2>
        
        <p className="text-[#3E2723]/80 text-lg leading-relaxed max-w-md mx-auto md:mx-0">
          Celebrate special moments with our signature recipe. Take on the challenge of making a 20-layer Mille Crêpe cake now!        </p>
        
        <div className="pt-2">
          <Link href="/recipe/1" className="inline-block bg-[#D96C4A] text-[#FDFBF7] px-8 py-3 rounded-full font-semibold hover:bg-[#bf5a3a] transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
            Check the Recipe &rarr;
          </Link>
        </div>
      </div>

      <div className="flex-1 w-full max-w-sm md:max-w-none relative">
        <div className="bg-[#e8dfd1] aspect-square rounded-2xl flex flex-col items-center justify-center text-7xl shadow-inner border-4 border-white rotate-2 hover:rotate-0 transition-transform duration-300 relative overflow-hidden">        <Image 
            src="/mille_creeps.jpg" 
            alt="Mille Crepes" 
            fill
            sizes="(max-w-768px) 100vw, 50vw"
            className="object-cover" 
          />
        </div>
        
        <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#D96C4A] rounded-full opacity-20 blur-xl"></div>
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-white rounded-full opacity-40 blur-xl"></div>
      </div>

    </section>
  );
}