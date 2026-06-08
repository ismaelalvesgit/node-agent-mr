export enum OrderStatus {
  PENDING = 'PENDING',
  CANCELED = 'CANCELED',
  INVOICED = 'INVOICED',
}

export interface OrderItem {
  productId: string;
  quantity: number;
  stock: number;
  price: number;
}

export interface Order {
  id: string;
  status: OrderStatus;
  items: OrderItem[];
}
