# Vindbaar en bruikbaar voor zoekmachines en AI-agents

## Doel en context

Deze website heeft twee doelen:
1. **Bestaande klanten informeren**, bijvoorbeeld over behandelingen, tarieven, contactgegevens en het maken van een afspraak.
2. **Nieuwe klanten werven**, via twee kanalen die **even belangrijk** zijn:
   - **Zoekmachines (SEO):** organische resultaten in Google en Bing.
   - **AI-agents:** AI-assistenten en AI-zoekfuncties die vragen beantwoorden en een praktijk aanbevelen (ChatGPT, Claude, Copilot, Gemini, AI Overviews), en agents die namens iemand de site bedienen, bijvoorbeeld om een afspraak te maken.

Beide zijn een primair ontwerpcriterium; geen van beide is een bijzaak van de ander. Ze delen dezelfde basis: vindbare, indexeerbare pagina's met nuttige, unieke content, die volgens Google in beide gevallen het zwaarst weegt. Daarbovenop vraagt elk kanaal iets eigens:
- **SEO:** titels, descriptions, interne links en een goede positie en klik in de zoekresultaten.
- **AI-agents:** ongehinderde toegang, feiten die ook los van de pagina kloppen, en knoppen en formulieren die een agent kan herkennen en bedienen.

Elke wijziging die je maakt, toets je aan drie vragen:
1. **Zoekmachines:** maakt dit de site beter vindbaar en indexeerbaar?
2. **AI-agents:** kan een agent de pagina bereiken, juist begrijpen en citeren, en er de volgende stap zetten?
3. **Content:** blijft de content er minstens zo goed, helder en overtuigend door?

## Gouden regel: content gaat niet stilzwijgend achteruit

**Als een optimalisatie voor SEO of AI-agents ten koste gaat van de content, wijzig je niets zonder eerst te vragen.** Dit geldt altijd, ook als je zeker weet dat de winst groot is.

Voorbeelden van "content lijdt eronder":
- Tekst inkorten, herschrijven of verwijderen om een zoekwoord te laten passen.
- Tekst opknippen of herschrijven, alleen omdat AI dat makkelijker zou lezen.
- Zoekwoorden toevoegen op een manier die onnatuurlijk, repetitief of minder leesbaar is.
- De toon of schrijfstijl van Esther veranderen.
- Koppen, claims, prijzen, voorwaarden, contactgegevens of juridische teksten aanpassen.
- Paginastructuur of visuele opbouw wijzigen waardoor de boodschap minder duidelijk wordt.
- Pagina's samenvoegen, verwijderen of van URL veranderen waardoor inhoud verloren gaat.

**Hoe je vraagt:** stel één compacte vraag met (a) wat je wilt wijzigen, (b) wat de verwachte winst is voor SEO, AI-agents of beide, (c) wat de content-impact is (toon een voor/na), en (d) een alternatief dat de content intact laat. Voer de wijziging pas uit na expliciete goedkeuring. Bij twijfel: vraag.

**Zonder te vragen mag je wel:** alles wat de zichtbare content niet raakt en geen bestaande indexatie-instelling verandert (technische SEO, semantische HTML, labels en toegankelijke namen, ontbrekende metadata, structured data, ontbrekende alt-teksten, performance, interne link-markup, ontbrekende canonical tags, sitemap, enz.). Bestaande `noindex`, `robots.txt`, canonicals en redirects vallen hier niet onder: zie "Wat je niet doet".

Titels, descriptions, alt-teksten en structured data kunnen in zoekresultaten en AI-antwoorden terechtkomen. Noem nieuwe teksten daarom letterlijk in je rapportage, zodat een mens ze op juistheid kan controleren.

## Werkwijze

1. **Lees eerst, wijzig daarna.** Begrijp de bestaande structuur, templates en content voordat je iets aanpast.
2. **Meet vooraf.** Noteer de huidige staat zodat effect aantoonbaar is. Voor SEO: indexeerbaarheid, titels/meta, Lighthouse. Voor AI-agents: de Lighthouse-categorie Agentic Browsing (experimenteel, Chrome 150 of nieuwer) en de accessibility tree van de pagina. Gegevens van echte bezoekers (Search Console, Core Web Vitals-rapport) gaan boven een labscore; een perfecte Lighthouse-score is geen doel op zich.
3. **Kleine, afgebakende wijzigingen.** Eén doel per wijziging, zodat het effect herleidbaar blijft.
4. **Verifieer na elke wijziging** (zie checklist onderaan). Zeg het expliciet als je iets niet kon verifiëren. Effect in zoekresultaten is meestal pas na enkele weken te beoordelen, soms pas na maanden.
5. **Rapporteer beknopt:** wat is gewijzigd, waarom (SEO, AI-agents of beide), en wat is bewust niet gewijzigd of wacht op goedkeuring.
6. **Verzin niets.** Geen verzonnen reviews, cijfers, adressen, openingstijden, certificeringen of claims. Ontbreekt informatie, vraag erom.

