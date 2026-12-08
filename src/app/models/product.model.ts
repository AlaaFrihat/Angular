export interface ProductDimensions {
  width: number;
  height: number;
  depth: number;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  category: string;
  thumbnail: string;
  images?: string[];
  weight?: number;
  dimensions?: ProductDimensions;
  warrantyInformation?: string;
  shippingInformation?: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface UpdateProductRequest {
  title: string;
  description: string;
  price: number;
  brand: string;
  category: string;
  stock: number;
  discountPercentage: number;
  thumbnail: string;
}

export interface UpdatedProductResponse extends Product {
  modifiedOn?: string;
}

export interface DeletedProductResponse extends Product {
  isDeleted: boolean;
  deletedOn: string;
}