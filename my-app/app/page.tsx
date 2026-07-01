"use client";

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Layers, 
  Trash2, 
  ShoppingBag, 
  Heart, 
  ChevronRight, 
  ArrowUp, 
  ShieldCheck, 
  Gift, 
  MapPin, 
  Truck, 
  Clock 
} from 'lucide-react';
import { Product, CartItem } from './src/types';
import { PRODUCTS } from './src/data';
import Navbar from './src/components/Navbar';
import Hero from './src/components/Hero';
import ProductCard from './src/components/ProductCard';
import ProductModal from './src/components/ProductModal';
import CartDrawer from './src/components/CartDrawer';
import CheckoutModal from './src/components/CheckoutModal';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  
  useEffect(() => {
    try {
      const storedCart = window.localStorage.getItem('kashmir_gadgets_cart');
      if (storedCart) {
        setCartItems(JSON.parse(storedCart) as CartItem[]);
      }
    } catch (e) {
      console.error('Failed to load cart from local storage', e);
    }
  }, []);
  
  // Modal toggles
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Scroll to top button visibility
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Save cart to localStorage when changed
  const saveCartToStorage = (updatedCart: CartItem[]) => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('kashmir_gadgets_cart', JSON.stringify(updatedCart));
      }
    } catch (e) {
      console.error('Failed to save cart to local storage', e);
    }
  };

  // Monitor scroll height for "scroll to top" button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter products based on category and search query
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory 
      ? product.category === selectedCategory 
      : true;
    const matchesSearch = searchQuery 
      ? product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchesCategory && matchesSearch;
  });

  // Featured Products (usually phones or highly rated items)
  const featuredProducts = PRODUCTS.filter(p => p.isFeatured).slice(0, 3);

  // CART OPERATIONS
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.product.id === product.id);
      let updatedItems: CartItem[];

      if (existingItem) {
        // Limit quantity to stock
        const newQuantity = Math.min(existingItem.quantity + quantity, product.stock);
        updatedItems = prevItems.map((item) =>
          item.product.id === product.id ? { ...item, quantity: newQuantity } : item
        );
      } else {
        updatedItems = [...prevItems, { product, quantity: Math.min(quantity, product.stock) }];
      }

      saveCartToStorage(updatedItems);
      return updatedItems;
    });

    // Elegant toast or indicator trigger
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }

    setCartItems((prevItems) => {
      const item = prevItems.find((i) => i.product.id === productId);
      if (!item) return prevItems;

      // Ensure we don't exceed stock
      const targetQuantity = Math.min(quantity, item.product.stock);
      const updatedItems = prevItems.map((i) =>
        i.product.id === productId ? { ...i, quantity: targetQuantity } : i
      );

      saveCartToStorage(updatedItems);
      return updatedItems;
    });
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prevItems) => {
      const updatedItems = prevItems.filter((item) => item.product.id !== productId);
      saveCartToStorage(updatedItems);
      return updatedItems;
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
    saveCartToStorage([]);
  };

  const handleViewDetails = (product: Product) => {
    setActiveProduct(product);
    setIsDetailOpen(true);
  };

  const handleScrollToSection = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // List of all categories for page filter badges
  const categoriesList = [
    'Phones', 'Chargers', 'Speakers', 'Cables', 'Watch', 'Power Banks', 'Extensions', 'Headsets', 'Earbuds', 'Airtag'
  ];

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#1A1A1A] selection:bg-blue-600 selection:text-white relative">
      
      {/* Premium Sticky Navbar */}
      <Navbar
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartItemsCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onCartOpen={() => setIsCartOpen(true)}
      />

      {/* Main Hero Banner with search integrated */}
      <Hero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchFocus={() => handleScrollToSection('products-section')}
        onAddToCart={handleAddToCart}
        onViewDetails={handleViewDetails}
      />

      {/* Top Banner Promo Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-100 p-6 rounded-lg flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 rounded-full bg-blue-50 text-blue-600 border border-blue-100">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-black uppercase tracking-wider">Fast Valley Delivery</h4>
            <p className="text-[11px] text-zinc-500 mt-0.5 leading-relaxed">Same-day delivery across Srinagar. 48 hours to all districts.</p>
          </div>
        </div>
        <div className="bg-white border border-gray-100 p-6 rounded-lg flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 rounded-full bg-blue-50 text-blue-600 border border-blue-100">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-black uppercase tracking-wider">Genuine Certification</h4>
            <p className="text-[11px] text-zinc-500 mt-0.5 leading-relaxed">Each charger, cable, or watch carries a strict 100% original stamp.</p>
          </div>
        </div>
        <div className="bg-white border border-gray-100 p-6 rounded-lg flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 rounded-full bg-blue-50 text-blue-600 border border-blue-100">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-black uppercase tracking-wider">Hassle-Free Warranty</h4>
            <p className="text-[11px] text-zinc-500 mt-0.5 leading-relaxed">Direct replacement warranty for up to 1 year on electronic items.</p>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      {(!selectedCategory && !searchQuery) && (
        <section className="bg-white border-y border-gray-150 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center md:text-left md:flex md:items-end md:justify-between mb-12">
              <div>
                <span className="text-[9px] bg-blue-600 text-white px-3 py-1 rounded-sm uppercase tracking-widest font-bold inline-flex items-center gap-1 mb-2.5 shadow-sm shadow-blue-100">
                  <Sparkles className="w-3.5 h-3.5 text-white" /> Handpicked Accessories
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight">
                  Premium Highlights
                </h2>
                <p className="text-xs text-zinc-500 mt-2 font-light">
                  Explore the absolute best and most trending gadgets right now in Kashmir.
                </p>
              </div>
              <button
                onClick={() => handleScrollToSection('products-section')}
                className="mt-4 md:mt-0 px-5 py-2 border border-blue-200 hover:border-blue-600 text-[10px] font-bold text-zinc-700 hover:text-blue-700 rounded-sm transition-all flex items-center gap-1 uppercase tracking-widest bg-white"
              >
                <span>View Full Catalog</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={(p) => handleAddToCart(p, 1)}
                    onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Catalog Section */}
      <section id="products-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Category Badge Filters */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <Layers className="w-4 h-4 text-blue-600" />
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Filter by category</h3>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-5 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                selectedCategory === null
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-100'
                  : 'bg-white text-zinc-600 border border-gray-200 hover:border-blue-600 hover:text-blue-700'
              }`}
            >
              All Gear
            </button>
            {categoriesList.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-100'
                    : 'bg-white text-zinc-600 border border-gray-200 hover:border-blue-600 hover:text-blue-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Catalog Header Info */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-gray-150 pb-6 mb-10 gap-4">
          <div>
            <h3 className="text-sm font-bold text-black uppercase tracking-wider flex items-center gap-2">
              <span>{selectedCategory ? `${selectedCategory} Collection` : 'All Products'}</span>
              <span className="text-[10px] bg-gray-100 text-zinc-600 px-2.5 py-1 rounded-sm font-semibold">
                {filteredProducts.length} items
              </span>
            </h3>
            {searchQuery && (
              <p className="text-xs text-zinc-500 mt-1">
                Showing results for search: <span className="text-black italic font-semibold">{searchQuery}</span>
              </p>
            )}
          </div>

          {/* Reset Filters / Search */}
          {(selectedCategory || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory(null);
                setSearchQuery('');
              }}
              className="text-xs text-blue-600 hover:text-blue-700 hover:underline font-bold uppercase tracking-widest cursor-pointer self-start sm:self-auto"
            >
              Reset all active filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-lg border border-gray-100">
            <p className="text-xs text-zinc-400 font-light">No premium items matched your criteria.</p>
            <button
              onClick={() => {
                setSelectedCategory(null);
                setSearchQuery('');
              }}
              className="mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold uppercase tracking-widest rounded-sm transition-colors"
            >
              Show All Accessories
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(p) => handleAddToCart(p, 1)}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        )}

      </section>

      {/* Customer Trust / Testimonial Section */}
      <section className="bg-gray-50 border-t border-gray-150 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs text-black font-bold uppercase tracking-widest">KASHMIRI TRUSTED</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-black mt-2 tracking-tight">Verified Buyer Reviews</h2>
            <p className="text-xs text-zinc-500 mt-2 font-light">See why local accessory enthusiasts choose Kashmir-Gadgets for authentic original tech gear.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="p-6 bg-white border border-gray-100 rounded-lg relative hover:shadow-md transition-shadow">
              <span className="text-5xl text-black/5 absolute top-4 left-4 font-black">“</span>
              <p className="text-xs sm:text-sm text-zinc-600 italic relative z-10 leading-relaxed font-light">
                It is incredibly hard to find 100% original Apple chargers in Srinagar. Most sell high quality clones. Kashmir-Gadgets gave me a verified 140W GaN charger that fast-charges my MacBook without heating. Exceptional delivery speed!
              </p>
              <div className="mt-6 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-sm shadow-blue-200">
                  IA
                </div>
                <div>
                  <h4 className="text-xs font-bold text-black">Irfan Ahmad</h4>
                  <p className="text-[10px] text-zinc-400">Srinagar, Kashmir</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white border border-gray-100 rounded-lg relative hover:shadow-md transition-shadow">
              <span className="text-5xl text-black/5 absolute top-4 left-4 font-black">“</span>
              <p className="text-xs sm:text-sm text-zinc-600 italic relative z-10 leading-relaxed font-light">
                Ordered a Zenith Over-ear Headset to Baramulla. It arrived within 2 days. The active noise canceling is stellar, and the authentic warranty papers came packed. Highly trustable site.
              </p>
              <div className="mt-6 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-sm shadow-blue-200">
                  SN
                </div>
                <div>
                  <h4 className="text-xs font-bold text-black">Shabnam Nisar</h4>
                  <p className="text-[10px] text-zinc-400">Baramulla District</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white border border-gray-100 rounded-lg relative hover:shadow-md transition-shadow">
              <span className="text-5xl text-black/5 absolute top-4 left-4 font-black">“</span>
              <p className="text-xs sm:text-sm text-zinc-600 italic relative z-10 leading-relaxed font-light">
                Bought 3 titanium watches and cords. The customer support is fast. They called me right after the checkout to verify the delivery landmarks. COD was convenient. Will definitely purchase more products!
              </p>
              <div className="mt-6 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-sm shadow-blue-200">
                  YM
                </div>
                <div>
                  <h4 className="text-xs font-bold text-black">Yawar Mushtaq</h4>
                  <p className="text-[10px] text-zinc-400">Anantnag District</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-150 py-12 text-zinc-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            
            {/* Column 1: Brand Info */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-black tracking-wider uppercase">KASHMIR-GADGETS</h3>
              <p className="text-zinc-500 leading-relaxed font-light">
                The leading source of certified luxury smartphone companions, power delivery cables, active wearables and dynamic speakers in Jammu & Kashmir.
              </p>
              <div className="flex items-center gap-1.5 text-[10px] text-black font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse"></span>
                <span>Original valley retail certified</span>
              </div>
            </div>

            {/* Column 2: Fast Links */}
            <div>
              <h4 className="text-black text-xs font-bold uppercase tracking-wider mb-4">Fast Collections</h4>
              <ul className="space-y-2.5 text-zinc-500">
                <li><button onClick={() => setSelectedCategory('Chargers')} className="hover:text-black transition-colors cursor-pointer">Premium Chargers</button></li>
                <li><button onClick={() => setSelectedCategory('Speakers')} className="hover:text-white transition-colors cursor-pointer">Wireless Speakers</button></li>
                <li><button onClick={() => setSelectedCategory('Cables')} className="hover:text-black transition-colors cursor-pointer">Heavy-duty Cables</button></li>
                <li><button onClick={() => setSelectedCategory('Watch')} className="hover:text-black transition-colors cursor-pointer">Smartwatches</button></li>
              </ul>
            </div>

            {/* Column 3: Luxury Gear */}
            <div>
              <h4 className="text-black text-xs font-bold uppercase tracking-wider mb-4">Luxury Gear</h4>
              <ul className="space-y-2.5 text-zinc-500">
                <li><button onClick={() => setSelectedCategory('Power Banks')} className="hover:text-black transition-colors cursor-pointer">Power Banks</button></li>
                <li><button onClick={() => setSelectedCategory('Extensions')} className="hover:text-black transition-colors cursor-pointer">Extensions</button></li>
                <li><button onClick={() => setSelectedCategory('Headsets')} className="hover:text-black transition-colors cursor-pointer">ANC Headsets</button></li>
                <li><button onClick={() => setSelectedCategory('Earbuds')} className="hover:text-black transition-colors cursor-pointer">Pro Earbuds</button></li>
              </ul>
            </div>

            {/* Column 4: Valley Hub info */}
            <div>
              <h4 className="text-black text-xs font-bold uppercase tracking-wider mb-4">Central Srinagar Hub</h4>
              <p className="text-zinc-500 leading-relaxed font-light mb-2">
                Kashmir-Gadgets Plaza, Regal Chowk, Srinagar, Jammu & Kashmir, 190001
              </p>
              <p className="text-zinc-500 font-light mb-1">
                Phone: <span className="text-black font-bold">+91 9906 123456</span>
              </p>
              <p className="text-zinc-500 font-light">
                Support Email: <span className="text-black font-bold">support@kashmirgadgets.com</span>
              </p>
            </div>

          </div>

          {/* Bottom Copyright Row */}
          <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[10px]">
            <p>© 2026 Kashmir-Gadgets. All rights reserved. Designed for premium original electronics in the Kashmir valley.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-black transition-colors">Privacy Guarantee</a>
              <a href="#" className="hover:text-black transition-colors">Originality Warranty</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckoutOpen={() => setIsCheckoutOpen(true)}
      />

      {/* Detailed Product Modal */}
      <ProductModal
        product={activeProduct}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onAddToCart={handleAddToCart}
      />

      {/* Checkout Forms & Invoices */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={handleClearCart}
      />

      {/* Floating Scroll To Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 p-3 bg-blue-600 hover:bg-blue-700 border border-blue-500 text-white rounded-full transition-all shadow-lg shadow-blue-200 z-50 hover:scale-110 active:scale-95 cursor-pointer flex items-center justify-center animate-bounce"
          title="Scroll to Top"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
        </button>
      )}

    </div>
  );
}
