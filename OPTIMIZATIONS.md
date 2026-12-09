# Optimeringar

## Sammanfattning av resultaten

Mätt med Lighthouse, mobilprofil, median av 5 körningar per sida. "Före" är baseline-sajten och "efter" är den publicerade produktionsversionen. Metod och alla mätvärden finns i [`reports/`](reports/README.md).

| Sida | Performance | LCP | Överförd data | Accessibility | Axe-fel (element) |
|---|---|---|---|---|---|
| Startsidan | 52 → 96 | 14,0 s → 1,8 s | 4 324 → 323 KiB | 42 → 100 | 68 → 0 |
| Menysidan | 67 → 94 | 6,4 s → 1,8 s | 2 224 → 256 KiB | 41 → 100 | 87 → 0 |
| Om oss | 56 → 91 | 6,8 s → 2,1 s | 1 329 → 295 KiB | 50 → 100 | 28 → 0 |

Vid återbesök (warm cache) hämtas cirka 93 % av filerna från webbläsarens cache på produktion och ingen data överförs utöver HTML-kontrollen. På baseline laddas allt ner igen, eftersom inget cachas.

| Mål | Resultat | Uppfyllt |
|---|---|---|
| Startsidans Performance +20 poäng eller minst 90 | 52 → 96 (+44) | ✅ |
| LCP −30 % | −87 / −72 / −69 % | ✅ |
| Överförd data −30 % | −93 / −88 / −78 % | ✅ |
| Accessibility minst 95 på alla mätta sidor | 100 / 100 / 100 | ✅ |

## Bildoptimering

Branch: `perf/images`

Problem

Bilderna på hemsidan var väldigt stora och använde PNG och JPG. Bilderna hade högre upplösning än vad som behövdes och alla produktbilder laddades direkt, även de som inte syntes på skärmen.

Bilderna saknade även width och height, vilket kunde göra att innehållet flyttades runt när bilderna laddades.

Vad jag har gjort

Jag använde Squoosh för att konvertera bilderna till WebP och minska deras storlek utan att försämra bildkvaliteten märkbart.

Hero-bilden har två olika storlekar, 1920 px för större skärmar och 768 px för mindre skärmar. Produktbilderna har också två olika storlekar, 320 px och 640 px. Interiörbilden är 1200 px bred och personalbilderna är 400 px breda. Logotypen behöll jag i PNG-format.

Jag lade till srcSet och sizes så att webbläsaren själv kan välja vilken bildstorlek som passar bäst beroende på skärmen.

Jag lade även till lazy loading på bilder som ligger längre ner på sidorna så att de inte behöver laddas direkt.

Hero-bilden ändrades från en bakgrundsbild i CSS till ett vanligt img-element. Detta gjorde det möjligt att använda srcSet och prioritera laddningen av bilden med fetchPriority.

Jag lade till width och height på bilderna så att webbläsaren kan reservera plats för dem innan de laddas. Detta minskar risken för layoutförskjutningar (CLS).

Jag lade även till alt-texter och tog bort de gamla bilderna som inte längre används.

Ändrade filer

- Hero.jsx
- ProductCard.jsx
- Product.jsx
- Cart.jsx
- About.jsx
- Home.jsx
- Menu.jsx
- index.css
- public/images/

Problem under arbetets gång

Till en början använde jag lazy loading på alla produktbilder. När jag körde Lighthouse visade det sig att den första produktbilden på menysidan var sidans LCP-element och därför inte borde använda lazy loading.

Jag löste detta genom att lägga till en priority-prop i ProductCard och använda den på den första produkten i Menu.jsx. Den första bilden laddas nu direkt med hög prioritet medan resterande produktbilder använder lazy loading.

Efter ändringen minskade LCP från 7,1 sekunder till 6,8 sekunder i den lokala mätningen.

Resultat före och efter

Mätningarna gjordes på menysidan med Lighthouse och Chrome DevTools. Cachen var avstängd när jag mätte datamängden.

Baseline:

- Performance: 61
- Accessibility: 41
- LCP: 6,9 s
- FCP: 5,4 s
- TBT: 20 ms
- CLS: 0,086
- Speed Index: 5,4 s
- Överförd datamängd: 2,3 MB
- Total resursstorlek: 6,9 MB
- Antal requests: 25

Efter bildoptimering:

