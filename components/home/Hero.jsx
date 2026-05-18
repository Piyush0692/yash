"use client";

export default function Hero() {
  return (
    <section
      className="
        w-full
        min-h-screen
        bg-no-repeat
        bg-cover
        bg-center
        flex items-center
        relative
        overflow-hidden
      "
      style={{
        backgroundImage: "url('/hero.png')",
      }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-white/20 md:bg-white/10" />

      {/* FIXED CONTAINER WIDTH FOR FLUID LAYOUT */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 md:py-32 relative z-10 w-full">
        
        <div className="grid lg:grid-cols-2 items-center w-full">
          
          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
            <p className="text-[#1b2a4e] uppercase tracking-[3px] text-xs md:text-sm font-bold mb-4">
              New Luxury Collection
            </p>

            {/* FLUID RESPONSIVE TYPOGRAPHY */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[6rem] leading-[1.15] lg:leading-[1.1] font-semibold text-[#1b2a4e] font-['Playfair_Display']">
              Elegance That
              <br />
              Completes{" "}
              <span className="text-[#7db8ec] italic block sm:inline">
                Your Style
              </span>
            </h1>

            <p className="text-[#5f6b7a] text-base md:text-lg leading-relaxed md:leading-8 mt-6 max-w-xl">
              Premium handbags & purses crafted for modern women
              who love timeless fashion and luxury aesthetics.
            </p>

            {/* RESPONSIVE FEATURES LAYOUT */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8 md:gap-10 mt-10 md:mt-14 w-full">
              
              {/* PREMIUM QUALITY */}
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7db8ec"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                >
                  <path d="M12 2l2.4 2.4 3.4-.5.5 3.4L21 10l-2.7 2.7.5 3.4-3.4.5L12 19l-3.4-2.4-3.4.5.5-3.4L3 10l2.7-2.7-.5-3.4 3.4.5L12 2z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
                <p className="text-xs md:text-sm text-[#4f5d70] font-bold tracking-wide">
                  Premium Quality
                </p>
              </div>

              {/* TIMELESS DESIGN */}
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7db8ec"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                >
                  <path d="M6 3h12l4 5-10 13L2 8l4-5z" />
                  <path d="M6 3l6 18" />
                  <path d="M18 3l-6 18" />
                  <path d="M2 8h20" />
                </svg>
                <p className="text-xs md:text-sm text-[#4f5d70] font-bold tracking-wide">
                  Timeless Design
                </p>
              </div>

              {/* EASY RETURNS */}
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7db8ec"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                >
                  <path d="M3 12a9 9 0 1 0 3-6.7" />
                  <path d="M3 4v5h5" />
                </svg>
                <p className="text-xs md:text-sm text-[#4f5d70] font-bold tracking-wide">
                  Easy Returns
                </p>
              </div>

            </div>
          </div>

          {/* EMPTY RIGHT SIDE FOR BACKGROUND IMAGE VIEWPORT VISIBILITY */}
          <div className="hidden lg:block" />

        </div>
      </div>
    </section>
  );
}