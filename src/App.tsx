/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ActiveSpecs from './components/ActiveSpecs';
import ProductsSection from './components/ProductsSection';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CartDrawer, { CartItem } from './components/CartDrawer';
import { Product, ProductColor } from './types';
import { MessageSquare, ArrowUp, ShoppingBag, Zap } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor intersection of sections to highlight active menu elements
  useEffect(() => {
    const handleScroll = () => {
      // Show scroll-to-top button
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Track active section
      const sections = ['hero', 'produtos', 'sobre', 'depoimentos', 'faq', 'contato'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth Navigation Helper
  const navigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const offsetTop = el.offsetTop - 80; // offset navbar height
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setActiveSection('hero');
  };

  // Cart Management Action Handlers
  const handleAddToBag = (product: Product, color: ProductColor, size: string) => {
    const compoundId = `${product.id}-${color.name}-${size}`;
    
    setCartItems(prevItems => {
      const existing = prevItems.find(item => item.id === compoundId);
      if (existing) {
        return prevItems.map(item => 
          item.id === compoundId 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      } else {
        return [...prevItems, {
          id: compoundId,
          product,
          color,
          size,
          quantity: 1
        }];
      }
    });

    // Auto open cart to show visual addition feedback
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prevItems => {
      return prevItems.map(item => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      });
    });
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-[#E4FF00] selection:text-black">
      {/* Premium Navbar with Cart triggers */}
      <Navbar 
        onNavigate={navigateToSection} 
        activeSection={activeSection} 
        cartCount={totalCartCount} 
        onOpenCart={() => setIsCartOpen(true)} 
      />

      {/* Main Blocks */}
      <main>
        {/* Hero Area */}
        <Hero onExplore={navigateToSection} />

        {/* Dynamic Interactive Products Catalog */}
        <ProductsSection onAddToBag={handleAddToBag} />

        {/* Brand Mission & Story */}
        <About />

        {/* Product Textile Detailed Specs */}
        <ActiveSpecs />

        {/* Trust Pilot Style Athletic Testimonials */}
        <Testimonials />

        {/* FAQ with address showroom card */}
        <ContactSection />
      </main>

      {/* Structured Footer */}
      <Footer onScrollToTop={handleScrollToTop} />

      {/* Persistent Shopping Cart Swipe Drawer Overlay */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems} 
        onUpdateQuantity={handleUpdateQuantity} 
        onRemoveItem={handleRemoveCartItem} 
      />

      {/* 🟢 Persistent Floating Green WhatsApp Direct Communication Widget */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end">
        {/* Cart floating fast helper, shown only on desktop if cart has items */}
        {totalCartCount > 0 && !isCartOpen && (
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-white p-3.5 rounded-full shadow-2xl hover:bg-[#E4FF00] hover:text-black transition-all hover:scale-105"
            title="Abrir sacola de compras"
          >
            <ShoppingBag size={18} />
            <span className="text-xs font-bold leading-none">{totalCartCount}</span>
          </button>
        )}

        {/* Real Active pulsating WhatsApp widget */}
        <a 
          href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Visitei%20o%20site%20da%20RAZE%20e%20gostaria%20de%20conversar%20com%20um%20atendente."
          target="_blank"
          rel="noreferrer"
          className="relative group bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center border border-[#128C7E]/40"
          title="Fale Conosco no WhatsApp"
        >
          {/* Double ring pulse layout */}
          <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping opacity-75" />
          <MessageSquare className="w-6 h-6 shrink-0 fill-current" />
          
          {/* Slide out fast tag info on hover */}
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap text-[11px] font-bold uppercase tracking-wider pl-0 group-hover:pl-2">
            Fale Conosco
          </span>
        </a>
      </div>
    </div>
  );
}