## Techniek: de basis voor zoekmachines en AI-agents (altijd correct houden)

### Crawlbaarheid en indexatie
- Content die moet ranken staat in de **initiële HTML** (SSR/SSG/prerender). Geen kerncontent die alleen via client-side JavaScript verschijnt: Google voert JavaScript uit, maar niet alle bots kunnen dat, en Bing indexeert content die niet betrouwbaar rendert mogelijk niet.
- Links zijn gewone `<a href="…">`-elementen; andere vormen volgen crawlers niet betrouwbaar.
- Elke indexeerbare pagina geeft **HTTP 200**; niet-bestaande pagina's een echte **404/410** (geen "soft 404"). Stuur een verwijderde pagina alleen door als er een gelijkwaardige vervanger is, niet naar de homepage.
- `robots.txt` regelt crawlen, niet indexeren: een geblokkeerde URL kan toch in de zoekresultaten komen. Het bestand blokkeert nooit CSS/JS/afbeeldingen die nodig zijn voor rendering, en verwijst naar de sitemap.
- Pagina's die niet in de index horen (interne zoekresultaten, bedankpagina's) krijgen `noindex`. Dat werkt alleen als de pagina **niet** ook in `robots.txt` geblokkeerd is, want anders ziet de crawler de `noindex` niet. Scherm staging en vertrouwelijke content af met een wachtwoord. Gebruik **nooit** `noindex` of `Disallow` op pagina's die moeten ranken; controleer dit na elke deploy.
- **XML-sitemap** bevat alleen canonieke, indexeerbare 200-URL's, en wordt automatisch bijgewerkt. `lastmod` is de datum van de laatste wezenlijke wijziging van de pagina, niet de builddatum; is die niet betrouwbaar te bepalen, laat `lastmod` dan weg. `priority` en `changefreq` worden door Google en Bing genegeerd.
- **IndexNow** (optioneel) meldt nieuwe, gewijzigde en verwijderde URL's direct aan Bing en andere deelnemende zoekmachines. Google staat niet in de lijst van deelnemers.
- Elke belangrijke pagina heeft minstens één interne link vanaf een andere pagina (geen "orphan pages"). Maximaal 3 klikken vanaf de homepage is een bruikbare eigen vuistregel, geen eis van zoekmachines.

### URL's en canonicals
- URL's zijn kort, beschrijvend, in de taal van de bezoeker, lowercase, met koppeltekens, zonder onnodige parameters of datums (bijv. `/diensten/websites-laten-maken/`).
- Eén canonieke versie per pagina: kies en handhaaf https, www/non-www en trailing slash, met **301-redirects** (of 308) voor alle varianten.
- Elke indexeerbare pagina heeft precies één **self-referencing `rel="canonical"`** (absolute URL), in de initiële HTML en niet door JavaScript gewijzigd. Canonical, sitemap en interne links wijzen naar dezelfde URL. Gebruik geen `noindex` om een canonical te sturen.
- **Wijzig bestaande URL's niet** zonder goedkeuring. Een zoekwoord in de URL heeft nauwelijks rankingeffect en is op zichzelf geen reden. Is het toch nodig, dan altijd met 301-redirect (één stap, geen ketens) en bijgewerkte interne links en sitemap. Laat de redirect minstens een jaar staan, liefst blijvend.

