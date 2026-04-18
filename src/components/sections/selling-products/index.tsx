import React from 'react'
import { useGetTopRated } from '@/modules/product/apis/query'

import ProductCard from '@/modules/product/components/product-card'
import ProductGrid from '@/modules/product/components/product-grid'
import ProductSkeleton from '@/components/product-skeleton'
import { Typography } from '@/components/ui/typography'


const SellingProducts: React.FC = () => {
const { data, isLoading, error } = useGetTopRated();

    const getContent = () => {
        if (isLoading) return <ProductSkeleton row={4} colunms={1} />
        if (error) return <div>Error Block</div>
        if (!data || !data.data) return <div>No Products available</div>

        return (
            <ProductGrid columns={4} rows={1} className='gap-8'>
                {data.data.map((product) => <ProductCard
                    key={product.id}
                    product={product}
                    cardType="discount"
                    isRedirect
                />)}
            </ProductGrid>
        )

    }

    return (
        <div className='flex flex-col justify-center items-center py-10 px-24 gap-10 rounded-rad bg-surface/70'>
            <div className='flex flex-col gap-4 justify-center items-center'>
                <Typography variant='large' className='font-bold text-6xl uppercase'>
                    OUR HOT SELLING PRODDUCTS
                </Typography>
                <Typography variant='body' className='max-w-200 text-center text-muted'>
                    Discover a fusion of trend and sophistication in our curated collection. From chic essentials to statement pieces, our fashion embraces individuality, ensuring every wardrobe reflects style, versatility, and timeless elegance.
                </Typography>
            </div>

           {getContent()}
        </div>
    )
}

export default SellingProducts