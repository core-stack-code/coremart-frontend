import type { QueryOptions } from "@/lib/axios/types";
import { useQuery } from "@tanstack/react-query";
import { getFavouriteList, getNewArrivals, getProductList, getTopRated } from "./api";
import type { NewArrivalsProductsResponse, ProductListParams, productListResponse, TopRatedProductsResponse } from "./types";
import { QUERY_REGISTRY } from "@/constants/api-registery";

export const useGetProductList = (
    params?: ProductListParams,
    options?: QueryOptions<productListResponse>
) => {
    return useQuery({
        queryKey: [QUERY_REGISTRY.productList, params],
        queryFn: () => getProductList(params),
        retry: false,
        ...options
    })
}

export const useGetNewArrivals = (
    options?: QueryOptions<NewArrivalsProductsResponse>
) => {
    return useQuery({
        queryKey: [QUERY_REGISTRY.newArrivals],
        queryFn: () => getNewArrivals(),
        retry: false,
        ...options
    })
}

export const useGetTopRated = (
    options?: QueryOptions<TopRatedProductsResponse>
) => {
    return useQuery({
        queryKey: [QUERY_REGISTRY.topRated],
        queryFn: () => getTopRated(),
        retry: false,
        ...options
    })
}


export const useGetFavouriteList = (
    options?: QueryOptions<productListResponse>
) => {
    return useQuery({
        queryKey: [QUERY_REGISTRY.favouriteList],
        queryFn: () => getFavouriteList(),
        retry: false,
        ...options
    })
}