- Performance: 60
- Accessibility: 41
- LCP: 6,8 s
- FCP: 6,2 s
- TBT: 10 ms
- CLS: 0,085
- Speed Index: 6,2 s
- Överförd datamängd: 1,1 MB
- Total resursstorlek: 5,6 MB
- Antal requests: 15

Den överförda datamängden minskade med ungefär 52 % och antalet requests minskade med 40 %.

Lighthouse visade även att den återstående möjliga besparingen för bilder minskade från 1256 KiB till 24 KiB vid en tidigare mätning.

Mätningarna är preliminära eftersom baseline kördes på Render och den optimerade versionen kördes lokalt. Slutliga mätningar kommer att göras när den optimerade versionen är publicerad på Render.

Slutsats

Bildoptimeringen gav en stor minskning av datamängden som behöver laddas när man besöker menysidan. Performance-poängen förbättrades däremot inte, eftersom det fortfarande finns andra problem med bland annat renderingsblockerande resurser.

Genom att minska bildernas storlek behöver mindre data överföras, vilket även bidrar till en mer hållbar webb.

AI

jag har avänt AI för att hjälpa mig skriva dokumentationen så att det ser bra ut och är lätt att läsa och se vad som har ändrats och hur det har påverkat appen

## AI förslog också att använda lazy loading på alla produktionsbilder men det visade sig inte fungera så bra så jag ändrade så att den första produktionsbilden prioriteras vid laddning

Caching och komprimering

Branch: `perf/caching`

Problem

När jag undersökte hemsidan i DevTools såg jag att HTML, JavaScript, CSS och bilder använde samma cache-inställningar. Det gjorde att webbläsaren laddade ner våra egna resurser på nytt även när de inte hade ändrats.

JavaScript- och CSS-filerna hade inte heller några hashvärden i sina filnamn, vilket gjorde det olämpligt att använda lång cachetid.

Vad jag har gjort

Jag ändrade `vite.config.js` så att JavaScript, CSS och genererade assets får ett hashvärde i sina filnamn. När innehållet i en fil ändras får den automatiskt ett nytt filnamn.

Jag ändrade även cache-inställningarna i `render.yaml`.

HTML använder `no-cache` så att webbläsaren kontrollerar om det finns en ny version av hemsidan.

Versionshanterade assets har en cachetid på ett år eftersom deras filnamn ändras när innehållet ändras.

Bilder har en cachetid på ett dygn eftersom de inte har några hashvärden i sina filnamn.

Jag kontrollerade även komprimering och CDN i DevTools. Render använder redan Brotli för HTML, JavaScript och CSS samt CDN via Cloudflare. Därför behövde jag inte lägga till någon egen lösning för detta.

Ändrade filer

- vite.config.js
- render.yaml

Resultat före optimering

Vid cold cache på startsidan:

- Antal requests: 18
- Överförd datamängd: 997 kB
- Total resursstorlek: 5,6 MB

Vid warm cache laddades fortfarande JavaScript-filen på 731 kB ner på nytt. Även CSS och bilder laddades ner igen.

Resultat efter optimering

Jag körde `npm run build` och kontrollerade att bygget fungerade och att JavaScript- och CSS-filerna fick hashvärden i sina filnamn.

Cache-inställningarna och överförd datamängd behöver kontrolleras efter att ändringarna har publicerats på Render. Gzip behöver också verifieras.

Slutsats

Med de nya cache-inställningarna ska webbläsaren kunna återanvända resurser som inte har ändrats. Detta bör minska mängden data som behöver laddas ner vid återkommande besök och förbättra laddningstiden.

Vi har även konfigurerat Lighthouse genom GitHub Actions så att sidorna analyseras automatiskt efter publicering. Resultaten kommer att användas för att jämföra prestandan före och efter optimeringen.

## Här använde jag AI för att hjälpa med att skriva dokumentationen på ett snabbt och bra sätt

## Tillgänglighetsförbättringar (ally/fixes)

Jag började med att testa startsidan, menysidan och Om oss med axe DevTools och Lighthouse för att hitta tillgänglighetsproblem i applikationen.

Totalt hittade axe 129 problem fördelade på de tre sidorna:

- 7 kritiska problem
- 119 allvarliga problem
- 3 måttliga problem

Många av problemen handlade om dåliga färgkontraster, saknade beskrivningar på knappar och länkar samt saknade HTML-attribut.

