# Changelog

## v0.1.0-baseline

- Ursprunglig version av Fikabaren innan optimeringar.

## v0.2.0

### CI/CD

- Lagt till GitHub Actions som installerar beroenden och bygger applikationen vid push och pull request.
- Lagt till Lighthouse CI som mäter den publicerade sajten efter deploy (3 sidor × 5 körningar) och sparar rapporterna i 90 dagar.
- Lagt till .nvmrc med Node 24.
- Rättat en ofullständig package-lock.json som gjorde att npm ci misslyckades.

### Bildoptimering

- Konverterat bilder från PNG och JPG till WebP.
- Implementerat responsiva bilder med srcSet och sizes.
- Implementerat lazy loading för bilder.
- Prioriterat laddningen av viktiga bilder med fetchPriority.
- Lagt till bilddimensioner för att minska layoutförskjutningar.

### Cachelagring

- Konfigurerat HTTP-cachelagring i render.yaml.
- Implementerat hashbaserade filnamn för assets i Vite.
- Anpassat Cache-Control för HTML, assets och bilder.
- Tagit bort tidigare inställningar som förhindrade cachelagring.

### Tillgänglighet

- Förbättrat färgkontraster mellan text och bakgrund.
- Lagt till saknade alt-texter och ARIA-attribut.
- Förbättrat tangentbordsnavigeringen.
- Ersatt klickbara div-element med riktiga button-element.
- Lagt till synliga fokusmarkeringar.
- Tagit bort begränsningar för zoom.
- Korrigerat språkattribut och felaktigt tabIndex.
- Förbättrat semantisk HTML.
- Åtgärdat samtliga 129 rapporterade problem från axe DevTools på de tre valda sidorna.
- Uppnått 100/100 i Accessibility på samtliga tre valda sidor vid lokala Lighthouse-mätningar.

## v1.0.0

### JavaScript

- Slagit på minifiering genom att använda Vites standardinställningar.
- Importerat bara de lucide-ikoner som används (tree shaking).
- Ersatt moment med Intl och lodash med inbyggda array-metoder.
- Code splitting per sida med React.lazy.
- Registrerat bara de Chart.js-delar som används.
- Förberäknat recensionsdatan vid bygget i stället för att bundla 1,1 MB JSON.
- Tagit bort jQuery, fikatracker.js och animate.css.
- Huvudfilen för JavaScript minskade från 4 679 kB till 302 kB (−94 %).

### Rendering och typsnitt

- Självhostat typsnitten med Fontsource och font-display: swap.
- Tagit bort renderingsblockerande Google Fonts.
- Laddar bara de vikter och tecken som används.
- Kampanjbannern visas direkt i stället för efter 1,8 s (CLS).
- Platshållaren medan en sida laddas tar upp hela skärmen så att sidfoten inte hoppar (CLS på menysidan).

### Monitoring

- Lagt till gränsvärden för Performance, Accessibility, LCP, TBT och CLS i Lighthouse CI.
- Implementerat automatiska kontroller av mätresultaten med assert.
- Konfigurerat varningar när gränsvärdena inte uppnås.
- Uppdaterat automatiska mätningar för startsidan, menysidan och Om oss.
- Testat monitoring i GitHub Actions.
- Lighthouse körs automatiskt varje dag (schedule) för återkommande mätningar.
- Rättat assert-steget så att gränsvärdena faktiskt kontrolleras.

### Mätningar

- Mätrapporter för baseline och produktion i /reports (3 sidor × 5 körningar, cold och warm cache).
- Samtliga prestandamål uppnådda: startsidans Performance 52 → 96, LCP −69 till −87 %, överförd data −78 till −93 %, Accessibility 100 på alla sidor.
