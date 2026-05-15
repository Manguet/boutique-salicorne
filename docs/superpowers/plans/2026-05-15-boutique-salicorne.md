# Boutique Salicorne — Plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Créer un démo e-commerce artisanal complet (Boutique Salicorne) pour le portfolio Velliane, avec catalogue, checkout, chatbot, et admin avancé, entièrement simulé via localStorage.

**Architecture:** Astro 5 statique + CSS vanilla + JS vanilla. Données hardcodées dans `src/data/`. Simulation dynamique via `localStorage` centralisé (`window.SaliStore`). `define:vars` injecte les données statiques dans les scripts inline. Zéro backend, zéro framework front.

**Tech Stack:** Astro 5, CSS vanilla, JS vanilla ES2022, localStorage, Google Fonts (Syne 800 + Plus Jakarta Sans), Netlify (NODE_VERSION=22)

**Spec de référence:** `docs/superpowers/specs/2026-05-15-boutique-salicorne-design.md`

---

## Arborescence cible

```
src/
  data/            products.ts  categories.ts  blog.ts  orders.ts
                   customers.ts  attributes.ts  relayPoints.ts  settings.ts
  components/
    layout/        Layout.astro  Topbar.astro  Nav.astro  Footer.astro  DemoBanner.astro
    home/          BentoHero.astro  Marquee.astro  FeaturedProducts.astro  BlogPreview.astro
    catalogue/     ProductCard.astro  FilterSidebar.astro  SortBar.astro  ProductGrid.astro
    product/       ProductGallery.astro  ProductInfo.astro  VariantSelector.astro  ReviewsSection.astro
    checkout/      CartSummary.astro  CheckoutForm.astro
    blog/          ArticleCard.astro  ArticleBody.astro
    ui/            Chatbot.astro  Badge.astro  Button.astro
  lib/             store.ts  utils.ts
  styles/          tokens.css  global.css
  pages/           index.astro  catalogue.astro  produits/[slug].astro  panier.astro
                   commande.astro  commande/confirmation.astro  atelier.astro
                   blog/index.astro  blog/[slug].astro  contact.astro
                   mentions-legales.astro  cgv.astro  cgu.astro
                   admin-login.astro  admin.astro
netlify.toml
```

---

### Task 1 : Initialisation projet Astro 5

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `netlify.toml`
- Create: `src/pages/index.astro` (placeholder)
- Create: `public/.gitkeep`

- [ ] **Step 1 : Créer package.json**

```json
{
  "name": "boutique-salicorne",
  "type": "module",
  "version": "0.0.1",
  "private": true,
  "scripts": {
    "dev": "astro dev",
    "start": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro"
  },
  "dependencies": {
    "astro": "^5.0.0"
  }
}
```

- [ ] **Step 2 : Créer astro.config.mjs**

```js
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://boutique-salicorne.netlify.app',
});
```

- [ ] **Step 3 : Créer tsconfig.json**

```json
{
  "extends": "astro/tsconfigs/base",
  "compilerOptions": {
    "strictNullChecks": true
  }
}
```

- [ ] **Step 4 : Créer netlify.toml**

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"
```

- [ ] **Step 5 : Créer src/pages/index.astro (placeholder)**

```astro
---
---
<html lang="fr">
  <head><meta charset="utf-8"><title>Boutique Salicorne</title></head>
  <body><h1>Boutique Salicorne — coming soon</h1></body>
</html>
```

- [ ] **Step 6 : Créer public/.gitkeep**

```bash
touch /var/www/boutique-salicorne/public/.gitkeep
```

- [ ] **Step 7 : Installer les dépendances**

Run: `cd /var/www/boutique-salicorne && npm install`
Expected: `node_modules/` créé, exit 0

- [ ] **Step 8 : Vérifier le build**

Run: `npm run build`
Expected: `dist/index.html` créé, exit 0

- [ ] **Step 9 : Commit**

```bash
git add package.json package-lock.json astro.config.mjs tsconfig.json netlify.toml public/ src/
git commit -m "feat: initialiser projet Astro 5 boutique-salicorne"
```

---

### Task 2 : Design tokens + styles globaux

**Files:**
- Create: `src/styles/tokens.css`
- Create: `src/styles/global.css`

- [ ] **Step 1 : Créer src/styles/tokens.css**

```css
:root {
  /* Couleurs */
  --rouge:  #E63B1E;
  --rouge2: #C22D12;
  --blanc:  #FFFFFF;
  --fond:   #F7F7F5;
  --encre:  #0A0A0A;
  --encre2: #2A2822;
  --gris1:  #F0F0EE;
  --gris2:  #DEDEDD;
  --gris3:  #9A9A96;
  --vert:   #1E4A32;

  /* Typographie */
  --font-display: 'Syne', system-ui, sans-serif;
  --font-body:    'Plus Jakarta Sans', system-ui, sans-serif;

  /* Transitions */
  --ease:     cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);

  /* Bordures */
  --border:       2px solid var(--encre);
  --border-light: 1px solid var(--gris2);
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;

  /* Ombres brutalist */
  --shadow-sm:        2px 2px 0 var(--encre);
  --shadow-brutalist: 4px 4px 0 var(--encre);
  --shadow-lg:        8px 8px 0 var(--encre);
  --shadow-rouge:     4px 4px 0 var(--rouge);

  /* Espacements */
  --space-xs:  4px;
  --space-sm:  8px;
  --space-md:  16px;
  --space-lg:  24px;
  --space-xl:  40px;
  --space-2xl: 64px;
  --space-3xl: 96px;

  /* Conteneur */
  --container:    1200px;
  --container-sm: 800px;
}
```

- [ ] **Step 2 : Créer src/styles/global.css**

```css
@import './tokens.css';

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html {
  font-family: var(--font-body);
  font-size: 16px;
  scroll-behavior: smooth;
  scroll-padding-top: 96px;
  background: var(--fond);
  color: var(--encre);
}

body { min-height: 100vh; overflow-x: hidden; }

img, svg { display: block; max-width: 100%; }
a { color: inherit; text-decoration: none; }
button { font-family: var(--font-body); cursor: pointer; border: none; background: none; }
input, textarea, select { font-family: var(--font-body); }

/* Typographie */
h1, h2, h3, h4, h5, h6 { font-family: var(--font-display); font-weight: 800; line-height: 1.1; }
h1 { font-size: clamp(2.5rem, 6vw, 5rem); }
h2 { font-size: clamp(1.8rem, 4vw, 3rem); }
h3 { font-size: clamp(1.2rem, 2.5vw, 1.8rem); }
p  { line-height: 1.65; color: var(--encre2); }

/* Conteneur */
.container { max-width: var(--container); margin: 0 auto; padding: 0 var(--space-xl); }
.container-sm { max-width: var(--container-sm); margin: 0 auto; padding: 0 var(--space-xl); }

/* Boutons */
.btn {
  display: inline-flex; align-items: center; gap: var(--space-sm);
  padding: 12px 24px; font-family: var(--font-display); font-weight: 700;
  font-size: 0.9rem; letter-spacing: 0.05em; text-transform: uppercase;
  border: var(--border); transition: all 0.15s var(--ease);
  cursor: pointer;
}
.btn-primary {
  background: var(--encre); color: var(--blanc);
  box-shadow: var(--shadow-brutalist);
}
.btn-primary:hover { background: var(--rouge); box-shadow: var(--shadow-rouge); transform: translate(-2px,-2px); }
.btn-outline {
  background: transparent; color: var(--encre);
  box-shadow: var(--shadow-brutalist);
}
.btn-outline:hover { background: var(--gris1); transform: translate(-2px,-2px); }
.btn-rouge {
  background: var(--rouge); color: var(--blanc);
  box-shadow: var(--shadow-rouge);
}
.btn-rouge:hover { background: var(--rouge2); transform: translate(-2px,-2px); }

/* Badge */
.badge {
  display: inline-block; padding: 2px 8px; font-size: 0.7rem;
  font-family: var(--font-display); font-weight: 700; text-transform: uppercase;
  letter-spacing: 0.08em; border: 1px solid var(--encre);
}
.badge-rouge  { background: var(--rouge);  color: var(--blanc); border-color: var(--rouge); }
.badge-vert   { background: var(--vert);   color: var(--blanc); border-color: var(--vert); }
.badge-encre  { background: var(--encre);  color: var(--blanc); }

