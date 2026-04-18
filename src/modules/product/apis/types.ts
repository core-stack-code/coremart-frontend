import type { PaginationType } from "@/types/common"

// type ProductListSortBy = "alphabetical" | "newest" | "price_asc" | "price_desc";

export type ProductListParams = {
    page?: number;
    limit?: number;

    size?: string[];
    color?: string[];
    material?: string[];
    brand?: string[];

    minPrice?: number;
    maxPrice?: number;

    sortBy?: string;
    search?: string;
}


export type ProductListItem = {
    id: string;
    name: string;
    slug: string;
    brand: {
        name: string;
        slug: string;
    } | null;
    description: string;
    thumbnail: {
        url: string;
        altText: string | null;
    } | null;
    price: number;
    isFavorite?: boolean;
    rating: number;
    totalReviews: number;
}

export type productListResponse = {
    products: ProductListItem[]
    pagination: PaginationType
}

export type NewArrivalsProductsResponse = ProductListItem[]

export type TopRatedProductsResponse = ProductListItem[]


// ----------------------------------------------------------------------------
interface Product {
    _id: string,
    name: string,
    slug: string,
    category: string,
    price: number,
    image: string
}


export interface Items {
    product: Product,
    quantity: number,
    itemTotal: number
}


export interface Filters {
    size?: string[],
    brand?: string[],
    type?: string[],
    style?: string[],
    price?: [number, number],
}

export interface brandItem {
    name: string,
    slug: string
}

export interface thumbnailItem {
    url: string,
    altText: string
}

export interface productItem {
    id: string,
    name: string,
    slug: string,
    brand: brandItem,
    description: string,
    thumbnail: thumbnailItem,
    price: number
    rating: number
    totalReviews: number,
    isFavorite: boolean,
}

export interface pagination {
    isNextPage: boolean,
    isPrevPage: boolean,
    limit: number,
    page: number,
    totalItems: number,
    totalPages: number
}

