import React, { useEffect, useState } from 'react'
import { useProductFilter } from '../../hooks/useProductFilter';
import { useDebounce } from '@/hooks/debounce';
import { cn } from '@/lib/utils';

import Icon from '@/components/ui/icons'
import FilterAttributesSection from '@/modules/attributes-brand/components/filter-attributes-sec';
import SliderComponent from '@/components/ui/form/slider-component';
import BrandSection from '@/modules/attributes-brand/components/brand-sec';
import { Button } from '@/components/ui/button';
import { Typography } from '@/components/ui/typography';

const SIZE = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const;
export type Size = typeof SIZE[number];

type MultiSelectFilterKey = 'size' | 'brand' | 'color' | 'material';

const SELECT_OPTIONS: Array<{
    label: Exclude<MultiSelectFilterKey, 'size'>;
    options: string[];
}> = [
    {
        label: "brand",
        options: ["Puma", "Adidas", "Nike", "Kappa"],
    },
    {
        label: "color",
        options: ["Black", "Blue", "White", "Red"],
    },
    {
        label: "material",
        options: ["Cotton", "Denim", "Linen", "Wool"]
    }
]


const ProductFilter: React.FC = () => {
    const { filters, updateFilter } = useProductFilter();
    const [searchQuery, setSearchQuery] = useState<string | undefined>(filters.search || undefined);

    const debouncedSearch = useDebounce(searchQuery, 500);


    const toggleMultiValueFilter = (name: MultiSelectFilterKey, value: string) => {
        const currentValues = filters[name] ?? [];
        const nextValues = currentValues.includes(value)
            ? currentValues.filter((item) => item !== value)
            : [...currentValues, value];

        updateFilter(name, nextValues.length > 0 ? nextValues : undefined);
    };

    useEffect(() => {
        updateFilter("search", debouncedSearch);
    }, [debouncedSearch])



    return (
        <div className='w-full rounded-xl border border-border px-4 py-6 flex flex-col gap-6'>
            <div className='flex items-center justify-between'>
                <Typography variant='large'>Filters</Typography>
                <Icon name='filter' width={18} height={18} />
            </div>
            <div className='flex flex-col gap-3'>
                <FilterAttributesSection />
                <BrandSection />
                <Typography>Size</Typography>
                <div className='w-full rounded-2xl bg-primary/10 flex justify-between items-center'>
                    {SIZE.map((size) => (
                        <Button variant="none" key={size}
                            className={cn(
                                'text-xs h-8 w-8',
                                filters.size?.includes(size) && "transition-transform scale-125 border border-primary bg-white text-primary font-semibold rounded-full"
                            )}
                            onClick={() => toggleMultiValueFilter("size", size)}
                        >
                            {size}
                        </Button>
                    ))}
                </div>
            </div>
            {SELECT_OPTIONS.map((option) => (
                <div className='flex flex-col gap-3' key={option.label}>
                    <Typography>{option.label}</Typography>
                    <div className='flex gap-2 items-center flex-wrap'>
                        {option.options.map((opt) => (
                            <Button
                                key={opt}
                                variant="outline"
                                className={cn(
                                    filters[option.label]?.includes(opt) && "bg-primary text-white",
                                    'text-xs rounded-3xl h-8',
                                )}
                                onClick={() => { toggleMultiValueFilter(option.label, opt) }}
                            >
                                {opt}
                            </Button>
                        ))}
                    </div>
                </div>
            ))}
            <div className='flex flex-col gap-3'>
                <Typography>Price</Typography>
                <SliderComponent
                    onChange={(val) => {
                        updateFilter('minPrice', val[0])
                        updateFilter('maxPrice', val[1])
                    }}
                    key={`${filters.minPrice ?? 0}-${filters.maxPrice ?? 30000}`}
                    defaultValue={[filters.minPrice ?? 0, filters.maxPrice ?? 30000]}
                    max={30000}
                />
            </div>
        </div>
    )
}

export default ProductFilter
