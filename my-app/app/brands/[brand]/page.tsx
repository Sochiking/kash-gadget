import React from 'react';
import { PRODUCTS } from '../../src/data';
import BrandContent from './BrandContent';

export default async function BrandPage({ params }: { params: Promise<{ brand: string }> }) {
  const { brand } = await params;
  
  // Normalize brand name for comparison
  const brandName = decodeURIComponent(brand).toLowerCase();
  
  // Capitalize for display
  const displayBrand = brandName.charAt(0).toUpperCase() + brandName.slice(1);
  
  // Filter products by brand field (or fallback to checking if name includes brand if no brand field is set)
  const brandProducts = PRODUCTS.filter(p => {
    if (p.brand) {
      return p.brand.toLowerCase() === brandName;
    }
    return p.name.toLowerCase().includes(brandName);
  });

  return (
    <BrandContent brand={displayBrand} products={brandProducts} />
  );
}
