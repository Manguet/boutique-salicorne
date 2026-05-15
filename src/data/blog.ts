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
