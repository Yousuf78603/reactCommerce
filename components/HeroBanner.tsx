"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import { ArrowRight } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";


interface Banner {
  id: number;
  title: string;
  image: string;
  link?: string;
}

export default function HeroBanner() {
  const [banners, setBanners] = useState<Banner[]>([]);

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const res = await api.get("/banners");
      setBanners(res.data.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section className="relative bg-[#f6fff7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-0 md:px-4">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          loop
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation

          breakpoints={{
            // Mobile
            0: {
              slidesPerView: 1.12,
              centeredSlides: true,
              spaceBetween: 4,
              navigation: false,
            },

            // Tablet
            768: {
              slidesPerView: 1,
              centeredSlides: false,
              spaceBetween: 0,
              navigation: true,
            },

            // Desktop
            1024: {
              slidesPerView: 1,
              centeredSlides: false,
              spaceBetween: 0,
              navigation: true,
            },
          }}

          className="heroSwiper rounded-none md:rounded-2xl lg:rounded-[36px] overflow-hidden"
        >
          {banners.map((banner) => (
            <SwiperSlide key={banner.id}>
              <div className="relative h-[70vh] sm:h-[420px] lg:h-[650px] overflow-hidden">

                {/* Background Image */}
                <img src={banner.image} alt={banner.title} 
                  className="absolute inset-0 w-full h-full object-cover"
                />

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}