export interface Subcategory {
  id: string;
  name: string;
  slug: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  subcategories: Subcategory[];
}

export const categories: Category[] = [
  {
    id: 'bijoux',
    name: 'Bijoux',
    slug: 'bijoux',
    description: 'Bijoux artisanaux en résine, ambre, céramique et cuir',
    subcategories: [
      { id: 'bagues', name: 'Bagues', slug: 'bagues' },
      { id: 'colliers', name: 'Colliers', slug: 'colliers' },
      { id: 'bracelets', name: 'Bracelets', slug: 'bracelets' },
      { id: 'boucles', name: "Boucles d'oreilles", slug: 'boucles-oreilles' },
    ],
  },
  {
    id: 'vetements',
    name: 'Vêtements',
    slug: 'vetements',
    description: 'Pièces de mode artisanales en lin, coton bio et laine',
    subcategories: [
      { id: 'robes', name: 'Robes', slug: 'robes' },
      { id: 'hauts', name: 'Hauts & Blouses', slug: 'hauts' },
      { id: 'pantalons', name: 'Pantalons', slug: 'pantalons' },
      { id: 'vestes', name: 'Vestes & Manteaux', slug: 'vestes' },
    ],
  },
  {
    id: 'ceramiques',
    name: 'Céramiques',
    slug: 'ceramiques',
    description: 'Céramiques tournées main, grès et faïence',
    subcategories: [
      { id: 'vases', name: 'Vases', slug: 'vases' },
      { id: 'bols', name: 'Bols & Tasses', slug: 'bols-tasses' },
      { id: 'assiettes', name: 'Assiettes', slug: 'assiettes' },
      { id: 'deco', name: 'Déco', slug: 'deco-ceramique' },
    ],
  },
  {
    id: 'accessoires',
    name: 'Accessoires',
    slug: 'accessoires',
    description: 'Sacs, ceintures et accessoires en cuir naturel',
    subcategories: [
      { id: 'sacs', name: 'Sacs', slug: 'sacs' },
      { id: 'ceintures', name: 'Ceintures', slug: 'ceintures' },
      { id: 'chapeaux', name: 'Chapeaux', slug: 'chapeaux' },
      { id: 'echarpes', name: 'Écharpes', slug: 'echarpes' },
    ],
  },
  {
    id: 'maison',
    name: 'Maison',
    slug: 'maison',
    description: 'Objets de décoration et textiles pour la maison',
    subcategories: [
      { id: 'coussins', name: 'Coussins', slug: 'coussins' },
      { id: 'plaids', name: 'Plaids', slug: 'plaids' },
      { id: 'bougies', name: 'Bougies', slug: 'bougies' },
    ],
  },
  {
    id: 'papeterie',
    name: 'Papeterie',
    slug: 'papeterie',
    description: 'Carnets artisanaux et illustrations originales',
    subcategories: [
      { id: 'carnets', name: 'Carnets', slug: 'carnets' },
      { id: 'illustrations', name: 'Illustrations', slug: 'illustrations' },
    ],
  },
  {
    id: 'soins',
    name: 'Soins',
    slug: 'soins',
    description: 'Savons artisanaux et soins naturels',
    subcategories: [
      { id: 'savons', name: 'Savons', slug: 'savons' },
      { id: 'cosmetiques', name: 'Cosmétiques', slug: 'cosmetiques' },
    ],
  },
];
