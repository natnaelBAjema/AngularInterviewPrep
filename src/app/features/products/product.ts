export interface Product {
    id:string,
    title:string,
    description:string,
    category:string,
    price:number,
    stock:number,
     tags:string[],
    rating:number,
    sku:string,
    brand:string,
    weight:number,
    dimensions:Dimensions,
    thumbnail:string,
    images:string[],
    reviews:Reviews[]
    returnPolicy:string,
    minimumOrderQuantity:number,
    meta:Meta
}

export interface Reviews{
  rating:number,
  comment:string,
  date:string,
  reviewerName:string
  reviewerEmail:string
}
export interface Meta {
  createdAt: string;
  updatedAt: string;
  barcode: number;
  qrCode: string;
}
export interface Dimensions {
  depth: number;
  width: number;
  height: number;
}

export interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
