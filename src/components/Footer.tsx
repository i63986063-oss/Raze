import React from 'react';
import Logo from './Logo';
import { Mail, ArrowUp, Phone, Shield, Instagram, MessageCircle, Heart } from 'lucide-react';

interface FooterProps {
  onScrollToTop: () => void;
}

export default function Footer({ onScrollToTop }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 text-zinc-400 py-16 border-t border-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          
          {/* Col 5: Brand details */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex justify-start">
              <Logo size="md" showSlogan={true} className="items-start" />
            </div>
            
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
              RAZE é uma marca registrada de roupas esportivas de performance tecnológica. Tecidos inteligentes compostos para dar fôlego ao seu treino e inspirar superações diárias.
            </p>

            <div className="flex gap-3">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 bg-zinc-900 hover:bg-[#E4FF00] hover:text-black rounded-lg border border-zinc-800 flex items-center justify-center transition-all"
                title="Instagram RAZE"
              >
                <Instagram size={15} />
              </a>
              <a 
                href="https://wa.me/5511999999999" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 bg-zinc-900 hover:bg-[#E4FF00] hover:text-black rounded-lg border border-zinc-800 flex items-center justify-center transition-all"
                title="Atendimento WhatsApp"
              >
                <MessageCircle size={15} />
              </a>
              <a 
                href="mailto:contato@razeactivewear.com.br"
                className="w-9 h-9 bg-zinc-900 hover:bg-[#E4FF00] hover:text-black rounded-lg border border-zinc-800 flex items-center justify-center transition-all"
                title="Email Comercial"
              >
                <Mail size={15} />
              </a>
            </div>
          </div>

          {/* Col 3: Categories */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-[0.15em]">Coleções Técnicas</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#produtos" className="hover:text-[#E4FF00] transition-colors">CONJUNTO INVERNO SOFT (Rosa)</a>
              </li>
              <li>
                <a href="#produtos" className="hover:text-[#E4FF00] transition-colors">CONJUNTO INVERNO PERFORMANCE (Oliva)</a>
              </li>
              <li>
                <a href="#produtos" className="hover:text-[#E4FF00] transition-colors">CONJUNTO CASUAL COMFORT (Beige)</a>
              </li>
              <li>
                <a href="#produtos" className="hover:text-yellow-400 font-bold transition-colors">SÉRIE ESPECIAL COPA DO MUNDO 🇧🇷</a>
              </li>
            </ul>
          </div>

          {/* Col 4: Corporate info */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-[0.15em]">Missão Raze</h4>
            <p className="text-xs text-zinc-500 leading-relaxed">
              "Treinos vigorosos exigem roupas vigorosas. Superar não é vencer o outro, é superar-se a si mesmo na corrida contra o relógio ontem."
            </p>
            
            <div className="bg-zinc-900/60 p-4 rounded-xl border border-zinc-900 text-[10px] flex items-center gap-3">
              <Shield className="text-[#E4FF00] shrink-0" size={16} />
              <div>
                <p className="font-bold text-white uppercase">Site 100% Criptografado</p>
                <p className="text-zinc-500 mt-0.5">Vendas finalizadas e protegidas com criptografia via canais oficiais de WhatsApp.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Lower footer with copyright and returns */}
        <div className="pt-10 border-t border-zinc-950/60 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <p>© {currentYear} RAZE Activewear Brasil S.A. CNPJ 00.000.000/0001-00</p>
          
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Feito com <Heart size={10} className="text-[#E4FF00] fill-[#E4FF00]" /> no Brasil
            </span>
            <button 
              onClick={onScrollToTop}
              className="cursor-pointer bg-zinc-900 hover:bg-zinc-850 p-2.5 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
              title="Voltar ao início"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
