import React from 'react'
import type { ViewType } from '../../pages/ProductList'

import ProductGrid from '../product-grid'
import ProductCard from '../product-card'
import ProductListCard from '../product-list-card'
import { useGetProductList } from '../../apis/query'
import PagginationComponent from '@/components/ui/pagination-component'
import type { pagination } from '../../apis/types'
import ProductSkeleton from '@/components/product-skeleton'
import { useProductFilter } from '../../hooks/useProductFilter'

interface ProductGridListProps {
    view: ViewType
}


const ProductGridList: React.FC<ProductGridListProps> = ({ view }) => {
    const { filters, updateFilter } = useProductFilter();
    const { data, isLoading, error } = useGetProductList(filters);
   

    const getContent = () => {
        if (isLoading) return <div>Loading (skeleton) Block</div>
        if (error) return <div>Error Block</div>
        if (!data || !data.data) return <div>No products available</div>

        const products = data.data.products;

        return (
            <>
                <div>
                    {view === 'grid' ? (
                        <ProductGrid columns={3} className="gap-8">
                            {products?.map((product) => (
                                <ProductCard key={product.id} product={product} cardType="normal" isRedirect />
                            ))}
                        </ProductGrid>
                    ) : (
                        <div className="w-full flex flex-col mx-auto gap-6">
                            {products?.map((product) => (
                                <ProductListCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </div>

                <PagginationComponent
                    pagination={data?.data?.pagination as pagination}
                    onPageChange={(page) => updateFilter('page', page)}
                />
            </>
        )
    }


    return (
        <div className='w-full flex flex-col gap-15'>
            {getContent()}
        </div>
    )
}

export default ProductGridList