### Performance en Core Web Vitals
Streefwaarden: **LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1**, gemeten bij echte bezoekers op het 75e percentiel, apart voor mobiel en desktop. Lighthouse kan INP niet meten; gebruik in het lab **Total Blocking Time** als benadering.
- Optimaliseer afbeeldingen: moderne formaten (WebP/AVIF), juiste afmetingen, `srcset`/`sizes`, expliciete `width`/`height` tegen layout shift. Houd altijd een gewone `src` als terugval. Afbeeldingen die gevonden moeten worden staan in `<img>`, want Google indexeert geen CSS-achtergronden.
- `loading="lazy"` voor afbeeldingen onder de vouw; **niet** voor de LCP-afbeelding (gebruik daar `fetchpriority="high"`, op hooguit één of twee afbeeldingen per pagina). Preload is alleen nodig als de afbeelding niet in de HTML zelf staat.
- Beperk render-blocking CSS/JS, verwijder ongebruikte code, laad third-party scripts uitgesteld en alleen wanneer nodig.
- Fonts: WOFF2, subsetten, beperk het aantal varianten. Kies `font-display: optional` voor de beste prestaties zonder verspringende tekst, of `swap` als het eigen lettertype altijd moet verschijnen.
- Gebruik caching, compressie (Brotli/gzip) en een CDN waar mogelijk.

### Mobiel, veiligheid, toegankelijkheid
- Mobile-first: responsive, geen horizontaal scrollen, `viewport` meta aanwezig. Google indexeert de **mobiele versie**: content, koppen, metadata en structured data zijn daar gelijk aan desktop. Inklappen mag, weglaten niet.
- Tikdoelen: streef naar 44×44 CSS-pixels (WCAG AAA); 24×24 is het minimum voor WCAG 2.2 AA.
- Alleen **HTTPS**, geen mixed content, HSTS indien mogelijk.
- Toegankelijkheid is verplicht: bezoekers hebben haar nodig, en AI-agents lezen de pagina via dezelfde accessibility tree als schermlezers. Voor de ranking in Google telt ze niet rechtstreeks mee. Dus: semantische HTML, contrast van minstens 4,5:1 (grote tekst 3:1), bruikbaar met toetsenbord, labels bij formulieren.
- Geen opdringerige interstitials/pop-ups die content blokkeren. Een wettelijk verplichte melding ligt over de content heen en stuurt niet door naar een aparte pagina.

## On-page SEO per pagina

Elke indexeerbare pagina heeft:

| Element | Richtlijn |
|---|---|
| **Title tag** | Uniek, beschrijvend en bondig, hoofdzoekterm vroeg erin, merknaam aan het eind, aantrekkelijk voor de klik. Er is geen maximumlengte: Google kapt af op schermbreedte. Ca. 50–60 tekens is een vuistregel, geen reden om een goede titel in te korten |
| **Meta description** | Uniek, vat de pagina concreet samen, benoemt voordeel en een call-to-action. Ook hier geen maximumlengte; ca. 140–160 tekens is een vuistregel. Google maakt de snippet meestal uit de paginatekst en gebruikt de description als die beter past |
| **H1** | Precies één, beschrijft de pagina en bevat de hoofdzoekterm op natuurlijke wijze. Google stelt geen eis aan het aantal, maar kiest de titel in de zoekresultaten mede op basis van de meest opvallende kop: laat dat de H1 zijn |
| **H2/H3** | Logische hiërarchie, geen niveaus overslaan, koppen beschrijven de inhoud. Belangrijk voor schermlezers en aanbevolen door Bing; voor de ranking in Google maakt de volgorde niet uit |
| **Eerste alinea** | Beantwoordt direct waar de pagina over gaat en voor wie, zonder lange inleiding |
| **Interne links** | Relevante contextuele links met beschrijvende ankertekst (geen "klik hier") |
| **Afbeeldingen** | Beschrijvende bestandsnamen en alt-teksten; decoratieve afbeeldingen `alt=""`. Is een afbeelding de enige inhoud van een link, dan is de alt-tekst de linktekst en dus nooit leeg |
| **Open Graph / Twitter** | `og:title`, `og:type`, `og:image`, `og:url`, `og:description`, `twitter:card`. Google kan `og:image` als voorbeeldafbeelding gebruiken: kies een representatieve foto in hoge resolutie, geen logo of afbeelding met tekst |
| **Call-to-action** | Duidelijke volgende stap (offerte, bellen, contact) — SEO-verkeer moet converteren |

