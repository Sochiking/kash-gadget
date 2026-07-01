import React from 'react';
import { Star, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  theme?: 'default' | 'mtn';
}

export default function ProductCard({ product, onAddToCart, onViewDetails, theme = 'default' }: ProductCardProps) {
  const isMtn = theme === 'mtn';

  return (
    <div className={`group border rounded-sm overflow-hidden flex flex-col transition-all duration-300 relative ${isMtn ? 'bg-yellow-100 border-yellow-300 hover:shadow-lg hover:border-yellow-500' : 'bg-white border-blue-50 hover:shadow-lg hover:border-blue-200'}`}>
      
      {/* Visual Launcher Badge */}
      {product.stock <= 3 && (
        <span className="absolute top-3 left-3 bg-red-500 text-white text-[8px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-sm z-10 shadow-sm animate-pulse">
          Only {product.stock} Left
        </span>
      )}

      {/* Product Image Stage */}
      <div 
        onClick={() => onViewDetails(product)}
        className={`aspect-square overflow-hidden relative cursor-pointer flex items-center justify-center p-8 transition-colors ${isMtn ? 'bg-yellow-200/80 group-hover:bg-yellow-300' : 'bg-blue-50/50 group-hover:bg-blue-50'}`}
      >
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 ${isMtn ? 'bg-yellow-600/10' : 'bg-blue-600/5'}`}>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
            className={`p-2.5 bg-white rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all ${isMtn ? 'text-yellow-700' : 'text-blue-600'}`}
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
          <span className={`text-[9px] font-extrabold uppercase tracking-widest block mb-1 ${isMtn ? 'text-yellow-700' : 'text-blue-400'}`}>
            {product.category}
          </span>
          
          {/* Title */}
          <h3 
            onClick={() => onViewDetails(product)}
            className={`product-title text-zinc-800 uppercase tracking-wider transition-colors cursor-pointer line-clamp-1 ${isMtn ? 'group-hover:text-yellow-700' : 'group-hover:text-blue-700'}`}
          >
            {product.name}
          </h3>
          
          {/* Small Snippet */}
          <p className="text-[10px] text-zinc-400 font-light mt-1.5 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Rating and Price Row */}
        <div className={`mt-4 pt-4 border-t ${isMtn ? 'border-yellow-100' : 'border-blue-50'}`}>
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span className="text-[10px] font-bold text-zinc-800">{product.rating}</span>
              <span className="text-[9px] text-zinc-400 font-light">({product.reviewsCount})</span>
            </div>
            <p className={`text-sm font-bold ${isMtn ? 'text-yellow-800' : 'text-blue-700'}`}>
              ₦{product.price.toLocaleString('en-US')}
            </p>
          </div>

          {/* Action Button */}
          <button
            onClick={() => onAddToCart(product)}
            disabled={product.stock === 0}
            className={`w-full py-2.5 rounded-sm button-text uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
              product.stock === 0
                ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                : isMtn
                  ? 'bg-yellow-400 hover:bg-yellow-500 text-zinc-950 cursor-pointer active:scale-98 shadow-sm shadow-yellow-300'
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