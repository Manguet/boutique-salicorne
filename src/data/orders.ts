export interface OrderItem { slug: string; name: string; qty: number; price: number; variant?: string; }
export type OrderStatus = 'pending' | 'preparing' | 'shipped' | 'delivered' | 'cancelled';
export interface Order {
  id: string; date: string; customer: string; email: string;
  items: OrderItem[]; total: number; shipping: number;
  shippingMode: string; paymentMode: string; status: OrderStatus;
  address: string; city: string; zip: string;
  relayPoint?: string; promoCode?: string; promoDiscount?: number;
  trackingNumber?: string;
}

export const orders: Order[] = [
  { id: 'SAL-001423', date: '2026-05-10', customer: 'Sophie Martin', email: 'sophie.martin@email.fr',
    items: [{ slug: 'robe-lin-naturel', name: 'Robe Lin Naturel', qty: 1, price: 145, variant: 'M / Naturel' },
            { slug: 'boucles-ceramique-bleue', name: "Boucles d'Oreilles Céramique", qty: 1, price: 38, variant: 'Ardoise' }],
    total: 183, shipping: 0, shippingMode: 'Colissimo', paymentMode: 'Carte',
    status: 'shipped', address: '12 rue de la Paix', city: 'La Rochelle', zip: '17000',
    trackingNumber: '6A12345678901' },
  { id: 'SAL-001422', date: '2026-05-09', customer: 'Jean Dupont', email: 'j.dupont@mail.com',
    items: [{ slug: 'bol-tenmoku', name: 'Bol Tenmoku', qty: 2, price: 35, variant: 'Encre' },
            { slug: 'tasse-gres-blanc', name: 'Tasse Grès Blanc', qty: 2, price: 28, variant: 'Écru' }],
    total: 126, shipping: 6.5, shippingMode: 'Colissimo', paymentMode: 'PayPal',
    status: 'delivered', address: '8 allée des Flandres', city: 'Rochefort', zip: '17300' },
  { id: 'SAL-001421', date: '2026-05-08', customer: 'Claire Benoit', email: 'claire.b@gmail.com',
    items: [{ slug: 'sac-cuir-naturel', name: 'Sac Cuir Naturel', qty: 1, price: 185, variant: 'Terracotta' }],
    total: 185, shipping: 0, shippingMode: 'Chronopost', paymentMode: 'Carte',
    status: 'preparing', address: '3 impasse du Moulin', city: 'Saintes', zip: '17100' },
  { id: 'SAL-001420', date: '2026-05-07', customer: 'Marc Leroy', email: 'marc.leroy@pro.fr',
    items: [{ slug: 'vase-gres-sigille', name: 'Vase Grès Sigillé', qty: 1, price: 78 },
            { slug: 'bougie-cire-abeille', name: "Bougie Cire d'Abeille", qty: 2, price: 32 }],
    total: 142, shipping: 0, shippingMode: 'Mondial Relay', paymentMode: 'Carte',
    status: 'delivered', address: 'Point relais Tabac Presse', city: 'Rochefort', zip: '17300',
    relayPoint: 'relay-001', promoCode: 'SALI10', promoDiscount: 14.2 },
  { id: 'SAL-001419', date: '2026-05-06', customer: 'Isabelle Moreau', email: 'isa.moreau@gmail.com',
    items: [{ slug: 'collier-minimaliste-or', name: 'Collier Minimaliste Doré', qty: 1, price: 68 },
            { slug: 'bracelet-cuir-tresse', name: 'Bracelet Cuir Tressé', qty: 1, price: 52, variant: 'S / Naturel' }],
    total: 120, shipping: 6.5, shippingMode: 'Colissimo', paymentMode: 'Virement',
    status: 'shipped', address: '27 rue Victor Hugo', city: 'Royan', zip: '17200', trackingNumber: '6A98765432109' },
  { id: 'SAL-001418', date: '2026-05-04', customer: 'Thomas Bernard', email: 't.bernard@outlook.fr',
    items: [{ slug: 'pantalon-large-chanvre', name: 'Pantalon Large Chanvre', qty: 1, price: 115, variant: 'L / Encre' },
            { slug: 'blouse-coton-bio', name: 'Blouse Coton Bio', qty: 1, price: 89, variant: 'M / Écru' }],
    total: 204, shipping: 0, shippingMode: 'Colissimo', paymentMode: 'Carte',
    status: 'delivered', address: '15 boulevard de la Mer', city: 'Fouras', zip: '17450' },
  { id: 'SAL-001417', date: '2026-05-02', customer: 'Anne Petit', email: 'anne.petit@free.fr',
    items: [{ slug: 'carnet-couverture-cuir', name: 'Carnet Couverture Cuir', qty: 2, price: 42, variant: 'Naturel' },
            { slug: 'set-cartes-botaniques', name: 'Set de Cartes Botaniques', qty: 1, price: 25 }],
    total: 109, shipping: 6.5, shippingMode: 'Colissimo', paymentMode: 'PayPal',
    status: 'pending', address: '4 rue des Lilas', city: 'Surgères', zip: '17700' },
  { id: 'SAL-001416', date: '2026-04-30', customer: 'Lucas Simon', email: 'lucas.simon@gmail.com',
    items: [{ slug: 'veste-laine-bouillie', name: 'Veste Laine Bouillie', qty: 1, price: 195, variant: 'M / Encre' }],
    total: 195, shipping: 0, shippingMode: 'Colissimo', paymentMode: 'Carte',
    status: 'delivered', address: '9 rue du Château', city: 'La Rochelle', zip: '17000' },
];
