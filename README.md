# Envi - Odpadové Hospodářství

Moderní webová prezentace pro odborné konzultace a školení v oblasti odpadového hospodářství.

## Technologie

- **React** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Bun** - Runtime (alternativně Node.js)

## Instalace

```bash
npm install
# nebo
bun install
```

## Spuštění vývojového serveru

```bash
npm run dev
# nebo
bun run dev
```

Aplikace bude dostupná na `http://localhost:5173/`

## Build pro produkci

```bash
npm run build
# nebo
bun run build
```

## Struktura projektu

```
src/
├── components/      # Komponenty (Header, Footer, Newsletter)
├── pages/          # Stránky (Home, About, Lectures, Contact, Order, OrderStatus, NewsletterConfirmed)
├── data/           # Školení a ceny
├── assets/         # Statické soubory
├── App.jsx         # Hlavní komponenta s routingem
├── main.jsx        # Entry point
└── index.css       # Globální styly a Tailwind direktivy
```

## Funkce

- ✅ Responzivní design s moderním zelením barevným schématem
- ✅ Domovská stránka s hero sekcí
- ✅ O nás stránka
- ✅ Katalog školení s cenami a možností objednání
- ✅ Kontaktní formulář
- ✅ Newsletter pro přihlášení k odběru
- ✅ Platba školení přes GoPay

## Formuláře

Kontaktní formulář a newsletter odesílá přes [Brevo](https://www.brevo.com/) malé API ve složce `server/`. Na Cloudflare Pages ho spouští `functions/api/[[path]].js`.

1. V Brevo ověřte doménu odesílatele, vytvořte API klíč, seznam pro newsletter a potvrzovací (double opt-in) šablonu s odkazem `{{ params.DOIurl }}`.
2. Vyplňte nastavení podle `.env.example`: lokálně v `.env`, na Cloudflare Pages v nastavení projektu.
3. Lokálně spusťte `bun run server` a vedle něj `bun run dev`.

Testy: `bun test`

## Logo

Logo placeholder je připraven v komponentě Header. Pro přidání vlastního loga nahraďte obsah logo divu v `src/components/Header.jsx`.

## Platby přes GoPay

Školení s pevnou cenou se platí online přes GoPay. Individuální konzultace nemá pevnou cenu, a proto vede na kontaktní formulář (`/kontakt?skoleni=...`). Ceny a názvy jsou v `src/data/courses.js`.

1. Doplňte `GOPAY_*` a `SITE_URL` podle `.env.example`. GoPay musí na adresu `SITE_URL` dosáhnout, jinak nedorazí oznámení o platbě.
2. Pro ostré platby nastavte `GOPAY_API_URL` na `https://gate.gopay.cz/api`.

Server nemá databázi, objednávky najdete v účtu GoPay. Po zaplacení přijde email do schránky `MAIL_TO`.
