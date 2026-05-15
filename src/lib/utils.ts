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
