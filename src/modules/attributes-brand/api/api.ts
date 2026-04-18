import api from "@/lib/axios";
import type { ApiResponse } from "@/lib/axios/types";
import type { AttibutesResponse, BrandsResponse } from "./types";

export const getAttributes = async (): Promise<ApiResponse<AttibutesResponse>> => {
    const res = await api.get("/catalog/attributes");
    return res.data;
}

export const getBrands = async (): Promise<ApiResponse<BrandsResponse>> => {
    const res = await api.get("/catalog/brand");
    return res.data;
}