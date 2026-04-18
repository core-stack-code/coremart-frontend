import React from 'react'
import type { AttibutesResponse } from '../../api/types'
import { useProductFilter } from '@/modules/product/hooks/useProductFilter'

interface ColorSectionProps {
    colors: AttibutesResponse['colors']
}

const ColorSection: React.FC<ColorSectionProps> = ({ colors }) => {
    const { updateFilter } = useProductFilter();
    console.log('colors:', colors, 'updateFilter:', updateFilter);

    // add desing and make it editable pass name for thr array

    return (
        <div>ColorSection</div>
    )
}

export default ColorSection
