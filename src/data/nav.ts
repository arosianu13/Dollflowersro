// Meniul principal, identic cu site-ul original (ordine și diacritice).
export interface NavItem {
  label: string;
  href: string;
}

export const MENIU: NavItem[] = [
  { label: 'Câte puțin din toate și cum să te înscrii la ateliere', href: '/' },
  { label: 'Broșe', href: '/category/brose/' },
  { label: 'Cercei', href: '/category/cercei/' },
  { label: 'Coliere', href: '/category/coliere/' },
  { label: 'Brelocuri', href: '/category/brelocuri/' },
  { label: 'Păpuși personalizate', href: '/category/papusi-personalizate/' },
  { label: 'Coronițe pentru ușa', href: '/category/coronite-pentru-usa/' },
  { label: 'Decorațiuni Crăciun', href: '/category/decoratiuni-craciun/' },
  { label: 'Înscrieri ateliere', href: '/membership/' },
  { label: 'Ateliere private', href: '/category/ateliere-private/' },
  { label: 'Gift Card', href: '/giftcard/' },
  { label: 'Despre una, despre alta', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export const LOGO = '/uploads/2022/09/cropped-cropped-2D1E585F-2F83-40E0-8016-3F1FF60974CC.jpeg';

export const SOCIAL = {
  facebook: 'http://www.facebook.com/dollflowers.ro',
  instagram: 'http://www.instagram.com/dollflowers13',
  youtube: 'https://www.youtube.com/@dollflowers3663',
  tiktok: 'https://www.tiktok.com/@dollflowers13',
};
