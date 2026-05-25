import React from 'react';
import { Product, ProductColor } from '../types';
import { X, ShoppingBag, Plus, Minus, Trash2, Send, Percent } from 'lucide-react';

export interface CartItem {
  id: string; // generated as compound id like product.id-color.name-size
  product: Product;
  color: ProductColor;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
}

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }: CartDrawerProps) {
  if (!isOpen) return null;

  const totalValue = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const pixDiscount = totalValue * 0.05;
  const pixTotalValue = totalValue - pixDiscount;
  const freeShippingThreshold = 350;
  const needForFreeShipping = freeShippingThreshold - totalValue;

  // Generates a gorgeous, grouped order message optimized for the WhatsApp sales team
  const getWhatsAppOrderLink = () => {
    let message = `Olá, Equipe de Atendimento da RAZE! Gostaria de encomendar os seguintes itens da sacola do site:\n\n`;
    
    cartItems.forEach((item, index) => {
      message += `${index + 1}️⃣ *${item.product.name}*\n`;
      message += `   • Cor: _${item.color.name}_\n`;
      message += `   • Tamanho: *${item.size}*\n`;
      message += `   • Qtd: *${item.quantity}M* \n`;
      message += `   • Preço Unit: _R$ ${item.product.price.toFixed(2)}_\n\n`;
    });

    message += `----------------------------\n`;
    message += `💵 *Subtotal:* R$ ${totalValue.toFixed(2)}\n`;
    message += `⚡ *Pagamento via PIX (5% OFF):* R$ ${pixTotalValue.toFixed(2)}\n`;
    message += `🚚 *Frete:* ${totalValue >= freeShippingThreshold ? '*GRÁTIS*' : 'A calcular para seu CEP'}\n\n`;
    message += `👉 _Por favor, verifiquem a disponibilidade física das peças para podermos prosseguir!_`;

    return `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="fixed inset-0 z-55 flex justify-end bg-black/80 backdrop-blur-xs animate-fade-in">
      {/* Click outside to close drawer */}
      <div 
        className="absolute inset-0 cursor-pointer" 
        onClick={onClose} 
      />

      {/* Cart Container */}
      <div className="relative bg-zinc-950 border-l border-zinc-90 w-full max-w-md h-full flex flex-col justify-between shadow-2xl animate-fade-in-left">
        
        {/* Header Drawer */}
        <div className="p-6 border-b border-zinc-90flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-[#E4FF00]" size={20} />
            <h3 className="text-sm font-black italic text-white uppercase tracking-wider">Sua Sacola de Pedidos</h3>
            <span className="bg-[#E4FF00] text-black text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>

          <button 
            onClick={onClose}
            className="text-zinc-400 hover:text-white p-1 hover:bg-zinc-900 rounded-full transition-colors cursor-pointer"
            title="Fechar sacola"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Alert Banner */}
        <div className="bg-zinc-900/60 p-4 border-b border-zinc-90 text-[11px] text-zinc-300 text-center font-bold">
          {totalValue >= freeShippingThreshold ? (
            <span className="text-green-400">🔥 Excelente! Você conquistou *FRETE GRÁTIS* para sua entrega!</span>
          ) : (
            <span>Adicione mais <strong className="text-[#E4FF00]">R$ {needForFreeShipping.toFixed(2)}</strong> para obter <strong className="text-[#E4FF00]">FRETE GRÁTIS</strong>!</span>
          )}
        </div>

        {/* Items List Content Scroll */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
              <div className="w-16 h-16 bg-zinc-900 rounded-full border border-zinc-850 flex items-center justify-center text-zinc-500">
                <ShoppingBag size={28} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Sacola vazia</h4>
                <p className="text-xs text-zinc-500 mt-1 max-w-xs">Escolha as peças dos seus treinos no catálogo, selecione cor, tamanho e adicione os itens aqui.</p>
              </div>
            </div>
          ) : (
            cartItems.map((item) => (
              <div 
                key={item.id}
                className="bg-zinc-900/40 p-4 rounded-2xl border border-zinc-90 flex gap-4 relative group"
              >
                {/* Image Thumb */}
                <img 
                  src={item.product.imageUrl} 
                  alt={item.product.name}
                  className="w-16 h-20 object-cover object-center rounded-lg bg-zinc-950 border border-zinc-850"
                  referrerPolicy="no-referrer"
                />

                {/* Details */}
                <div className="flex-1 space-y-1">
                  <h4 className="text-xs font-bold text-white uppercase tracking-tight line-clamp-1">{item.product.name}</h4>
                  
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-zinc-500 uppercase font-semibold">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full border border-zinc-950 inline-block" style={{ backgroundColor: item.color.hex }} />
                      <span>{item.color.name}</span>
                    </span>
                    <span>Tamanho: <strong className="text-zinc-300">{item.size}</strong></span>
                  </div>

                  {/* Price info Row */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-black text-[#E4FF00] font-mono">
                      R$ {item.product.price.toFixed(2)}
                    </span>

                    {/* Quantity selectors */}
                    <div className="flex items-center gap-2 bg-zinc-950 px-2.5 py-1 rounded-lg border border-zinc-90">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="text-zinc-500 hover:text-[#E4FF00] p-0.5"
                        title="Diminuir"
                      >
                        <Minus size={11} />
                      </button>
                      <span className="text-xs font-bold text-white font-mono">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="text-zinc-500 hover:text-[#E4FF00] p-0.5"
                        title="Aumentar"
                      >
                        <Plus size={11} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove button button */}
                <button 
                  onClick={() => onRemoveItem(item.id)}
                  className="absolute top-2 right-2 text-zinc-650 hover:text-red-400 p-1 opacity-100 group-hover:opacity-100 transition-opacity cursor-pointer"
                  title="Excluir item"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Lower footer checkout summaries */}
        {cartItems.length > 0 && (
          <div className="p-6 bg-zinc-900/60 border-t border-zinc-90 space-y-4">
            
            {/* Money outline list */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-500">Subtotal</span>
                <span className="text-zinc-300 font-bold font-mono">R$ {totalValue.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between items-center bg-[#E4FF00]/5 border border-[#E4FF00]/10 p-2 rounded-xl">
                <span className="text-[#E4FF00] font-bold flex items-center gap-1">
                  <Percent size={12} />
                  Desconto PIX de 5%
                </span>
                <span className="text-[#E4FF00] font-black font-mono">- R$ {pixDiscount.toFixed(2)}</span>
              </div>

              <div className="flex justify-between pt-2 border-t border-zinc-900">
                <span className="text-sm font-bold text-white">Total via PIX:</span>
                <span className="text-base font-black text-[#E4FF00] font-mono">R$ {pixTotalValue.toFixed(2)}</span>
              </div>
            </div>

            {/* Direct Send Master Action Button */}
            <a 
              href={getWhatsAppOrderLink()}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#E4FF00] hover:bg-white text-black font-black text-xs sm:text-sm py-4 rounded-xl tracking-wider uppercase transition-all shadow-lg hover:shadow-[#E4FF00]/10"
            >
              <Send size={15} />
              <span>Finalizar Sacola e Enviar Pedido</span>
            </a>

            <p className="text-[10px] text-zinc-500 text-center leading-normal">
              O frete e os detalhes de faturamento serão acertados no WhatsApp oficial da RAZE de forma ágil com seu atendente.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
