# Sito di Laura Pasquali, graphic designer

Sito vetrina con portfolio (laurapasquali.it). Lo sviluppo io, Laura: sono una graphic designer, non una sviluppatrice, e voglio capire ogni scelta del codice. Uso VS Code con Live Server per l'anteprima.

## Come lavorare con me

- Rispondi in italiano.
- Prima di modificare, spiega cosa cambi e perché; poi applica la modifica.
- Per i bug segui questo ordine: sintomo, regola o struttura che lo causa, correzione.
- Fai modifiche mirate: non riscrivere file interi e non rinominare classi senza chiedermelo.
- Prima di togliere una regola CSS o un file, cerca in tutti gli `.html` se qualche pagina li usa ancora.
- Navbar e footer sono copiati in ogni pagina: una modifica lì va ripetuta in tutti gli `.html`.

## Stack

- HTML, Bootstrap 5.3.8 (in locale: `css/bootstrap.min.css`), CSS e JavaScript vanilla. Lenis 1.3.21 (in locale: `js/lenis.min.js`) per lo scroll morbido.
- Nessuna risorsa da domini esterni (GDPR): font, stili e script stanno tutti nella cartella del sito.
- PHP solo per i moduli di contatto (`invia.php` con PHPMailer, hosting Serverplan): quello della home e quello di `contatti-aziende.html`.
- Niente altri framework, librerie o strumenti di build: niente npm, Sass, Tailwind o React.

## File

