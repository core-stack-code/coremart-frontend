import React from 'react'
import { useGetBrands } from '../../api/query';
import { useProductFilter } from '@/hooks/useProductFilter';

const BrandSection: React.FC = () => {
    const { data, isLoading, error } = useGetBrands();
    const { updateFilter } = useProductFilter();

    const getContent = () => {
        if (isLoading) return <div>Loading (skeleton) Block</div>
        if (error) return <div>Error Block</div>
        if (!data || !data.data) return <div>No data available</div>

        console.log('branddata?.data:', data?.data, 'updateFilter:', updateFilter);
        return (
            <div>content</div>
        )
    }


    return (
        <div>
            {getContent()}
        </div>
    )
}

export default BrandSection
