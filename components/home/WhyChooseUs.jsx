"use client";

import Image from "next/image";

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-white py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        
        {/* TOP SECTION */}
        <div
          className="
            grid 
            lg:grid-cols-2 
            rounded-[34px]
            overflow-hidden
            border border-[#edf3fa]
            bg-[#f8fbff]
            items-center
          "
        >
          
          {/* LEFT IMAGE */}
          <div className="relative group overflow-hidden h-full min-h-[400px]">
            <Image
              src="/showcase-bag.png"
              alt="Luxury Bag"
              width={900}
              height={700}
              className="
                w-full
                h-full
                object-cover
                transition-all
                duration-700
                group-hover:scale-105
              "
            />

            {/* PLAY BUTTON */}
            <div
              className="
                absolute
                inset-0
                flex
                items-center
                justify-center
              "
            >
              <button
                className="
                  w-24
                  h-24
                  rounded-full
                  bg-white/80
                  backdrop-blur-md
                  flex
                  items-center
                  justify-center
                  shadow-[0_10px_40px_rgba(0,0,0,0.12)]
                  hover:scale-110
                  transition-all
                  duration-300
                "
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="#1b2a4e"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex items-center">
            <div className="px-10 lg:px-16 py-14">
              <p className="uppercase tracking-[3px] text-sm text-[#7db8ec] font-medium mb-5">
                Best Seller
              </p>

              <h2
                className="
                  text-[3.5rem]
                  sm:text-[4rem]
                  lg:text-[5rem]
                  leading-[1.1]
                  text-[#1b2a4e]
                  font-['Playfair_Display']
                "
              >
                The Classic
                <br />
                Aura Bag
              </h2>

              <p className="text-[#5f6b7a] text-lg leading-8 mt-7 max-w-[450px]">
                Minimal design with luxury finish for everyday
                elegance and timeless sophistication.
              </p>

              <button
                className="
                  mt-10
                  bg-[#7db8ec]
                  hover:bg-[#5ca5e8]
                  transition-all
                  duration-300
                  text-white
                  px-8
                  py-4
                  rounded-full
                  text-sm
                  font-medium
                  shadow-lg
                  shadow-blue-100
                "
              >
                Discover Now
              </button>
            </div>
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <div className="mt-24">
          
          {/* TITLE */}
          <div className="text-center">
            <h2 className="text-[3.5rem] sm:text-[4rem] text-[#1b2a4e] font-['Playfair_Display']">
              Why Choose Us
            </h2>

            {/* DECORATION */}
            <div className="flex items-center justify-center gap-3 mt-4">
              <div className="w-16 h-[1px] bg-[#b9d8f7]" />
              <div className="w-3 h-3 rounded-full bg-[#7db8ec]" />
              <div className="w-16 h-[1px] bg-[#b9d8f7]" />
            </div>
          </div>

          {/* FEATURES GRID (Updated layout rules to center the 3 feature blocks) */}
          <div className="flex flex-wrap justify-center gap-10 mt-20 max-w-6xl mx-auto">
            
            {/* CARD 1 */}
            <div
              className="
                group
                text-center
                bg-white
                border
                border-[#edf3fa]
                rounded-[28px]
                p-10
                w-full
                sm:w-[calc(50%-20px)]
                lg:w-[calc(33.333%-27px)]
                hover:shadow-[0_20px_60px_rgba(125,184,236,0.15)]
                hover:-translate-y-3
                transition-all
                duration-500
              "
            >
              <div
                className="
                  w-24
                  h-24
                  rounded-full
                  bg-[#f3f9ff]
                  flex
                  items-center
                  justify-center
                  mx-auto
                  transition-all
                  duration-500
                  group-hover:bg-[#7db8ec]
                "
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="42"
                  height="42"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7db8ec"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:stroke-white transition-all duration-500"
                >
                  <path d="M6 3h12l4 5-10 13L2 8l4-5z" />
                  <path d="M6 3l6 18" />
                  <path d="M18 3l-6 18" />
                  <path d="M2 8h20" />
                </svg>
              </div>

              <h3 className="mt-8 text-[2rem] text-[#1b2a4e] font-['Playfair_Display']">
                Timeless Designs
              </h3>

              <p className="text-[#6b7280] text-sm leading-7 mt-4">
                Styles that never go out of fashion.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="group text-center bg-white border border-[#edf3fa] rounded-[28px] p-10 w-full sm:w-[calc(50%-20px)] lg:w-[calc(33.333%-27px)] hover:shadow-[0_20px_60px_rgba(125,184,236,0.15)] hover:-translate-y-3 transition-all duration-500">
              <div className="w-24 h-24 rounded-full bg-[#f3f9ff] flex items-center justify-center mx-auto group-hover:bg-[#7db8ec] transition-all duration-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="42"
                  height="42"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7db8ec"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:stroke-white transition-all duration-500"
                >
                  <path d="M12 21s-6-4.35-9-8.5C-1 7 2 2 7 2c2.54 0 4.05 1.5 5 3 0.95-1.5 2.46-3 5-3 5 0 8 5 4 10.5-3 4.15-9 8.5-9 8.5z" />
                </svg>
              </div>

              <h3 className="mt-8 text-[2rem] text-[#1b2a4e] font-['Playfair_Display']">
                Made With Love
              </h3>

              <p className="text-[#6b7280] text-sm leading-7 mt-4">
                Every piece crafted with perfection.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="group text-center bg-white border border-[#edf3fa] rounded-[28px] p-10 w-full sm:w-[calc(50%-20px)] lg:w-[calc(33.333%-27px)] hover:shadow-[0_20px_60px_rgba(125,184,236,0.15)] hover:-translate-y-3 transition-all duration-500">
              <div className="w-24 h-24 rounded-full bg-[#f3f9ff] flex items-center justify-center mx-auto group-hover:bg-[#7db8ec] transition-all duration-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="42"
                  height="42"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7db8ec"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:stroke-white transition-all duration-500"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>

              <h3 className="mt-8 text-[2rem] text-[#1b2a4e] font-['Playfair_Display']">
                Made For You
              </h3>

              <p className="text-[#6b7280] text-sm leading-7 mt-4">
                Designed for confident modern women.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}