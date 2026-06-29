import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, ChevronDown } from 'lucide-react';
import Link from 'next/link';

interface NavbarProps {
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  cartItemsCount: number;
  onCartOpen: () => void;
}

export default function Navbar({
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  cartItemsCount,
  onCartOpen,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [isBrandsOpen, setIsBrandsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navCategories = ['Phones', 'Chargers', 'Speakers', 'Cables', 'Watch', 'Power Banks'];
  const phoneBrands = ['Samsung', 'Apple', 'Tecno', 'Infinix', 'Oppo', 'Redmi', 'Itel', 'Huawei'];

  const handleCategoryClick = (category: string | null) => {
    setSelectedCategory(category);
    // Smooth scroll to products section
    setTimeout(() => {
      const el = document.getElementById('products-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md border-b border-blue-100 shadow-sm py-3' 
        : 'bg-white/80 backdrop-blur-md border-b border-blue-50 py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div 
            onClick={() => {
              setSelectedCategory(null);
              setSearchQuery('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 cursor-pointer select-none shrink-0"
          >
            <div className="w-8 h-8 rounded-sm bg-blue-600 text-white flex items-center justify-center font-black tracking-widest text-sm shadow-md">
              KG
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xs font-bold text-blue-700 uppercase tracking-widest">Kashmir-Gadgets</h1>
              <p className="text-[8px] text-zinc-400 font-medium uppercase tracking-[0.2em] mt-0.5">Valley Certified Luxury</p>
            </div>
          </div>

          {/* Desktop Categories Menu */}
          <div className="hidden md:flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-zinc-600">
            <button 
              onClick={() => handleCategoryClick(null)}
              className={`hover:text-blue-600 transition-colors ${selectedCategory === null && !searchQuery ? 'text-blue-600 font-extrabold border-b-2 border-blue-600 pb-1' : ''}`}
            >
              All Gear
            </button>
            {navCategories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`hover:text-blue-600 transition-colors ${selectedCategory === category ? 'text-blue-600 font-extrabold border-b-2 border-blue-600 pb-1' : ''}`}
              >
                {category}
              </button>
            ))}

            {/* Brands Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsBrandsOpen(true)}
              onMouseLeave={() => setIsBrandsOpen(false)}
            >
              <button className="flex items-center gap-1 hover:text-blue-600 transition-colors cursor-pointer py-2">
                Brands <ChevronDown className={`w-3 h-3 transition-transform ${isBrandsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isBrandsOpen && (
                <div className="absolute top-full left-0 w-48 bg-white border border-blue-100 shadow-lg rounded-sm py-2 flex flex-col z-50">
                  {phoneBrands.map((brand) => (
                    <Link
                      key={brand}
                      href={`/brands/${brand.toLowerCase()}`}
                      className="px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors text-left"
                    >
                      {brand}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* MTN Dedicated Link */}
            <Link
              href="/mtn"
              className="px-3 py-1 bg-yellow-400 text-black hover:bg-yellow-500 transition-colors rounded-sm ml-2 shadow-sm font-extrabold"
            >
              MTN Store
            </Link>
          </div>

          {/* Search, Cart & Mobile Buttons */}
          <div className="flex items-center gap-3">
            
            {/* Minimal Search Toggle */}
            <div className="relative flex items-center">
              <button 
                onClick={() => setIsSearchVisible(!isSearchVisible)}
                className="p-2 text-zinc-700 hover:text-blue-600 transition-colors cursor-pointer"
                title="Search gadgets"
              >
                <Search className="w-4 h-4" />
              </button>
              {isSearchVisible && (
                <input
                  type="text"
                  placeholder="Search gear..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="absolute right-8 top-1/2 -translate-y-1/2 bg-gray-50 border border-blue-200 text-[10px] rounded-sm px-3 py-1.5 w-40 sm:w-48 focus:outline-none focus:border-blue-500 animate-slide-down shadow-md"
                />
              )}
            </div>

            {/* Shopping Cart Trigger */}
            <button 
              onClick={onCartOpen}
              className="p-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-sm transition-colors flex items-center gap-2 cursor-pointer shadow-sm relative"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-[9px] font-bold uppercase tracking-widest">Cart</span>
              {cartItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[8px] font-bold rounded-full w-4 h-4 flex items-center justify-center border-2 border-white animate-scale-up">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-zinc-700 hover:text-blue-600 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-blue-100 py-4 px-6 animate-slide-down shadow-xl absolute w-full left-0 z-30">
          <div className="flex flex-col gap-3 text-left text-[10px] font-bold uppercase tracking-widest text-zinc-600">
            <button 
              onClick={() => {
                handleCategoryClick(null);
                setIsMobileMenuOpen(false);
              }}
              className="py-2 border-b border-gray-50 text-left hover:text-blue-600"
            >
              All Gear
            </button>
            {navCategories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  handleCategoryClick(category);
                  setIsMobileMenuOpen(false);
                }}
                className="py-2 border-b border-gray-50 text-left hover:text-blue-600"
              >
                {category}
              </button>
            ))}
            
            <div className="py-2 border-b border-gray-50 text-left text-blue-600">
              BRANDS
            </div>
            <div className="grid grid-cols-2 gap-2 pl-2">
              {phoneBrands.map((brand) => (
                <Link
                  key={brand}
                  href={`/brands/${brand.toLowerCase()}`}
                  className="py-1.5 text-zinc-500 hover:text-blue-600"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {brand}
                </Link>
              ))}
            </div>

            <Link
              href="/mtn"
              className="py-3 mt-2 bg-yellow-400 text-black text-center rounded-sm font-extrabold hover:bg-yellow-500 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              MTN STORE
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}