"use client";

import { useState } from "react";

import MarriageCountdown from "./MarriageCountdown";
import ScratchText from "./ScratchText";
import Story from ".//Story";

export default function HeroSection({ onSideChange }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <section
      id="home"
      className="hero-section-enter relative flex min-h-screen w-full flex-col overflow-x-clip"
    >

      {/* BACKGROUND */}
      <div
        className=" absolute inset-0 z-0 w-full
    bg-[#faf4e8]
     bg-[url('/assets/mobile_hero_bg.webp')]
    lg:bg-[url('/assets/hero_bg.webp')]
    bg-top bg-no-repeat
    bg-[length:100%_auto]
    lg:bg-[length:100%_auto]"
      />

      <div className="relative z-10 flex w-full flex-1 flex-col items-center  pt-6 md:pt-10 pb-32.5">
        <div className="mt-10 flex flex-col items-center text-center md:mt-8 lg:mt-12">
          <img
            src="/assets/om.png"
            alt="Wedding Logo"
            className="w-[30px] md:w-[40px] lg:w-[60px]"
          />
        </div>

        <div className="flex flex-col items-center justify-center text-center">
          <p className="mt-3 text-[14px] md:text-[23px] font-semibold uppercase tracking-[0.1em] text-[#8D6B2D]">
            ॐ श्री गणेशाय नम
          </p>
          <p className="my-3 text-[15px] leading-[1.4] tracking-[0.03em] text-[#8D6B2D] playfair-display">
            With the blessings of our elders <br />
            Smt. Kamla Devi & Late Shri Balbir Singh
          </p>

          <p className="m-0 text-[15px] leading-[1.4] tracking-[0.03em] text-[#8D6B2D] playfair-display px-8">
            We cordially invite you to grace the occasion with your presence,
            love and blessings.
          </p>

          <p className="m-0 text-[36px] leading-[1.75] text-[#A26700] font-semibold parisienne-regular">
            Akshat
          </p>
          <p className="-mt-2 text-[15px] leading-[1.4] tracking-[0.03em] text-[#8D6B2D] playfair-display">
            S/O <br /> Mrs. Neeta Chand & Mr. Rakesh Chand
          </p>
          <p className="mt-3 text-[30px] leading-[1.2] tracking-[0.03em] text-[#8D6B2D] playfair-display ">
            &
          </p>
          <p className="m-0 text-[36px] leading-[1.75] text-[#A26700] font-semibold parisienne-regular">
            Harshika
          </p>
          <p className="m-0 text-[15px] leading-[1.75] text-[#8D6B2D] playfair-display -mt-2">
            D/O <br /> Mrs. Douli Varshney & Mr. Dharmendra Kumar
          </p>
        </div>

        <div className=" flex flex-col items-center justify-center bg-[url('/assets/scratch_bg.webp')] bg-cover bg-center bg-no-repeat h-40 w-92 pt-4 mt-16">
          <p className="font-['Cormorant_Garamond'] text-[#AF630E] text-[14px] md:text-[20px] uppercase tracking-[1px] leading-none font-semibold">
            Scratch to Reveal
          </p>

          <ScratchText onReveal={() => setRevealed(true)} />
        </div>

        {revealed && (
          <div className="countdown-fade-in">
            <MarriageCountdown />
          </div>
        )}

        <Story />
      </div>
    </section>
  );
}
