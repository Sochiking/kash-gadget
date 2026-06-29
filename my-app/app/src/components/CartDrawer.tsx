import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckoutOpen: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckoutOpen,
}: CartDrawerProps) {
  if (!isOpen) return null;

  // Subtotal Calculation
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-blue-950/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-md w-full bg-white border-l border-blue-100 flex flex-col justify-between shadow-2xl animate-slide-left h-full">
        
        {/* Header */}
        <div className="p-6 border-b border-blue-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-blue-600" />
            <h3 className="text-xs font-bold text-zinc-800 uppercase tracking-widest">Your Shopping Bag</h3>
            <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-sm font-semibold">
              {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full border border-blue-100 text-zinc-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Cart Items Stage */}
        <div className="flex-grow overflow-y-auto p-6 custom-scrollbar space-y-5">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <ShoppingBag className="w-10 h-10 text-blue-200 mb-4" />
              <p className="text-xs text-zinc-400 font-light">Your shopping bag is completely empty.</p>
              <button 
                onClick={onClose}
                className="mt-4 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold uppercase tracking-widest rounded-sm transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div 
                key={item.product.id}
                className="flex gap-4 p-4 border border-blue-50 rounded-sm hover:shadow-sm hover:border-blue-200 transition-all relative group"
              >
                
                {/* Image */}
                <div className="w-16 h-16 bg-blue-50 rounded-sm shrink-0 flex items-center justify-center p-2.5">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="max-h-full max-w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Info and Quantities */}
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="text-[11px] font-bold text-zinc-800 uppercase tracking-wider line-clamp-1 pr-6">
                      {item.product.name}
                    </h4>
                    <p className="text-[10px] text-blue-500 font-semibold mt-0.5">
                      ₦{item.product.price.toLocaleString('en-US')} each
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-2.5">
                    
                    {/* Controls */}
                    <div className="flex items-center border border-blue-200 rounded-sm h-8 bg-white">
                      <button 
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        className="px-2 text-zinc-600 hover:text-blue-600 font-semibold text-xs"
                      >
                        -
                      </button>
                      <span className="px-1.5 font-bold text-[10px] text-zinc-800">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="px-2 text-zinc-600 hover:text-blue-600 font-semibold text-xs"
                      >
                        +
                      </button>
                    </div>

                    <p className="text-[11px] font-bold text-zinc-800">
                      ₦{(item.product.price * item.quantity).toLocaleString('en-US')}
                    </p>

                  </div>

                </div>

                {/* Remove button */}
                <button
                  onClick={() => onRemoveItem(item.product.id)}
                  className="absolute top-3 right-3 text-zinc-400 hover:text-red-500 p-1 transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>

              </div>
            ))
          )}
        </div>

        {/* Footer with Calculations */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-blue-100 bg-blue-50/40">
            <div className="space-y-2.5 mb-5 text-xs text-zinc-600">
              <div className="flex justify-between font-light">
                <span>Subtotal</span>
                <span className="font-medium text-zinc-800">₦{subtotal.toLocaleString('en-US')}</span>
              </div>
              <div className="flex justify-between font-light">
                <span>Delivery across Srinagar</span>
                <span className="font-semibold text-green-600">FREE</span>
              </div>
              <div className="pt-2.5 border-t border-blue-100 flex justify-between text-sm font-bold text-zinc-800">
                <span>Total Due</span>
                <span className="text-blue-700">₦{subtotal.toLocaleString('en-US')}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onCheckoutOpen();
                onClose();
              }}
              className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white rounded-sm font-bold text-[10px] uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <span>Proceed to Delivery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}