/* Animations */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes marquee-scroll {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.fade-up { animation: fadeUp 0.6s var(--ease) both; }

/* Spinner */
@keyframes spin { to { transform: rotate(360deg); } }
.spinner {
  width: 20px; height: 20px; border: 2px solid var(--gris2);
  border-top-color: var(--encre); border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
```

- [ ] **Step 3 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0 (les CSS ne sont pas encore importés, pas d'erreur)

- [ ] **Step 4 : Commit**

```bash
git add src/styles/
git commit -m "feat: ajouter design tokens et styles globaux"
```

---

### Task 3 : Couche de données — produits et catégories

**Files:**
- Create: `src/data/categories.ts`
- Create: `src/data/attributes.ts`
- Create: `src/data/products.ts`

- [ ] **Step 1 : Créer src/data/categories.ts**

```typescript
export interface Subcategory { id: string; name: string; slug: string; }
export interface Category {
  id: string; name: string; slug: string;
  description: string; subcategories: Subcategory[];
}

export const categories: Category[] = [
  { id: 'bijoux', name: 'Bijoux', slug: 'bijoux',
    description: 'Bijoux artisanaux en résine, ambre, céramique et cuir',
    subcategories: [
      { id: 'bagues', name: 'Bagues', slug: 'bagues' },
      { id: 'colliers', name: 'Colliers', slug: 'colliers' },
      { id: 'bracelets', name: 'Bracelets', slug: 'bracelets' },
      { id: 'boucles', name: "Boucles d'oreilles", slug: 'boucles-oreilles' },
    ],
  },
  { id: 'vetements', name: 'Vêtements', slug: 'vetements',
    description: 'Pièces de mode artisanales en lin, coton bio et laine',
    subcategories: [
      { id: 'robes', name: 'Robes', slug: 'robes' },
      { id: 'hauts', name: 'Hauts & Blouses', slug: 'hauts' },
      { id: 'pantalons', name: 'Pantalons', slug: 'pantalons' },
      { id: 'vestes', name: 'Vestes & Manteaux', slug: 'vestes' },
    ],
  },
  { id: 'ceramiques', name: 'Céramiques', slug: 'ceramiques',
    description: 'Céramiques tournées main, grès et faïence',
    subcategories: [
      { id: 'vases', name: 'Vases', slug: 'vases' },
      { id: 'bols', name: 'Bols & Tasses', slug: 'bols-tasses' },
      { id: 'assiettes', name: 'Assiettes', slug: 'assiettes' },
      { id: 'deco', name: 'Déco', slug: 'deco-ceramique' },
    ],
  },
  { id: 'accessoires', name: 'Accessoires', slug: 'accessoires',
    description: 'Sacs, ceintures et accessoires en cuir naturel',
    subcategories: [
      { id: 'sacs', name: 'Sacs', slug: 'sacs' },
      { id: 'ceintures', name: 'Ceintures', slug: 'ceintures' },
      { id: 'chapeaux', name: 'Chapeaux', slug: 'chapeaux' },
      { id: 'echarpes', name: 'Écharpes', slug: 'echarpes' },
    ],
  },
  { id: 'maison', name: 'Maison', slug: 'maison',
    description: 'Objets de décoration et textiles pour la maison',
    subcategories: [
      { id: 'coussins', name: 'Coussins', slug: 'coussins' },
      { id: 'plaids', name: 'Plaids', slug: 'plaids' },
      { id: 'bougies', name: 'Bougies', slug: 'bougies' },
    ],
  },
  { id: 'papeterie', name: 'Papeterie', slug: 'papeterie',
    description: 'Carnets artisanaux et illustrations originales',
    subcategories: [
      { id: 'carnets', name: 'Carnets', slug: 'carnets' },
      { id: 'illustrations', name: 'Illustrations', slug: 'illustrations' },
    ],
  },
  { id: 'soins', name: 'Soins', slug: 'soins',
    description: 'Savons artisanaux et soins naturels',
    subcategories: [
      { id: 'savons', name: 'Savons', slug: 'savons' },
      { id: 'cosmetiques', name: 'Cosmétiques', slug: 'cosmetiques' },
    ],
  },
];
```

- [ ] **Step 2 : Créer src/data/attributes.ts**

```typescript
export interface AttributeValue {
  id: string; label: string; hex?: string;
}
export interface Attribute {
  id: string; name: string;
  type: 'text-button' | 'swatch' | 'select';
  values: AttributeValue[];
}

export const attributes: Attribute[] = [
  { id: 'taille', name: 'Taille', type: 'text-button',
    values: [
      { id: 'xs', label: 'XS' }, { id: 's', label: 'S' },
      { id: 'm', label: 'M' },   { id: 'l', label: 'L' },
      { id: 'xl', label: 'XL' }, { id: 'xxl', label: 'XXL' },
    ],
  },
  { id: 'couleur', name: 'Couleur', type: 'swatch',
    values: [
      { id: 'naturel',  label: 'Naturel',    hex: '#D4C5A9' },
      { id: 'encre',    label: 'Encre',      hex: '#1A1A1A' },
      { id: 'rouge',    label: 'Vermillon',  hex: '#E63B1E' },
      { id: 'vert',     label: 'Forêt',      hex: '#1E4A32' },
      { id: 'ecru',     label: 'Écru',       hex: '#F5F0E8' },
      { id: 'terracotta', label: 'Terracotta', hex: '#C4622D' },
      { id: 'ardoise',  label: 'Ardoise',    hex: '#5A6475' },
      { id: 'ambre',    label: 'Ambre',      hex: '#D4860B' },
    ],
  },
  { id: 'matiere', name: 'Matière', type: 'select',
    values: [
      { id: 'lin',     label: 'Lin' },
      { id: 'coton',   label: 'Coton bio' },
      { id: 'laine',   label: 'Laine' },
      { id: 'chanvre', label: 'Chanvre' },
      { id: 'cuir',    label: 'Cuir naturel' },
      { id: 'resine',  label: 'Résine' },
      { id: 'gres',    label: 'Grès' },
      { id: 'faience', label: 'Faïence' },
      { id: 'paille',  label: 'Paille tressée' },
    ],
  },
  { id: 'finition', name: 'Finition', type: 'text-button',
    values: [
      { id: 'mat',    label: 'Mat' },
      { id: 'brille', label: 'Brillant' },
      { id: 'satiné', label: 'Satiné' },
      { id: 'brut',   label: 'Brut' },
    ],
  },
];
```

- [ ] **Step 3 : Créer src/data/products.ts**

```typescript
export interface ProductVariant {
  sizes?: string[]; colors?: string[]; materials?: string[];
}
export interface Product {
  id: string; slug: string; name: string;
  categoryId: string; subcategoryId: string;
  price: number; comparePrice?: number;
  description: string; shortDescription: string;
  sku: string; stock: number; stockAlert: number;
  status: 'published' | 'draft' | 'out_of_stock';
  isNew?: boolean; isExclusive?: boolean;
  tags: string[];
  variants: ProductVariant;
  weight: number;
  rating: number; reviewCount: number;
  artType: string; // CSS art type identifier
}

export const products: Product[] = [
  // --- BIJOUX ---
  {
    id: 'p01', slug: 'bague-resine-ambre', name: 'Bague Résine Ambre',
    categoryId: 'bijoux', subcategoryId: 'bagues',
    price: 45, description: 'Bague en résine époxy avec inclusion d\'ambre naturel de la Baltique. Chaque pièce est unique, coulée à la main dans notre atelier rochefortais. La résine crée un effet de profondeur saisissant, révélant les inclusions végétales préservées depuis des millions d\'années.',
    shortDescription: 'Résine époxy avec ambre naturel de la Baltique, pièce unique.',
    sku: 'BIJ-BAG-001', stock: 8, stockAlert: 3,
    status: 'published', isNew: true,
    tags: ['bijoux', 'bague', 'résine', 'ambre', 'fait-main'],
    variants: { sizes: ['50', '52', '54', '56', '58'], colors: ['ambre', 'naturel'] },
    weight: 12, rating: 4.8, reviewCount: 14, artType: 'ring',
  },
  {
    id: 'p02', slug: 'collier-minimaliste-or', name: 'Collier Minimaliste Doré',
    categoryId: 'bijoux', subcategoryId: 'colliers',
    price: 68, description: 'Collier fin en laiton doré à l\'or fin 24k, pendentif géométrique découpé à la main. La chaîne ajustable de 40 à 46 cm s\'adapte à toutes les morphologies. Traitement anti-ternissement pour une durabilité maximale.',
    shortDescription: 'Laiton doré 24k, pendentif géométrique fait main.',
    sku: 'BIJ-COL-001', stock: 12, stockAlert: 4,
    status: 'published',
    tags: ['bijoux', 'collier', 'doré', 'minimaliste'],
    variants: { colors: ['ambre', 'ardoise'] },
    weight: 8, rating: 4.9, reviewCount: 23, artType: 'necklace',
  },
  {
    id: 'p03', slug: 'boucles-ceramique-bleue', name: "Boucles d'Oreilles Céramique",
    categoryId: 'bijoux', subcategoryId: 'boucles',
    price: 38, comparePrice: 48,
    description: "Boucles d'oreilles en céramique émaillée bleue nuit, tournées et peintes à la main. Monture en argent 925. Légèreté exceptionnelle (2g chacune) pour un port quotidien confortable.",
    shortDescription: "Céramique émaillée bleue nuit, monture argent 925.",
    sku: 'BIJ-BOU-001', stock: 6, stockAlert: 2,
    status: 'published', isExclusive: true,
    tags: ['bijoux', 'boucles', 'céramique', 'émaillé'],
    variants: { colors: ['ardoise', 'vert', 'terracotta'] },
    weight: 6, rating: 4.7, reviewCount: 9, artType: 'earrings',
  },
  {
    id: 'p04', slug: 'bracelet-cuir-tresse', name: 'Bracelet Cuir Tressé',
    categoryId: 'bijoux', subcategoryId: 'bracelets',
    price: 52, description: 'Bracelet en cuir végétal tressé main, fermeture bouton pression en laiton. Cuir tanné naturellement au Portugal, sans produits chimiques nocifs. Patine naturelle garantie au fil du temps.',
    shortDescription: 'Cuir végétal tressé main, fermeture laiton.',
    sku: 'BIJ-BRA-001', stock: 15, stockAlert: 5,
    status: 'published',
    tags: ['bijoux', 'bracelet', 'cuir', 'tressé'],
    variants: { sizes: ['S', 'M', 'L'], colors: ['naturel', 'encre', 'terracotta'] },
    weight: 18, rating: 4.6, reviewCount: 31, artType: 'bracelet',
  },
  // --- VÊTEMENTS ---
  {
    id: 'p05', slug: 'robe-lin-naturel', name: 'Robe Lin Naturel',
    categoryId: 'vetements', subcategoryId: 'robes',
    price: 145, description: 'Robe midi en lin lavé certifié OEKO-TEX, coupe légèrement trapèze. Finitions soignées au point invisible. Le lin lavé offre une texture douce et un tombé parfait dès le premier port, sans la raideur du lin brut.',
    shortDescription: 'Lin lavé OEKO-TEX, coupe trapèze midi.',
    sku: 'VET-ROB-001', stock: 9, stockAlert: 3,
    status: 'published', isNew: true,
    tags: ['vêtements', 'robe', 'lin', 'naturel', 'éco'],
    variants: { sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['naturel', 'encre', 'terracotta'] },
    weight: 320, rating: 4.9, reviewCount: 42, artType: 'dress',
  },
  {
    id: 'p06', slug: 'blouse-coton-bio', name: 'Blouse Coton Bio',
    categoryId: 'vetements', subcategoryId: 'hauts',
    price: 89, description: 'Blouse ample en coton biologique certifié GOTS, manches ballon et col Claudine brodé main. Chaque col porte une broderie différente, garantissant le caractère unique de chaque pièce.',
    shortDescription: 'Coton bio GOTS, col Claudine brodé main.',
    sku: 'VET-BLO-001', stock: 14, stockAlert: 4,
    status: 'published',
    tags: ['vêtements', 'blouse', 'coton', 'bio', 'brodé'],
    variants: { sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['ecru', 'naturel', 'ardoise'] },
    weight: 180, rating: 4.8, reviewCount: 28, artType: 'blouse',
  },
  {
    id: 'p07', slug: 'pantalon-large-chanvre', name: 'Pantalon Large Chanvre',
    categoryId: 'vetements', subcategoryId: 'pantalons',
    price: 115, description: 'Pantalon palazzo en chanvre et coton bio (60/40), taille élastiquée avec cordon. La fibre de chanvre est naturellement antibactérienne et résistante, idéale pour un usage quotidien intensif.',
    shortDescription: 'Chanvre/coton bio, taille élastiquée, coupe palazzo.',
    sku: 'VET-PAN-001', stock: 11, stockAlert: 3,
    status: 'published',
    tags: ['vêtements', 'pantalon', 'chanvre', 'large'],
    variants: { sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['naturel', 'encre', 'vert'] },
    weight: 280, rating: 4.7, reviewCount: 19, artType: 'trousers',
  },
  {
    id: 'p08', slug: 'veste-laine-bouillie', name: 'Veste Laine Bouillie',
    categoryId: 'vetements', subcategoryId: 'vestes',
    price: 195, comparePrice: 240,
    description: 'Veste structurée en laine bouillie mérinos 100%, doublure soie naturelle. La laine bouillie offre une isolation thermique remarquable tout en restant légère et imperméable aux petites pluies.',
    shortDescription: 'Laine bouillie mérinos, doublure soie naturelle.',
    sku: 'VET-VES-001', stock: 5, stockAlert: 2,
    status: 'published', isExclusive: true,
    tags: ['vêtements', 'veste', 'laine', 'mérinos', 'hiver'],
    variants: { sizes: ['S', 'M', 'L', 'XL'], colors: ['encre', 'vert', 'naturel'] },
    weight: 480, rating: 4.9, reviewCount: 11, artType: 'jacket',
  },
  // --- CÉRAMIQUES ---
  {
    id: 'p09', slug: 'vase-gres-sigille', name: 'Vase Grès Sigillé',
    categoryId: 'ceramiques', subcategoryId: 'vases',
    price: 78, description: 'Vase en grès chamotté tourné et sigillé, cuisson au four à bois. La sigillation crée une surface satiné caractéristique aux reflets changeants selon la lumière. H.22cm, Ø12cm.',
    shortDescription: 'Grès chamotté tourné main, cuisson four à bois.',
    sku: 'CER-VAS-001', stock: 7, stockAlert: 2,
    status: 'published',
    tags: ['céramique', 'vase', 'grès', 'tourné'],
    variants: { colors: ['naturel', 'encre', 'terracotta'], finitions: ['mat', 'satiné'] },
    weight: 680, rating: 4.8, reviewCount: 16, artType: 'vase',
  },
  {
    id: 'p10', slug: 'bol-tenmoku', name: 'Bol Tenmoku',
    categoryId: 'ceramiques', subcategoryId: 'bols-tasses',
    price: 35, description: 'Bol en grès tourné main, émaillé tenmoku (émail fer brun-noir aux reflets cuivrés). Parfait pour le café, le thé ou comme bol à dessert. Passe au lave-vaisselle (programme délicat).',
    shortDescription: 'Grès tourné main, émail tenmoku aux reflets cuivrés.',
    sku: 'CER-BOL-001', stock: 22, stockAlert: 6,
    status: 'published', isNew: true,
    tags: ['céramique', 'bol', 'grès', 'tenmoku'],
    variants: { colors: ['encre', 'terracotta', 'ardoise'] },
    weight: 280, rating: 4.7, reviewCount: 38, artType: 'bowl',
  },
  {
    id: 'p11', slug: 'tasse-gres-blanc', name: 'Tasse Grès Blanc',
    categoryId: 'ceramiques', subcategoryId: 'bols-tasses',
    price: 28, description: 'Tasse à café en grès blanc porcelainé, anse gauchie main. Contenance 200ml. L\'émail blanc mat met en valeur les légères variations de texture du grès, signature de l\'artisanat tourné main.',
    shortDescription: 'Grès blanc porcelainé, anse gauchie main, 200ml.',
    sku: 'CER-TAS-001', stock: 18, stockAlert: 6,
    status: 'published',
    tags: ['céramique', 'tasse', 'café', 'grès'],
    variants: { colors: ['ecru', 'naturel', 'ardoise'] },
    weight: 220, rating: 4.9, reviewCount: 54, artType: 'cup',
  },
  {
    id: 'p12', slug: 'assiette-faience-peinte', name: 'Assiette Faïence Peinte',
    categoryId: 'ceramiques', subcategoryId: 'assiettes',
    price: 65, comparePrice: 80,
    description: 'Assiette plate en faïence peinte main à l\'oxyde de cobalt, motif botanique inspiré des côtes charentaises. Ø27cm. Chaque assiette porte un décor légèrement différent.',
    shortDescription: 'Faïence peinte main, motif botanique côtes charentaises.',
    sku: 'CER-ASS-001', stock: 4, stockAlert: 2,
    status: 'published', isExclusive: true,
    tags: ['céramique', 'assiette', 'faïence', 'peint', 'botanique'],
    variants: { colors: ['naturel', 'ardoise'] },
    weight: 480, rating: 4.8, reviewCount: 7, artType: 'plate',
  },
  // --- ACCESSOIRES ---
  {
    id: 'p13', slug: 'sac-cuir-naturel', name: 'Sac Cuir Naturel',
    categoryId: 'accessoires', subcategoryId: 'sacs',
    price: 185, description: 'Sac cabas en cuir de vache tannage végétal, coutures sellier renforcées. Dimensions : 38×28×12cm. Anse longue ajustable + poignées courtes. Poche intérieure zippée. Fabriqué en France.',
    shortDescription: 'Cuir tannage végétal, coutures sellier, fabriqué France.',
    sku: 'ACC-SAC-001', stock: 6, stockAlert: 2,
    status: 'published',
    tags: ['accessoires', 'sac', 'cuir', 'france'],
    variants: { colors: ['naturel', 'encre', 'terracotta'] },
    weight: 520, rating: 4.9, reviewCount: 21, artType: 'bag',
  },
  {
    id: 'p14', slug: 'ceinture-tressee-main', name: 'Ceinture Tressée Main',
    categoryId: 'accessoires', subcategoryId: 'ceintures',
    price: 75, description: 'Ceinture en cuir végétal tressé main, boucle en laiton patiné. Largeur 3cm. Disponible en 5 tailles (85 à 110cm). La tresse à 4 brins est une technique traditionnelle maroquinière.',
    shortDescription: 'Cuir végétal tressé, boucle laiton patiné.',
    sku: 'ACC-CEI-001', stock: 13, stockAlert: 4,
    status: 'published',
    tags: ['accessoires', 'ceinture', 'cuir', 'tressé'],
    variants: { sizes: ['85', '90', '95', '100', '105', '110'], colors: ['naturel', 'encre'] },
    weight: 180, rating: 4.7, reviewCount: 15, artType: 'belt',
  },
  {
    id: 'p15', slug: 'chapeau-paille-tressee', name: 'Chapeau Paille Tressée',
    categoryId: 'accessoires', subcategoryId: 'chapeaux',
    price: 58, description: 'Chapeau canotier en paille de blé tressée main, ruban en coton bio. Tour de tête ajustable (54-60cm). Indispensable pour les étés rochefortais. Protection UV 50+.',
    shortDescription: 'Paille de blé tressée main, UV 50+.',
    sku: 'ACC-CHA-001', stock: 9, stockAlert: 3,
    status: 'published', isNew: true,
    tags: ['accessoires', 'chapeau', 'paille', 'été'],
    variants: { colors: ['naturel', 'encre'] },
    weight: 140, rating: 4.6, reviewCount: 12, artType: 'hat',
  },
  {
    id: 'p16', slug: 'echarpe-lin-brut', name: 'Écharpe Lin Brut',
    categoryId: 'accessoires', subcategoryId: 'echarpes',
    price: 48, description: 'Écharpe en lin brut tissé main, frange nouée. Dimensions 180×40cm. Le lin brut non traité développe une douceur unique au fil des lavages tout en gardant sa texture caractéristique.',
    shortDescription: 'Lin brut tissé main, frange nouée, 180×40cm.',
    sku: 'ACC-ECA-001', stock: 16, stockAlert: 5,
    status: 'published',
    tags: ['accessoires', 'écharpe', 'lin', 'tissé'],
    variants: { colors: ['naturel', 'ecru', 'ardoise'] },
    weight: 120, rating: 4.5, reviewCount: 8, artType: 'scarf',
  },
  // --- MAISON ---
  {
    id: 'p17', slug: 'coussin-brode-main', name: 'Coussin Brodé Main',
    categoryId: 'maison', subcategoryId: 'coussins',
    price: 95, description: 'Coussin 45×45cm en lin naturel, motif brodé main au point de croix. Garnissage en kapok (fibre végétale). Fermeture invisble. Le motif s\'inspire des carreaux de faïence charentais.',
    shortDescription: 'Lin naturel, broderie main point de croix, garnissage kapok.',
    sku: 'MAI-COU-001', stock: 8, stockAlert: 3,
    status: 'published',
    tags: ['maison', 'coussin', 'brodé', 'lin'],
    variants: { colors: ['ecru', 'naturel', 'ardoise'] },
    weight: 650, rating: 4.8, reviewCount: 17, artType: 'cushion',
  },
  {
    id: 'p18', slug: 'plaid-laine-naturelle', name: 'Plaid Laine Naturelle',
    categoryId: 'maison', subcategoryId: 'plaids',
    price: 145, description: 'Plaid en laine mérinos non teintée (naturel/gris chiné), tissage sarga. Dimensions 130×160cm. La laine mérinos est naturellement thermorégulatrice et douce sur la peau.',
    shortDescription: 'Laine mérinos non teintée, tissage sarga, 130×160cm.',
    sku: 'MAI-PLA-001', stock: 5, stockAlert: 2,
    status: 'published', isExclusive: true,
    tags: ['maison', 'plaid', 'laine', 'mérinos'],
    variants: { colors: ['naturel', 'encre'] },
    weight: 820, rating: 4.9, reviewCount: 9, artType: 'plaid',
  },
  {
    id: 'p19', slug: 'bougie-cire-abeille', name: "Bougie Cire d'Abeille",
    categoryId: 'maison', subcategoryId: 'bougies',
    price: 32, description: "Bougie en cire d'abeille pure, coulée en pot de grès. Mèche en coton tressé. Parfumée aux huiles essentielles : lavande/romarin ou agrumes/basilic. Durée de combustion : 45h. Recharge possible.",
    shortDescription: "Cire d'abeille pure, pot grès, mèche coton, 45h.",
    sku: 'MAI-BOU-001', stock: 24, stockAlert: 8,
    status: 'published', isNew: true,
    tags: ['maison', 'bougie', 'cire', 'abeille', 'naturel'],
    variants: { colors: ['naturel', 'terracotta'] },
    weight: 320, rating: 4.7, reviewCount: 46, artType: 'candle',
  },
  // --- PAPETERIE ---
  {
    id: 'p20', slug: 'carnet-couverture-cuir', name: 'Carnet Couverture Cuir',
    categoryId: 'papeterie', subcategoryId: 'carnets',
    price: 42, description: 'Carnet A5 à couverture souple en cuir végétal, reliure japonaise cousue main. 192 pages de papier vergé 90g. Le cuir développe une patine unique au fil du temps.',
    shortDescription: 'Cuir végétal, reliure japonaise main, 192p vergé 90g.',
    sku: 'PAP-CAR-001', stock: 19, stockAlert: 6,
    status: 'published',
    tags: ['papeterie', 'carnet', 'cuir', 'reliure'],
    variants: { colors: ['naturel', 'encre', 'terracotta'] },
    weight: 240, rating: 4.8, reviewCount: 33, artType: 'notebook',
  },
  {
    id: 'p21', slug: 'illustration-aquarelle-littorale', name: 'Illustration Aquarelle Littorale',
    categoryId: 'papeterie', subcategoryId: 'illustrations',
    price: 35, description: "Tirage d'art en édition limitée (30 ex.), aquarelle originale représentant la côte rochefortaise. Imprimé sur papier coton 300g, format 20×30cm. Certificat d'authenticité inclus.",
    shortDescription: "Tirage d'art 30 exemplaires, aquarelle côte rochefortaise, 20×30cm.",
    sku: 'PAP-ILL-001', stock: 12, stockAlert: 4,
    status: 'published', isExclusive: true,
    tags: ['papeterie', 'illustration', 'aquarelle', 'littorale'],
    variants: {},
    weight: 80, rating: 4.9, reviewCount: 6, artType: 'illustration',
  },
  {
    id: 'p22', slug: 'set-cartes-botaniques', name: 'Set de Cartes Botaniques',
    categoryId: 'papeterie', subcategoryId: 'illustrations',
    price: 25, description: 'Set de 12 cartes postales illustrées à la main représentant les plantes du littoral charentais. Imprimées sur papier recyclé 250g. Idéal comme cadeau ou pour décorer.',
    shortDescription: '12 cartes postales plantes littoral, papier recyclé 250g.',
    sku: 'PAP-CAR-002', stock: 28, stockAlert: 10,
    status: 'published',
    tags: ['papeterie', 'cartes', 'botanique', 'cadeau'],
    variants: {},
    weight: 60, rating: 4.6, reviewCount: 22, artType: 'cards',
  },
  // --- SOINS ---
  {
    id: 'p23', slug: 'savon-artisanal-lavande', name: 'Savon Artisanal Lavande',
    categoryId: 'soins', subcategoryId: 'savons',
    price: 12, description: 'Savon surgras saponifié à froid, huile de lavande de Provence certifiée bio. Formule enrichie en beurre de karité (15%). Poids 100g. Convient aux peaux sensibles.',
    shortDescription: 'Saponifié à froid, lavande bio Provence, beurre karité 15%.',
    sku: 'SOI-SAV-001', stock: 42, stockAlert: 15,
    status: 'published', isNew: true,
    tags: ['soins', 'savon', 'lavande', 'naturel', 'bio'],
    variants: {},
    weight: 100, rating: 4.8, reviewCount: 67, artType: 'soap',
  },
  {
    id: 'p24', slug: 'soin-mains-beurre-karite', name: 'Soin Mains Beurre Karité',
    categoryId: 'soins', subcategoryId: 'cosmetiques',
    price: 22, description: "Crème mains riche en beurre de karité non raffiné (30%) et huile de jojoba. Texture fondante non grasse. Certifiée Cosmos Natural. Tube en aluminium recyclable 75ml.",
    shortDescription: 'Karité 30% non raffiné + jojoba, Cosmos Natural, 75ml.',
    sku: 'SOI-SOI-001', stock: 31, stockAlert: 10,
    status: 'published',
    tags: ['soins', 'mains', 'karité', 'bio', 'naturel'],
    variants: {},
    weight: 90, rating: 4.7, reviewCount: 29, artType: 'cream',
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}
export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter(p => p.categoryId === categoryId);
}
export function getFeaturedProducts(count = 6): Product[] {
  return products.filter(p => p.status === 'published').slice(0, count);
}
```

- [ ] **Step 4 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0 (les fichiers .ts ne sont pas encore importés dans des pages)

- [ ] **Step 5 : Commit**

```bash
git add src/data/categories.ts src/data/attributes.ts src/data/products.ts
git commit -m "feat: ajouter données produits et catégories (24 produits, 7 catégories)"
```


---

### Task 4 : Couche de données — blog, commandes, clients, points relais, paramètres

**Files:**
- Create: `src/data/blog.ts`
- Create: `src/data/orders.ts`
- Create: `src/data/customers.ts`
- Create: `src/data/relayPoints.ts`
- Create: `src/data/settings.ts`

- [ ] **Step 1 : Créer src/data/blog.ts**

```typescript
export interface BlogArticle {
  id: string; slug: string; title: string;
  category: string; author: string; date: string;
  readTime: number; excerpt: string;
  tags: string[]; status: 'published' | 'draft';
  artType: string;
  body: { type: 'p'|'h2'|'h3'|'blockquote'|'ul'; content: string | string[] }[];
}

export const blogArticles: BlogArticle[] = [
  {
    id: 'b01', slug: 'artisanat-local-charente-maritime',
    title: "L'artisanat local en Charente-Maritime : une tradition vivante",
    category: 'Artisanat', author: 'Équipe Salicorne',
    date: '2026-04-12', readTime: 5,
    excerpt: "La Charente-Maritime abrite une communauté d'artisans passionnés. Découvrez pourquoi acheter local dépasse le simple acte d'achat.",
    tags: ['artisanat', 'local', 'charente-maritime'],
    status: 'published', artType: 'workshop',
    body: [
      { type: 'p', content: "La Charente-Maritime est l'un des territoires français où l'artisanat traditionnel résiste le mieux à la mondialisation. Entre la douceur du littoral et l'énergie créative de Rochefort, une nouvelle génération d'artisans réinvente les savoir-faire ancestraux." },
      { type: 'h2', content: "Un territoire fertile pour la création" },
      { type: 'p', content: "La lumière particulière du littoral charentais attire depuis toujours les artistes et les créateurs. Cette lumière douce, presque méditerranéenne, influence la palette chromatique de nombreux artisans locaux — on la retrouve dans les émaux de nos céramiques, dans le choix du lin naturel non teint, dans les tons ambrés de nos bijoux." },
      { type: 'blockquote', content: "Acheter artisanal, c'est choisir un objet qui a une histoire, fabriqué par des mains qui en sont fières." },
      { type: 'h2', content: "Pourquoi choisir l'artisanat local ?" },
      { type: 'ul', content: ["Chaque pièce est unique — les légères variations sont une signature, pas un défaut", "Le savoir-faire est transmis de génération en génération", "L'empreinte carbone est radicalement réduite", "Vous soutenez directement l'économie locale"] },
      { type: 'p', content: "Chez Salicorne, nous travaillons exclusivement avec des matières premières sourcées à moins de 500 km de notre atelier. Lin de Vendée, laine mérinos des Pyrénées, cuir tannage végétal du Portugal voisin." },
    ],
  },
  {
    id: 'b02', slug: 'bijoux-resine-naturelle',
    title: "Bijoux en résine naturelle : entre permanence et fragilité",
    category: 'Créations', author: 'Marie Salicorne',
    date: '2026-03-28', readTime: 4,
    excerpt: "La résine époxy permet d'emprisonner la nature dans un bijou. Découvrez notre processus de création, de la coulée à la finition.",
    tags: ['bijoux', 'résine', 'création', 'technique'],
    status: 'published', artType: 'jewelry',
    body: [
      { type: 'p', content: "Chaque bague en résine que nous créons est le résultat d'un processus de plusieurs jours. La résine époxy, contrairement aux idées reçues, est une matière exigeante qui ne pardonne pas l'impatience." },
      { type: 'h2', content: "Le processus de coulée" },
      { type: 'p', content: "Tout commence par la sélection des inclusions : morceaux d'ambre de la Baltique, fleurs séchées de la côte, fragments de coquillages rochefortais. Ces éléments sont disposés dans un moule en silicone avec une précision millimétrique avant la première coulée de résine." },
      { type: 'h2', content: "48h de patience" },
      { type: 'p', content: "La résine polymérise en 48h minimum. Une démoulage prématuré crée des défauts irréparables. Nous attendons 72h systématiquement pour une dureté optimale." },
      { type: 'blockquote', content: "La résine nous apprend la patience. C'est peut-être ce que nous préférons dans cette matière." },
    ],
  },
  {
    id: 'b03', slug: 'mode-eco-responsable',
    title: "Mode éco-responsable : les matières qui font la différence",
    category: 'Mode', author: 'Équipe Salicorne',
    date: '2026-03-10', readTime: 6,
    excerpt: "Lin, chanvre, coton bio GOTS, laine mérinos non traitée... Comprendre ces matières pour faire des choix éclairés.",
    tags: ['mode', 'éco-responsable', 'matières', 'durable'],
    status: 'published', artType: 'fabric',
    body: [
      { type: 'p', content: "Le secteur textile est responsable de 10% des émissions mondiales de CO2. Face à ce constat, choisir ses matières n'est plus une question de style mais d'éthique. Voici notre guide des matières naturelles que nous utilisons." },
      { type: 'h2', content: "Le lin : la fibre la plus vertueuse" },
      { type: 'p', content: "Le lin pousse sans irrigation ni pesticides dans le nord de la France (premier producteur mondial). Sa culture séquestre du carbone. La fibre est transformée mécaniquement, sans produits chimiques. Un tissu en lin dure 20 à 30 ans si bien entretenu." },
      { type: 'h2', content: "Le chanvre : le retour d'une fibre oubliée" },
      { type: 'p', content: "Interdit en France pendant des décennies, le chanvre textile connaît un renouveau. Sa fibre est naturellement antibactérienne, résistante et thermorégulatrice. Nos pantalons chanvre/coton bio allient le meilleur des deux mondes." },
      { type: 'h2', content: "La certification GOTS" },
      { type: 'ul', content: ["Garantit l'origine biologique des fibres (>95%)", "Contrôle toute la chaîne de transformation", "Interdit les colorants et finitions nocifs", "Assure des conditions sociales dignes"] },
    ],
  },
  {
    id: 'b04', slug: 'ceramique-introduction-tournage',
    title: "Introduction au tournage céramique : notre atelier vous ouvre ses portes",
    category: 'Atelier', author: 'Pierre Salicorne',
    date: '2026-02-15', readTime: 7,
    excerpt: "Le tour de potier est une machine aussi ancienne que la civilisation. Visite guidée de notre atelier et initiation aux gestes fondamentaux.",
    tags: ['céramique', 'tournage', 'atelier', 'technique'],
    status: 'published', artType: 'pottery',
    body: [
      { type: 'p', content: "Le tournage sur tour de potier est l'une des techniques artisanales les plus exigeantes qui soit. Les premiers tours sur argile se soldent invariablement par des échecs — et c'est précisément ce qui rend la maîtrise si satisfaisante." },
      { type: 'h2', content: "Le grès chamotté : notre argile de prédilection" },
      { type: 'p', content: "Nous utilisons un grès chamotté (argile mélangée à des particules cuitées), qui offre une meilleure résistance aux chocs thermiques. Sa texture légèrement granuleuse est caractéristique de notre production." },
      { type: 'h2', content: "De l'argile au vase : les étapes" },
      { type: 'ul', content: ["Préparation : malaxage de l'argile pour éliminer les bulles d'air", "Centrage : la première étape critique sur le tour", "Ouverture et montée des parois", "Séchage lent (3-5 jours)", "Première cuisson (biscuit) à 980°C", "Émaillage et cuisson finale à 1280°C"] },
      { type: 'blockquote', content: "Un bol sur notre table a traversé le feu. C'est peut-être pour ça qu'il semble immortel." },
    ],
  },
  {
    id: 'b05', slug: 'soins-atelier-huiles-essentielles',
    title: "Huiles essentielles et savons artisanaux : la chimie naturelle",
    category: 'Soins', author: 'Équipe Salicorne',
    date: '2026-01-20', readTime: 5,
    excerpt: "La saponification à froid préserve les propriétés des huiles. Notre processus de fabrication des savons, de l'huile à la barre finie.",
    tags: ['soins', 'savon', 'huiles essentielles', 'naturel'],
    status: 'published', artType: 'soap',
    body: [
      { type: 'p', content: "La saponification à froid est la méthode artisanale historique de fabrication du savon. Elle consiste à mélanger des huiles végétales avec de la soude caustique à température ambiante, déclenchant une réaction chimique qui transforme les corps gras en savon." },
      { type: 'h2', content: "Pourquoi 'à froid' ?" },
      { type: 'p', content: "Contrairement à la saponification industrielle 'à chaud', la méthode à froid préserve la glycérine naturellement produite par la réaction. Cette glycérine rend le savon naturellement hydratant." },
      { type: 'h2', content: "6 semaines de cure" },
      { type: 'p', content: "Nos savons reposent 6 semaines minimum avant d'être commercialisés. Cette période permet à la soude de se neutraliser complètement et au savon de durcir et de développer ses propriétés définitives." },
    ],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find(a => a.slug === slug);
}
export function getRecentArticles(count = 3): BlogArticle[] {
  return blogArticles.filter(a => a.status === 'published').slice(0, count);
}
```

- [ ] **Step 2 : Créer src/data/orders.ts**

```typescript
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
```

- [ ] **Step 3 : Créer src/data/customers.ts**

```typescript
export interface Customer {
  id: string; firstName: string; lastName: string; email: string;
  phone?: string; city: string; zip: string;
  orderCount: number; totalSpent: number; createdAt: string;
  notes?: string;
}

export const customers: Customer[] = [
  { id: 'c01', firstName: 'Sophie', lastName: 'Martin', email: 'sophie.martin@email.fr',
    phone: '06 12 34 56 78', city: 'La Rochelle', zip: '17000',
    orderCount: 3, totalSpent: 412, createdAt: '2025-09-15' },
  { id: 'c02', firstName: 'Jean', lastName: 'Dupont', email: 'j.dupont@mail.com',
    city: 'Rochefort', zip: '17300',
    orderCount: 5, totalSpent: 687, createdAt: '2025-06-03' },
  { id: 'c03', firstName: 'Claire', lastName: 'Benoit', email: 'claire.b@gmail.com',
    phone: '07 23 45 67 89', city: 'Saintes', zip: '17100',
    orderCount: 1, totalSpent: 185, createdAt: '2026-05-08' },
  { id: 'c04', firstName: 'Marc', lastName: 'Leroy', email: 'marc.leroy@pro.fr',
    city: 'Rochefort', zip: '17300',
    orderCount: 7, totalSpent: 956, createdAt: '2025-03-22' },
  { id: 'c05', firstName: 'Isabelle', lastName: 'Moreau', email: 'isa.moreau@gmail.com',
    phone: '06 45 67 89 01', city: 'Royan', zip: '17200',
    orderCount: 2, totalSpent: 245, createdAt: '2025-12-10' },
  { id: 'c06', firstName: 'Thomas', lastName: 'Bernard', email: 't.bernard@outlook.fr',
    city: 'Fouras', zip: '17450',
    orderCount: 4, totalSpent: 589, createdAt: '2025-07-18' },
  { id: 'c07', firstName: 'Anne', lastName: 'Petit', email: 'anne.petit@free.fr',
    phone: '06 78 90 12 34', city: 'Surgères', zip: '17700',
    orderCount: 2, totalSpent: 218, createdAt: '2026-01-05' },
  { id: 'c08', firstName: 'Lucas', lastName: 'Simon', email: 'lucas.simon@gmail.com',
    city: 'La Rochelle', zip: '17000',
    orderCount: 1, totalSpent: 195, createdAt: '2026-04-30' },
  { id: 'c09', firstName: 'Lucie', lastName: 'Durand', email: 'lucie.d@yahoo.fr',
    phone: '07 56 78 90 23', city: 'Niort', zip: '79000',
    orderCount: 6, totalSpent: 834, createdAt: '2025-04-14' },
  { id: 'c10', firstName: 'Pierre', lastName: 'Lambert', email: 'p.lambert@gmail.com',
    city: 'Bordeaux', zip: '33000',
    orderCount: 3, totalSpent: 367, createdAt: '2025-11-02' },
  { id: 'c11', firstName: 'Camille', lastName: 'Rousseau', email: 'camille.r@free.fr',
    phone: '06 90 12 34 56', city: 'Angoulême', zip: '16000',
    orderCount: 2, totalSpent: 156, createdAt: '2026-02-28' },
  { id: 'c12', firstName: 'Nicolas', lastName: 'Girard', email: 'n.girard@pro.fr',
    city: 'Poitiers', zip: '86000',
    orderCount: 4, totalSpent: 498, createdAt: '2025-08-19' },
];
```

- [ ] **Step 4 : Créer src/data/relayPoints.ts**

```typescript
export interface RelayPoint {
  id: string; name: string; address: string;
  city: string; zip: string; distance: string;
  hours: { days: string; times: string }[];
  lat: number; lng: number;
}

export const relayPoints: RelayPoint[] = [
  { id: 'relay-001', name: 'Tabac Presse Central', address: '14 rue de la République',
    city: 'Rochefort', zip: '17300', distance: '0.3 km',
    hours: [{ days: 'Lun–Sam', times: '7h00–20h00' }, { days: 'Dimanche', times: '8h00–13h00' }],
    lat: 45.9404, lng: -0.9583 },
  { id: 'relay-002', name: 'Pharmacie du Port', address: '8 avenue du 11 Novembre',
    city: 'Rochefort', zip: '17300', distance: '0.7 km',
    hours: [{ days: 'Lun–Ven', times: '8h30–19h30' }, { days: 'Samedi', times: '9h00–18h00' }],
    lat: 45.9388, lng: -0.9641 },
  { id: 'relay-003', name: 'Épicerie des Quais', address: '3 quai de la Charente',
    city: 'Rochefort', zip: '17300', distance: '1.1 km',
    hours: [{ days: 'Lun–Dim', times: '8h00–21h00' }],
    lat: 45.9361, lng: -0.9619 },
  { id: 'relay-004', name: 'Librairie Le Phare', address: '22 rue Lestonat',
    city: 'Rochefort', zip: '17300', distance: '1.4 km',
    hours: [{ days: 'Mar–Sam', times: '9h30–19h00' }],
    lat: 45.9422, lng: -0.9556 },
  { id: 'relay-005', name: 'Office Dépôt Vieux-Port', address: '45 cours des Dames',
    city: 'La Rochelle', zip: '17000', distance: '28 km',
    hours: [{ days: 'Lun–Ven', times: '9h00–18h00' }, { days: 'Samedi', times: '9h00–17h00' }],
    lat: 46.1597, lng: -1.1516 },
  { id: 'relay-006', name: 'Tabac Minimes', address: '12 allée des Tamaris',
    city: 'La Rochelle', zip: '17000', distance: '30 km',
    hours: [{ days: 'Lun–Dim', times: '7h30–19h30' }],
    lat: 46.1494, lng: -1.1623 },
  { id: 'relay-007', name: 'Pressing de la Marne', address: '67 avenue Marillac',
    city: 'La Rochelle', zip: '17000', distance: '31 km',
    hours: [{ days: 'Lun–Ven', times: '8h00–19h00' }, { days: 'Samedi', times: '9h00–16h00' }],
    lat: 46.1682, lng: -1.1447 },
  { id: 'relay-008', name: 'Boulangerie Artisane', address: '5 rue du Palais',
    city: 'La Rochelle', zip: '17000', distance: '29 km',
    hours: [{ days: 'Mar–Dim', times: '7h00–13h30' }],
    lat: 46.1603, lng: -1.1527 },
];
```

- [ ] **Step 5 : Créer src/data/settings.ts**

```typescript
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
```

- [ ] **Step 6 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0

- [ ] **Step 7 : Commit**

```bash
git add src/data/blog.ts src/data/orders.ts src/data/customers.ts src/data/relayPoints.ts src/data/settings.ts
git commit -m "feat: ajouter données blog, commandes, clients, points relais, paramètres"
```

---

### Task 5 : SaliStore + utilitaires

**Files:**
- Create: `src/lib/utils.ts`
- Create: `src/lib/store.ts`

- [ ] **Step 1 : Créer src/lib/utils.ts**

```typescript
export function formatPrice(cents: number): string {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(cents);
}

export function generateOrderId(): string {
  const n = Math.floor(Math.random() * 900000) + 100000;
  return `SAL-${n}`;
}

export function slugify(str: string): string {
  return str.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function estimateReadTime(body: { content: string | string[] }[]): number {
  const text = body.map(b => Array.isArray(b.content) ? b.content.join(' ') : b.content).join(' ');
  return Math.ceil(text.split(' ').length / 200);
}
```

- [ ] **Step 2 : Créer src/lib/store.ts**

Ce fichier définit les types TypeScript utilisés dans les scripts inline. Le code runtime est injecté via `define:vars` dans Layout.astro.

```typescript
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
```

Le script runtime sera défini inline dans `Layout.astro`. Il expose `window.SaliStore` avec les méthodes :
- `SaliStore.getCart()` → CartItem[]
- `SaliStore.addToCart(item)` → void
- `SaliStore.removeFromCart(slug, variant?)` → void
- `SaliStore.updateQty(slug, qty, variant?)` → void
- `SaliStore.clearCart()` → void
- `SaliStore.getCartTotal()` → number
- `SaliStore.getCartCount()` → number
- `SaliStore.addOrder(order)` → void
- `SaliStore.getOrders()` → Order[]
- `SaliStore.toggleFavorite(slug)` → void
- `SaliStore.isFavorite(slug)` → boolean
- `SaliStore.addReview(review)` → void
- `SaliStore.getReviews(slug)` → Review[]
- `SaliStore.getAdminOverrides()` → object
- `SaliStore.saveAdminOverride(key, value)` → void
- `SaliStore.getSessionFlag(key)` → any
- `SaliStore.setSessionFlag(key, value)` → void

- [ ] **Step 3 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0

- [ ] **Step 4 : Commit**

```bash
git add src/lib/utils.ts src/lib/store.ts
git commit -m "feat: ajouter SaliStore types et utilitaires"
```


---

### Task 6 : Layout shell (Layout, Topbar, Nav, Footer, DemoBanner)

**Files:**
- Create: `src/components/layout/DemoBanner.astro`
- Create: `src/components/layout/Topbar.astro`
- Create: `src/components/layout/Footer.astro`
- Create: `src/components/layout/Nav.astro`
- Create: `src/components/layout/Layout.astro`
- Modify: `src/pages/index.astro`

- [ ] **Step 1 : Créer src/components/layout/DemoBanner.astro**

```astro
---
---
<div class="demo-banner">
  Site de démonstration · Boutique Salicorne ·
  <a href="https://velliane.fr" target="_blank" rel="noopener">Créé par Velliane</a>
</div>

<style>
.demo-banner {
  position: fixed; bottom: 0; left: 0; right: 0; z-index: 9999;
  background: var(--encre); color: var(--gris3);
  font-family: var(--font-body); font-size: 0.75rem;
  text-align: center; padding: 6px;
  border-top: 1px solid var(--encre2);
}
.demo-banner a { color: var(--rouge); text-decoration: underline; }
</style>
```

- [ ] **Step 2 : Créer src/components/layout/Topbar.astro**

```astro
---
---
<div class="topbar" id="topbar" style="display:none">
  <span id="topbar-text"></span>
</div>

<style>
.topbar {
  padding: 10px var(--space-xl); text-align: center;
  font-family: var(--font-body); font-size: 0.82rem; font-weight: 500;
  color: var(--blanc); background: var(--rouge);
  border-bottom: var(--border);
}
</style>

<script is:inline>
(function() {
  const stored = localStorage.getItem('sali_topbar');
  const topbar = stored ? JSON.parse(stored) : { text: 'Livraison offerte dès 80 € · Retours 30 jours · Fait à Rochefort', color: '#E63B1E', active: true };
  if (topbar.active) {
    const el = document.getElementById('topbar');
    const txt = document.getElementById('topbar-text');
    if (el && txt) { el.style.background = topbar.color; txt.textContent = topbar.text; el.style.display = 'block'; }
  }
})();
</script>
```

- [ ] **Step 3 : Créer src/components/layout/Footer.astro**

```astro
---
---
<footer class="footer">
  <div class="container footer-inner">
    <div class="footer-brand">
      <span class="footer-logo">SALICORNE</span>
      <p>Créations artisanales · Rochefort</p>
      <p>12 rue de l'Arsenal, 17300 Rochefort</p>
    </div>
    <nav class="footer-nav">
      <div>
        <strong>Boutique</strong>
        <a href="/catalogue">Tous les produits</a>
        <a href="/catalogue?cat=bijoux">Bijoux</a>
        <a href="/catalogue?cat=vetements">Vêtements</a>
        <a href="/catalogue?cat=ceramiques">Céramiques</a>
      </div>
      <div>
        <strong>Atelier</strong>
        <a href="/atelier">Notre histoire</a>
        <a href="/blog">Le journal</a>
        <a href="/contact">Contact</a>
      </div>
      <div>
        <strong>Infos</strong>
        <a href="/mentions-legales">Mentions légales</a>
        <a href="/cgv">CGV</a>
        <a href="/cgu">CGU</a>
        <a href="/admin-login">Espace pro</a>
      </div>
    </nav>
  </div>
  <div class="footer-bottom">
    <div class="container">
      <span>© 2026 Boutique Salicorne — Tous droits réservés</span>
      <span>Site démo créé par <a href="https://velliane.fr">Velliane</a></span>
    </div>
  </div>
</footer>

<style>
.footer { background: var(--encre); color: var(--blanc); padding: var(--space-2xl) 0 0; margin-bottom: 32px; }
.footer-inner { display: grid; grid-template-columns: 1fr 2fr; gap: var(--space-2xl); padding-bottom: var(--space-2xl); }
.footer-logo { font-family: var(--font-display); font-size: 1.5rem; font-weight: 800; display: block; margin-bottom: var(--space-md); }
.footer-brand p { color: var(--gris3); font-size: 0.875rem; margin-top: var(--space-xs); }
.footer-nav { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-xl); }
.footer-nav div { display: flex; flex-direction: column; gap: var(--space-sm); }
.footer-nav strong { font-family: var(--font-display); font-size: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gris3); margin-bottom: var(--space-xs); }
.footer-nav a { font-size: 0.875rem; color: var(--gris2); transition: color 0.15s; }
.footer-nav a:hover { color: var(--rouge); }
.footer-bottom { border-top: 1px solid var(--encre2); padding: var(--space-md) 0; }
.footer-bottom .container { display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--gris3); }
.footer-bottom a { color: var(--rouge); }
@media (max-width: 768px) {
  .footer-inner { grid-template-columns: 1fr; }
  .footer-nav { grid-template-columns: repeat(2, 1fr); }
}
</style>
```

- [ ] **Step 4 : Créer src/components/layout/Nav.astro**

```astro
---
---
<header class="nav-header" id="nav-header">
  <div class="nav-main">
    <nav class="nav-left">
      <a href="/catalogue">Catalogue</a>
      <a href="/atelier">Atelier</a>
      <a href="/blog">Journal</a>
    </nav>
    <a href="/" class="nav-logo">SALICORNE</a>
    <div class="nav-right">
      <a href="/contact" class="nav-icon" aria-label="Contact">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      </a>
      <button class="nav-icon" id="nav-fav-btn" aria-label="Favoris">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
      <div class="nav-cart-wrap" id="nav-cart-wrap">
        <button class="nav-icon nav-cart-btn" id="nav-cart-btn" aria-label="Panier">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <span class="cart-badge" id="cart-badge" style="display:none">0</span>
        </button>
        <!-- Mini-cart dropdown -->
        <div class="mini-cart" id="mini-cart" style="display:none">
          <div class="mini-cart-header">
            <strong>Panier</strong>
            <button class="mini-cart-close" id="mini-cart-close">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <div class="mini-cart-items" id="mini-cart-items"></div>
          <div class="mini-cart-footer" id="mini-cart-footer"></div>
        </div>
      </div>
    </div>
  </div>
  <div class="nav-cats">
    <div class="container nav-cats-inner">
      <a href="/catalogue?cat=bijoux">Bijoux</a>
      <a href="/catalogue?cat=vetements">Vêtements</a>
      <a href="/catalogue?cat=ceramiques">Céramiques</a>
      <a href="/catalogue?cat=accessoires">Accessoires</a>
      <a href="/catalogue?cat=maison">Maison</a>
      <a href="/catalogue?cat=papeterie">Papeterie</a>
      <a href="/catalogue?cat=soins">Soins</a>
    </div>
  </div>
</header>

<style>
.nav-header { position: sticky; top: 0; z-index: 100; background: var(--fond); }
.nav-main {
  display: grid; grid-template-columns: 1fr auto 1fr;
  align-items: center; padding: 0 var(--space-xl);
  height: 60px; border-bottom: var(--border);
}
.nav-logo { font-family: var(--font-display); font-weight: 800; font-size: 1.4rem; letter-spacing: 0.05em; justify-self: center; }
.nav-left { display: flex; gap: var(--space-xl); }
.nav-left a { font-family: var(--font-display); font-weight: 700; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.08em; transition: color 0.15s; }
.nav-left a:hover { color: var(--rouge); }
.nav-right { display: flex; align-items: center; gap: var(--space-md); justify-self: end; }
.nav-icon { position: relative; color: var(--encre); transition: color 0.15s; padding: 4px; background: none; border: none; cursor: pointer; }
.nav-icon:hover { color: var(--rouge); }
.cart-badge {
  position: absolute; top: -4px; right: -4px;
  background: var(--rouge); color: var(--blanc);
  font-size: 0.65rem; font-weight: 700; font-family: var(--font-display);
  width: 16px; height: 16px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
}
/* Mini-cart */
.nav-cart-wrap { position: relative; }
.mini-cart {
  position: absolute; top: calc(100% + 12px); right: 0;
  width: 320px; background: var(--fond);
  border: var(--border); box-shadow: var(--shadow-lg);
  z-index: 200;
}
.mini-cart-header { display: flex; justify-content: space-between; align-items: center; padding: var(--space-md); border-bottom: var(--border); }
.mini-cart-header strong { font-family: var(--font-display); font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.06em; }
.mini-cart-close { background: none; border: none; cursor: pointer; color: var(--encre); }
.mini-cart-items { max-height: 280px; overflow-y: auto; }
.mini-cart-item { display: flex; gap: var(--space-sm); padding: var(--space-sm) var(--space-md); border-bottom: var(--border-light); }
.mini-cart-item-art { width: 48px; height: 48px; background: var(--gris1); border: var(--border-light); flex-shrink: 0; }
.mini-cart-item-info { flex: 1; min-width: 0; }
.mini-cart-item-name { font-size: 0.8rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mini-cart-item-variant { font-size: 0.72rem; color: var(--gris3); }
.mini-cart-item-price { font-size: 0.8rem; font-weight: 700; font-family: var(--font-display); color: var(--rouge); }
.mini-cart-footer { padding: var(--space-md); }
.mini-cart-total { display: flex; justify-content: space-between; font-weight: 700; font-family: var(--font-display); margin-bottom: var(--space-md); font-size: 0.9rem; }
.mini-cart-empty { padding: var(--space-xl); text-align: center; color: var(--gris3); font-size: 0.875rem; }
/* Categories bar */
.nav-cats { border-bottom: var(--border); background: var(--fond); }
.nav-cats-inner { display: flex; gap: 0; overflow-x: auto; }
.nav-cats-inner a {
  padding: 10px var(--space-lg); font-family: var(--font-display); font-size: 0.75rem;
  font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em;
  white-space: nowrap; border-right: 1px solid var(--gris2); transition: all 0.15s;
}
.nav-cats-inner a:hover { background: var(--encre); color: var(--blanc); }
.nav-cats-inner a:last-child { border-right: none; }
@media (max-width: 768px) {
  .nav-left { display: none; }
  .nav-main { grid-template-columns: auto 1fr auto; }
  .nav-logo { justify-self: start; }
}
</style>

<script is:inline>
// Init cart badge
function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem('sali_cart') || '[]');
  const count = cart.reduce(function(s, i) { return s + i.qty; }, 0);
  const badge = document.getElementById('cart-badge');
  if (badge) { badge.textContent = count; badge.style.display = count > 0 ? 'flex' : 'none'; }
}

// Mini-cart toggle
const cartBtn = document.getElementById('nav-cart-btn');
const miniCart = document.getElementById('mini-cart');
const closeBtn = document.getElementById('mini-cart-close');

function renderMiniCart() {
  const cart = JSON.parse(localStorage.getItem('sali_cart') || '[]');
  const itemsEl = document.getElementById('mini-cart-items');
  const footerEl = document.getElementById('mini-cart-footer');
  if (!itemsEl || !footerEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="mini-cart-empty">Votre panier est vide</div>';
    footerEl.innerHTML = '';
    return;
  }

  // Build items using DOM API (no innerHTML with user data)
  itemsEl.innerHTML = '';
  var total = 0;
  cart.forEach(function(item) {
    total += item.price * item.qty;
    var div = document.createElement('div');
    div.className = 'mini-cart-item';

    var art = document.createElement('div');
    art.className = 'mini-cart-item-art';

    var info = document.createElement('div');
    info.className = 'mini-cart-item-info';

    var name = document.createElement('div');
    name.className = 'mini-cart-item-name';
    name.textContent = item.name;

    var variant = document.createElement('div');
    variant.className = 'mini-cart-item-variant';
    variant.textContent = (item.variant || '') + ' × ' + item.qty;

    var price = document.createElement('div');
    price.className = 'mini-cart-item-price';
    price.textContent = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(item.price * item.qty);

    info.appendChild(name);
    info.appendChild(variant);
    info.appendChild(price);
    div.appendChild(art);
    div.appendChild(info);
    itemsEl.appendChild(div);
  });

  var totalDiv = document.createElement('div');
  totalDiv.className = 'mini-cart-total';
  var totalLabel = document.createElement('span');
  totalLabel.textContent = 'Total';
  var totalValue = document.createElement('span');
  totalValue.textContent = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(total);
  totalDiv.appendChild(totalLabel);
  totalDiv.appendChild(totalValue);

  var btn = document.createElement('a');
  btn.href = '/panier';
  btn.className = 'btn btn-primary';
  btn.style.width = '100%';
  btn.style.justifyContent = 'center';
  btn.textContent = 'Voir le panier';

  footerEl.innerHTML = '';
  footerEl.appendChild(totalDiv);
  footerEl.appendChild(btn);
}

if (cartBtn && miniCart) {
  cartBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    var isOpen = miniCart.style.display !== 'none';
    if (!isOpen) { renderMiniCart(); miniCart.style.display = 'block'; }
    else { miniCart.style.display = 'none'; }
  });
}
if (closeBtn) { closeBtn.addEventListener('click', function() { if (miniCart) miniCart.style.display = 'none'; }); }
document.addEventListener('click', function(e) {
  const wrap = document.getElementById('nav-cart-wrap');
  if (miniCart && wrap && !wrap.contains(e.target)) miniCart.style.display = 'none';
});

// Cart update event
document.addEventListener('sali:cart-updated', function() { updateCartBadge(); if (miniCart && miniCart.style.display !== 'none') renderMiniCart(); });

updateCartBadge();
</script>
```

- [ ] **Step 5 : Créer src/components/layout/Layout.astro**

```astro
---
import Nav from './Nav.astro';
import Footer from './Footer.astro';
import Topbar from './Topbar.astro';
import DemoBanner from './DemoBanner.astro';
import '../../../src/styles/global.css';

interface Props {
  title?: string;
  description?: string;
}
const { title = 'Boutique Salicorne', description = 'Créations artisanales · Rochefort' } = Astro.props;
---
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content={description}>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap" rel="stylesheet">
  <title>{title} — Salicorne</title>
</head>
<body>
  <Topbar />
  <Nav />
  <main>
    <slot />
  </main>
  <Footer />
  <DemoBanner />

  <!-- SaliStore runtime init -->
  <script is:inline>
  (function() {
    var CART_KEY     = 'sali_cart';
    var ORDERS_KEY   = 'sali_orders';
    var FAV_KEY      = 'sali_favorites';
    var REVIEWS_KEY  = 'sali_reviews';
    var CHAT_KEY     = 'sali_chat';
    var ADMIN_KEY    = 'sali_admin_overrides';
    var FLAGS_KEY    = 'sali_flags';

    function get(key, def) {
      try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : def; }
      catch(e) { return def; }
    }
    function set(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); } catch(e) {}
    }

    window.SaliStore = {
      // Cart
      getCart: function() { return get(CART_KEY, []); },
      addToCart: function(item) {
        var cart = this.getCart();
        var key = item.slug + '|' + (item.variant || '');
        var existing = cart.find(function(i) { return (i.slug + '|' + (i.variant || '')) === key; });
        if (existing) { existing.qty += (item.qty || 1); }
        else { cart.push({ slug: item.slug, name: item.name, price: item.price, qty: item.qty || 1, variant: item.variant || '', artType: item.artType || '' }); }
        set(CART_KEY, cart);
        document.dispatchEvent(new CustomEvent('sali:cart-updated'));
      },
      removeFromCart: function(slug, variant) {
        var cart = this.getCart().filter(function(i) {
          return !(i.slug === slug && (variant === undefined || i.variant === variant));
        });
        set(CART_KEY, cart);
        document.dispatchEvent(new CustomEvent('sali:cart-updated'));
      },
      updateQty: function(slug, qty, variant) {
        var cart = this.getCart().map(function(i) {
          if (i.slug === slug && (variant === undefined || i.variant === variant)) i.qty = qty;
          return i;
        }).filter(function(i) { return i.qty > 0; });
        set(CART_KEY, cart);
        document.dispatchEvent(new CustomEvent('sali:cart-updated'));
      },
      clearCart: function() { set(CART_KEY, []); document.dispatchEvent(new CustomEvent('sali:cart-updated')); },
      getCartTotal: function() { return this.getCart().reduce(function(s,i) { return s + i.price * i.qty; }, 0); },
      getCartCount: function() { return this.getCart().reduce(function(s,i) { return s + i.qty; }, 0); },
      // Orders
      addOrder: function(order) { var orders = get(ORDERS_KEY, []); orders.unshift(order); set(ORDERS_KEY, orders); },
      getOrders: function() { return get(ORDERS_KEY, []); },
      // Favorites
      toggleFavorite: function(slug) {
        var favs = get(FAV_KEY, []);
        var idx = favs.indexOf(slug);
        if (idx >= 0) favs.splice(idx, 1); else favs.push(slug);
        set(FAV_KEY, favs);
      },
      isFavorite: function(slug) { return get(FAV_KEY, []).includes(slug); },
      // Reviews
      addReview: function(review) { var reviews = get(REVIEWS_KEY, []); reviews.push(review); set(REVIEWS_KEY, reviews); },
      getReviews: function(slug) { return get(REVIEWS_KEY, []).filter(function(r) { return r.productSlug === slug; }); },
      // Admin
      getAdminOverrides: function() { return get(ADMIN_KEY, {}); },
      saveAdminOverride: function(key, value) {
        var overrides = this.getAdminOverrides();
        overrides[key] = value;
        set(ADMIN_KEY, overrides);
      },
      // Session flags
      getSessionFlag: function(key) { return get(FLAGS_KEY, {})[key]; },
      setSessionFlag: function(key, value) {
        var flags = get(FLAGS_KEY, {});
        flags[key] = value;
        set(FLAGS_KEY, flags);
      },
    };
  })();
  </script>
