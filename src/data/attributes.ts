export interface AttributeValue {
  id: string;
  label: string;
  hex?: string;
}

export interface Attribute {
  id: string;
  name: string;
  type: 'text-button' | 'swatch' | 'select';
  values: AttributeValue[];
}

export const attributes: Attribute[] = [
  {
    id: 'taille',
    name: 'Taille',
    type: 'text-button',
    values: [
      { id: 'xs', label: 'XS' },
      { id: 's', label: 'S' },
      { id: 'm', label: 'M' },
      { id: 'l', label: 'L' },
      { id: 'xl', label: 'XL' },
      { id: 'xxl', label: 'XXL' },
    ],
  },
  {
    id: 'couleur',
    name: 'Couleur',
    type: 'swatch',
    values: [
      { id: 'naturel', label: 'Naturel', hex: '#D4C5A9' },
      { id: 'encre', label: 'Encre', hex: '#1A1A1A' },
      { id: 'rouge', label: 'Vermillon', hex: '#E63B1E' },
      { id: 'vert', label: 'Forêt', hex: '#1E4A32' },
      { id: 'ecru', label: 'Écru', hex: '#F5F0E8' },
      { id: 'terracotta', label: 'Terracotta', hex: '#C4622D' },
      { id: 'ardoise', label: 'Ardoise', hex: '#5A6475' },
      { id: 'ambre', label: 'Ambre', hex: '#D4860B' },
    ],
  },
  {
    id: 'matiere',
    name: 'Matière',
    type: 'select',
    values: [
      { id: 'lin', label: 'Lin' },
      { id: 'coton', label: 'Coton bio' },
      { id: 'laine', label: 'Laine' },
      { id: 'chanvre', label: 'Chanvre' },
      { id: 'cuir', label: 'Cuir naturel' },
      { id: 'resine', label: 'Résine' },
      { id: 'gres', label: 'Grès' },
      { id: 'faience', label: 'Faïence' },
      { id: 'paille', label: 'Paille tressée' },
    ],
  },
  {
    id: 'finition',
    name: 'Finition',
    type: 'text-button',
    values: [
      { id: 'mat', label: 'Mat' },
      { id: 'brille', label: 'Brillant' },
      { id: 'satiné', label: 'Satiné' },
      { id: 'brut', label: 'Brut' },
    ],
  },
];
