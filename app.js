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
  return 'Richiesta di prenotazione — Villa Carino\n' +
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
  const subject = 'Richiesta di prenotazione — Villa Carino';
  location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bookingText(b));
  document.getElementById('bkResult').textContent = 'Si è aperta la tua app di posta con la richiesta pronta: premi Invia per completarla.';
}


// ===== Stagioni e meteo =====
const SEASONS={
  winter:{btn:'❄️ Inverno',img:'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Monte_Legnone_%2891101941%29.jpeg/1280px-Monte_Legnone_%2891101941%29.jpeg',alt:'Cresta innevata del Monte Legnone con il Lago di Como sullo sfondo',cap:'Dal Monte Legnone: la neve e il Lago di Como',todo:'Da fare in inverno'},
  summer:{btn:'☀️ Estate',img:'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Casargo_Alpe_Giumello_-_Lago_di_Como_dal_Monte_Croce_di_Muggio.jpg/1920px-Casargo_Alpe_Giumello_-_Lago_di_Como_dal_Monte_Croce_di_Muggio.jpg',alt:'Dall\'Alpe Giumello, sopra Casargo: il Lago di Como ai tuoi piedi',cap:'Dall\'Alpe Giumello: il Lago di Como ai tuoi piedi',todo:'Da fare in estate'}
};
let season=(new Date().getMonth()>=10||new Date().getMonth()<=2)?'winter':'summer';
function setSeason(s){
  season=s;
  document.documentElement.dataset.season=s;
  const d=SEASONS[s];
  const btn=document.getElementById('seasonToggle'); if(btn) btn.textContent=d.btn;
  const img=document.getElementById('heroImg'); if(img){img.src=d.img;img.alt=d.alt}
  document.documentElement.style.setProperty('--hero-img',"url('"+d.img+"')");
  const cap=document.getElementById('heroCap'); if(cap) cap.textContent=d.cap;
  const t=document.getElementById('todoTitle'); if(t) t.textContent=d.todo;
  document.querySelectorAll('[data-season-list]').forEach(el=>{el.hidden=el.dataset.seasonList!==s});
}
function toggleSeason(){setSeason(season==='winter'?'summer':'winter')}
document.addEventListener('DOMContentLoaded',()=>{
  setSeason(season);
  const w=document.getElementById('weather');
  if(w&&window.fetch){
    fetch('https://api.open-meteo.com/v1/forecast?latitude=46.08&longitude=9.41&current=temperature_2m,weather_code&timezone=Europe%2FRome')
      .then(r=>r.json()).then(d=>{
        const c=d&&d.current; if(!c) return;
        const desc={0:'sereno',1:'poco nuvoloso',2:'parzialmente nuvoloso',3:'nuvoloso',45:'nebbia',48:'nebbia',51:'pioviggine',53:'pioviggine',55:'pioviggine',61:'pioggia leggera',63:'pioggia',65:'pioggia forte',71:'neve leggera',73:'neve',75:'neve forte',80:'rovesci',81:'rovesci',82:'rovesci forti',95:'temporale'}[c.weather_code]||'';
        w.textContent='Ora a Casargo: '+Math.round(c.temperature_2m)+'°'+(desc?' · '+desc:'');
        w.hidden=false;
      }).catch(()=>{});
  }
});
