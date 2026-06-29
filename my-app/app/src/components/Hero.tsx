import React, { useState, useEffect } from 'react';
import { Search, Shield, Zap, Sparkles, Award, X, Minimize2, Flame, ShoppingCart, Info } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearchFocus: () => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  onViewDetails: (product: Product) => void;
}

const FLASH_DEALS = [
  {
    productId: 'charger-1',
    salePrice: 55,
    tagline: 'Save 38% on flagship GaN engineering!',
    claimedCount: 22,
    totalStock: 25,
    badgeText: '⚡ TOP SELLER',
    discountPercent: 38
  },
  {
    productId: 'watch-1',
    salePrice: 269,
    tagline: 'Save $80 on premium adventure wearable!',
    claimedCount: 7,
    totalStock: 9,
    badgeText: '🔥 HIGH DEMAND',
    discountPercent: 23
  },
  {
    productId: 'pb-1',
    salePrice: 85,
    tagline: 'Save 34% on high-capacity smart energy!',
    claimedCount: 14,
    totalStock: 18,
    badgeText: '✈️ FLIGHT SAFE',
    discountPercent: 34
  }
];

export default function Hero({ searchQuery, setSearchQuery, onSearchFocus, onAddToCart, onViewDetails }: HeroProps) {
  const [showPopup, setShowPopup] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeDealIndex, setActiveDealIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(1 * 3600 + 42 * 60 + 15); // 1h 42m 15s

  // Ticking countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 1 * 3600 + 42 * 60 + 15));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Show popup after 1.5 seconds delay
  useEffect(() => {
    const delay = setTimeout(() => {
      setShowPopup(true);
    }, 1500);
    return () => clearTimeout(delay);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const deal = FLASH_DEALS[activeDealIndex];
  const originalProduct = PRODUCTS.find((p) => p.id === deal.productId);

  const handleClaimDeal = () => {
    if (!originalProduct) return;
    // Create a modified product with the special flash sale price
    const saleProduct: Product = {
      ...originalProduct,
      price: deal.salePrice,
    };
    onAddToCart(saleProduct, 1);
  };

  const handleViewSpecs = () => {
    if (originalProduct) {
      onViewDetails(originalProduct);
    }
  };

  return (
    <div id="home-hero" className="relative m-4 sm:m-8 rounded-3xl min-h-[65vh] flex items-center justify-between bg-gradient-to-br from-blue-950 via-slate-900 to-zinc-950 border border-blue-900/40 overflow-hidden shadow-2xl p-6 sm:p-12 md:p-16 text-white mt-24">
      
      {/* Background Image with elegant overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/hero.jpeg"
          alt="Kashmir-Gadgets Premium Banner"
          className="w-full h-full object-cover object-center opacity-30 scale-105 animate-subtle-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-950/80 to-blue-950/20"></div>
      </div>

      {/* Floating Design Elements - Geometric rotating cards to replicate the theme aesthetic exactly */}
      <div className="absolute right-12 bottom-12 top-12 w-1/3 hidden lg:flex items-center justify-center z-10">
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="w-48 h-64 bg-blue-900/40 border border-blue-500/30 rounded-xl flex items-end p-4 shadow-2xl transform rotate-6 hover:rotate-3 transition-transform duration-500">
            <div className="h-40 w-full bg-gradient-to-t from-blue-800/40 to-transparent rounded-lg flex items-center justify-center text-[10px] uppercase font-bold tracking-widest text-blue-200">
              GaN Engineering
            </div>
          </div>
          <div className="w-48 h-64 bg-blue-950/80 border border-blue-700/40 rounded-xl flex items-end p-4 shadow-2xl transform -rotate-6 -translate-x-16 hover:-rotate-3 transition-transform duration-500">
            <div className="h-40 w-full bg-gradient-to-t from-blue-900/40 to-transparent rounded-lg flex items-center justify-center text-[10px] uppercase font-bold tracking-widest text-blue-300">
              Flagship Gear
            </div>
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-2xl text-left">
        
        {/* High-end Tag */}
        <span className="text-xs font-bold tracking-[0.3em] uppercase text-zinc-400 mb-4 block animate-fade-in-up">
          New Arrivals 2026
        </span>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl font-light leading-tight mb-4 text-white tracking-tight animate-fade-in-up">
          The Future of <span className="font-bold text-white">Connectivity</span>
        </h1>

        {/* Hero Subtitle */}
        <p className="text-sm text-zinc-400 max-w-xl mb-8 leading-relaxed font-light animate-fade-in-up">
          Experience precision engineering with our curated selection of flagship phones, luxury GaN chargers, premium speakers, watches, and power banks. Certified 100% original.
        </p>

        {/* Search Bar - High contrast with white/black rounded design */}
        <div className="max-w-xl mb-10 animate-fade-in-up delay-200">
          <div className="relative p-1 bg-white/10 backdrop-blur-md rounded-full border border-white/25 shadow-xl flex items-center">
            <input
              type="text"
              placeholder="Search premium tech collection..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={onSearchFocus}
              className="w-full bg-transparent text-white placeholder-zinc-300 text-xs sm:text-sm pl-6 pr-4 py-2.5 focus:outline-none"
            />
            <button
              onClick={onSearchFocus}
              className="flex-shrink-0 bg-white hover:bg-gray-100 active:scale-95 text-black px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-1.5 shadow-md"
            >
              <Search className="w-3.5 h-3.5 text-black" />
              <span>Search</span>
            </button>
          </div>
        </div>

        {/* Key Features Row - Minimalist look */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl text-left pt-6 border-t border-zinc-800/40">
          <div>
            <p className="text-[10px] font-bold text-white uppercase tracking-wider">Fast Shipping</p>
            <p className="text-[9px] text-zinc-500 mt-0.5">Across Kashmir Valley</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-white uppercase tracking-wider">100% Original</p>
            <p className="text-[9px] text-zinc-500 mt-0.5">Certified premium stock</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-white uppercase tracking-wider">24/7 Support</p>
            <p className="text-[9px] text-zinc-500 mt-0.5">Dedicated helpline</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-white uppercase tracking-wider">1-Year Warranty</p>
            <p className="text-[9px] text-zinc-500 mt-0.5">Valley-wide replacement</p>
          </div>
        </div>

      </div>

      {/* FLASH SALE POPUP ENGINE */}
      {showPopup && (
        <>
          {isMinimized ? (
            /* Sleek Glowing Floating Trigger when minimized */
            <button
              onClick={() => setIsMinimized(false)}
              className="fixed bottom-6 right-6 z-40 bg-zinc-950 border border-red-500/40 hover:border-red-500 text-white rounded-full px-5 py-3 shadow-2xl transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2 animate-fade-in"
              id="flash-sale-trigger"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <Flame className="w-4 h-4 text-red-500 animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-100">Live Deals ({FLASH_DEALS.length})</span>
            </button>
          ) : (
            /* Expanded Premium Flash Sale Dashboard */
            <div 
              className="fixed bottom-6 right-6 z-45 max-w-sm w-[calc(100vw-2rem)] sm:w-96 bg-zinc-950/95 backdrop-blur-xl border border-zinc-800/80 rounded-2xl shadow-2xl p-5 text-white animate-scale-up"
              id="flash-sale-card"
            >
              {/* Header Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-red-500 uppercase flex items-center gap-1">
                    <Flame className="w-3 h-3 fill-red-500 animate-pulse" /> FLASH DEAL
                  </span>
                </div>

                {/* Countdown */}
                <div className="flex items-center gap-1.5 bg-zinc-900 px-2.5 py-1 rounded-full border border-zinc-800/50">
                  <span className="text-[9px] text-zinc-500 uppercase font-semibold">ENDS IN</span>
                  <span className="font-mono text-[10px] font-bold text-amber-400 tracking-wider">
                    {formatTime(timeLeft)}
                  </span>
                </div>

                {/* Control buttons */}
                <button 
                  onClick={() => setIsMinimized(true)}
                  className="p-1 hover:bg-zinc-900 rounded text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Minimize Deal"
                  id="btn-minimize-deal"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Multiple Deals Tab selector */}
              <div className="flex gap-1.5 mt-3 mb-4 overflow-x-auto pb-1 scrollbar-none">
                {FLASH_DEALS.map((d, index) => {
                  const p = PRODUCTS.find(prod => prod.id === d.productId);
                  if (!p) return null;
                  const isActive = index === activeDealIndex;
                  return (
                    <button
                      key={d.productId}
                      onClick={() => setActiveDealIndex(index)}
                      className={`flex-shrink-0 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        isActive 
                          ? 'bg-red-600 text-white font-extrabold shadow-lg shadow-red-900/40' 
                          : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'
                      }`}
                      id={`deal-tab-${d.productId}`}
                    >
                      {p.category === 'Watch' ? 'Smartwatch' : p.category === 'Chargers' ? 'GaN Charger' : 'Power Bank'}
                    </button>
                  );
                })}
              </div>

              {/* Deal Product Details */}
              {originalProduct && (
                <div className="space-y-3">
                  <div className="flex gap-3 items-start">
                    {/* Image Box */}
                    <div className="relative w-20 h-20 rounded-xl bg-zinc-900 border border-zinc-850 overflow-hidden flex-shrink-0 flex items-center justify-center p-1">
                      <img 
                        src={originalProduct.image} 
                        alt={originalProduct.name} 
                        className="w-full h-full object-cover rounded-lg"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute -top-0.5 -left-0.5 bg-red-600 text-white font-extrabold text-[9px] px-2 py-0.5 rounded-br-lg shadow">
                        -{deal.discountPercent}%
                      </span>
                    </div>

                    {/* Meta info */}
                    <div className="flex-1 min-w-0">
                      <span className="text-[8px] font-bold tracking-widest text-amber-500 uppercase bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 mb-1.5 inline-block">
                        {deal.badgeText}
                      </span>
                      <h4 className="text-xs font-bold text-white leading-tight truncate">
                        {originalProduct.name}
                      </h4>
                      <p className="text-[10px] text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                        {deal.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Pricing Frame */}
                  <div className="flex items-baseline justify-between py-1 bg-zinc-900/40 px-3 rounded-lg border border-zinc-900">
                    <span className="text-[10px] text-zinc-500">Special Price</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs text-zinc-500 line-through">₦{originalProduct.price.toLocaleString('en-US')}</span>
                      <span className="text-lg font-black text-white tracking-tight">₦{deal.salePrice.toLocaleString('en-US')}</span>
                      <span className="text-[9px] font-bold text-red-500 bg-red-500/10 px-1.5 py-0.5 rounded">
                        Save ₦{(originalProduct.price - deal.salePrice).toLocaleString('en-US')}
                      </span>
                    </div>
                  </div>

                  {/* Stock Left & Claim Progress Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px]">
                      <span className="text-zinc-500 font-medium">Claim Progress</span>
                      <span className="text-amber-500 font-bold">
                        Only {deal.totalStock - deal.claimedCount} units left at this price!
                      </span>
                    </div>
                    {/* Sleek dynamic bar */}
                    <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-red-600 via-amber-500 to-orange-500 rounded-full transition-all duration-1000"
                        style={{ width: `${(deal.claimedCount / deal.totalStock) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-[8px] text-zinc-500">
                      <span>{deal.claimedCount} claimed</span>
                      <span>{deal.totalStock} total promo limit</span>
                    </div>
                  </div>

                  {/* Primary CTA Buttons */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      onClick={handleClaimDeal}
                      className="w-full bg-white hover:bg-zinc-200 text-black py-2 px-3 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1 hover:scale-[1.02] active:scale-95 cursor-pointer shadow-lg"
                      id="btn-claim-deal"
                    >
                      <ShoppingCart className="w-3 h-3 text-black fill-black" />
                      <span>Claim Deal</span>
                    </button>
                    <button
                      onClick={handleViewSpecs}
                      className="w-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 hover:border-zinc-700 py-2 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1 cursor-pointer"
                      id="btn-view-specs"
                    >
                      <Info className="w-3 h-3 text-zinc-400" />
                      <span>Specifications</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

    </div>
  );
}
