import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { Menu, X, ShoppingBag, Send } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navbar({ onNavigate, activeSection, cartCount, onOpenCart }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'hero', name: 'Início' },
    { id: 'produtos', name: 'Produtos' },
    { id: 'sobre', name: 'Sobre Nós' },
    { id: 'depoimentos', name: 'Testemunhos' },
    { id: 'faq', name: 'Dúvidas' },
    { id: 'contato', name: 'Contato' }
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Copa Limited Offer Alert Bar */}
      <div className="bg-gradient-to-r from-yellow-400 via-[#E4FF00] to-green-600 text-black py-1.5 px-4 text-center text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 select-none shadow-md">
        <span className="inline-block animate-bounce">🔥</span>
        <span>Coleção Copa do Mundo RAZE já disponível! Edição Limitada</span>
        <span className="hidden sm:inline-block">• Peças exclusivas via WhatsApp</span>
      </div>

      {/* Main glassmorphic navbar */}
      <nav className={`transition-all duration-300 ${scrolled ? 'bg-zinc-950/90 backdrop-blur-md py-3 shadow-lg border-b border-zinc-900' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#inicio" onClick={(e) => { e.preventDefault(); handleItemClick('hero'); }} className="flex items-center">
              <Logo size="sm" showSlogan={false} />
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`text-sm font-semibold tracking-wider uppercase transition-colors duration-200 cursor-pointer ${
                    activeSection === item.id 
                      ? 'text-[#E4FF00]' 
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Right Elements (WhatsApp Call, Cart indicator, Mobile menu trigger) */}
            <div className="flex items-center gap-4">
              {/* WhatsApp direct response */}
              <a 
                href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Visitei%20o%20site%20da%20RAZE%20e%20gostaria%20de%20tirar%20algumas%20d%C3%BAvidas."
                target="_blank"
                rel="noreferrer"
                className="hidden sm:flex items-center gap-2 bg-[#E4FF00] hover:bg-white text-black font-black text-xs px-4 py-2 rounded-full tracking-wider uppercase transition-all shadow-md hover:scale-105"
              >
                <Send size={14} className="fill-black" />
                <span>Atendimento</span>
              </a>

              {/* Shopping Cart Indicator */}
              <button 
                onClick={onOpenCart}
                className="relative p-2 text-zinc-300 hover:text-[#E4FF00] transition-colors focus:outline-none cursor-pointer"
                title="Sua sacola de pedidos"
              >
                <ShoppingBag size={22} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#E4FF00] text-black font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse shadow-md border border-zinc-950">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 text-zinc-300 hover:text-[#E4FF00] focus:outline-none"
              >
                {isOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu sidebar */}
        {isOpen && (
          <div className="md:hidden bg-zinc-950/95 backdrop-blur-lg border-b border-zinc-900 py-6 px-4 absolute w-full left-0 right-0 space-y-3 shadow-2xl animate-fade-in-down">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`block w-full text-left py-2.5 px-4 rounded-lg font-bold tracking-wider uppercase transition-colors ${
                  activeSection === item.id 
                    ? 'bg-[#E4FF00]/10 text-[#E4FF00]' 
                    : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                }`}
              >
                {item.name}
              </button>
            ))}
            <div className="pt-4 border-t border-zinc-900">
              <a 
                href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Visitei%20o%20site%20da%20RAZE%20e%20gostaria%20comprar%20pe%C3%A7as%20da%20marca."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-[#E4FF00] hover:bg-white text-black font-black text-sm py-3 rounded-xl tracking-wider uppercase transition-all shadow-md"
              >
                <Send size={16} />
                <span>Iniciar Vendas WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
