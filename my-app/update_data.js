import * as fs from 'fs';

let dataTs = fs.readFileSync('./app/src/data.ts', 'utf-8');

// Update prices to Naira
const priceMap = {
  1399: 1850000,
  1299: 1650000,
  89: 45000,
  119: 60000,
  45: 22000,
  189: 95000,
  299: 180000,
  29: 12000,
  49: 25000,
  349: 200000,
  249: 120000,
  129: 75000,
  59: 28000,
  79: 45000,
  279: 155000,
  199: 85000,
  99: 55000
};

for (const [oldPrice, newPrice] of Object.entries(priceMap)) {
  const regex = new RegExp(`price: ${oldPrice},`, 'g');
  dataTs = dataTs.replace(regex, `price: ${newPrice},`);
}

// Add brand tags to existing products
dataTs = dataTs.replace(/name: 'iPhone 15 Pro Max',/g, "name: 'iPhone 15 Pro Max',\n    brand: 'Apple',");
dataTs = dataTs.replace(/name: 'Samsung Galaxy S24 Ultra',/g, "name: 'Samsung Galaxy S24 Ultra',\n    brand: 'Samsung',");
dataTs = dataTs.replace(/name: 'Apple AirTag Pro \\(4-Pack Bundle\\)',/g, "name: 'Apple AirTag Pro (4-Pack Bundle)',\n    brand: 'Apple',");
dataTs = dataTs.replace(/name: 'AeroPods Pro True Wireless Earbuds',/g, "name: 'AeroPods Pro True Wireless Earbuds',\n    brand: 'Apple',");
dataTs = dataTs.replace(/name: 'Horizon Active Smartwatch Ultra',/g, "name: 'Horizon Active Smartwatch Ultra',\n    brand: 'Apple',"); // Assuming Apple-like
dataTs = dataTs.replace(/name: 'VoltMax 140W Multi-Port GaN Charger',/g, "name: 'VoltMax 140W Multi-Port GaN Charger',\n    brand: 'Apple',");
dataTs = dataTs.replace(/name: 'OmniCharge 3-in-1 Magnetic Dock',/g, "name: 'OmniCharge 3-in-1 Magnetic Dock',\n    brand: 'Apple',");
dataTs = dataTs.replace(/name: 'ChronoClassic Luxury Smartwatch',/g, "name: 'ChronoClassic Luxury Smartwatch',\n    brand: 'Samsung',");


