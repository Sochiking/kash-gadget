import React from 'react';
import { Star, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  return (
    <div className="group bg-white border border-blue-50 rounded-sm overflow-hidden flex flex-col hover:shadow-lg hover:border-blue-200 transition-all duration-300 relative">
      
      {/* Visual Launcher Badge */}
      {product.stock <= 3 && (
        <span className="absolute top-3 left-3 bg-red-500 text-white text-[8px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-sm z-10 shadow-sm animate-pulse">
          Only {product.stock} Left
        </span>
      )}

      {/* Product Image Stage */}
      <div 
        onClick={() => onViewDetails(product)}
        className="aspect-square bg-blue-50/50 overflow-hidden relative cursor-pointer flex items-center justify-center p-8 group-hover:bg-blue-50 transition-colors"
      >
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
            className="p-2.5 bg-white rounded-full text-blue-600 shadow-lg hover:scale-110 active:scale-95 transition-all"
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          {/* Category */}
          <span className="text-[9px] text-blue-400 font-extrabold uppercase tracking-widest block mb-1">
            {product.category}
          </span>
          
          {/* Title */}
          <h3 
            onClick={() => onViewDetails(product)}
            className="text-xs font-bold text-zinc-800 uppercase tracking-wider group-hover:text-blue-700 transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>
          
          {/* Small Snippet */}
          <p className="text-[10px] text-zinc-400 font-light mt-1.5 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Rating and Price Row */}
        <div className="mt-4 pt-4 border-t border-blue-50">
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span className="text-[10px] font-bold text-zinc-800">{product.rating}</span>
              <span className="text-[9px] text-zinc-400 font-light">({product.reviewsCount})</span>
            </div>
            <p className="text-sm font-bold text-blue-700">
              ₦{product.price.toLocaleString('en-US')}
            </p>
          </div>

          {/* Action Button */}
          <button
            onClick={() => onAddToCart(product)}
            disabled={product.stock === 0}
            className={`w-full py-2.5 rounded-sm font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
              product.stock === 0
                ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer active:scale-98 shadow-sm shadow-blue-200'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{product.stock === 0 ? 'Out of Stock' : 'Add to bag'}</span>
          </button>
        </div>

      </div>

    </div>
  );
}