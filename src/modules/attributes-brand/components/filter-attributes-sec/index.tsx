import React from 'react'
import { useGetAttributes } from '../../api/query';
import MaterialSection from '../materials-sec';
import SizeSection from '../size-sec';
import ColorSection from '../color-sec';


const FilterAttributesSection: React.FC = () => {
    const { data, isLoading, error } = useGetAttributes();

    const getContent = () => {
        if (isLoading) return <div>Loading (skeleton) Block</div>
        if (error) return <div>Error Block</div>
        if (!data || !data.data) return <div>No data available</div>

        return (
            <div>
                <SizeSection sizes={data.data.sizes} />
                <ColorSection colors={data.data.colors} />
                <MaterialSection materials={data.data.materials} />
            </div>
        )

    }


    return (
        <div>
            {getContent()}
        </div>
    )
}

export default FilterAttributesSection
