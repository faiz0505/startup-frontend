import CategoriesSection from "@/components/Categories";
import FooterSection from "@/components/common/Footer";
import HeroCarousel from "@/components/common/HeroCarousel";
import PromoBanner from "@/components/PromoBanner";
import ShopSection from "@/components/ShopSection";
import React from "react";

const page = () => {
 
  return (
    <>
      <HeroCarousel />
      <CategoriesSection />
      <ShopSection/>
      <PromoBanner/>
      <FooterSection/>
    </>
  );
};

export default page;
