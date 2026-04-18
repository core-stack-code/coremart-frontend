import React from 'react'
import type { AttibutesResponse } from '../../api/types'
import { useProductFilter } from '@/modules/product/hooks/useProductFilter'

interface SizeSectionProps {
    sizes: AttibutesResponse['sizes']
}

const SizeSection: React.FC<SizeSectionProps> = ({ sizes }) => {
    const { updateFilter } = useProductFilter();
    console.log('sizes:', sizes, 'updateFilter:', updateFilter);

    // add desing and make it editable pass name for thr array

    return (
        <div>SizeSection</div>
    )
}

export default SizeSection
