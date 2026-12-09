# Changelog

## v0.1.0-baseline

- Ursprunglig version av Fikabaren innan optimeringar.

## v0.2.0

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

### Monitoring

- Lagt till gränsvärden för Performance, Accessibility, LCP, TBT och CLS i Lighthouse CI.
- Implementerat automatiska kontroller av mätresultaten med assert.
- Konfigurerat varningar när gränsvärdena inte uppnås.
- Uppdaterat automatiska mätningar för startsidan, menysidan och Om oss.
- Testat monitoring i GitHub Actions.
