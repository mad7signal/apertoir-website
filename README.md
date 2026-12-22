# apertoir-website
Website voor apertoir: appinformatie, downloadlinks en privacyverklaring.

## Bestanden

- `index.html`: Engelstalige landingspagina voor conceptgericht leren, vier methodestappen, Guest Mode en één Google Play-storelink en vermelding dat de Android-app openbaar beschikbaar is. De gastproef omvat één leesmoment en één quiz.
- `privacy/index.html`: privacyverklaring versie 2.0, Nederlands en Engels, met de publieke Free-release en gastproef en het websitefeedbackformulier. Bevestigd: Mark Amante, Supabase Free in Ierland, Resend Free, maximaal 12 maanden voor feedback en supportmails. De tekst onderscheidt test- en productieadvertenties en beschrijft de lokale leeftijdskeuze bij account aanmaken/inloggen (gastgebruik zonder leeftijd blijft mogelijk), aangepaste Google-behandeling voor 13–15 en 16–17 jaar, UMP en heropenbare privacykeuzes waar Google dit vereist. De tekst beschrijft ook de twee V3-advertentieroutes (quiz en S26), de handmatige AI-feedbackgegevens en de optionele spraakherkenning met expliciete toestemming voor systeemspraak per poging. Live AdMob- en Play-declaraties, providerverwerking en publicatie blijven aparte controles.
- `assets/style.css` en `assets/icon.png`: lokale stijlen en bestaand K2-appicoon. Het naamlogo naast het icoon volgt `ApertoirWordmark` uit de app: Outfit 500, gedraaide e en gouden i met schuin streepje. Ook de voettekst gebruikt het naamlogo.
- `assets/fonts/`: hetzelfde lokale Outfit-lettertype als in de app, met bijbehorende SIL Open Font License. Geen externe fontaanvraag.
- `.nojekyll`: gewone statische bestanden, geen buildstap nodig.

Een klein lokaal script (`assets/theme.js`) biedt Systeem, Licht en Donker op de homepage en privacyverklaring. Standaard volgt de site de systeeminstelling, ook als die verandert. Een handmatige keuze wordt alleen lokaal in de browser bewaard; Systeem verwijdert die voorkeur. Zonder JavaScript volgt de CSS de systeeminstelling. Geen tracking, externe fonts of appgegevens. De website kan lokaal worden bekeken met `python -m http.server 8080 --bind 127.0.0.1` vanuit deze map.

## GitHub Pages

Repository: `mad7signal/apertoir-website`. In Settings → Pages: Source → Deploy from a branch, Branch → main, map → /(root), Save. De tijdelijke website is dan, na geslaagde publicatie, `https://mad7signal.github.io/apertoir-website/`.

Het publieke adres is **https://apertoir.nl/**, met **https://apertoir.nl/privacy/**. Beide waren op 6 november 2026 via geldige HTTPS bereikbaar. Controleer na upload dat de privacy-URL de nieuwste versie toont.

Het domein is in GitHub Pages ingesteld. De openbare repository bevat inmiddels `CNAME` met `apertoir.nl`; behoud dat bestand. De lokale websitebranch is bijgewerkt op basis van de browseruploads, met behoud van dit domeinbestand. Op 6 november om 22:37 was www CNAME naar mad7signal.github.io correct zichtbaar, maar www-HTTPS nog niet bevestigd. Bestaande Resend-, mail- en nameserverrecords behouden.