- `index.html`: la home. Carica `css/style.css` e poi `css/home.css`. Contiene il modulo di contatto (sezione `#form`).
- `aboutme.html`, `progetti.html`, `privacy.html`.
- `pacchetti.html`: nascosta per ora. Fuori dal menu e da `sitemap.xml`, con `noindex`, raggiungibile solo con il link diretto. Non va cancellata.
- `grazie.html` (dopo l'invio del modulo) e `404.html` (pagina di errore): entrambe con `noindex`. `404.html` usa percorsi dalla radice (`/css/…`, `/img/…`), perché il server la mostra anche dentro sottocartelle.
- Pagine progetto (casi studio): `oodal-festival.html`, `raw.html`, `podere-i-cerri.html`, `locandamagno.html`, `premio-lunezia.html`, `golosandia.html`, `shampoococcole.html`. Caricano anche `css/progetto.css` e `js/progetto.js` e usano le classi `pg-…`. Precedente/successivo seguono l'ordine dello slider della home.
- Pagine per le aziende: `chi-sono-aziende.html` e `contatti-aziende.html` (con un modulo di contatto). Entrambe con `noindex` e fuori da `sitemap.xml`. Vedi "Modalità aziende".
- `documenti/portfolio-cv-laura-pasquali.pdf`: portfolio e CV, scaricabile dalle pagine per le aziende e da `progetti.html` in modalità aziende.
- `_archivio/`: pagine tolte dal sito ma conservate (per ora `tesi.html` con `img/tesi/`). Resta nel repository, non va caricata sul server.
- `_modello/`: il modello delle pagine progetto (`modello-pagina-progetto.zip`). Resta nel repository, non va caricato sul server.
- `css/style.css`: stili comuni a tutto il sito (variabili, font, navbar, footer, pagine interne, slider dei progetti, modalità aziende).
- `css/home.css`: stili della sola home. Tutte le sue classi iniziano con `home-`. Lo caricano anche `aboutme.html`, `privacy.html`, `pacchetti.html` e le pagine per le aziende (per il modulo).
- `css/progetto.css`: stili delle pagine progetto. Tutte le sue classi iniziano con `pg-`.
- `js/menu.js`: menu e navbar di tutte le pagine (apertura e chiusura, Esc, ombra quando si scorre). `js/hero.js`: parola animata nella hero della home. `js/progetto.js`: slider prima/dopo e comparsa dei blocchi nelle pagine progetto. `js/aziende.js`: modalità aziende, in tutte le pagine.
- `invia.php`: invia i moduli con PHPMailer (cartella `phpmailer/`). La configurazione con la password è `config-mail.php`, un livello sopra `public_html`; nel repository c'è solo il modello `config-mail.example.php`. Il campo nascosto `provenienza` vale `aziende` solo nel modulo di `contatti-aziende.html`: sceglie la pagina di errore (scritta nel codice, mai presa dal modulo) e il testo dell'email. Senza quel valore tutto funziona come per la home.
- `.htaccess`: redirect a https senza www, redirect 302 da `/aziende`, blocco di `phpmailer/` e `config-mail*.php`, pagina 404, PDF fuori da Google (`X-Robots-Tag: noindex`), cache del browser. Il blocco "SP BEGIN php handler" è di Serverplan e non va modificato.
- `assets/fonts/`: Lora (titoli) e Geist (testo), caricati con `@font-face` in `style.css`.
- `img/`: immagini, con una sottocartella per progetto. Il logo della navbar e del footer è `img/logo-footer.png`.
- Dopo una modifica a CSS o JS aumenta la versione nei link (`?v=`) in tutte le pagine; lo stesso per un'immagine sostituita con lo stesso nome. Il `.htaccess` tiene in cache CSS e JS una settimana, le immagini un mese.

## Modalità aziende

- Il link `laurapasquali.it/aziende` porta a `progetti.html?per=aziende`. Dalla scheda in cui è attiva, il sito mostra solo Chi sono, Progetti e Contatti.
- Uno script nell'`head` di ogni pagina, prima del CSS, salva la modalità in sessionStorage (con `?per=aziende` o aprendo una pagina `…-aziende.html`) e mette la classe `modo-aziende` su `<html>`. Dura finché la scheda è aperta. Lo script è uguale in tutte le pagine: una modifica va ripetuta ovunque.
- Il CSS (`style.css`, sezione "modalità aziende") nasconde o mostra: niente "Come lavoro" e "Facciamo una chiacchierata" nel menu, voce `menu-aziende` ("Contatti") visibile, invito finale di `aboutme.html` nascosto, pulsante del PDF in `progetti.html` visibile.
- `js/aziende.js` cambia link e testi: logo verso `progetti.html`, "Chi sono" verso `chi-sono-aziende.html`, blocchi finali delle pagine progetto e di `progetti.html` con "Scrivimi" verso `contatti-aziende.html`, pulsanti di `grazie.html` e `404.html`.
- Chi entra dal sito normale non ha la classe e vede tutto come prima: dopo ogni modifica controlla le pagine in tutte e due le modalità.

## Come pubblico

- Lavora su un ramo nuovo, mai direttamente su `main`, e fai il commit lì.
- Prepara `aggiornamento.zip` sul Desktop con i file cambiati rispetto alla versione online, con le cartelle al loro posto. Escludi `.gitignore`, `CLAUDE.md`, `README.md`, `config-mail.example.php`, `_archivio/` e `_modello/`. I file cancellati non possono stare nello zip: elencameli, li tolgo io dal server.
- Non unire a `main` finché non ho controllato con Live Server. Dopo il mio OK: unisci, fai il push e cancella il ramo.
- Il push su GitHub non aggiorna il sito: lo zip lo carico io su Serverplan.

## Regole del CSS

- Mobile first: regole base per il telefono, poi `@media (min-width: 768px)` per il tablet e `@media (min-width: 1200px)` per il desktop (breakpoint xl di Bootstrap). Nei media query metti solo quello che cambia.
- Le sezioni seguono lo stesso ordine nel blocco base, tablet e desktop, ognuna con un commento come titolo.
- Colori e font solo tramite le variabili di `:root` (`--terracotta`, `--verde`, `--base`, `--base-scuro`, `--burgundy`, `--navy`, `--font-display`, `--font-body`). Niente colori esadecimali scritti a mano.
- La navbar: la prima sezione di ogni pagina ha `padding-top: calc(var(--nav-height) + …)`. `--nav-height` vale 76px su mobile (riquadro staccato di 12px dai bordi) e 165px su desktop. Le sezioni con un `id` hanno `scroll-margin-top`: 1rem su mobile e tablet, dove la navbar non segue lo scorrimento, e `var(--nav-height)` su desktop, dove è fissa. Così le ancore si fermano sotto la navbar.
- Margini laterali uguali in tutte le sezioni: 1.25rem su mobile, 10% su desktop.
- I colori li decido io: se un testo ha un contrasto basso (sotto 4,5:1), segnalamelo invece di cambiarlo.

## Errori già capitati: controlla sempre

- Conflitti di specificità e regole doppie: prima di aggiungere una regola, cerca se lo stesso selettore esiste già, anche nei media query.
- Nomi di classe già usati altrove (esempio: `.progetto-cover` è il velo delle card in `progetti.html`).
- Refusi nei nomi di classe e valori CSS non validi: falliscono in silenzio.
- Tag HTML non chiusi, che spostano tutte le sezioni successive.
- Stili di default di Bootstrap su `p`, `ul`, `ol`, `figure`, `dt`, `dd`; le classi utility di Bootstrap usano `!important`.
- Variabili usate nel CSS ma non più definite in `:root`.

## Accessibilità

- Ogni pagina inizia con `<!DOCTYPE html>` e `<html lang="it">`.
- Ogni immagine ha un `alt` descrittivo; quelle decorative hanno `alt=""` o `aria-hidden="true"`.
- Ogni campo del form ha la sua `<label>` collegata.
