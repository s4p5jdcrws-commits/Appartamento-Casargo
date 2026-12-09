// Contatti codificati: nel codice della pagina non compaiono in chiaro,
// cosi i raccoglitori automatici di spam non li trovano. Vengono
// ricostruiti solo al momento del clic sui pulsanti di contatto.
const EMAIL = atob("TWFyY29mYXp6aW5pQG1lLmNvbQ==");
const WA = atob("MzQ3NTc5MjkxNg=="); // WhatsApp / telefono (senza prefisso)

function openContact(kind, text){
  if(kind === 'email'){
    location.href = 'mailto:' + EMAIL + (text ? '?subject=' + encodeURIComponent(text) : '');
  } else if(kind === 'tel'){
    location.href = 'tel:+39' + WA;
  } else {
    window.open('https://wa.me/39' + WA + (text ? '?text=' + encodeURIComponent(text) : ''), '_blank');
  }
}

function escHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}

function bookingLines(){
  const name = document.getElementById('bkName').value.trim();
  const phone = document.getElementById('bkPhone').value.trim();
  const from = document.getElementById('bkFrom').value;
  const to = document.getElementById('bkTo').value;
  const guests = document.getElementById('bkGuests').value.trim();
  const notes = document.getElementById('bkNotes').value.trim();
  const fmt = d => d ? new Date(d + 'T12:00:00').toLocaleDateString('it-IT') : '';
  return { name, phone, from, to, guests, notes, fmt };
}

function validateBooking(b){
  const out = document.getElementById('bkResult');
  if(!b.name || !b.phone || !b.from || !b.to || !b.guests){
    out.textContent = 'Compila nome, telefono, date e numero di ospiti.';
    return false;
  }
  if(b.to <= b.from){
    out.textContent = 'La data di partenza deve essere dopo quella di arrivo.';
    return false;
  }
  return true;
}

function bookingText(b){
  return 'Richiesta di prenotazione — Appartamento a Casargo\n' +
    'Nome: ' + b.name + '\n' +
    'Telefono: ' + b.phone + '\n' +
    'Arrivo: ' + b.fmt(b.from) + '\n' +
    'Partenza: ' + b.fmt(b.to) + '\n' +
    'Ospiti: ' + b.guests + '\n' +
    'Note: ' + (b.notes || 'nessuna');
}

function sendBookingWhatsApp(){
  const b = bookingLines();
  if(!validateBooking(b)) return;
  const url = 'https://wa.me/39' + WA + '?text=' + encodeURIComponent(bookingText(b));
  const w = window.open(url, '_blank');
  const box = document.getElementById('bkResult');
  if(w){
    box.textContent = 'Si è aperta la chat WhatsApp con la richiesta già scritta: premi Invia per completarla.';
  } else {
    box.innerHTML = 'Tocca qui per inviare la richiesta su WhatsApp: <a href="' + url + '" target="_blank" rel="noopener">Apri WhatsApp</a>';
  }
}

function sendBookingEmail(){
  const b = bookingLines();
  if(!validateBooking(b)) return;
  const subject = 'Richiesta di prenotazione — Appartamento a Casargo';
  location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bookingText(b));
  document.getElementById('bkResult').textContent = 'Si è aperta la tua app di posta con la richiesta pronta: premi Invia per completarla.';
}
