import { useSearchParams } from "react-router-dom";
import type { ProductListParams } from "../apis/types";

type FilterValue = string | number | string[] | undefined | null;

const parseArray = (value: string | null): string[] | undefined => {
    if (!value) return undefined;
    return value.split(",");
};


export const useProductFilter = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const filters: ProductListParams = {
        page: Number(searchParams.get("page") || 1),
        limit: Number(searchParams.get("limit") || 10),

        size: parseArray(searchParams.get("size")),
        color: parseArray(searchParams.get("color")),
        material: parseArray(searchParams.get("material")),
        brand: parseArray(searchParams.get("brand")),

        minPrice: searchParams.get("minPrice")
            ? Number(searchParams.get("minPrice"))
            : undefined,
        maxPrice: searchParams.get("maxPrice")
            ? Number(searchParams.get("maxPrice"))
            : undefined,
        sortBy: searchParams.get("sortBy") || undefined,
        search: searchParams.get("search") || undefined,
    }

    const updateFilter = (name: keyof ProductListParams, value: FilterValue) => {
        const params = new URLSearchParams(searchParams);

        if (Array.isArray(value)) {
            if (value.length === 0) {
                params.delete(name);
            } else {
                params.set(name, value.join(","));
            }
        } else if (
            value === undefined ||
            value === null ||
            value === ""
        ) {
            params.delete(name);
        } else {
            params.set(name, String(value));
        }

        // if (name !== "page") {
        //     params.set("page", "1");
        // }

        setSearchParams(params);
    };

    const resetFilters = () => {
        setSearchParams({});
    };

    return {
        filters,
        updateFilter,
        resetFilters
    };
}
