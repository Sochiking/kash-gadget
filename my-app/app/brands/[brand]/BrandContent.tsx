"use client";

import React, { useState,  } from 'react';
import { Product, CartItem } from '../../src/types';
import Navbar from '../../src/components/Navbar';
import ProductCard from '../../src/components/ProductCard';
import ProductModal from '../../src/components/ProductModal';
import CartDrawer from '../../src/components/CartDrawer';
import CheckoutModal from '../../src/components/CheckoutModal';
import { ArrowLeft, } from 'lucide-react';
import Link from 'next/link';

interface BrandContentProps {
  brand: string;
  products: Product[];
}

export default function BrandContent({ brand, products }: BrandContentProps) {
  const [selectedCategory, ] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      if (typeof window !== 'undefined') {
        const storedCart = localStorage.getItem('kashmir_gadgets_cart');
        return storedCart ? JSON.parse(storedCart) : [];
      }
      return [];
    } catch (e) {
      console.error('Failed to read cart from local storage', e);
      return [];
    }
  });
  
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const saveCartToStorage = (updatedCart: CartItem[]) => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('kashmir_gadgets_cart', JSON.stringify(updatedCart));
      }
    } catch (e) {
      console.error('Failed to save cart to local storage', e);
    }
  };

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.product.id === product.id);
      let updatedItems: CartItem[];

      if (existingItem) {
        const newQuantity = Math.min(existingItem.quantity + quantity, product.stock);
        updatedItems = prevItems.map((item) =>
          item.product.id === product.id ? { ...item, quantity: newQuantity } : item
        );
      } else {
        updatedItems = [...prevItems, { product, quantity: Math.min(quantity, product.stock) }];
      }
      
      saveCartToStorage(updatedItems);
      setIsCartOpen(true);
      return updatedItems;
    });
  };

  const handleUpdateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems((prevItems) => {
      const updatedItems = prevItems.map((item) => {
        if (item.product.id === productId) {
          return { ...item, quantity: Math.min(newQuantity, item.product.stock) };
        }
        return item;
      });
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

  const filteredProducts = products.filter((product) => {
    const matchesSearch = searchQuery 
      ? product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-black">
      <Navbar
        selectedCategory={selectedCategory}
        setSelectedCategory={(cat) => {
          if (cat) window.location.href = `/?category=${cat}`;
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartItemsCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onCartOpen={() => setIsCartOpen(true)}
      />

      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors uppercase tracking-widest mb-6">
              <ArrowLeft className="w-4 h-4" /> Back to Store
            </Link>
            
            <div className="bg-white border border-blue-100 rounded-lg p-8 sm:p-12 text-center shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600"></div>
              
              <h1 className="text-3xl md:text-5xl font-black text-zinc-900 tracking-tight mb-4">
                {brand} Store
              </h1>
              <p className="text-sm text-zinc-500 font-light max-w-2xl mx-auto">
                Discover the latest premium original devices and accessories from {brand}, certified for the Kashmir valley.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-b border-blue-100 pb-4 mb-8">
            <h2 className="text-sm font-bold text-zinc-800 uppercase tracking-wider">
              Available Products <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-sm ml-2">{filteredProducts.length}</span>
            </h2>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-lg border border-blue-100">
              <p className="text-sm text-zinc-500 font-light mb-4">No {brand} products found matching your search.</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-widest rounded-sm transition-colors"
              >
                Clear Search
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
        </div>
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckoutOpen={() => setIsCheckoutOpen(true)}
      />

      <ProductModal
        product={activeProduct}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onAddToCart={handleAddToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
