"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import Image from "next/image";
import imag1 from "../../../../public/images/blog-img-1.jpeg";
import imag2 from "../../../../public/images/grocery-banner.png";
import imag3 from "../../../../public/images/slider-image-1.jpeg";
import imag4 from "../../../../public/images/slider-image-2.jpeg";
import imag5 from "../../../../public/images/slider-image-3.jpeg";

export default function MainSlider() {
  return (
    <div className="container mx-auto w-[80%] flex my-6 gap-4 mt-5">
      {/* Left main slider */}
      <div className="w-3/4">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
        >
          <SwiperSlide>
            <Image
              src={imag1}
              alt="Slide 1"
              className="w-full h-[400px] object-cover rounded-lg"
              priority // أعلى صورة للـ LCP
              loading="eager"
            />
          </SwiperSlide>

          <SwiperSlide>
            <Image
              src={imag4}
              alt="Slide 2"
              className="w-full h-[400px] object-cover rounded-lg"
            />
          </SwiperSlide>

          <SwiperSlide>
            <Image
              src={imag5}
              alt="Slide 3"
              className="w-full h-[400px] object-cover rounded-lg"
            />
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Right small images */}
      <div className="w-1/4 flex flex-col gap-4">
        <Image
          src={imag2}
          alt="Right 1"
          className="w-full h-[200px] object-cover rounded-lg"
        />
        <Image
          src={imag3}
          alt="Right 2"
          className="w-full h-[200px] object-cover rounded-lg"
        />
      </div>
    </div>
  );
}
