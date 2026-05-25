import React, { useState } from 'react';
import { Product, ProductColor } from '../types';
import { PRODUCTS } from '../data/products';
import { ShoppingCart, Share2, Check, Star, X, Info, HelpCircle } from 'lucide-react';

interface ProductsSectionProps {
  onAddToBag: (product: Product, color: ProductColor, size: string) => void;
}

export default function ProductsSection({ onAddToBag }: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'winter' | 'casual' | 'copa'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [copiedLink, setCopiedLink] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Local state to keep track of customized colors per card
  const [cardSelectedColors, setCardSelectedColors] = useState<Record<string, ProductColor>>(
    PRODUCTS.reduce((acc, curr) => ({ ...acc, [curr.id]: curr.colors[0] }), {})
  );

  const handleCardColorChange = (productId: string, color: ProductColor) => {
    setCardSelectedColors(prev => ({ ...prev, [productId]: color }));
  };

  const filteredProducts = PRODUCTS.filter(p => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  const openProductDetail = (product: Product) => {
    setSelectedProduct(product);
    // Preset current active color of the card or the first color
    const activeCol = cardSelectedColors[product.id] || product.colors[0];
    setSelectedColor(activeCol);
    setSelectedSize('M'); // default size
  };

  const closeProductDetail = () => {
    setSelectedProduct(null);
    setSelectedColor(null);
  };

  const shareProduct = (product: Product) => {
    navigator.clipboard.writeText(`${window.location.origin}/#produto-${product.id}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Direct secure WhatsApp CTA generator
  const getWhatsAppLink = (product: Product, color: ProductColor, size: string) => {
    const textMsg = `Olá! Visitei o site da RAZE e amei as peças. Gostaria de encomendar:\n\n🔥 *${product.name}*\n🎨 Cor: *${color.name}*\n📏 Tamanho: *${size}*\n💵 Valor: *R$ ${product.price.toFixed(2)}*\n\nPor favor, confirmem a disponibilidade para fecharmos o pedido!`;
    return `https://wa.me/5511999999999?text=${encodeURIComponent(textMsg)}`;
  };

  const handleAddBagClick = (product: Product) => {
    if (!selectedColor) return;
    onAddToBag(product, selectedColor, selectedSize);
    
    setFeedbackMsg('Peça adicionada à sacola de pedidos!');
    setTimeout(() => {
      setFeedbackMsg('');
    }, 2500);
  };

  return (
    <section id="produtos" className="bg-zinc-950 py-24 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold text-[#E4FF00] tracking-[0.2em] uppercase block mb-3">Catálogo RAZE</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black italic text-white uppercase tracking-tight">
              ALTA PERFORMANCE EM CADA <span className="text-[#E4FF00]">FIBRA.</span>
            </h2>
          </div>
          <p className="max-w-md text-zinc-500 text-xs sm:text-sm mt-4 md:mt-0 leading-relaxed font-semibold">
            Peças concebidas com material inteligente adaptativo. Clique nas fatias de cada coleção para filtrar e clique no produto para conferir fotos ricas em detalhes.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex overflow-x-auto pb-4 gap-2 mb-10 border-b border-zinc-900 scrollbar-none">
          <button 
            onClick={() => setActiveCategory('all')}
            className={`cursor-pointer px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all border shrink-0 ${
              activeCategory === 'all' 
                ? 'bg-[#E4FF00] text-black border-[#E4FF00] shadow-md shadow-[#E4FF00]/10' 
                : 'bg-zinc-900 text-zinc-400 border-zinc-950 hover:text-white'
            }`}
          >
            Todos os Modelos
          </button>
          
          <button 
            onClick={() => setActiveCategory('winter')}
            className={`cursor-pointer px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all border shrink-0 ${
              activeCategory === 'winter' 
                ? 'bg-[#E4FF00] text-black border-[#E4FF00] shadow-md shadow-[#E4FF00]/10' 
                : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:text-white'
            }`}
          >
            Coleção Inverno
          </button>

          <button 
            onClick={() => setActiveCategory('casual')}
            className={`cursor-pointer px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all border shrink-0 ${
              activeCategory === 'casual' 
                ? 'bg-[#E4FF00] text-black border-[#E4FF00] shadow-md shadow-[#E4FF00]/10' 
                : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:text-white'
            }`}
          >
            Casual Conforto
          </button>

          <button 
            onClick={() => setActiveCategory('copa')}
            className={`cursor-pointer px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all border shrink-0 flex items-center gap-1.5 ${
              activeCategory === 'copa' 
                ? 'bg-yellow-400 text-black border-yellow-400 shadow-md shadow-yellow-400/10' 
                : 'bg-zinc-900 text-yellow-400 border-zinc-850 hover:bg-zinc-90/80'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Coleção Copa do Mundo
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const currentSelectedColor = cardSelectedColors[product.id] || product.colors[0];
            return (
              <div 
                key={product.id}
                className="group relative bg-zinc-900/45 rounded-3xl border border-zinc-900 overflow-hidden flex flex-col justify-between transition-all hover:scale-[1.01] hover:bg-zinc-900/70 hover:border-zinc-850"
              >
                {/* Image & Badges */}
                <div className="relative aspect-[3/4] overflow-hidden bg-zinc-950">
                  {/* Category Badge & Limited Badges */}
                  <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                    <span className="bg-zinc-950/80 backdrop-blur-md border border-zinc-800 text-zinc-300 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                      {product.categoryLabel}
                    </span>
                    {product.badge && (
                      <span className={`text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full ${
                        product.category === 'copa' 
                          ? 'bg-yellow-400 text-black' 
                          : 'bg-[#E4FF00] text-black'
                      }`}>
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 z-10 bg-zinc-950/80 backdrop-blur-md border border-zinc-800 text-[10px] text-white px-2 py-1 rounded-lg flex items-center gap-1">
                    <Star size={11} className="text-[#E4FF00] fill-[#E4FF00]" />
                    <span className="font-bold">5.0</span>
                  </div>

                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onClick={() => openProductDetail(product)}
                  />

                  {/* Hover Quick View Trigger Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={() => openProductDetail(product)}
                      className="cursor-pointer bg-white text-black font-black text-xs uppercase px-5 py-3 rounded-xl tracking-wider hover:bg-[#E4FF00] transition-colors"
                    >
                      Detalhes e Tamanhos
                    </button>
                  </div>
                </div>

                {/* Info and Color Option */}
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <h3 
                      onClick={() => openProductDetail(product)}
                      className="cursor-pointer text-lg font-black italic uppercase text-white hover:text-[#E4FF00] transition-colors tracking-tight"
                    >
                      {product.name}
                    </h3>
                    <span className="text-[#E4FF00] font-black text-lg font-mono">
                      R$ {product.price.toFixed(2)}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Multi-Color Picker indicators on Card */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Cores:</span>
                      <div className="flex gap-1.5">
                        {product.colors.map((color, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleCardColorChange(product.id, color)}
                            className={`w-4 h-4 rounded-full border relative transition-transform hover:scale-125 cursor-pointer ${
                              currentSelectedColor.name === color.name 
                                ? 'border-[#E4FF00] scale-110' 
                                : 'border-zinc-800'
                            }`}
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                          >
                            {currentSelectedColor.name === color.name && (
                              <span className="absolute inset-0 flex items-center justify-center">
                                <span className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">
                      Cor: <span className="text-zinc-300 font-bold">{currentSelectedColor.name}</span>
                    </span>
                  </div>

                  {/* Direct Buy Buttons */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button 
                      onClick={() => openProductDetail(product)}
                      className="cursor-pointer border border-zinc-800 hover:border-zinc-700 bg-transparent text-white text-xs font-bold uppercase py-2.5 rounded-xl transition-all text-center"
                    >
                      Ficha Tecnica
                    </button>
                    
                    <a 
                      href={getWhatsAppLink(product, currentSelectedColor, 'M')}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-zinc-900 border border-zinc-850 hover:bg-[#E4FF00] hover:text-black hover:border-[#E4FF00] text-[#E4FF00] text-[11px] font-black uppercase py-2.5 rounded-xl transition-all text-center flex items-center justify-center gap-1.5"
                    >
                      <span>Pedir Zap</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Product Detail Modal */}
        {selectedProduct && selectedColor && (
          <div className="fixed inset-0 z-55 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="relative bg-zinc-950 border border-zinc-800 w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl animate-fade-in my-8">
              {/* Close Button Button */}
              <button 
                onClick={closeProductDetail}
                className="absolute top-4 right-4 z-20 bg-zinc-900 hover:bg-[#E4FF00] text-zinc-400 hover:text-black p-2.5 rounded-full transition-colors cursor-pointer"
                title="Fechar"
              >
                <X size={20} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left: Product Image */}
                <div className="md:col-span-6 relative aspect-square md:aspect-auto bg-zinc-950 flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-zinc-900">
                  <img 
                    src={selectedProduct.imageUrl} 
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Micro label */}
                  <div className="absolute bottom-4 left-4 bg-zinc-900/90 border border-zinc-850 py-1.5 px-3 rounded-xl text-[10px] text-zinc-400">
                    Composição: <span className="text-white text-[10px] font-semibold">{selectedProduct.composition}</span>
                  </div>
                </div>

                {/* Right: Product Customization & Checkout */}
                <div className="md:col-span-6 p-6 sm:p-8 space-y-6 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
                  
                  {/* Titles */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase bg-zinc-900 text-zinc-400 border border-zinc-850 px-2.5 py-1 rounded-full">
                        {selectedProduct.categoryLabel}
                      </span>
                      {selectedProduct.isLimited && (
                        <span className="text-[10px] font-bold uppercase bg-yellow-400 text-black px-2.5 py-1 rounded-full">
                          Copa Limitada
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black italic uppercase text-white tracking-tight">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-[#E4FF00] text-2xl font-black font-mono">
                      R$ {selectedProduct.price.toFixed(2)}
                    </p>
                  </div>

                  {/* General Description */}
                  <div className="space-y-1">
                    <span className="text-[11px] text-zinc-500 font-bold uppercase tracking-wider block">Sobre o Conjunto</span>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {selectedProduct.longDescription}
                    </p>
                  </div>

                  {/* High Quality Features Checklist */}
                  <div className="space-y-2">
                    <span className="text-[11px] text-zinc-500 font-bold uppercase tracking-wider block">Destaques da Modelagem:</span>
                    <ul className="space-y-1.5 text-xs text-zinc-300">
                      {selectedProduct.features.map((feat, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <Check size={14} className="text-[#E4FF00] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Color Selector */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[11px] text-zinc-500 uppercase tracking-widest font-bold">
                      <span>Escolha a Cor:</span>
                      <span className="text-white font-black">{selectedColor.name}</span>
                    </div>
                    <div className="flex gap-2">
                      {selectedProduct.colors.map((color, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedColor(color)}
                          className={`flex items-center gap-2 px-3 py-1.5 border rounded-full text-xs text-white uppercase font-bold tracking-wider transition-all cursor-pointer ${
                            selectedColor.name === color.name 
                              ? 'border-[#E4FF00] bg-zinc-900 text-[#E4FF00]' 
                              : 'border-zinc-850 hover:bg-zinc-900/60'
                          }`}
                        >
                          <span 
                            className="w-3.5 h-3.5 rounded-full border border-zinc-950 inline-block shrink-0" 
                            style={{ backgroundColor: color.hex }}
                          />
                          <span>{color.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Size Selector */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[11px] text-zinc-500 uppercase tracking-widest font-bold">
                      <span>Escolha o Tamanho:</span>
                      <button className="text-[#E4FF00] text-[10px] hover:underline normal-case flex items-center gap-1">
                        <Info size={10} />
                        Ver Tabela de Medidas
                      </button>
                    </div>
                    <div className="flex gap-2">
                      {selectedProduct.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`cursor-pointer w-11 h-11 border rounded-xl text-xs font-bold flex items-center justify-center transition-all ${
                            selectedSize === size 
                              ? 'bg-[#E4FF00] text-black border-[#E4FF00] font-black' 
                              : 'bg-zinc-900 border-zinc-850 text-zinc-400 hover:text-white hover:border-zinc-800'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Action Commands Buttons */}
                  <div className="space-y-3 pt-4 border-t border-zinc-900">
                    <div className="flex flex-col sm:flex-row gap-2">
                      {/* Direct Buy WhatsApp Link */}
                      <a
                        href={getWhatsAppLink(selectedProduct, selectedColor, selectedSize)}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 bg-[#E4FF00] hover:bg-white text-black font-black text-xs sm:text-sm tracking-wider uppercase py-3.5 rounded-xl transition-all text-center flex items-center justify-center gap-2"
                      >
                        <span>Pedir agora no WhatsApp</span>
                      </a>

                      {/* Add directly to global Checkout sacola */}
                      <button
                        onClick={() => handleAddBagClick(selectedProduct)}
                        className="cursor-pointer bg-zinc-900 hover:bg-zinc-855 border border-zinc-800 hover:border-zinc-700 text-white text-xs font-bold uppercase py-3.5 px-5 rounded-xl transition-all flex items-center justify-center gap-2"
                      >
                        <ShoppingCart size={15} />
                        <span>Adicionar à Sacola</span>
                      </button>
                    </div>

                    {feedbackMsg && (
                      <span className="block text-center text-xs font-bold text-green-400 bg-green-500/10 border border-green-500/20 py-2 rounded-lg animate-pulse">
                        {feedbackMsg}
                      </span>
                    )}

                    <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1">
                      <span className="flex items-center gap-1">
                        <HelpCircle size={12} />
                        Dúvidas sobre o frete? Consulte via chat.
                      </span>

                      <button 
                        onClick={() => shareProduct(selectedProduct)}
                        className="text-zinc-400 hover:text-[#E4FF00] flex items-center gap-1 transition-colors"
                      >
                        <Share2 size={12} />
                        <span>{copiedLink ? 'Link Copiado!' : 'Compartilhar'}</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
