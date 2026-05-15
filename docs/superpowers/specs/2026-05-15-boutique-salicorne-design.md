# Boutique Salicorne — Design Spec

**Goal:** Créer une démo e-commerce artisanal complète et convaincante pour le portfolio Velliane, montrant la capacité à livrer une boutique en ligne sur mesure à grande capacité de configuration.

**Architecture:** Astro 5 statique + CSS vanilla + JS vanilla. Toutes les données hardcodées dans `src/data/`. Toute la simulation dynamique (panier, commandes, admin) passe par `localStorage` via un store centralisé `SaliStore`. Zéro framework front, zéro backend.

**Stack réel référencé (positioning Velliane):** Symfony + React — la démo illustre ce que ce stack produirait en production.

**Design system:** Syne 800 (display) + Plus Jakarta Sans (body) — fond blanc pur, accent rouge vermillon `#E63B1E`, encre `#0A0A0A`. Aucun emoji dans l'UI, SVG icons partout. Pas de curseur personnalisé.

---

## Structure des fichiers

```
src/
  data/
    products.ts       — 24 produits avec variantes
    categories.ts     — 7 catégories avec sous-catégories
    blog.ts           — 5 articles
    orders.ts         — 8 commandes fake pour l'admin
    customers.ts      — 12 clients fake pour l'admin
    attributes.ts     — attributs & valeurs (matière, taille, couleur)
    relayPoints.ts    — 8 points relais Rochefort/La Rochelle
    settings.ts       — paramètres par défaut (nom boutique, etc.)
  components/
    layout/
      Layout.astro        — head, topbar, nav, chatbot, footer
      Topbar.astro        — bannière promo configurable
      Nav.astro           — navigation + mini-cart dropdown
      Footer.astro
      DemoBanner.astro    — bandeau "Site de démonstration · Créé par Velliane"
    home/
      BentoHero.astro
      FeaturedProducts.astro
      Marquee.astro
      BlogPreview.astro
    catalogue/
      ProductGrid.astro
      ProductCard.astro
      FilterSidebar.astro
      SortBar.astro
    product/
      ProductGallery.astro
      ProductInfo.astro
      VariantSelector.astro
      ReviewsSection.astro
    checkout/
      CartSummary.astro
      CheckoutForm.astro
    blog/
      ArticleCard.astro
      ArticleBody.astro
    ui/
      Chatbot.astro
      Badge.astro
      Button.astro
  pages/
    index.astro
    catalogue.astro
    produits/[slug].astro
    panier.astro
    commande.astro
    commande/confirmation.astro
    atelier.astro
    blog/index.astro
    blog/[slug].astro
    contact.astro
    mentions-legales.astro
    cgv.astro
    cgu.astro
    admin-login.astro
    admin.astro
  styles/
    global.css          — variables CSS, reset, typographie
    tokens.css          — design tokens (couleurs, spacing, radii)
  lib/
    store.ts            — SaliStore (localStorage wrapper)
    utils.ts            — formatPrice, generateOrderId, slugify
```

---

## Section 1 — Pages publiques

### Homepage `/`

**Bento hero** (grille 3 colonnes × 2 lignes, bordures `2px solid var(--encre)`) :
- Cellule texte (col 1, 2 lignes) : eyebrow "Créations artisanales · Rochefort", headline `FAIT / À LA / MAIN.` en Syne 800, sous-titre, CTA "Explorer →" + lien "Notre atelier ↗", stats (240+ pièces / 100% fait France / 4.9★)
- Cellule bijou (col 2, ligne 1) : CSS art bague + label nom/prix
- Cellule stats rouge (col 3, ligne 1) : 3 métriques sur fond `--rouge`
- Cellule robe (col 2, ligne 2) : CSS art vêtement + label
- Cellule vase (col 3, ligne 2) : CSS art céramique + label

**Marquee** : bandeau encre avec texte défilant (livraison offerte / pièces uniques / retours 30j / atelier Rochefort)

