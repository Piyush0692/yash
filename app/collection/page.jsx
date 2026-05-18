"use client";

import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import React from 'react';

const products = [
  { 
    id: 1, 
    name: "Classic Shoulder Brown Bag", 
    price: "$199.00", 
    image: "/brownPurse/brown-purse01.png", 
    tag: "New",
    tagline: "Refined elegance with artisan embroidery.",
    details: "Refined structure meets timeless artisan craftsmanship. This shoulder bag is meticulously crafted from premium vegan leather featuring delicate wildflower embroidery."
  },
  { 
    id: 2, 
    name: "Classic Shoulder Blue Bag", 
    price: "$249.00", 
    image: "/bluePurse/blue-purse05.png", 
    tag: "Best Seller",
    tagline: "Bold statement meets everyday utility.",
    details: "A vibrant statement piece featuring custom hardware finishes and dual-stitched protective contours."
  },
  { 
    id: 3, 
    name: "Classic Shoulder Black Bag", 
    price: "$199.00", 
    image: "/blackPurse/black-purse02.png",
    tagline: "Sleek, minimalist, and commanding.",
    details: "The quintessential deep black companion designed to coordinate flawlessly across modern professional and leisure wardrobes alike."
  },
  { 
    id: 4, 
    name: "Classic Shoulder Red Bag", 
    price: "$179.00", 
    image: "/redPurse/red-purse01.png",
    tagline: "Vibrant, confident, and timelessly passionate.",
    details: "The ultimate power accessory. This striking scarlet red bag commands attention and infuses any outfit with instant confidence."
  },
  { 
    id: 5, 
    name: "Classic Shoulder Pink Bag", 
    price: "$179.00", 
    image: "/pinkPurse/pink-purse01.png",
    tagline: "Soft, charming, and playfully elegant.",
    details: "A beautiful blush pink statement piece crafted for those who adore a touch of romantic elegance."
  },
  { 
    id: 6, 
    name: "Classic Shoulder Purple Bag", 
    price: "$179.00", 
    image: "/purplePurse/purple-purse01.png",
    tagline: "Regal, mysterious, and distinctively bold.",
    details: "Drenched in a deep royal violet hue, this purple companion offers an artistic and luxurious edge."
  }
];