</body>
</html>

<style is:global>
main { min-height: 60vh; padding-bottom: var(--space-3xl); }
</style>
```

Note: corriger le chemin d'import CSS dans Layout.astro → `import '../../styles/global.css';` (chemin relatif depuis `src/components/layout/`).

- [ ] **Step 6 : Mettre à jour src/pages/index.astro**

```astro
---
import Layout from '../components/layout/Layout.astro';
---
<Layout title="Accueil">
  <h1 style="padding: 4rem; font-size: 2rem;">Boutique Salicorne — Layout OK</h1>
</Layout>
```

- [ ] **Step 7 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0, `dist/index.html` contient le nav et footer

- [ ] **Step 8 : Commit**

```bash
git add src/components/layout/ src/pages/index.astro
git commit -m "feat: ajouter layout shell (Nav, Footer, Topbar, DemoBanner)"
```


---

### Task 7 : Chatbot widget

**Files:**
- Create: `src/components/ui/Chatbot.astro`
- Modify: `src/components/layout/Layout.astro` (ajouter `<Chatbot />` avant `</body>`)

- [ ] **Step 1 : Créer src/components/ui/Chatbot.astro**

```astro
---
---
<!-- Bouton flottant -->
<button class="chat-trigger" id="chat-trigger" aria-label="Ouvrir le chat">
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  <span class="chat-dot"></span>
</button>

<!-- Popup chat -->
<div class="chat-popup" id="chat-popup" style="display:none" role="dialog" aria-label="Chat Salicorne">
  <div class="chat-header">
    <div class="chat-header-info">
      <span class="chat-header-logo">SALICORNE</span>
      <span class="chat-header-status">
        <span class="chat-status-dot"></span> En ligne
      </span>
    </div>
    <button class="chat-close" id="chat-close" aria-label="Fermer">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
  </div>
  <div class="chat-messages" id="chat-messages"></div>
  <div class="chat-choices" id="chat-choices"></div>
  <div class="chat-input-wrap" id="chat-input-wrap" style="display:none">
    <input type="text" id="chat-input" class="chat-input" placeholder="Votre réponse...">
    <button id="chat-send" class="chat-send">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
    </button>
  </div>
</div>

<style>
.chat-trigger {
  position: fixed; bottom: 52px; right: 24px; z-index: 500;
  width: 52px; height: 52px; border-radius: 50%;
  background: var(--encre); color: var(--blanc);
  border: var(--border); box-shadow: var(--shadow-brutalist);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; transition: all 0.15s var(--ease);
}
.chat-trigger:hover { background: var(--rouge); box-shadow: var(--shadow-rouge); transform: translate(-2px,-2px); }
.chat-dot {
  position: absolute; top: 4px; right: 4px;
  width: 10px; height: 10px; background: var(--vert);
  border-radius: 50%; border: 2px solid var(--fond);
}
.chat-popup {
  position: fixed; bottom: 116px; right: 24px; z-index: 500;
  width: 320px; height: 480px;
  background: var(--fond); border: var(--border);
  box-shadow: var(--shadow-lg);
  display: flex; flex-direction: column;
}
.chat-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: var(--space-md); background: var(--encre); color: var(--blanc);
}
.chat-header-logo { font-family: var(--font-display); font-weight: 800; font-size: 0.9rem; }
.chat-header-status { font-size: 0.72rem; color: var(--gris3); display: flex; align-items: center; gap: 4px; }
.chat-status-dot { width: 6px; height: 6px; background: var(--vert); border-radius: 50%; }
.chat-close { background: none; border: none; color: var(--gris3); cursor: pointer; }
.chat-messages { flex: 1; overflow-y: auto; padding: var(--space-md); display: flex; flex-direction: column; gap: var(--space-sm); }
.chat-msg { max-width: 85%; padding: 8px 12px; font-size: 0.82rem; line-height: 1.5; }
.chat-msg-bot { background: var(--gris1); border: var(--border-light); align-self: flex-start; }
.chat-msg-user { background: var(--encre); color: var(--blanc); align-self: flex-end; }
.chat-msg-typing { display: flex; gap: 4px; align-items: center; padding: 12px; background: var(--gris1); border: var(--border-light); align-self: flex-start; }
.chat-msg-typing span { width: 6px; height: 6px; background: var(--gris3); border-radius: 50%; animation: typing-bounce 0.8s infinite; }
.chat-msg-typing span:nth-child(2) { animation-delay: 0.15s; }
.chat-msg-typing span:nth-child(3) { animation-delay: 0.3s; }
@keyframes typing-bounce { 0%,80%,100% { transform: translateY(0); } 40% { transform: translateY(-6px); } }
.chat-choices { padding: var(--space-sm) var(--space-md); display: flex; flex-direction: column; gap: var(--space-xs); border-top: var(--border-light); }
.chat-choice-btn {
  padding: 8px 12px; border: var(--border-light); background: var(--blanc);
  font-family: var(--font-body); font-size: 0.8rem; cursor: pointer; text-align: left;
  transition: all 0.12s; color: var(--encre);
}
.chat-choice-btn:hover { border-color: var(--encre); background: var(--gris1); }
.chat-choice-back { color: var(--gris3); font-size: 0.75rem; border-style: dashed; }
.chat-input-wrap { display: flex; border-top: var(--border); }
.chat-input { flex: 1; padding: 10px var(--space-md); border: none; background: var(--blanc); font-family: var(--font-body); font-size: 0.82rem; outline: none; }
.chat-send { padding: 10px 14px; background: var(--encre); color: var(--blanc); border: none; cursor: pointer; transition: background 0.15s; }
.chat-send:hover { background: var(--rouge); }
@media (max-width: 480px) {
  .chat-popup { right: 0; left: 0; bottom: 60px; width: 100%; height: 70vh; }
}
</style>

<script is:inline>
(function() {
  var PRICE_FMT = function(n) { return new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n); };

  // Arbre de conversation
  var TREE = {
    root: {
      bot: "Bonjour ! Je suis l'assistante de l'atelier Salicorne. Comment puis-je vous aider ?",
      choices: [
        { label: "Suivre ma commande", next: 'tracking_ask' },
        { label: "Conseil produit", next: 'conseil_cat' },
        { label: "Livraison & retours", next: 'livraison' },
        { label: "Visiter l'atelier", next: 'atelier' },
        { label: "Parler à quelqu'un", next: 'parler_ask' },
      ]
    },
    tracking_ask: {
      bot: "Indiquez votre numéro de commande (format SAL-XXXXXX) :",
      input: true,
      inputHandler: function(val) {
        val = val.trim().toUpperCase();
        if (/^SAL-\d{6}$/.test(val)) {
          var n = parseInt(val.replace('SAL-',''), 10);
          var status = n % 2 === 0
            ? "Votre commande " + val + " est <strong>en cours de préparation</strong>. Expédition prévue sous 48h."
            : "Votre commande " + val + " a été <strong>expédiée</strong>. Suivi disponible sous 24h sur votre email.";
          return { bot: status, choices: [{ label: "Menu principal", next: 'root' }] };
        } else {
          return { bot: "Ce numéro ne correspond à aucune commande. Vérifiez le format SAL-XXXXXX.", choices: [{ label: "Réessayer", next: 'tracking_ask' }, { label: "Menu principal", next: 'root' }] };
        }
      }
    },
    conseil_cat: {
      bot: "Quelle catégorie vous intéresse ?",
      choices: [
        { label: "Bijoux", next: 'conseil_bijoux' },
        { label: "Vêtements", next: 'conseil_vetements' },
        { label: "Céramiques", next: 'conseil_ceramiques' },
        { label: "Accessoires", next: 'conseil_accessoires' },
        { label: "← Menu principal", next: 'root' },
      ]
    },
    conseil_bijoux: {
      bot: "Nos bijoux sont faits en résine époxy avec inclusions naturelles (ambre, végétaux), en laiton doré ou en céramique émaillée. Chaque pièce est unique.",
      choices: [{ label: "Voir les bijoux", link: '/catalogue?cat=bijoux' }, { label: "← Catégories", next: 'conseil_cat' }]
    },
    conseil_vetements: {
      bot: "Nos vêtements sont taillés en lin, coton bio GOTS et laine mérinos. Tailles XS à XXL disponibles. Coupe souple adaptée à toutes les morphologies.",
      choices: [{ label: "Voir les vêtements", link: '/catalogue?cat=vetements' }, { label: "← Catégories", next: 'conseil_cat' }]
    },
    conseil_ceramiques: {
      bot: "Nos céramiques en grès chamotté passent au four (sauf émaux délicats) et au lave-vaisselle programme délicat. Chaque pièce porte les légères variations du tournage main.",
      choices: [{ label: "Voir les céramiques", link: '/catalogue?cat=ceramiques' }, { label: "← Catégories", next: 'conseil_cat' }]
    },
    conseil_accessoires: {
      bot: "Sacs, ceintures, écharpes — nos accessoires sont en cuir tannage végétal, lin brut et paille tressée main. Matières naturelles qui se patinent avec le temps.",
      choices: [{ label: "Voir les accessoires", link: '/catalogue?cat=accessoires' }, { label: "← Catégories", next: 'conseil_cat' }]
    },
    livraison: {
      bot: "Que souhaitez-vous savoir ?",
      choices: [
        { label: "Délais de livraison", next: 'livraison_delais' },
        { label: "Tarifs", next: 'livraison_tarifs' },
        { label: "Retours", next: 'livraison_retours' },
        { label: "← Menu principal", next: 'root' },
      ]
    },
    livraison_delais: {
      bot: "Colissimo : 3–5 jours ouvrés. Mondial Relay : 5–7 jours. Chronopost : 24–48h. Retrait atelier : dès le lendemain.",
      choices: [{ label: "← Livraison", next: 'livraison' }, { label: "Menu principal", next: 'root' }]
    },
    livraison_tarifs: {
      bot: "Colissimo 6,50 € · Mondial Relay 4,50 € · Chronopost 14 €. Livraison offerte dès 80 € d'achat (Colissimo). Retrait atelier gratuit.",
      choices: [{ label: "← Livraison", next: 'livraison' }, { label: "Menu principal", next: 'root' }]
    },
    livraison_retours: {
      bot: "Retours acceptés sous 30 jours, frais de retour offerts. Produit dans son emballage d'origine. Remboursement sous 5 jours ouvrés.",
      choices: [{ label: "← Livraison", next: 'livraison' }, { label: "Menu principal", next: 'root' }]
    },
    atelier: {
      bot: "Notre atelier est situé au 12 rue de l'Arsenal, Rochefort (17300). Ouvert du mardi au samedi, 10h–18h. Visites sur rendez-vous les lundis.",
      choices: [{ label: "Nous contacter", link: '/contact' }, { label: "Menu principal", next: 'root' }]
    },
    parler_ask: {
      bot: "Laissez-nous votre email, nous vous répondrons sous 24h :",
      input: true,
      inputPlaceholder: "votre@email.fr",
      inputHandler: function(val) {
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())) {
          return { bot: "Merci ! Nous vous répondrons sous 24h à <strong>" + val.trim() + "</strong>. À bientôt !", choices: [{ label: "Menu principal", next: 'root' }] };
        } else {
          return { bot: "Format d'email invalide. Réessayez :", choices: [{ label: "← Retour", next: 'root' }] };
        }
      }
    },
  };

  var popup = document.getElementById('chat-popup');
  var trigger = document.getElementById('chat-trigger');
  var closeBtn = document.getElementById('chat-close');
  var messagesEl = document.getElementById('chat-messages');
  var choicesEl = document.getElementById('chat-choices');
  var inputWrap = document.getElementById('chat-input-wrap');
  var inputEl = document.getElementById('chat-input');
  var sendBtn = document.getElementById('chat-send');
  var currentInputHandler = null;

  if (!popup || !trigger) return;

  function addMessage(text, role) {
    var div = document.createElement('div');
    div.className = 'chat-msg chat-msg-' + role;
    div.innerHTML = text; // bot HTML allowed (internal content only)
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showTyping(cb) {
    var div = document.createElement('div');
    div.className = 'chat-msg-typing';
    div.innerHTML = '<span></span><span></span><span></span>';
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    setTimeout(function() { if (div.parentNode) div.parentNode.removeChild(div); cb(); }, 900 + Math.random() * 600);
  }

  function renderNode(node) {
    inputWrap.style.display = 'none';
    choicesEl.innerHTML = '';
    currentInputHandler = null;
    addMessage(node.bot, 'bot');

    if (node.input) {
      currentInputHandler = node.inputHandler;
      inputWrap.style.display = 'flex';
      if (node.inputPlaceholder && inputEl) inputEl.placeholder = node.inputPlaceholder;
      if (inputEl) { inputEl.value = ''; setTimeout(function() { inputEl.focus(); }, 100); }
    } else if (node.choices) {
      node.choices.forEach(function(c) {
        var btn = document.createElement('button');
        btn.className = 'chat-choice-btn' + (c.label.startsWith('←') ? ' chat-choice-back' : '');
        btn.textContent = c.label;
        btn.addEventListener('click', function() {
          addMessage(c.label, 'user');
          if (c.link) { setTimeout(function() { window.location.href = c.link; }, 300); return; }
          showTyping(function() { goTo(c.next); });
        });
        choicesEl.appendChild(btn);
      });
    }
  }

  function goTo(nodeKey) {
    var node = TREE[nodeKey];
    if (node) renderNode(node); else renderNode(TREE.root);
  }

  function handleInput() {
    if (!inputEl || !currentInputHandler) return;
    var val = inputEl.value.trim();
    if (!val) return;
    addMessage(val, 'user');
    inputWrap.style.display = 'none';
    var result = currentInputHandler(val);
    showTyping(function() { renderNode(result); });
  }

  if (sendBtn) sendBtn.addEventListener('click', handleInput);
  if (inputEl) inputEl.addEventListener('keydown', function(e) { if (e.key === 'Enter') handleInput(); });

  trigger.addEventListener('click', function() {
    var isOpen = popup.style.display !== 'none';
    popup.style.display = isOpen ? 'none' : 'flex';
    if (!isOpen) {
      var greeted = window.SaliStore && window.SaliStore.getSessionFlag('chatGreetingSeen');
      if (!greeted) {
        if (window.SaliStore) window.SaliStore.setSessionFlag('chatGreetingSeen', true);
        showTyping(function() { goTo('root'); });
      }
    }
  });
  if (closeBtn) closeBtn.addEventListener('click', function() { popup.style.display = 'none'; });

  // Auto-greet after 3s first visit
  setTimeout(function() {
    var seen = window.SaliStore && window.SaliStore.getSessionFlag('chatGreetingSeen');
    if (!seen && popup.style.display === 'none') {
      if (window.SaliStore) window.SaliStore.setSessionFlag('chatGreetingSeen', true);
      popup.style.display = 'flex';
      showTyping(function() { goTo('root'); });
    }
  }, 3000);
})();
</script>
```

- [ ] **Step 2 : Ajouter Chatbot dans Layout.astro**

Dans `src/components/layout/Layout.astro`, après l'import de DemoBanner, ajouter :
```astro
import Chatbot from '../ui/Chatbot.astro';
```
Et dans le body, avant `<DemoBanner />` :
```astro
<Chatbot />
```

- [ ] **Step 3 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0

- [ ] **Step 4 : Commit**

```bash
git add src/components/ui/Chatbot.astro src/components/layout/Layout.astro
git commit -m "feat: ajouter chatbot widget avec arbre de conversation complet"
```

---

### Task 8 : Page d'accueil

**Files:**
- Create: `src/components/home/BentoHero.astro`
- Create: `src/components/home/Marquee.astro`
- Create: `src/components/home/FeaturedProducts.astro`
- Create: `src/components/home/BlogPreview.astro`
- Modify: `src/pages/index.astro`

- [ ] **Step 1 : Créer src/components/home/BentoHero.astro**

```astro
---
---
<section class="bento-hero">
  <!-- Cellule texte : col 1, spans 2 lignes -->
  <div class="bento-cell bento-text">
    <span class="bento-eyebrow">Créations artisanales · Rochefort</span>
    <h1 class="bento-headline">FAIT<br>À LA<br>MAIN.</h1>
    <p class="bento-sub">Des pièces uniques façonnées dans notre atelier rochefortais, avec des matières naturelles sourcées localement.</p>
    <div class="bento-ctas">
      <a href="/catalogue" class="btn btn-primary">Explorer →</a>
      <a href="/atelier" class="bento-link">Notre atelier ↗</a>
    </div>
    <div class="bento-stats">
      <div><strong>240+</strong><span>pièces créées</span></div>
      <div><strong>100%</strong><span>fait France</span></div>
      <div><strong>4.9★</strong><span>satisfaction</span></div>
    </div>
  </div>

  <!-- Cellule bijou : col 2, ligne 1 -->
  <div class="bento-cell bento-product">
    <div class="art-ring"></div>
    <div class="bento-product-label">
      <span>Bague Résine Ambre</span>
      <strong>45 €</strong>
    </div>
  </div>

  <!-- Cellule stats rouge : col 3, ligne 1 -->
  <div class="bento-cell bento-rouge">
    <div class="bento-rouge-item"><span class="bento-rouge-num">8</span><span>matières naturelles</span></div>
    <div class="bento-rouge-item"><span class="bento-rouge-num">7</span><span>univers créatifs</span></div>
    <div class="bento-rouge-item"><span class="bento-rouge-num">24</span><span>créations uniques</span></div>
  </div>

  <!-- Cellule vêtement : col 2, ligne 2 -->
  <div class="bento-cell bento-product">
    <div class="art-dress"></div>
    <div class="bento-product-label">
      <span>Robe Lin Naturel</span>
      <strong>145 €</strong>
    </div>
  </div>

  <!-- Cellule vase : col 3, ligne 2 -->
  <div class="bento-cell bento-product">
    <div class="art-vase"></div>
    <div class="bento-product-label">
      <span>Vase Grès Sigillé</span>
      <strong>78 €</strong>
    </div>
  </div>
</section>

<style>
.bento-hero {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  grid-template-rows: 320px 200px;
  border-bottom: var(--border);
}
.bento-cell { border-right: var(--border); border-bottom: var(--border); overflow: hidden; position: relative; }
.bento-cell:last-child, .bento-cell:nth-child(3) { border-right: none; }
.bento-text {
  grid-row: 1 / 3; padding: var(--space-2xl) var(--space-xl);
  display: flex; flex-direction: column; justify-content: center; gap: var(--space-md);
  background: var(--blanc);
}
.bento-eyebrow { font-family: var(--font-display); font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: var(--gris3); }
.bento-headline { font-size: clamp(4rem, 7vw, 6rem); line-height: 0.95; color: var(--encre); }
.bento-sub { font-size: 0.9rem; max-width: 340px; color: var(--encre2); }
.bento-ctas { display: flex; gap: var(--space-md); align-items: center; margin-top: var(--space-sm); }
.bento-link { font-family: var(--font-display); font-weight: 700; font-size: 0.85rem; border-bottom: 2px solid var(--encre); padding-bottom: 2px; transition: color 0.15s; }
.bento-link:hover { color: var(--rouge); border-color: var(--rouge); }
.bento-stats { display: flex; gap: var(--space-xl); margin-top: var(--space-sm); }
.bento-stats div { display: flex; flex-direction: column; gap: 2px; }
.bento-stats strong { font-family: var(--font-display); font-size: 1.2rem; font-weight: 800; }
.bento-stats span { font-size: 0.72rem; color: var(--gris3); text-transform: uppercase; letter-spacing: 0.06em; }

/* Cellules produits */
.bento-product { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--space-md); background: var(--gris1); cursor: pointer; transition: background 0.2s; }
.bento-product:hover { background: var(--gris2); }
.bento-product-label { text-align: center; }
.bento-product-label span { display: block; font-size: 0.75rem; color: var(--gris3); }
.bento-product-label strong { font-family: var(--font-display); font-size: 1rem; }

/* Cellule rouge */
.bento-rouge { background: var(--rouge); color: var(--blanc); display: flex; flex-direction: column; justify-content: center; gap: var(--space-lg); padding: var(--space-xl); }
.bento-rouge-item { display: flex; flex-direction: column; gap: 2px; }
.bento-rouge-num { font-family: var(--font-display); font-size: 2rem; font-weight: 800; line-height: 1; }
.bento-rouge-item span:last-child { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.08em; opacity: 0.8; }

