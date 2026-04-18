import React from 'react'
import HeroSection from '@/components/sections/hero-section'
import DiscountBanners from '@/components/sections/discount-banners'
import SellingProducts from '@/components/sections/selling-products'
import MonsoonBanner from '@/components/sections/monsoon-banner'
import ClientReviews from '@/components/sections/client-reviews'
import CollectionBanner from '@/components/sections/collection-banner'
import NewArrivalsProducts from '@/modules/product/components/new-arrivals-products'

const LandingPage: React.FC = () => {
    return (
        <div className='w-full h-full flex flex-col gap-5'>
            <HeroSection />

            <div className='flex flex-col gap-8'>
                <NewArrivalsProducts />

                <DiscountBanners />

                <SellingProducts />

                <MonsoonBanner />

                <ClientReviews />

                <CollectionBanner />
            </div>
        </div>
    )
}

export default LandingPage