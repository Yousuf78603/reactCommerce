"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import HeroBanner from "@/components/HeroBanner";
import CategorySlider from "@/components/CategorySlider";
import FeaturedProductsSection from "@/components/FeaturedProductsSection";
import FlashSaleSection from "@/components/FlashSaleSection";
import OfferSection from "@/components/OfferSection";
import PromoSlider from "@/components/PromoSlider";
import Newsletter from "@/components/Newsletter";
import CategoryProductShowcase from "@/components/CategoryProductShowcase";
import NewProductsSection from "@/components/NewProductsSection";
import HomepageMiddleBanner from "@/components/HomepageMiddleBanner";
import BrandSection from "@/components/BrandSection";
import CampaignSlider from "@/components/CampaignSlider";
export default function HomePage() {


  return (
    <main className="min-h-screen bg-gray-100">
      
     
      <PromoSlider />
      <CategorySlider />
      <HeroBanner />
      
      <CategoryProductShowcase />
      
      <NewProductsSection />
      <HomepageMiddleBanner />
      <FeaturedProductsSection />
      <BrandSection />
      <CampaignSlider />
      <FlashSaleSection />
      <OfferSection />
      <Newsletter />
      
     




    </main>
  );
}