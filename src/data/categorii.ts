// Taxonomia de categorii, în ordinea din meniul original.
export interface Categorie {
  slug: string;
  label: string;
}

export const CATEGORII: Categorie[] = [
  { slug: 'brose', label: 'Broșe' },
  { slug: 'cercei', label: 'Cercei' },
  { slug: 'coliere', label: 'Coliere' },
  { slug: 'brelocuri', label: 'Brelocuri' },
  { slug: 'papusi-personalizate', label: 'Păpuși personalizate' },
  { slug: 'coronite-pentru-usa', label: 'Coronițe pentru ușa' },
  { slug: 'decoratiuni-craciun', label: 'Decorațiuni Crăciun' },
];