/* CSS Art */
.art-ring {
  width: 80px; height: 80px; border-radius: 50%;
  border: 12px solid transparent;
  background: radial-gradient(circle at 40% 35%, #D4860B 0%, #8B4513 40%, #4A2504 100%);
  background-clip: padding-box;
  box-shadow: 0 0 0 3px var(--encre), 4px 8px 16px rgba(0,0,0,0.3);
  position: relative;
}
.art-dress {
  width: 60px; height: 90px;
  background: linear-gradient(160deg, #D4C5A9 0%, #B8A88A 100%);
  clip-path: polygon(30% 0%, 70% 0%, 90% 15%, 100% 100%, 0% 100%, 10% 15%);
  border: 2px solid var(--encre);
}
.art-vase {
  width: 50px; height: 80px;
  background: linear-gradient(180deg, #8B6914 0%, #5A4410 100%);
  border: 2px solid var(--encre);
  border-radius: 0 0 40% 40%;
  clip-path: polygon(20% 0%, 80% 0%, 95% 8%, 100% 100%, 0% 100%, 5% 8%);
}

@media (max-width: 768px) {
  .bento-hero { grid-template-columns: 1fr; grid-template-rows: auto; }
  .bento-text { grid-row: auto; }
  .bento-rouge { display: none; }
}
</style>
```

- [ ] **Step 2 : Créer src/components/home/Marquee.astro**

```astro
---
---
<div class="marquee-wrap">
  <div class="marquee-track">
    <span class="marquee-content" aria-hidden="true">
      Livraison offerte dès 80 € &nbsp;·&nbsp; Pièces uniques &nbsp;·&nbsp; Retours 30 jours &nbsp;·&nbsp; Atelier à Rochefort &nbsp;·&nbsp; Fait main en France &nbsp;·&nbsp; Matières naturelles certifiées &nbsp;·&nbsp;
      Livraison offerte dès 80 € &nbsp;·&nbsp; Pièces uniques &nbsp;·&nbsp; Retours 30 jours &nbsp;·&nbsp; Atelier à Rochefort &nbsp;·&nbsp; Fait main en France &nbsp;·&nbsp; Matières naturelles certifiées &nbsp;·&nbsp;
    </span>
  </div>
</div>

<style>
.marquee-wrap { background: var(--encre); border-bottom: var(--border); overflow: hidden; padding: 12px 0; }
.marquee-track { display: flex; }
.marquee-content {
  font-family: var(--font-display); font-size: 0.8rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.1em; color: var(--blanc);
  white-space: nowrap;
  animation: marquee-scroll 28s linear infinite;
}
</style>
```

- [ ] **Step 3 : Créer src/components/home/FeaturedProducts.astro**

```astro
---
import { getFeaturedProducts } from '../../data/products';
const featured = getFeaturedProducts(6);
---
<section class="featured">
  <div class="container">
    <div class="featured-header">
      <h2>Nos créations</h2>
      <a href="/catalogue" class="btn btn-outline">Voir tout le catalogue →</a>
    </div>
    <div class="products-grid">
      {featured.map(p => (
        <a href={`/produits/${p.slug}`} class="product-card">
          <div class="product-card-img">
            <div class={`art-${p.artType}`}></div>
            {p.isNew && <span class="badge badge-rouge">Nouveau</span>}
            {p.isExclusive && <span class="badge badge-encre">Exclusif</span>}
            {p.stock === 0 && <span class="badge" style="background:var(--gris2)">Rupture</span>}
          </div>
          <div class="product-card-info">
            <span class="product-card-cat">{p.categoryId}</span>
            <h3 class="product-card-name">{p.name}</h3>
            <div class="product-card-price">
              <strong>{p.price} €</strong>
              {p.comparePrice && <s>{p.comparePrice} €</s>}
            </div>
          </div>
        </a>
      ))}
    </div>
  </div>
</section>

<style>
.featured { padding: var(--space-2xl) 0; border-bottom: var(--border); }
.featured-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-xl); }
.featured-header h2 { font-size: clamp(1.5rem, 3vw, 2rem); }
.products-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; background: var(--gris2); border: var(--border); }
.product-card { background: var(--fond); display: flex; flex-direction: column; transition: background 0.15s; }
.product-card:hover { background: var(--gris1); }
.product-card-img { aspect-ratio: 3/4; background: var(--gris1); position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; border-bottom: 1px solid var(--gris2); }
.product-card-img .badge { position: absolute; top: var(--space-sm); left: var(--space-sm); }
.product-card-info { padding: var(--space-md); }
.product-card-cat { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--gris3); font-family: var(--font-display); }
.product-card-name { font-size: 0.95rem; font-weight: 700; margin: 4px 0; }
.product-card-price strong { font-family: var(--font-display); color: var(--rouge); font-size: 1rem; }
.product-card-price s { color: var(--gris3); font-size: 0.8rem; margin-left: 6px; }
/* CSS Art generiques par type */
[class^="art-"] { width: 60px; height: 80px; background: var(--gris2); }
.art-ring { width:70px;height:70px;border-radius:50%;border:10px solid #D4860B;box-shadow:0 0 0 2px var(--encre); }
.art-necklace { width:4px;height:80px;background:linear-gradient(#D4860B,#8B6914);border-radius:2px;box-shadow:0 0 0 2px var(--encre); }
.art-earrings { width:8px;height:60px;background:#D4860B;border-radius:4px;box-shadow:4px 0 0 var(--encre); }
.art-bracelet { width:70px;height:20px;border:4px solid #8B4513;border-radius:10px;box-shadow:2px 2px 0 var(--encre); }
.art-dress { width:60px;height:90px;background:linear-gradient(160deg,#D4C5A9,#B8A88A);clip-path:polygon(30% 0%,70% 0%,90% 15%,100% 100%,0% 100%,10% 15%);border:2px solid var(--encre); }
.art-blouse { width:70px;height:70px;background:linear-gradient(160deg,#F5F0E8,#E8E0D0);clip-path:polygon(20% 0%,80% 0%,100% 30%,100% 100%,0% 100%,0% 30%);border:2px solid var(--encre); }
.art-trousers { width:60px;height:90px;background:linear-gradient(180deg,#1A1A1A,#2A2A2A);clip-path:polygon(15% 0%,85% 0%,85% 50%,60% 50%,60% 100%,40% 100%,40% 50%,15% 50%);border:2px solid var(--encre); }
.art-jacket { width:70px;height:80px;background:linear-gradient(160deg,#1A1A1A,#2A2822);clip-path:polygon(15% 0%,85% 0%,95% 20%,95% 100%,5% 100%,5% 20%);border:2px solid var(--encre); }
.art-vase { width:50px;height:80px;background:linear-gradient(180deg,#8B6914,#5A4410);border:2px solid var(--encre);border-radius:0 0 40% 40%;clip-path:polygon(20% 0%,80% 0%,95% 8%,100% 100%,0% 100%,5% 8%); }
.art-bowl { width:80px;height:40px;background:radial-gradient(ellipse at 50% 0%,#5A4410,#2A1A04);border:2px solid var(--encre);border-radius:0 0 50% 50%; }
.art-cup { width:55px;height:55px;background:linear-gradient(160deg,#F5F0E8,#E8E0D0);border:2px solid var(--encre);border-radius:4px 4px 8px 8px; }
.art-plate { width:80px;height:80px;background:radial-gradient(circle,#F5F0E8,#D4C5A9);border:2px solid var(--encre);border-radius:50%; }
.art-bag { width:65px;height:70px;background:linear-gradient(160deg,#D4C5A9,#8B6914);border:2px solid var(--encre);border-radius:4px; }
.art-belt { width:90px;height:14px;background:linear-gradient(90deg,#D4C5A9,#8B6914);border:2px solid var(--encre);border-radius:7px; }
.art-hat { width:80px;height:40px;background:linear-gradient(160deg,#E8D998,#C4A832);border:2px solid var(--encre);border-radius:0 0 50% 50%; }
.art-scarf { width:20px;height:90px;background:linear-gradient(180deg,#D4C5A9,#B8A88A);border:2px solid var(--encre);border-radius:4px; }
.art-cushion { width:70px;height:70px;background:linear-gradient(160deg,#F5F0E8,#D4C5A9);border:2px solid var(--encre);border-radius:8px; }
.art-plaid { width:80px;height:60px;background:repeating-linear-gradient(45deg,#D4C5A9,#D4C5A9 4px,#B8A88A 4px,#B8A88A 8px);border:2px solid var(--encre); }
.art-candle { width:30px;height:70px;background:linear-gradient(180deg,#E8D998,#C4A832);border:2px solid var(--encre); }
.art-notebook { width:55px;height:75px;background:linear-gradient(160deg,#8B4513,#5A2D0C);border:2px solid var(--encre);border-radius:2px 8px 8px 2px; }
.art-illustration { width:70px;height:90px;background:linear-gradient(160deg,#E8F4F8,#B0D4E4);border:2px solid var(--encre); }
.art-cards { width:80px;height:55px;background:#F5F0E8;border:2px solid var(--encre);border-radius:4px; }
.art-soap { width:60px;height:35px;background:linear-gradient(160deg,#C8D4BC,#8FAB7E);border:2px solid var(--encre);border-radius:6px; }
.art-cream { width:40px;height:70px;background:linear-gradient(180deg,#F5F0E8,#E0D4C4);border:2px solid var(--encre);border-radius:4px 4px 8px 8px; }
@media (max-width: 768px) {
  .products-grid { grid-template-columns: repeat(2, 1fr); }
  .featured-header { flex-direction: column; align-items: flex-start; gap: var(--space-md); }
}
</style>
```

- [ ] **Step 4 : Créer src/components/home/BlogPreview.astro**

```astro
---
import { getRecentArticles } from '../../data/blog';
const articles = getRecentArticles(3);
---
<section class="blog-preview">
  <div class="container">
    <div class="featured-header">
      <h2>Le journal de l'atelier</h2>
      <a href="/blog" class="btn btn-outline">Tous les articles →</a>
    </div>
    <div class="blog-preview-grid">
      {articles.map(a => (
        <a href={`/blog/${a.slug}`} class="blog-card">
          <div class="blog-card-img">
            <div class={`art-${a.artType}`}></div>
          </div>
          <div class="blog-card-info">
            <span class="blog-card-cat">{a.category}</span>
            <h3 class="blog-card-title">{a.title}</h3>
            <p class="blog-card-excerpt">{a.excerpt}</p>
            <span class="blog-card-meta">{new Date(a.date).toLocaleDateString('fr-FR', {day:'numeric',month:'long',year:'numeric'})} · {a.readTime} min</span>
          </div>
        </a>
      ))}
    </div>
  </div>
</section>

<style>
.blog-preview { padding: var(--space-2xl) 0; }
.blog-preview-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; background: var(--gris2); border: var(--border); }
.blog-card { background: var(--fond); display: flex; flex-direction: column; transition: background 0.15s; }
.blog-card:hover { background: var(--gris1); }
.blog-card-img { height: 160px; background: var(--gris1); display: flex; align-items: center; justify-content: center; border-bottom: 1px solid var(--gris2); }
.blog-card-info { padding: var(--space-md); display: flex; flex-direction: column; gap: 6px; }
.blog-card-cat { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--rouge); font-family: var(--font-display); font-weight: 700; }
.blog-card-title { font-size: 0.95rem; font-weight: 700; line-height: 1.3; }
.blog-card-excerpt { font-size: 0.8rem; color: var(--gris3); line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.blog-card-meta { font-size: 0.72rem; color: var(--gris3); margin-top: auto; }
/* CSS art for blog */
.art-workshop { width:80px;height:60px;background:linear-gradient(160deg,#C4A832,#8B6914);border:2px solid var(--encre); }
.art-jewelry { width:60px;height:60px;border-radius:50%;border:8px solid #D4860B;box-shadow:0 0 0 2px var(--encre); }
.art-fabric { width:80px;height:60px;background:repeating-linear-gradient(0deg,#D4C5A9,#D4C5A9 4px,#B8A88A 4px,#B8A88A 8px);border:2px solid var(--encre); }
.art-pottery { width:60px;height:80px;background:radial-gradient(ellipse at 50% 40%,#8B6914,#4A2504);border:2px solid var(--encre);border-radius:4px 4px 40% 40%; }
.art-soap { width:60px;height:35px;background:linear-gradient(160deg,#C8D4BC,#8FAB7E);border:2px solid var(--encre);border-radius:6px; }
@media (max-width: 768px) { .blog-preview-grid { grid-template-columns: 1fr; } }
</style>
```

- [ ] **Step 5 : Mettre à jour src/pages/index.astro**

```astro
---
import Layout from '../components/layout/Layout.astro';
import BentoHero from '../components/home/BentoHero.astro';
import Marquee from '../components/home/Marquee.astro';
import FeaturedProducts from '../components/home/FeaturedProducts.astro';
import BlogPreview from '../components/home/BlogPreview.astro';
---
<Layout title="Accueil" description="Boutique Salicorne — Créations artisanales faites main à Rochefort.">
  <BentoHero />
  <Marquee />
  <FeaturedProducts />
  <BlogPreview />
</Layout>
```

- [ ] **Step 6 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0, `dist/index.html` contient les sections bento, marquee, produits, blog

- [ ] **Step 7 : Commit**

```bash
git add src/components/home/ src/pages/index.astro
git commit -m "feat: ajouter page d'accueil (BentoHero, Marquee, FeaturedProducts, BlogPreview)"
```


---

### Task 9 : Page catalogue

**Files:**
- Create: `src/components/catalogue/FilterSidebar.astro`
- Create: `src/components/catalogue/SortBar.astro`
- Create: `src/components/catalogue/ProductCard.astro`
- Create: `src/pages/catalogue.astro`

- [ ] **Step 1 : Créer src/components/catalogue/ProductCard.astro**

```astro
---
import type { Product } from '../../data/products';
interface Props { product: Product; }
const { product: p } = Astro.props;
---
<a href={`/produits/${p.slug}`} class="pcard" data-category={p.categoryId} data-price={p.price} data-rating={p.rating} data-stock={p.stock}>
  <div class="pcard-img">
    <div class={`art-${p.artType}`}></div>
    {p.isNew && <span class="badge badge-rouge" style="position:absolute;top:8px;left:8px">Nouveau</span>}
    {p.isExclusive && <span class="badge badge-encre" style="position:absolute;top:8px;left:8px">Exclusif</span>}
    {p.stock === 0 && <span class="badge" style="position:absolute;top:8px;left:8px;background:var(--gris2)">Rupture</span>}
    <div class="pcard-hover">
      <button class="btn btn-primary pcard-atc" data-slug={p.slug} data-name={p.name} data-price={p.price} data-art={p.artType}>+ Ajouter</button>
      <button class="pcard-fav" data-slug={p.slug} aria-label="Favoris">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
    </div>
  </div>
  <div class="pcard-info">
    <span class="pcard-cat">{p.categoryId}</span>
    <h3 class="pcard-name">{p.name}</h3>
    <p class="pcard-short">{p.shortDescription}</p>
    <div class="pcard-price">
      <strong>{p.price} €</strong>
      {p.comparePrice && <s>{p.comparePrice} €</s>}
    </div>
    <div class="pcard-rating">
      {"★".repeat(Math.round(p.rating))}{"☆".repeat(5 - Math.round(p.rating))}
      <span>({p.reviewCount})</span>
    </div>
  </div>
</a>

<style>
.pcard { display:flex;flex-direction:column;background:var(--fond);transition:background 0.15s; }
.pcard:hover { background:var(--gris1); }
.pcard-img { aspect-ratio:3/4;background:var(--gris1);position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;border-bottom:1px solid var(--gris2); }
.pcard-hover { position:absolute;inset:0;background:rgba(10,10,10,0.05);display:flex;align-items:flex-end;gap:8px;padding:var(--space-md);opacity:0;transition:opacity 0.2s; }
.pcard:hover .pcard-hover { opacity:1; }
.pcard-atc { font-size:0.75rem;padding:8px 12px;flex:1; }
.pcard-fav { width:36px;height:36px;border:var(--border);background:var(--blanc);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all 0.15s;flex-shrink:0; }
.pcard-fav:hover,.pcard-fav.active { background:var(--rouge);color:var(--blanc);border-color:var(--rouge); }
.pcard-info { padding:var(--space-md);display:flex;flex-direction:column;gap:4px; }
.pcard-cat { font-size:0.68rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--gris3);font-family:var(--font-display); }
.pcard-name { font-size:0.9rem;font-weight:700; }
.pcard-short { font-size:0.77rem;color:var(--gris3);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden; }
.pcard-price strong { font-family:var(--font-display);color:var(--rouge);font-size:1rem; }
.pcard-price s { color:var(--gris3);font-size:0.8rem;margin-left:6px; }
.pcard-rating { font-size:0.72rem;color:#C4A832; }
.pcard-rating span { color:var(--gris3);margin-left:4px; }
</style>
```

- [ ] **Step 2 : Créer src/components/catalogue/FilterSidebar.astro**

```astro
---
import { categories } from '../../data/categories';
import { attributes } from '../../data/attributes';
---
<aside class="filter-sidebar" id="filter-sidebar">
  <div class="filter-section">
    <h3 class="filter-title">Catégories</h3>
    {categories.map(cat => (
      <div class="filter-cat">
        <label class="filter-check">
          <input type="checkbox" name="cat" value={cat.id} class="filter-input">
          <span>{cat.name}</span>
        </label>
        <div class="filter-subcats">
          {cat.subcategories.map(sub => (
            <label class="filter-check filter-check-sub">
              <input type="checkbox" name="subcat" value={sub.id} class="filter-input">
              <span>{sub.name}</span>
            </label>
          ))}
        </div>
      </div>
    ))}
  </div>

  <div class="filter-section">
    <h3 class="filter-title">Prix</h3>
    <div class="filter-range">
      <input type="range" id="price-min" min="0" max="250" value="0" step="5">
      <input type="range" id="price-max" min="0" max="250" value="250" step="5">
      <div class="filter-range-labels">
        <span id="price-min-label">0 €</span>
        <span id="price-max-label">250 €</span>
      </div>
    </div>
  </div>

  <div class="filter-section">
    <h3 class="filter-title">Matière</h3>
    {attributes.find(a => a.id === 'matiere')?.values.map(v => (
      <label class="filter-check">
        <input type="checkbox" name="matiere" value={v.id} class="filter-input">
        <span>{v.label}</span>
      </label>
    ))}
  </div>

  <div class="filter-section">
    <h3 class="filter-title">Disponibilité</h3>
    <label class="filter-check">
      <input type="checkbox" name="dispo" value="stock" class="filter-input">
      <span>En stock</span>
    </label>
    <label class="filter-check">
      <input type="checkbox" name="dispo" value="order" class="filter-input">
      <span>Sur commande</span>
    </label>
  </div>

  <button class="btn btn-outline filter-reset" id="filter-reset" style="width:100%;justify-content:center;margin-top:var(--space-md)">
    Réinitialiser les filtres
  </button>
</aside>

<style>
.filter-sidebar { width:200px;flex-shrink:0;border-right:var(--border);padding-right:var(--space-xl); }
.filter-section { margin-bottom:var(--space-xl); }
.filter-title { font-size:0.75rem;text-transform:uppercase;letter-spacing:0.08em;font-family:var(--font-display);margin-bottom:var(--space-md); }
.filter-cat { margin-bottom:var(--space-sm); }
.filter-subcats { padding-left:var(--space-md);display:none; }
.filter-cat:has(input:checked) .filter-subcats { display:block; }
.filter-check { display:flex;align-items:center;gap:var(--space-sm);cursor:pointer;padding:4px 0; }
.filter-check span { font-size:0.82rem;color:var(--encre2); }
.filter-check-sub span { font-size:0.77rem;color:var(--gris3); }
.filter-check input[type="checkbox"] { accent-color:var(--rouge);cursor:pointer; }
.filter-range { display:flex;flex-direction:column;gap:var(--space-sm); }
.filter-range input[type="range"] { accent-color:var(--rouge);cursor:pointer; }
.filter-range-labels { display:flex;justify-content:space-between;font-size:0.78rem;font-family:var(--font-display);font-weight:700; }
@media (max-width: 768px) { .filter-sidebar { display:none; } }
</style>
```

- [ ] **Step 3 : Créer src/pages/catalogue.astro**

```astro
---
import Layout from '../components/layout/Layout.astro';
import ProductCard from '../components/catalogue/ProductCard.astro';
import FilterSidebar from '../components/catalogue/FilterSidebar.astro';
import { products } from '../data/products';
const published = products.filter(p => p.status === 'published');
---
<Layout title="Catalogue" description="Tous nos produits artisanaux.">
  <div class="container catalogue-page">
    <div class="catalogue-top">
      <h1 class="catalogue-title">Catalogue</h1>
      <div class="sort-bar" id="sort-bar">
        <span id="result-count">{published.length} créations</span>
        <select id="sort-select" class="sort-select">
          <option value="newest">Nouveautés</option>
          <option value="price-asc">Prix croissant</option>
          <option value="price-desc">Prix décroissant</option>
          <option value="rating">Mieux notés</option>
        </select>
      </div>
    </div>
    <div class="catalogue-layout">
      <FilterSidebar />
      <div class="catalogue-grid" id="catalogue-grid">
        {published.map(p => <ProductCard product={p} />)}
      </div>
    </div>
  </div>
</Layout>

<style>
.catalogue-page { padding: var(--space-xl) 0 var(--space-3xl); }
.catalogue-top { display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-xl);padding-bottom:var(--space-lg);border-bottom:var(--border); }
.catalogue-title { font-size:clamp(1.5rem,3vw,2.5rem); }
.sort-bar { display:flex;align-items:center;gap:var(--space-md); }
.sort-bar span { font-size:0.82rem;color:var(--gris3); }
.sort-select { font-family:var(--font-display);font-size:0.8rem;font-weight:700;padding:8px 12px;border:var(--border);background:var(--fond);cursor:pointer;text-transform:uppercase;letter-spacing:0.05em; }
.catalogue-layout { display:flex;gap:var(--space-2xl);align-items:flex-start; }
.catalogue-grid { flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:2px;background:var(--gris2);border:var(--border); }
@media (max-width:1024px) { .catalogue-grid { grid-template-columns:repeat(2,1fr); } }
</style>

<script is:inline>
(function() {
  var grid = document.getElementById('catalogue-grid');
  var countEl = document.getElementById('result-count');
  var sortSel = document.getElementById('sort-select');
  var filterInputs = document.querySelectorAll('.filter-input');
  var priceMin = document.getElementById('price-min');
  var priceMax = document.getElementById('price-max');
  var priceMinLabel = document.getElementById('price-min-label');
  var priceMaxLabel = document.getElementById('price-max-label');
  var resetBtn = document.getElementById('filter-reset');

  // Read URL params on load
  var params = new URLSearchParams(window.location.search);
  var initCat = params.get('cat');
  if (initCat) {
    var cb = document.querySelector('input[name="cat"][value="' + initCat + '"]');
    if (cb) { cb.checked = true; }
  }

  function applyFilters() {
    var cards = grid ? Array.from(grid.querySelectorAll('.pcard')) : [];
    var selCats = Array.from(document.querySelectorAll('input[name="cat"]:checked')).map(function(el) { return el.value; });
    var minP = priceMin ? parseInt(priceMin.value) : 0;
    var maxP = priceMax ? parseInt(priceMax.value) : 9999;
    var sortVal = sortSel ? sortSel.value : 'newest';

    var visible = cards.filter(function(c) {
      var cat = c.dataset.category; var price = parseInt(c.dataset.price); var stock = parseInt(c.dataset.stock);
      if (selCats.length > 0 && !selCats.includes(cat)) return false;
      if (price < minP || price > maxP) return false;
      return true;
    });

    // Sort
    visible.sort(function(a, b) {
      if (sortVal === 'price-asc') return parseInt(a.dataset.price) - parseInt(b.dataset.price);
      if (sortVal === 'price-desc') return parseInt(b.dataset.price) - parseInt(a.dataset.price);
      if (sortVal === 'rating') return parseFloat(b.dataset.rating) - parseFloat(a.dataset.rating);
      return 0;
    });

    // Show/hide
    cards.forEach(function(c) { c.style.display = 'none'; });
    visible.forEach(function(c) { c.style.display = 'flex'; });

    // Reorder DOM
    if (grid) { visible.forEach(function(c) { grid.appendChild(c); }); }

    if (countEl) countEl.textContent = visible.length + ' création' + (visible.length > 1 ? 's' : '');

    // Update URL
    var newParams = new URLSearchParams();
    if (selCats.length > 0) newParams.set('cat', selCats[0]);
    var newUrl = window.location.pathname + (newParams.toString() ? '?' + newParams.toString() : '');
    window.history.replaceState({}, '', newUrl);
  }

  if (filterInputs) filterInputs.forEach(function(i) { i.addEventListener('change', applyFilters); });
  if (sortSel) sortSel.addEventListener('change', applyFilters);
  if (priceMin) priceMin.addEventListener('input', function() { if(priceMinLabel) priceMinLabel.textContent = priceMin.value + ' €'; applyFilters(); });
  if (priceMax) priceMax.addEventListener('input', function() { if(priceMaxLabel) priceMaxLabel.textContent = priceMax.value + ' €'; applyFilters(); });
  if (resetBtn) resetBtn.addEventListener('click', function() {
    if (filterInputs) filterInputs.forEach(function(i) { i.checked = false; });
    if (priceMin) { priceMin.value = '0'; if(priceMinLabel) priceMinLabel.textContent = '0 €'; }
    if (priceMax) { priceMax.value = '250'; if(priceMaxLabel) priceMaxLabel.textContent = '250 €'; }
    applyFilters();
  });

  // Init fav buttons
  grid && grid.querySelectorAll('.pcard-fav').forEach(function(btn) {
    var slug = btn.dataset.slug;
    if (window.SaliStore && window.SaliStore.isFavorite(slug)) btn.classList.add('active');
    btn.addEventListener('click', function(e) {
      e.preventDefault(); e.stopPropagation();
      if (window.SaliStore) { window.SaliStore.toggleFavorite(slug); btn.classList.toggle('active'); }
    });
  });
  // Init add to cart buttons
  grid && grid.querySelectorAll('.pcard-atc').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault(); e.stopPropagation();
      if (window.SaliStore) {
        window.SaliStore.addToCart({ slug: btn.dataset.slug, name: btn.dataset.name, price: parseFloat(btn.dataset.price), artType: btn.dataset.art, qty: 1 });
        btn.textContent = '✓ Ajouté';
        setTimeout(function() { btn.textContent = '+ Ajouter'; }, 1500);
      }
    });
  });

  applyFilters();
})();
</script>
```

- [ ] **Step 4 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0, `dist/catalogue/index.html` existe

- [ ] **Step 5 : Commit**

```bash
git add src/components/catalogue/ src/pages/catalogue.astro
git commit -m "feat: ajouter page catalogue avec filtres client-side et tri"
```

---

### Task 10 : Fiche produit

**Files:**
- Create: `src/pages/produits/[slug].astro`

- [ ] **Step 1 : Créer src/pages/produits/[slug].astro**

```astro
---
import Layout from '../../components/layout/Layout.astro';
import { products, getProductBySlug } from '../../data/products';
import { categories } from '../../data/categories';

export function getStaticPaths() {
  return products.map(p => ({ params: { slug: p.slug }, props: { product: p } }));
}

const { product: p } = Astro.props;
const category = categories.find(c => c.id === p.categoryId);
const related = products.filter(r => r.categoryId === p.categoryId && r.slug !== p.slug).slice(0, 4);
---
<Layout title={p.name} description={p.shortDescription}>
  <div class="container product-page">
    <!-- Fil d'Ariane -->
    <nav class="breadcrumb">
      <a href="/">Accueil</a> / <a href="/catalogue">Catalogue</a> / <a href={`/catalogue?cat=${p.categoryId}`}>{category?.name}</a> / <span>{p.name}</span>
    </nav>

    <div class="product-layout">
      <!-- Galerie -->
      <div class="product-gallery">
        <div class="gallery-thumbs" id="gallery-thumbs">
          {[1,2,3,4].map((_, i) => (
            <button class={`gallery-thumb${i===0?' active':''}`} data-idx={i}>
              <div class={`art-${p.artType}`} style="transform:scale(0.6)"></div>
            </button>
          ))}
        </div>
        <div class="gallery-main">
          <div class={`art-${p.artType} gallery-main-art`}></div>
        </div>
      </div>

      <!-- Infos produit -->
      <div class="product-info">
        <span class="product-cat">{category?.name}</span>
        <h1 class="product-name">{p.name}</h1>
        <div class="product-rating">
          <span class="stars">{"★".repeat(Math.round(p.rating))}{"☆".repeat(5-Math.round(p.rating))}</span>
          <span class="review-count">{p.reviewCount} avis</span>
        </div>

        <div class="product-price">
          <strong id="display-price">{p.price} €</strong>
          {p.comparePrice && <s>{p.comparePrice} €</s>}
        </div>

        <!-- Sélecteur tailles -->
        {p.variants.sizes && p.variants.sizes.length > 0 && (
          <div class="variant-group">
            <label class="variant-label">Taille</label>
            <div class="variant-sizes" id="variant-sizes">
              {p.variants.sizes.map(s => (
                <button class="variant-size-btn" data-size={s}>{s}</button>
              ))}
            </div>
          </div>
        )}

        <!-- Sélecteur couleurs -->
        {p.variants.colors && p.variants.colors.length > 0 && (
          <div class="variant-group">
            <label class="variant-label">Couleur</label>
            <div class="variant-colors" id="variant-colors">
              {p.variants.colors.map(c => (
                <button class="variant-color-btn" data-color={c} title={c}></button>
              ))}
            </div>
          </div>
        )}

        <!-- Stock -->
        {p.stock > 0 && p.stock <= 5 && (
          <p class="stock-warning">Plus que {p.stock} en stock !</p>
        )}
        {p.stock === 0 && <p class="stock-empty">Rupture de stock</p>}

        <!-- CTA -->
        <div class="product-ctas">
          <button class="btn btn-primary product-atc" id="product-atc" style="flex:1;justify-content:center" data-slug={p.slug} data-name={p.name} data-price={p.price} data-art={p.artType} {p.stock === 0 ? 'disabled' : ''}>
            {p.stock > 0 ? 'Ajouter au panier' : 'Rupture de stock'}
          </button>
          <button class="btn btn-outline product-fav" id="product-fav" data-slug={p.slug} aria-label="Favoris">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
        </div>

        <!-- Accordéons -->
        <div class="accordions">
          {[
            { id:'desc', label:'Description', content: p.description },
            { id:'mat', label:'Matières & entretien', content: 'Voir les matières dans la description. Lavage à la main recommandé (30°C max pour les textiles). Séchage à plat.' },
            { id:'livr', label:'Livraison & retours', content: 'Livraison Colissimo (3-5j), Mondial Relay (5-7j) ou Chronopost (24-48h). Livraison offerte dès 80 €. Retours 30 jours.' },
          ].map(acc => (
            <div class="accordion" data-id={acc.id}>
              <button class="accordion-trigger">
                {acc.label}
                <svg class="accordion-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="accordion-body"><p>{acc.content}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <!-- Produits similaires -->
    {related.length > 0 && (
      <section class="related">
        <h2>Vous aimerez aussi</h2>
        <div class="related-grid">
          {related.map(r => (
            <a href={`/produits/${r.slug}`} class="product-card">
              <div class="product-card-img"><div class={`art-${r.artType}`}></div></div>
              <div class="product-card-info">
                <h3 class="product-card-name">{r.name}</h3>
                <div class="product-card-price"><strong>{r.price} €</strong></div>
              </div>
            </a>
          ))}
        </div>
      </section>
    )}

    <!-- Avis -->
    <section class="reviews" id="reviews">
      <h2>Avis clients ({p.reviewCount})</h2>
      <div id="reviews-list"></div>
      <div class="review-form">
        <h3>Laisser un avis</h3>
        <div class="star-input" id="star-input">
          {[1,2,3,4,5].map(n => <button class="star-btn" data-val={n}>★</button>)}
        </div>
        <input type="text" id="review-author" placeholder="Votre prénom" class="review-input">
        <textarea id="review-comment" placeholder="Votre avis..." class="review-input review-textarea" rows="4"></textarea>
        <button class="btn btn-primary" id="review-submit">Publier l'avis</button>
      </div>
    </section>
  </div>
</Layout>

<style>
.product-page { padding: var(--space-xl) 0 var(--space-3xl); }
.breadcrumb { font-size:0.8rem;color:var(--gris3);margin-bottom:var(--space-xl); }
.breadcrumb a { color:var(--gris3); } .breadcrumb a:hover { color:var(--rouge); }
.product-layout { display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2xl);margin-bottom:var(--space-2xl); }
/* Gallery */
.product-gallery { display:flex;gap:var(--space-md); }
.gallery-thumbs { display:flex;flex-direction:column;gap:var(--space-sm); }
.gallery-thumb { width:64px;height:64px;border:var(--border-light);background:var(--gris1);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:border-color 0.15s;overflow:hidden; }
.gallery-thumb.active { border:var(--border); }
.gallery-main { flex:1;border:var(--border);background:var(--gris1);display:flex;align-items:center;justify-content:center;min-height:420px; }
.gallery-main-art { transform:scale(2.5); }
/* Info */
.product-cat { font-size:0.72rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--rouge);font-family:var(--font-display);font-weight:700; }
.product-name { font-size:clamp(1.5rem,3vw,2rem);margin:var(--space-sm) 0; }
.product-rating { display:flex;gap:var(--space-sm);align-items:center;margin-bottom:var(--space-lg); }
.stars { color:#C4A832;font-size:1rem; }
.review-count { font-size:0.8rem;color:var(--gris3); }
.product-price { margin-bottom:var(--space-xl); }
.product-price strong { font-family:var(--font-display);font-size:2rem;color:var(--rouge); }
.product-price s { color:var(--gris3);font-size:1.1rem;margin-left:var(--space-sm); }
.variant-group { margin-bottom:var(--space-lg); }
.variant-label { font-size:0.78rem;text-transform:uppercase;letter-spacing:0.08em;font-family:var(--font-display);font-weight:700;display:block;margin-bottom:var(--space-sm); }
.variant-sizes { display:flex;gap:var(--space-sm);flex-wrap:wrap; }
.variant-size-btn { padding:8px 14px;border:var(--border-light);background:var(--blanc);font-family:var(--font-body);font-size:0.82rem;cursor:pointer;transition:all 0.12s; }
.variant-size-btn:hover,.variant-size-btn.active { border:var(--border);background:var(--encre);color:var(--blanc); }
.variant-colors { display:flex;gap:var(--space-sm); }
.variant-color-btn { width:28px;height:28px;border:var(--border-light);border-radius:50%;cursor:pointer;transition:all 0.12s; }
.variant-color-btn.active { border:var(--border);box-shadow:0 0 0 3px var(--blanc),0 0 0 5px var(--encre); }
.stock-warning { font-size:0.82rem;color:var(--rouge);font-weight:600;margin-bottom:var(--space-md); }
.stock-empty { font-size:0.82rem;color:var(--gris3);font-weight:600;margin-bottom:var(--space-md); }
.product-ctas { display:flex;gap:var(--space-md);margin-bottom:var(--space-xl); }
/* Accordéons */
.accordion { border-bottom:var(--border-light); }
.accordion-trigger { width:100%;display:flex;justify-content:space-between;align-items:center;padding:var(--space-md) 0;font-family:var(--font-display);font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;background:none;border:none;cursor:pointer;text-align:left; }
.accordion-icon { transition:transform 0.2s; }
.accordion.open .accordion-icon { transform:rotate(180deg); }
.accordion-body { display:none;padding-bottom:var(--space-md); }
.accordion.open .accordion-body { display:block; }
.accordion-body p { font-size:0.875rem;line-height:1.7;color:var(--encre2); }
/* Related */
.related { border-top:var(--border);padding-top:var(--space-2xl);margin-bottom:var(--space-2xl); }
.related h2 { margin-bottom:var(--space-xl); }
.related-grid { display:grid;grid-template-columns:repeat(4,1fr);gap:2px;background:var(--gris2);border:var(--border); }
/* Reviews */
.reviews { border-top:var(--border);padding-top:var(--space-2xl); }
.reviews h2 { margin-bottom:var(--space-xl); }
.review-form { margin-top:var(--space-xl);padding:var(--space-xl);border:var(--border);background:var(--gris1); }
.review-form h3 { margin-bottom:var(--space-lg); }
.star-input { display:flex;gap:4px;margin-bottom:var(--space-md); }
.star-btn { font-size:1.5rem;background:none;border:none;cursor:pointer;color:var(--gris2);transition:color 0.1s; }
.star-btn.active,.star-btn:hover { color:#C4A832; }
.review-input { width:100%;border:var(--border-light);padding:10px var(--space-md);font-family:var(--font-body);font-size:0.875rem;background:var(--blanc);margin-bottom:var(--space-md);outline:none; }
.review-input:focus { border-color:var(--encre); }
.review-textarea { resize:vertical; }
@media (max-width:768px) {
  .product-layout { grid-template-columns:1fr; }
  .related-grid { grid-template-columns:repeat(2,1fr); }
}
</style>

<script is:inline define:vars={{ pSlug: p.slug, pName: p.name, pPrice: p.price, pArtType: p.artType, colorMap: { naturel:'#D4C5A9', encre:'#1A1A1A', rouge:'#E63B1E', vert:'#1E4A32', ecru:'#F5F0E8', terracotta:'#C4622D', ardoise:'#5A6475', ambre:'#D4860B' } }}>
var selectedSize = '';
var selectedColor = '';
var selectedRating = 0;

// Couleur swatches
document.querySelectorAll('.variant-color-btn').forEach(function(btn) {
  var color = btn.dataset.color;
  btn.style.background = colorMap[color] || '#ccc';
  btn.addEventListener('click', function() {
    document.querySelectorAll('.variant-color-btn').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    selectedColor = color;
  });
});

// Tailles
document.querySelectorAll('.variant-size-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.variant-size-btn').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    selectedSize = btn.dataset.size;
  });
});

// Accordéons
document.querySelectorAll('.accordion').forEach(function(acc) {
  acc.querySelector('.accordion-trigger').addEventListener('click', function() {
    acc.classList.toggle('open');
  });
});

// Gallery thumbs
document.querySelectorAll('.gallery-thumb').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.gallery-thumb').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
  });
});

// Add to cart
var atcBtn = document.getElementById('product-atc');
if (atcBtn) {
  atcBtn.addEventListener('click', function() {
    if (!window.SaliStore) return;
    var variant = [selectedSize, selectedColor].filter(Boolean).join(' / ');
    window.SaliStore.addToCart({ slug: pSlug, name: pName, price: pPrice, qty: 1, variant: variant, artType: pArtType });
    atcBtn.textContent = '✓ Ajouté au panier !';
    setTimeout(function() { atcBtn.textContent = 'Ajouter au panier'; }, 2000);
  });
}

// Favoris
var favBtn = document.getElementById('product-fav');
if (favBtn && window.SaliStore) {
  if (window.SaliStore.isFavorite(pSlug)) favBtn.style.background = 'var(--rouge)';
  favBtn.addEventListener('click', function() {
    window.SaliStore.toggleFavorite(pSlug);
    favBtn.style.background = window.SaliStore.isFavorite(pSlug) ? 'var(--rouge)' : '';
  });
}

// Étoiles avis
document.querySelectorAll('.star-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    selectedRating = parseInt(btn.dataset.val);
    document.querySelectorAll('.star-btn').forEach(function(b) {
      b.classList.toggle('active', parseInt(b.dataset.val) <= selectedRating);
    });
  });
});

// Soumettre avis
var reviewSubmit = document.getElementById('review-submit');
if (reviewSubmit) {
  reviewSubmit.addEventListener('click', function() {
    var author = document.getElementById('review-author');
    var comment = document.getElementById('review-comment');
    if (!author || !comment || !author.value.trim() || !comment.value.trim() || selectedRating === 0) {
      alert('Merci de remplir tous les champs et de noter le produit.');
      return;
    }
    if (window.SaliStore) {
      window.SaliStore.addReview({ productSlug: pSlug, author: author.value.trim(), rating: selectedRating, comment: comment.value.trim(), date: new Date().toISOString().split('T')[0], approved: true });
    }
    var list = document.getElementById('reviews-list');
    if (list) {
      var div = document.createElement('div');
      div.className = 'review-item';
      var stars = document.createElement('div');
      stars.className = 'stars';
      stars.style.color = '#C4A832';
      stars.textContent = '★'.repeat(selectedRating) + '☆'.repeat(5-selectedRating);
      var authorEl = document.createElement('strong');
      authorEl.textContent = author.value.trim();
      var commentEl = document.createElement('p');
      commentEl.textContent = comment.value.trim();
      commentEl.style.fontSize = '0.875rem';
      div.appendChild(stars); div.appendChild(authorEl); div.appendChild(commentEl);
      list.prepend(div);
    }
    author.value = ''; comment.value = ''; selectedRating = 0;
    document.querySelectorAll('.star-btn').forEach(function(b) { b.classList.remove('active'); });
    reviewSubmit.textContent = '✓ Avis publié !';
    setTimeout(function() { reviewSubmit.textContent = "Publier l'avis"; }, 2000);
  });
}
</script>
```

- [ ] **Step 2 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0, `dist/produits/bague-resine-ambre/index.html` existe (et les 23 autres slugs)

- [ ] **Step 3 : Commit**

```bash
git add src/pages/produits/
git commit -m "feat: ajouter fiche produit avec galerie, variantes, accordéons, avis"
```


---

### Task 11 : Panier, Checkout, Confirmation

**Files:**
- Create: `src/pages/panier.astro`
- Create: `src/pages/commande.astro`
- Create: `src/pages/commande/confirmation.astro`

- [ ] **Step 1 : Créer src/pages/panier.astro**

```astro
---
import Layout from '../components/layout/Layout.astro';
import { relayPoints } from '../data/relayPoints';
---
<Layout title="Panier">
  <div class="container cart-page">
    <h1>Mon panier</h1>
    <div class="cart-layout" id="cart-layout">
      <!-- Rempli par JS -->
    </div>
  </div>
</Layout>

<style>
.cart-page { padding: var(--space-xl) 0 var(--space-3xl); }
.cart-page h1 { margin-bottom: var(--space-xl); }
.cart-layout { display: grid; grid-template-columns: 1fr 380px; gap: var(--space-2xl); align-items: start; }
.cart-items { border: var(--border); }
.cart-item { display: grid; grid-template-columns: 80px 1fr auto; gap: var(--space-md); padding: var(--space-md); border-bottom: var(--border-light); align-items: center; }
.cart-item:last-child { border-bottom: none; }
.cart-item-art { width: 80px; height: 80px; background: var(--gris1); border: var(--border-light); display: flex; align-items: center; justify-content: center; }
.cart-item-info h3 { font-size: 0.9rem; font-weight: 700; }
.cart-item-variant { font-size: 0.78rem; color: var(--gris3); }
.cart-item-price { font-family: var(--font-display); font-weight: 700; color: var(--rouge); font-size: 1rem; }
.cart-qty { display: flex; align-items: center; gap: var(--space-sm); margin-top: var(--space-sm); }
.cart-qty button { width: 28px; height: 28px; border: var(--border-light); background: none; cursor: pointer; font-size: 1rem; display: flex; align-items: center; justify-content: center; transition: all 0.12s; }
.cart-qty button:hover { border-color: var(--encre); background: var(--gris1); }
.cart-qty span { font-family: var(--font-display); font-weight: 700; min-width: 20px; text-align: center; }
.cart-remove { background: none; border: none; color: var(--gris3); cursor: pointer; font-size: 1.2rem; transition: color 0.15s; }
.cart-remove:hover { color: var(--rouge); }
/* Summary */
.cart-summary { border: var(--border); padding: var(--space-xl); box-shadow: var(--shadow-brutalist); }
.cart-summary h2 { font-size: 1rem; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: var(--space-xl); }
.cart-summary-line { display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: var(--space-md); }
.cart-summary-line.total { font-family: var(--font-display); font-weight: 800; font-size: 1.1rem; border-top: var(--border); padding-top: var(--space-md); }
.promo-input { display: flex; gap: var(--space-sm); margin-bottom: var(--space-md); }
.promo-input input { flex: 1; border: var(--border-light); padding: 8px; font-family: var(--font-body); font-size: 0.82rem; outline: none; text-transform: uppercase; }
.promo-input input:focus { border-color: var(--encre); }
.promo-msg { font-size: 0.78rem; margin-bottom: var(--space-md); }
.shipping-options { margin: var(--space-md) 0; border-top: var(--border-light); padding-top: var(--space-md); }
.shipping-option { display: flex; align-items: center; gap: var(--space-sm); padding: var(--space-sm) 0; cursor: pointer; }
.shipping-option input[type="radio"] { accent-color: var(--rouge); cursor: pointer; }
.shipping-option label { font-size: 0.82rem; cursor: pointer; flex: 1; }
.shipping-option-price { font-family: var(--font-display); font-size: 0.82rem; font-weight: 700; }
/* Relay points */
.relay-list { margin-top: var(--space-md); border: var(--border-light); }
.relay-item { padding: var(--space-sm) var(--space-md); border-bottom: var(--border-light); cursor: pointer; transition: background 0.12s; }
.relay-item:last-child { border-bottom: none; }
.relay-item:hover,.relay-item.active { background: var(--gris1); }
.relay-name { font-weight: 600; font-size: 0.82rem; }
.relay-addr { font-size: 0.75rem; color: var(--gris3); }
.relay-dist { font-size: 0.72rem; color: var(--rouge); font-weight: 700; }
.cart-empty { grid-column: 1/-1; text-align: center; padding: var(--space-3xl); color: var(--gris3); }
@media (max-width: 768px) { .cart-layout { grid-template-columns: 1fr; } }
</style>

<script is:inline define:vars={{ relayPoints: relayPoints }}>
(function() {
  var cartLayout = document.getElementById('cart-layout');
  var selectedShipping = 'colissimo';
  var selectedRelay = null;
  var promoApplied = null;
  var PROMO_CODES = { 'SALI10': { type:'percent', value:10 }, 'SALI15': { type:'percent', value:15 }, 'VELLFREE': { type:'shipping', value:0 } };

  function getShippingPrice(mode, subtotal) {
    if (subtotal >= 80 && mode !== 'chronopost') return 0;
    if (mode === 'colissimo') return 6.5;
    if (mode === 'mondial-relay') return 4.5;
    if (mode === 'chronopost') return 14;
    if (mode === 'atelier') return 0;
    return 0;
  }

  function render() {
    if (!cartLayout) return;
    var cart = window.SaliStore ? window.SaliStore.getCart() : JSON.parse(localStorage.getItem('sali_cart') || '[]');
    if (cart.length === 0) {
      cartLayout.innerHTML = '<div class="cart-empty"><p>Votre panier est vide.</p><a href="/catalogue" class="btn btn-primary" style="margin-top:24px;display:inline-flex">Découvrir le catalogue →</a></div>';
      return;
    }
    var subtotal = cart.reduce(function(s,i) { return s + i.price * i.qty; }, 0);
    var promoDiscount = 0;
    if (promoApplied) {
      if (promoApplied.type === 'percent') promoDiscount = subtotal * promoApplied.value / 100;
    }
    var shippingPrice = getShippingPrice(selectedShipping, subtotal);
    if (promoApplied && promoApplied.type === 'shipping') shippingPrice = 0;
    var total = subtotal - promoDiscount + shippingPrice;
    var fmt = function(n) { return new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n); };

    // Build items section
    var itemsDiv = document.createElement('div');
    itemsDiv.className = 'cart-items';
    cart.forEach(function(item) {
      var row = document.createElement('div');
      row.className = 'cart-item';
      var art = document.createElement('div');
      art.className = 'cart-item-art';
      var artInner = document.createElement('div');
      artInner.className = 'art-' + (item.artType || 'soap');
      art.appendChild(artInner);
      var info = document.createElement('div');
      info.className = 'cart-item-info';
      var name = document.createElement('h3');
      name.textContent = item.name;
      var variant = document.createElement('div');
      variant.className = 'cart-item-variant';
      variant.textContent = item.variant || '';
      var qty = document.createElement('div');
      qty.className = 'cart-qty';
      var minus = document.createElement('button');
      minus.textContent = '−';
      minus.addEventListener('click', function() {
        if (window.SaliStore) { window.SaliStore.updateQty(item.slug, item.qty - 1, item.variant); render(); }
      });
      var qtySpan = document.createElement('span');
      qtySpan.textContent = item.qty;
      var plus = document.createElement('button');
      plus.textContent = '+';
      plus.addEventListener('click', function() {
        if (window.SaliStore) { window.SaliStore.updateQty(item.slug, item.qty + 1, item.variant); render(); }
      });
      qty.appendChild(minus); qty.appendChild(qtySpan); qty.appendChild(plus);
      info.appendChild(name); info.appendChild(variant); info.appendChild(qty);
      var priceEl = document.createElement('div');
      priceEl.className = 'cart-item-price';
      priceEl.textContent = fmt(item.price * item.qty);
      var removeBtn = document.createElement('button');
      removeBtn.className = 'cart-remove';
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', function() {
        if (window.SaliStore) { window.SaliStore.removeFromCart(item.slug, item.variant); render(); }
      });
      row.appendChild(art); row.appendChild(info); row.appendChild(priceEl);
      itemsDiv.appendChild(row);
    });

    // Build summary
    var summary = document.createElement('div');
    summary.className = 'cart-summary';
    var sumTitle = document.createElement('h2');
    sumTitle.textContent = 'Récapitulatif';
    var subtotalLine = document.createElement('div');
    subtotalLine.className = 'cart-summary-line';
    subtotalLine.innerHTML = '<span>Sous-total</span><span>' + fmt(subtotal) + '</span>';
    summary.appendChild(sumTitle);
    summary.appendChild(subtotalLine);

    // Promo
    var promoDiv = document.createElement('div');
    promoDiv.className = 'promo-input';
    var promoInput = document.createElement('input');
    promoInput.type = 'text'; promoInput.placeholder = 'Code promo';
    var promoBtn = document.createElement('button');
    promoBtn.className = 'btn btn-outline';
    promoBtn.textContent = 'Appliquer';
    promoBtn.style.fontSize = '0.78rem';
    var promoMsg = document.createElement('div');
    promoMsg.className = 'promo-msg';
    promoBtn.addEventListener('click', function() {
      var code = promoInput.value.trim().toUpperCase();
      if (PROMO_CODES[code]) {
        promoApplied = PROMO_CODES[code];
        promoMsg.style.color = 'var(--vert)';
        promoMsg.textContent = '✓ Code appliqué : ' + (promoApplied.type === 'percent' ? '-' + promoApplied.value + '%' : 'Livraison offerte');
      } else {
        promoApplied = null;
        promoMsg.style.color = 'var(--rouge)';
        promoMsg.textContent = 'Code invalide.';
      }
      render();
    });
    promoDiv.appendChild(promoInput); promoDiv.appendChild(promoBtn);
    summary.appendChild(promoDiv); summary.appendChild(promoMsg);
    if (promoDiscount > 0) {
      var discountLine = document.createElement('div');
      discountLine.className = 'cart-summary-line';
      discountLine.innerHTML = '<span>Remise promo</span><span style="color:var(--vert)">−' + fmt(promoDiscount) + '</span>';
      summary.appendChild(discountLine);
    }

    // Shipping options
    var shippingTitle = document.createElement('div');
    shippingTitle.className = 'cart-summary-line';
    shippingTitle.innerHTML = '<strong>Mode de livraison</strong>';
    summary.appendChild(shippingTitle);
    var shippingOpts = document.createElement('div');
    shippingOpts.className = 'shipping-options';
    var SHIPPING_MODES = [
      { id:'colissimo', label:'Colissimo (3–5j)', price: getShippingPrice('colissimo', subtotal) },
      { id:'mondial-relay', label:'Mondial Relay (5–7j)', price: getShippingPrice('mondial-relay', subtotal) },
      { id:'chronopost', label:'Chronopost (24–48h)', price: getShippingPrice('chronopost', subtotal) },
      { id:'atelier', label:'Retrait atelier (gratuit)', price: 0 },
    ];
    SHIPPING_MODES.forEach(function(m) {
      var opt = document.createElement('div');
      opt.className = 'shipping-option';
      var radio = document.createElement('input');
      radio.type = 'radio'; radio.name = 'shipping'; radio.value = m.id;
      if (m.id === selectedShipping) radio.checked = true;
      radio.addEventListener('change', function() {
        selectedShipping = m.id;
        if (m.id === 'mondial-relay') {
          var rList = document.getElementById('relay-list');
          if (rList) rList.style.display = 'block';
        } else {
          var rList2 = document.getElementById('relay-list');
          if (rList2) rList2.style.display = 'none';
        }
        render();
      });
      var lbl = document.createElement('label');
      lbl.textContent = m.label;
      var priceSpan = document.createElement('span');
      priceSpan.className = 'shipping-option-price';
      priceSpan.textContent = m.price === 0 ? 'Gratuit' : fmt(m.price);
      opt.appendChild(radio); opt.appendChild(lbl); opt.appendChild(priceSpan);
      shippingOpts.appendChild(opt);
    });
    summary.appendChild(shippingOpts);

    // Relay points list
    var relayListDiv = document.createElement('div');
    relayListDiv.id = 'relay-list';
    relayListDiv.className = 'relay-list';
    relayListDiv.style.display = selectedShipping === 'mondial-relay' ? 'block' : 'none';
    relayPoints.forEach(function(rp) {
      var item = document.createElement('div');
      item.className = 'relay-item' + (selectedRelay === rp.id ? ' active' : '');
      var rpName = document.createElement('div');
      rpName.className = 'relay-name';
      rpName.textContent = rp.name;
      var rpAddr = document.createElement('div');
      rpAddr.className = 'relay-addr';
      rpAddr.textContent = rp.address + ', ' + rp.zip + ' ' + rp.city;
      var rpDist = document.createElement('div');
      rpDist.className = 'relay-dist';
      rpDist.textContent = rp.distance;
      item.appendChild(rpName); item.appendChild(rpAddr); item.appendChild(rpDist);
      item.addEventListener('click', function() { selectedRelay = rp.id; render(); });
      relayListDiv.appendChild(item);
    });
    summary.appendChild(relayListDiv);

    // Shipping line + total
    var shippingLine = document.createElement('div');
    shippingLine.className = 'cart-summary-line';
    shippingLine.innerHTML = '<span>Livraison</span><span>' + (shippingPrice === 0 ? 'Gratuit' : fmt(shippingPrice)) + '</span>';
    var totalLine = document.createElement('div');
    totalLine.className = 'cart-summary-line total';
    totalLine.innerHTML = '<span>Total TTC</span><span>' + fmt(total) + '</span>';
    summary.appendChild(shippingLine);
    summary.appendChild(totalLine);

    // Save data for checkout
    localStorage.setItem('sali_checkout_data', JSON.stringify({ subtotal, promoDiscount, shippingPrice, total, shippingMode: selectedShipping, relayPointId: selectedRelay }));

    var ctaBtn = document.createElement('a');
    ctaBtn.href = '/commande';
    ctaBtn.className = 'btn btn-rouge';
    ctaBtn.style.width = '100%';
    ctaBtn.style.justifyContent = 'center';
    ctaBtn.style.marginTop = '16px';
    ctaBtn.textContent = 'Passer la commande →';
    summary.appendChild(ctaBtn);

    cartLayout.innerHTML = '';
    cartLayout.appendChild(itemsDiv);
    cartLayout.appendChild(summary);
  }

  document.addEventListener('sali:cart-updated', render);
  render();
})();
</script>
```

- [ ] **Step 2 : Créer src/pages/commande.astro**

```astro
---
import Layout from '../components/layout/Layout.astro';
---
<Layout title="Commande">
  <div class="container checkout-page">
    <h1>Finaliser la commande</h1>
    <!-- Progress bar -->
    <div class="checkout-progress">
      <div class="progress-step active" data-step="1"><span>1</span> Coordonnées</div>
      <div class="progress-step" data-step="2"><span>2</span> Livraison</div>
      <div class="progress-step" data-step="3"><span>3</span> Paiement</div>
    </div>
    <div class="checkout-layout">
      <div class="checkout-form-wrap" id="checkout-form-wrap">
        <!-- Étape 1 : Coordonnées -->
        <div class="checkout-step" id="step-1">
          <h2>Vos coordonnées</h2>
          <div class="form-row"><input type="text" id="prenom" placeholder="Prénom *" class="form-input" required><input type="text" id="nom" placeholder="Nom *" class="form-input" required></div>
          <input type="email" id="email" placeholder="Email *" class="form-input full" required>
          <input type="tel" id="phone" placeholder="Téléphone" class="form-input full">
          <button class="btn btn-primary" id="step1-next" style="margin-top:24px">Continuer →</button>
        </div>
        <!-- Étape 2 : Livraison -->
        <div class="checkout-step" id="step-2" style="display:none">
          <h2>Adresse de livraison</h2>
          <input type="text" id="address" placeholder="Adresse *" class="form-input full" required>
          <div class="form-row"><input type="text" id="cp" placeholder="Code postal *" class="form-input" required><input type="text" id="ville" placeholder="Ville *" class="form-input" required></div>
          <div id="shipping-recap" class="shipping-recap"></div>
          <div class="step-nav">
            <button class="btn btn-outline" id="step2-back">← Retour</button>
            <button class="btn btn-primary" id="step2-next">Continuer →</button>
          </div>
        </div>
        <!-- Étape 3 : Paiement -->
        <div class="checkout-step" id="step-3" style="display:none">
          <h2>Paiement</h2>
          <div class="payment-methods">
            <label class="payment-method active" id="pm-carte"><input type="radio" name="payment" value="carte" checked> Carte bancaire</label>
            <label class="payment-method" id="pm-paypal"><input type="radio" name="payment" value="paypal"> PayPal</label>
            <label class="payment-method" id="pm-virement"><input type="radio" name="payment" value="virement"> Virement</label>
          </div>
          <div id="card-fields">
            <input type="text" id="card-number" placeholder="0000 0000 0000 0000" class="form-input full" maxlength="19">
            <div class="form-row"><input type="text" id="card-exp" placeholder="MM/AA" class="form-input" maxlength="5"><input type="text" id="card-cvv" placeholder="CVV" class="form-input" maxlength="3"></div>
          </div>
          <div class="step-nav" style="margin-top:24px">
            <button class="btn btn-outline" id="step3-back">← Retour</button>
            <button class="btn btn-rouge" id="confirm-order" style="flex:1;justify-content:center">Confirmer la commande</button>
          </div>
          <div id="confirm-loader" style="display:none;text-align:center;margin-top:24px"><div class="spinner" style="margin:0 auto"></div><p style="margin-top:8px;font-size:0.82rem;color:var(--gris3)">Traitement en cours…</p></div>
        </div>
      </div>
      <div class="checkout-summary" id="checkout-summary"></div>
    </div>
  </div>
</Layout>

<style>
.checkout-page { padding: var(--space-xl) 0 var(--space-3xl); max-width: 900px; }
.checkout-progress { display:flex;gap:0;margin-bottom:var(--space-2xl);border:var(--border); }
.progress-step { flex:1;padding:var(--space-md);text-align:center;font-family:var(--font-display);font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--gris3);border-right:var(--border-light);display:flex;align-items:center;justify-content:center;gap:8px; }
.progress-step:last-child { border-right:none; }
.progress-step.active { background:var(--encre);color:var(--blanc); }
.progress-step.done { background:var(--vert);color:var(--blanc); }
.progress-step span { width:20px;height:20px;border-radius:50%;border:2px solid currentColor;display:flex;align-items:center;justify-content:center;font-size:0.7rem;flex-shrink:0; }
.checkout-layout { display:grid;grid-template-columns:1fr 340px;gap:var(--space-2xl);align-items:start; }
.checkout-form-wrap { border:var(--border);padding:var(--space-xl); }
.checkout-step h2 { font-size:1.2rem;margin-bottom:var(--space-xl); }
.form-input { width:100%;border:var(--border-light);padding:10px var(--space-md);font-family:var(--font-body);font-size:0.875rem;outline:none;background:var(--blanc);margin-bottom:var(--space-md); }
.form-input.full { display:block; }
.form-input:focus { border-color:var(--encre); }
.form-row { display:grid;grid-template-columns:1fr 1fr;gap:var(--space-md); }
.shipping-recap { padding:var(--space-md);background:var(--gris1);border:var(--border-light);margin-bottom:var(--space-xl);font-size:0.82rem; }
.step-nav { display:flex;gap:var(--space-md);margin-top:var(--space-xl); }
.payment-methods { display:flex;gap:var(--space-md);margin-bottom:var(--space-xl); }
.payment-method { flex:1;padding:var(--space-md);border:var(--border-light);cursor:pointer;font-size:0.82rem;display:flex;align-items:center;gap:8px;transition:border-color 0.15s; }
.payment-method.active { border:var(--border);background:var(--gris1); }
.checkout-summary { border:var(--border);padding:var(--space-xl);background:var(--gris1); }
.checkout-summary h2 { font-size:0.9rem;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:var(--space-lg); }
@media (max-width:768px) { .checkout-layout { grid-template-columns:1fr; } }
</style>

<script is:inline>
(function() {
  var currentStep = 1;
  var formData = {};

  function goStep(n) {
    [1,2,3].forEach(function(s) {
      var stepEl = document.getElementById('step-' + s);
      var progEl = document.querySelector('[data-step="' + s + '"]');
      if (stepEl) stepEl.style.display = s === n ? 'block' : 'none';
      if (progEl) {
        progEl.classList.remove('active','done');
        if (s < n) progEl.classList.add('done');
        if (s === n) progEl.classList.add('active');
      }
    });
    currentStep = n;
  }

  function renderSummary() {
    var cart = window.SaliStore ? window.SaliStore.getCart() : JSON.parse(localStorage.getItem('sali_cart') || '[]');
    var checkoutData = JSON.parse(localStorage.getItem('sali_checkout_data') || '{}');
    var sumEl = document.getElementById('checkout-summary');
    if (!sumEl) return;
    var fmt = function(n) { return new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n); };
    var html = '<h2>Votre commande</h2>';
    cart.forEach(function(item) {
      html += '<div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:8px"><span>' + item.name + (item.variant ? ' (' + item.variant + ')' : '') + ' ×' + item.qty + '</span><span>' + fmt(item.price * item.qty) + '</span></div>';
    });
    html += '<div style="border-top:var(--border-light);padding-top:12px;margin-top:12px">';
    if (checkoutData.promoDiscount > 0) html += '<div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:8px"><span>Remise</span><span style="color:var(--vert)">−' + fmt(checkoutData.promoDiscount) + '</span></div>';
    html += '<div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:8px"><span>Livraison</span><span>' + (checkoutData.shippingPrice === 0 ? 'Gratuit' : fmt(checkoutData.shippingPrice)) + '</span></div>';
    html += '<div style="display:flex;justify-content:space-between;font-family:var(--font-display);font-weight:800;font-size:1rem;margin-top:8px"><span>Total</span><span>' + fmt(checkoutData.total || 0) + '</span></div>';
    html += '</div>';
    sumEl.innerHTML = html;
  }

  // Navigation steps
  var s1next = document.getElementById('step1-next');
  if (s1next) s1next.addEventListener('click', function() {
    var prenom = document.getElementById('prenom'); var nom = document.getElementById('nom'); var email = document.getElementById('email');
    if (!prenom || !nom || !email || !prenom.value || !nom.value || !email.value) { alert('Merci de remplir les champs obligatoires.'); return; }
    formData.prenom = prenom.value; formData.nom = nom.value; formData.email = email.value;
    var recap = document.getElementById('shipping-recap');
    var cd = JSON.parse(localStorage.getItem('sali_checkout_data') || '{}');
    if (recap) recap.textContent = 'Mode de livraison : ' + (cd.shippingMode || 'Colissimo') + (cd.shippingPrice === 0 ? ' — Gratuit' : ' — ' + new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(cd.shippingPrice));
    goStep(2);
  });

  var s2back = document.getElementById('step2-back');
  var s2next = document.getElementById('step2-next');
  if (s2back) s2back.addEventListener('click', function() { goStep(1); });
  if (s2next) s2next.addEventListener('click', function() {
    var addr = document.getElementById('address'); var cp = document.getElementById('cp'); var ville = document.getElementById('ville');
    if (!addr || !cp || !ville || !addr.value || !cp.value || !ville.value) { alert('Merci de remplir l\'adresse de livraison.'); return; }
    formData.address = addr.value; formData.cp = cp.value; formData.ville = ville.value;
    goStep(3);
  });

  var s3back = document.getElementById('step3-back');
  if (s3back) s3back.addEventListener('click', function() { goStep(2); });

  // Payment method toggle
  document.querySelectorAll('.payment-method').forEach(function(el) {
    el.addEventListener('click', function() {
      document.querySelectorAll('.payment-method').forEach(function(m) { m.classList.remove('active'); });
      el.classList.add('active');
      var cardFields = document.getElementById('card-fields');
      if (cardFields) cardFields.style.display = el.querySelector('input').value === 'carte' ? 'block' : 'none';
    });
  });

  // Card number formatting
  var cardNum = document.getElementById('card-number');
  if (cardNum) cardNum.addEventListener('input', function() {
    var v = cardNum.value.replace(/\D/g,'').substring(0,16);
    cardNum.value = v.replace(/(.{4})/g,'$1 ').trim();
  });

  // Confirm order
  var confirmBtn = document.getElementById('confirm-order');
  var confirmLoader = document.getElementById('confirm-loader');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', function() {
      confirmBtn.style.display = 'none';
      if (confirmLoader) confirmLoader.style.display = 'block';
      setTimeout(function() {
        var cart = window.SaliStore ? window.SaliStore.getCart() : JSON.parse(localStorage.getItem('sali_cart') || '[]');
        var cd = JSON.parse(localStorage.getItem('sali_checkout_data') || '{}');
        var orderId = 'SAL-' + Math.floor(100000 + Math.random() * 900000);
        var order = {
          id: orderId, date: new Date().toISOString().split('T')[0],
          items: cart.map(function(i) { return { slug: i.slug, name: i.name, qty: i.qty, price: i.price, variant: i.variant }; }),
          customer: { name: (formData.prenom || '') + ' ' + (formData.nom || ''), email: formData.email || '', phone: '' },
          address: { street: formData.address || '', city: formData.ville || '', zip: formData.cp || '' },
          shipping: { mode: cd.shippingMode || 'colissimo', price: cd.shippingPrice || 0, relayPointId: cd.relayPointId },
          payment: { mode: document.querySelector('.payment-method.active input')?.value || 'carte' },
          subtotal: cd.subtotal || 0, total: cd.total || 0,
          promoCode: cd.promoCode, promoDiscount: cd.promoDiscount, status: 'pending',
        };
        if (window.SaliStore) { window.SaliStore.addOrder(order); window.SaliStore.clearCart(); }
        localStorage.setItem('sali_last_order', JSON.stringify(order));
        window.location.href = '/commande/confirmation';
      }, 1500);
    });
  }

  renderSummary();
  document.addEventListener('sali:cart-updated', renderSummary);
})();
</script>
```

- [ ] **Step 3 : Créer src/pages/commande/confirmation.astro**

```astro
---
import Layout from '../../components/layout/Layout.astro';
---
<Layout title="Commande confirmée">
  <div class="container confirmation-page">
    <div class="confirmation-card" id="confirmation-card">
      <!-- Rempli par JS -->
    </div>
  </div>
</Layout>

<style>
.confirmation-page { padding: var(--space-3xl) 0; display:flex; justify-content:center; }
.confirmation-card { max-width:560px;width:100%;border:var(--border);padding:var(--space-2xl);box-shadow:var(--shadow-lg);text-align:center; }
.conf-check { width:72px;height:72px;border-radius:50%;background:var(--rouge);display:flex;align-items:center;justify-content:center;margin:0 auto var(--space-xl); }
.conf-order-id { font-family:var(--font-display);font-size:1.2rem;font-weight:800;color:var(--rouge);margin-bottom:var(--space-md); }
.conf-items { text-align:left;border:var(--border-light);margin:var(--space-xl) 0; }
.conf-item { display:flex;justify-content:space-between;padding:var(--space-sm) var(--space-md);border-bottom:var(--border-light);font-size:0.82rem; }
.conf-item:last-child { border-bottom:none; }
</style>

<script is:inline>
(function() {
  var card = document.getElementById('confirmation-card');
  var order = JSON.parse(localStorage.getItem('sali_last_order') || 'null');
  if (!card) return;
  var fmt = function(n) { return new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n); };

  var checkCircle = document.createElement('div');
  checkCircle.className = 'conf-check';
  checkCircle.innerHTML = '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>';

  var title = document.createElement('h1');
  title.style.fontSize = 'clamp(1.5rem,3vw,2rem)';
  title.textContent = 'Commande confirmée !';

  var orderId = document.createElement('div');
  orderId.className = 'conf-order-id';
  orderId.textContent = order ? order.id : 'SAL-??????';

  var msg = document.createElement('p');
  msg.style.color = 'var(--gris3)';
  msg.style.fontSize = '0.875rem';
  msg.style.marginTop = '8px';
  msg.textContent = 'Vous recevrez une confirmation par email sous 24h.';

  card.appendChild(checkCircle);
  card.appendChild(title);
  card.appendChild(orderId);
  card.appendChild(msg);

  if (order && order.items) {
    var itemsList = document.createElement('div');
    itemsList.className = 'conf-items';
    order.items.forEach(function(item) {
      var row = document.createElement('div');
      row.className = 'conf-item';
      var nameSpan = document.createElement('span');
      nameSpan.textContent = item.name + (item.variant ? ' (' + item.variant + ')' : '') + ' ×' + item.qty;
      var priceSpan = document.createElement('span');
      priceSpan.textContent = fmt(item.price * item.qty);
      row.appendChild(nameSpan); row.appendChild(priceSpan);
      itemsList.appendChild(row);
    });
    var totalRow = document.createElement('div');
    totalRow.className = 'conf-item';
    totalRow.style.fontWeight = '700';
    totalRow.innerHTML = '<span>Total</span><span>' + fmt(order.total) + '</span>';
    itemsList.appendChild(totalRow);
    card.appendChild(itemsList);
  }

  var cta = document.createElement('a');
  cta.href = '/catalogue';
  cta.className = 'btn btn-primary';
  cta.style.marginTop = '24px';
  cta.style.display = 'inline-flex';
  cta.textContent = 'Continuer mes achats →';
  card.appendChild(cta);
})();
</script>
```

- [ ] **Step 4 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0, `dist/panier/index.html`, `dist/commande/index.html`, `dist/commande/confirmation/index.html` existent

- [ ] **Step 5 : Commit**

```bash
git add src/pages/panier.astro src/pages/commande.astro src/pages/commande/
git commit -m "feat: ajouter panier, checkout 3 étapes et confirmation commande"
```


---

### Task 12 : Atelier, Blog, Contact

**Files:**
- Create: `src/pages/atelier.astro`
- Create: `src/pages/blog/index.astro`
- Create: `src/pages/blog/[slug].astro`
- Create: `src/pages/contact.astro`

- [ ] **Step 1 : Créer src/pages/atelier.astro**

```astro
---
import Layout from '../components/layout/Layout.astro';
---
<Layout title="Notre atelier" description="L'atelier Salicorne à Rochefort — histoire, valeurs et savoir-faire artisanal.">
  <!-- Hero -->
  <section class="atelier-hero">
    <div class="container">
      <span class="atelier-eyebrow">12 rue de l'Arsenal · Rochefort</span>
      <h1>Notre atelier.</h1>
      <p class="atelier-sub">Un espace de création au cœur de Rochefort, où chaque pièce est façonnée à la main avec des matières naturelles sourcées localement.</p>
    </div>
  </section>
  <!-- Histoire -->
  <section class="atelier-histoire">
    <div class="container atelier-histoire-inner">
      <div class="atelier-text">
        <h2>Une histoire de passion</h2>
        <p>Fondé en 2019 au cœur de Rochefort, l'atelier Salicorne est né d'une conviction simple : il est possible de créer de beaux objets du quotidien sans sacrifier l'éthique et la durabilité.</p>
        <p>Notre équipe de trois artisans travaille chaque jour dans cet espace de 80m², entre tours de potier, métiers à tisser et établis de maroquinerie. Chaque technique est apprise, pratiquée, perfectionnée.</p>
        <a href="/contact" class="btn btn-outline" style="margin-top:24px;display:inline-flex">Nous contacter →</a>
      </div>
      <div class="atelier-window">
        <div class="art-atelier-window"></div>
      </div>
    </div>
  </section>
  <!-- Valeurs -->
  <section class="atelier-valeurs">
    <div class="container">
      <h2>Nos engagements</h2>
      <div class="valeurs-grid">
        <div class="valeur-card">
          <div class="valeur-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h3>Fait main</h3>
          <p>Chaque pièce est fabriquée manuellement dans notre atelier. Pas de production à la chaîne, pas de sous-traitance.</p>
        </div>
        <div class="valeur-card">
          <div class="valeur-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          </div>
          <h3>Local</h3>
          <p>Matières premières sourcées à moins de 500 km. Lin de Vendée, laine des Pyrénées, cuir du Portugal.</p>
        </div>
        <div class="valeur-card">
          <div class="valeur-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22V12M12 12C12 12 7 9.5 3 11V3c4-1.5 9 1 9 1s5-2.5 9-1v8c-4-1.5-9 1-9 1z"/></svg>
          </div>
          <h3>Durable</h3>
          <p>Matières naturelles, teintures végétales, emballages recyclés. Une chaîne de production qui respecte l'environnement.</p>
        </div>
      </div>
    </div>
  </section>
  <!-- Galerie CSS -->
  <section class="atelier-galerie">
    <div class="atelier-galerie-grid">
      <div class="galerie-item"><div class="art-galerie-1"></div></div>
      <div class="galerie-item"><div class="art-galerie-2"></div></div>
      <div class="galerie-item"><div class="art-galerie-3"></div></div>
      <div class="galerie-item"><div class="art-galerie-4"></div></div>
    </div>
  </section>
</Layout>

<style>
.atelier-hero { padding: var(--space-3xl) 0 var(--space-2xl); border-bottom: var(--border); background: var(--blanc); }
.atelier-eyebrow { font-family:var(--font-display);font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:var(--rouge);display:block;margin-bottom:var(--space-md); }
.atelier-hero h1 { font-size:clamp(3rem,6vw,5rem); }
.atelier-sub { font-size:1.05rem;max-width:560px;margin-top:var(--space-md);color:var(--encre2); }
.atelier-histoire { padding: var(--space-2xl) 0; border-bottom: var(--border); }
.atelier-histoire-inner { display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2xl);align-items:center; }
.atelier-text p { margin-bottom:var(--space-md);font-size:0.95rem; }
.atelier-window { display:flex;align-items:center;justify-content:center;min-height:320px;background:var(--gris1);border:var(--border); }
.art-atelier-window { width:160px;height:200px;background:linear-gradient(160deg,#C4A832 0%,#8B6914 100%);border:var(--border);position:relative; }
.art-atelier-window::before { content:'';position:absolute;inset:20px;background:repeating-linear-gradient(45deg,rgba(255,255,255,0.1),rgba(255,255,255,0.1) 4px,transparent 4px,transparent 8px); }
.atelier-valeurs { padding: var(--space-2xl) 0; border-bottom: var(--border); }
.atelier-valeurs h2 { margin-bottom: var(--space-xl); }
.valeurs-grid { display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space-xl); }
.valeur-card { padding:var(--space-xl);border:var(--border);box-shadow:var(--shadow-brutalist);background:var(--blanc); }
.valeur-icon { width:56px;height:56px;border:var(--border);display:flex;align-items:center;justify-content:center;margin-bottom:var(--space-lg);color:var(--rouge); }
.valeur-card h3 { font-size:1.1rem;margin-bottom:var(--space-sm); }
.valeur-card p { font-size:0.875rem; }
.atelier-galerie { border-bottom:var(--border); }
.atelier-galerie-grid { display:grid;grid-template-columns:repeat(4,1fr); }
.galerie-item { aspect-ratio:1;background:var(--gris1);border-right:var(--border);display:flex;align-items:center;justify-content:center;overflow:hidden; }
.galerie-item:last-child { border-right:none; }
.art-galerie-1 { width:100%;height:100%;background:linear-gradient(160deg,#C4A832 0%,#8B6914 100%); }
.art-galerie-2 { width:100%;height:100%;background:linear-gradient(160deg,#5A4410 0%,#2A1A04 100%); }
.art-galerie-3 { width:100%;height:100%;background:linear-gradient(160deg,#D4C5A9 0%,#8FAB7E 100%); }
.art-galerie-4 { width:100%;height:100%;background:linear-gradient(160deg,#E8D998 0%,#C4A832 100%); }
@media (max-width:768px) {
  .atelier-histoire-inner { grid-template-columns:1fr; }
  .valeurs-grid { grid-template-columns:1fr; }
  .atelier-galerie-grid { grid-template-columns:repeat(2,1fr); }
}
</style>
```

- [ ] **Step 2 : Créer src/pages/blog/index.astro**

```astro
---
import Layout from '../../components/layout/Layout.astro';
import { blogArticles } from '../../data/blog';
const published = blogArticles.filter(a => a.status === 'published');
const allTags = [...new Set(published.flatMap(a => a.tags))];
---
<Layout title="Le journal" description="Articles de l'atelier Salicorne — artisanat, mode éco-responsable, céramique et soins naturels.">
  <div class="container blog-page">
    <div class="blog-header">
      <h1>Le journal de l'atelier</h1>
      <p>Réflexions sur l'artisanat, les matières naturelles et le savoir-faire rochefortais.</p>
    </div>
    <div class="blog-layout">
      <div class="blog-grid">
        {published.map(a => (
          <a href={`/blog/${a.slug}`} class="blog-card-full">
            <div class="blog-card-img-full"><div class={`art-${a.artType}`}></div></div>
            <div class="blog-card-content">
              <span class="blog-cat">{a.category}</span>
              <h2>{a.title}</h2>
              <p>{a.excerpt}</p>
              <div class="blog-meta">
                <span>{new Date(a.date).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}</span>
                <span>·</span>
                <span>{a.readTime} min de lecture</span>
              </div>
            </div>
          </a>
        ))}
      </div>
      <aside class="blog-sidebar">
        <div class="sidebar-section">
          <h3>Tags</h3>
          <div class="tags-cloud">
            {allTags.map(tag => <a href={`/blog?tag=${tag}`} class="tag">{tag}</a>)}
          </div>
        </div>
        <div class="sidebar-section">
          <h3>Articles récents</h3>
          {published.slice(0,3).map(a => (
            <a href={`/blog/${a.slug}`} class="sidebar-article">
              <span class="sidebar-article-title">{a.title}</span>
              <span class="sidebar-article-date">{new Date(a.date).toLocaleDateString('fr-FR',{month:'short',year:'numeric'})}</span>
            </a>
          ))}
        </div>
      </aside>
    </div>
  </div>
</Layout>

<style>
.blog-page { padding: var(--space-xl) 0 var(--space-3xl); }
.blog-header { margin-bottom: var(--space-2xl); padding-bottom: var(--space-xl); border-bottom: var(--border); }
.blog-header h1 { margin-bottom: var(--space-md); }
.blog-header p { color: var(--gris3); font-size: 1.05rem; }
.blog-layout { display: grid; grid-template-columns: 1fr 240px; gap: var(--space-2xl); align-items: start; }
.blog-grid { display: flex; flex-direction: column; gap: 2px; background: var(--gris2); border: var(--border); }
.blog-card-full { display: grid; grid-template-columns: 200px 1fr; background: var(--fond); transition: background 0.15s; }
.blog-card-full:hover { background: var(--gris1); }
.blog-card-img-full { height: 160px; background: var(--gris1); display: flex; align-items: center; justify-content: center; border-right: var(--border-light); }
.blog-card-content { padding: var(--space-lg); display: flex; flex-direction: column; gap: var(--space-sm); }
.blog-cat { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--rouge); font-family: var(--font-display); font-weight: 700; }
.blog-card-content h2 { font-size: 1rem; font-weight: 700; }
.blog-card-content p { font-size: 0.82rem; color: var(--gris3); line-height: 1.5; }
.blog-meta { font-size: 0.72rem; color: var(--gris3); display: flex; gap: 8px; margin-top: auto; }
.blog-sidebar { position: sticky; top: 96px; }
.sidebar-section { border: var(--border); padding: var(--space-lg); margin-bottom: var(--space-md); }
.sidebar-section h3 { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: var(--space-md); }
.tags-cloud { display: flex; flex-wrap: wrap; gap: var(--space-sm); }
.tag { font-size: 0.72rem; padding: 4px 8px; border: var(--border-light); color: var(--encre2); transition: all 0.12s; }
.tag:hover { border-color: var(--encre); background: var(--gris1); }
.sidebar-article { display: flex; flex-direction: column; gap: 4px; padding: var(--space-sm) 0; border-bottom: var(--border-light); }
.sidebar-article:last-child { border-bottom: none; }
.sidebar-article-title { font-size: 0.8rem; font-weight: 600; }
.sidebar-article-date { font-size: 0.72rem; color: var(--gris3); }
@media (max-width: 768px) { .blog-layout { grid-template-columns: 1fr; } .blog-card-full { grid-template-columns: 1fr; } }
</style>
```

- [ ] **Step 3 : Créer src/pages/blog/[slug].astro**

```astro
---
import Layout from '../../components/layout/Layout.astro';
import { blogArticles, getArticleBySlug } from '../../data/blog';

export function getStaticPaths() {
  return blogArticles.map(a => ({ params: { slug: a.slug }, props: { article: a } }));
}

const { article: a } = Astro.props;
---
<Layout title={a.title} description={a.excerpt}>
  <article class="article-page">
    <div class="article-hero">
      <div class="container">
        <a href="/blog" class="back-link">← Le journal</a>
        <span class="article-cat">{a.category}</span>
        <h1>{a.title}</h1>
        <div class="article-meta">
          <span>{a.author}</span>
          <span>·</span>
          <span>{new Date(a.date).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}</span>
          <span>·</span>
          <span>{a.readTime} min de lecture</span>
        </div>
      </div>
    </div>
    <div class="container article-layout">
      <div class="article-body">
        {a.body.map(block => (
          block.type === 'h2' ? <h2>{block.content}</h2> :
          block.type === 'h3' ? <h3>{block.content}</h3> :
          block.type === 'blockquote' ? <blockquote>{block.content}</blockquote> :
          block.type === 'ul' ? <ul>{(block.content as string[]).map(item => <li>{item}</li>)}</ul> :
          <p>{block.content}</p>
        ))}
      </div>
      <aside class="article-sidebar">
        <div class="article-sidebar-card">
          <div class={`art-${a.artType}`}></div>
        </div>
        <div class="article-tags">
          <strong>Tags</strong>
          <div class="tags-cloud" style="margin-top:8px">
            {a.tags.map(tag => <span class="tag">{tag}</span>)}
          </div>
        </div>
      </aside>
    </div>
  </article>
</Layout>

<style>
.article-hero { padding: var(--space-2xl) 0; border-bottom: var(--border); background: var(--blanc); }
.back-link { font-size:0.8rem;color:var(--gris3);display:block;margin-bottom:var(--space-lg); }
.back-link:hover { color:var(--rouge); }
.article-cat { font-family:var(--font-display);font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--rouge);display:block;margin-bottom:var(--space-md); }
.article-hero h1 { font-size:clamp(1.8rem,4vw,3rem);max-width:700px; }
.article-meta { display:flex;gap:8px;font-size:0.82rem;color:var(--gris3);margin-top:var(--space-md); }
.article-layout { display:grid;grid-template-columns:1fr 260px;gap:var(--space-2xl);padding-top:var(--space-2xl); }
.article-body { max-width:640px; }
.article-body h2 { font-size:1.4rem;margin:var(--space-xl) 0 var(--space-md); }
.article-body h3 { font-size:1.1rem;margin:var(--space-lg) 0 var(--space-sm); }
.article-body p { margin-bottom:var(--space-lg);font-size:0.95rem;line-height:1.75; }
.article-body blockquote { border-left:4px solid var(--rouge);padding:var(--space-md) var(--space-lg);background:var(--gris1);margin:var(--space-xl) 0;font-style:italic;font-size:1rem;color:var(--encre2); }
.article-body ul { margin:var(--space-md) 0 var(--space-lg) var(--space-xl); }
.article-body li { font-size:0.95rem;line-height:1.7;margin-bottom:var(--space-sm); }
.article-sidebar { position:sticky;top:96px; }
.article-sidebar-card { border:var(--border);height:200px;background:var(--gris1);display:flex;align-items:center;justify-content:center;margin-bottom:var(--space-lg); }
.article-tags strong { font-size:0.75rem;text-transform:uppercase;letter-spacing:0.08em;font-family:var(--font-display); }
.tags-cloud { display:flex;flex-wrap:wrap;gap:var(--space-sm); }
.tag { font-size:0.72rem;padding:4px 8px;border:var(--border-light);color:var(--encre2); }
@media (max-width:768px) { .article-layout { grid-template-columns:1fr; } }
</style>
```

- [ ] **Step 4 : Créer src/pages/contact.astro**

```astro
---
import Layout from '../components/layout/Layout.astro';
---
<Layout title="Contact" description="Contactez l'atelier Salicorne — question, devis, partenariat ou SAV.">
  <div class="container contact-page">
    <div class="contact-header">
      <h1>Nous contacter</h1>
      <p>Choisissez le type de demande pour un traitement rapide.</p>
    </div>
    <!-- Sélecteur type -->
    <div class="contact-types" id="contact-types">
      {[
        { id:'general', icon:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', label:'Question générale' },
        { id:'devis',   icon:'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11', label:'Devis / Personnalisé' },
        { id:'partenariat', icon:'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75M12 7a4 4 0 1 1 0-8 4 4 0 0 1 0 8z', label:'Partenariat & presse' },
        { id:'sav',     icon:'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', label:'Service après-vente' },
      ].map(t => (
        <button class="contact-type-btn" data-type={t.id}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d={t.icon}/></svg>
          <span>{t.label}</span>
        </button>
      ))}
    </div>
    <!-- Formulaires -->
    <div class="contact-forms">
      <div class="contact-form" id="form-general" style="display:none">
        <h2>Question générale</h2>
        <div class="form-row"><input type="text" placeholder="Prénom & Nom *" class="form-input"><input type="email" placeholder="Email *" class="form-input"></div>
        <input type="text" placeholder="Sujet" class="form-input full">
        <textarea placeholder="Votre message *" class="form-input form-textarea" rows="5"></textarea>
        <button class="btn btn-primary contact-submit" data-type="general">Envoyer →</button>
      </div>
      <div class="contact-form" id="form-devis" style="display:none">
        <h2>Commande personnalisée / Devis</h2>
        <div class="form-row"><input type="text" placeholder="Prénom & Nom *" class="form-input"><input type="email" placeholder="Email *" class="form-input"></div>
        <div class="form-row">
          <select class="form-input"><option>Type de produit</option><option>Bijou</option><option>Vêtement</option><option>Céramique</option><option>Accessoire</option><option>Autre</option></select>
          <input type="text" placeholder="Budget approximatif (€)" class="form-input">
        </div>
        <input type="text" placeholder="Dimensions approximatives" class="form-input full">
        <textarea placeholder="Décrivez votre projet *" class="form-input form-textarea" rows="5"></textarea>
        <button class="btn btn-primary contact-submit" data-type="devis">Envoyer →</button>
      </div>
      <div class="contact-form" id="form-partenariat" style="display:none">
        <h2>Partenariat & presse</h2>
        <div class="form-row"><input type="text" placeholder="Nom *" class="form-input"><input type="text" placeholder="Organisation *" class="form-input"></div>
        <div class="form-row"><input type="email" placeholder="Email *" class="form-input"><input type="url" placeholder="Site web" class="form-input"></div>
        <select class="form-input full"><option>Type de partenariat</option><option>Revendeur</option><option>Presse / Médias</option><option>Influenceur</option><option>Autre</option></select>
        <textarea placeholder="Votre message *" class="form-input form-textarea" rows="4"></textarea>
        <button class="btn btn-primary contact-submit" data-type="partenariat">Envoyer →</button>
      </div>
      <div class="contact-form" id="form-sav" style="display:none">
        <h2>Service après-vente</h2>
        <div class="form-row"><input type="text" placeholder="Prénom & Nom *" class="form-input"><input type="email" placeholder="Email *" class="form-input"></div>
        <input type="text" placeholder="N° de commande (ex: SAL-123456)" class="form-input full">
        <select class="form-input full"><option>Type de problème</option><option>Retard de livraison</option><option>Produit endommagé</option><option>Taille incorrecte</option><option>Autre</option></select>
        <textarea placeholder="Description du problème *" class="form-input form-textarea" rows="4"></textarea>
        <label class="form-checkbox"><input type="checkbox"> J'autorise le retour du produit si nécessaire</label>
        <button class="btn btn-primary contact-submit" data-type="sav">Envoyer →</button>
      </div>
      <div class="contact-success" id="contact-success" style="display:none">
        <div class="success-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h2>Message envoyé !</h2>
        <p id="success-msg"></p>
      </div>
    </div>
  </div>
</Layout>

<style>
.contact-page { padding: var(--space-xl) 0 var(--space-3xl); max-width: 760px; }
.contact-header { margin-bottom: var(--space-xl); }
.contact-header p { color: var(--gris3); }
.contact-types { display:grid;grid-template-columns:repeat(4,1fr);gap:2px;background:var(--gris2);border:var(--border);margin-bottom:var(--space-xl); }
.contact-type-btn { background:var(--fond);padding:var(--space-xl) var(--space-md);display:flex;flex-direction:column;align-items:center;gap:var(--space-sm);font-family:var(--font-body);font-size:0.8rem;font-weight:600;cursor:pointer;transition:all 0.15s;text-align:center;border:none; }
.contact-type-btn:hover,.contact-type-btn.active { background:var(--encre);color:var(--blanc); }
.contact-form { border:var(--border);padding:var(--space-xl); }
.contact-form h2 { margin-bottom:var(--space-xl); }
.form-input { border:var(--border-light);padding:10px var(--space-md);font-family:var(--font-body);font-size:0.875rem;outline:none;background:var(--blanc);width:100%;margin-bottom:var(--space-md); }
.form-input.full { display:block; }
.form-input:focus { border-color:var(--encre); }
.form-row { display:grid;grid-template-columns:1fr 1fr;gap:var(--space-md); }
.form-textarea { resize:vertical; }
.form-checkbox { display:flex;align-items:center;gap:var(--space-sm);font-size:0.82rem;margin-bottom:var(--space-lg);cursor:pointer; }
.contact-submit { margin-top:var(--space-md); }
.contact-success { border:var(--border);padding:var(--space-2xl);text-align:center; }
.success-icon { width:64px;height:64px;border-radius:50%;background:var(--vert);display:flex;align-items:center;justify-content:center;margin:0 auto var(--space-xl); }
.contact-success h2 { margin-bottom:var(--space-md); }
.contact-success p { color:var(--gris3); }
@media (max-width:640px) { .contact-types { grid-template-columns:repeat(2,1fr); } .form-row { grid-template-columns:1fr; } }
</style>

<script is:inline>
(function() {
  var MESSAGES = {
    general: "Nous avons bien reçu votre message et vous répondrons sous 24h ouvrées.",
    devis: "Votre demande de devis a été transmise à notre atelier. Nous vous contacterons sous 2-3 jours ouvrés pour discuter de votre projet.",
    partenariat: "Merci pour votre intérêt ! Notre équipe commerciale examinera votre proposition et vous répondra sous 5 jours ouvrés.",
    sav: "Votre demande SAV est enregistrée. Un(e) conseiller(ère) vous contactera sous 24h pour trouver la meilleure solution.",
  };

  document.querySelectorAll('.contact-type-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.contact-type-btn').forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var type = btn.dataset.type;
      document.querySelectorAll('.contact-form').forEach(function(f) { f.style.display = 'none'; });
      var form = document.getElementById('form-' + type);
      if (form) form.style.display = 'block';
      document.getElementById('contact-success').style.display = 'none';
    });
  });

  document.querySelectorAll('.contact-submit').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var type = btn.dataset.type;
      btn.textContent = 'Envoi…';
      btn.disabled = true;
      setTimeout(function() {
        document.querySelectorAll('.contact-form').forEach(function(f) { f.style.display = 'none'; });
        var success = document.getElementById('contact-success');
        var msg = document.getElementById('success-msg');
        if (success) success.style.display = 'block';
        if (msg) msg.textContent = MESSAGES[type] || MESSAGES.general;
      }, 1500);
    });
  });
})();
</script>
```

- [ ] **Step 5 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0, pages atelier, blog, contact générées

- [ ] **Step 6 : Commit**

```bash
git add src/pages/atelier.astro src/pages/blog/ src/pages/contact.astro
git commit -m "feat: ajouter pages atelier, blog et contact avec formulaires multi-types"
```

---

### Task 13 : Pages légales

**Files:**
- Create: `src/pages/mentions-legales.astro`
- Create: `src/pages/cgv.astro`
- Create: `src/pages/cgu.astro`

- [ ] **Step 1 : Créer les 3 pages légales**

Chaque page suit la même structure : Layout + article avec sommaire ancré latéral.

`src/pages/mentions-legales.astro` :
```astro
---
import Layout from '../components/layout/Layout.astro';
---
<Layout title="Mentions légales">
  <div class="container legal-page">
    <h1>Mentions légales</h1>
    <div class="legal-layout">
      <nav class="legal-toc">
        <strong>Sommaire</strong>
        <a href="#editeur">Éditeur</a>
        <a href="#hebergement">Hébergement</a>
        <a href="#donnees">Données personnelles</a>
        <a href="#cookies">Cookies</a>
        <a href="#propriete">Propriété intellectuelle</a>
      </nav>
      <article class="legal-content">
        <section id="editeur"><h2>Éditeur du site</h2><p>Boutique Salicorne — Société par actions simplifiée au capital de 5 000 €. SIRET : 123 456 789 00012. Siège social : 12 rue de l'Arsenal, 17300 Rochefort. Directeur de la publication : Marie Salicorne. Email : contact@salicorne-boutique.fr.</p></section>
        <section id="hebergement"><h2>Hébergement</h2><p>Ce site est hébergé par Netlify, Inc., 44 Montgomery Street, Suite 300, San Francisco, CA 94104, USA. <strong>Ce site est une démonstration créée par Velliane.</strong></p></section>
        <section id="donnees"><h2>Données personnelles</h2><p>Les données collectées lors du passage d'une commande (nom, adresse, email) sont utilisées uniquement pour le traitement de la commande. Aucune donnée n'est transmise à des tiers à des fins commerciales. Conformément à la loi Informatique et Libertés du 6 janvier 1978 et au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression de vos données.</p></section>
        <section id="cookies"><h2>Cookies</h2><p>Ce site utilise uniquement des cookies techniques nécessaires au fonctionnement (panier, session). Aucun cookie de tracking tiers n'est utilisé sans votre consentement.</p></section>
        <section id="propriete"><h2>Propriété intellectuelle</h2><p>L'ensemble du contenu de ce site (textes, images, design) est la propriété exclusive de Boutique Salicorne et est protégé par le droit d'auteur français. Toute reproduction sans autorisation est interdite.</p></section>
      </article>
    </div>
  </div>
</Layout>
<style>
.legal-page { padding: var(--space-xl) 0 var(--space-3xl); }
.legal-page h1 { margin-bottom: var(--space-2xl); }
.legal-layout { display: grid; grid-template-columns: 200px 1fr; gap: var(--space-2xl); align-items: start; }
.legal-toc { position: sticky; top: 96px; border: var(--border); padding: var(--space-lg); display: flex; flex-direction: column; gap: var(--space-sm); }
.legal-toc strong { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: var(--space-sm); display: block; }
.legal-toc a { font-size: 0.82rem; color: var(--gris3); transition: color 0.15s; }
.legal-toc a:hover { color: var(--rouge); }
.legal-content section { margin-bottom: var(--space-2xl); scroll-margin-top: 96px; }
.legal-content h2 { font-size: 1.1rem; margin-bottom: var(--space-md); padding-bottom: var(--space-sm); border-bottom: var(--border-light); }
.legal-content p { font-size: 0.9rem; line-height: 1.7; }
@media (max-width: 768px) { .legal-layout { grid-template-columns: 1fr; } .legal-toc { position: static; } }
</style>
```

`src/pages/cgv.astro` : Même structure, avec sections : Objet / Prix / Commande / Paiement / Livraison / Retours / Garanties / Litiges. Contenu adapté à une boutique e-commerce artisanat.

`src/pages/cgu.astro` : Même structure, avec sections : Objet / Accès / Propriété intellectuelle / Responsabilité / Droit applicable.

(Le code complet de cgv.astro et cgu.astro suit exactement le même pattern que mentions-legales.astro — copier la structure et adapter le titre, le sommaire et le contenu des sections.)

- [ ] **Step 2 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0

- [ ] **Step 3 : Commit**

```bash
git add src/pages/mentions-legales.astro src/pages/cgv.astro src/pages/cgu.astro
git commit -m "feat: ajouter pages légales (mentions légales, CGV, CGU)"
```


---

### Task 14 : Admin login + shell + Dashboard

**Files:**
- Create: `src/pages/admin-login.astro`
- Create: `src/pages/admin.astro` (shell complet + section Dashboard)

- [ ] **Step 1 : Créer src/pages/admin-login.astro**

```astro
---
---
<html lang="fr">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@800&family=Plus+Jakarta+Sans:wght@400;500&display=swap" rel="stylesheet">
  <title>Admin — Salicorne</title>
  <style>
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{--rouge:#E63B1E;--encre:#0A0A0A;--blanc:#FFFFFF;--gris3:#9A9A96;--font-display:'Syne',sans-serif;--font-body:'Plus Jakarta Sans',sans-serif}
    body{background:var(--encre);display:flex;align-items:center;justify-content:center;min-height:100vh;font-family:var(--font-body)}
    .login-card{width:380px;background:var(--blanc);border:2px solid #2A2822;padding:40px}
    .login-logo{font-family:var(--font-display);font-weight:800;font-size:1.5rem;display:block;margin-bottom:8px}
    .login-subtitle{font-size:0.8rem;color:var(--gris3);margin-bottom:32px;display:block}
    .login-demo{font-size:0.75rem;background:#2A2822;color:var(--gris3);padding:8px 12px;margin-bottom:24px;text-align:center}
    .login-input{width:100%;border:2px solid #DEDEDD;padding:10px 14px;font-family:var(--font-body);font-size:0.875rem;outline:none;background:#F7F7F5;margin-bottom:14px}
    .login-input:focus{border-color:var(--encre)}
    .login-btn{width:100%;padding:12px;background:var(--encre);color:var(--blanc);font-family:var(--font-display);font-weight:800;font-size:0.85rem;text-transform:uppercase;letter-spacing:0.1em;border:none;cursor:pointer;transition:background 0.15s}
    .login-btn:hover{background:var(--rouge)}
  </style>
</head>
<body>
  <div class="login-card">
    <span class="login-logo">SALICORNE</span>
    <span class="login-subtitle">Espace administration</span>
    <div class="login-demo">Site de démonstration · tout identifiant accepté</div>
    <input type="email" class="login-input" placeholder="Email" id="login-email" value="admin@salicorne.fr">
    <input type="password" class="login-input" placeholder="Mot de passe" id="login-pwd" value="••••••••">
    <button class="login-btn" id="login-btn">Accéder →</button>
  </div>
  <script is:inline>
  document.getElementById('login-btn').addEventListener('click', function() {
    sessionStorage.setItem('salicorne_admin', '1');
    window.location.href = '/admin';
  });
  document.getElementById('login-pwd').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') { sessionStorage.setItem('salicorne_admin', '1'); window.location.href = '/admin'; }
  });
  </script>
</body>
</html>
```

- [ ] **Step 2 : Créer src/pages/admin.astro**

Ci-dessous la structure complète de l'admin. Ce fichier est long — toutes les sections sont dans un seul fichier Astro, avec navigation JS entre elles.

```astro
---
import { products } from '../data/products';
import { categories } from '../data/categories';
import { orders } from '../data/orders';
import { customers } from '../data/customers';
import { blogArticles } from '../data/blog';
import { relayPoints } from '../data/relayPoints';
import { defaultSettings } from '../data/settings';
---
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Plus+Jakarta+Sans:wght@300;400;500&display=swap" rel="stylesheet">
  <title>Admin — Salicorne</title>
  <style>
    /* ====== CSS ADMIN COMPLET ====== */
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --rouge:#E63B1E;--rouge2:#C22D12;--blanc:#FFFFFF;--fond:#F7F7F5;
      --encre:#0A0A0A;--encre2:#2A2822;--gris1:#F0F0EE;--gris2:#DEDEDD;--gris3:#9A9A96;--vert:#1E4A32;
      --font-display:'Syne',system-ui,sans-serif;--font-body:'Plus Jakarta Sans',system-ui,sans-serif;
      --sidebar:240px;--header:56px;
    }
    body{font-family:var(--font-body);background:var(--fond);color:var(--encre);display:grid;grid-template-columns:var(--sidebar) 1fr;min-height:100vh}
    /* Sidebar */
    .admin-sidebar{background:var(--encre);color:var(--blanc);position:fixed;top:0;left:0;width:var(--sidebar);height:100vh;display:flex;flex-direction:column;overflow-y:auto;z-index:100}
    .sidebar-logo{padding:20px;font-family:var(--font-display);font-size:1rem;font-weight:800;border-bottom:1px solid #2A2822;display:flex;align-items:center;gap:8px}
    .sidebar-logo span{font-size:0.65rem;color:var(--gris3);font-weight:400}
    .sidebar-nav{flex:1;padding:16px 0}
    .nav-item{display:flex;align-items:center;gap:10px;padding:10px 20px;font-size:0.82rem;cursor:pointer;transition:all 0.12s;color:var(--gris3);border-left:3px solid transparent}
    .nav-item:hover{background:#1a1a1a;color:var(--blanc)}
    .nav-item.active{background:#1a1a1a;color:var(--blanc);border-left-color:var(--rouge)}
    .nav-item svg{flex-shrink:0}
    .nav-section-label{font-size:0.65rem;text-transform:uppercase;letter-spacing:0.1em;color:#3a3a3a;padding:16px 20px 6px;font-family:var(--font-display)}
    .sidebar-footer{padding:16px;border-top:1px solid #2A2822}
    .sidebar-footer a{font-size:0.78rem;color:var(--gris3);display:block;margin-bottom:6px;transition:color 0.12s}
    .sidebar-footer a:hover{color:var(--rouge)}
    /* Main */
    .admin-main{grid-column:2;padding-left:0}
    .admin-topbar{background:var(--blanc);border-bottom:2px solid var(--gris2);height:var(--header);display:flex;align-items:center;padding:0 24px;gap:16px;position:sticky;top:0;z-index:50}
    .admin-breadcrumb{font-size:0.82rem;color:var(--gris3);flex:1}
    .admin-breadcrumb strong{color:var(--encre)}
    .admin-content{padding:24px;max-width:1200px}
    /* KPI Cards */
    .kpi-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px}
    .kpi-card{background:var(--blanc);border:2px solid var(--gris2);padding:20px;transition:box-shadow 0.15s}
    .kpi-card:hover{box-shadow:4px 4px 0 var(--encre)}
    .kpi-label{font-size:0.72rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--gris3);font-family:var(--font-display);margin-bottom:8px}
    .kpi-value{font-family:var(--font-display);font-size:1.8rem;font-weight:800}
    .kpi-delta{font-size:0.72rem;margin-top:4px}
    .kpi-delta.up{color:var(--vert)}.kpi-delta.down{color:var(--rouge)}
    /* Charts */
    .chart-section{display:grid;grid-template-columns:2fr 1fr;gap:16px;margin-bottom:24px}
    .chart-card{background:var(--blanc);border:2px solid var(--gris2);padding:20px}
    .chart-card h3{font-size:0.82rem;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:16px;font-family:var(--font-display)}
    /* Tables */
    .admin-table-wrap{background:var(--blanc);border:2px solid var(--gris2);margin-bottom:24px;overflow-x:auto}
    .admin-table-header{display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-bottom:2px solid var(--gris2)}
    .admin-table-header h3{font-size:0.82rem;text-transform:uppercase;letter-spacing:0.08em;font-family:var(--font-display)}
    table{width:100%;border-collapse:collapse}
    th{background:var(--gris1);font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;padding:10px 16px;text-align:left;border-bottom:2px solid var(--gris2);font-family:var(--font-display)}
    td{padding:10px 16px;font-size:0.82rem;border-bottom:1px solid var(--gris2)}
    tr:last-child td{border-bottom:none}
    tr:hover td{background:var(--gris1)}
    /* Status badges */
    .status{display:inline-block;padding:2px 8px;font-size:0.68rem;font-family:var(--font-display);font-weight:700;text-transform:uppercase;letter-spacing:0.06em;border-radius:2px}
    .status-pending{background:#FFF3CD;color:#856404}.status-preparing{background:#CCE5FF;color:#004085}
    .status-shipped{background:#D4EDDA;color:#155724}.status-delivered{background:#C3E6CB;color:#155724}
    .status-cancelled{background:#F8D7DA;color:#721C24}
    .status-published{background:#D4EDDA;color:#155724}.status-draft{background:var(--gris1);color:var(--gris3)}
    /* Buttons */
    .btn{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;font-family:var(--font-display);font-weight:700;font-size:0.78rem;letter-spacing:0.05em;text-transform:uppercase;cursor:pointer;transition:all 0.15s;border:none}
    .btn-encre{background:var(--encre);color:var(--blanc)}.btn-encre:hover{background:var(--rouge)}
    .btn-outline-sm{background:none;border:2px solid var(--gris2);color:var(--encre);font-family:var(--font-display);font-size:0.72rem;padding:6px 10px;cursor:pointer;transition:all 0.12s}
    .btn-outline-sm:hover{border-color:var(--encre)}
    .btn-danger{background:#dc3545;color:white}
    /* Form elements */
    .admin-input{width:100%;border:2px solid var(--gris2);padding:8px 12px;font-family:var(--font-body);font-size:0.82rem;background:var(--blanc);outline:none}
    .admin-input:focus{border-color:var(--encre)}
    .admin-select{border:2px solid var(--gris2);padding:8px 12px;font-family:var(--font-body);font-size:0.82rem;background:var(--blanc);outline:none;cursor:pointer}
    .admin-label{font-size:0.75rem;font-family:var(--font-display);text-transform:uppercase;letter-spacing:0.08em;display:block;margin-bottom:6px}
    .toggle-wrap{display:flex;align-items:center;gap:12px;font-size:0.82rem}
    input[type="checkbox"].toggle{width:36px;height:20px;appearance:none;background:var(--gris2);border-radius:10px;cursor:pointer;position:relative;transition:background 0.15s}
    input[type="checkbox"].toggle:checked{background:var(--vert)}
    input[type="checkbox"].toggle::after{content:'';position:absolute;width:14px;height:14px;background:white;border-radius:50%;top:3px;left:3px;transition:left 0.15s}
    input[type="checkbox"].toggle:checked::after{left:19px}
    /* Tabs */
    .admin-tabs{display:flex;border-bottom:2px solid var(--gris2);margin-bottom:24px}
    .admin-tab{padding:10px 20px;font-family:var(--font-display);font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;cursor:pointer;border-bottom:3px solid transparent;margin-bottom:-2px;color:var(--gris3);transition:all 0.15s;background:none;border-top:none;border-left:none;border-right:none}
    .admin-tab:hover{color:var(--encre)}.admin-tab.active{color:var(--rouge);border-bottom-color:var(--rouge)}
    /* Sections */
    .admin-section{display:none}.admin-section.active{display:block}
    /* Slide panel */
    .slide-panel{position:fixed;top:0;right:0;width:480px;height:100vh;background:var(--blanc);border-left:2px solid var(--gris2);box-shadow:-8px 0 32px rgba(0,0,0,0.1);z-index:200;transform:translateX(100%);transition:transform 0.3s;overflow-y:auto}
    .slide-panel.open{transform:translateX(0)}
    .slide-panel-header{padding:20px;border-bottom:2px solid var(--gris2);display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;background:var(--blanc);z-index:10}
    .slide-panel-body{padding:24px}
    .form-group{margin-bottom:20px}
    /* Toast */
    .toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--encre);color:var(--blanc);padding:10px 20px;font-size:0.82rem;font-family:var(--font-display);z-index:9999;opacity:0;transition:opacity 0.3s;pointer-events:none}
    .toast.show{opacity:1}
    /* SEO score */
    .seo-score{display:flex;align-items:center;gap:16px;margin-bottom:24px}
    .seo-gauge{width:80px;height:80px;position:relative}
    .seo-gauge-num{font-family:var(--font-display);font-size:1.4rem;font-weight:800;position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
    /* Alert cards */
    .alert-card{padding:12px 16px;border-left:4px solid;margin-bottom:8px;font-size:0.82rem}
    .alert-warning{border-color:#ffc107;background:#FFF3CD}.alert-info{border-color:var(--rouge);background:#FFE8E4}
    /* Responsive */
    @media(max-width:1024px){body{grid-template-columns:1fr}.admin-sidebar{display:none}.admin-main{grid-column:1}}
  </style>
</head>
<body>

<!-- SIDEBAR -->
<aside class="admin-sidebar">
  <div class="sidebar-logo">
    SALICORNE <span>Admin</span>
  </div>
  <nav class="sidebar-nav">
    <div class="nav-section-label">Principal</div>
    <div class="nav-item active" data-section="dashboard">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
      Dashboard
    </div>
    <div class="nav-section-label">Boutique</div>
    <div class="nav-item" data-section="catalogue">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/></svg>
      Catalogue
    </div>
    <div class="nav-item" data-section="commandes">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
      Commandes
    </div>
    <div class="nav-item" data-section="clients">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
      Clients
    </div>
    <div class="nav-section-label">Contenu</div>
    <div class="nav-item" data-section="blog">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      Blog
    </div>
    <div class="nav-section-label">Croissance</div>
    <div class="nav-item" data-section="marketing">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
      Marketing
    </div>
    <div class="nav-item" data-section="seo">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      SEO
    </div>
    <div class="nav-section-label">Configuration</div>
    <div class="nav-item" data-section="parametres">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
      Paramètres
    </div>
  </nav>
  <div class="sidebar-footer">
    <a href="/" target="_blank">Voir le site ↗</a>
    <a href="/admin-login" id="admin-logout">Déconnexion</a>
  </div>
</aside>

<!-- MAIN -->
<main class="admin-main">
  <div class="admin-topbar">
    <div class="admin-breadcrumb">Admin — <strong id="breadcrumb-section">Dashboard</strong></div>
    <button class="btn-outline-sm" onclick="showToast('Notifications — aucune nouvelle')">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
    </button>
  </div>
  <div class="admin-content">

    <!-- ===== DASHBOARD ===== -->
    <div class="admin-section active" id="section-dashboard">
      <div class="kpi-grid" id="kpi-grid">
        <!-- Rempli par JS -->
      </div>
      <div class="chart-section">
        <div class="chart-card">
          <h3>Ventes 30 derniers jours</h3>
          <canvas id="sales-chart" height="200"></canvas>
        </div>
        <div class="chart-card">
          <h3>Alertes</h3>
          <div class="alert-card alert-warning">3 produits sous seuil de stock</div>
          <div class="alert-card alert-info">2 avis en attente de modération</div>
          <div class="alert-card alert-info">1 commande en attente depuis 48h</div>
        </div>
      </div>
      <div class="chart-section">
        <div class="admin-table-wrap">
          <div class="admin-table-header"><h3>Top 5 produits</h3></div>
          <table id="top-products-table"></table>
        </div>
        <div class="admin-table-wrap">
          <div class="admin-table-header"><h3>Dernières commandes</h3><a href="#" onclick="showSection('commandes');return false" style="font-size:0.78rem;color:var(--rouge)">Voir tout →</a></div>
          <table id="recent-orders-table"></table>
        </div>
      </div>
    </div>

    <!-- ===== CATALOGUE (placeholder, rempli Task 15) ===== -->
    <div class="admin-section" id="section-catalogue">
      <div class="admin-tabs" id="catalogue-tabs">
        {['Produits','Catégories','Attributs & Variantes','Filtres catalogue','Collections','Stocks','Avis clients'].map((t,i) => (
          <button class={`admin-tab${i===0?' active':''}`} data-cat-tab={i}>{t}</button>
        ))}
      </div>
      <div id="cat-tab-content"><!-- Rempli Task 15 --></div>
    </div>

    <!-- ===== COMMANDES (placeholder, rempli Task 16) ===== -->
    <div class="admin-section" id="section-commandes">
      <div id="commandes-content"><!-- Rempli Task 16 --></div>
    </div>

    <!-- ===== CLIENTS (placeholder, rempli Task 16) ===== -->
    <div class="admin-section" id="section-clients">
      <div id="clients-content"><!-- Rempli Task 16 --></div>
    </div>

    <!-- ===== BLOG (placeholder, rempli Task 17) ===== -->
    <div class="admin-section" id="section-blog">
      <div id="blog-content"><!-- Rempli Task 17 --></div>
    </div>

    <!-- ===== MARKETING (placeholder, rempli Task 17) ===== -->
    <div class="admin-section" id="section-marketing">
      <div id="marketing-content"><!-- Rempli Task 17 --></div>
    </div>

    <!-- ===== SEO (placeholder, rempli Task 17) ===== -->
    <div class="admin-section" id="section-seo">
      <div id="seo-content"><!-- Rempli Task 17 --></div>
    </div>

    <!-- ===== PARAMÈTRES (placeholder, rempli Task 17) ===== -->
    <div class="admin-section" id="section-parametres">
      <div id="parametres-content"><!-- Rempli Task 17 --></div>
    </div>

  </div><!-- /admin-content -->
</main>

<!-- Toast -->
<div class="toast" id="toast"></div>

<script is:inline define:vars={{ productsData: products, ordersData: orders, customersData: customers, blogsData: blogArticles, categoriesData: categories, relayData: relayPoints, settingsData: defaultSettings }}>
// ===== UTILS =====
var fmt = function(n) { return new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n); };
function showToast(msg) {
  var t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg; t.classList.add('show');
  setTimeout(function() { t.classList.remove('show'); }, 2500);
}

// ===== AUTH CHECK =====
if (!sessionStorage.getItem('salicorne_admin')) { window.location.href = '/admin-login'; }
document.getElementById('admin-logout').addEventListener('click', function() {
  sessionStorage.removeItem('salicorne_admin'); window.location.href = '/admin-login';
});

// ===== NAVIGATION =====
function showSection(id) {
  document.querySelectorAll('.admin-section').forEach(function(s) { s.classList.remove('active'); });
  document.querySelectorAll('.nav-item').forEach(function(n) { n.classList.remove('active'); });
  var secEl = document.getElementById('section-' + id);
  if (secEl) secEl.classList.add('active');
  var navEl = document.querySelector('[data-section="' + id + '"]');
  if (navEl) navEl.classList.add('active');
  var bc = document.getElementById('breadcrumb-section');
  if (bc) bc.textContent = id.charAt(0).toUpperCase() + id.slice(1);
}
document.querySelectorAll('.nav-item').forEach(function(item) {
  item.addEventListener('click', function() { showSection(item.dataset.section); });
});

// ===== DASHBOARD =====
(function() {
  // KPIs
  var kpiGrid = document.getElementById('kpi-grid');
  if (kpiGrid) {
    var kpis = [
      { label:'CA du mois', value:'4 820 €', delta:'+12% vs mois précédent', up:true },
      { label:'Commandes', value:'47', delta:'+8 nouvelles cette semaine', up:true },
      { label:'Panier moyen', value:'102 €', delta:'+3% vs mois précédent', up:true },
      { label:'Visiteurs', value:'1 243', delta:'-5% vs semaine précédente', up:false },
    ];
    kpis.forEach(function(k) {
      var card = document.createElement('div');
      card.className = 'kpi-card';
      card.innerHTML = '<div class="kpi-label">' + k.label + '</div><div class="kpi-value">' + k.value + '</div><div class="kpi-delta ' + (k.up?'up':'down') + '">' + k.delta + '</div>';
      kpiGrid.appendChild(card);
    });
  }
  // Chart
  var canvas = document.getElementById('sales-chart');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var data = [];
    for (var i=0;i<30;i++) data.push(50 + Math.random()*200 + (i%7===6?-50:0));
    var maxV = Math.max.apply(null, data);
    var w = canvas.offsetWidth || 400; var h = 200;
    canvas.width = w; canvas.height = h;
    ctx.clearRect(0,0,w,h);
    ctx.strokeStyle = '#E63B1E'; ctx.lineWidth = 2;
    ctx.beginPath();
    data.forEach(function(v,i) {
      var x = (i/(data.length-1))*w; var y = h - (v/maxV)*(h-20) - 10;
      i===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
    });
    ctx.stroke();
    // Fill area
    ctx.lineTo(w,h); ctx.lineTo(0,h); ctx.closePath();
    ctx.fillStyle = 'rgba(230,59,30,0.08)'; ctx.fill();
  }
  // Top products
  var topTable = document.getElementById('top-products-table');
  if (topTable) {
    topTable.innerHTML = '<thead><tr><th>Produit</th><th>Ventes</th><th>CA</th><th>Stock</th></tr></thead>';
    var tbody = document.createElement('tbody');
    productsData.slice(0,5).forEach(function(p) {
      var sales = Math.floor(Math.random()*50+5);
      var tr = document.createElement('tr');
      tr.innerHTML = '<td>' + p.name + '</td><td>' + sales + '</td><td>' + fmt(p.price * sales) + '</td><td>' + (p.stock < 5 ? '<span style="color:var(--rouge)">' + p.stock + '</span>' : p.stock) + '</td>';
      tbody.appendChild(tr);
    });
    topTable.appendChild(tbody);
  }
  // Recent orders
  var recentTable = document.getElementById('recent-orders-table');
  if (recentTable) {
    recentTable.innerHTML = '<thead><tr><th>N°</th><th>Client</th><th>Total</th><th>Statut</th></tr></thead>';
    var tbody2 = document.createElement('tbody');
    ordersData.slice(0,5).forEach(function(o) {
      var tr = document.createElement('tr');
      var statusMap = { pending:'pending', preparing:'preparing', shipped:'shipped', delivered:'delivered', cancelled:'cancelled' };
      tr.innerHTML = '<td style="font-family:var(--font-display);font-size:0.78rem">' + o.id + '</td><td>' + o.customer + '</td><td>' + fmt(o.total) + '</td><td><span class="status status-' + statusMap[o.status] + '">' + o.status + '</span></td>';
      tbody2.appendChild(tr);
    });
    recentTable.appendChild(tbody2);
  }
})();
</script>
</body>
</html>
```

- [ ] **Step 3 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0, `dist/admin-login/index.html` et `dist/admin/index.html` existent

- [ ] **Step 4 : Commit**

```bash
git add src/pages/admin-login.astro src/pages/admin.astro
git commit -m "feat: ajouter admin-login et admin shell avec dashboard (KPIs, chart, tables)"
```


---

### Task 15 : Admin — section Catalogue (7 sous-onglets)

**Files:**
- Modify: `src/pages/admin.astro` — ajouter le JS de la section catalogue après le script existant

- [ ] **Step 1 : Ajouter le JS de la section Catalogue dans admin.astro**

Dans le `<script is:inline>` de `admin.astro`, après le code du Dashboard, ajouter :

```javascript
// ===== CATALOGUE TABS =====
(function() {
  var tabBtns = document.querySelectorAll('[data-cat-tab]');
  function showCatTab(idx) {
    tabBtns.forEach(function(b) { b.classList.toggle('active', parseInt(b.dataset.catTab) === idx); });
    renderCatTab(idx);
  }
  tabBtns.forEach(function(btn) {
    btn.addEventListener('click', function() { showCatTab(parseInt(btn.dataset.catTab)); });
  });

  function renderCatTab(idx) {
    var container = document.getElementById('cat-tab-content');
    if (!container) return;
    container.innerHTML = '';
    if (idx === 0) renderProducts(container);
    else if (idx === 1) renderCategories(container);
    else if (idx === 2) renderAttributes(container);
    else if (idx === 3) renderFilters(container);
    else if (idx === 4) renderCollections(container);
    else if (idx === 5) renderStocks(container);
    else if (idx === 6) renderReviews(container);
  }

  // ---- Tab 0: Produits ----
  function renderProducts(container) {
    var overrides = window.SaliStore ? window.SaliStore.getAdminOverrides() : {};
    var productOverrides = overrides.products || {};
    var html = '<div style="display:flex;gap:12px;margin-bottom:16px">';
    html += '<input type="text" class="admin-input" placeholder="Rechercher un produit..." id="prod-search" style="max-width:280px">';
    html += '<select class="admin-select" id="prod-cat-filter"><option value="">Toutes catégories</option>';
    categoriesData.forEach(function(c) { html += '<option value="' + c.id + '">' + c.name + '</option>'; });
    html += '</select>';
    html += '<button class="btn btn-encre" onclick="showToast(\'Produit créé (démo)\')">+ Nouveau produit</button></div>';
    html += '<div class="admin-table-wrap"><table><thead><tr><th>Produit</th><th>SKU</th><th>Catégorie</th><th>Prix</th><th>Stock</th><th>Statut</th><th>Actions</th></tr></thead><tbody id="products-tbody"></tbody></table></div>';
    container.innerHTML = html;

    function renderProdsRows(filterCat, filterText) {
      var tbody = document.getElementById('products-tbody');
      if (!tbody) return;
      tbody.innerHTML = '';
      productsData.filter(function(p) {
        if (filterCat && p.categoryId !== filterCat) return false;
        if (filterText && !p.name.toLowerCase().includes(filterText.toLowerCase())) return false;
        return true;
      }).forEach(function(p) {
        var override = productOverrides[p.slug] || {};
        var currentStock = override.stock !== undefined ? override.stock : p.stock;
        var currentStatus = override.status || p.status;
        var tr = document.createElement('tr');
        tr.style.cursor = 'pointer';
        tr.innerHTML = '<td><strong style="font-size:0.82rem">' + p.name + '</strong><br><span style="font-size:0.72rem;color:var(--gris3)">' + p.shortDescription.substring(0,50) + '…</span></td><td style="font-family:monospace;font-size:0.75rem">' + p.sku + '</td><td style="font-size:0.78rem">' + p.categoryId + '</td><td style="font-family:var(--font-display)">' + p.price + ' €</td><td style="' + (currentStock < 5 ? 'color:var(--rouge);font-weight:700' : '') + '">' + currentStock + '</td><td><span class="status status-' + currentStatus + '">' + currentStatus + '</span></td><td><button class="btn-outline-sm" onclick="openProductPanel(\'' + p.slug + '\')">Éditer</button></td>';
        tbody.appendChild(tr);
      });
    }
    renderProdsRows('','');
    var searchEl = document.getElementById('prod-search');
    var catFilterEl = document.getElementById('prod-cat-filter');
    if (searchEl) searchEl.addEventListener('input', function() { renderProdsRows(catFilterEl?catFilterEl.value:'', searchEl.value); });
    if (catFilterEl) catFilterEl.addEventListener('change', function() { renderProdsRows(catFilterEl.value, searchEl?searchEl.value:''); });
  }

  // Product slide panel
  window.openProductPanel = function(slug) {
    var p = productsData.find(function(pr) { return pr.slug === slug; });
    if (!p) return;
    var overrides = window.SaliStore ? window.SaliStore.getAdminOverrides() : {};
    var override = (overrides.products || {})[slug] || {};

    var panel = document.getElementById('slide-panel') || createPanel();
    panel.querySelector('.slide-panel-header h3').textContent = 'Éditer : ' + p.name;
    var body = panel.querySelector('.slide-panel-body');
    body.innerHTML = '';
    var fields = [
      { id:'sp-name', label:'Nom', value: override.name || p.name, type:'text' },
      { id:'sp-price', label:'Prix (€)', value: override.price || p.price, type:'number' },
      { id:'sp-stock', label:'Stock', value: override.stock !== undefined ? override.stock : p.stock, type:'number' },
      { id:'sp-short', label:'Description courte', value: override.shortDescription || p.shortDescription, type:'text' },
      { id:'sp-sku', label:'SKU', value: p.sku, type:'text' },
    ];
    fields.forEach(function(f) {
      var fg = document.createElement('div'); fg.className = 'form-group';
      var lbl = document.createElement('label'); lbl.className = 'admin-label'; lbl.textContent = f.label;
      var inp = document.createElement('input'); inp.id = f.id; inp.type = f.type; inp.className = 'admin-input'; inp.value = f.value;
      fg.appendChild(lbl); fg.appendChild(inp); body.appendChild(fg);
    });
    var statusFg = document.createElement('div'); statusFg.className = 'form-group';
    var statusLbl = document.createElement('label'); statusLbl.className = 'admin-label'; statusLbl.textContent = 'Statut';
    var statusSel = document.createElement('select'); statusSel.id = 'sp-status'; statusSel.className = 'admin-select'; statusSel.style.width = '100%';
    ['published','draft','out_of_stock'].forEach(function(s) {
      var opt = document.createElement('option'); opt.value = s; opt.textContent = s;
      if ((override.status || p.status) === s) opt.selected = true;
      statusSel.appendChild(opt);
    });
    statusFg.appendChild(statusLbl); statusFg.appendChild(statusSel); body.appendChild(statusFg);

    var saveBtn = document.createElement('button');
    saveBtn.className = 'btn btn-encre'; saveBtn.textContent = 'Enregistrer';
    saveBtn.style.marginTop = '16px';
    saveBtn.addEventListener('click', function() {
      var newOverride = {
        name: document.getElementById('sp-name').value,
        price: parseFloat(document.getElementById('sp-price').value),
        stock: parseInt(document.getElementById('sp-stock').value),
        shortDescription: document.getElementById('sp-short').value,
        status: document.getElementById('sp-status').value,
      };
      if (window.SaliStore) {
        var overrides2 = window.SaliStore.getAdminOverrides();
        if (!overrides2.products) overrides2.products = {};
        overrides2.products[slug] = newOverride;
        localStorage.setItem('sali_admin_overrides', JSON.stringify(overrides2));
      }
      closePanel(); showToast('Produit mis à jour !'); renderProducts(document.getElementById('cat-tab-content'));
    });
    body.appendChild(saveBtn);
    panel.classList.add('open');
  };

  function createPanel() {
    var panel = document.createElement('div');
    panel.id = 'slide-panel'; panel.className = 'slide-panel';
    panel.innerHTML = '<div class="slide-panel-header"><h3></h3><button onclick="closePanel()" style="background:none;border:none;cursor:pointer;font-size:1.2rem">×</button></div><div class="slide-panel-body"></div>';
    document.body.appendChild(panel); return panel;
  }
  window.closePanel = function() {
    var panel = document.getElementById('slide-panel');
    if (panel) panel.classList.remove('open');
  };

  // ---- Tab 1: Catégories ----
  function renderCategories(container) {
    var html = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><h2 style="font-size:1rem">Catégories</h2><button class="btn btn-encre" onclick="showToast(\'Catégorie créée (démo)\')">+ Nouvelle catégorie</button></div>';
    categoriesData.forEach(function(cat) {
      html += '<div style="border:2px solid var(--gris2);margin-bottom:8px;background:var(--blanc)">';
      html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid var(--gris2)"><strong style="font-size:0.9rem">' + cat.name + '</strong><div style="display:flex;gap:8px"><button class="btn-outline-sm" onclick="showToast(\'Édition catégorie (démo)\')">Éditer</button><button class="btn-outline-sm btn-danger" onclick="showToast(\'Suppression annulée (démo)\')">Supprimer</button></div></div>';
      cat.subcategories.forEach(function(sub) {
        html += '<div style="padding:8px 16px 8px 32px;font-size:0.82rem;color:var(--encre2);border-bottom:1px solid var(--gris1)">' + sub.name + '</div>';
      });
      html += '</div>';
    });
    container.innerHTML = html;
  }

  // ---- Tab 2: Attributs ----
  function renderAttributes(container) {
    var html = '<h2 style="font-size:1rem;margin-bottom:16px">Attributs & Variantes</h2><div style="display:grid;grid-template-columns:240px 1fr;gap:16px">';
    html += '<div style="border:2px solid var(--gris2);background:var(--blanc)" id="attr-list">';
    var attrData = [
      {id:'taille',name:'Taille',type:'text-button',values:['XS','S','M','L','XL','XXL']},
      {id:'couleur',name:'Couleur',type:'swatch',values:['Naturel','Encre','Vermillon','Forêt','Écru','Terracotta','Ardoise','Ambre']},
      {id:'matiere',name:'Matière',type:'select',values:['Lin','Coton bio','Laine','Chanvre','Cuir naturel','Résine','Grès','Faïence']},
      {id:'finition',name:'Finition',type:'text-button',values:['Mat','Brillant','Satiné','Brut']},
    ];
    attrData.forEach(function(a) {
      html += '<div style="padding:12px 16px;border-bottom:1px solid var(--gris1);cursor:pointer;font-size:0.82rem;display:flex;justify-content:space-between" onclick="showAttr(\'' + a.id + '\')">' + a.name + '<span style="font-size:0.7rem;color:var(--gris3)">' + a.type + '</span></div>';
    });
    html += '</div><div id="attr-detail" style="border:2px solid var(--gris2);background:var(--blanc);padding:16px"><p style="color:var(--gris3);font-size:0.82rem">Sélectionner un attribut</p></div></div>';
    container.innerHTML = html;
    window.showAttr = function(id) {
      var attr = attrData.find(function(a) { return a.id === id; });
      if (!attr) return;
      var detail = document.getElementById('attr-detail');
      detail.innerHTML = '<h3 style="margin-bottom:16px;font-size:0.9rem">' + attr.name + ' — ' + attr.type + '</h3><div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px">';
      attr.values.forEach(function(v) {
        detail.innerHTML += '<span style="padding:6px 12px;border:2px solid var(--encre);font-size:0.78rem;font-family:var(--font-display);font-weight:700">' + v + '</span>';
      });
      detail.innerHTML += '</div><input type="text" class="admin-input" placeholder="Nouvelle valeur..." style="max-width:200px;display:inline-block;margin-right:8px"><button class="btn btn-encre" onclick="showToast(\'Valeur ajoutée (démo)\')">Ajouter</button>';
    };
  }

  // ---- Tab 3: Filtres ----
  function renderFilters(container) {
    var filtersConfig = [
      {name:'Catégories',type:'checkbox',visible:true},
      {name:'Prix',type:'range',visible:true},
      {name:'Matière',type:'checkbox',visible:true},
      {name:'Disponibilité',type:'checkbox',visible:true},
      {name:'Couleur',type:'swatch',visible:false},
      {name:'Finition',type:'select',visible:false},
    ];
    var html = '<h2 style="font-size:1rem;margin-bottom:16px">Filtres catalogue</h2><div style="border:2px solid var(--gris2);background:var(--blanc)">';
    filtersConfig.forEach(function(f,i) {
      html += '<div style="display:flex;align-items:center;gap:16px;padding:12px 16px;border-bottom:1px solid var(--gris1)">';
      html += '<span style="font-size:1rem;color:var(--gris3);cursor:move">⠿</span>';
      html += '<span style="flex:1;font-size:0.82rem;font-weight:600">' + f.name + '</span>';
      html += '<span style="font-size:0.72rem;color:var(--gris3)">' + f.type + '</span>';
      html += '<label class="toggle-wrap"><input type="checkbox" class="toggle"' + (f.visible?' checked':'') + '><span>' + (f.visible?'Visible':'Masqué') + '</span></label>';
      html += '</div>';
    });
    html += '</div><button class="btn btn-encre" style="margin-top:16px" onclick="showToast(\'Ordre sauvegardé (démo)\')">Enregistrer l\'ordre</button>';
    container.innerHTML = html;
  }

  // ---- Tab 4: Collections ----
  function renderCollections(container) {
    var collections = [
      {name:'Été 2026', count:8, active:true},
      {name:'Essentiels Atelier', count:12, active:true},
      {name:'Cadeaux < 50 €', count:6, active:true},
      {name:'Nouveautés', count:4, active:false},
    ];
    var html = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><h2 style="font-size:1rem">Collections</h2><button class="btn btn-encre" onclick="showToast(\'Collection créée (démo)\')">+ Nouvelle collection</button></div>';
    collections.forEach(function(c) {
      html += '<div style="border:2px solid var(--gris2);padding:16px;background:var(--blanc);margin-bottom:8px;display:flex;align-items:center;gap:16px">';
      html += '<div style="flex:1"><strong style="font-size:0.9rem">' + c.name + '</strong><div style="font-size:0.78rem;color:var(--gris3);margin-top:4px">' + c.count + ' produits</div></div>';
      html += '<span class="status ' + (c.active?'status-published':'status-draft') + '">' + (c.active?'Active':'Inactive') + '</span>';
      html += '<button class="btn-outline-sm" onclick="showToast(\'Édition collection (démo)\')">Éditer</button></div>';
    });
    container.innerHTML = html;
  }

  // ---- Tab 5: Stocks ----
  function renderStocks(container) {
    var html = '<div style="display:flex;gap:12px;margin-bottom:16px;align-items:center">';
    html += '<h2 style="font-size:1rem;flex:1">Gestion des stocks</h2>';
    html += '<label style="font-size:0.82rem;display:flex;align-items:center;gap:8px"><input type="checkbox" id="filter-critical"> Stock critique uniquement</label>';
    html += '<button class="btn btn-encre" onclick="downloadFakeCSV()">Exporter CSV</button></div>';
    html += '<div class="admin-table-wrap"><table><thead><tr><th>Produit</th><th>Stock global</th><th>Seuil alerte</th><th>Statut</th><th>Actions</th></tr></thead><tbody id="stocks-tbody"></tbody></table></div>';
    container.innerHTML = html;

    function renderStockRows(criticalOnly) {
      var tbody = document.getElementById('stocks-tbody');
      if (!tbody) return;
      tbody.innerHTML = '';
      productsData.filter(function(p) { return !criticalOnly || p.stock <= p.stockAlert; }).forEach(function(p) {
        var critical = p.stock <= p.stockAlert;
        var tr = document.createElement('tr');
        tr.innerHTML = '<td>' + p.name + '</td><td style="' + (critical?'color:var(--rouge);font-weight:700':'') + '">' + p.stock + '</td><td>' + p.stockAlert + '</td><td><span class="status ' + (critical?'status-pending':'status-published') + '">' + (critical?'Critique':'OK') + '</span></td><td><input type="number" value="' + p.stockAlert + '" style="width:60px;border:1px solid var(--gris2);padding:4px;font-size:0.78rem" onchange="showToast(\'Seuil mis à jour (démo)\')"></td>';
        tbody.appendChild(tr);
      });
    }
    renderStockRows(false);
    document.getElementById('filter-critical') && document.getElementById('filter-critical').addEventListener('change', function(e) { renderStockRows(e.target.checked); });
    window.downloadFakeCSV = function() {
      var csv = 'Produit,Stock,Seuil\n';
      productsData.forEach(function(p) { csv += '"' + p.name + '",' + p.stock + ',' + p.stockAlert + '\n'; });
      var a = document.createElement('a'); a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
      a.download = 'salicorne-stocks.csv'; a.click();
    };
  }

  // ---- Tab 6: Avis ----
  function renderReviews(container) {
    var hardcodedReviews = [
      { product:'Bol Tenmoku', author:'Marie L.', rating:5, excerpt:'Magnifique bol, très bien emballé.', date:'2026-05-01', status:'approved' },
      { product:'Robe Lin Naturel', author:'Camille R.', rating:4, excerpt:'Très belle robe, tombé parfait.', date:'2026-04-28', status:'approved' },
      { product:'Bague Résine Ambre', author:'Julien M.', rating:5, excerpt:'Superbe qualité, cadeau parfait.', date:'2026-04-20', status:'pending' },
      { product:'Vase Grès Sigillé', author:'Sophie T.', rating:3, excerpt:'Joli mais livraison longue.', date:'2026-04-15', status:'pending' },
    ];
    var html = '<h2 style="font-size:1rem;margin-bottom:16px">Avis clients</h2><div class="admin-table-wrap"><table><thead><tr><th>Produit</th><th>Auteur</th><th>Note</th><th>Extrait</th><th>Date</th><th>Statut</th><th>Actions</th></tr></thead><tbody>';
    hardcodedReviews.forEach(function(r) {
      html += '<tr><td style="font-size:0.82rem">' + r.product + '</td><td style="font-size:0.82rem">' + r.author + '</td><td style="color:#C4A832">' + '★'.repeat(r.rating) + '</td><td style="font-size:0.78rem;max-width:200px">' + r.excerpt + '</td><td style="font-size:0.78rem">' + r.date + '</td><td><span class="status status-' + (r.status==='approved'?'published':'pending') + '">' + r.status + '</span></td><td style="display:flex;gap:4px"><button class="btn-outline-sm" onclick="showToast(\'Avis approuvé\')">✓</button><button class="btn-outline-sm btn-danger" onclick="showToast(\'Avis rejeté\')">×</button></td></tr>';
    });
    html += '</tbody></table></div>';
    container.innerHTML = html;
  }

  // Init
  renderProducts(document.getElementById('cat-tab-content'));
})();
```

- [ ] **Step 2 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0

- [ ] **Step 3 : Commit**

```bash
git add src/pages/admin.astro
git commit -m "feat: ajouter section Catalogue admin (7 sous-onglets: produits, catégories, attributs, filtres, collections, stocks, avis)"
```

---

### Task 16 : Admin — Commandes + Clients

**Files:**
- Modify: `src/pages/admin.astro` — ajouter JS sections Commandes et Clients

- [ ] **Step 1 : Ajouter JS section Commandes dans admin.astro**

Dans le `<script is:inline>` de `admin.astro`, après le code du Catalogue, ajouter :

```javascript
// ===== COMMANDES =====
(function() {
  var STATUS_LABELS = { pending:'En attente', preparing:'En préparation', shipped:'Expédiée', delivered:'Livrée', cancelled:'Annulée' };

  function initCommandes() {
    var content = document.getElementById('commandes-content');
    if (!content || content.dataset.init) return;
    content.dataset.init = '1';
    renderCommandes();
  }

  function renderCommandes(filterStatus, filterSearch) {
    var content = document.getElementById('commandes-content');
    if (!content) return;
    var allOrders = ordersData.concat(window.SaliStore ? window.SaliStore.getOrders() : []);
    var filtered = allOrders.filter(function(o) {
      if (filterStatus && o.status !== filterStatus) return false;
      if (filterSearch && !o.id.includes(filterSearch.toUpperCase()) && !o.customer.toLowerCase().includes(filterSearch.toLowerCase())) return false;
      return true;
    });

    content.innerHTML = '<div style="display:flex;gap:12px;margin-bottom:16px;flex-wrap:wrap"><h2 style="font-size:1rem;flex:1">Commandes</h2><input type="text" class="admin-input" id="order-search" placeholder="N° ou client..." style="max-width:200px"><select class="admin-select" id="order-status-filter"><option value="">Tous statuts</option>' +
      Object.keys(STATUS_LABELS).map(function(k) { return '<option value="' + k + '">' + STATUS_LABELS[k] + '</option>'; }).join('') + '</select></div>';
    content.innerHTML += '<div class="admin-table-wrap"><table><thead><tr><th>N° Commande</th><th>Client</th><th>Date</th><th>Produits</th><th>Total</th><th>Paiement</th><th>Statut</th><th>Actions</th></tr></thead><tbody id="orders-tbody"></tbody></table></div>';

    var tbody = document.getElementById('orders-tbody');
    if (!tbody) return;
    filtered.forEach(function(o) {
      var tr = document.createElement('tr');
      var itemCount = o.items ? o.items.length : 0;
      tr.innerHTML = '<td style="font-family:var(--font-display);font-size:0.78rem;font-weight:700">' + o.id + '</td><td style="font-size:0.82rem">' + (o.customer || (o.customer && o.customer.name) || '—') + '</td><td style="font-size:0.78rem">' + o.date + '</td><td style="font-size:0.78rem">' + itemCount + ' article(s)</td><td style="font-family:var(--font-display);font-weight:700">' + fmt(o.total) + '</td><td style="font-size:0.78rem">' + (o.paymentMode || o.payment?.mode || '—') + '</td><td><span class="status status-' + o.status + '">' + (STATUS_LABELS[o.status] || o.status) + '</span></td><td><button class="btn-outline-sm" onclick="openOrderPanel(\'' + o.id + '\')">Détail</button></td>';
      tbody.appendChild(tr);
    });

    var orderSearch = document.getElementById('order-search');
    var orderFilter = document.getElementById('order-status-filter');
    if (orderSearch) orderSearch.addEventListener('input', function() { renderCommandes(orderFilter?orderFilter.value:'', orderSearch.value); });
    if (orderFilter) orderFilter.addEventListener('change', function() { renderCommandes(orderFilter.value, orderSearch?orderSearch.value:''); });
  }

  window.openOrderPanel = function(orderId) {
    var allOrders = ordersData.concat(window.SaliStore ? window.SaliStore.getOrders() : []);
    var o = allOrders.find(function(or) { return or.id === orderId; });
    if (!o) return;
    var panel = document.getElementById('slide-panel') || (window.createPanel && window.createPanel()) || document.createElement('div');
    if (!document.getElementById('slide-panel')) document.body.appendChild(panel);
    panel.id = 'slide-panel'; panel.className = 'slide-panel';
    if (!panel.querySelector('.slide-panel-header')) {
      panel.innerHTML = '<div class="slide-panel-header"><h3></h3><button onclick="closePanel()" style="background:none;border:none;cursor:pointer;font-size:1.2rem">×</button></div><div class="slide-panel-body"></div>';
    }
    panel.querySelector('.slide-panel-header h3').textContent = 'Commande ' + o.id;
    var body = panel.querySelector('.slide-panel-body');
    var items = o.items || [];
    var timeline = ['Reçue','En préparation','Expédiée','Livrée'];
    var statusIdx = {pending:0,preparing:1,shipped:2,delivered:3}[o.status] || 0;
    var html = '<div style="display:flex;gap:0;margin-bottom:24px">';
    timeline.forEach(function(step,i) {
      html += '<div style="flex:1;padding:8px;text-align:center;font-size:0.72rem;font-family:var(--font-display);background:' + (i<=statusIdx?'var(--vert)':'var(--gris1)') + ';color:' + (i<=statusIdx?'white':'var(--gris3)') + ';border-right:2px solid var(--blanc)">' + step + '</div>';
    });
    html += '</div>';
    html += '<h4 style="margin-bottom:8px;font-size:0.78rem;text-transform:uppercase;letter-spacing:0.08em">Articles</h4>';
    items.forEach(function(item) {
      html += '<div style="display:flex;justify-content:space-between;font-size:0.82rem;padding:8px 0;border-bottom:1px solid var(--gris1)">' +
        '<span>' + (item.name || item.slug) + (item.variant ? ' (' + item.variant + ')' : '') + ' ×' + item.qty + '</span>' +
        '<span style="font-family:var(--font-display);font-weight:700">' + fmt(item.price * item.qty) + '</span></div>';
    });
    html += '<div style="margin-top:16px;font-size:0.82rem"><strong>Total : ' + fmt(o.total) + '</strong></div>';
    html += '<div style="margin-top:16px"><label class="admin-label">Changer le statut</label><select class="admin-select" id="order-status-change" style="width:100%">';
    Object.keys(STATUS_LABELS).forEach(function(k) {
      html += '<option value="' + k + '"' + (o.status === k ? ' selected' : '') + '>' + STATUS_LABELS[k] + '</option>';
    });
    html += '</select><button class="btn btn-encre" style="margin-top:8px" onclick="showToast(\'Statut mis à jour (démo)\');closePanel()">Mettre à jour</button></div>';
    html += '<div style="display:flex;gap:8px;margin-top:24px">';
    html += '<button class="btn-outline-sm" onclick="showToast(\'Impression bon livraison (démo)\')">Imprimer bon</button>';
    html += '<button class="btn-outline-sm btn-danger" onclick="showToast(\'Remboursement initié (démo)\')">Rembourser</button></div>';
    body.innerHTML = html;
    panel.classList.add('open');
  };

  document.querySelector('[data-section="commandes"]') && document.querySelector('[data-section="commandes"]').addEventListener('click', initCommandes);
})();

// ===== CLIENTS =====
(function() {
  function initClients() {
    var content = document.getElementById('clients-content');
    if (!content || content.dataset.init) return;
    content.dataset.init = '1';
    renderClients();
  }

  function renderClients(filterSearch) {
    var content = document.getElementById('clients-content');
    if (!content) return;
    var filtered = customersData.filter(function(c) {
      if (!filterSearch) return true;
      return (c.firstName + ' ' + c.lastName).toLowerCase().includes(filterSearch.toLowerCase()) || c.email.toLowerCase().includes(filterSearch.toLowerCase());
    });
    content.innerHTML = '<div style="display:flex;gap:12px;margin-bottom:16px"><h2 style="font-size:1rem;flex:1">Clients (' + filtered.length + ')</h2><input type="text" class="admin-input" id="client-search" placeholder="Rechercher nom ou email..." style="max-width:260px"></div>';
    content.innerHTML += '<div class="admin-table-wrap"><table><thead><tr><th>Client</th><th>Email</th><th>Ville</th><th>Commandes</th><th>CA total</th><th>Membre depuis</th><th>Actions</th></tr></thead><tbody id="clients-tbody"></tbody></table></div>';
    var tbody = document.getElementById('clients-tbody');
    if (!tbody) return;
    filtered.forEach(function(c) {
      var tr = document.createElement('tr');
      var initials = c.firstName[0] + c.lastName[0];
      tr.innerHTML = '<td><div style="display:flex;align-items:center;gap:8px"><div style="width:32px;height:32px;border-radius:50%;background:var(--encre);color:var(--blanc);font-family:var(--font-display);font-weight:700;font-size:0.72rem;display:flex;align-items:center;justify-content:center">' + initials + '</div><span style="font-size:0.82rem;font-weight:600">' + c.firstName + ' ' + c.lastName + '</span></div></td><td style="font-size:0.78rem">' + c.email + '</td><td style="font-size:0.78rem">' + c.city + '</td><td style="font-family:var(--font-display);font-weight:700">' + c.orderCount + '</td><td style="font-family:var(--font-display);font-weight:700;color:var(--vert)">' + fmt(c.totalSpent) + '</td><td style="font-size:0.78rem">' + new Date(c.createdAt).toLocaleDateString('fr-FR') + '</td><td><button class="btn-outline-sm" onclick="openClientPanel(\'' + c.id + '\')">Fiche</button></td>';
      tbody.appendChild(tr);
    });
    var cs = document.getElementById('client-search');
    if (cs) cs.addEventListener('input', function() { renderClients(cs.value); });
  }

  window.openClientPanel = function(id) {
    var c = customersData.find(function(cu) { return cu.id === id; });
    if (!c) return;
    var panel = document.getElementById('slide-panel');
    if (!panel) { panel = document.createElement('div'); panel.id='slide-panel';panel.className='slide-panel';panel.innerHTML='<div class="slide-panel-header"><h3></h3><button onclick="closePanel()" style="background:none;border:none;cursor:pointer;font-size:1.2rem">×</button></div><div class="slide-panel-body"></div>';document.body.appendChild(panel); }
    panel.querySelector('.slide-panel-header h3').textContent = c.firstName + ' ' + c.lastName;
    var body = panel.querySelector('.slide-panel-body');
    var noteKey = 'client_note_' + c.id;
    var savedNote = window.SaliStore ? (window.SaliStore.getAdminOverrides()[noteKey] || '') : '';
    body.innerHTML = '<div style="display:flex;gap:16px;margin-bottom:24px"><div style="width:56px;height:56px;border-radius:50%;background:var(--encre);color:var(--blanc);font-family:var(--font-display);font-weight:800;font-size:1rem;display:flex;align-items:center;justify-content:center">' + c.firstName[0]+c.lastName[0] + '</div><div><strong>' + c.firstName + ' ' + c.lastName + '</strong><div style="font-size:0.8rem;color:var(--gris3)">' + c.email + '</div><div style="font-size:0.8rem;color:var(--gris3)">' + c.city + ', ' + c.zip + '</div></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:24px">' +
      '<div style="border:2px solid var(--gris2);padding:12px;text-align:center"><div style="font-family:var(--font-display);font-size:1.2rem;font-weight:800">' + c.orderCount + '</div><div style="font-size:0.7rem;color:var(--gris3)">Commandes</div></div>' +
      '<div style="border:2px solid var(--gris2);padding:12px;text-align:center"><div style="font-family:var(--font-display);font-size:1.2rem;font-weight:800;color:var(--vert)">' + fmt(c.totalSpent) + '</div><div style="font-size:0.7rem;color:var(--gris3)">Total dépensé</div></div>' +
      '<div style="border:2px solid var(--gris2);padding:12px;text-align:center"><div style="font-family:var(--font-display);font-size:1.2rem;font-weight:800">' + fmt(c.orderCount > 0 ? c.totalSpent / c.orderCount : 0) + '</div><div style="font-size:0.7rem;color:var(--gris3)">Panier moyen</div></div>' +
      '</div>' +
      '<label class="admin-label">Note interne</label><textarea id="client-note" class="admin-input" rows="4" placeholder="Note sur ce client...">' + savedNote + '</textarea>' +
      '<button class="btn btn-encre" style="margin-top:8px" onclick="saveClientNote(\'' + c.id + '\')">Enregistrer la note</button>';
    window.saveClientNote = function(cid) {
      var noteVal = document.getElementById('client-note');
      if (noteVal && window.SaliStore) { window.SaliStore.saveAdminOverride('client_note_' + cid, noteVal.value); showToast('Note enregistrée !'); }
    };
    panel.classList.add('open');
  };

  document.querySelector('[data-section="clients"]') && document.querySelector('[data-section="clients"]').addEventListener('click', initClients);
})();
```

- [ ] **Step 2 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0

- [ ] **Step 3 : Commit**

```bash
git add src/pages/admin.astro
git commit -m "feat: ajouter sections Commandes et Clients admin avec fiches détail"
```


---

### Task 17 : Admin — Blog, Marketing, SEO, Paramètres (7 onglets)

**Files:**
- Modify: `src/pages/admin.astro` — ajouter JS sections Blog, Marketing, SEO, Paramètres

- [ ] **Step 1 : Ajouter JS section Blog + Marketing + SEO dans admin.astro**

Dans le `<script is:inline>`, après le code Clients, ajouter :

```javascript
// ===== BLOG =====
(function() {
  function initBlog() {
    var content = document.getElementById('blog-content');
    if (!content || content.dataset.init) return;
    content.dataset.init = '1';
    var html = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><h2 style="font-size:1rem">Articles</h2><button class="btn btn-encre" onclick="openBlogEditor(null)">+ Nouvel article</button></div>';
    html += '<div class="admin-table-wrap"><table><thead><tr><th>Titre</th><th>Catégorie</th><th>Auteur</th><th>Date</th><th>Statut</th><th>Actions</th></tr></thead><tbody>';
    blogsData.forEach(function(a) {
      html += '<tr><td style="font-size:0.82rem;font-weight:600">' + a.title + '</td><td style="font-size:0.78rem">' + a.category + '</td><td style="font-size:0.78rem">' + a.author + '</td><td style="font-size:0.78rem">' + a.date + '</td><td><span class="status status-' + (a.status==='published'?'published':'draft') + '">' + a.status + '</span></td><td><button class="btn-outline-sm" onclick="openBlogEditor(\'' + a.slug + '\')">Éditer</button></td></tr>';
    });
    html += '</tbody></table></div>';
    content.innerHTML = html;
  }

  window.openBlogEditor = function(slug) {
    var article = slug ? blogsData.find(function(a) { return a.slug === slug; }) : null;
    var panel = document.getElementById('slide-panel');
    if (!panel) { panel = document.createElement('div'); panel.id='slide-panel';panel.className='slide-panel';panel.innerHTML='<div class="slide-panel-header"><h3></h3><button onclick="closePanel()" style="background:none;border:none;cursor:pointer;font-size:1.2rem">×</button></div><div class="slide-panel-body"></div>';document.body.appendChild(panel); }
    panel.querySelector('.slide-panel-header h3').textContent = article ? 'Éditer : ' + article.title : 'Nouvel article';
    var body = panel.querySelector('.slide-panel-body');
    body.innerHTML = '<div class="form-group"><label class="admin-label">Titre</label><input type="text" class="admin-input" id="blog-title" value="' + (article ? article.title : '') + '"></div>' +
      '<div class="form-group"><label class="admin-label">Catégorie</label><select class="admin-select" id="blog-cat" style="width:100%"><option>Artisanat</option><option>Créations</option><option>Mode</option><option>Atelier</option><option>Soins</option></select></div>' +
      '<div class="form-group"><label class="admin-label">Extrait</label><textarea class="admin-input" rows="3" id="blog-excerpt">' + (article ? article.excerpt : '') + '</textarea></div>' +
      '<div class="form-group"><label class="admin-label">Corps de l\'article</label>' +
      '<div style="border:2px solid var(--gris2);margin-bottom:8px;padding:6px;display:flex;gap:4px;background:var(--gris1)">' +
      ['Gras','Italique','H2','H3','Lien','Citation','Liste'].map(function(t) { return '<button class="btn-outline-sm" onclick="showToast(\'' + t + ' (démo)\')">' + t + '</button>'; }).join('') +
      '</div><div contenteditable="true" id="blog-body" style="min-height:200px;border:2px solid var(--gris2);padding:12px;font-size:0.875rem;outline:none">' + (article ? article.body.map(function(b) { return '<p>' + (Array.isArray(b.content) ? b.content.join(' ') : b.content) + '</p>'; }).join('') : '') + '</div></div>' +
      '<div class="form-group"><label class="admin-label">Statut</label><select class="admin-select" id="blog-status" style="width:100%"><option value="published"' + (article && article.status==='published'?' selected':'') + '>Publié</option><option value="draft"' + (article && article.status!=='published'?' selected':'') + '>Brouillon</option></select></div>' +
      '<button class="btn btn-encre" onclick="showToast(\'Article sauvegardé (démo)\');closePanel()">Enregistrer</button>' +
      '<button class="btn-outline-sm" onclick="showToast(\'Aperçu (démo)\')" style="margin-left:8px">Aperçu</button>';
    panel.classList.add('open');
  };

  document.querySelector('[data-section="blog"]') && document.querySelector('[data-section="blog"]').addEventListener('click', initBlog);
})();

// ===== MARKETING =====
(function() {
  function initMarketing() {
    var content = document.getElementById('marketing-content');
    if (!content || content.dataset.init) return;
    content.dataset.init = '1';
    var html = '<div class="admin-tabs" id="marketing-tabs">';
    ['Codes promo','Bannière topbar','Emailings','Promotions produits'].forEach(function(t,i) {
      html += '<button class="admin-tab' + (i===0?' active':'') + '" data-mkt-tab="' + i + '">' + t + '</button>';
    });
    html += '</div><div id="mkt-tab-content"></div>';
    content.innerHTML = html;

    function renderMktTab(idx) {
      var mktContent = document.getElementById('mkt-tab-content');
      if (!mktContent) return;
      if (idx === 0) {
        // Codes promo
        var codes = [
          { code:'SALI10', type:'%', value:10, uses:24, expiry:'2026-12-31', active:true },
          { code:'SALI15', type:'%', value:15, uses:8, expiry:'2026-06-30', active:true },
          { code:'VELLFREE', type:'livraison', value:0, uses:12, expiry:'2026-12-31', active:true },
        ];
        var h = '<div style="display:flex;justify-content:space-between;margin-bottom:16px"><h3 style="font-size:0.9rem">Codes promo</h3><button class="btn btn-encre" onclick="showToast(\'Code créé (démo)\')">+ Créer un code</button></div>';
        h += '<div class="admin-table-wrap"><table><thead><tr><th>Code</th><th>Type</th><th>Valeur</th><th>Utilisations</th><th>Expiration</th><th>Actif</th></tr></thead><tbody>';
        codes.forEach(function(c) {
          h += '<tr><td style="font-family:monospace;font-weight:700">' + c.code + '</td><td>' + c.type + '</td><td>' + (c.type==='%' ? c.value+'%' : 'Livraison offerte') + '</td><td>' + c.uses + '</td><td>' + c.expiry + '</td><td><input type="checkbox" class="toggle"' + (c.active?' checked':'') + ' onchange="showToast(\'Statut mis à jour\')"></td></tr>';
        });
        h += '</tbody></table></div>';
        mktContent.innerHTML = h;
      } else if (idx === 1) {
        // Topbar
        var stored = localStorage.getItem('sali_topbar');
        var tb = stored ? JSON.parse(stored) : settingsData.topbar;
        mktContent.innerHTML = '<h3 style="font-size:0.9rem;margin-bottom:16px">Bannière promotionnelle</h3><div class="form-group"><label class="admin-label">Texte</label><textarea class="admin-input" id="topbar-text" rows="2">' + tb.text + '</textarea></div><div class="form-group"><label class="admin-label">Couleur de fond</label><input type="color" id="topbar-color" value="' + tb.color + '" style="height:36px;cursor:pointer"></div><div class="form-group"><label class="toggle-wrap"><input type="checkbox" class="toggle" id="topbar-active"' + (tb.active?' checked':'') + '><span>Bannière active</span></label></div><button class="btn btn-encre" id="topbar-save">Enregistrer</button>';
        document.getElementById('topbar-save') && document.getElementById('topbar-save').addEventListener('click', function() {
          var newTb = { text: document.getElementById('topbar-text').value, color: document.getElementById('topbar-color').value, active: document.getElementById('topbar-active').checked };
          localStorage.setItem('sali_topbar', JSON.stringify(newTb));
          showToast('Bannière mise à jour ! (rechargez la page d\'accueil pour voir)');
        });
      } else if (idx === 2) {
        // Emailings
        var templates = ['Bienvenue','Nouveautés','Promo','Relance panier abandonné'];
        mktContent.innerHTML = '<h3 style="font-size:0.9rem;margin-bottom:16px">Emailings simulés</h3><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:16px">' +
          templates.map(function(t) { return '<button class="btn-outline-sm" style="padding:12px;justify-content:center" onclick="showToast(\'Template \'' + t + ' sélectionné (démo)\')">' + t + '</button>'; }).join('') +
          '</div><div style="border:2px solid var(--gris2);padding:16px;background:var(--gris1);font-size:0.82rem;margin-bottom:16px">Destinataires test : sophie.martin@email.fr · j.dupont@mail.com · c.benoit@gmail.fr</div><button class="btn btn-encre" onclick="showEmailSending()">Envoyer le test</button><div id="email-sending-result"></div>';
        window.showEmailSending = function() {
          var r = document.getElementById('email-sending-result');
          if (r) { r.innerHTML = '<div class="spinner" style="margin:16px auto"></div>'; }
          setTimeout(function() { if (r) r.innerHTML = '<div style="color:var(--vert);font-size:0.82rem;margin-top:12px">✓ Email envoyé à 3 destinataires</div>'; }, 1500);
        };
      } else if (idx === 3) {
        // Promos produits
        mktContent.innerHTML = '<h3 style="font-size:0.9rem;margin-bottom:16px">Promotions produits</h3><p style="font-size:0.82rem;color:var(--gris3);margin-bottom:16px">Sélectionnez des produits et appliquez une remise. Les prix barrés s\'affichent sur le front.</p><div style="display:grid;grid-template-columns:1fr 200px;gap:16px;margin-bottom:16px">' +
          '<div style="border:2px solid var(--gris2);max-height:240px;overflow-y:auto">' +
          productsData.slice(0,8).map(function(p) { return '<label style="display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--gris1);font-size:0.78rem;cursor:pointer"><input type="checkbox" style="accent-color:var(--rouge)"> ' + p.name + ' — ' + p.price + ' €</label>'; }).join('') +
          '</div><div style="border:2px solid var(--gris2);padding:16px"><label class="admin-label">Remise (%)</label><input type="number" class="admin-input" value="15" min="1" max="80"><label class="admin-label" style="margin-top:12px">Début</label><input type="date" class="admin-input"><label class="admin-label" style="margin-top:12px">Fin</label><input type="date" class="admin-input"></div></div>' +
          '<button class="btn btn-encre" onclick="showToast(\'Promotion appliquée (démo)\')">Appliquer la promotion</button>';
      }
    }

    document.querySelectorAll('[data-mkt-tab]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        document.querySelectorAll('[data-mkt-tab]').forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        renderMktTab(parseInt(btn.dataset.mktTab));
      });
    });
    renderMktTab(0);
  }
  document.querySelector('[data-section="marketing"]') && document.querySelector('[data-section="marketing"]').addEventListener('click', initMarketing);
})();

// ===== SEO =====
(function() {
  var PAGES = ['Accueil (/)','Catalogue (/catalogue)','Atelier (/atelier)','Blog (/blog)','Contact (/contact)'];
  var seoData = {};
  PAGES.forEach(function(p) { seoData[p] = { title: 'Boutique Salicorne — ' + p.split(' ')[0], desc: 'Créations artisanales faites main à Rochefort, Charente-Maritime.', noindex: false, canonical: '', score: Math.floor(60 + Math.random()*35) }; });

  function initSEO() {
    var content = document.getElementById('seo-content');
    if (!content || content.dataset.init) return;
    content.dataset.init = '1';
    var selectedPage = PAGES[0];
    var d = seoData[selectedPage];
    content.innerHTML = '<div style="display:grid;grid-template-columns:240px 1fr;gap:24px;align-items:start">' +
      '<div><label class="admin-label">Page</label><select class="admin-select" id="seo-page-select" style="width:100%">' + PAGES.map(function(p) { return '<option>' + p + '</option>'; }).join('') + '</select></div>' +
      '<div id="seo-fields"></div></div>' +
      '<div id="seo-preview" style="margin-top:24px"></div>';

    function renderSEOFields(page) {
      var d = seoData[page];
      var fields = document.getElementById('seo-fields');
      var preview = document.getElementById('seo-preview');
      if (!fields) return;
      fields.innerHTML = '<div class="form-group"><label class="admin-label">Meta title <span id="title-count" style="font-weight:400;color:var(--gris3)">' + d.title.length + '/60</span></label><input type="text" class="admin-input" id="seo-title" value="' + d.title + '" maxlength="70"></div>' +
        '<div class="form-group"><label class="admin-label">Meta description <span id="desc-count" style="font-weight:400;color:var(--gris3)">' + d.desc.length + '/160</span></label><textarea class="admin-input" id="seo-desc" rows="3" maxlength="200">' + d.desc + '</textarea></div>' +
        '<div class="form-group"><label class="toggle-wrap"><input type="checkbox" class="toggle" id="seo-noindex"' + (d.noindex?' checked':'') + '><span>Exclure du référencement (noindex)</span></label></div>' +
        '<div style="padding:16px;background:var(--gris1);border:2px solid var(--gris2);margin-top:16px"><div style="display:flex;align-items:center;gap:16px"><div style="position:relative;width:70px;height:70px"><svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="15.9" stroke="var(--gris2)" stroke-width="3.8"/><circle cx="18" cy="18" r="15.9" stroke="var(--rouge)" stroke-width="3.8" stroke-dasharray="' + d.score + ' 100" stroke-linecap="round" transform="rotate(-90 18 18)"/></svg><div class="seo-gauge-num" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-weight:800;font-size:1.1rem">' + d.score + '</div></div>' +
        '<div style="flex:1"><div style="font-family:var(--font-display);font-weight:700;font-size:0.82rem;margin-bottom:6px">Score SEO</div>' +
        ['Meta title renseigné','Structure H1 présente','Images avec alt'].map(function(item) { return '<div style="font-size:0.72rem;color:var(--vert)">✓ ' + item + '</div>'; }).join('') +
        ['Meta description trop courte','Pas de données structurées'].map(function(item) { return '<div style="font-size:0.72rem;color:var(--rouge)">✗ ' + item + '</div>'; }).join('') +
        '</div></div></div>';

      // SERP preview
      var titleEl = document.getElementById('seo-title');
      var descEl = document.getElementById('seo-desc');
      var titleCount = document.getElementById('title-count');
      var descCount = document.getElementById('desc-count');
      function updatePreview() {
        var t = titleEl ? titleEl.value : d.title;
        var de = descEl ? descEl.value : d.desc;
        if (titleCount) { titleCount.textContent = t.length + '/60'; titleCount.style.color = t.length > 60 ? 'var(--rouge)' : 'var(--gris3)'; }
        if (descCount) { descCount.textContent = de.length + '/160'; descCount.style.color = de.length > 160 ? 'var(--rouge)' : 'var(--gris3)'; }
        if (preview) {
          preview.innerHTML = '<h4 style="font-size:0.78rem;text-transform:uppercase;margin-bottom:12px;font-family:var(--font-display)">Prévisualisation SERP</h4><div style="border:2px solid var(--gris2);padding:16px;background:white;max-width:600px"><div style="font-size:0.75rem;color:var(--gris3)">boutique-salicorne.netlify.app</div><div style="font-size:1.1rem;color:#1a0dab;font-weight:400;margin:4px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + t + '</div><div style="font-size:0.82rem;color:var(--encre2);line-height:1.5">' + de + '</div></div>';
        }
      }
      if (titleEl) titleEl.addEventListener('input', updatePreview);
      if (descEl) descEl.addEventListener('input', updatePreview);
      updatePreview();
    }

    renderSEOFields(selectedPage);
    var pageSelect = document.getElementById('seo-page-select');
    if (pageSelect) pageSelect.addEventListener('change', function() { renderSEOFields(pageSelect.value); });
  }
  document.querySelector('[data-section="seo"]') && document.querySelector('[data-section="seo"]').addEventListener('click', initSEO);
})();
```

- [ ] **Step 2 : Ajouter JS section Paramètres (7 onglets) dans admin.astro**

Dans le `<script is:inline>`, après le code SEO, ajouter :

```javascript
// ===== PARAMÈTRES =====
(function() {
  var PARAM_TABS = ['Général','Catalogue','Paiement','Livraison','Emails','Notifications','Intégrations'];

  function initParametres() {
    var content = document.getElementById('parametres-content');
    if (!content || content.dataset.init) return;
    content.dataset.init = '1';
    var html = '<div class="admin-tabs" id="param-tabs">';
    PARAM_TABS.forEach(function(t,i) {
      html += '<button class="admin-tab' + (i===0?' active':'') + '" data-param-tab="' + i + '">' + t + '</button>';
    });
    html += '</div><div id="param-tab-content"></div>';
    content.innerHTML = html;

    function renderParamTab(idx) {
      var container = document.getElementById('param-tab-content');
      if (!container) return;
      var s = settingsData;
      if (idx === 0) {
        container.innerHTML = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:700px">' +
          ['name:Nom de la boutique:' + s.name, 'tagline:Slogan:' + s.tagline, 'email:Email de contact:' + s.email, 'phone:Téléphone:' + s.phone, 'address:Adresse:' + s.address, 'city:Ville:' + s.city + '|zip:Code postal:' + s.zip].map(function(f) {
            if (f.includes('|')) return f.split('|').map(function(ff) { var p = ff.split(':'); return '<div class="form-group"><label class="admin-label">' + p[1] + '</label><input type="text" class="admin-input" value="' + (p[2]||'') + '"></div>'; }).join('');
            var p = f.split(':'); return '<div class="form-group"><label class="admin-label">' + p[1] + '</label><input type="text" class="admin-input" value="' + (p.slice(2).join(':')) + '"></div>';
          }).join('') +
          '</div>' +
          '<h3 style="font-size:0.85rem;text-transform:uppercase;letter-spacing:0.08em;margin:24px 0 12px;font-family:var(--font-display)">Réseaux sociaux</h3>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:700px">' +
          ['instagram:Instagram', 'facebook:Facebook', 'pinterest:Pinterest', 'tiktok:TikTok'].map(function(f) {
            var p = f.split(':'); return '<div class="form-group"><label class="admin-label">' + p[1] + '</label><input type="url" class="admin-input" value="' + (s.social[p[0]]||'') + '" placeholder="https://..."></div>';
          }).join('') + '</div>' +
          '<button class="btn btn-encre" style="margin-top:16px" onclick="showToast(\'Paramètres généraux sauvegardés (démo)\')">Enregistrer</button>';
      } else if (idx === 1) {
        container.innerHTML = '<div style="max-width:600px">' +
          '<div class="form-group"><label class="admin-label">Produits par page</label><select class="admin-select"><option>12</option><option selected>24</option><option>48</option></select></div>' +
          '<div class="form-group"><label class="admin-label">Tri par défaut</label><select class="admin-select"><option>Nouveautés</option><option>Prix croissant</option><option>Prix décroissant</option><option>Mieux notés</option></select></div>' +
          '<div class="form-group"><label class="admin-label">Seuil d\'alerte stock ("Plus que X en stock")</label><input type="number" class="admin-input" value="3" style="max-width:120px"></div>' +
          '<div class="form-group"><label class="toggle-wrap"><input type="checkbox" class="toggle"><span>Autoriser les commandes sur stock négatif</span></label></div>' +
          '<div class="form-group"><label class="admin-label">TVA par défaut (%)</label><input type="number" class="admin-input" value="20" style="max-width:120px"></div>' +
          '<button class="btn btn-encre" style="margin-top:16px" onclick="showToast(\'Paramètres catalogue sauvegardés (démo)\')">Enregistrer</button></div>';
      } else if (idx === 2) {
        var providers = [
          { name:'Stripe', fields:['Clé publique (pk_test_...)','Clé secrète (sk_test_...)'], connected:true },
          { name:'PayPal', fields:['Client ID'], connected:false },
          { name:'Virement bancaire', fields:['IBAN','BIC','Titulaire'], connected:true },
          { name:'Alma (3×)', fields:['Clé API','Montant min (€)','Montant max (€)'], connected:false },
        ];
        var html = '<h3 style="font-size:0.85rem;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:16px;font-family:var(--font-display)">Prestataires de paiement</h3>';
        providers.forEach(function(p) {
          html += '<div style="border:2px solid var(--gris2);padding:16px;margin-bottom:12px;background:var(--blanc)">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">' +
            '<strong style="font-size:0.9rem">' + p.name + '</strong>' +
            '<div style="display:flex;align-items:center;gap:12px">' +
            '<span style="font-size:0.72rem;color:' + (p.connected?'var(--vert)':'var(--gris3)') + ';font-weight:700">' + (p.connected?'● Connecté':'○ Non connecté') + '</span>' +
            '<label class="toggle-wrap"><input type="checkbox" class="toggle"' + (p.connected?' checked':'') + '></label></div></div>' +
            p.fields.map(function(f) { return '<div class="form-group"><label class="admin-label">' + f + '</label><input type="text" class="admin-input" value="' + (f.includes('clé')||f.includes('Clé') ? '••••••••••••••••' : '') + '" placeholder="' + f + '"></div>'; }).join('') +
            '</div>';
        });
        container.innerHTML = html;
      } else if (idx === 3) {
        var carriers = [
          { name:'Colissimo', logo:'📦', base: s.shipping.colissimo, delay:'3-5j', active:true },
          { name:'Mondial Relay', logo:'📫', base: s.shipping.mondialRelay, delay:'5-7j', active:true },
          { name:'Chronopost', logo:'⚡', base: s.shipping.chronopost, delay:'24-48h', active:true },
          { name:'Retrait atelier', logo:'🏪', base:0, delay:'J+1', active:true },
        ];
        var html = '<h3 style="font-size:0.85rem;font-family:var(--font-display);text-transform:uppercase;margin-bottom:16px">Transporteurs</h3>';
        carriers.forEach(function(c) {
          html += '<div style="border:2px solid var(--gris2);padding:16px;margin-bottom:8px;background:var(--blanc);display:grid;grid-template-columns:1fr 100px 100px auto;gap:12px;align-items:center">' +
            '<strong style="font-size:0.85rem">' + c.name + '</strong>' +
            '<input type="number" class="admin-input" value="' + c.base + '" placeholder="€" step="0.5">' +
            '<span style="font-size:0.78rem;color:var(--gris3)">' + c.delay + '</span>' +
            '<label class="toggle-wrap"><input type="checkbox" class="toggle"' + (c.active?' checked':'') + '></label>' +
            '</div>';
        });
        html += '<div style="border:2px solid var(--gris2);padding:16px;margin-top:16px;background:var(--blanc)">' +
          '<h4 style="font-size:0.82rem;font-family:var(--font-display);margin-bottom:12px">Points relais</h4>' +
          '<div class="form-group"><label class="toggle-wrap"><input type="checkbox" class="toggle" checked><span>Activer les points relais au checkout</span></label></div>' +
          '<div style="font-size:0.82rem;color:var(--gris3);margin-top:8px">' + relayData.length + ' points configurés (Rochefort / La Rochelle)</div></div>' +
          '<div style="border:2px solid var(--gris2);padding:16px;margin-top:12px"><h4 style="font-size:0.82rem;font-family:var(--font-display);margin-bottom:12px">Règles</h4>' +
          '<div class="form-group"><label class="admin-label">Seuil livraison offerte (€)</label><input type="number" class="admin-input" value="' + s.shipping.freeThreshold + '" style="max-width:120px"></div>' +
          '<button class="btn btn-encre" onclick="showToast(\'Livraison sauvegardée (démo)\')">Enregistrer</button></div>';
        container.innerHTML = html;
      } else if (idx === 4) {
        var templates = ['Confirmation commande','Expédition','Livraison','Relance panier abandonné','Inscription','Réinitialisation mot de passe'];
        var html = '<h3 style="font-size:0.85rem;font-family:var(--font-display);text-transform:uppercase;margin-bottom:16px">Templates email</h3><div style="display:grid;grid-template-columns:240px 1fr;gap:16px"><div style="border:2px solid var(--gris2)">';
        templates.forEach(function(t,i) {
          html += '<div style="padding:10px 14px;border-bottom:1px solid var(--gris1);font-size:0.82rem;cursor:pointer;transition:background 0.12s" onmouseover="this.style.background=\'var(--gris1)\'" onmouseout="this.style.background=\'\'" onclick="showEmailTemplate(\'' + t + '\')">' + t + '</div>';
        });
        html += '</div><div id="email-template-editor"><p style="color:var(--gris3);font-size:0.82rem">Sélectionnez un template</p></div></div>';
        container.innerHTML = html;
        window.showEmailTemplate = function(name) {
          var editor = document.getElementById('email-template-editor');
          if (!editor) return;
          editor.innerHTML = '<label class="admin-label">Objet</label><input type="text" class="admin-input" value="[Salicorne] ' + name + '" style="margin-bottom:12px"><label class="admin-label">Variables disponibles : <code>{{prenom}}</code> <code>{{numero_commande}}</code> <code>{{total}}</code></label>' +
            '<div contenteditable="true" style="min-height:200px;border:2px solid var(--gris2);padding:12px;font-size:0.82rem;margin-top:8px;background:white">Bonjour {{prenom}},<br><br>Merci pour votre commande {{numero_commande}}.<br><br>L\'équipe Salicorne</div>' +
            '<div style="margin-top:12px;border:2px solid var(--gris2);padding:16px;background:white;font-size:0.82rem"><strong>Aperçu :</strong><hr style="margin:8px 0;border-color:var(--gris2)"><div style="padding:12px;background:var(--encre);color:white;font-family:sans-serif;text-align:center;margin-bottom:12px">SALICORNE</div>Bonjour Sophie,<br><br>Merci pour votre commande SAL-001234.<br><br>L\'équipe Salicorne</div>' +
            '<button class="btn btn-encre" style="margin-top:12px" onclick="showToast(\'Template sauvegardé (démo)\')">Enregistrer</button>';
        };
      } else if (idx === 5) {
        var events = ['Nouvelle commande','Stock critique','Nouvel avis client','Nouveau client','Panier abandonné (>24h)'];
        var html = '<h3 style="font-size:0.85rem;font-family:var(--font-display);text-transform:uppercase;margin-bottom:16px">Notifications admin</h3>' +
          '<div style="border:2px solid var(--gris2);background:var(--blanc);margin-bottom:16px">' +
          events.map(function(ev,i) { return '<div style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:' + (i<events.length-1?'1px solid var(--gris1)':'none') + '"><span style="font-size:0.82rem">' + ev + '</span><label class="toggle-wrap"><input type="checkbox" class="toggle" checked></label></div>'; }).join('') +
          '</div>' +
          '<div class="form-group"><label class="admin-label">Email de notification admin</label><input type="email" class="admin-input" value="' + s.email + '" style="max-width:320px"></div>' +
          '<div class="form-group"><label class="toggle-wrap"><input type="checkbox" class="toggle"><span>SMS (désactivé)</span></label><span class="status status-draft" style="margin-left:8px">Fonctionnalité Pro</span></div>' +
          '<button class="btn btn-encre" onclick="showToast(\'Notifications sauvegardées (démo)\')">Enregistrer</button>';
        container.innerHTML = html;
      } else if (idx === 6) {
        var integrations = [
          { name:'Google Analytics 4', field:'ID de mesure (G-XXXXXXXXXX)', connected:false },
          { name:'Meta Pixel', field:'Pixel ID', connected:false },
          { name:'Mailchimp', field:'Clé API', connected:true },
          { name:'Google Shopping', field:'Feed URL', connected:false },
          { name:'Klaviyo', field:'Clé API publique', connected:false },
          { name:'Trustpilot', field:'Business Unit ID', connected:false },
        ];
        var html = '<h3 style="font-size:0.85rem;font-family:var(--font-display);text-transform:uppercase;margin-bottom:16px">Intégrations</h3>';
        integrations.forEach(function(intg) {
          html += '<div style="border:2px solid var(--gris2);padding:16px;margin-bottom:8px;background:var(--blanc);display:grid;grid-template-columns:1fr auto;gap:12px;align-items:start">' +
            '<div><strong style="font-size:0.85rem">' + intg.name + '</strong><div class="form-group" style="margin-top:8px;margin-bottom:0"><label class="admin-label">' + intg.field + '</label><input type="text" class="admin-input" value="' + (intg.connected ? '••••••••••••' : '') + '" placeholder="' + intg.field + '"></div></div>' +
            '<div style="text-align:right"><span style="font-size:0.72rem;font-weight:700;color:' + (intg.connected?'var(--vert)':'var(--gris3)') + '">' + (intg.connected?'Connecté':'Non configuré') + '</span><br><label class="toggle-wrap" style="margin-top:8px;justify-content:flex-end"><input type="checkbox" class="toggle"' + (intg.connected?' checked':'') + '></label></div></div>';
        });
        html += '<button class="btn btn-encre" style="margin-top:8px" onclick="showToast(\'Intégrations sauvegardées (démo)\')">Enregistrer tout</button>';
        container.innerHTML = html;
      }
    }

    document.querySelectorAll('[data-param-tab]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        document.querySelectorAll('[data-param-tab]').forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        renderParamTab(parseInt(btn.dataset.paramTab));
      });
    });
    renderParamTab(0);
  }
  document.querySelector('[data-section="parametres"]') && document.querySelector('[data-section="parametres"]').addEventListener('click', initParametres);
})();
```

- [ ] **Step 2 : Vérifier le build**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0, toutes les pages générées

- [ ] **Step 3 : Tester l'admin en local**

Run: `npm run dev`
Expected:
- `http://localhost:4321/admin-login` → page de login
- Login → redirect `/admin` → Dashboard avec KPIs et graphique
- Navigation sidebar → chaque section s'affiche
- Paramètres → 7 onglets fonctionnels
- Marketing → topbar configurable, codes promo affichés

- [ ] **Step 4 : Commit**

```bash
git add src/pages/admin.astro
git commit -m "feat: ajouter sections Blog, Marketing, SEO, Paramètres (7 onglets) admin"
```

---

### Task 18 : Déploiement Netlify + mise à jour portfolio Velliane

**Files:**
- No new files in boutique-salicorne
- Modify: `/var/www/velliane/src/data/portfolio.json`

- [ ] **Step 1 : Vérifier le build final**

Run: `cd /var/www/boutique-salicorne && npm run build`
Expected: exit 0, toutes les pages générées sans warnings

- [ ] **Step 2 : Créer le repository GitHub et pousser**

```bash
cd /var/www/boutique-salicorne
git remote add origin https://github.com/benjamin-manguet/boutique-salicorne.git
git push -u origin main
```

Note : créer le repo sur GitHub au préalable (public ou privé).

- [ ] **Step 3 : Déployer sur Netlify**

Option A — CLI Netlify :
```bash
npx netlify deploy --prod --dir=dist --site=boutique-salicorne
```

Option B — Interface Netlify :
1. Aller sur app.netlify.com → "Add new site" → "Import from Git"
2. Choisir le repo `boutique-salicorne`
3. Build command: `npm run build`, Publish directory: `dist`
4. Variables d'environnement : `NODE_VERSION = 22`
5. Cliquer "Deploy site"

Expected URL : `https://boutique-salicorne.netlify.app`

- [ ] **Step 4 : Prendre une screenshot du site déployé**

```bash
# Capturer la homepage déployée
chromium --headless --screenshot=/home/benjamin/screenshots/boutique-salicorne.png \
  --window-size=1280,800 https://boutique-salicorne.netlify.app
# Si chromium pas disponible, utiliser puppeteer ou screenshot manuelle
```

Copier dans le repo Velliane :
```bash
cp /home/benjamin/screenshots/boutique-salicorne.png /var/www/velliane/public/images/portfolio/boutique-salicorne.png
```

- [ ] **Step 5 : Mettre à jour portfolio.json dans Velliane**

Dans `/var/www/velliane/src/data/portfolio.json`, ajouter une nouvelle entrée :

```json
{
  "id": "boutique-salicorne",
  "nom": "Boutique Salicorne",
  "description": "E-commerce artisanal sur mesure avec catalogue complet, checkout, chatbot et admin avancé. Démontre la capacité à livrer une boutique Symfony/React à grande configuration.",
  "image": "/images/portfolio/boutique-salicorne.png",
  "lien": "https://boutique-salicorne.netlify.app",
  "type_lien": "demo",
  "tags": ["E-commerce", "Symfony", "React", "Artisanat", "Sur mesure"],
  "categorie": "ecommerce"
}
```

- [ ] **Step 6 : Commiter dans Velliane**

```bash
cd /var/www/velliane
git add public/images/portfolio/boutique-salicorne.png src/data/portfolio.json
git commit -m "feat: ajouter Boutique Salicorne dans le portfolio"
```

- [ ] **Step 7 : Vérifier le build Velliane**

Run: `npm run build`
Expected: exit 0

---

## Récapitulatif

| Task | Contenu | Commit message |
|------|---------|----------------|
| 1 | Init Astro 5 | feat: initialiser projet Astro 5 |
| 2 | CSS tokens + global | feat: ajouter design tokens |
| 3 | Données produits + catégories | feat: ajouter données produits (24 produits) |
| 4 | Données blog + commandes + paramètres | feat: ajouter données blog/commandes/settings |
| 5 | SaliStore + utils | feat: ajouter SaliStore et utilitaires |
| 6 | Layout shell (Nav, Footer, etc.) | feat: ajouter layout shell |
| 7 | Chatbot widget | feat: ajouter chatbot avec arbre conversation |
| 8 | Homepage (Bento, Marquee, Featured) | feat: ajouter page d'accueil |
| 9 | Page catalogue avec filtres | feat: ajouter catalogue avec filtres |
| 10 | Fiche produit | feat: ajouter fiche produit |
| 11 | Panier + Checkout + Confirmation | feat: ajouter panier et checkout |
| 12 | Atelier + Blog + Contact | feat: ajouter atelier, blog, contact |
| 13 | Pages légales | feat: ajouter pages légales |
| 14 | Admin login + shell + Dashboard | feat: ajouter admin login et dashboard |
| 15 | Admin Catalogue (7 sous-onglets) | feat: ajouter section catalogue admin |
| 16 | Admin Commandes + Clients | feat: ajouter commandes et clients admin |
| 17 | Admin Blog/Marketing/SEO/Paramètres | feat: ajouter blog/marketing/SEO/paramètres admin |
| 18 | Deploy + Portfolio Velliane | feat: déployer et mettre à jour portfolio |

**Total : 18 tâches, ~18 commits, 1 démo e-commerce artisanal complète.**

