import React, { useState } from 'react';
import { FAQS } from '../data/products';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ChevronDown, ChevronUp, Send } from 'lucide-react';

export default function ContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <section id="faq" className="bg-zinc-950 py-24 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-[#E4FF00] tracking-[0.2em] uppercase mb-3">Suporte e Dúvidas</h2>
          <p className="text-3xl sm:text-4xl font-black italic text-white uppercase tracking-tight">
            PERGUNTAS RECORRENTES & <span className="text-[#E4FF00]">CONTATO DIRETO.</span>
          </p>
          <div className="w-16 h-1 bg-[#E4FF00] mx-auto mt-6" />
        </div>

        {/* Master FAQ and Address Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* FAQ Accordion Side (Col 7) */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-lg font-black italic text-white uppercase tracking-wider mb-6 flex items-center gap-2">
              <span>F.A.Q</span>
              <span className="text-xs font-mono font-normal text-zinc-500 lowercase">(dúvidas comuns)</span>
            </h3>

            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-zinc-900/30 rounded-2xl border border-zinc-90 w-full overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="cursor-pointer w-full text-left p-5 flex items-center justify-between transition-colors hover:bg-zinc-900/50"
                  >
                    <span className="text-sm font-bold text-white pr-4">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp size={16} className="text-[#E4FF00]" />
                    ) : (
                      <ChevronDown size={16} className="text-zinc-500" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="p-5 pt-0 text-xs text-zinc-400 leading-relaxed border-t border-zinc-900/40 animate-fade-in">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Contact and Card Map Location Side (Col 5) */}
          <div className="lg:col-span-5 space-y-8" id="contato">
            <h3 className="text-lg font-black italic text-white uppercase tracking-wider mb-6">
              Nosso Showroom & Atendimento
            </h3>

            {/* Address Placeholder Info Box */}
            <div className="bg-zinc-900/30 p-6 rounded-2xl border border-zinc-900 space-y-4">
              <div className="flex gap-4 items-start">
                <MapPin className="text-[#E4FF00] shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Endereço Showroom (Placeholder)</h4>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    Avenida Engenheiro Luís Carlos Berrini, 1500 - 14º Andar<br />
                    Brooklin, São Paulo - SP, CEP: 04571-000
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Phone className="text-[#E4FF00] shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Telefone e WhatsApp Comercial</h4>
                  <p className="text-xs text-zinc-400 mt-1">
                    +55 (11) 99999-9999 (Atendimento de Seg a Sáb)
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Mail className="text-[#E4FF00] shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">E-mail Comercial</h4>
                  <p className="text-xs text-zinc-400 mt-1">
                    contato@razeactivewear.com.br
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Clock className="text-[#E4FF00] shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Horário de Funcionamento</h4>
                  <p className="text-xs text-zinc-400 mt-1">
                    Segunda a Sexta das 08h às 19h | Sábados das 09h às 16h
                  </p>
                </div>
              </div>
            </div>

            {/* Stylized Map View (vector representation) */}
            <div className="relative bg-zinc-900 rounded-2xl h-48 border border-zinc-850 overflow-hidden group">
              {/* Fake abstract map graphic in CSS */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#e4ff00_1px,transparent_1px)] [background-size:16px_16px]" />
              {/* Map abstract street shapes */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-[#E4FF00] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 animate-ping" />
                <div className="w-4 h-4 bg-[#E4FF00] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 opacity-30" />
                <div className="w-2.5 h-2.5 bg-[#E4FF00] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 border border-zinc-950" />
                
                {/* Simulated streets */}
                <div className="absolute w-full h-0.5 bg-zinc-800 top-20" />
                <div className="absolute w-full h-0.5 bg-zinc-805 top-28" />
                <div className="absolute h-full w-0.5 bg-zinc-800 left-24" />
                <div className="absolute h-full w-0.5 bg-zinc-805 left-56" />
                <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase hover:text-[#E4FF00] cursor-default transition-colors select-none">
                  [ RAZE SHOWROOM MAP ]
                </span>
              </div>
              
              <div className="absolute bottom-3 left-3 bg-zinc-950/90 border border-zinc-850 rounded-lg py-1 px-2.5 text-[9px] text-zinc-400">
                Lat: -23.6015 | Lng: -46.6946
              </div>
            </div>

            {/* WhatsApp CTA Action */}
            <div className="pt-2">
              <a
                href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Escrevo%20do%20site%20da%20RAZE.%20Gostaria%20de%20conversar%20com%20o%20Atendimento."
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#E4FF00] hover:bg-white text-black font-black text-sm py-4 rounded-xl tracking-wider uppercase transition-all shadow-lg hover:shadow-[#E4FF00]/10"
              >
                <Send size={16} />
                <span>Conversar agora no WhatsApp</span>
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