### Ändringar

- Förbättrade färgkontrasterna mellan text och bakgrund.
- Lade till saknade alt-texter på bilder.
- Lade till aria-label på knappar, länkar, inputfält och diagram som saknade beskrivningar.
- Ändrade språkattributet i HTML till svenska.
- Tog bort begränsningen som förhindrade användaren från att zooma.
- Lade till synliga fokusmarkeringar vid tangentbordsnavigering.
- Ersatte klickbara div-element med riktiga button-element.
- Tog bort ett felaktigt tabIndex som påverkade navigeringsordningen.
- Lade till ett semantiskt main-element i App.jsx för att identifiera sidornas huvudinnehåll.

### Manuell testning

Jag testade även att navigera genom applikationen med enbart tangentbordet. Under testningen upptäckte jag flera problem som axe inte hade upptäckt.

Det gick bland annat inte att lägga produkter i varukorgen, ändra antal, ta bort produkter eller genomföra en beställning med tangentbordet. Detta berodde på att flera knappar var byggda med klickbara div-element.

Jag ändrade dessa till riktiga button-element så att de går att nå med Tab och aktivera med Enter eller mellanslag.

Jag gjorde även förbättringar på produktsidan och i varukorgen trots att dessa inte ingår i våra tre valda mätsidor.

### Resultat

Efter ändringarna visade axe inga kvarvarande problem på de tre valda sidorna.

De senaste lokala Lighthouse-mätningarna gav följande resultat för Accessibility:

- Startsidan: 100/100
- Menysidan: 100/100
- Om oss: 100/100

Samtliga tre sidor uppnår därmed uppgiftens krav på minst 95 i Accessibility vid de lokala mätningarna.

Förbättringarna har gjort applikationen enklare att använda med tangentbord och skärmläsare samt förbättrat läsbarheten genom tydligare färgkontraster.

De slutgiltiga mätningarna kommer att genomföras på den publicerade produktionsversionen på Render.

Här har jag också använt ai för att hjälpa med att skriva dokumenationen eftersom jag tycker att den delar upp allt på ett väldigt bra sätt, jag har även använt ai till hjälpa att bland annat komma ihåg hur många fel det var från början och vilka typer av fel det var så jag inte behövde gå tillbaka och scanna igen och för att förstå problemen som axe och lighthouse rapportarade om och på vissa problem lite förslag på vad som kan orsaka det.
Jag har själv gjort ändringarna och testat att funkionaliteten och utseendet fortfarande fungerar som tidigare.

## CI med GitHub Actions och Lighthouse CI

