"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";

// Import your images
import image1 from "../../public/images/bannerHan (1).jpg";
import image2 from "../../public/images/bannerHan (2).jpg";
import image3 from "../../public/images/bannerHan (3).jpg";
import image4 from "../../public/images/bannerHan (2).jpg";
import image5 from "../../public/images/bannerHan (3).jpg";

export function Banner() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <section className="flex items-center justify-center h-[400px]">
        <p className="text-xl font-semibold text-[#c00838]">Loading...</p>
      </section>
    );
  }

  return (
    <section className="relative w-full h-[600px] pr-4 mb-20">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        className="h-full w-full"
      >
        {[image1, image2, image3, image4, image5].map((img, index) => (
          <SwiperSlide key={index} className="relative">
            {/* Background Image */}
            <Image
              src={img}
              alt={`Hero ${index + 1}`}
              className="object-cover w-full h-full"
              fill
              priority={index === 0}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-60"></div>

            {/* Text Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
              <h1 className="text-[clamp(2rem,_4vw+1rem,_4rem)] font-extrabold capitalize leading-tight tracking-tight">
                Smart Handyman Services<br></br> You Can Trust !!!
              </h1>
              <p className="max-w-[40rem] mt-4 text-lg leading-relaxed">
                With over 5 years of proven expertise, we deliver reliable
                electronic solutions for homes and businesses. From device
                installation to system upgrades and repairs.
              </p>
              <Link
                href="/#contact-us"
                className="mt-6 w-36 h-12 flex items-center justify-center bg-gradient-to-r  from-[#1C5D99] to-[#396ea0] hover:bg-[#132836] rounded-md text-[18px] text-white font-bold transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