export default function CollectionPage() {
  // Hook state to store the active product data when Quick View is opened
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <>
    <Navbar />
    <div className="min-h-screen bg-[#F4F8FC] text-slate-800 font-sans antialiased relative">
      
     

      {/* 3. Hero Banner */}
      <section 
        className="w-full relative overflow-hidden py-16 px-6 lg:px-16 flex flex-col items-center justify-center text-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/bg.png')` }}
      >
        <div className="absolute inset-0 bg-white/25 backdrop-blur-[1px] pointer-events-none"></div>
        <div className="relative z-10">
          <h1 className="text-3xl lg:text-5xl font-serif font-normal tracking-wide text-slate-900 mb-2 uppercase">The Blossom Collection</h1>
          <p className="text-sm lg:text-base text-slate-600 font-light max-w-xl">Premium handbags & purses collection for modern women.</p>
        </div>
      </section>

      {/* 4. Main Product Container */}
      <main className="max-w-[1100px] mx-auto px-6 py-8 overflow-hidden">
        <div className="flex items-center justify-between mb-6 text-xs text-slate-500 font-medium tracking-wide uppercase border-b border-slate-200/60 pb-3">
          <div>Showing 1-{products.length} of 36 items</div>
        </div>

        {/* Horizontal Slider Track Box */}
        <div className="w-full overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
          <div className="grid grid-cols-3 gap-6 min-w-[800px] md:min-w-0">
            {products.map((product) => (
              <Link 
                key={product.id} 
                href={`/collection/${product.id}`}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col border border-slate-100 cursor-pointer"
              >
                {/* Image Stage Container Frame */}
                <div className="relative aspect-square w-full bg-[#F8FAFC] overflow-hidden p-6 flex items-center justify-center">
                  {product.tag && (
                    <span className="absolute top-3 left-3 bg-[#7099C2] text-white text-[9px] font-semibold px-2 py-0.5 rounded-full z-10 uppercase tracking-wider scale-90">
                      {product.tag}
                    </span>
                  )}
                  
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />

                  {/* Cleaned Hover Action: Wishlist Removed, Quick view centers nicely */}
                  <div className="absolute bottom-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <button 
                      onClick={(e) => {
                        e.preventDefault(); // Lock link navigation out
                        setQuickViewProduct(product); // Fire open our dynamic data modal
                      }}
                      className="bg-white/90 backdrop-blur-sm p-2.5 rounded-full text-slate-700 hover:bg-[#7099C2] hover:text-white transition-all duration-200 shadow-md transform hover:scale-105" 
                      title="Quick View"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                    </button>
                  </div>
                </div>

                {/* Text Typography Label Details */}
                <div className="p-3.5 flex flex-col flex-grow bg-white border-t border-slate-50/60">
                  <h3 className="font-medium text-xs md:text-sm text-slate-800 line-clamp-1 mb-1 group-hover:text-[#7099C2] transition-colors">
                    {product.name}
                  </h3>
                  <div className="mt-auto flex items-center justify-between pt-1">
                    <span className="font-semibold text-sm md:text-base text-slate-900">{product.price}</span>
                    <button 
                      onClick={(e) => e.preventDefault()}
                      className="text-[11px] font-bold text-[#7099C2] tracking-wider uppercase hover:text-slate-900 transition-colors"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </main>

      {/* 5. DYNAMIC INTERACTIVE QUICK VIEW OVERLAY MODAL */}
      {quickViewProduct && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 transition-all duration-300 animate-fade-in">
          
          {/* Main Backdrop Click Close Trigger Boundary */}
          <div className="absolute inset-0" onClick={() => setQuickViewProduct(null)}></div>
          
          {/* Modal Container Content Interface */}
          <div className="bg-white w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl relative z-10 grid grid-cols-1 md:grid-cols-2 animate-scale-up border border-slate-100">
            
            {/* Close Circle Anchor Button Top Corner */}
            <button 
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 p-1.5 rounded-full transition-all z-20"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
            </button>

            {/* Left Box Image Preview Display */}
            <div className="bg-slate-50 p-8 flex items-center justify-center relative min-h-[250px] md:min-h-none">
              <img 
                src={quickViewProduct.image} 
                alt={quickViewProduct.name} 
                className="max-h-[220px] object-contain drop-shadow-xl"
              />
            </div>

            {/* Right Side Detail Context Column Copy */}
            <div className="p-6 md:p-8 flex flex-col justify-center">
              <span className="text-[10px] font-bold tracking-[0.25em] text-[#7099C2] uppercase mb-1 block">
                RYASH Studio Selection
              </span>
              <h2 className="text-xl font-serif font-bold text-slate-900 leading-tight mb-1">
                {quickViewProduct.name}
              </h2>
              <p className="text-xs text-[#7099C2] italic mb-3 font-medium">
                {quickViewProduct.tagline || "Premium limited edition handbag design."}
              </p>
              <div className="text-lg font-black text-slate-900 mb-4">
                {quickViewProduct.price}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-light mb-6 text-justify">
                {quickViewProduct.details || "Carefully structured with refined hardware, this selection adds a perfect layer of sophisticated class to everyday routines."}
              </p>

              {/* Functional Interactive Button Links inside Modal */}
              <div className="flex gap-3">
                <Link 
                  href={`/collection/${quickViewProduct.id}`}
                  className="flex-1 bg-[#7099C2] text-white font-medium text-center py-2.5 rounded-xl text-xs uppercase tracking-wider hover:bg-[#5279a1] transition-colors"
                >
                  View Full Details
                </Link>
                <button 
                  onClick={() => setQuickViewProduct(null)}
                  className="px-4 border border-slate-200 text-slate-600 font-medium py-2.5 rounded-xl text-xs uppercase tracking-wider hover:bg-slate-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
    <WhyChooseUs /> 
    <Footer />
    </>
  );
}