
export interface Product {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
  status: 'in-stock' | 'on-order';
}
