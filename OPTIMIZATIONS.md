Bildoptimering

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
