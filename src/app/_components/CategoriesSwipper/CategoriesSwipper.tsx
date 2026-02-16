"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import Image from "next/image";
import { Category } from "@/types/category.type";

type Props = {
  categories: Category[];
};

export default function CategoriesSwipper({ categories }: Props) {

  if (!categories || categories.length === 0) {
    return (
      <p className="text-center text-gray-400 mt-6">
        No categories available
      </p>
    );
  }

  return (
    <div className="container w-[80%] mx-auto my-6">
      <Swiper
        modules={[Autoplay]}
        slidesPerView={1}
        spaceBetween={10}
        loop={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 5 },
        }}
      >
        {categories.map((categ) => (
          <SwiperSlide key={categ._id}>
            <div className="flex flex-col items-center gap-2">
              <Image
                src={categ.image}
                alt={categ.name}
                width={200}
                height={150}
                className="w-full h-[150px] object-cover rounded-lg"
              />
              <p className="text-sm text-center">{categ.name}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
