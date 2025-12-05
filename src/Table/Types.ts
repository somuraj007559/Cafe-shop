export interface Table {
  id: number;
  number: string;
  seats: number;
  status: "available" | "occupied" | "reserved";
}

export interface OrderItem {
  id: string;
  name: string;
  qty: number;
  price: number;
}

export type TableOrders = Record<number, OrderItem[]>;
