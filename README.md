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
├── pages/          # Stránky (Home, About, Lectures, Contact, NewsletterConfirmed)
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
- ✅ Připraveno pro integraci platební brány (Stripe/GoPay pro CZK)

## Formuláře

Kontaktní formulář a newsletter odesílá přes [Brevo](https://www.brevo.com/) malé API ve složce `server/`. Na Cloudflare Pages ho spouští `functions/api/[[path]].js`.

1. V Brevo ověřte doménu odesílatele, vytvořte API klíč, seznam pro newsletter a potvrzovací (double opt-in) šablonu s odkazem `{{ params.DOIurl }}`.
2. Vyplňte nastavení podle `.env.example`: lokálně v `.env`, na Cloudflare Pages v nastavení projektu.
3. Lokálně spusťte `bun run server` a vedle něj `bun run dev`.

Testy: `bun test`

## Logo

Logo placeholder je připraven v komponentě Header. Pro přidání vlastního loga nahraďte obsah logo divu v `src/components/Header.jsx`.

## Poznámky k platbám

Pro přidání skutečné integrace platební brány:
- **Stripe** - podporuje CZK, snadná integrace
- **GoPay** - česká brána, populární v ČR
- **Comgate** - další česká varianta

Tlačítka "Objednat školení" vedou na kontaktní formulář s předvyplněným školením (`/kontakt?skoleni=...`).
