"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { EffectCards } from "swiper/modules";

export default function Story() {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonial = [
    "/assets/image_p.jpg",
     "/assets/image_p2.jpg",
     "/assets/image_p3.jpg",
    "/assets/image_p4.jpg",
    "/assets/image_p5.png",
    "/assets/image_p6.jpg",
    "/assets/image_p7.jpg",
    "/assets/image_p8.jpg",
    // "/assets/image_p9.jpg",
  ];

  const stories = [
    {
      description:
        "Out of all the people, places and possibilities… somehow, it had to be you!",
    },
    {
      description:
        "Some romance, some drama, unlimited bakwaas. That's their kind of happily ever after!",
    },
    {
      description:
        "He had a question, she had a dream, and together they made a memory!",
    },
    {
      description:
        "Every love story has its magical moment. This one came with a ring and a very important question!",
    },
    {
      description:
        "One is the drama, the other is the audience. Together, they're the entire entertainment industry!",
    },
    {
      description:
        "Because this isn't the happily-ever-after ending. It's the beginning of their favourite adventure!",
    },
    {
      description:
        "Two hearts, one commitment and a Roka that made everything official!",
    },
    {
      description:
        "One brings the charm, the other brings the chaos. Together, they make quite a blockbuster!",
    },
      {
      description:
        "Promising to love each other endlessly and annoy each other professionally!",
    },
  ];

  return (
    <div className="text-center mt-19">
      <p className="text-[12px] md:text-2xl text-[#A26700] jacques-francois-regular uppercase tracking-[4px] font-semibold">
        A Glimpse of Our Journey
      </p>
      <h2 className="text-[#A26700] playfair-display text-center md:text-4xl text-[35px] lg:text-[60px] leading-tight mt-8 italic">
        Our Story
      </h2>

      <div className="mb-6 mt-3 flex w-full items-center justify-center gap-4">
        <span className="h-px w-11 bg-gradient-to-r from-transparent to-[#d9a64e]" />
        <span className="text-lg leading-none text-[#b97b17]">✦</span>
        <span className="h-px w-11 bg-gradient-to-l from-transparent to-[#d9a64e]" />
      </div>
      <p className="mt-4 text-[14px] md:text-[18px] leading-relaxed text-[#A26700] playfair-display px-4 md:px-12">
       From little conversations to endless memories, from silly moments to meaningful promises, every
      </p>

      <p className="mt-4 jacques-francois-regular text-[14px] md:text-[24px]  uppercase  text-[#8D6B2D]  text-center">
        ✦ SWIPE TO EXPLORE OUR MEMORIES ✦
      </p>

      <div className="mt-10 flex justify-center items-center overflow-visible px-4">
        <Swiper
          effect="cards"
          grabCursor={true}
          modules={[EffectCards]}
          className="mySwiper"
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          style={{
            width: "min(78vw, 360px)",
            height: "485px",
            overflow: "visible",
          }}
        >
          {testimonial.map((item, index) => (
            <SwiperSlide
              key={index}
              className="!rounded-[18px] !border-[3px] !border-[#d5a84c] !bg-[#fff7e8] !p-[5px]"
              style={{
                overflow: "hidden",
                boxShadow:
                  "0 0 0 2px #815018, 0 5px 14px rgba(0,0,0,0.22), inset 0 0 0 1px #fff0b0",
              }}
            >
              {/* Outer golden border */}
              <div className="flex h-full w-full flex-col overflow-hidden rounded-[12px] border-2 border-[#e8c66c] bg-[#F4EAD8]">
                {/* Image */}
                <div className="h-[320px] w-full shrink-0 overflow-hidden bg-[#5b100c]">
                  <img
                    src={item}
                    alt={`Wedding photo ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-center gap-4 w-full pt-8">
                  <span className="w-10 h-[1px] bg-[#A99F8A]" />

                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#62583E]" />
                    <span className="w-1 h-1 rounded-full bg-[#62583E]" />
                    <span className="w-2 h-2 rounded-full bg-[#62583E]" />
                  </div>

                  <span className="w-10 h-[1px] bg-[#A99F8A]" />
                </div>
              
                <div className="flex items-center justify-center px-3 text-center mt-4">
                  <p className="text-[14px] leading-[1.5] text-[#5A4D33] jacques-francois-regular">
                    {stories[index]?.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
