import React from 'react'
import { useGetNewArrivals } from '@/modules/product/apis/query'

import { Typography } from '@/components/ui/typography'
import ProductSkeleton from '@/components/product-skeleton'
import ProductCard from '@/modules/product/components/product-card'
import ProductGrid from '@/modules/product/components/product-grid'


const NewArrivalsProducts: React.FC = () => {
    const { data, isLoading, error } = useGetNewArrivals();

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
        <div className='flex flex-col gap-6'>
            <Typography variant='large' className='text-3xl'>Shop by Discounts</Typography>
            {getContent()}
        </div>
    )
}

export default NewArrivalsProducts;