Branch: `ci/github-actions` (PR #2) och `fix/ci-lockfile` (PR #3)

### Problem

Projektet hade ingen automatisk kontroll av att koden gick att bygga, och inga automatiska prestandamätningar. Det gick alltså inte att se om en ändring gjorde sidan snabbare eller långsammare.

### Vad jag har gjort

Jag skapade två workflows i `.github/workflows/`:

- **`ci.yml`** körs vid varje push och pull request mot `main`. Den installerar beroenden med `npm ci`, kör `npm run build` och sparar `dist` som artefakt. Om bygget misslyckas syns det direkt i PR:en.
- **`lighthouse.yml`** körs efter varje push till `main` och dessutom automatiskt varje dag kl. 06.00 UTC (`schedule`). Vid push väntar den 5 minuter så att Render hinner publicera den nya versionen. Den kör Lighthouse CI mot startsidan, menysidan och Om oss (`/om-oss`), 5 gånger per sida, och kontrollerar resultaten mot gränsvärdena i `lighthouserc.json` (`assert`). Resultaten sparas som artefakt i 90 dagar så att vi har en historik. Den kan även startas manuellt (`workflow_dispatch`) med valfri adress, till exempel baseline-sajten.

Inställningarna för Lighthouse ligger i `lighthouserc.json` (5 körningar, rapporterna sparas i `lhci-reports`).

Jag lade även till `.nvmrc` med Node 24 så att GitHub Actions använder samma Node-version som vi utvecklar med.

### Problem under arbetets gång

Efter att PR #2 hade mergats misslyckades CI-bygget med felet `Missing: @emnapi/core from lock file`. `package-lock.json` saknade några beroenden till Vites byggverktyg (rolldown) för andra plattformar än Windows. `npm ci` är strikt och kräver att låsfilen stämmer exakt. Det räckte inte att köra `npm install`. Jag fick radera `node_modules` och `package-lock.json` och generera en ny låsfil. Därefter fungerade både `npm ci` och bygget. Det fixades i PR #3.

Eftersom PR #2 mergades trots att bygget var rött lärde vi oss att man bör slå på regeln att CI måste vara grön innan man får merga.

Senare upptäckte jag att `assert`-steget aldrig kördes. Raden före slutade med `\`, så `npx ... assert` blev en del av `collect`-kommandot i stället för ett eget kommando. Körningen blev ändå grön, så felet syntes inte. Jag tog bort `\` och lade samtidigt till ett dagligt schema så att mätningarna blir återkommande.

### Ändrade filer

- .github/workflows/ci.yml
- .github/workflows/lighthouse.yml
- lighthouserc.json
- .nvmrc
- .gitignore
- package-lock.json
- README.md (länkar till de publicerade sajterna)

### Slutsats

Nu byggs varje ändring automatiskt, och varje deploy till `main` mäts med Lighthouse på tre sidor. Det gör att vi kan jämföra före och efter för varje optimering och upptäcka om något blir sämre.

---

## JavaScript-optimering

Branch: `perf/javascript` (PR #6)

### Problem

Huvudfilen för JavaScript var **4 679 kB** (893 kB gzip), och alla besökare laddade hela filen oavsett vilken sida de öppnade. Orsakerna var:

- Minifiering var avstängd i `vite.config.js` (`minify: false`, `cssMinify: false`).
- Alla ikoner från `lucide-react` importerades med `import *`, vilket stoppar tree shaking. Alla cirka 1 500 ikoner kom med, fast vi bara använder 11.
- `moment` användes för att formatera datum, och `lodash` för enkla arrayfunktioner.
- Alla sidor låg i samma fil, även Om oss med Chart.js.
- `chart.js/auto` importerar alla diagramtyper, fast vi bara använder stapel- och linjediagram.
- `reviews.json` (1,1 MB, 2 500 recensioner) importerades på startsidan och produktsidan och hamnade i huvudfilen. Startsidan räknade dessutom igenom alla recensioner ord för ord vid **varje rendering** för att hitta favoriterna. Recensionerna visades först efter 0,9 sekunder med `setTimeout`, vilket gjorde att sidan hoppade (CLS).
- `index.html` laddade jQuery från en CDN och `fikatracker.js` som renderingsblockerande skript. Trackern körde en loop med cirka 9 miljoner beräkningar vid första besöket och satte en spårningscookie innan användaren hade svarat på cookiebannern. Den skickade ingen data någonstans, utan skrev bara till konsolen.
- `animate.css` (cirka 70 kB) importerades helt, fast bara 2 animationer användes.

### Vad jag har gjort

Jag gjorde en commit per åtgärd så att effekten av varje steg går att mäta.

| Steg | Åtgärd                                                                     | Teknisk motivering                                                                                                                                                                                                                                                                                                                                                                                                         |
| ---- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Tog bort de egna build-inställningarna i `vite.config.js`                  | Vites standardinställningar minifierar JS och CSS, delar upp CSS och ger filerna hashade namn, vilket behövs för den långa cachetiden.                                                                                                                                                                                                                                                                                     |
| 2    | Importerade bara de 11 ikoner som används från `lucide-react`              | Named imports gör att bundlern kan ta bort oanvända ikoner (tree shaking).                                                                                                                                                                                                                                                                                                                                                 |
| 3    | Ersatte `moment` med `Intl.DateTimeFormat` och `Intl.RelativeTimeFormat`   | Webbläsaren har inbyggt stöd för datumformat på svenska, så biblioteket behövs inte.                                                                                                                                                                                                                                                                                                                                       |
| 4    | Ersatte `lodash` med inbyggda metoder (`sort`, `filter`, `reduce`, `find`) | Samma funktion utan extra bibliotek. Debounce på sökningen gjordes med `useRef` och `setTimeout`.                                                                                                                                                                                                                                                                                                                          |
| 5    | Code splitting per sida med `React.lazy` och `Suspense`                    | Varje sida blir en egen fil som laddas först när den behövs. Startsidan laddas direkt för att inte fördröja LCP.                                                                                                                                                                                                                                                                                                           |
| 6    | Registrerade bara de Chart.js-delar som används                            | Ersatte `chart.js/auto` med `ChartJS.register(...)` för stapel- och linjediagram.                                                                                                                                                                                                                                                                                                                                          |
| 7    | Förberäknar recensionsdatan vid bygget                                     | Skriptet `scripts/build-review-data.mjs` körs automatiskt före `dev` och `build` (`predev`/`prebuild`). Det skriver en liten fil, `review-summary.json`, med bara det sidorna visar: antal, favoriter, de 3 senaste recensionerna och betyg plus 5 recensioner per produkt. Det tunga arbetet görs en gång på servern i stället för i varje besökares webbläsare. `setTimeout` togs bort så att recensionerna syns direkt. |
| 8    | Tog bort jQuery, `fikatracker.js` och `animate.css`                        | Två renderingsblockerande skript och en onödig spårningscookie försvann. De två animationerna ersattes med egna `@keyframes` som bara använder `transform`, så de ger ingen CLS. Animationerna stängs av för användare som har valt minskad rörelse (`prefers-reduced-motion`).                                                                                                                                            |

### Resultat från bygget (`npm run build`)

| Steg                          | Huvud-JS      | gzip         |
| ----------------------------- | ------------- | ------------ |
| Före                          | 4 678,75 kB   | 893,24 kB    |
| 1. Minifiering                | 2 795,26 kB   | 695,80 kB    |
| 2. Ikoner                     | 1 897,97 kB   | 472,91 kB    |
| 3. moment → Intl              | 1 597,65 kB   | 394,50 kB    |
| 4. lodash borttaget           | 1 527,01 kB   | 369,25 kB    |
| 5. Code splitting             | 1 311,11 kB   | 295,39 kB    |
| 7. Recensionsdata             | 301,80 kB     | 92,16 kB     |
| 8. jQuery/tracker/animate.css | **301,65 kB** | **92,10 kB** |

Om oss-sidan ligger i en egen fil, som minskade från 210,17 kB till 177,68 kB (62,17 kB gzip) i steg 6.

| Totalt                     | Före        | Efter     | Minskning |
| -------------------------- | ----------- | --------- | --------- |
| Huvud-JS                   | 4 678,75 kB | 301,65 kB | **−94 %** |
| Huvud-JS gzip              | 893,24 kB   | 92,10 kB  | **−90 %** |
| CSS                        | 107,59 kB   | 8,18 kB   | **−92 %** |
| Blockerande externa skript | 2           | 0         |           |

### Resultat från Lighthouse (median av 5 körningar, mobil)

| Sida        | Performance före → efter | LCP före → efter | TBT före → efter | Överförd data före → efter |
| ----------- | ------------------------ | ---------------- | ---------------- | -------------------------- |
| Startsidan  | 52 → 96                  | 14,0 s → 1,8 s   | 809 → 225 ms     | 4 324 → 323 KiB            |
| Menysidan   | 67 → 94                  | 6,4 s → 1,8 s    | 285 → 135 ms     | 2 224 → 256 KiB            |
| Om oss      | 56 → 91                  | 6,8 s → 2,1 s    | 276 → 353 ms     | 1 329 → 295 KiB            |

"Före" är baseline-sajten och "efter" är den publicerade produktionsversionen med samtliga optimeringar, mätt med tom cache. Byggresultatet ovan visar JavaScript-optimeringens egen effekt. Överförd JavaScript minskade från 783 KiB till 91 KiB på startsidan (5 123 KiB → 295 KiB okomprimerat). TBT på Om oss är något högre än på baseline eftersom Chart.js ritar diagrammen där. Alla mätningar finns i `/reports`.

### Ändrade filer

- vite.config.js
- src/components/Icon.jsx
- src/utils/format.js
- src/utils/recommendations.js
- src/context/CartContext.jsx
- src/App.jsx
- src/main.jsx
- src/index.css
- src/pages/Home.jsx, Menu.jsx, Product.jsx, About.jsx
- src/components/Hero.jsx, PromoBanner.jsx
- scripts/build-review-data.mjs (ny)
- index.html
- package.json, package-lock.json, .gitignore
- public/js/fikatracker.js (borttagen)

### Avvägningar

- "Relaterade produkter" på produktsidan visade tidigare tre slumpade produkter från samma kategori (`_.sampleSize`). Nu visas de tre första. Det gör sidan förutsägbar mellan besök och undviker att innehållet ändras vid varje rendering.
- Recensionerna uppdateras bara när sidan byggs. Det fungerar här eftersom recensionerna ligger i en statisk JSON-fil. Med en riktig databas hade man i stället hämtat dem från ett API.

### Slutsats

Den största effekten kom från tre saker: att slå på minifiering, att få bort oanvänd kod (ikoner, bibliotek) och att flytta den tunga recensionsberäkningen från webbläsaren till bygget. Huvudfilen är nu 94 % mindre, vilket betyder mindre data att ladda ner, mindre JavaScript att tolka på mobilen och mindre energiförbrukning för varje besök.

---

## Rendering och typsnitt

Branch: `perf/rendering-fonts` (PR #7)

### Problem

- `index.html` hämtade 4 typsnitt i 17 vikter från Google Fonts, och `index.css` hämtade ytterligare 2 typsnitt i 10 vikter med `@import`. Sajten använder bara 3 typsnitt i 6 vikter.
- `@import` hade `display=block`, vilket gör texten osynlig tills typsnitten har laddats.
- Typsnitts-CSS:en från Google blockerade renderingen och krävde anslutningar till två extra domäner.
- Kampanjbannern visades först efter 1,8 sekunder och tryckte då ner hela sidan (CLS). Stängknappen var en `<span>` som inte gick att nå med tangentbordet.

### Vad jag har gjort

- Självhostade typsnitten med Fontsource (`@fontsource/lato`, `playfair-display`, `pacifico`), så att de kommer med i vårt eget bygge med hashade filnamn och lång cachetid.
- Importerade bara de vikter som används: Lato 400, 400 kursiv och 700, Playfair Display 400 och 700, Pacifico 400.
- Importerade bara teckenuppsättningen `latin`, som innehåller å, ä och ö.
- Fontsource använder `font-display: swap`, så att texten visas direkt med ett reservtypsnitt.
- Tog bort Google Fonts-länken i `index.html` och `@import` i `index.css`.
- Kampanjbannern visas direkt i stället för efter 1,8 sekunder.
- Stängknappen i bannern blev en `<button>` med `aria-label`.

### Problem under arbetets gång

Första gången importerade jag hela typsnittspaketen. Då kom alla teckenuppsättningar med (kyrilliska, vietnamesiska med flera), och CSS-filen växte från 8,18 kB till 30,60 kB, eftersom Vite bäddade in små typsnittsfiler som base64 direkt i CSS:en. När jag bytte till bara `latin` blev CSS:en 9,42 kB, och antalet typsnittsfiler minskade från cirka 35 till 12.

### Ändrade filer

- index.html
- src/main.jsx
- src/index.css
- src/components/PromoBanner.jsx
- package.json, package-lock.json

### Resultat

|                                     | Före                  | Efter                |
| ----------------------------------- | --------------------- | -------------------- |
| Typsnitt/vikter                     | 6 typsnitt, 27 vikter | 3 typsnitt, 6 vikter |
| Externa domäner för typsnitt        | 2                     | 0                    |
| Renderingsblockerande typsnitts-CSS | 2                     | 0                    |
| `font-display`                      | `block`               | `swap`               |
| Kampanjbannern                      | Efter 1,8 s           | Direkt               |

Lighthouse (median av 5 körningar, mobil, tom cache, baseline → produktion):

| Sida       | FCP            | LCP            | CLS             |
| ---------- | -------------- | -------------- | --------------- |
| Startsidan | 2,0 s → 0,9 s  | 14,0 s → 1,8 s | 0,085 → 0,002   |
| Menysidan  | 2,1 s → 0,9 s  | 6,4 s → 1,8 s  | 0,085 → 0,132   |
| Om oss     | 5,5 s → 0,9 s  | 6,8 s → 2,1 s  | 0,085 → 0,000   |

FCP är nu under en sekund på alla tre sidor. På menysidan blev CLS däremot sämre. Lighthouse visar att det är sidfoten som flyttas ner. Det beror på code splitting: medan menysidans JavaScript-fil laddas visas en tom platshållare, så sidfoten hamnar högt upp och trycks ner när innehållet kommer. Startsidan laddas utan platshållare och har nästan ingen CLS. Jag åtgärdade det genom att ge platshållaren `min-height: 100vh` så att sidfoten ligger utanför skärmen medan sidan laddas.

Efter rättningen mätte jag om menysidan (median av 5 körningar): CLS gick från 0,132 till 0,001, både vid första besöket och vid återbesök.

### Slutsats

Texten syns direkt utan att vänta på externa servrar, och sidan hoppar inte längre när bannern dyker upp.

---

## AI-användning och när AI hade fel

Jag har använt AI (Claude) som stöd för att planera stegen, förklara varför något var långsamt och föreslå kod. Jag har själv gjort ändringarna, byggt, testat i webbläsaren och kontrollerat resultaten. AI hade fel flera gånger, och det var först när jag testade som felen upptäcktes:

1. **Fel Node-version.** AI föreslog `20.19` i `.nvmrc` eftersom det stod i README. Men Node 20 har slutat få säkerhetsuppdateringar, och vår låsfil var skapad med npm 11, som följer med Node 24. Jag ändrade till Node 24. AI påstod också felaktigt att en viss Node 24-version inte fanns, men det visade sig fungera när workflowet kördes.
2. **Fel webbadress.** AI antog att vår sajt låg på `fikabaren.onrender.com`. Den adressen tillhörde en annan grupp. Den första Lighthouse-körningen mätte alltså fel sajt, och ett viewport-fel som AI pekade ut fanns i deras kod och inte i vår. Jag rättade adressen till vår egen (`fikabaren-3ief.onrender.com`) i README och `lighthouse.yml`. Den första mätningen används inte.
3. **Lösningen på låsfilsfelet fungerade inte direkt.** AI:s första förslag var att köra `npm install`, men låsfilen ändrades inte och CI fortsatte att misslyckas. Det krävdes att man raderade `node_modules` och `package-lock.json` helt.

Lärdom: AI-förslag måste alltid kontrolleras mot verkligheten, till exempel vilken sajt man faktiskt mäter och vilken version som faktiskt används. Det räcker inte att något ser rimligt ut.

 Jag använde också ai för att göra en snyggare rapport om vad jag har ändra och hur det har gåt till väga

## Monitoring (ops/monitoring)

För att kunna följa applikationens prestanda och tillgänglighet över tid har jag vidareutvecklat den befintliga Lighthouse-konfigurationen i GitHub Actions.

Syftet är att kunna upptäcka försämringar i prestanda och tillgänglighet när nya ändringar pushas till main.

Ändringar

Uppdaterat lighthouserc.json med gränsvärden för prestanda och tillgänglighet.

Lagt till kommandot assert i lighthouse.yml för att automatiskt kontrollera mätresultaten mot gränsvärdena.

Ändrat vilka sidor som mäts så att startsidan, menysidan och Om oss testas.

Behållit fem mätningar per sida för att få ett mer tillförlitligt resultat.

Behållit sparningen av Lighthouse-rapporter i GitHub Actions i 90 dagar.

Gränsvärden

Jag har lagt till följande gränsvärden:

Performance: minst 90.

Accessibility: minst 95.

LCP: högst 2,5 sekunder.

TBT: högst 200 millisekunder.

CLS: högst 0,1.

Om något av gränsvärdena inte uppnås visas en varning i GitHub Actions. Jag valde att använda warn istället för error så att mätningarna fortfarande kan genomföras och rapporterna sparas även om något gränsvärde inte uppnås.

Testning och resultat

Jag testade monitoring genom att tillfälligt lägga till ops/monitoring i workflowens branch-konfiguration. På så sätt kunde jag testa att Lighthouse fungerade innan ändringarna mergades till main.

Workflowen genomfördes utan fel. Efter testningen tog jag bort den tillfälliga branch-konfigurationen så att automatiska mätningar återigen körs vid push till main.

Rapporterna kan hämtas under Actions i GitHub, vilket gör det möjligt att jämföra tidigare mätresultat och upptäcka eventuella försämringar över tid.

Användning av AI

Jag har använt AI som stöd för att förstå hur Lighthouse CI fungerar och hur man kan konfigurera gränsvärden för att upptäcka försämringar i prestanda och tillgänglighet.

Jag har själv genomfört ändringarna och testat att workflowen fungerar i GitHub Actions. Jag har även använt AI för att hjälpa mig strukturera och skriva dokumentationen.
