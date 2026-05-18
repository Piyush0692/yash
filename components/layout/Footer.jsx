"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#f5faff] border-t border-[#e7f0fa]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
        
        {/* TOP */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">
          
          {/* LOGO & ABOUT */}
          <div>
            
            <Link href="/">
              <Image
                src="/logo-remove.png"
                alt="Ryash Enterprises"
                width={150}
                height={60}
                className="object-contain"
              />
            </Link>

            <p className="text-[#5f6b7a] text-sm leading-7 mt-6 max-w-[240px]">
              Premium handbags & purses crafted for the modern woman.
            </p>

            {/* SOCIALS */}
            <div className="flex items-center gap-4 mt-8">
              
              {/* INSTAGRAM */}
              <Link
                href="/"
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-white
                  border
                  border-[#dbe8f5]
                  flex
                  items-center
                  justify-center
                  hover:bg-[#7db8ec]
                  hover:border-[#7db8ec]
                  transition-all
                  duration-300
                  group
                "
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7db8ec"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:stroke-white transition-all"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37a4 4 0 1 1-4.63-4.63 4 4 0 0 1 4.63 4.63z" />
                  <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
                </svg>
              </Link>

              {/* FACEBOOK */}
              <Link
                href="/"
                className="w-10 h-10 rounded-full bg-white border border-[#dbe8f5] flex items-center justify-center hover:bg-[#7db8ec] hover:border-[#7db8ec] transition-all duration-300 group"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7db8ec"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:stroke-white transition-all"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </Link>

              {/* PINTEREST */}
              <Link
                href="/"
                className="w-10 h-10 rounded-full bg-white border border-[#dbe8f5] flex items-center justify-center hover:bg-[#7db8ec] hover:border-[#7db8ec] transition-all duration-300 group"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7db8ec"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:stroke-white transition-all"
                >
                  <path d="M8 12a4 4 0 1 1 8 0c0 3-2 5-4 5s-4-2-4-5z" />
                  <path d="M12 17v5" />
                </svg>
              </Link>

              {/* YOUTUBE */}
              <Link
                href="/"
                className="w-10 h-10 rounded-full bg-white border border-[#dbe8f5] flex items-center justify-center hover:bg-[#7db8ec] hover:border-[#7db8ec] transition-all duration-300 group"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7db8ec"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:stroke-white transition-all"
                >
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 1.96C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                  <polygon points="10 15 15 12 10 9 10 15" />
                </svg>
              </Link>

            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            
            <h3 className="text-[#1b2a4e] text-[1.8rem] font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">
              
              {[
                "Home",
                "Collection",
                "About Us",
                "Contact",
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    href="/"
                    className="
                      text-[#5f6b7a]
                      hover:text-[#7db8ec]
                      transition-all
                      duration-300
                      text-sm
                    "
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CUSTOMER CARE */}
          <div>
            
            <h3 className="text-[#1b2a4e] text-[1.8rem] font-semibold mb-6">
              Customer Care
            </h3>

            <ul className="space-y-4">
              
              {[
                "Privacy Policy",
                "Terms & Conditions",
                "FAQ’s",
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    href="/"
                    className="
                      text-[#5f6b7a]
                      hover:text-[#7db8ec]
                      transition-all
                      duration-300
                      text-sm
                    "
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            
            <h3 className="text-[#1b2a4e] text-[1.8rem] font-semibold mb-6">
              Contact Us
            </h3>

            <div className="space-y-5">
              
              {/* PHONE */}
              <div className="flex items-start gap-3">
                
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7db8ec"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-1"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.8 19.8 0 0 1 .08 2.09 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.9.32 1.78.59 2.63a2 2 0 0 1-.45 2.11L6.1 7.91a16 16 0 0 0 6 6l1.45-1.1a2 2 0 0 1 2.11-.45c.85.27 1.73.47 2.63.59A2 2 0 0 1 22 16.92z" />
                </svg>

                <p className="text-[#5f6b7a] text-sm">
                  +91 98765 43210
                </p>
              </div>

              {/* EMAIL */}
              <div className="flex items-start gap-3">
                
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7db8ec"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-1"
                >
                  <path d="M4 4h16v16H4z" />
                  <path d="m22 6-10 7L2 6" />
                </svg>

                <p className="text-[#5f6b7a] text-sm">
                  hello@ryashenterprises.com
                </p>
              </div>

              {/* LOCATION */}
              <div className="flex items-start gap-3">
                
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7db8ec"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-1"
                >
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>

                <p className="text-[#5f6b7a] text-sm">
                  Surat, Gujarat, India
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div
          className="
            mt-14
            pt-8
            border-t
            border-[#dfeaf5]
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-5
          "
        >
          
          <p className="text-[#7a8594] text-sm">
            © 2024 Ryash Enterprises. All Rights Reserved.
          </p>

        </div>
      </div>
    </footer>
  );
}