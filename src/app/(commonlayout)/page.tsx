

import BookServiceSteps from '@/components/BookServiceSteps';
import CarCarousel from '@/components/CarCarousel';
import CarHeroSection from '@/components/CarHeroSection';
import Footer from '@/components/Footer';
import RepairCTA from '@/components/RepairCTA';
import ShopSection from '@/components/ShopSection';
import WhyChooseUs from '@/components/WhyChooseUs';
import React from 'react';

const page = () => {
    return (
      <div>
        <CarHeroSection />
        <BookServiceSteps />
        <ShopSection />
        <WhyChooseUs />
        <RepairCTA/>
        <Footer/>
      </div>
    );
};

export default page;