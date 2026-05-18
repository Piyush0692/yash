"use client";

import { useState, use, useEffect } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '@/components/layout/Footer';

// 1. Updated Data Structure: Every product now manages its own independent 5-image gallery array
const products = [
  { 
    id: 1, 
    name: "Classic Shoulder Brown Bag", 
    price: "₹1,999.00", 
    tagline: "Refined elegance with artisan embroidery.",
    // The individual 5-image array for Product 1
    images: [
      "/brownPurse/brown-purse01.png", 
      "/brownPurse/brown-purse02.png",
      "/brownPurse/brown-purse03.png",
      "/brownPurse/brown-purse04.png",
      "/brownPurse/brown-purse05.png"
    ],
    details: "Refined structure meets timeless artisan craftsmanship. This medium-sized shoulder bag is meticulously crafted from premium vegan leather in a deep chestnut brown. The front panel features intricate hand-embroidered wildflower motifs, including delicate white daisies and green foliage, offering a subtle touch of natural beauty to sophisticated design.",
    material: "Premium Vegan Leather, Reinforced stitching, Organic cotton lining.", 
    size: "Medium" 
  },
  { 
    id: 2, 
    name: "Classic Shoulder Blue Bag", 
    price: "₹2,499.00", 
    tagline: "Bold statement meets everyday utility.",
    // The individual 5-image array for Product 2
    images: [
      "/bluePurse/blue-purse01.png", 
      "/bluePurse/blue-purse001.png",
      "/bluePurse/blue-purse002.png",
      "/bluePurse/blue-purse003.png",
      "/bluePurse/blue-purse05.png"
    ],
    details: "A vibrant statement piece featuring custom silver hardware finishes and dual-stitched protective contours. Perfectly spatialized interior pockets optimize daily item management seamlessly.", 
    material: "Premium Vegan Leather, Custom Stainless Hardware, Organic cotton lining.", 
    size: "Medium" 
  },
  { 
    id: 3, 
    name: "Classic Shoulder Black Bag", 
    price: "₹1,999.00", 
    tagline: "Sleek, minimalist, and commanding.",
    images: [
      "/blackPurse/black-purse01.png",
      "/blackPurse/black-purse02.png",
      "/blackPurse/black-purse03.png",
    ],
    details: "The quintessential deep black companion designed to coordinate flawlessly across modern professional and leisure wardrobes alike.",
    material: "Premium Grained Vegan Leather, Water-resistant inner nylon lining.",
    size: "Medium"
  },
  { 
    id: 4, 
    name: "Classic Shoulder Red Bag", 
    price: "₹1,999.00", 
    tagline: "Soft, charming, and playfully elegant.",
    images: [
      "/redPurse/red-purse01.png",
      "/redPurse/red-purse02.png",
      "/redPurse/red-purse03.png",
      "/redPurse/red-purse04.png",
      "/redPurse/red-purse05.png"
    ],
    details: "A beautiful blush pink statement piece crafted for those who adore a touch of romantic elegance. Perfect for bright brunch outings, weddings, or adding a soft pop of pastel color to a neutral ensemble.",
    material: "Premium Smooth Vegan Leather, Blush satin interior lining.",
    size: "Medium"
  },
  { 
    id: 5, 
    name: "Classic Shoulder Pink Bag", 
    price: "₹1,999.00", 
    tagline: "Regal, mysterious, and distinctively bold.",
    images: [
      "/pinkPurse/pink-purse01.png",
      "/pinkPurse/pink-purse02.png",
      "/pinkPurse/pink-purse03.png",
      "/pinkPurse/pink-purse04.png",
      "/pinkPurse/pink-purse05.png"
    ],
    details: "Drenched in a deep royal violet hue, this purple companion offers an artistic and luxurious edge. It brings a sophisticated depth to dark attire and stands out gracefully as a unique accessory.",
    material: "Premium Pebbled Vegan Leather, Reinforced stitching, Organic cotton lining.",
    size: "Medium"
  },
  { 
    id: 6, 
    name: "Classic Shoulder Purple Bag", 
    price: "₹1,999.00", 
    tagline: "Vibrant, confident, and timelessly passionate.",
    images: [
      "/purplePurse/purple-purse01.png",
      "/purplePurse/purple-purse02.png",
      "/purplePurse/purple-purse03.png",
      "/purplePurse/purple-purse04.png",
      "/purplePurse/purple-purse05.png"
    ],
    details: "The ultimate power accessory. This striking scarlet red bag commands attention and infuses any outfit with instant confidence. Features gorgeous contrast polished brass accents for that classic luxury aesthetic.",
    material: "Premium Grained Vegan Leather, Water-resistant inner scarlet lining.",
    size: "Medium"
  }
];