Regels:
- **Eén hoofdintentie per pagina**; geen twee pagina's laten concurreren op dezelfde zoekterm (keyword-kannibalisatie, een term uit de SEO-praktijk en niet van Google). Bing raadt één onderwerp per URL aan. Signaleer overlap en leg het voor aan de gebruiker.
- Maak omgekeerd ook geen aparte pagina voor elke variant van een zoekvraag: zoekmachines herkennen synoniemen, en bijna gelijke pagina's kunnen als spam gelden.
- Titels en descriptions **nooit dupliceren** tussen pagina's.
- Schrijf voor mensen en zoekintentie, niet voor dichtheid. Geen keyword stuffing, verborgen tekst of doorway pages. Een ideale tekstlengte bestaat niet, en Google gebruikt `meta keywords` niet.
- Taal: Nederlandse content met `lang="nl"` op `<html>`. Dat is voor schermlezers en browsers; Google bepaalt de taal uit de zichtbare tekst. Bij meerdere talen: `hreflang` (incl. `x-default`) correct en wederkerig.
- Favicon: vierkant, liefst groter dan 48×48 px, crawlbaar, op een vaste URL en in een formaat dat Google Search ondersteunt: ICO, PNG, JPEG, GIF, BMP, PPM of TIFF. SVG staat niet in die lijst; bied daarnaast dus een ander formaat aan.

## AI-agents per pagina en sitebreed

### Toegang
- **Blokkeer deze bezoekers niet**, ook niet via CDN, firewall of botbescherming:
  - zoekcrawlers: `Googlebot`, `Bingbot`, `OAI-SearchBot` (ChatGPT), `Claude-SearchBot`;
  - bezoek op verzoek van een gebruiker: `ChatGPT-User`, de cloudbrowser van ChatGPT, `Claude-User` en `Claude-Agent`.
- Zet publieke informatie niet achter een login of CAPTCHA.
- **Trainen staat hier los van:** `GPTBot`, `ClaudeBot` en `Google-Extended` zijn te weigeren zonder de vindbaarheid in ChatGPT Search, Claude of Google Search te verliezen. `Google-Extended` beperkt wel het gebruik als bron in andere Google-producten, zoals de Gemini-app. Dit is een keuze van de gebruiker, niet van jou.
- Zet op pagina's die gevonden moeten worden geen `nosnippet`, `max-snippet:0`, `noarchive` of `nocache`: die beperken gebruik in AI Overviews of Copilot. Voor Bing vervangen `ai-training` en `ai-grounding` in 2027 `noarchive` en `nocache` (ingang 1 februari); toestaan is de standaard en vraagt geen actie.
- Search Console heeft een aparte instelling om een site uit te sluiten van generatieve AI-functies. Vraag de gebruiker te controleren dat de site daar is opgenomen.

### Begrijpen, citeren en bedienen

Elke pagina die klanten moet informeren of werven heeft:

| Element | Richtlijn |
|---|---|
| **Kernfeiten** | Wat, voor wie, waar, door wie, tegen welk tarief en hoe je een afspraak maakt: vroeg op de pagina, als tekst in de HTML en niet alleen in een afbeelding, pdf of widget |
| **Voorwaarden** | Staan direct bij de uitspraak waar ze bij horen (een tarief met de duur, een behandeling met voor wie die wel of niet geschikt is), zodat een los geciteerde passage nog klopt |
| **Vervolgvragen** | De pagina beantwoordt ook de vragen die logisch volgen. Een agent splitst één verzoek vaak op in meerdere zoekopdrachten. Doe dit op de pagina zelf, niet met een aparte pagina per vraag |
| **Namen** | Praktijk, therapeut, behandeling en plaats heten overal hetzelfde en worden voluit genoemd, niet alleen "wij" of "hier" |
| **Actualiteit** | Tarieven, beschikbaarheid en contactgegevens kloppen en spreken elkaar nergens tegen: een agent beslist op basis van wat er staat |
| **Links en knoppen** | Echte `<a>`- en `<button>`-elementen met een naam die zonder context duidelijk is. Lukt dat niet, dan een passende `role`, `tabindex` en toegankelijke naam |
| **Formulieren** | Elk veld heeft een `<label>` dat met `for` gekoppeld is; foutmeldingen staan er als tekst |
| **Stabiele weergave** | Geen verspringende layout en geen doorzichtige lagen over knoppen of links: agents werken ook met schermafbeeldingen |

- Ontbreekt een van deze punten in de zichtbare tekst, leg dan een voorstel voor (zie gouden regel) in plaats van de tekst zelf aan te passen.
- **De route naar een afspraak** is voor een agent net zo goed te volgen als voor een bezoeker. Controleer de stappen met alleen het toetsenbord en in de accessibility tree, ook bij een ingesloten widget. Vuistregel: zet telefoonnummer en e-mailadres er als gewone tekst en link naast.
- Schrijf één tekst voor iedereen. Dezelfde duidelijkheid helpt lezers, zoekmachines en agents; een aparte versie voor AI is niet nodig en kan als cloaking gelden.

