
type Attribute = {
    name: string,
    id: string
}

export type AttibutesResponse = {
    sizes: Array<Attribute & { type: string }>,
    colors: Attribute[],
    materials: Attribute[],
}

export type BrandItem = {
    name: string,
    slug: string,
    logoUrl: string | null,
}

export type BrandsResponse = BrandItem[]