**Catalogue partiel** : 6 produits mis en avant (grid 3 col), bouton "Voir tout le catalogue"

**Section atelier** : texte court + CTA "Découvrir l'atelier", visuel CSS art

**Aperçu blog** : 3 derniers articles en cards horizontales

**Chatbot** : présent sur toutes les pages via Layout.astro

---

### Catalogue `/catalogue`

Layout deux colonnes : sidebar filtres (200px) + grille produits.

**Sidebar filtres :**
- Catégories (arbre avec sous-catégories, checkboxes)
- Prix (range slider min/max)
- Matière (checkboxes depuis `attributes.ts`)
- Disponibilité (En stock / Sur commande)
- Bouton "Réinitialiser les filtres"

**Toolbar :** count résultats + tri (Nouveautés / Prix ↑ / Prix ↓ / Mieux notés)

**Grille produits :** 3 colonnes, séparateurs `1px var(--gris2)`, hover révèle bouton "Ajouter au panier" + icône favori. Badge Nouveau / Exclusif / Rupture de stock.

**Filtrage :** 100% client-side JS, pas de rechargement. URL params mis à jour pour partage.

---

### Fiche produit `/produits/[slug]`

**Galerie :** colonne gauche — vignettes verticales + grande image principale (CSS art par catégorie). Pas de vraies photos, CSS art cohérent avec le catalogue.

**Infos :** colonne droite
- Fil d'Ariane, catégorie, nom (Syne 700), note étoiles + nb avis
- Prix (rouge, Syne 800) + prix barré si promo
- Sélecteur variantes : taille (S/M/L/XL en boutons), couleur (swatches), matière
- Stock : "Plus que X en stock" si < seuil configuré
- Bouton "Ajouter au panier" (plein largeur, --encre hover --rouge) + icône favori
- Accordéons : Description / Matières & entretien / Livraison & retours

**Produits similaires :** 4 cards en bas de page (même catégorie)

**Avis :** liste des avis hardcodés + formulaire "Laisser un avis" (nom, note étoiles cliquables, texte) → stocké localStorage, affiché immédiatement

---

### Panier `/panier`

Deux colonnes : liste articles (gauche) + récapitulatif (droite).

**Liste articles :** image, nom, variante choisie, quantité (+/−/supprimer), prix ligne. Mise à jour en temps réel.

**Récapitulatif :**
- Sous-total, livraison (calculée selon seuil), total TTC
- Champ code promo → validation fake (SALI10 = −10%, SALI15 = −15%, VELLFREE = livraison offerte)
- Sélection mode livraison (Colissimo / Mondial Relay / Chronopost / Atelier)
- Si Mondial Relay → mini-carte avec 6 points relais cliquables (adresse, horaires, distance)
- CTA "Passer la commande"

---

### Checkout `/commande`

Formulaire en 3 étapes visuelles (barre de progression) :

1. **Coordonnées** — prénom, nom, email, téléphone
2. **Livraison** — adresse, CP, ville, pays (France par défaut), récap du mode choisi dans le panier
3. **Paiement** — choix Carte / PayPal / Virement. Si Carte : champs numéro (fake, formaté 4×4), expiration, CVV. Bouton "Confirmer la commande"

Validation simulée : 1.5s de loader puis redirect `/commande/confirmation`.

---

### Confirmation `/commande/confirmation`

Icône check SVG (cercle rouge). N° de commande généré `SAL-XXXXXX`. Récap produits commandés. Message "Vous recevrez une confirmation par email sous 24h." CTA "Continuer mes achats".

La commande est enregistrée dans `SaliStore.orders` → visible dans l'admin.

---

### Atelier `/atelier`

- Hero : grande headline "Notre atelier.", sous-titre, adresse Rochefort
- Section histoire : 2 colonnes texte + CSS art "fenêtre d'atelier"
- Valeurs : 3 piliers (Fait main / Local / Durable) avec icônes SVG
- Galerie CSS art : 4 vignettes simulant des photos d'atelier
- CTA contact