### Optioneel, alleen in overleg
- **`llms.txt`:** Google Search negeert het bestand, maar Lighthouse controleert er in de categorie Agentic Browsing wel op. Maak je het, genereer het dan uit de content, zodat het niet veroudert.
- **WebMCP:** een voorgestelde standaard waarmee een site handelingen rechtstreeks aan agents aanbiedt. Nog experimenteel; volg de ontwikkeling, maar bouw er niet op.

### Meten
- Google: het rapport over prestaties in generatieve AI in Search Console. Microsoft: AI Performance in Bing Webmaster Tools, met geciteerde pagina's en de zoekopdrachten daarachter.
- Een citaat is iets anders dan een klik: een pagina kan in AI-antwoorden gebruikt worden zonder bezoek op te leveren. Vermelding is nooit gegarandeerd.

## Structured data (Schema.org, JSON-LD)

- Gebruik **JSON-LD** en alleen markup die overeenkomt met **zichtbare** content op de pagina. Structured data maakt een uitgebreid zoekresultaat mogelijk, maar garandeert het niet. Voor AI-functies van Google is het niet vereist; volgens Bing kan het AI-antwoorden helpen onderbouwen.
- Minimaal:
  - `LocalBusiness` of `Organization`, met naam, logo, URL, contactgegevens en `sameAs`. Kies het meest specifieke type (voor een fysiotherapiepraktijk `Physiotherapy`). Op de homepage of contactpagina is genoeg; sitebreed is niet nodig.
  - `WebSite` op de homepage, met in `name` de sitenaam die Google in de zoekresultaten mag tonen.
  - `BreadcrumbList` op diepere pagina's, met minstens twee items.
- Daarnaast waar relevant: `Article`/`BlogPosting` (met auteur en datums), `Product` en `Service`. `Service` is geldige markup, maar geeft bij Google geen uitgebreid zoekresultaat.
- `FAQPage` geeft bij Google sinds 7 mei 2026 geen uitgebreid zoekresultaat meer; voeg het daar niet meer voor toe. Zichtbare vragen en antwoorden blijven nuttig voor bezoekers.
- Geen `Review`/`AggregateRating` over het eigen bedrijf op de eigen site: Google sluit die uit van sterren, ook via een ingesloten widget. Neem ook geen beoordelingen van andere sites over in de markup.
- NAP-gegevens (naam, adres, telefoon) zijn overal **gelijk**: site, schema, Google Bedrijfsprofiel, overige vermeldingen. Alleen de notatie van het telefoonnummer mag verschillen: in schema staat het met landcode (`+31…`).
- Valideer met de Rich Results Test (wat Google ondersteunt) en de Schema Markup Validator (alle schema.org-typen); los fouten én waarschuwingen op waar zinvol.

## Site-architectuur en interne linking

- Denk in **topic clusters**: een pijlerpagina (breed onderwerp of dienst) met ondersteunende pagina's/artikelen die onderling en naar de pijler linken.
- Duidelijke hoofdnavigatie met de commercieel belangrijkste pagina's; breadcrumbs op diepere pagina's (ook in schema).
- Elke nieuwe pagina krijgt **minimaal enkele inkomende interne links** vanuit relevante bestaande pagina's, en linkt zelf door naar gerelateerde pagina's en naar een conversiepagina.
- Vermijd lange redirectketens, kapotte links (4xx) en links naar redirects; werk interne links bij naar de eindbestemming.
- Paginering: elke pagina heeft een eigen URL en een eigen canonical; verwijs niet met de canonical naar pagina 1.
- Filters en sorteringen: voorkom oneindige URL-combinaties. Hoeven ze niet in de index, blokkeer dan het crawlen in `robots.txt` of gebruik `noindex`, niet allebei op dezelfde URL.

## Content-richtlijnen (E-E-A-T en de vraag van de bezoeker)

