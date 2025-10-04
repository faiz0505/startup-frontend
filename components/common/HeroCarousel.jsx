"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HeroCarousel() {
  const swiperRef = useRef(null);

  const slides = [
    {
      image: "/assets/welcome_banner.png",
      href: "/shops",
    },
  ];

  return (
    <div className="relative w-full h-[23vh] lg:h-screen group overflow-hidden">
      <Swiper
        ref={swiperRef}
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        pagination={{ clickable: true }}
        navigation={true}
        className="w-full h-full"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative w-full h-full">
              {/* Background Blur */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  backgroundImage: `url(${slide.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  filter: "blur(30px)",
                  transform: "scale(1.1)", // slightly scale to avoid edges
                }}
              ></div>

              {/* Main Image */}
              {slide.href ? (
                <Link
                  href={slide.href}
                  className="block w-full h-full relative z-10"
                >
                  <Image
                    src={slide.image}
                    alt={`Banner ${i + 1}`}
                    fill
                    className="object-contain relative z-10"
                    priority={i === 0}
                  />
                </Link>
              ) : (
                <Image
                  src={slide.image}
                  alt={`Banner ${i + 1}`}
                  fill
                  className="object-contain relative z-10"
                  priority={i === 0}
                />
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