---

### Blog `/blog` et `/blog/[slug]`

**Liste :** grid 3 colonnes, cards avec image CSS art par article, catégorie tag, titre (Syne), extrait, date, temps de lecture estimé.

**Article :** hero full-width avec titre, meta (date, auteur, catégorie, temps lecture), corps structuré (h2/h3, paragraphes, citation blockquote, liste). 5 articles hardcodés sur les thèmes : artisanat local / bijoux résine / mode éco-responsable / céramique / soins atelier.

Sidebar : articles récents + tags.

---

### Contact `/contact`

**Sélecteur de type de demande** (4 boutons radio visuels avec icône SVG) :
- Question générale
- Commande personnalisée / Devis
- Partenariat & presse
- Service après-vente (SAV)

Chaque type révèle un formulaire adapté :
- **Question générale** : nom, email, sujet, message
- **Devis** : nom, email, type de produit souhaité, matière, dimensions approximatives, budget, deadline, message
- **Partenariat** : nom, organisation, email, site web, type partenariat (revendeur / presse / influenceur / autre), message
- **SAV** : nom, email, n° commande, type problème (retard / produit endommagé / taille incorrecte / autre), description, checkbox "j'autorise le retour"

Soumission simulée : spinner 1.5s + message de confirmation type-spécifique.

---

### Pages légales

`/mentions-legales`, `/cgv`, `/cgu` — textes complets générés, mise en page sobre avec sommaire ancré latéral.

---

## Section 2 — Chatbot

Widget flottant bas-droite. Bouton SVG bulle + pastille verte "En ligne". Message d'accueil auto après 3s (première visite uniquement — flag localStorage).

**Interface :** popup 320×480px, header "Salicorne — Atelier" + statut, fil de messages, zone boutons de choix (pas de saisie libre sauf cas précis).

**Simulation frappe :** indicateur "..." 800ms–1500ms avant chaque réponse bot.

**Arbre complet :**
```
Bonjour, je suis l'assistante de l'atelier Salicorne.
Comment puis-je vous aider ?
├── Suivre ma commande
│   └── Saisie n° commande (input libre)
│       ├── Format SAL-XXXXXX → statut fake selon parité du n°
│       └── Format invalide → "Ce numéro ne correspond à aucune commande"
├── Conseil produit
│   ├── Bijoux → description résine/ambre + lien catalogue
│   ├── Vêtements → tailles dispo + lien catalogue
│   ├── Céramiques → info cuisson four + lien catalogue
│   └── Accessoires → matières disponibles + lien catalogue
├── Livraison & retours
│   ├── Délais → Colissimo 3-5j / MR 5-7j / Chrono 24-48h
│   ├── Tarifs → selon zone + seuil offert
│   └── Retours → 30 jours, frais retour offerts
├── Visiter l'atelier
│   └── Adresse + horaires + lien Google Maps fake
└── Parler à quelqu'un
    └── Saisie email (input libre, validation format)
        └── "Merci, nous vous répondrons sous 24h !"
```

Bouton "Menu principal" toujours visible pour revenir à la racine.

---

## Section 3 — Admin `/admin`

### Login `/admin-login`

Même pattern que Le Gabut : fond encre, carte centrée, n'importe quelles credentials → `sessionStorage.salicorne_admin = '1'` → redirect `/admin`. Indicateur "Site de démonstration · tout identifiant accepté".

### Interface admin

Sidebar fixe 240px (encre) + zone principale. Header : logo, breadcrumb, notifications (cloche avec badge), avatar dropdown (Voir le site / Déconnexion).

#### 1. Dashboard

- **KPIs** (4 cards animées au chargement) : CA du mois (ex: 4 820 €), Commandes (47), Panier moyen (102 €), Visiteurs (1 243)
- **Graphique ventes 30j** : Canvas line chart dessiné en JS vanilla, données fake avec variation réaliste
- **Top 5 produits** : tableau avec miniature CSS art, nom, nb ventes, CA, stock restant
- **Dernières commandes** : 5 lignes avec n°, client, montant, statut coloré, date
- **Alertes** : stock critique (produits sous seuil), nouveaux avis à modérer

