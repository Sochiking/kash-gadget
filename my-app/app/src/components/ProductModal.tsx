import React, { useState } from 'react';
import { X, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductModal({ product, isOpen, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!isOpen || !product) return null;

  const handleDecrease = () => setQuantity(prev => Math.max(1, prev - 1));
  const handleIncrease = () => setQuantity(prev => Math.min(product.stock, prev + 1));

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-blue-950/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Content Card */}
      <div className="relative bg-white max-w-3xl w-full rounded-sm shadow-2xl border border-blue-100 overflow-hidden z-10 animate-scale-up grid grid-cols-1 md:grid-cols-2 max-h-[90vh]">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white rounded-full border border-blue-100 text-zinc-700 hover:text-blue-600 shadow-md z-20 hover:scale-105 transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Product Image Stage */}
        <div className="bg-blue-50 flex items-center justify-center p-8 relative min-h-[300px]">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-[320px] object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Detailed Product Info */}
        <div className="p-6 sm:p-8 flex flex-col justify-between overflow-y-auto custom-scrollbar max-h-[90vh] md:max-h-[600px]">
          <div>
            <span className="text-[9px] text-blue-400 font-extrabold uppercase tracking-widest block mb-1">
              Certified {product.category}
            </span>
            <h2 className="text-sm font-bold text-zinc-800 uppercase tracking-wider mb-2.5">
              {product.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-1.5 mb-5">
              <div className="flex items-center text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
              </div>
              <span className="text-xs font-bold text-zinc-800">{product.rating}</span>
              <span className="text-xs text-zinc-400 font-light">| {product.reviewsCount} verified reviews</span>
            </div>

            {/* Price */}
            <p className="text-lg font-bold text-blue-700 mb-5">
              ₦{product.price.toLocaleString('en-US')}
            </p>

            {/* Description */}
            <p className="text-xs text-zinc-500 leading-relaxed font-light mb-6">
              {product.description}
            </p>

            {/* Key Features Bullet points */}
            <div className="mb-6">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-zinc-800 mb-2">Key highlights</h4>
              <ul className="space-y-1.5">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="text-[10px] text-zinc-500 font-light flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-blue-500"></span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Controls */}
          <div className="pt-5 border-t border-blue-100">
            {product.stock === 0 ? (
              <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-[10px] font-bold text-center uppercase tracking-widest rounded-sm">
                Currently Out of Stock
              </div>
            ) : (
              <div className="flex items-center gap-4">
                
                {/* Quantity adjustments */}
                <div className="flex items-center border border-blue-200 rounded-sm h-11 bg-white">
                  <button 
                    onClick={handleDecrease}
                    className="px-3.5 text-zinc-600 hover:text-blue-600 font-semibold text-xs"
                  >
                    -
                  </button>
                  <span className="px-2 font-bold text-xs text-zinc-800">{quantity}</span>
                  <button 
                    onClick={handleIncrease}
                    className="px-3.5 text-zinc-600 hover:text-blue-600 font-semibold text-xs"
                  >
                    +
                  </button>
                </div>

                {/* Add To Cart */}
                <button
                  onClick={() => {
                    onAddToCart(product, quantity);
                    onClose();
                  }}
                  className="flex-grow h-11 bg-blue-600 hover:bg-blue-700 text-white rounded-sm font-bold text-[10px] uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to bag</span>
                </button>

              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}