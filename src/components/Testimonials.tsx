import React from 'react';
import { REVIEWS } from '../data/products';
import { Star, Quote, Award } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="depoimentos" className="bg-zinc-950 py-24 border-t border-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-[#E4FF00] tracking-[0.2em] uppercase mb-3">Atletas de Verdade</h2>
          <p className="text-3xl sm:text-4xl font-black italic text-white uppercase tracking-tight">
            QUEM USA RAZE, <span className="text-[#E4FF00]">SUPERA COMPROVADAMENTE.</span>
          </p>
          <div className="w-16 h-1 bg-[#E4FF00] mx-auto mt-6" />
        </div>

        {/* Testimonials Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {REVIEWS.map((review) => (
            <div 
              key={review.id}
              className="relative bg-zinc-900/30 p-8 rounded-3xl border border-zinc-900 flex flex-col justify-between hover:border-zinc-800 transition-all hover:bg-zinc-900/50"
            >
              <Quote className="absolute right-8 top-8 text-[#E4FF00]/10 w-12 h-12 stroke-[1.5]" />

              <div className="space-y-4">
                {/* 5-Star Rating icons */}
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={15} className="text-[#E4FF00] fill-[#E4FF00]" />
                  ))}
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-zinc-900">
                <img 
                  src={review.avatarUrl} 
                  alt={review.name}
                  className="w-11 h-11 rounded-full object-cover border border-zinc-800"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">{review.name}</h4>
                  <p className="text-[11px] text-zinc-500 font-semibold">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Motivation active tag banner */}
        <div className="bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900 p-8 rounded-3xl border border-zinc-900 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E4FF00] uppercase tracking-widest mb-3">
            <Award size={14} />
            <span>Sua foto no nosso feed internacional</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold uppercase text-white tracking-widest italic">
            MARQUE <span className="text-[#E4FF00]">@RAZE.ACTIVEWEAR</span> NOS SEUS TREINOS
          </h3>
          <p className="text-xs text-zinc-400 mt-2 max-w-lg mx-auto">
            Compartilhe sua superação no Instagram usando nossa hashtag oficial <strong className="text-[#E4FF00]">#RazeFeitoParaSuperar</strong> e apareça nas nossas campanhas mundiais.
          </p>
        </div>

      </div>
    </section>
  );
}
