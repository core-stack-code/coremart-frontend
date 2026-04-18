import React from 'react'
import type { AttibutesResponse } from '../../api/types'
import { useProductFilter } from '@/modules/product/hooks/useProductFilter'

interface MaterialSectionProps {
    materials: AttibutesResponse['materials']
}

const MaterialSection: React.FC<MaterialSectionProps> = ({ materials }) => {
    const { updateFilter } = useProductFilter();
    console.log('materials:', materials, 'updateFilter:', updateFilter);

    // add desing and make it editable pass name for thr array

    return (
        <div>MaterialSection</div>
    )
}

export default MaterialSection
