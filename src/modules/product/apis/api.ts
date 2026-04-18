import api from "@/lib/axios"
import type { NewArrivalsProductsResponse, ProductListParams, productListResponse, TopRatedProductsResponse } from "./types"
import type { ApiResponse } from "@/lib/axios/types"

export const getProductList = async (params?: ProductListParams): Promise<ApiResponse<productListResponse>> => {
    const res = await api.get('/catalog/products', { params })
    return res.data
}

export const getNewArrivals = async (): Promise<ApiResponse<NewArrivalsProductsResponse>> => {
    const res = await api.get('/catalog/product/new-arrivals')
    return res.data
}

export const getTopRated = async (): Promise<ApiResponse<TopRatedProductsResponse>> => {
    const res = await api.get('/catalog/product/top-rated')
    return res.data
}

export const getFavouriteList = async (): Promise<ApiResponse<productListResponse>> => {
    const res = await api.get('/favorite')
    return res.data
}

export const addFavourite = async (productId: string): Promise<ApiResponse<null>> => {
    const res = await api.post(`/favorite/${productId}`)
    return res.data
}

export const removeFavourite = async (productId: string): Promise<ApiResponse<null>> => {
    const res = await api.delete(`/favorite/${productId}`)
    return res.data
}