# Mätrapporter

Jämförelse mellan baseline (`v0.1.0-baseline`) och den optimerade produktionsversionen (`main`).

- Baseline: https://fikabaren-baseline-pic6.onrender.com
- Produktion: https://fikabaren-3ief.onrender.com

## Metod

- **Verktyg:** Lighthouse 13.7.0 i Chrome (headless), mätt 2026-12-09.
- **Profil:** Lighthouses standardprofil för mobil (emulerad mobil, simulerad långsam 4G och CPU-strypning). Samma inställningar för alla mätningar.
- **Sidor:** startsidan (`/`), menysidan (`/meny`) och Om oss (`/om-oss`).
- **Antal körningar:** 5 per sida, läge och sajt (60 totalt). Tabellerna visar **medianen**.
- **Cold cache (första besök):** cachen töms före varje körning.
- **Warm cache (återbesök):** sidan laddas först en gång för att fylla cachen, sedan görs 5 körningar utan att cachen töms.
- **Axe-fel:** Lighthouses tillgänglighetsgranskning bygger på axe-core. "Axe-fel" är antalet regler som fallerar och antalet element som berörs.
- **Cacheandel:** andelen requests som hämtades från webbläsarens cache utan att data överfördes.

Två körningar med warm cache på baseline (startsidan och Om oss) misslyckades, eftersom Lighthouse inte hittade något LCP-element. De räknas inte med i medianen (4 giltiga körningar i stället för 5). Alla enskilda körningar finns i `results.json`.

## Filer

| Mapp | Innehåll |
|---|---|
| `cold-baseline/` | Lighthouse-rapport (HTML) för medianen per sida, baseline, första besök |
| `cold-produktion/` | Samma för produktion, första besök |
| `warm-baseline/` | Baseline, återbesök |
| `warm-produktion/` | Produktion, återbesök |
| `results.json` | Alla 60 körningar och medianerna |

## Första besök (cold cache)

| Mått | Start baseline | Start produktion | Meny baseline | Meny produktion | Om oss baseline | Om oss produktion |
|---|---|---|---|---|---|---|
| Performance | 52 | **96** | 67 | **94** | 56 | **91** |
| Accessibility | 42 | **100** | 41 | **100** | 50 | **100** |
| FCP | 2,0 s | **0,9 s** | 2,1 s | **0,9 s** | 5,5 s | **0,9 s** |
| LCP | 14,0 s | **1,8 s** | 6,4 s | **1,8 s** | 6,8 s | **2,1 s** |
| TBT | 809 ms | **225 ms** | 285 ms | **135 ms** | 276 ms | 353 ms |
| CLS | 0,085 | **0,002** | 0,085 | 0,132 | 0,085 | **0,000** |
| TTFB | 22 ms | 19 ms | 22 ms | 24 ms | 14 ms | 43 ms |
| Överförd data | 4 324 KiB | **323 KiB** | 2 224 KiB | **256 KiB** | 1 329 KiB | **295 KiB** |
| Antal requests | 28 | **18** | 25 | **16** | 18 | **15** |
| JavaScript (överfört) | 783 KiB | **91 KiB** | 783 KiB | **92 KiB** | 783 KiB | **153 KiB** |
| JavaScript (okomprimerat) | 5 123 KiB | **295 KiB** | 5 123 KiB | **297 KiB** | 5 123 KiB | **468 KiB** |
| Axe-fel (regler / element) | 8 / 68 | **0 / 0** | 8 / 87 | **0 / 0** | 7 / 28 | **0 / 0** |

## Återbesök (warm cache)

| Mått | Start baseline | Start produktion | Meny baseline | Meny produktion | Om oss baseline | Om oss produktion |
|---|---|---|---|---|---|---|
| Performance | 48 | **86** | 60 | **95** | 60 | **94** |
| LCP | 12,7 s | **0,9 s** | 5,2 s | **1,0 s** | 5,6 s | **1,0 s** |
| Överförd data | 4 117 KiB | **0 KiB** | 2 054 KiB | **0 KiB** | 1 159 KiB | **0 KiB** |
| Antal requests | 27 | 17 | 24 | 15 | 17 | 14 |
| Från cachen | 9 av 27 (33 %) | **16 av 17 (94 %)** | 7 av 24 (29 %) | **14 av 15 (93 %)** | 7 av 17 (41 %) | **13 av 14 (93 %)** |

På baseline skickar Render `Cache-Control: no-store` för alla egna filer, så allt laddas ner igen vid varje besök. Det som ändå cachas på baseline är externa filer (Google Fonts och jQuery från CDN), som har egna cache-inställningar. På produktion hämtas allt utom `index.html` från cachen. HTML:en har `no-cache` och kontrolleras därför mot servern vid varje besök.

## Prestandamål

| Mål | Resultat | Uppfyllt |
|---|---|---|
| Startsidans Performance +20 poäng eller minst 90 | 52 → 96 (+44) | ✅ |
| LCP −30 % | Start −87 %, Meny −72 %, Om oss −69 % | ✅ |
| Överförd data −30 % | Start −93 %, Meny −88 %, Om oss −78 % | ✅ |
| Accessibility minst 95 på alla mätta sidor | 100 / 100 / 100 | ✅ |

## Kvarstående problem

- **CLS på menysidan är 0,132** i produktion, mot 0,085 på baseline. Lighthouse visar att det är sidfoten som flyttas ner. Det beror troligen på code splitting: medan menysidans JavaScript-fil laddas visas en tom platshållare, så sidfoten syns högt upp och trycks sedan ner när innehållet kommer. Startsidan laddas direkt utan platshållare och har CLS 0,002. Samma förskjutning syns på Om oss vid återbesök.
- **TBT på Om oss** är något högre än på baseline (353 ms mot 276 ms), eftersom Chart.js ritar diagrammen på sidan. Det är fortfarande den enda sidan som laddar Chart.js.
