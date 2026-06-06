export interface IProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  stock: number;
  thumbnail: string;
  images: string[];
}

export interface IProductsResponse {
  products: IProduct[];
  total: number;
}