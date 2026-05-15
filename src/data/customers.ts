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
