export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  thumbnail: string;
  image: string;
  images: string[];
  category: string;
  stock: number;
  discountPercentage: number;
}

export interface CartItem extends Product {
  quantity: number;
}