#### 2. Catalogue

**Sous-sections via tabs :**

**Produits**
- Liste avec colonnes : image / nom / SKU / catégorie / prix / stock / statut / actions
- Filtres : catégorie, statut, stock critique
- Édition inline : click sur ligne → panneau droit coulissant avec tous les champs
  - Nom, slug (auto-généré), description courte, description longue
  - Prix HT + TVA → prix TTC calculé
  - SKU, code-barres
  - Stock global + stock par variante
  - Poids (g), dimensions (cm)
  - Catégorie + sous-catégorie
  - Tags (chips avec input)
  - Statut (Publié / Brouillon / Épuisé)
  - Images : placeholder "Ajouter une image" (non fonctionnel mais stylisé)
  - Modifications → sauvegarde localStorage → reflétées sur le front

**Catégories**
- Arborescence visuelle (parent > enfant avec indent)
- Ajout catégorie : nom, slug, catégorie parente, visibilité, ordre d'affichage
- Déplacement simulé (glisser-déposer visuel, pas de vraie fonctionnalité DnD)

**Attributs & Variantes**
- Liste des attributs (Taille, Couleur, Matière, Finition…)
- Cliquer un attribut → ses valeurs en chips (S, M, L, XL — Rouge, Vert, Noir…)
- Ajout de valeur avec color picker pour attribut "Couleur"
- Type d'affichage : bouton texte / swatch couleur / liste déroulante

**Filtres catalogue**
- Drag-and-drop simulé de l'ordre des filtres dans la sidebar
- Toggle visible/masqué par attribut
- Type d'affichage : checkbox / range / swatches

**Collections**
- Liste de collections éditoriales avec nom, nb produits, statut actif/inactif
- Éditeur de collection : titre, description, sélection manuelle des produits (checkboxes)

