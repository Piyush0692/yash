"use client";

import Image from "next/image";

const bags = [
  {
    id: 1,
    name: "Classic Shoulder Brown Bag",
    image: "/brownPurse/brown-purse01.png",
  }, 
  {
    id: 2,
    name: "Classic Shoulder Black Bag",
    image: "/blackPurse/black-purse02.png",
  },
  {
    id: 3,
    name: "Classic Shoulder Blue Bag",
    image: "/bluePurse/blue-purse05.png",
  },
  {
    id: 4,
    name: "Classic Shoulder Purple Bag",
    image: "/purplePurse/purple-purse01.png",
  },
];

export default function FeaturedCollection() {
  return (
    <section className="w-full bg-white py-24">
      <div className="max-w-350 mx-auto px-6 lg:px-10">
        
        {/* SECTION TITLE */}
        <div className="text-center mb-16">
          
          <h2 className="text-[3.8rem] font-['Playfair_Display'] text-[#1b2a4e]">
            Featured Collection
          </h2>

          {/* DECORATION */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-16 h-px bg-[#b9d8f7]" />

            <div className="w-3 h-3 rounded-full bg-[#7db8ec]" />

            <div className="w-16 h-px bg-[#b9d8f7]" />
          </div>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {bags.map((bag) => (
            <div
              key={bag.id}
              className="
                group
                bg-white
                border border-[#edf3fa]
                rounded-4xl
                p-5
                transition-all
                duration-500
                hover:-translate-y-3
                hover:shadow-[0_20px_60px_rgba(125,184,236,0.18)]
                overflow-hidden
                relative
              "
            >
              
              {/* TOP GLOW */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-35 h-35 bg-[#d9ecff] blur-[80px] opacity-0 group-hover:opacity-100 transition-all duration-500" />

              {/* IMAGE BOX */}
              <div
                className="
                  bg-[#f7fbff]
                  rounded-[26px]
                  overflow-hidden
                  relative
                  h-85
                  flex
                  items-center
                  justify-center
                "
              >
                <Image
                  src={bag.image}
                  alt={bag.name}
                  width={300}
                  height={350}
                  className="
                    object-contain
                    transition-all
                    duration-700
                    group-hover:scale-110
                  "
                />
              </div>

              {/* CONTENT */}
              <div className="pt-7 text-center">
                
                <h3 className="text-[2rem] font-['Playfair_Display'] text-[#1b2a4e]">
                  {bag.name}
                </h3>

                {/* SMALL LINE */}
                <div className="w-10 h-0.5 bg-[#9dc9f2] mx-auto mt-5 rounded-full" />
              </div>
            </div>
          ))}

        </div>

        {/* FEATURES */}
        <div
          className="
            mt-20
            bg-[#f5faff]
            border border-[#e6f0fb]
            rounded-[34px]
            p-8 lg:p-10
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-4
            gap-10
          "
        >
          
          {/* FEATURE 1 */}
          <div className="flex flex-col items-center text-center relative">
            
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#7db8ec"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="1" y="3" width="15" height="13" rx="2" />
              <path d="M16 8h4l3 3v5h-7z" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>

            <h4 className="mt-5 text-[1.8rem] font-semibold text-[#1b2a4e]">
              Free Shipping
            </h4>

            <p className="text-[#6b7280] text-sm mt-2">
              On all orders above ₹1999
            </p>
          </div>

          {/* FEATURE 2 */}
          <div className="flex flex-col items-center text-center relative">
            
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#7db8ec"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2l2.4 2.4 3.4-.5.5 3.4L21 10l-2.7 2.7.5 3.4-3.4.5L12 19l-3.4-2.4-3.4.5.5-3.4L3 10l2.7-2.7-.5-3.4 3.4.5L12 2z" />
              <path d="M9 12l2 2 4-4" />
            </svg>

            <h4 className="mt-5 text-[1.8rem] font-semibold text-[#1b2a4e]">
              Premium Quality
            </h4>

            <p className="text-[#6b7280] text-sm mt-2">
              Finest materials & craftsmanship
            </p>
          </div>

          {/* FEATURE 3 */}
          <div className="flex flex-col items-center text-center relative">
            
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#7db8ec"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="M9 12l2 2 4-4" />
            </svg>

            <h4 className="mt-5 text-[1.8rem] font-semibold text-[#1b2a4e]">
              Secure Payment
            </h4>

            <p className="text-[#6b7280] text-sm mt-2">
              100% secure & safe checkout
            </p>
          </div>

          {/* FEATURE 4 */}
          <div className="flex flex-col items-center text-center relative">
            
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#7db8ec"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12a9 9 0 1 0 3-6.7" />
              <path d="M3 4v5h5" />
            </svg>

            <h4 className="mt-5 text-[1.8rem] font-semibold text-[#1b2a4e]">
              Easy Returns
            </h4>

            <p className="text-[#6b7280] text-sm mt-2">
              Hassle free returns
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}