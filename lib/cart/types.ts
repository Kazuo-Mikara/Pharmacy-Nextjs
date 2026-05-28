export type CartItem = {
  medicineId: string;
  brandName: string;
  packingSize: string;
  price: number;
  quantity: number;
  imageName: string | null;
  category: string | null;
  maxOrderQty: number;
  stockAvailable: number;
};

export type CheckoutCustomer = {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  orderNotes: string;
  paymentMethod: string;
};

export type OrderLineItem = {
  medicineId: string;
  brandName: string;
  packingSize: string;
  price: number;
  quantity: number;
  lineTotal: number;
  imageName: string | null;
};

export type PlacedOrder = {
  id: string;
  orderNumber: string;
  orderStatus: string;
  totalPrice: number;
  totalProducts: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string | null;
  customerAddress: string;
  paymentMethod: string | null;
  createdAt: string;
  items: OrderLineItem[];
};
