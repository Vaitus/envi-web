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
├── pages/          # Stránky (Home, About, Lectures, Contact)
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

## Logo

Logo placeholder je připraven v komponentě Header. Pro přidání vlastního loga nahraďte obsah logo divu v `src/components/Header.jsx`.

## Poznámky k platbám

Pro přidání skutečné integrace platební brány:
- **Stripe** - podporuje CZK, snadná integrace
- **GoPay** - česká brána, populární v ČR
- **Comgate** - další česká varianta

Tlačítka "Objednat školení" momentálně zobrazují alert - nahraďte funcí `handleBuyClick` skutečnou integrací.
