// Formulare fără backend, trimise prin Web3Forms (https://web3forms.com).
// Un singur access key pentru toate formularele; emailurile ajung la adresa
// cu care a fost creat key-ul. Formularul e identificat în email prin `subject`.
//
// !!! PLACEHOLDER !!! Înlocuiește cu access key-ul real (web3forms.com → Create
// Access Key, primit pe email). Până atunci trimiterea returnează eroare și
// utilizatorul vede mesajul de eroare al formularului.
export const WEB3FORMS_ACCESS_KEY = 'd04ad4b4-87ea-4e3d-8d79-d662c22a47d5';

export const WEB3FORMS_ACTION = 'https://api.web3forms.com/submit';

export type FormKey = 'contact' | 'inscriere' | 'giftcard';

export type Camp = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'number' | 'textarea' | 'select';
  placeholder?: string;
  required?: boolean;
  requiredMessage?: string;
  validationMessage?: string;
  help?: string;
  width?: 50 | 100; // lățime pe desktop (ca în Kadence)
  options?: { value: string; label: string }[];
  min?: number;
  max?: number;
  rows?: number;
};

export type Formular = {
  key: FormKey;
  subject: string; // subiectul emailului
  campuri: Camp[];
  submit: string;
  submitWidth: 'full' | 'auto';
  succes: string;
  eroare: string;
};

// Formularul de contact — câmpurile și textele originale.
export const FORM_CONTACT: Formular = {
  key: 'contact',
  subject: 'Mesaj nou de pe dollflowers.ro (contact)',
  campuri: [
    { name: 'prenume', label: 'Prenume', type: 'text', placeholder: 'Prenume', required: true, requiredMessage: 'Musai de completat', width: 50 },
    { name: 'nume', label: 'Nume', type: 'text', placeholder: 'Nume', required: true, requiredMessage: 'Musai de completat', width: 50 },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'Adresa de email', required: true, requiredMessage: 'Adresa de email este necesară', validationMessage: 'Adresă de email invalidă' },
    { name: 'mesaj', label: 'Mesaj', type: 'textarea', placeholder: 'Dă cu întrebarea! :))', required: true, requiredMessage: 'Musai de completat', rows: 4 },
  ],
  submit: 'dă cu mailul dacă ai întrebări!',
  submitWidth: 'full',
  succes: 'Mulțumim! Mesajul a plecat spre noi, revenim cât de curând. :)',
  eroare: 'Undeva s-a greșit și ne-am împotmolit! Încearcă din nou sau scrie-ne direct la atelier@dollflowers.ro.',
};

// Înscrierea la ateliere. Opțiunile pentru „Atelierul dorit” se completează
// la build din colecția `sesiuni` (vezi pagina membership).
export const FORM_INSCRIERE: Formular = {
  key: 'inscriere',
  subject: 'Înscriere nouă la atelier (dollflowers.ro)',
  campuri: [
    { name: 'nume', label: 'Nume și Prenume', type: 'text', placeholder: 'Ca să ne cunoaștem mai bine :)', required: true, requiredMessage: 'Musai de completat!' },
    { name: 'email', label: 'Adresa de email', type: 'email', placeholder: 'Să știm unde să trimitem facturica', required: true, requiredMessage: 'Musai de completat!', validationMessage: "Asta nu-i adresa bună, așa zice internetu'" },
    { name: 'telefon', label: 'Telefon', type: 'tel', placeholder: 'Ca să te găsim dacă se schimbă ceva', required: true, requiredMessage: 'Musai un număr de telefon!', validationMessage: 'Numărul ăsta nu arată a telefon :)' },
    { name: 'atelier', label: 'Atelierul dorit', type: 'select', required: true, requiredMessage: 'Musai să alegi un atelier!', options: [] },
    { name: 'locuri', label: 'Număr de locuri', type: 'number', placeholder: '1', required: true, requiredMessage: 'Câte locuri? Măcar unul :)', min: 1, max: 20 },
    { name: 'adresa', label: 'Adresa', type: 'textarea', placeholder: "Merge numa' cu orașul din buletin, că e musai să trecem în Smart Bill :)", rows: 2 },
    { name: 'mesaj', label: 'Mesaj', type: 'text', placeholder: "Cuvinte de bine (numa' alea ne plac :))" },
  ],
  submit: 'Înscrie-te!',
  submitWidth: 'auto',
  succes: 'Te-am trecut pe caiet! :) Îți trimitem pe mail detaliile pentru plată și confirmarea locului.',
  eroare: 'Undeva s-a greșit și ne-am împotmolit! Încearcă din nou sau scrie-ne la atelier@dollflowers.ro.',
};

export const FORM_GIFTCARD: Formular = {
  key: 'giftcard',
  subject: 'Cerere gift card (dollflowers.ro)',
  campuri: [
    { name: 'prenume', label: 'Prenume', type: 'text', placeholder: 'Prenume', required: true, requiredMessage: 'Musai de completat prenumele', help: 'Al celui/celei care primește gift card-ul', width: 50 },
    { name: 'nume', label: 'Nume', type: 'text', placeholder: 'Nume', required: true, requiredMessage: 'Musai de completat numele', help: 'Al celui/celei care primește gift card-ul', width: 50 },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'Adresa de email', required: true, requiredMessage: 'Adresa de email este obligatorie', validationMessage: 'Adresa de email este invalida.', help: 'Unde vrei să se ajungă gift card-ul' },
    { name: 'subiect', label: 'Subiect', type: 'text', placeholder: 'Gift Card' },
    { name: 'tip', label: 'Tip gift card', type: 'select', required: true, requiredMessage: 'Musai să te decizi! :)', options: [{ value: 'Gift card atelier', label: 'Gift card atelier' }, { value: 'Gift card păpușă', label: 'Gift card păpușă' }] },
    { name: 'mesaj', label: 'Mesaj', type: 'textarea', placeholder: 'Mesajul tău ', rows: 4 },
  ],
  submit: 'DĂ CU MAILUL!',
  submitWidth: 'full',
  succes: 'Am primit cererea! Revenim pe mail cu gift card-ul și detaliile de plată. :)',
  eroare: 'Undeva s-a greșit și ne-am împotmolit! Încearcă din nou sau scrie-ne la atelier@dollflowers.ro.',
};