**Stocks**
- Vue tableau : produit / stock global / seuil alerte / statut
- Filtre "Stock critique uniquement"
- Édition rapide du seuil d'alerte
- Bouton "Exporter CSV" (déclenche download d'un CSV fake)

**Avis clients**
- Liste : produit / auteur / note étoiles / extrait / date / statut (En attente / Approuvé / Rejeté)
- Actions : Approuver / Rejeter / Répondre (champ texte, réponse stockée localStorage)

#### 3. Commandes

- Tableau paginé (10 par page, pagination simulée)
- Colonnes : N° commande / Client / Date / Produits (count) / Total / Paiement / Statut / Actions
- Filtres : statut, date de début/fin, montant min/max
- Recherche par n° ou nom client
- **Vue détail commande** (panel droit ou page dédiée) :
  - Timeline : Reçue → En préparation → Expédiée → Livrée (étapes colorées selon statut)
  - Récap produits commandés avec variantes
  - Infos client + adresse livraison
  - Mode paiement, mode livraison, point relais si applicable
  - Code promo appliqué
  - Boutons : "Changer le statut", "Imprimer le bon de livraison" (ouvre un iframe fake), "Rembourser" (modal de confirmation)

#### 4. Clients

- Liste : avatar initiales / nom / email / ville / nb commandes / CA total / date inscription
- Recherche par nom/email
- Filtre par date d'inscription, nb commandes, CA
- **Fiche client** :
  - Infos identité + adresses enregistrées
  - Statistiques (total dépensé, panier moyen, fréquence)
  - Historique des commandes (tableau compact)
  - Note interne (textarea libre, stocké localStorage)

#### 5. Blog

- Liste articles : titre / catégorie / auteur / date / statut / actions
- **Éditeur d'article** :
  - Titre, slug auto-généré
  - Catégorie (dropdown)
  - Image de couverture (placeholder stylisé)
  - Extrait (textarea)
  - Corps : éditeur de texte simple (contenteditable avec toolbar : Gras, Italique, H2, H3, Lien, Citation, Liste)
  - Tags (chips)
  - Statut (Publié / Brouillon / Programmé + date)
  - Prévisualisation : bouton "Voir l'aperçu" → ouvre une modal avec le rendu simulé

#### 6. Marketing

**Codes promo**
- Tableau : code / type (% / fixe / livraison) / valeur / utilisations / date expiration / actif
- Formulaire création : code (ou génération aléatoire), type de remise, valeur, minimum commande, date début/fin, limite d'utilisations, actif

**Bannière topbar**
- Textarea : texte de la bannière
- Color picker : couleur fond
- Toggle actif/inactif
- "Enregistrer" → update immédiat localStorage → visible sur le front

**Emailings simulés**
- Sélection template (Bienvenue / Nouveautés / Promo / Relance panier)
- Liste de destinataires test (3 emails hardcodés avec checkboxes)
- Prévisualisation du template dans iframe
- Bouton "Envoyer le test" → spinner 1.5s → toast "Email envoyé à X destinataires"

**Promotions produits**
- Sélectionner des produits, définir un % de remise, date de début/fin
- Les produits sélectionnés affichent un prix barré + badge "Promo" sur le front (localStorage)

#### 7. SEO

- **Par page** : sélecteur de page (dropdown) → champs Meta title (compteur caractères, barre rouge/vert), Meta description (compteur), URL canonique, noindex toggle
- **Prévisualisation SERP** : rendu Google en temps réel pendant la frappe
- **Score SEO fake** : jauge circulaire animée (ex: 72/100) avec liste de points (verts/rouges) : "Meta title renseigné ✓", "Meta description trop courte ✗", "Images sans alt ✗", etc.
- **Sitemap** : toggle "Inclure dans le sitemap" par page, bouton "Régénérer le sitemap" → toast confirmation
- **Balises Open Graph** : image OG (placeholder), titre OG, description OG

#### 8. Paramètres (7 onglets)

**Général**
- Nom de la boutique, slogan, email de contact, téléphone, adresse atelier
- Fuseau horaire, devise (EUR par défaut), format date
- Réseaux sociaux : Instagram, Facebook, Pinterest, TikTok (champs URL)
- Logo (placeholder upload stylisé), favicon

**Catalogue**
- Affichage stock ("Plus que X en stock" → seuil configurable)
- Autoriser les commandes sur stock négatif (toggle)
- TVA par défaut (%), TVA par catégorie (tableau éditable)
- Format prix (XX,XX € ou XX.XX €)
- Nb produits par page (12 / 24 / 48)
- Tri par défaut du catalogue

**Paiement**
- **Stripe** : toggle actif, mode Test/Production, clé publique (champ masqué), clé secrète (champ masqué), webhook URL (readonly fake), statut connexion (icône vert/rouge)
- **PayPal** : toggle, Client ID fake, statut
- **Virement bancaire** : toggle, IBAN (fake), BIC, nom titulaire, instructions affichées au client
- **Paiement en 3× Alma** : toggle, clé API fake, montant min/max éligible

**Livraison**
- **Transporteurs** : Colissimo / Mondial Relay / Chronopost / Main propre atelier — chacun avec toggle, tarif de base, tarif par kg, délai affiché, logo
- **Zones** : tableau France métro / DOM-TOM / Europe / International avec tarif et délai par zone
- **Règles** : seuil livraison offerte (€), réduction par poids (au-dessus de X kg, remise Y%)
- **Points relais** : carte simulée (HTML/CSS, pas de vraie carte) avec 8 points Rochefort/La Rochelle, adresse, horaires, distance. Toggle "Activer les points relais" au checkout
- **Emballage** : poids fixe carton (g), dimensions, option "Emballage cadeau" (toggle + prix supplémentaire)

**Emails**
- Liste de 6 templates : Confirmation commande / Expédition / Livraison / Relance panier abandonné / Inscription / Réinitialisation mot de passe
- Cliquer un template → éditeur avec :
  - Objet de l'email
  - Corps HTML simplifié (contenteditable avec variables disponibles listées)
  - Aperçu dans iframe (rendu stylisé avec en-tête Salicorne)
  - Variables disponibles : `{{prenom}}`, `{{numero_commande}}`, `{{total}}`, `{{lien_suivi}}`, etc.

**Notifications**
- Tableau d'événements avec toggle email admin : Nouvelle commande / Stock critique / Nouvel avis / Nouveau client / Panier abandonné (>24h)
- Champ "Email de notification admin"
- Toggle SMS (désactivé avec badge "Fonctionnalité Pro")

**Intégrations**
- **Google Analytics 4** : toggle, champ ID de mesure (G-XXXXXXXXXX), statut connexion simulé
- **Meta Pixel** : toggle, champ Pixel ID, statut
- **Mailchimp** : toggle, clé API, liste audience (dropdown), statut + date dernière synchro
- **Google Shopping** : toggle, feed URL (readonly fake), bouton "Forcer la mise à jour"
- **Klaviyo** : toggle, clé API publique, clé API privée, liste
- **Trustpilot** : toggle, Business Unit ID
- Chaque intégration avec badge statut (Connecté / Déconnecté / Non configuré)

---

## Section 4 — SaliStore (localStorage)

```typescript
// src/lib/store.ts
interface SaliStore {
  cart: CartItem[]           // panier courant
  orders: Order[]            // commandes passées
  favorites: string[]        // slugs produits favoris
  reviews: Review[]          // avis laissés
  chatHistory: Message[]     // historique chatbot
  adminOverrides: {          // modifications faites dans l'admin
    products: Partial<Product>[]
    settings: Partial<Settings>
    topbar: { text: string; color: string; active: boolean }
    promoCodes: PromoCode[]
    promoProducts: { slug: string; discount: number }[]
    blogDrafts: Partial<Article>[]
  }
  sessionFlags: {
    chatGreetingSeen: boolean
    lastVisit: string
  }
}
```

Au chargement de chaque page : `SaliStore.init()` lit localStorage, merge avec les données statiques des fichiers `src/data/`, expose `window.SaliStore` pour les scripts Astro `is:inline`.

---

## Section 5 — Design system

**Variables CSS (`tokens.css`) :**
```css
--rouge:  #E63B1E;  --rouge2: #C22D12;
--blanc:  #FFFFFF;  --fond:   #F7F7F5;
--encre:  #0A0A0A;  --encre2: #2A2822;
--gris1:  #F0F0EE;  --gris2:  #DEDEDD;
--gris3:  #9A9A96;  --vert:   #1E4A32;

--font-display: 'Syne', system-ui, sans-serif;
--font-body:    'Plus Jakarta Sans', system-ui, sans-serif;
--ease:         cubic-bezier(0.16, 1, 0.3, 1);

--border: 2px solid var(--encre);
--shadow-brutalist: 4px 4px 0 var(--encre);
--shadow-lg: 8px 8px 0 var(--encre);
```

**Bordures :** style "brutalist soft" — `2px solid var(--encre)` sur les éléments majeurs (cards, modals, boutons, sections). Ombres portées décalées (`4px 4px 0`) sur les éléments interactifs.

**Animations :** `fadeUp` au scroll (Intersection Observer), transitions `0.2s var(--ease)` sur hover, loader spinner SVG pour les soumissions.

**DemoBanner :** bandeau fixe bottom (non sticky) `"Site de démonstration · Boutique Salicorne · Créé par Velliane"` — lien "Créé par Velliane" → velliane.fr.

---

## Section 6 — Déploiement

- `netlify.toml` avec `NODE_VERSION = "22"`, `command = "npm run build"`, `publish = "dist"`
- `.gitignore` incluant `.superpowers/`
- Après déploiement : screenshot + mise à jour `portfolio.json` dans Velliane avec URL et image