// Prepare new products
const newProducts = `
  // NEW BRANDS
  {
    id: 'phone-tecno-1',
    name: 'Tecno Phantom V Fold',
    category: 'Phones',
    brand: 'Tecno',
    price: 950000,
    rating: 4.6,
    reviewsCount: 45,
    image: 'https://images.unsplash.com/photo-1662947154546-24e5ef9e5f48?auto=format&fit=crop&q=80&w=600',
    description: 'An expansive foldable experience with a 7.85-inch main display and a MediaTek Dimensity 9000+ processor.',
    features: ['7.85" LTPO AMOLED Foldable Screen', 'Dimensity 9000+ Chipset', '50MP Triple Camera System'],
    specs: { 'Processor': 'Dimensity 9000+', 'Battery': '5000mAh', 'Storage': '512GB' },
    stock: 10,
  },
  {
    id: 'phone-infinix-1',
    name: 'Infinix Zero 30 5G',
    category: 'Phones',
    brand: 'Infinix',
    price: 320000,
    rating: 4.5,
    reviewsCount: 60,
    image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&q=80&w=600',
    description: 'A vlogging master with a 50MP front camera capable of 4K video recording, paired with a stunning curved AMOLED display.',
    features: ['50MP 4K Front Camera', '144Hz 3D Curved AMOLED', 'Dimensity 8020'],
    specs: { 'Camera': '108MP Main + 50MP Front', 'Battery': '5000mAh 68W', 'Storage': '256GB' },
    stock: 20,
  },
  {
    id: 'phone-oppo-1',
    name: 'Oppo Reno 10 Pro+',
    category: 'Phones',
    brand: 'Oppo',
    price: 650000,
    rating: 4.7,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1632626782200-a68fb2a4c173?auto=format&fit=crop&q=80&w=600',
    description: 'Pro-level portrait photography with a dedicated 64MP telephoto portrait camera and 100W SuperVOOC charging.',
    features: ['64MP Telephoto Portrait', '100W SUPERVOOC Flash Charge', 'Snapdragon 8+ Gen 1'],
    specs: { 'Camera': '50MP + 64MP + 8MP', 'Battery': '4700mAh', 'Charging': '100W' },
    stock: 15,
  },
  {
    id: 'phone-redmi-1',
    name: 'Redmi Note 13 Pro+ 5G',
    category: 'Phones',
    brand: 'Redmi',
    price: 450000,
    rating: 4.8,
    reviewsCount: 120,
    image: 'https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&q=80&w=600',
    description: 'A mid-range king offering an ultra-clear 200MP camera, curved display, and IP68 water resistance.',
    features: ['200MP OIS Camera', '1.5K 120Hz Curved Display', 'IP68 Water Resistance'],
    specs: { 'Camera': '200MP Main', 'Battery': '5000mAh', 'Charging': '120W HyperCharge' },
    stock: 30,
  },
  {
    id: 'phone-itel-1',
    name: 'Itel S23+',
    category: 'Phones',
    brand: 'Itel',
    price: 145000,
    rating: 4.3,
    reviewsCount: 30,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    description: 'Premium curved display aesthetics on a budget, featuring an AMOLED screen and a capable 50MP camera.',
    features: ['3D Curved AMOLED Screen', '50MP Portrait Camera', 'Up to 16GB Extended RAM'],
    specs: { 'Display': '6.78" FHD+ AMOLED', 'Battery': '5000mAh', 'Storage': '256GB' },
    stock: 40,
  },
  {
    id: 'phone-huawei-1',
    name: 'Huawei P60 Pro',
    category: 'Phones',
    brand: 'Huawei',
    price: 1100000,
    rating: 4.9,
    reviewsCount: 95,
    image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&q=80&w=600',
    description: 'A masterpiece of photography. Exquisite pearl design with an Ultra Lighting Telephoto camera that redefines low-light shots.',
    features: ['Ultra Lighting Telephoto Camera', 'Kunlun Glass Protection', 'Rococo Pearl Design'],
    specs: { 'Camera': '48MP + 48MP + 13MP', 'Battery': '4815mAh', 'Charging': '88W' },
    stock: 5,
  },
  // MTN PRODUCTS
  {
    id: 'mtn-1',
    name: 'MTN 5G Broadband Router',
    category: 'MTN',
    brand: 'MTN',
    price: 75000,
    rating: 4.7,
    reviewsCount: 150,
    image: 'https://images.unsplash.com/photo-1615525547463-5477d9c66ff9?auto=format&fit=crop&q=80&w=600',
    description: 'Experience ultra-fast internet with the new MTN 5G broadband router. Connects up to 32 devices simultaneously.',
    features: ['5G High Speed Internet', 'Connects up to 32 Devices', 'Built-in battery for backup'],
    specs: { 'Network': '5G / 4G LTE', 'Battery': '4000mAh', 'Users': 'Up to 32' },
    stock: 50,
  },
  {
    id: 'mtn-2',
    name: 'MTN 4G MiFi',
    category: 'MTN',
    brand: 'MTN',
    price: 25000,
    rating: 4.5,
    reviewsCount: 300,
    image: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&q=80&w=600',
    description: 'Portable 4G LTE Wi-Fi router. Stay connected on the go with all-day battery life.',
    features: ['4G LTE Connectivity', 'Connects up to 10 Devices', 'Pocket-sized'],
    specs: { 'Network': '4G LTE', 'Battery': '3000mAh', 'Users': 'Up to 10' },
    stock: 100,
  },
  {
    id: 'mtn-3',
    name: 'MTN 100GB Data Bundle (Valid 30 Days)',
    category: 'MTN',
    brand: 'MTN',
    price: 20000,
    rating: 4.8,
    reviewsCount: 500,
    image: 'https://images.unsplash.com/photo-1620023419972-747c35fa9d1d?auto=format&fit=crop&q=80&w=600',
    description: 'Heavy data bundle for streaming, gaming, and remote work. Valid for 30 days.',
    features: ['100GB High-Speed Data', '30 Days Validity', 'Works on 3G/4G/5G'],
    specs: { 'Data': '100GB', 'Validity': '30 Days', 'Type': 'Virtual Recharge' },
    stock: 9999,
  }
];
`;

dataTs = dataTs.replace('];\n', newProducts + '];\n');

fs.writeFileSync('./app/src/data.ts', dataTs);
console.log('Successfully updated data.ts');
