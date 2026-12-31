"use client";

import { useEffect, useRef, useState } from "react";

function Reveal({ from = "bottom", className = "", children }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hidden = from === "top" ? "-translate-y-full" : "translate-y-full";

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        className={`transition-all duration-4000 ease-out motion-reduce:transition-none ${
          show ? "translate-y-0 opacity-100" : `${hidden} opacity-0`
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export default function Events() {
  return (
    <>
      <div className="mt-32">
        <p className="text-[12px] md:text-2xl text-[#A26700] eb-garamond uppercase tracking-[4px] font-semibold text-center">
          The Celebrations Unfold
        </p>
        <h2 className="text-[#A26700] great-vibes-regular text-center md:text-4xl text-[40px] lg:text-[60px] leading-tight mt-4">
          Sacred Ceremonies
        </h2>
        <div className="mb-6 mt-3 flex w-full items-center justify-center gap-4">
          <span className="h-px w-11 bg-gradient-to-r from-transparent to-[#d9a64e]" />
          <span className="text-lg leading-none text-[#b97b17]">✦</span>
          <span className="h-px w-11 bg-gradient-to-l from-transparent to-[#d9a64e]" />
        </div>

        {/* Ring */}
        <div className="flex flex-col items-center justify-center">
            <div
            className="flex scroll-mt-6 flex-col justify-center items-center 
  bg-[url('/assets/ring_bg.webp')] bg-cover bg-center bg-no-repeat
    overflow-hidden  
  mt-8 md:w-150"
          >
            <Reveal from="top" className="w-full">
              <img
                src="/assets/ring_top.webp"
                alt="Reception Left"
                className="w-full"
              />
            </Reveal>

            <div className="flex flex-col items-center rounded-2xl lg:py-12 lg:px-20 px-6  -mt-10">
              <p className="  text-[40px] md:text-5xl lg:text-[50px] text-[#A26700] great-vibes-regular text-center">
                Ring Ceremony
              </p>

              <p className="text-[#8D6B2D] cormorant-upright-regular text-[19px] md:text-base lg:text-[25px]  text-center leading-5">
                25th Feb 2027 <br /> 5:00 PM <br /> (Followed by Dinner)
              </p>
              <p className="text-[#A26700] great-vibes-regular text-[24px] md:text-base lg:text-[25px] pt-2 text-center">
                Swarnbhoomi Party Lawns & Banquet <br/> (<span className="parisienne-regular ">A</span>ligarh)
              </p>
             

              <div className="flex flex-col items-center justify-center">
                <a
                  href="https://maps.app.goo.gl/G6ut9rwhmbtWuEgy8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-36 rounded-full border border-[#6F7558] bg-[#6F7558] px-2 py-2 lg:px-16 lg:py-2.5 md:px-16 md:py-2.5 text-[12px] md:text-[17px] text-center eb-garamond tracking-widest text-white transition-all duration-300 hover:bg-[#473c26] hover:text-white md:w-auto md:text-4xl lg:text-[20px]"
                >
                  Get Direction
                </a>
              </div>
            </div>

            <Reveal from="bottom">
              <img
                src="/assets/ring_bottom.webp"
                alt="Wedding Logo"
                className="w-full rounded-b-[8px]"
              />
            </Reveal>
          </div>
        </div>

        {/* Haldi Utsav */}
        <div className="flex flex-col items-center justify-center">
          <div 
          className="flex scroll-mt-6 flex-col justify-center items-center bg-[url('/assets/haldi_bg.webp')] bg-[length:100%_80%] bg-no-repeat overflow-hidden md:w-150"
        >
          
          
            <Reveal from="top" className="w-full">
              <img
                src="/assets/haldi_top.webp"
                alt="Reception Left"
                className="w-full"
              />
            </Reveal>

            <div className="flex flex-col items-center rounded-2xl lg:py-12 lg:px-20 px-6 ">
              <p className="  text-[40px] md:text-5xl lg:text-[50px] text-[#AF630E] great-vibes-regular text-center">
                Haldi Utsav
              </p>

              <p className="text-[#AF630E] cormorant-upright-regular text-[19px] md:text-base lg:text-[25px] text-center leading-5">
                26th Feb 2027 <br /> 11:00 AM  <br /> (Followed by Lunch)
              </p>
              <p className="text-[#AF630E] great-vibes-regular text-[24px] md:text-base lg:text-[25px] pt-3 text-center">
                Green Leaves Farm & Restaurant <br/>(Faridabad) 
              </p>
             

              <div className="flex flex-col items-center justify-center">
                <a
                  href="https://maps.app.goo.gl/tJb7AQRCLwrVgYdY9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-36 rounded-full border border-[#6F7558] bg-[#6F7558] px-2 py-2 lg:px-16 lg:py-2.5 md:px-16 md:py-2.5 text-[12px] md:text-[17px] text-center eb-garamond tracking-widest text-white transition-all duration-300 hover:bg-[#473c26] hover:text-white md:w-auto md:text-4xl lg:text-[20px]"
                >
                  Get Direction
                </a>
              </div>
            </div>

            <Reveal from="bottom">
              <img
                src="/assets/haldi_bottom.webp"
                alt="Wedding Logo"
                className="w-full"
              />
            </Reveal>
          </div>
        </div>

        {/* Jashn- e - bahar */}
        <div className="flex flex-col items-center justify-center">
          <div className="flex scroll-mt-6 flex-col justify-center items-center bg-[url('/assets/jasn_bg.webp')] bg-cover bg-no-repeat    overflow-hidden  md:w-150">
            <Reveal from="top" className="w-full">
              <img
                src="/assets/jasn_top.webp"
                alt="Reception Left"
                className="w-full"
              />
            </Reveal>

            <div className="flex flex-col items-center rounded-2xl lg:py-12 lg:px-20 px-6 mb-6 pb-6">
              <p className="  text-[40px] md:text-5xl lg:text-[50px] text-white great-vibes-regular text-center">
                Jashn- e - bahar
              </p>

              <p className="text-white cormorant-upright-regular text-[19px] md:text-base lg:text-[25px] text-center leading-5">
                27th Feb 2027 <br /> 6:00 PM  <br /> (Followed by Dinner)
              </p>
              <p className="text-white great-vibes-regular text-[24px] md:text-base lg:text-[25px] pt-3 text-center">
                Hotel Sarovar Portico, Crystal Hall <br/>(Faridabad) 
              </p>
              {/* <p className="text-[#8D6B2D] eb-garamond  text-[14px] md:text-base lg:text-[25px] text-center">
                Location: Shooting Range Road, <br />
                Surajkund, Faridabad, Haryana
              </p> */}

              <div className="flex flex-col items-center justify-center">
                <a
                  href="https://maps.app.goo.gl/Hg33RaB7ajHJ8Wyv7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-36 rounded-full border border-[#6F7558] bg-[#6F7558] px-2 py-2 lg:px-16 lg:py-2.5 md:px-16 md:py-2.5 text-[12px] md:text-[17px] text-center eb-garamond tracking-widest text-white transition-all duration-300 hover:bg-[#473c26] hover:text-white md:w-auto md:text-4xl lg:text-[20px]"
                >
                  Get Direction
                </a>
              </div>
            </div>

            <Reveal from="bottom">
              <img
                src="/assets/jasn_bottom.webp"
                alt="Wedding Logo"
                className="w-full rounded-b-[8px]"
              />
            </Reveal>
          </div>
        </div>

        {/* Wedding Ceremony */}
     <div className="flex flex-col items-center justify-center">
  <div className="relative flex scroll-mt-6 flex-col justify-center items-center bg-[url('/assets/wedding_bg.webp')] bg-cover bg-center bg-no-repeat overflow-hidden md:w-150">

    <Reveal from="top" className="w-full">
      <img
        src="/assets/wedding_top.webp"
        alt="Reception Left"
        className="w-full pointer-events-none"
      />
    </Reveal>

    <div className="relative z-10 flex flex-col items-center rounded-xl lg:py-12 lg:px-20 px-6 -mt-8 -mb-34">

      <p className="text-[40px] md:text-5xl lg:text-[50px] text-[#A26700] great-vibes-regular text-center">
        Wedding Ceremony
      </p>

      <p className="text-[#7e5406] cormorant-upright-regular text-[19px] md:text-base lg:text-[25px] mt-2 text-center leading-5">
        28th Feb 2027
      </p>

      <p className="text-[#7e5406] cormorant-upright-regular text-[19px] md:text-base lg:text-[25px] mt-2 text-center leading-5">
        Sehra bandi: 3:30 PM and <br />
        Departure of Baraat: 5:00 PM
      </p>

      <p className="text-[#7e5406] cormorant-upright-regular text-[19px] md:text-base lg:text-[25px] mt-2 text-center">
        From Venue:
      </p>

      <p className="text-[#7e5406] great-vibes-regular text-[22px] md:text-base lg:text-[25px] py-1 mt-2 text-center">
        Urban Inn Hotels <br/> (Sec-87 Faridabad)
      </p>

      <p className="text-[#7e5406] cormorant-upright-regular text-[19px] md:text-base lg:text-[25px] text-center">
        Assembly of Baraat: 7:00 PM
      </p>

      <p className="text-[#7e5406] cormorant-upright-regular text-[19px] md:text-base lg:text-[25px] py-1 text-center">
        Venue:
      </p>

      <p className="text-[#7e5406] great-vibes-regular text-[22px] md:text-base lg:text-[25px] py-1 text-center">
        The Wedding Planet Banquet <br/> (Greater Noida)
      </p>

      {/* Get Direction Button */}
      <div className="relative z-30 flex flex-col items-center justify-center">
        <a
          href="https://maps.app.goo.gl/K5TnwJZfEi7btGKZ9"
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-30 mt-4 w-36 rounded-full border border-[#6F7558] bg-[#6F7558] px-2 py-2 lg:px-16 lg:py-2.5 md:px-16 md:py-2.5 text-[12px] md:text-[17px] text-center eb-garamond tracking-widest text-white transition-all duration-300 hover:bg-[#473c26] hover:text-white md:w-auto md:text-4xl lg:text-[20px]"
        >
          Get Direction
        </a>
      </div>

    </div>

    <Reveal from="bottom" className="relative z-0">
      <img
        src="/assets/wedding_bottom.webp"
        alt="Wedding Logo"
        className="w-full pointer-events-none"
      />
    </Reveal>

  </div>
</div>
      </div>
    </>
  );
}
