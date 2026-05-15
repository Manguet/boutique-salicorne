export interface StoreSettings {
  name: string; tagline: string; email: string; phone: string;
  address: string; city: string; zip: string;
  timezone: string; currency: string; dateFormat: string;
  social: { instagram: string; facebook: string; pinterest: string; tiktok: string };
  shipping: { freeThreshold: number; colissimo: number; chronopost: number; mondialRelay: number; };
  catalog: { productsPerPage: number; defaultSort: string; stockWarningThreshold: number; };
  vat: number;
  topbar: { text: string; color: string; active: boolean };
}

export const defaultSettings: StoreSettings = {
  name: 'Boutique Salicorne', tagline: 'Créations artisanales · Rochefort',
  email: 'contact@salicorne-boutique.fr', phone: '05 46 XX XX XX',
  address: '12 rue de l\'Arsenal', city: 'Rochefort', zip: '17300',
  timezone: 'Europe/Paris', currency: 'EUR', dateFormat: 'DD/MM/YYYY',
  social: { instagram: 'https://instagram.com/salicorne_atelier', facebook: '', pinterest: '', tiktok: '' },
  shipping: { freeThreshold: 80, colissimo: 6.5, chronopost: 14, mondialRelay: 4.5 },
  catalog: { productsPerPage: 24, defaultSort: 'newest', stockWarningThreshold: 3 },
  vat: 20,
  topbar: { text: 'Livraison offerte dès 80 € · Retours 30 jours · Fait à Rochefort', color: '#E63B1E', active: true },
};
