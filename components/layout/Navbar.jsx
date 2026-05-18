"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="w-full border-b border-[#e8eef5] bg-white relative z-50">
      <div className="w-full bg-[#7099C2] text-white text-center py-2 text-xs font-medium tracking-widest uppercase">
        ↗ FREE SHIPPING ON ORDERS ABOVE ₹1999
      </div>
      {/* FIX: Changed h-22 to h-[88px] so the navbar is fully visible on mobile */}
      <nav className="max-w-full mx-auto px-6 lg:px-12 h-[88px] flex items-center justify-between w-full relative">
        
        {/* 1. LOGO CONTAINER */}
        <div className="shrink-0 flex items-center justify-start">
          <Link href="/" className="block">
            <Image
              src="/logo-remove.png"
              alt="Ryash Enterprises"
              width={160}
              height={55}
              priority
              className="object-contain object-left" 
            />
          </Link>
        </div>

        {/* 2. DESKTOP NAV LINKS CONTAINER (Updated with your custom CSS properties) */}
        <div className="hidden md:flex items-center justify-end flex-grow ">
          {/* Injected gap-8 text-sm font-medium text-slate-600 here */}
          <ul className="flex items-center gap-8 text-sm font-medium text-slate-600 text-xl">
            <li>
              <Link
                href="/"
                className="relative hover:text-[#7099C2] border-b-2 border-transparent hover:border-[#7099C2] pb-1 transition-all duration-200"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/collection"
                className="relative hover:text-[#7099C2] border-b-2 border-transparent hover:border-[#7099C2] pb-1 transition-all duration-200"
              >
                Collection
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="relative hover:text-[#7099C2] border-b-2 border-transparent hover:border-[#7099C2] pb-1 transition-all duration-200"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* 3. MOBILE HAMBURGER BUTTON */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 text-[#1b2a4e] hover:text-[#7db8ec] focus:outline-none z-50 flex flex-col items-center justify-center w-10 h-10 gap-1.5 cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {/* Animated Hamburger Lines */}
          <span
            className={`block w-6 h-0.5 bg-current transition-all duration-300 ease-in-out ${
              isOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-current transition-all duration-300 ease-in-out ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-current transition-all duration-300 ease-in-out ${
              isOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>

        {/* 4. MOBILE DROPDOWN DRAWER */}
        <div
          className={`absolute top-[88px] left-0 w-full bg-white border-b border-[#e8eef5] shadow-lg transition-all duration-300 ease-in-out md:hidden overflow-hidden ${
            isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <ul className="flex flex-col px-6 py-4 space-y-4">
            <li>
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="block text-[15px] font-bold text-[#1b2a4e] hover:text-[#7db8ec] py-1 transition-colors"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/collection"
                onClick={() => setIsOpen(false)}
                className="block text-[15px] font-bold text-[#1b2a4e] hover:text-[#7db8ec] py-1 transition-colors"
              >
                Collection
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                onClick={() => setIsOpen(false)}
                className="block text-[15px] font-bold text-[#1b2a4e] hover:text-[#7db8ec] py-1 transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block text-[15px] font-bold text-[#1b2a4e] hover:text-[#7db8ec] py-1 transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

      </nav>
    </header>
  );
}