export interface Product {
  _id?: string;
  name: string;
  price: number;
  desc: string;
  stock: number;
  images: string[];
  category: string;
  brand: string;
  size: string[];
  colors: string[];
  reviews?: number;
  externalLink?: string;
}
