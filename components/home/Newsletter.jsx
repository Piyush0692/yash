"use client";

import Image from "next/image";
import { useState } from "react";

const galleryImages = [
  "/insta1.png",
  "/insta2.png",
  "/insta3.png",
  "/insta4.png",
];

export default function NewsletterSection() {

  const [email, setEmail] = useState("");

  const handleSubmit = async () => {
    if (!email) return;

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Subscribed Successfully!");
        setEmail("");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="w-full bg-white py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        
        {/* TOP BOX */}
        <div
          className="
            grid
            lg:grid-cols-2
            overflow-hidden
            rounded-[32px]
            border
            border-[#e7f0fa]
            bg-[#f5faff]
          "
        >
          
          {/* INSTAGRAM */}
          <div className="p-10 border-b lg:border-b-0 lg:border-r border-[#e7f0fa]">
            
            <h3 className="text-center text-[#1b2a4e] text-[2rem] font-['Playfair_Display']">
              @ryash_enterprises
            </h3>

            {/* IMAGES */}
            <div className="grid grid-cols-4 gap-4 mt-8">
              
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="
                    overflow-hidden
                    rounded-[18px]
                    group
                    cursor-pointer
                  "
                >
                  <Image
                    src={image}
                    alt="Instagram"
                    width={300}
                    height={300}
                    className="
                      w-full
                      h-full
                      object-cover
                      transition-all
                      duration-500
                      group-hover:scale-110
                    "
                  />
                </div>
              ))}

            </div>

            {/* BUTTON */}
            <div className="flex justify-center mt-8">
              
              <button
                className="
                  border
                  border-[#7db8ec]
                  text-[#1b2a4e]
                  hover:bg-[#7db8ec]
                  hover:text-white
                  transition-all
                  duration-300
                  px-8
                  py-3
                  rounded-full
                  text-sm
                  font-medium
                "
              >
                Follow Us
              </button>

            </div>
          </div>

          {/* NEWSLETTER */}
          <div className="p-10 flex flex-col justify-center">
            
            {/* ICON */}
            <div className="flex justify-center">
              
              <div
                className="
                  w-16
                  h-16
                  rounded-full
                  bg-[#eaf4ff]
                  flex
                  items-center
                  justify-center
                "
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7db8ec"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16v16H4z" />
                  <path d="m22 6-10 7L2 6" />
                </svg>
              </div>
            </div>

            {/* CONTENT */}
            <div className="text-center mt-6">
              
              <h2 className="text-[4rem] text-[#1b2a4e] font-['Playfair_Display']">
                Get Exclusive Offers
              </h2>

              <p className="text-[#6b7280] text-base mt-4">
                Join our newsletter and get updates on new collections.
              </p>
            </div>

            {/* INPUT */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="
                  flex-1
                  h-[58px]
                  px-6
                  rounded-full
                  border
                  border-[#dbe8f5]
                  bg-white
                  outline-none
                  text-[#1b2a4e]
                  placeholder:text-[#9aa6b2]
                  focus:border-[#7db8ec]
                  transition-all
                "
              />

              <button
                onClick={handleSubmit}
                className="
                  bg-[#7db8ec]
                  hover:bg-[#5ca5e8]
                  transition-all
                  duration-300
                  text-white
                  px-8
                  h-[58px]
                  rounded-full
                  text-sm
                  font-medium
                  shadow-lg
                  shadow-blue-100
                "
              >
                Subscribe
              </button>

            </div>
          </div>
        </div>

        {/* CONTACT INFO */}
        <div
          className="
            mt-8
            bg-[#f5faff]
            border
            border-[#e7f0fa]
            rounded-[28px]
            p-8
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-4
            gap-8
          "
        >
          
          {/* PHONE */}
          <div className="flex items-start gap-4">
            
            <div
              className="
                min-w-[52px]
                h-[52px]
                rounded-full
                bg-white
                flex
                items-center
                justify-center
              "
            >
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
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.8 19.8 0 0 1 .08 2.09 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.9.32 1.78.59 2.63a2 2 0 0 1-.45 2.11L6.1 7.91a16 16 0 0 0 6 6l1.45-1.1a2 2 0 0 1 2.11-.45c.85.27 1.73.47 2.63.59A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>

            <div>
              <h4 className="text-[#1b2a4e] font-semibold text-lg">
                +91 98765 43210
              </h4>

              <p className="text-[#6b7280] text-sm mt-1">
                We’re just a call away
              </p>
            </div>
          </div>

          {/* EMAIL */}
          <div className="flex items-start gap-4">
            
            <div className="min-w-[52px] h-[52px] rounded-full bg-white flex items-center justify-center">
              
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
              >
                <path d="M4 4h16v16H4z" />
                <path d="m22 6-10 7L2 6" />
              </svg>
            </div>

            <div>
              <h4 className="text-[#1b2a4e] font-semibold text-lg">
                hello@ryash.com
              </h4>

              <p className="text-[#6b7280] text-sm mt-1">
                We reply within 24 hours
              </p>
            </div>
          </div>

          {/* LOCATION */}
          <div className="flex items-start gap-4">
            
            <div className="min-w-[52px] h-[52px] rounded-full bg-white flex items-center justify-center">
              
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
              >
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>

            <div>
              <h4 className="text-[#1b2a4e] font-semibold text-lg">
                Surat, Gujarat
              </h4>

              <p className="text-[#6b7280] text-sm mt-1">
                Visit our office
              </p>
            </div>
          </div>

          {/* INSTAGRAM */}
          <div className="flex items-start gap-4">
            
            <div className="min-w-[52px] h-[52px] rounded-full bg-white flex items-center justify-center">
              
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
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <path d="M16 11.37a4 4 0 1 1-4.63-4.63 4 4 0 0 1 4.63 4.63z" />
                <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
              </svg>
            </div>

            <div>
              <h4 className="text-[#1b2a4e] font-semibold text-lg">
                @ryash_enterprises
              </h4>

              <p className="text-[#6b7280] text-sm mt-1">
                Follow us on Instagram
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}