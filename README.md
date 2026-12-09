# Appartamento a Casargo

Sito vetrina per l'appartamento in affitto a Casargo (LC), in Valsassina.
Pubblicato con GitHub Pages: https://s4p5jdcrws-commits.github.io/Appartamento-Casargo/

## Come funziona

- `index.html`: pagina principale con foto, servizi, prezzi e modulo di richiesta prenotazione.
- `app.js`: contatti mascherati anti-spam (ricostruiti al clic) e invio della richiesta via WhatsApp o e-mail del visitatore.
- `privacy.html`: privacy e condizioni di prenotazione.
- `style.css`: grafica del sito.

## Manutenzione

- Per cambiare prezzi, posti letto o servizi: modifica i testi in `index.html`.
- Per aggiungere foto: carica i file immagine nel repository e sostituisci i riquadri "Foto in arrivo" nella sezione Foto con `<img src="nome-foto.jpg" alt="Descrizione">`.
- I contatti veri non vanno scritti in chiaro nelle pagine: si usano i pulsanti con `openContact(...)`, come sul sito Fazzini Pollami.
