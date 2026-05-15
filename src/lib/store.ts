// Types uniquement — le runtime est dans Layout.astro (script is:inline)
export interface CartItem {
  slug: string; name: string; price: number;
  qty: number; variant?: string; artType?: string;
}
export interface Order {
  id: string; date: string; items: CartItem[];
  customer: { name: string; email: string; phone: string };
  address: { street: string; city: string; zip: string };
  shipping: { mode: string; price: number; relayPointId?: string };
  payment: { mode: string };
  subtotal: number; total: number;
  promoCode?: string; promoDiscount?: number;
  status: 'pending' | 'preparing' | 'shipped' | 'delivered';
}
export interface Review {
  productSlug: string; author: string; rating: number;
  comment: string; date: string; approved: boolean;
}
export interface Message { role: 'bot' | 'user'; text: string; ts: number; }
