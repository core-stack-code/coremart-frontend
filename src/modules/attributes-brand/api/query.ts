import { useQuery } from "@tanstack/react-query";
import type { QueryOptions } from "@/lib/axios/types";
import { QUERY_REGISTRY } from "@/constants/api-registery";

import { getAttributes, getBrands } from "./api";
import type { AttibutesResponse, BrandsResponse } from "./types";


export const useGetAttributes = (
    options?: QueryOptions<AttibutesResponse>
) => {
    return useQuery({
        queryKey: [QUERY_REGISTRY.attibutes],
        queryFn: () => getAttributes(),
        retry: false,
        ...options
    })
}


export const useGetBrands = (
    options?: QueryOptions<BrandsResponse>
) => {
    return useQuery({
        queryKey: [QUERY_REGISTRY.brands],
        queryFn: () => getBrands(),
        retry: false,
        ...options
    })
}