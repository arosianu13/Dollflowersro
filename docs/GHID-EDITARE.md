# Ghid: cum editezi site-ul dollflowers.ro

Site-ul are o zonă de administrare la **https://dollflowers.ro/admin** — de acolo adaugi produse, descrieri de ateliere și sesiunile programate. Nu ai nevoie de niciun program instalat, doar de browser.

## 1. Cum te loghezi

Administrarea folosește contul tău de **GitHub** (acolo „locuiește” site-ul). O singură dată:

1. Fă-ți cont pe https://github.com (gratuit) dacă nu ai.
2. Trimite username-ul de GitHub celui care administrează site-ul — te adaugă ca **colaborator**. Primești un email de invitație → **Accept invitation**.

Apoi, de fiecare dată:

1. Deschide **https://dollflowers.ro/admin**
2. Click **Login with GitHub** → se deschide o fereastră mică → **Authorize** (prima dată) → fereastra se închide singură și apare panoul de administrare.

Dacă fereastra de login rămâne deschisă și nu se întâmplă nimic: verifică dacă browserul blochează pop-up-urile pentru dollflowers.ro și permite-le.

## 2. Ce poți edita

În stânga sunt trei secțiuni:

| Secțiune | Ce e | Unde apare pe site |
|---|---|---|
| **Produse** | broșe, cercei, coliere, brelocuri, păpuși, coronițe, decorațiuni | în categoria aleasă (meniu) + pagina proprie |
| **Ateliere (descrieri)** | descrierile atelierelor (ce conține kitul, preț, durată) | meniul **Ateliere private** |
| **Sesiuni programate** | atelierele cu **dată** concretă | homepage, la „Următoarele ateliere” + lista din formularul de înscriere |

## 3. Sesiuni programate (cel mai des folosit)

Când anunți un atelier nou:

1. **Sesiuni programate** → **New Sesiune**
2. Completezi:
   - **Titlu** — ex. `Ateliere de păpuși-broșă`
   - **Descriere** — opțional, ex. `Câine sau pisica?` (poți scrie pe mai multe rânduri)
   - **Data** — alegi din calendar
   - **Locație** — ex. `Mara Mura Floreasca`
   - **Interval orar** — ex. `11.00 – 12.30`
   - **Vizibil pe site** — lasă bifat
3. **Publish** → **Publish now**

În 1–2 minute apare pe homepage. **După ce trece data, dispare singur** — nu trebuie să ștergi nimic. Dacă vrei să-l ascunzi înainte (s-a anulat, s-au ocupat locurile), deschizi sesiunea, debifezi **Vizibil pe site** → Publish.

Când nu e nicio sesiune viitoare, pe homepage apare un text standard („Momentan nu avem ateliere programate…”).

## 4. Produs nou (broșă, colier etc.)

1. **Produse** → **New Produs**
2. **Titlu** — ca pe Instagram, cu tonul vostru (ex. `vrăjitoare de bucurești`)
3. **Data publicării** — se pune automat „acum” (produsele mai noi apar primele)
4. **Categorii** — bifezi una (sau mai multe)
5. **Imagine principală** — click → **Upload** → alegi poza din telefon/calculator. Apare în listarea categoriei (decupată pe verticală, 2:3 — alege o poză pe înălțime sau cu subiectul la mijloc) și ca fundal estompat în spatele titlului.
6. **Conținut** — textul produsului. Poți pune și poze în text cu butonul **+** → Image. Scrii normal; `**text**` îl face bold.
7. Opțional: **Rezumat** (o frază care apare sub titlu în listare, ex. `Comandă pe atelier@dollflowers.ro`)
8. **Publish** → **Publish now**

Ca să modifici un produs existent: îl deschizi din listă, schimbi, **Publish**. Ca să-l ștergi: deschide-l → **Delete entry** (sus, dreapta).

Observație: produsele vechi, aduse de pe site-ul anterior, au textul în format HTML (cu `<figure>`, `<p>` etc.). Dacă vrei să le modifici, în editorul de conținut apasă butonul din dreapta sus al câmpului ca să treci din **Rich text** în **Markdown** și editează textul direct între etichete. Sau mai simplu: șterge tot conținutul și scrie-l din nou.

## 5. Descriere de atelier nou

**Ateliere (descrieri)** → **New Atelier** — exact ca la produs, dar fără categorii. Apare în meniul **Ateliere private**.

## 6. Ce se întâmplă după Publish

Site-ul se reconstruiește automat (durează 1–2 minute). Până atunci vezi versiunea veche — dă refresh după. Dacă după 5 minute nu apare modificarea: deschide din nou `/admin` și verifică dacă intrarea e acolo și publicată (nu „Draft”).

Fiecare Publish rămâne în istoricul site-ului — nimic nu se pierde definitiv, se poate reveni la orice versiune.

## 7. Poze — sfaturi

- Nu trebuie micșorate înainte; site-ul face singur variantele pentru telefon/desktop. Dar evită fișierele de peste ~5 MB (upload lent).
- Format: JPG sau PNG. Pozele din iPhone în format HEIC trebuie convertite (pe iPhone: Settings → Camera → Formats → Most Compatible, sau trimise prin AirDrop/Mail care le convertește).
- Numele fișierului nu contează.

## 8. Ce NU se editează din /admin

Textele paginilor (homepage, despre, contact, înscrieri, gift card), meniul, footer-ul și formularele sunt în codul site-ului. Pentru modificări acolo, ceri cuiva care lucrează cu codul (vezi `docs/PREDARE.md`) — sunt schimbări mici, de câteva minute.

## 9. Formulare și email

Mesajele din formularele de contact / înscriere / gift card ajung pe email la `atelier@dollflowers.ro` (serviciul Web3Forms). Emailul acesta e redirecționat către Gmail prin Cloudflare.

## Probleme frecvente

| Simptom | Ce e |
|---|---|
| „Login with GitHub” nu face nimic | pop-up blocat de browser → permite pop-up-uri pentru dollflowers.ro |
| Eroare „not a collaborator” / „no access” | contul tău de GitHub nu e (încă) colaborator pe repo, sau n-ai acceptat invitația |
| Modificarea nu apare pe site | așteaptă 2 minute și dă refresh; dacă tot nu, verifică că ai dat Publish, nu Save |
| Poza nu se încarcă | fișier HEIC sau prea mare → convertește în JPG |
