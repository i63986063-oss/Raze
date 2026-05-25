import React from 'react';
import { ArrowDown, Flame, ShieldCheck, Zap } from 'lucide-react';

interface HeroProps {
  onExplore: (sectionId: string) => void;
}

export default function Hero({ onExplore }: HeroProps) {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden pt-12"
    >
      {/* Background Graphic Image Overlay with dark vignette */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/src/assets/images/raze_hero_banner_1779750003037.png" 
          alt="Atletas Raze em Movimento" 
          className="w-full h-full object-cover object-top opacity-55 scale-105 animate-pulse-slow"
          referrerPolicy="no-referrer"
          id="hero-bg-img"
        />
        {/* Dynamic Dark Gradient Backdrop */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-black/80" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-zinc-950 to-transparent" />
      </div>

      {/* Main Hero Elements */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white pt-20">
        <div className="inline-flex items-center gap-2 bg-zinc-900/80 backdrop-blur border border-zinc-800 px-4 py-1.5 rounded-full text-[#E4FF00] text-xs sm:text-sm font-bold uppercase tracking-widest mb-6 shadow-md shadow-black/20 animate-fade-in">
          <Zap size={14} className="fill-[#E4FF00]" />
          <span>Roupas Feitas para Superar</span>
        </div>

        {/* Big display typography with italic-sports style */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black italic tracking-tighter uppercase leading-none mb-6 animate-fade-in-up">
          DEIXE SUA MARCA.<br />
          <span className="text-[#E4FF00] drop-shadow-[0_2px_15px_rgba(228,255,0,0.3)]">SUPERE LIMITES.</span>
        </h1>

        <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-zinc-300 tracking-wide font-medium leading-relaxed mb-10 px-2 animate-fade-in-up delay-200">
          Alta performance, conforto térmico de ponta e caimento anatômico perfeito. Vista a armadura dos vencedores na academia e nas ruas com a nova Coleção Inverno e a <span className="text-yellow-400 font-bold underline decoration-green-500 underline-offset-4">Edição Limitada Brasil Copa</span>.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 animate-fade-in-up delay-400">
          <button 
            onClick={() => onExplore('produtos')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#E4FF00] hover:bg-white text-black font-black text-sm tracking-wider uppercase px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-[#E4FF00]/20 hover:scale-105 cursor-pointer"
          >
            <span>Ver Catálogo</span>
            <Flame size={16} />
          </button>

          <button 
            onClick={() => onExplore('sobre')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-transparent hover:bg-zinc-900 text-white border border-zinc-750 hover:border-white font-bold text-sm tracking-wider uppercase px-8 py-4 rounded-xl transition-all cursor-pointer"
          >
            <span>Conhecer Tecnologia</span>
          </button>
        </div>

        {/* Key trust badges in a row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-20 pt-10 border-t border-zinc-900/60 text-left">
          <div className="flex items-center gap-3 p-3 bg-zinc-950/40 rounded-xl border border-zinc-900/40">
            <Zap size={24} className="text-[#E4FF00] shrink-0" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Alta Elasticidade</h3>
              <p className="text-[10px] text-zinc-500">Tecidos 4-way stretch</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-zinc-950/40 rounded-xl border border-zinc-900/40">
            <ShieldCheck size={24} className="text-[#E4FF00] shrink-0" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Isolamento Térmico</h3>
              <p className="text-[10px] text-zinc-500">Regulação de calor ativa</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-zinc-950/40 rounded-xl border border-zinc-900/40">
            <Flame size={24} className="text-[#E4FF00] shrink-0" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Drenagem DryTech</h3>
              <p className="text-[10px] text-zinc-500">Secagem em tempo recorde</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-zinc-950/40 rounded-xl border border-zinc-900/40">
            <ShieldCheck size={24} className="text-[#E4FF00] shrink-0" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Zero Desgaste</h3>
              <p className="text-[10px] text-zinc-500">Alta durabilidade e costura</p>
            </div>
          </div>
        </div>

        {/* Floating Down Anchor */}
        <div className="flex justify-center mt-12">
          <button 
            onClick={() => onExplore('produtos')}
            className="p-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-full transition-colors animate-bounce cursor-pointer shadow-md"
            title="Ir para os produtos"
          >
            <ArrowDown size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