export default function ProductDetailPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { id } = params;
  
  const currentProduct = products.find((p) => p.id === parseInt(id));

  if (!currentProduct) {
    notFound();
  }

  // 2. State Hooks linked directly to the selected product's dynamic data properties
  const [activeImage, setActiveImage] = useState(currentProduct.images[0]);
  const [isFading, setIsFading] = useState(false);

  // Sync state if the ID route changes directly without a full page reload
  useEffect(() => {
    if (currentProduct) {
      setActiveImage(currentProduct.images[0]);
    }
  }, [id]);

  const handleImageChange = (newImg) => {
    if (newImg === activeImage) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveImage(newImg);
      setIsFading(false);
    }, 180); // Quick elegant crossfade transition speed
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#D1E2F1] via-[#E2EDF7] to-[#EDF4FA] flex flex-col justify-between font-sans antialiased text-slate-800">
      
      <main className="flex-grow max-w-[1400px] w-full mx-auto px-4 sm:px-6 py-8 md:py-16 flex flex-col items-center justify-center">
        
        {/* Breadcrumb Navigation */}
        <div className="w-full mb-6 flex justify-start">
          <Link 
            href="/collection" 
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-all duration-300"
          >
            <span className="transform group-hover:-translate-x-1 transition-transform duration-300">&larr;</span> 
            Back to Collection
          </Link>
        </div>

        {/* Studio Presentation Card Box Layout */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white/30 backdrop-blur-xl rounded-3xl p-6 md:p-10 lg:p-12 border border-white/40 shadow-[0_24px_70px_rgba(112,153,194,0.18)]">
          
          {/* COLUMN 1: DYNAMIC TRACK THUMBNAILS (Pulls currentProduct.images) */}
          <div className="md:col-span-2 order-2 md:order-1 flex md:flex-col justify-center">
            <div className="flex md:flex-col gap-3 max-h-[400px] overflow-y-auto p-1 pr-2 md:scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent">
              {currentProduct.images.map((imgUrl, index) => (
                <button
                  key={index}
                  onClick={() => handleImageChange(imgUrl)}
                  className={`aspect-square w-14 sm:w-16 md:w-full rounded-2xl overflow-hidden bg-white/80 border transition-all duration-300 transform active:scale-95 shadow-sm flex-shrink-0 ${
                    activeImage === imgUrl 
                      ? 'border-slate-800 ring-4 ring-slate-800/10 scale-95 shadow-md' 
                      : 'border-slate-200/60 hover:border-slate-400 hover:scale-[1.02]'
                  }`}
                >
                  <img 
                    src={imgUrl} 
                    alt={`${currentProduct.name} view ${index + 1}`} 
                    className="w-full h-full object-cover object-center"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* COLUMN 2: CENTER ACTIVE DISPLAY & SHADOW BASE */}
          <div className="md:col-span-5 flex flex-col items-center justify-center order-1 md:order-2 relative min-h-[350px] md:min-h-[450px]">
            <div className={`w-full aspect-square max-w-[360px] flex items-center justify-center transition-all duration-300 ease-in-out ${
              isFading ? 'opacity-30 scale-95 blur-sm' : 'opacity-100 scale-100 blur-none'
            }`}>
              <img 
                src={activeImage} 
                alt={currentProduct.name} 
                className="w-full h-full object-contain drop-shadow-[0_20px_40px_rgba(15,23,42,0.08)] transform hover:scale-105 hover:-translate-y-3 transition-all duration-500 ease-out select-none"
              />
            </div>
            
            {/* Ambient Shadow Blur Ring Layer */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[70%] h-4 bg-slate-900/10 rounded-[100%] blur-md mix-blend-multiply pointer-events-none transform scale-y-[0.3]"></div>
            <div className="absolute bottom-7 left-1/2 -translate-x-1/2 w-[45%] h-2 bg-slate-900/15 rounded-[100%] blur-sm mix-blend-multiply pointer-events-none transform scale-y-[0.3]"></div>
          </div>

          {/* COLUMN 3: TYPOGRAPHY CONTENT INFO */}
          <div className="md:col-span-5 order-3 flex flex-col justify-center lg:pl-4">
            <div>
              <span className="text-[10px] font-bold tracking-[0.3em] text-slate-400 uppercase mb-1.5 block">
                RYASH Boutique
              </span>
              <h1 className="text-2xl lg:text-3xl font-serif font-bold text-slate-900 leading-tight tracking-tight mb-2">
                {currentProduct.name}
              </h1>
              
              {currentProduct.tagline && (
                <p className="text-xs md:text-sm text-slate-500 font-medium italic mb-5 tracking-wide">
                  "{currentProduct.tagline}"
                </p>
              )}

              <div className="text-xl md:text-2xl font-black text-slate-900 tracking-tight mb-6">
                {currentProduct.price}
              </div>
            </div>

            <div className="space-y-5 text-slate-600 text-xs md:text-sm leading-relaxed border-t border-slate-200/80 pt-6">
              <p className="text-justify font-light text-slate-700 leading-relaxed">
                {currentProduct.details}
              </p>

              {/* Specification Meta Box */}
              <div className="grid grid-cols-1 gap-3 bg-white/50 border border-white/60 rounded-2xl p-4 shadow-inner">
                <div className="flex justify-between items-start gap-4">
                  <span className="font-bold text-slate-800 text-[11px] uppercase tracking-wider mt-0.5">Materials</span>
                  <span className="font-light text-slate-600 text-right text-xs md:text-sm">{currentProduct.material}</span>
                </div>
                <div className="flex justify-between items-center border-t border-slate-200/50 pt-2.5">
                  <span className="font-bold text-slate-800 text-[11px] uppercase tracking-wider">Size</span>
                  <span className="font-light text-slate-600 text-xs md:text-sm">{currentProduct.size}</span>
                </div>
              </div>

              {/* Status Stamp Badge */}
              <div className="pt-2">
                <div className="inline-flex items-center gap-2 bg-white/80 border border-slate-200/60 px-3 py-2 rounded-xl shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-[11px] font-medium text-slate-600 tracking-wide">
                    Exclusive Edition • Available for immediate presentation
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}