Officiële uitleg: [publicatiebron](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [eigen domein](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Vóór AdMob en de publieke apprelease

- De privacytekst voor de huidige testfase is uitgewerkt. De verantwoordelijke bewaakt ook de uitvoering: feedbackopschoning, supportmailverwijdering, privacyverzoeken en providerafspraken. Controleer eventuele wijzigingen vóór een nieuwe release.
- Advertentieparagraaf afstemmen op de uiteindelijke build; UMP en heropenbare privacykeuzes zijn ingebouwd in de Free-testbuild; volledige toestelvalidatie en productieconfiguratie blijven afzonderlijke releasevoorwaarden. Geen claims over verleende toestemming afleiden uit deze verklaring.
- Nederlandse en Engelse tekst samen bijwerken. Versie 1.2 bevat geen conceptlabel of noindex; dit is geen claim van Play-goedkeuring of technische releasegereedheid.
- Pagina anoniem via HTTPS controleren. Werkende privacy-URL invullen in AdMob en later Play Console; in-app tekst synchroon houden.
- `app-ads.txt` bevat de door de gebruiker uit AdMob overgenomen exacte publisherregel, met publisher-ID die overeenkomt met de Android-appconfiguratie. Controleer na expliciet goedgekeurde publicatie `https://apertoir.nl/app-ads.txt`, de ontwikkelaarswebsite/storekoppeling en de verificatie-/beoordelingsstatus in AdMob. Het bestand alleen bewijst nog geen appverificatie of volledige advertentieweergave.
- Echte Google Play-link toevoegen bij beschikbaarheid; App Store-link pas na iOS-publicatie. Geen fictieve downloadknoppen.

De appbroncode, databasebestanden, API-sleutels, testlogs en privéjournalen horen niet in deze openbare repository.

## Appschermen op de homepage

De sectie ‘A look inside apertoir’ toont zes schermen van Free 0.2.7 (S01, S02, S09, S11, S26, S14), in licht en donker. De twaalf WebP-beelden in `assets/screens/` zijn aangeleverde weergaven van de originele 780 × 1688 Flutter-widgetcaptures met fictieve leerinhoud en voorbeeldfeedback. Geen appaccountgegevens, persoonlijke notities, echte AI-aanvraag of microfoonopname. De oude PNG’s blijven als historie behouden, maar zijn niet meer zichtbaar in de galerij.

Lichte en donkere beelden volgen de bestaande themakeuze. Een klik opent een toegankelijke vergroting; Escape of Sluiten sluit deze en geeft focus terug. Zonder JavaScript opent de afbeeldingslink rechtstreeks. De beelden worden vertraagd geladen en hebben vaste afmetingen en beschrijvende alternatieve tekst. De tekst vermeldt dat het ontwikkelschermen met voorbeeldinhoud zijn.

De reproduceerbare capture-tool en QA-rapporten staan in de private projectrepository, niet in deze openbare websitebron.

## Standaardtaal

De homepage en appafbeeldingen zijn standaard Engels, inclusief fictieve titels en notities, navigatie, alternatieve teksten en themakeuze. De app-taal van bezoekers wordt hierdoor niet gewijzigd. `/privacy/` opent met de bestaande Engelse verklaring; Nederlands blijft bereikbaar via `#nederlands`. Bestaande Nederlandse fragmentlinks blijven geldig. Privacyversie 1.5 verduidelijkt ook de bestaande gasttoegang en de huidige Free-wisroute op S16; geen wijziging van gegevensverwerking.

## Conceptgerichte homepage — 29 november 2026

De homepage positioneert apertoir als learning companion voor concept-based learning, geïnspireerd door de Feynman-techniek. Vier V3-stappen, concepten met optionele delen/bronnen, gastquiz (één concept, één vraag), collectie-export/import, gastfeedback en de drie gesloten-testlinks. De oude onderwerp- en quizscreens zijn uit de zichtbare galerij gehaald; de twee resterende echte screenshots zijn expliciet gelabeld als eerdere Free-build. Op dat moment moesten echte V3-captures nog vanuit Flutter worden gegenereerd en gevalideerd (zie update 20 december). Privacy 1.7 corrigeert specifiek gastfeedback, afzonderlijke anonieme Supabase Auth-identiteit, conceptgegevens, export en advertentieconfiguratie van de gesloten test. Geen volledige privacy-/backend-audit; bewaartermijn gastauth-identiteiten en werkelijke netwerkverwerking nog afzonderlijk controleren. Geen wijzigingen aan app, domein, CNAME, thema-JavaScript of storetracks.

## Websitefeedback — privacy 1.8 (29 november 2026)

Tally Free-formulier voorbereid, nog niet gepubliceerd of gekoppeld. Privacy 1.8 beschrijft vooraf de beoogde verwerking: testerstatus, categorie, open feedback, optionele rating/e-mail, reCAPTCHA v2, Tally BV, SendGrid-notificaties (VS), Gmail, rechten en afzonderlijke opslag van appfeedback. Bronnen: https://tally.so/help/gdpr, https://tally.so/help/data-processing-agreement, https://tally.so/help/recaptcha, https://tally.so/help/how-to-delete-and-recover-form-data, https://developers.google.com/recaptcha/docs/faq.

Operationeel: beoordeel maandelijks inzendingen, Gmail-kopieën en eventuele exports; verwijder zodra niet meer nodig, uiterlijk 12 maanden na ontvangst behoudens wettelijke verplichtingen. Tally Trash bewaart items maximaal 90 dagen: verwijder relevante items definitief vóór de deadline; controleer zorgvuldig voordat je Trash leegt. Geen automatische bewaartermijn op Free. Controleer DPA, doorgiftewaarborgen, gerechtvaardigd-belangafweging en werkelijke cookies/verzoeken en eventuele toestemmingsvereisten bij integratie; laad het formulier bij voorkeur pas na een bewuste klik en bied e-mail als alternatief. Test inzending, reCAPTCHA, Tally/Gmail-ontvangst, verwijderen en privacy-link vóór publieke promotie. Geen volledige juridische audit, geen appcodewijziging of externe scripts toegevoegd.

## Websitefeedback — integratie 29 november 2026

Gebruiker bevestigt live smoketest van het gepubliceerde Tally-formulier en zichtbare privacyversie 1.8. Nieuwe route `/feedback/`, links in hoofdnavigatie, homepage en footer. Lokale `assets/feedback.js` maakt pas na expliciete klik een Tally-iframe aan. Geen externe widgetscript, geen automatische forwarding van queryparameters; iframe referrer policy no-referrer. Directe formulierlink en e-mailalternatief blijven beschikbaar zonder JavaScript of bij geblokkeerde iframe. De iframe heeft eigen scrollruimte; Tally behoudt eigen lichte formulierhuisstijl, ook bij donkere site. Privacy 1.8 verduidelijkt nu dat verwerking pas bij openen/laden plaatsvindt. Directe live test is door gebruiker bevestigd; embedded flow, mobiele layout, toetsenbord, netwerk/cookies vóór en na laden en terugkeerlink nog te controleren. Verwijder QA-inzendingen en mailkopieën na verificatie. Geen wijziging aan app, Supabase, Play-tracks, domein of Tally-instellingen.

### Vereenvoudiging feedbackpagina — 29 november 2026

Op verzoek van de gebruiker is de zichtbare link ‘Open directly in Tally’ verwijderd. Eén primaire laadknop blijft over; e-mail is het alternatief, ook zonder JavaScript. De eerder beschreven directe formulierlink blijft bestaan bij Tally zelf, maar wordt niet meer aangeboden op de feedbackpagina. Geen wijziging van de formulier-ID, iframe-laadlogica, privacyverwerking of app. Live hercontrole volgt.

## Websitevernieuwing 20 december 2026

Zes V3-schermen in drie kolommen op desktop, twee op tablet en één op mobiel. Bestaande themakeuze, vergroting, privacy 1.9, app-ads.txt en gesloten-testlinks behouden; productietoegang is verleend maar de publieke apprelease is nog niet live. De tekst verduidelijkt optionele spraakinput en de handmatige AI-feedbackroute.

### Beschikbaarheid — productievoorbereiding 20 december 2026

Op verzoek van gebruiker zijn de Google Groups- en closed-testaanmeldlinks en de iOS-vermelding uit de homepage verwijderd. Eén Google Play-storelink (`nl.apertoir.free`); de site vermeldt expliciet dat de publieke download nog niet beschikbaar is en de listing tot lancering beperkt toegankelijk kan zijn. Ook hero en feedbacktekst afgestemd. Privacyverklaring, app-ads.txt, testtracks en appcode ongewijzigd.

## Openbare release — 22 december 2026

Apertoir Free 0.2.8+15 is volgens Play Console beschikbaar op Google Play in 177 landen/regio’s. Homepage en NL/EN-privacyverklaring bijgewerkt voor de publieke release en de gastproef (één leesmoment en één quiz; daarna gratis account om meer te starten). De galerij blijft screenshots van versie 0.2.7 tonen, zoals vermeld. Geen wijziging aan appcode, app-ads.txt of gegevensverwerking.
