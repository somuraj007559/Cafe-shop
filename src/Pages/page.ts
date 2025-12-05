export type Variant = { name: string; price: number };

export type MenuItem = {
  id: number;
  name: string;
  category: string;
  price: { cost: number; sale: number; discount?: number };
  variants: Variant[];
  available: boolean;
  hsn?: string;
  tax?: number;
};