- Match de **zoekintentie** (informatief, vergelijkend, transactioneel, lokaal) met het paginatype. Eén zoekterm afdekken is niet genoeg: beantwoord de vraag erachter.
- Toon **ervaring, expertise, autoriteit en betrouwbaarheid**: auteur/bedrijfsinfo, cases, referenties, certificeringen, duidelijke contactgegevens, over-ons-pagina, actuele informatie. E-E-A-T is zelf geen rankingfactor, maar beschrijft wat Google wil belonen; betrouwbaarheid telt het zwaarst.
- **Gezondheid is een YMYL-onderwerp** ("Your Money or Your Life"), waarvoor Google strengere kwaliteitsmaatstaven hanteert. Medische informatie klopt aantoonbaar, sluit aan bij de consensus onder deskundigen, noemt waar nodig de bron en laat zien wie haar schreef of controleerde. Laat Esther elke medische uitspraak controleren.
- Bied iets eigens: praktijkervaring en een eigen kijk, geen samenvatting van wat elders al staat.
- Geen dunne, dubbele of geautomatiseerde massacontent zonder toegevoegde waarde. AI als hulpmiddel mag, maar een mens controleert de feiten vóór publicatie, ook in titels, descriptions en alt-teksten.
- Houd belangrijke pagina's actueel; werk datums alleen bij wanneer de inhoud daadwerkelijk is aangepast.
- **Nieuwe of herschreven content wordt altijd voorgelegd** voordat het live gaat, tenzij de gebruiker uitdrukkelijk anders aangeeft.

## Lokale vindbaarheid (indien van toepassing)

- Aparte, unieke pagina's per dienst. Een pagina per locatie alleen bij een echte vestiging of echt eigen lokale inhoud: pagina's per plaatsnaam die bezoekers naar één bestemming leiden, gelden als doorway abuse. Geen opsommingen van plaatsnamen om op te scoren.
- `LocalBusiness`-schema met adres en geo-coördinaten (minstens 5 decimalen). Openingstijden alleen als de praktijk vaste openingstijden heeft en ze zichtbaar op de site staan. Een servicegebied (`areaServed`) staat niet bij de eigenschappen die Google ondersteunt.
- Consistente NAP en een ingesloten kaart/routebeschrijving op de contactpagina.
- Wijs de gebruiker op het Google Bedrijfsprofiel, reviews en lokale vermeldingen (buiten de scope van de code, wel relevant). Het profiel voedt ook de AI-antwoorden van Google. Lokale resultaten draaien om relevantie, afstand en bekendheid. Daarbij geldt:
  - Het profiel is geverifieerd, volledig en actueel. Een bedrijf dat alleen op afspraak werkt, vult volgens Google geen openingstijden in.
  - Om reviews vragen mag; er iets voor teruggeven of alleen tevreden klanten vragen mag niet.

## Wat je niet doet

- Geen black-hat technieken: cloaking, verborgen tekst/links, keyword stuffing, gekochte of geautomatiseerde links, misleidende schema-markup, massaal gegenereerde pagina's, het overnemen van de terugknop of verborgen instructies aan AI-modellen en agents. Een betaalde link krijgt `rel="sponsored"`.
- Geen `noindex`, `Disallow`, canonical- of redirectwijzigingen op bestaande, werkende pagina's zonder dit te melden en te laten goedkeuren. Dat geldt ook voor het blokkeren van AI-crawlers en agents.
- Geen URL's, paginatitels, koppen of zichtbare teksten verwijderen of vervangen zonder goedkeuring.
- Geen third-party scripts, trackers of plugins toevoegen die performance of privacy aantoonbaar verslechteren zonder overleg.
- Geen concurrerende pagina's op dezelfde zoekterm aanmaken.
- Geen aannames over zoekvolumes, rankings of AI-vermeldingen presenteren als feit; benoem onzekerheid of vraag om data (Search Console, Bing Webmaster Tools, Analytics, keyword-tool). Cijfers van externe SEO-tools zijn schattingen; die tools hebben geen toegang tot de rankinggegevens van Google.

## Wanneer je altijd eerst vraagt

Stop en leg de keuze voor wanneer:
- een verbetering voor SEO of AI-agents de **content, toon of merkboodschap** raakt (zie gouden regel);
- een wijziging **URL's, redirects, navigatie of paginastructuur** van bestaande pagina's beïnvloedt;
- er een **keuze tussen twee zoektermen** of kannibalisatie speelt;
- je **informatie mist** (diensten, regio's, USP's, doelgroep, zoektermen, bedrijfsgegevens);
- een wijziging **niet terug te draaien** is of live verkeer kan schaden;
- SEO, AI-agents en gebruiksvriendelijkheid/conversie met elkaar botsen. Geef SEO of AI-agents dan niet uit jezelf voorrang op de ander.

