/* =====================================================
   MODALITÀ AZIENDE (link laurapasquali.it/aziende), uguale in tutte le pagine
   - il link /aziende porta a progetti.html?per=aziende (redirect nel .htaccess)
   - lo script nell'head di ogni pagina salva la modalità in sessionStorage (con ?per=aziende
     o aprendo una pagina per le aziende: chi-sono-aziende.html, contatti-aziende.html)
     e mette la classe "modo-aziende" su <html>: dura finché la scheda è aperta
   - il CSS (style.css, sezione "modalità aziende") nasconde le voci del menu per i clienti
     e mostra la voce "Contatti"
   - questo file fa le modifiche che il CSS non può fare: cambia link e testi
   Chi entra dal sito normale non ha la classe e vede tutto come prima.
   ===================================================== */

if (document.documentElement.classList.contains("modo-aziende")) {

  /* logo (monogramma e logo completo): porta ai progetti invece che alla home.
     404.html usa percorsi dalla radice ("/"), le altre pagine percorsi relativi */
  document.querySelectorAll(".logo a").forEach((link) => {
    const dallaRadice = link.getAttribute("href").startsWith("/");
    link.setAttribute("href", dallaRadice ? "/progetti.html" : "progetti.html");
  });

  /* voce "Chi sono" del menu: porta alla pagina per le aziende invece che ad aboutme.html */
  document.querySelectorAll('#menu a[href$="aboutme.html"]').forEach((link) => {
    const dallaRadice = link.getAttribute("href").startsWith("/");
    link.setAttribute("href", dallaRadice ? "/chi-sono-aziende.html" : "chi-sono-aziende.html");
  });

  /* pagine di progetto (.pg-cta) e progetti.html (.progetti-cta): il blocco finale
     invita a scrivere e porta alla pagina contatti per le aziende, invece che al modulo della home */
  const invito = document.querySelector(".pg-cta, .progetti-cta");
  if (invito) {
    invito.querySelector("h2").textContent = "Ti piacerebbe lavorare insieme?";
    const bottone = invito.querySelector(".pg-bottone, .prenota-cta");
    bottone.setAttribute("href", "contatti-aziende.html");
    bottone.textContent = "Scrivimi";
  }

  /* grazie.html e 404.html: i pulsanti sotto il messaggio non portano alla home.
     Le due pagine si riconoscono dai percorsi: 404.html li scrive dalla radice ("/"),
     perché il server la mostra a qualsiasi indirizzo; grazie.html usa percorsi relativi */
  const bottoni = document.querySelector(".grazie-bottoni");
  if (bottoni) {
    const principale = bottoni.querySelector(".grazie-bottone");
    const pagina404 = principale.getAttribute("href").startsWith("/");

    // "Torna alla home" diventa "Torna ai progetti", in tutte e due le pagine
    principale.setAttribute("href", pagina404 ? "/progetti.html" : "progetti.html");
    principale.textContent = "Torna ai progetti";

    // "Guarda i progetti" diventa "Chi sono", verso la pagina per le aziende (in tutte e due le pagine)
    const progetti = bottoni.querySelector('.grazie-bottone-contorno[href$="progetti.html"]');
    if (progetti) {
      progetti.setAttribute("href", pagina404 ? "/chi-sono-aziende.html" : "chi-sono-aziende.html");
      progetti.textContent = "Chi sono";
    }

    // solo 404.html: "Scrivimi" porta alla pagina contatti per le aziende
    const scrivimi = bottoni.querySelector('a[href$="#form"]');
    if (scrivimi) scrivimi.setAttribute("href", "/contatti-aziende.html");
  }
}
