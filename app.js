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
  const fmt = d => d ? new Date(d + 'T12:00:00').toLocaleDateString(LOCALES[LANG]) : '';
  return { name, phone, from, to, guests, notes, fmt };
}

function validateBooking(b){
  const out = document.getElementById('bkResult');
  if(!b.name || !b.phone || !b.from || !b.to || !b.guests){
    out.textContent = MSG[LANG].fill;
    return false;
  }
  if(b.to <= b.from){
    out.textContent = MSG[LANG].dates;
    return false;
  }
  return true;
}

function bookingText(b){
  const m = MSG[LANG];
  return m.subject + '\n' +
    m.name + ': ' + b.name + '\n' +
    m.phone + ': ' + b.phone + '\n' +
    m.arrival + ': ' + b.fmt(b.from) + '\n' +
    m.departure + ': ' + b.fmt(b.to) + '\n' +
    m.guests + ': ' + b.guests + '\n' +
    m.notes + ': ' + (b.notes || m.none);
}

function sendBookingWhatsApp(){
  const b = bookingLines();
  if(!validateBooking(b)) return;
  const url = 'https://wa.me/39' + WA + '?text=' + encodeURIComponent(bookingText(b));
  const w = window.open(url, '_blank');
  const box = document.getElementById('bkResult');
  if(w){
    box.textContent = MSG[LANG].waOpened;
  } else {
    box.innerHTML = MSG[LANG].waTap + ' <a href="' + url + '" target="_blank" rel="noopener">' + MSG[LANG].waOpen + '</a>';
  }
}

function sendBookingEmail(){
  const b = bookingLines();
  if(!validateBooking(b)) return;
  const subject = MSG[LANG].subject;
  location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bookingText(b));
  document.getElementById('bkResult').textContent = MSG[LANG].mailOpened;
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
  const d=SEASONS[s], tx=SEASON_TXT[LANG][s];
  const btn=document.getElementById('seasonToggle'); if(btn){btn.textContent=tx.btn; btn.setAttribute('aria-label', MSG[LANG].seasonAria)}
  const img=document.getElementById('heroImg'); if(img){img.src=d.img;img.alt=tx.alt}
  document.documentElement.style.setProperty('--hero-img',"url('"+d.img+"')");
  const cap=document.getElementById('heroCap'); if(cap) cap.textContent=tx.cap;
  const t=document.getElementById('todoTitle'); if(t) t.textContent=tx.todo;
  document.querySelectorAll('[data-season-list]').forEach(el=>{el.hidden=el.dataset.seasonList!==s});
  const gal=GALLERIES[s];
  document.querySelectorAll('.terr-gallery figure').forEach((fig,i)=>{
    const g=gal[i]; if(!g) return;
    const im=fig.querySelector('img'), cp=fig.querySelector('figcaption');
    const gt=GALLERY_TXT[LANG][s][i]; if(im){im.src=g[0]; im.alt=gt[0]} if(cp) cp.textContent=gt[1];
  });
  const band=document.getElementById('bandImg'); if(band){band.src=BANDS[s][0]; band.alt=BAND_TXT[LANG][s]}
  const ei=document.getElementById('expIntro'); if(ei) ei.textContent=EXP_INTRO_TXT[LANG][s];
}
const GALLERIES={
  winter:[
    ['https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Piani_di_bobbio_piste.jpg/1280px-Piani_di_bobbio_piste.jpg','Le piste da sci dei Piani di Bobbio sotto il Monte Zuccone','Piani di Bobbio: le piste da sci'],
    ['https://altavalsassina.it/wp-content/uploads/2023/03/slide3_inverno_altavalsassina.jpg','La chiesetta del Pian delle Betulle tra la neve, con le cime innevate','Pian delle Betulle d\'inverno'],
    ['https://altavalsassina.it/wp-content/uploads/2023/03/slide2_inverno_altavalsassina.jpg','Sciare in Alta Valsassina: in seggiovia tra i boschi innevati','Sugli impianti dell\'Alta Valsassina'],
    ['https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Monte_Legnone_%2891101941%29.jpeg/1280px-Monte_Legnone_%2891101941%29.jpeg','Cresta innevata del Monte Legnone con il Lago di Como sullo sfondo','Monte Legnone e Lago di Como']
  ],
  summer:[
    ['https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Casargo_Alpe_Paglio_-_Monte_Cimone_di_Margno.jpg/1280px-Casargo_Alpe_Paglio_-_Monte_Cimone_di_Margno.jpg','Alpe di Paglio e Monte Cimone di Margno, Casargo','Alpe di Paglio, sopra Casargo'],
    ['https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/019-Gruppo_Grigna.jpg/1280px-019-Gruppo_Grigna.jpg','Il gruppo della Grigna','Il gruppo della Grigna'],
    ['https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Varenna_lungolago.jpg/1280px-Varenna_lungolago.jpg','La passeggiata fiorita sul lungolago di Varenna, Lago di Como','La passeggiata fiorita di Varenna'],
    ['https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Monte_Legnone_%2891101941%29.jpeg/1280px-Monte_Legnone_%2891101941%29.jpeg','Cresta innevata del Monte Legnone con il Lago di Como sullo sfondo','Monte Legnone e Lago di Como']
  ]
};
const BANDS={
  winter:['https://altavalsassina.it/wp-content/uploads/2023/03/slide1_inverno_altavalsassina.jpg','Il laghetto ghiacciato tra le nevi dell\'Alta Valsassina'],
  summer:['https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Varenna_al_Tramonto.jpg/1920px-Varenna_al_Tramonto.jpg','Varenna al tramonto sul Lago di Como, con le Alpi innevate sullo sfondo']
};
const EXP_INTRO={
  winter:'Cinque modi di vivere Casargo d\'inverno.',
  summer:'Nove modi di vivere Casargo, in ogni stagione.'
};
function toggleSeason(){setSeason(season==='winter'?'summer':'winter')}
document.addEventListener('DOMContentLoaded',()=>{
  initLang();
  setSeason(season);
  const w=document.getElementById('weather');
  if(w&&window.fetch){
    fetch('https://api.open-meteo.com/v1/forecast?latitude=46.08&longitude=9.41&current=temperature_2m,weather_code&timezone=Europe%2FRome')
      .then(r=>r.json()).then(d=>{
        const c=d&&d.current; if(!c) return;
        lastWeather=c; renderWeather();
      }).catch(()=>{});
  }
});

// ===== Lingue IT / EN / ES =====
let LANG='it';
const LOCALES={it:'it-IT',en:'en-GB',es:'es-ES'};
const MSG={
 it:{fill:'Compila nome, telefono, date e numero di ospiti.',dates:'La data di partenza deve essere dopo quella di arrivo.',subject:'Richiesta di prenotazione — Villa Carino',name:'Nome',phone:'Telefono',arrival:'Arrivo',departure:'Partenza',guests:'Ospiti',notes:'Note',none:'nessuna',waOpened:'Si è aperta la chat WhatsApp con la richiesta già scritta: premi Invia per completarla.',waTap:'Tocca qui per inviare la richiesta su WhatsApp:',waOpen:'Apri WhatsApp',mailOpened:'Si è aperta la tua app di posta con la richiesta pronta: premi Invia per completarla.',seasonAria:'Cambia stagione',statsAria:'Casargo in numeri',weatherNow:'Ora a Casargo: '},
 en:{fill:'Please fill in your name, phone, dates and number of guests.',dates:'The departure date must be after the arrival date.',subject:'Booking request — Villa Carino',name:'Name',phone:'Phone',arrival:'Arrival',departure:'Departure',guests:'Guests',notes:'Notes',none:'none',waOpened:'WhatsApp has opened with your request ready: press Send to complete it.',waTap:'Tap here to send your request on WhatsApp:',waOpen:'Open WhatsApp',mailOpened:'Your mail app has opened with the request ready: press Send to complete it.',seasonAria:'Change season',statsAria:'Casargo in numbers',weatherNow:'Now in Casargo: '},
 es:{fill:'Completa nombre, teléfono, fechas y número de huéspedes.',dates:'La fecha de salida debe ser posterior a la de llegada.',subject:'Solicitud de reserva — Villa Carino',name:'Nombre',phone:'Teléfono',arrival:'Llegada',departure:'Salida',guests:'Huéspedes',notes:'Notas',none:'ninguna',waOpened:'Se ha abierto el chat de WhatsApp con la solicitud ya escrita: pulsa Enviar para completarla.',waTap:'Toca aquí para enviar la solicitud por WhatsApp:',waOpen:'Abrir WhatsApp',mailOpened:'Se ha abierto tu aplicación de correo con la solicitud lista: pulsa Enviar para completarla.',seasonAria:'Cambiar de estación',statsAria:'Casargo en números',weatherNow:'Ahora en Casargo: '}
};
const WAQ_TXT={
 it:{info:'Ciao, vorrei informazioni su Villa Carino',prices:'Ciao, vorrei sapere disponibilità e prezzi per Villa Carino',included:'Ciao, cosa è incluso nel soggiorno?',arrive:'Ciao, come si arriva a Villa Carino?'},
 en:{info:'Hello, I would like some information about Villa Carino',prices:'Hello, I would like to know availability and prices for Villa Carino',included:'Hello, what is included in the stay?',arrive:'Hello, how do I get to Villa Carino?'},
 es:{info:'Hola, quisiera información sobre Villa Carino',prices:'Hola, quisiera saber disponibilidad y precios de Villa Carino',included:'Hola, ¿qué incluye la estancia?',arrive:'Hola, ¿cómo se llega a Villa Carino?'}
};
const WAQ={}; ['info','prices','included','arrive'].forEach(k=>Object.defineProperty(WAQ,k,{get:()=>WAQ_TXT[LANG][k]}));
const SEASON_TXT={
 it:{winter:{btn:'❄️ Inverno',alt:'Cresta innevata del Monte Legnone con il Lago di Como sullo sfondo',cap:'Dal Monte Legnone: la neve e il Lago di Como',todo:'Da fare in inverno'},summer:{btn:'☀️ Estate',alt:'Dall\'Alpe Giumello, sopra Casargo: il Lago di Como ai tuoi piedi',cap:'Dall\'Alpe Giumello: il Lago di Como ai tuoi piedi',todo:'Da fare in estate'}},
 en:{winter:{btn:'❄️ Winter',alt:'Snowy ridge of Monte Legnone with Lake Como in the background',cap:'From Monte Legnone: the snow and Lake Como',todo:'Things to do in winter'},summer:{btn:'☀️ Summer',alt:'From Alpe Giumello, above Casargo: Lake Como at your feet',cap:'From Alpe Giumello: Lake Como at your feet',todo:'Things to do in summer'}},
 es:{winter:{btn:'❄️ Invierno',alt:'Cresta nevada del Monte Legnone con el Lago de Como al fondo',cap:'Desde el Monte Legnone: la nieve y el Lago de Como',todo:'Qué hacer en invierno'},summer:{btn:'☀️ Verano',alt:'Desde el Alpe Giumello, sobre Casargo: el Lago de Como a tus pies',cap:'Desde el Alpe Giumello: el Lago de Como a tus pies',todo:'Qué hacer en verano'}}
};
const GALLERY_TXT={
 it:{winter:[['Le piste da sci dei Piani di Bobbio sotto il Monte Zuccone','Piani di Bobbio: le piste da sci'],['La chiesetta del Pian delle Betulle tra la neve, con le cime innevate','Pian delle Betulle d\'inverno'],['Sciare in Alta Valsassina: in seggiovia tra i boschi innevati','Sugli impianti dell\'Alta Valsassina'],['Cresta innevata del Monte Legnone con il Lago di Como sullo sfondo','Monte Legnone e Lago di Como']],summer:[['Alpe di Paglio e Monte Cimone di Margno, Casargo','Alpe di Paglio, sopra Casargo'],['Il gruppo della Grigna','Il gruppo della Grigna'],['La passeggiata fiorita sul lungolago di Varenna, Lago di Como','La passeggiata fiorita di Varenna'],['Cresta innevata del Monte Legnone con il Lago di Como sullo sfondo','Monte Legnone e Lago di Como']]},
 en:{winter:[['The ski slopes of Piani di Bobbio below Monte Zuccone','Piani di Bobbio: the ski slopes'],['The little church of Pian delle Betulle in the snow, with snowy peaks','Pian delle Betulle in winter'],['Skiing in Alta Valsassina: on the chairlift through snowy woods','On the Alta Valsassina lifts'],['Snowy ridge of Monte Legnone with Lake Como in the background','Monte Legnone and Lake Como']],summer:[['Alpe di Paglio and Monte Cimone di Margno, Casargo','Alpe di Paglio, above Casargo'],['The Grigna mountain group','The Grigna group'],['The flower-lined promenade on the Varenna lakefront, Lake Como','The flower promenade of Varenna'],['Snowy ridge of Monte Legnone with Lake Como in the background','Monte Legnone and Lake Como']]},
 es:{winter:[['Las pistas de esquí de Piani di Bobbio bajo el Monte Zuccone','Piani di Bobbio: las pistas de esquí'],['La pequeña iglesia del Pian delle Betulle entre la nieve, con las cumbres nevadas','Pian delle Betulle en invierno'],['Esquí en Alta Valsassina: en telesilla entre bosques nevados','En los remontes de Alta Valsassina'],['Cresta nevada del Monte Legnone con el Lago de Como al fondo','Monte Legnone y Lago de Como']],summer:[['Alpe di Paglio y Monte Cimone di Margno, Casargo','Alpe di Paglio, sobre Casargo'],['El grupo de la Grigna','El grupo de la Grigna'],['El paseo florido del paseo lacustre de Varenna, Lago de Como','El paseo florido de Varenna'],['Cresta nevada del Monte Legnone con el Lago de Como al fondo','Monte Legnone y Lago de Como']]}
};
const BAND_TXT={
 it:{winter:'Il laghetto ghiacciato tra le nevi dell\'Alta Valsassina',summer:'Varenna al tramonto sul Lago di Como, con le Alpi innevate sullo sfondo'},
 en:{winter:'The frozen pond in the snows of Alta Valsassina',summer:'Varenna at sunset on Lake Como, with the snowy Alps in the background'},
 es:{winter:'El estanque helado entre las nieves de Alta Valsassina',summer:'Varenna al atardecer en el Lago de Como, con los Alpes nevados al fondo'}
};
const EXP_INTRO_TXT={
 it:{winter:'Cinque modi di vivere Casargo d\'inverno.',summer:'Nove modi di vivere Casargo, in ogni stagione.'},
 en:{winter:'Five ways to enjoy Casargo in winter.',summer:'Nine ways to enjoy Casargo, in every season.'},
 es:{winter:'Cinco formas de vivir Casargo en invierno.',summer:'Nueve formas de vivir Casargo, en cada estación.'}
};
const WEATHER_TXT={
 it:{0:'sereno',1:'poco nuvoloso',2:'parzialmente nuvoloso',3:'nuvoloso',45:'nebbia',48:'nebbia',51:'pioviggine',53:'pioviggine',55:'pioviggine',61:'pioggia leggera',63:'pioggia',65:'pioggia forte',71:'neve leggera',73:'neve',75:'neve forte',80:'rovesci',81:'rovesci',82:'rovesci forti',95:'temporale'},
 en:{0:'clear',1:'mostly clear',2:'partly cloudy',3:'overcast',45:'fog',48:'fog',51:'drizzle',53:'drizzle',55:'drizzle',61:'light rain',63:'rain',65:'heavy rain',71:'light snow',73:'snow',75:'heavy snow',80:'showers',81:'showers',82:'heavy showers',95:'thunderstorm'},
 es:{0:'despejado',1:'poco nublado',2:'parcialmente nublado',3:'nublado',45:'niebla',48:'niebla',51:'llovizna',53:'llovizna',55:'llovizna',61:'lluvia ligera',63:'lluvia',65:'lluvia fuerte',71:'nieve ligera',73:'nieve',75:'nieve fuerte',80:'chubascos',81:'chubascos',82:'chubascos fuertes',95:'tormenta'}
};
let lastWeather=null;
function renderWeather(){
  const w=document.getElementById('weather'); if(!w||!lastWeather) return;
  const desc=WEATHER_TXT[LANG][lastWeather.weather_code]||'';
  w.textContent=MSG[LANG].weatherNow+Math.round(lastWeather.temperature_2m)+'°'+(desc?' · '+desc:'');
  w.hidden=false;
}
const META_TXT={
 index:{it:['Villa Carino — Valsassina','Villa Carino, casa vacanze a Casargo, in Valsassina: foto, servizi, prezzi e prenotazione diretta su WhatsApp o e-mail.'],en:['Villa Carino — Valsassina','Villa Carino, a holiday home in Casargo, Valsassina: photos, amenities, prices and direct booking by WhatsApp or email.'],es:['Villa Carino — Valsassina','Villa Carino, casa de vacaciones en Casargo, en Valsassina: fotos, servicios, precios y reserva directa por WhatsApp o correo.']},
 privacy:{it:['Privacy e condizioni — Villa Carino','Privacy e condizioni di prenotazione di Villa Carino, casa in affitto a Casargo, Valsassina.'],en:['Privacy and terms — Villa Carino','Privacy and booking terms for Villa Carino, a holiday rental in Casargo, Valsassina.'],es:['Privacidad y condiciones — Villa Carino','Privacidad y condiciones de reserva de Villa Carino, casa de alquiler en Casargo, Valsassina.']}
};
const IT_ORIG={};
function setLang(l){
  if(!TR[l]&&l!=='it') l='it';
  LANG=l;
  try{localStorage.setItem('vc-lang',l)}catch(e){}
  document.documentElement.lang=l;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k=el.getAttribute('data-i18n');
    el.innerHTML=(l==='it')?IT_ORIG[k]:(TR[l][k]||IT_ORIG[k]);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{
    const k=el.getAttribute('data-i18n-ph');
    el.placeholder=(l==='it')?IT_ORIG[k]:(TR[l][k]||IT_ORIG[k]);
  });
  document.querySelectorAll('.lang-btns button').forEach(b=>b.classList.toggle('active',b.dataset.lang===l));
  const page=location.pathname.indexOf('privacy')>=0?'privacy':'index';
  const m=META_TXT[page][l];
  document.title=m[0];
  const md=document.querySelector('meta[name="description"]'); if(md) md.setAttribute('content',m[1]);
  const st=document.querySelector('.stats'); if(st) st.setAttribute('aria-label', MSG[l].statsAria);
  setSeason(season);
  renderWeather();
}
function initLang(){
  document.querySelectorAll('[data-i18n]').forEach(el=>{IT_ORIG[el.getAttribute('data-i18n')]=el.innerHTML});
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{IT_ORIG[el.getAttribute('data-i18n-ph')]=el.placeholder});
  let l='it';
  try{l=localStorage.getItem('vc-lang')||''}catch(e){}
  if(!l){const n=(navigator.language||'it').toLowerCase(); l=n.indexOf('es')===0?'es':(n.indexOf('it')===0?'it':'en')}
  setLang(l);
}
const TR={
en:{
k1:'<b>Villa Carino</b><small>CASARGO · VALSASSINA · LAKE COMO</small>',
k3:'The house',k4:'The area',k5:'Experiences',k6:'Giumello',k7:'Book',
k8:'Casargo · Alta Valsassina · Lake Como',
k9:'Villa Carino, your retreat in Valsassina.',
k10:'Mornings on the slopes or the trails, afternoons on Lake Como. Real mountains, the lake a stone\'s throw away, in every season.',
k11:'Check availability',k12:'Message us on WhatsApp',
k14:'above sea level',k16:'from Lake Como',k18:'from the cable car to Pian delle Betulle',k19:'4 seasons',k20:'of nature and relaxation',
k21:'The house',k22:'Everything you need to feel at home. Photos of the rooms are coming soon.',
k23:'Sleeps',k24:'To be completed',k25:'Bedrooms and bathrooms',k26:'To be completed',k27:'Kitchen',k28:'To be completed',k29:'Amenities',k30:'To be completed (Wi-Fi, parking, heating…)',
k31:'🌱 Our garden',k32:'The house has its own vegetable garden: when produce is available, you can buy it freshly picked.',
k33:'🍷 Cellar and terrace',k34:'In the cellar you will find our cured meats and cheeses: perfect for an aperitivo on the terrace at sunset.',
k35:'Per night',k36:'To be completed',k37:'Per week',k38:'To be completed',k39:'Minimum stay',k40:'To be completed',
k41:'Booking here means dealing directly with us, no intermediaries: we confirm availability and the total price before any commitment.',
k42:'Mornings up high, afternoons on Lake Como.',
k43:'The area',k44:'Casargo is in Alta Valsassina, at 800 metres below Monte Legnone.',
k45:'<span>Cable car to Pian delle Betulle (Margno)</span><b>5 min</b>',
k46:'<span>Alpe di Paglio · Premana</span><b>about 10 min</b>',
k47:'<span>Alpe Giumello (lake views)</span><b>about 15 min · 9 km</b>',
k48:'<span>Bellano and Lake Como (station for Milan)</span><b>about 20 min · 13 km</b>',
k49:'<span>Piani di Bobbio (ski) · Varenna</span><b>about 30 min · about 25 min</b>',
k50:'<span>Lecco · Bergamo Orio al Serio Airport</span><b>about 30 min · about 1 h 10</b>',
k51:'Villa Carino is at <b>Via Roma 33, 23831 Casargo (LC)</b>. Approximate driving times. <a href="https://www.google.com/maps/search/?api=1&amp;query=Via+Roma+33+23831+Casargo+LC" target="_blank" rel="noopener">Open the address in Google Maps</a>.',
k52:'Experiences',
k53:'🎿 Snow and adrenaline',
k54:'Less than half an hour away (22 km), the <b>Piani di Bobbio</b>: this year the <b>new gondola from Barzio</b> (10-seat cabins, almost double the capacity: shorter queues and a 7-minute ride), <b>35 km of slopes</b> linked with Valtorta, a snowpark and 12 km of cross-country trails. <a href="https://www.pianidibobbio.com/" target="_blank" rel="noopener">Bobbio Ski Area</a>',
k55:'🚡 Pian delle Betulle cable car',
k56:'From Margno, just <b>5 minutes from the house</b>, the cable car climbs to about 1,500 metres. On <b>Monte Cimone</b> you can ski on both sides: at <b>Pian delle Betulle</b> the chairlift rises to 1,750 metres, with runs for all levels (the black Morosoi for experts); towards <b>Alpe di Paglio</b> ITAV is completing the new chairlift, and meanwhile there are beginner conveyor lifts and sledging. In summer, meadows and trails. And for non-skiers: <b>snowshoe walks</b> between Paglio and Betulle, through larch woods with lake views, also with children. <a href="https://www.amicidelpiandellebetulle.org/" target="_blank" rel="noopener">Discover Pian delle Betulle</a> · <a href="https://altavalsassina.it/" target="_blank" rel="noopener">Alta Valsassina ITAV</a>',
k57:'🌲 Pian delle Betulle Adventure Park',
k58:'At Pian delle Betulle, treetop courses for children, teenagers and adults, with safety equipment and briefing included: <b>Baby</b> ages 3–6 (€10/hour), <b>Aria &amp; Brezza</b> ages 7–13 (€19/2 hours), <b>Master</b> with Aria, Brezza and Vento (€30/3 hours) and <b>Adrenalina "Tornado &amp; Tifone"</b> from age 14 (€28/2 hours). Open June to September at weekends, daily in July and August. Perfect for families staying with us. <a href="https://altavalsassina.it/parco-avventura/" target="_blank" rel="noopener">Discover the Adventure Park</a>',
k59:'🚵 Guided tours and e-bikes',
k60:'With <b>Alta Valsassina ITAV</b> you rent an e-bike at <b>Alpe di Paglio</b> or at the Margno cable car and set off at altitude: guided tours with a certified instructor for small groups (4–6 people), up to <b>Pian delle Betulle</b>, <b>Alpe Ortighera</b> and <b>Rifugio Ombrega</b> — including the "All Experiences Tour" package with lunch at the refuge — and towards <b>Alpe Giumello</b>. Online booking on their website. And with <b>Tre Signori Tours</b> of Premana: Alpe Giumello, Val Biandino, Via del Ferro. <a href="https://altavalsassina.it/" target="_blank" rel="noopener">Alta Valsassina ITAV</a> · <a href="https://tresignoritours.com/e-bike-tours-guidati/" target="_blank" rel="noopener">Tre Signori Tours</a>',
k61:'🧀 Flavours of the valley',
k62:'For local shopping: the <b>Brental Mountain Market</b> in Margno (5 minutes, near the cable car) with local cheeses, cured meats, honey and caviadini biscuits. And at home, in the cellar, our cured meats and cheeses for an aperitivo on the terrace. The famous Valsassina cheeses can be bought at <b>Da Carozzi</b> in Pasturo (about 20 minutes, cheese shop with kitchen), at <b>Ciresa</b> in Introbio (about 15 minutes, Taleggio and Gorgonzola since 1927) and at <b>Gusto Valsassina</b> in Introbio (online shop too). And in the villages: <b>Premana</b>, with its historic cutlery workshops, its alpine pastures and quiet evenings in the village. <a href="https://m.facebook.com/brentalmarket" target="_blank" rel="noopener">Brental</a> · <a href="https://www.dacarozzi.it/" target="_blank" rel="noopener">Da Carozzi</a> · <a href="https://www.ciresa.it/it/" target="_blank" rel="noopener">Ciresa</a> · <a href="https://www.gustovalsassina.it/" target="_blank" rel="noopener">Gusto Valsassina</a>',
k63:'🌿 Relaxation between lake and mountains',
k64:'The first alternative to the slopes: about 20 minutes away, <b>Bellano</b> and its <b>Orrido</b> gorge: in winter the gorge lights up with the <b>Orrido Ice Christmas</b> (28 November to 28 February), among waterfalls, suspended walkways and ice scenography. And the lake in low season, without crowds: the <b>Varenna</b> promenade and the lakeside villages in winter light. <a href="https://www.orridobellano.eu/it/orrido-di-bellano/" target="_blank" rel="noopener">Orrido di Bellano</a>',
k140:'About 20 minutes away, <b>Lake Como</b>: the <b>flower promenade of Varenna</b> among colourful houses and gelaterias, the ferry to Bellagio and Menaggio and the <b>Orrido di Bellano</b>, a cool refuge among waterfalls and suspended walkways. For sport lovers, the upper lake is the kingdom of wind: <b>kitesurf, windsurf and wingfoil at Colico</b> (the Breva blows regularly from March to October; schools, courses and rental at the Lido), <b>sailing at Dervio and Bellano</b>, SUP, kayak, water skiing and wakeboard. <a href="https://visitcolico.it/sport-e-divertimento/kitesurf-a-colico/" target="_blank" rel="noopener">Kitesurf at Colico</a> · <a href="https://www.centroveladervio.it/" target="_blank" rel="noopener">Centro Vela Dervio</a> · <a href="https://www.orridobellano.eu/it/orrido-di-bellano/" target="_blank" rel="noopener">Orrido di Bellano</a>',
k141:'🛠️ <b>Opening soon</b> — we are preparing the house to welcome you: Villa Carino will open its doors soon. In the meantime, explore the area and message us on WhatsApp for information.',
k142:'<b>The Ponte dei Minatori in Valvarrone</b> — about 25 minutes from the house, between Tremenico and Lentrèe: 450 metres of suspended walkway 204 metres above the Varrone stream, the highest suspended pedestrian bridge in Europe, born of the feldspar mines story. Breathtaking views of Monte Legnone and Lake Como; tickets on site (full price €15, children 6–14 €12, under 5 free). <a href="https://www.pontedeiminatori.it/" target="_blank" rel="noopener">Ponte dei Minatori</a>.<img class="todo-photo" src="https://www.in-lombardia.it/sites/default/files/styles/hero_full_w/public/offerta/images/428027/232020/Valvarrone_Tremenico_PonteDeiMinatori4.jpg?itok=r-cA4eZB" alt="Visitors on the Ponte dei Minatori, suspended over Valvarrone towards the village of Lentrèe" loading="lazy"><small>Foto: in-Lombardia</small>',k143:'🌉 The Ponte dei Minatori (Miners\' Bridge)',k144:'About 25 minutes from the house, between Tremenico and Lentrèe: 450 metres of suspended walkway 204 metres above the Varrone stream, the highest suspended pedestrian bridge in Europe, born of the feldspar mines story. Breathtaking views of Monte Legnone and Lake Como; tickets on site (full price €15, children 6–14 €12, under 5 free). <a href="https://www.pontedeiminatori.it/" target="_blank" rel="noopener">Ponte dei Minatori</a>.<img class="todo-photo" src="https://www.in-lombardia.it/sites/default/files/styles/hero_full_w/public/offerta/images/428027/232020/Valvarrone_Tremenico_PonteDeiMinatori4.jpg?itok=r-cA4eZB" alt="Visitors on the Ponte dei Minatori, suspended over Valvarrone towards the village of Lentrèe" loading="lazy"><small>Foto: in-Lombardia</small>',k145:'⛰️ The great peaks',k146:'For fit hikers: <b>Monte Legnone</b> (2,609 m) from Pagnona and Roccoli Lorla, and the <b>Grigna</b> (Grignone, 2,410 m) up to Rifugio Brioschi — full days among ridges and lake views. Routes, times and difficulty in the <a href="#escursioni">Hikes not to miss</a> section.',
k65:'<b>Skiing at Piani di Bobbio</b> — less than half an hour and the new gondola from Barzio: 10-seat cabins, shorter queues, 35 km of slopes, snowpark and cross-country. The largest ski area nearby.',
k66:'<b>Skiing on Monte Cimone from Pian delle Betulle</b> — cable car from Margno (5 minutes from the house) and chairlift up to 1,750 metres: runs for all levels and the black Morosoi for experts.',
k67:'<b>Alpe di Paglio with the children</b> — beginner conveyor lifts and sledging, 10 minutes from the house; ITAV is completing the new chairlift that will link Paglio to the summit, for skiing on both sides of Monte Cimone.',
k68:'<b>Snowshoeing between Paglio and Betulle</b> — larch woods and views over the lake, with children too.',
k69:'<b>Enjoying the lake in low season</b> — Bellano and Varenna without the crowds and the Orrido di Bellano lit up for Christmas; in the evening, the cured meats and cheeses from our cellar.',
k70:'<b>Morning on the lake</b> — Bellano with its Orrido, the flower promenade of Varenna and the ferry to Bellagio and Menaggio; for sport lovers, kitesurf and windsurf at Colico with the afternoon Breva.',
k71:'<b>Afternoon at altitude</b> — trails and refuges at Piani di Bobbio, among the Grigne and the Piani dei Resinelli.',
k72:'<b>Alpe Giumello</b> — a terrace over Lake Como, 15 minutes away: <b>tubing</b> on inflatable rings, the <b>Giant Bench</b> of Alpe Chiaro for a photo with views of Lake Como, the Grigna and Monte Rosa, a playground for children, panoramic trails and paragliding for the brave. <a href="https://www.alpegiumello.it/la-panchina-gigante/" target="_blank" rel="noopener">The giant bench</a>.',
k73:'<b>Pian delle Betulle and Alpe di Paglio</b> — walks among meadows and woods to the Ombrega and Santa Rita refuges; for the fitter, Val Biandino, Pizzo dei Tre Signori and the alpine pastures of Premana.',
k74:'<b>Villages and flavours</b> — Premana, alpine cheeses and quiet evenings in the village.',
k75:'Use the ❄️/☀️ button at the top to see the other season.',
k76:'Alpe Giumello',k77:'Our terrace over Lake Como, 15 minutes from the house',
k78:'You can drive right up to over 1,500 metres, with parking at the top: meadows, fresh air and a panorama that on clear days reaches as far as the Matterhorn and Monte Rosa. The alp is cared for by the Alpe Giumello Association and the Friends of Giumello.',
k79:'🛟 Tubing',
k80:'The inflatable-ring descent, open all year even without snow: safe fun for children, teenagers and adults. Prices: 1 run €2, 3 runs €5, 7 runs €10, 10 runs €15. <a href="https://www.alpegiumello.it/tubing/" target="_blank" rel="noopener">Giumello tubing</a>',
k81:'🪑 The Giant Bench',
k82:'Big Bench #223 of Alpe Chiaro, red and white: an easy walk from the car park to sit with your legs dangling in front of Lake Como, the Grigna and Monte Rosa. The photo to take home. <a href="https://www.alpegiumello.it/la-panchina-gigante/" target="_blank" rel="noopener">The giant bench</a>',
k83:'🌳 Playground and trails',
k84:'A wooden playground among the meadows for little ones and panoramic trails for everyone: the Monte Muggio Loop (7.8 km) and the Path to the Cross. <a href="https://www.alpegiumello.it/sentieri/" target="_blank" rel="noopener">Giumello trails</a>',
k85:'🍽️ Refuges and paragliding',
k86:'For eating at altitude: Rifugio Shambalà, Ristoro Genio and Capanna Vittoria, with local dishes and terraces over the lake. And for the brave, paragliding flights above Lake Como. <a href="https://www.alpegiumello.it/" target="_blank" rel="noopener">Alpe Giumello</a>',
k87:'Book',k88:'Tell us when you would like to come: we will reply with availability and the total price.',
k89:'Quick questions:',k90:'Availability and prices',k91:'What is included',k92:'How to get here',
k93:'Send request on WhatsApp',k94:'Send request by email',
k95:'How do I book?',k96:'Fill in the form or message us on WhatsApp: we will reply with availability and the total price. The booking is confirmed only after our OK.',
k97:'How do I get to Casargo?',k98:'By car from Lecco (about 30 minutes) up the Valsassina valley, or from the SS36 exiting at Bellano and then towards Taceno. The nearest station is Bellano, with direct trains to Milan.',
k99:'Check-in and check-out times, pets, house rules?',k100:'Check-in, check-out and house rules are agreed together when you book: tell us your needs in the form.',
k106:'<b>Villa Carino</b><br>Casargo (LC), Valsassina<br>Email: <a href="#" onclick="openContact(\'email\',\'\');return false;">Marcofazzini [at] me.com</a><br>WhatsApp: <a href="#" onclick="openContact(\'whatsapp\',WAQ.info);return false;">347 579 ••16</a><br>Phone: <a href="#" onclick="openContact(\'tel\',\'\');return false;">347 579 ••16</a><noscript><br>To contact us, enable JavaScript or message us on Instagram @fazzini84.</noscript>',
k107:'The details you send us are used only to reply to your booking request. <a href="privacy.html">Privacy and terms</a>.<br>Area photos: Wikimedia Commons (free licences) and Alta Valsassina ITAV (altavalsassina.it). Photos of the house are coming soon.',
k108:'Photo coming soon',
k109:'Name',k110:'Phone',k111:'Arrival',k112:'Departure',k113:'Guests',k114:'Notes',
k115:'Special needs, pets, arrival times…',
k116:'🍽️ Refuges and good food',

k118:'🏔️ Alpe Giumello: refuges and good food',
k119:'Fifteen minutes from the house, by car up to over 1,500 metres: in winter, Giumello is the place for a delicious break with a lake view. <b>Rifugio Shambalà</b>, <b>Ristoro Genio</b> and <b>Capanna Vittoria</b> serve hot dishes from the Valsassina tradition: after snowshoeing between Paglio and Betulle or a day of skiing at Bobbio, recharge here in peace, among the snow and the view over Lake Como. <a href="https://www.alpegiumello.it/" target="_blank" rel="noopener">Alpe Giumello</a> · <a href="https://www.rifugioshambala.it/alpe-giumello/" target="_blank" rel="noopener">Rifugio Shambalà</a>',
k120:'🏔️ Alpe Giumello',
k121:'Our terrace over Lake Como, 15 minutes from the house: you can drive right up to over 1,500 metres, with parking at the top. <b>Tubing</b> on inflatable rings (1 run €2, 3 runs €5, 7 runs €10, 10 runs €15), the <b>Giant Bench</b> of Alpe Chiaro for a photo with views of the lake, the Grigna and Monte Rosa, a wooden <b>playground</b> for little ones, panoramic trails (Monte Muggio Loop, 7.8 km), the <b>refuges</b> Shambalà, Genio and Capanna Vittoria and, for the brave, <b>paragliding</b> flights above Lake Como. <a href="https://www.alpegiumello.it/" target="_blank" rel="noopener">Alpe Giumello</a> · <a href="https://www.alpegiumello.it/tubing/" target="_blank" rel="noopener">Tubing</a> · <a href="https://www.alpegiumello.it/la-panchina-gigante/" target="_blank" rel="noopener">The giant bench</a>',

k130:'Hikes not to miss',k131:'The finest summer walks, from refuges to the great peaks',k139:'Hikes',
k132:'<b>Monte Legnone (2,609 m) from Roccoli Lorla</b> — the highest summit in the province of Lecco. Drive from Pagnona up to Tremenico and Roccoli Lorla (1,463 m), then the normal route via Alpe Agrogno, Porta dei Merli and Bivacco Silvestri: about 3 and a half hours up, 1,200 metres of ascent, equipped sections. A panorama from Monviso to Ortles. <a href="https://lucagherardi.com/monte-legnone/" target="_blank" rel="noopener">Legnone route</a>',
k133:'<b>Grigna — Grignone (2,410 m) and Rifugio Brioschi</b> — the iconic mountain of the Lecco area. Via della Ganda from Alpe Cainallo (Esino Lario): Rifugio Bogani, then the equipped ridge to Rifugio Brioschi on the summit, about 3 hours. From Valsassina you can also climb from Pasturo, via Rifugio Pialeral. <a href="https://www.trekkinglecco.com/sentiero-grignone-cainallo-via-ganda/" target="_blank" rel="noopener">Grignone from Cainallo</a>',
k134:'<b>From Pian delle Betulle to Rifugio Santa Rita</b> — take the cable car from Margno (5 minutes from the house) and start high at 1,500 metres: the ridge path between Val Biandino and Val Varrone leads to Rifugio Santa Rita (1,988 m) in about 3 and a half hours, below Pizzo dei Tre Signori, among alpine pastures and lake views. <a href="https://www.amicidelpiandellebetulle.org/cosa-fare/nella-bella-stagione" target="_blank" rel="noopener">Hikes at Betulle</a>',
k135:'<b>Val Biandino and Pizzo dei Tre Signori (2,554 m)</b> — the valley of refuges (Madonna della Neve, Tavecchia, Grassi) and the great summit on the border of Lecco, Bergamo and Sondrio: from Introbio or from Premana through Val Varrone and its alpine pastures. A full day for fit hikers.',
k136:'<b>From Alpe di Paglio to Rifugio Ombrega</b> — the classic Alta Valsassina walk: from Alpe di Paglio climb to Pian delle Betulle and continue among meadows and larches via Alpe Ortighera and Larice Bruciato to Rifugio Ombrega, about 2 hours of easy walking, perfect also by e-bike with lunch at the refuge. <a href="https://altavalsassina.it/" target="_blank" rel="noopener">Alta Valsassina ITAV</a>',
k137:'<b>The Piancone Beech from Premana</b> — Italy\'s oldest beech: about 600 years old, 28 metres tall and over 9 metres around, in Val Piancone above Casargo. From Via Giabbio (Premana) climb to <b>Rifugio Ariaal</b> (mule track 1 hour 15, nature trail 1 hour 45 or forest road 2 hours; a stop at the refuge is recommended), then the technical final stretch with chains to the great beech: about 2 and a half hours in all, take care at the end. A natural monument to hug — it takes four people to embrace it. <a href="https://www.rifugioarial.it/" target="_blank" rel="noopener">Rifugio Ariaal</a> · <a href="https://www.comune.casargo.lc.it/Servizi/Alberi-Monumentali" target="_blank" rel="noopener">Casargo\'s monumental trees</a>',
k138:'For the summits you need boots, water and a checked forecast: the demanding hikes are for fit walkers. For guided outings and e-bikes: <a href="https://altavalsassina.it/" target="_blank" rel="noopener">Alta Valsassina ITAV</a> and <a href="https://tresignoritours.com/e-bike-tours-guidati/" target="_blank" rel="noopener">Tre Signori Tours</a> of Premana.',
k127:'⛰️ The great peaks: Legnone and Grigna',
k128:'For fit hikers, the two iconic summits of the Lecco mountains. <b>Monte Legnone</b> (2,609 metres, the highest peak in the province): drive from <b>Pagnona</b> towards Tremenico to <b>Roccoli Lorla</b> (1,463 metres), then the normal route via Alpe Agrogno, Porta dei Merli and Bivacco Silvestri — about 3 and a half hours up, with equipped sections and a panorama from Monviso to Ortles. The <b>Grigna</b> (Grignone, 2,410 metres): from Valsassina climb from <b>Pasturo</b> towards Rifugio Pialeral, or from Alpe Cainallo along the <b>Via della Ganda</b> (Rifugio Bogani, about 3 hours) to <b>Rifugio Brioschi</b> on the summit. Demanding hikes: boots, water and a checked forecast. <a href="https://www.trekkinglecco.com/sentiero-grignone-cainallo-via-ganda/" target="_blank" rel="noopener">Grignone from Cainallo</a> · <a href="https://lucagherardi.com/monte-legnone/" target="_blank" rel="noopener">Legnone from Roccoli Lorla</a>',
k129:'<b>The great peaks</b> — Legnone from Pagnona and Roccoli Lorla, the Grigna up to Rifugio Brioschi: full days for fit hikers.',
k125:'🏔️ Piani di Bobbio in summer',
k126:'Less than half an hour from the house (22 km), the new <b>gondola from Barzio</b> rises in a few minutes to the <b>Piani di Bobbio</b> (about 1,660 metres): in summer the basin becomes a great natural park. Walks for everyone to <b>Rifugio Lecco</b> (45 minutes) and the <b>Campelli</b> loop, trails for the fitter towards Pizzo dei Tre Signori, <b>MTB and e-bikes</b> with a bike park, climbing on the Zuccone Campelli walls and a children\'s play area at the top station. And at the refuges — Lecco, Gran Baita, Ratti Cassin — polenta taragna, scapinasc and alpine cheeses. And for another afternoon at altitude, the <b>Piani dei Resinelli</b> below the Grigna peaks. <a href="https://www.pianidibobbio.com/" target="_blank" rel="noopener">Bobbio Ski Area</a> · <a href="https://leccotourism.it/piani-di-bobbio/" target="_blank" rel="noopener">Piani di Bobbio in summer</a>',
k123:'🥾 Pian delle Betulle: walks and hikes',
k124:'In summer, the cable car from Margno (<b>5 minutes from the house</b>) climbs to about 1,500 metres among meadows and larch woods. Easy walks to the <b>alpine pastures</b> of Ortighera and Oro and to the <b>Larice Bruciato</b>; hikes to the refuges: <b>Rifugio Ombrega</b> (about 1 hour 45) and <b>Rifugio Santa Rita</b> (1,988 metres, about 3 and a half hours along the panoramic ridge between Val Biandino and Val Varrone). For the fitter: <b>Val Biandino</b> and the summit of <b>Pizzo dei Tre Signori</b> (2,554 metres), and the <b>alpine pastures of Premana</b> — Forni, Caprecolo, Barconcelli — where cheese is still made in some of them. <a href="https://www.amicidelpiandellebetulle.org/cosa-fare/nella-bella-stagione" target="_blank" rel="noopener">Hikes at Pian delle Betulle</a> · <a href="https://altavalsassina.it/" target="_blank" rel="noopener">Alta Valsassina ITAV</a>',
k122:'<b>Lunch at the Giumello refuges</b> — 15 minutes away, by car to the top: hot traditional dishes and a lake view at Rifugio Shambalà, Ristoro Genio and Capanna Vittoria.',
k117:'In winter, Giumello is the place for a delicious break with a lake view: <b>Rifugio Shambalà</b>, <b>Ristoro Genio</b> and <b>Capanna Vittoria</b> serve hot dishes from the Valsassina tradition. After snowshoeing between Paglio and Betulle or a day of skiing at Bobbio, recharge here in peace, among the snow and the view over Lake Como. <a href="https://www.alpegiumello.it/" target="_blank" rel="noopener">Alpe Giumello</a> · <a href="https://www.rifugioshambala.it/alpe-giumello/" target="_blank" rel="noopener">Rifugio Shambalà</a>',
p1:'VALSASSINA · LAKE COMO',p2:'Back to the home page',p3:'Privacy and terms',p4:'Who we are',
p5:'Villa Carino, Casargo (LC), Valsassina. For any question about your data, write to us at <a href="#" onclick="openContact(\'email\',\'\');return false;">Marcofazzini [at] me.com</a> or on WhatsApp at <a href="#" onclick="openContact(\'whatsapp\',\'\');return false;">347 579 ••16</a>.',
p6:'What data we collect',
p7:'When you send a booking request, the details you enter (name, phone, dates, guests, notes) are used only to reply to you and manage the booking. The request is sent from your own mail app or WhatsApp: this website has no server storing your data.',
p8:'Cookies',p9:'This website uses no profiling cookies and no advertising tracking tools.',
p10:'Booking terms',
p11:'A request sent from the website is not a confirmed booking: we reply with availability and the total price, and the booking is completed with our confirmation. Prices, minimum stay, check-in and check-out times and cancellation terms are those shown on the main page and in our reply.',
p12:'Your rights',
p13:'You can ask us at any time to see, correct or delete your data. Write to us at <a href="#" onclick="openContact(\'email\',\'\');return false;">Marcofazzini [at] me.com</a>: we will reply as soon as possible.',
p14:'<b>Villa Carino</b><br>Casargo (LC), Valsassina<br>Email: <a href="#" onclick="openContact(\'email\',\'\');return false;">Marcofazzini [at] me.com</a><br>WhatsApp: <a href="#" onclick="openContact(\'whatsapp\',WAQ.info);return false;">347 579 ••16</a><br>Phone: <a href="#" onclick="openContact(\'tel\',\'\');return false;">347 579 ••16</a><noscript><br>To contact us, enable JavaScript or message us on Instagram @fazzini84.</noscript>',
p15:'The details you send us are used only to reply to your booking request.'
},
es:{
k1:'<b>Villa Carino</b><small>CASARGO · VALSASSINA · LAGO DE COMO</small>',
k3:'La casa',k4:'El territorio',k5:'Experiencias',k6:'Giumello',k7:'Reservar',
k8:'Casargo · Alta Valsassina · Lago de Como',
k9:'Villa Carino, tu refugio en Valsassina.',
k10:'Por la mañana en las pistas o en los senderos, por la tarde en el Lago de Como. Montaña de verdad, el lago a un paso, en cada estación.',
k11:'Pide disponibilidad',k12:'Escríbenos por WhatsApp',
k14:'de altitud',k16:'del Lago de Como',k18:'del teleférico al Pian delle Betulle',k19:'4 estaciones',k20:'de naturaleza y relax',
k21:'La casa',k22:'Todo lo necesario para sentirse como en casa. Las fotos de los ambientes llegan pronto.',
k23:'Plazas',k24:'Por completar',k25:'Dormitorios y baños',k26:'Por completar',k27:'Cocina',k28:'Por completar',k29:'Servicios',k30:'Por completar (Wi-Fi, aparcamiento, calefacción…)',
k31:'🌱 Nuestro huerto',k32:'En la casa está nuestro huerto: cuando hay, puedes comprar los productos de temporada recién recogidos.',
k33:'🍷 Bodega y terraza',k34:'En la bodega encontrarás nuestros embutidos y quesos: perfectos para un aperitivo en la terraza al atardecer.',
k35:'Por noche',k36:'Por completar',k37:'Por semana',k38:'Por completar',k39:'Estancia mínima',k40:'Por completar',
k41:'Reservando desde aquí hablas directamente con nosotros, sin intermediarios: te confirmamos disponibilidad y precio total antes de cualquier compromiso.',
k42:'Por la mañana en lo alto, por la tarde en el Lago de Como.',
k43:'El territorio',k44:'Casargo está en Alta Valsassina, a 800 metros bajo el Monte Legnone.',
k45:'<span>Teleférico al Pian delle Betulle (Margno)</span><b>5 min</b>',
k46:'<span>Alpe di Paglio · Premana</span><b>unos 10 min</b>',
k47:'<span>Alpe Giumello (vista al lago)</span><b>unos 15 min · 9 km</b>',
k48:'<span>Bellano y Lago de Como (estación para Milán)</span><b>unos 20 min · 13 km</b>',
k49:'<span>Piani di Bobbio (esquí) · Varenna</span><b>unos 30 min · unos 25 min</b>',
k50:'<span>Lecco · Aeropuerto de Bérgamo Orio al Serio</span><b>unos 30 min · aprox. 1 h 10</b>',
k51:'Villa Carino está en <b>Via Roma 33, 23831 Casargo (LC)</b>. Tiempos aproximados en coche. <a href="https://www.google.com/maps/search/?api=1&amp;query=Via+Roma+33+23831+Casargo+LC" target="_blank" rel="noopener">Abre la dirección en Google Maps</a>.',
k52:'Experiencias',
k53:'🎿 Nieve y adrenalina',
k54:'A menos de media hora (22 km), los <b>Piani di Bobbio</b>: este año la <b>nueva telecabina desde Barzio</b> (cabinas de 10 plazas, casi el doble de capacidad: menos colas y subida en 7 minutos), <b>35 km de pistas</b> conectadas con Valtorta, snowpark y 12 km de esquí de fondo. <a href="https://www.pianidibobbio.com/" target="_blank" rel="noopener">Bobbio Ski Area</a>',
k55:'🚡 Teleférico del Pian delle Betulle',
k56:'Desde Margno, a solo <b>5 minutos de casa</b>, el teleférico sube a unos 1.500 metros. En el <b>Monte Cimone</b> se esquía en ambas vertientes: en el <b>Pian delle Betulle</b> el telesilla sube a 1.750 metros, con pistas para todos los niveles (la negra Morosoi para expertos); hacia el <b>Alpe di Paglio</b> ITAV está completando el nuevo telesilla, y mientras tanto hay cintas para principiantes y trineos. En verano, prados y senderos. Y para quien no esquía: <b>raquetas de nieve</b> entre Paglio y Betulle, entre bosques de alerces y vistas al lago, también con niños. <a href="https://www.amicidelpiandellebetulle.org/" target="_blank" rel="noopener">Descubre el Pian delle Betulle</a> · <a href="https://altavalsassina.it/" target="_blank" rel="noopener">Alta Valsassina ITAV</a>',
k57:'🌲 Parque de Aventura del Pian delle Betulle',
k58:'En el Pian delle Betulle, circuitos suspendidos entre los árboles para niños, jóvenes y adultos, con equipo de seguridad y briefing incluidos: <b>Baby</b> 3–6 años (10 €/hora), <b>Aria &amp; Brezza</b> 7–13 años (19 €/2 horas), <b>Master</b> con Aria, Brezza y Vento (30 €/3 horas) y <b>Adrenalina "Tornado &amp; Tifone"</b> desde los 14 años (28 €/2 horas). Abierto de junio a septiembre los fines de semana, todos los días en julio y agosto. Perfecto para las familias que se alojan con nosotros. <a href="https://altavalsassina.it/parco-avventura/" target="_blank" rel="noopener">Descubre el Parque de Aventura</a>',
k59:'🚵 Rutas guiadas y e-bikes',
k60:'Con <b>Alta Valsassina ITAV</b> alquilas la e-bike en el <b>Alpe di Paglio</b> o en el teleférico de Margno y sales en altura: rutas guiadas con instructor certificado para grupos pequeños (4–6 personas), hasta el <b>Pian delle Betulle</b>, el <b>Alpe Ortighera</b> y el <b>Refugio Ombrega</b> — también con el paquete "All Experiences Tour" con almuerzo en el refugio — y hacia el <b>Alpe Giumello</b>. Reserva en línea en su web. Y con <b>Tre Signori Tours</b> de Premana: Alpe Giumello, Val Biandino, Via del Ferro. <a href="https://altavalsassina.it/" target="_blank" rel="noopener">Alta Valsassina ITAV</a> · <a href="https://tresignoritours.com/e-bike-tours-guidati/" target="_blank" rel="noopener">Tre Signori Tours</a>',
k61:'🧀 Sabores del valle',
k62:'Para la compra típica: el <b>Brental Mountain Market</b> en Margno (5 minutos, cerca del teleférico) con quesos locales, embutidos, miel y caviadini. Y en casa, en la bodega, nuestros embutidos y quesos para el aperitivo en la terraza. Los famosos quesos de Valsassina se compran en <b>Da Carozzi</b> en Pasturo (unos 20 minutos, quesería con cocina), en <b>Ciresa</b> en Introbio (unos 15 minutos, Taleggio y Gorgonzola desde 1927) y en <b>Gusto Valsassina</b> en Introbio (también tienda en línea). Y en los pueblos: <b>Premana</b>, con sus históricas cuchillerías, sus pastos alpinos y las veladas tranquilas en el pueblo. <a href="https://m.facebook.com/brentalmarket" target="_blank" rel="noopener">Brental</a> · <a href="https://www.dacarozzi.it/" target="_blank" rel="noopener">Da Carozzi</a> · <a href="https://www.ciresa.it/it/" target="_blank" rel="noopener">Ciresa</a> · <a href="https://www.gustovalsassina.it/" target="_blank" rel="noopener">Gusto Valsassina</a>',
k63:'🌿 Relax entre lago y montes',
k64:'La primera alternativa a las pistas: a unos 20 minutos, <b>Bellano</b> y su <b>Orrido</b>: en invierno la garganta se ilumina con el <b>Orrido Ice Christmas</b> (del 28 de noviembre al 28 de febrero), entre cascadas, pasarelas suspendidas y escenografías de hielo. Y el lago en temporada baja, sin multitudes: el paseo de <b>Varenna</b> y los pueblos del Lario con la luz del invierno. <a href="https://www.orridobellano.eu/it/orrido-di-bellano/" target="_blank" rel="noopener">Orrido di Bellano</a>',
k140:'A unos 20 minutos, el <b>Lago de Como</b>: el <b>paseo florido de Varenna</b> entre casas de colores y heladerías, el ferry a Bellagio y Menaggio y el <b>Orrido di Bellano</b>, fresco refugio entre cascadas y pasarelas suspendidas. Para los deportistas, el alto lago es el reino del viento: <b>kitesurf, windsurf y wingfoil en Colico</b> (la Breva sopla regular de marzo a octubre; escuelas, cursos y alquiler en el Lido), <b>vela en Dervio y Bellano</b>, SUP, kayak, esquí náutico y wakeboard. <a href="https://visitcolico.it/sport-e-divertimento/kitesurf-a-colico/" target="_blank" rel="noopener">Kitesurf en Colico</a> · <a href="https://www.centroveladervio.it/" target="_blank" rel="noopener">Centro Vela Dervio</a> · <a href="https://www.orridobellano.eu/it/orrido-di-bellano/" target="_blank" rel="noopener">Orrido di Bellano</a>',
k141:'🛠️ <b>Próxima apertura</b> — estamos preparando la casa para recibiros: Villa Carino abrirá pronto sus puertas. Mientras tanto, descubrid el territorio y escribidnos por WhatsApp para más información.',
k142:'<b>El Ponte dei Minatori en Valvarrone</b> — a unos 25 minutos de casa, entre Tremenico y Lentrèe: 450 metros de pasarela suspendida a 204 metros sobre el torrente Varrone, el puente peatonal suspendido más alto de Europa, nacido de la historia de las minas de feldespato. Vistas impresionantes del Monte Legnone y del Lago de Como; entradas en el lugar (general 15 €, niños de 6 a 14 años 12 €, menores de 5 gratis). <a href="https://www.pontedeiminatori.it/" target="_blank" rel="noopener">Ponte dei Minatori</a>.<img class="todo-photo" src="https://www.in-lombardia.it/sites/default/files/styles/hero_full_w/public/offerta/images/428027/232020/Valvarrone_Tremenico_PonteDeiMinatori4.jpg?itok=r-cA4eZB" alt="Visitantes en el Ponte dei Minatori, suspendido sobre Valvarrone hacia el pueblo de Lentrèe" loading="lazy"><small>Foto: in-Lombardia</small>',k143:'🌉 El Ponte dei Minatori (Puente de los Mineros)',k144:'A unos 25 minutos de casa, entre Tremenico y Lentrèe: 450 metros de pasarela suspendida a 204 metros sobre el torrente Varrone, el puente peatonal suspendido más alto de Europa, nacido de la historia de las minas de feldespato. Vistas impresionantes del Monte Legnone y del Lago de Como; entradas en el lugar (general 15 €, niños de 6 a 14 años 12 €, menores de 5 gratis). <a href="https://www.pontedeiminatori.it/" target="_blank" rel="noopener">Ponte dei Minatori</a>.<img class="todo-photo" src="https://www.in-lombardia.it/sites/default/files/styles/hero_full_w/public/offerta/images/428027/232020/Valvarrone_Tremenico_PonteDeiMinatori4.jpg?itok=r-cA4eZB" alt="Visitantes en el Ponte dei Minatori, suspendido sobre Valvarrone hacia el pueblo de Lentrèe" loading="lazy"><small>Foto: in-Lombardia</small>',k145:'⛰️ Las grandes cumbres',k146:'Para excursionistas entrenados: el <b>Legnone</b> (2.609 m) desde Pagnona y Roccoli Lorla, y la <b>Grigna</b> (Grignone, 2.410 m) hasta el Refugio Brioschi: jornadas completas entre crestas y vistas al lago. Itinerarios, tiempos y dificultad en la sección <a href="#escursioni">Excursiones que no hay que perderse</a>.',
k65:'<b>Esquí en los Piani di Bobbio</b> — menos de media hora y la nueva telecabina desde Barzio: cabinas de 10 plazas, menos colas, 35 km de pistas, snowpark y fondo. El dominio esquiable más grande de la zona.',
k66:'<b>Esquí en el Monte Cimone desde el Pian delle Betulle</b> — teleférico desde Margno (5 minutos de casa) y telesilla hasta 1.750 metros: pistas para todos los niveles y la negra Morosoi para expertos.',
k67:'<b>Alpe di Paglio con los niños</b> — cintas para principiantes y trineos, a 10 minutos de casa; ITAV está completando el nuevo telesilla que conectará Paglio con la cima, para esquiar en ambas vertientes del Cimone.',
k68:'<b>Raquetas entre Paglio y Betulle</b> — bosques de alerces y vistas al lago, también con niños.',
k69:'<b>Disfrutar el lago en temporada baja</b> — Bellano y Varenna sin multitudes y el Orrido di Bellano iluminado por Navidad; por la noche, los embutidos y quesos de nuestra bodega.',
k70:'<b>Mañana en el lago</b> — Bellano con su Orrido, el paseo florido de Varenna y el ferry a Bellagio y Menaggio; para los deportistas, kitesurf y windsurf en Colico con la Breva de la tarde.',
k71:'<b>Tarde en altura</b> — senderos y refugios en los Piani di Bobbio, entre las Grigne y los Piani dei Resinelli.',
k72:'<b>Alpe Giumello</b> — terraza sobre el Lago de Como, a 15 minutos: el <b>tubing</b> en flotadores, el <b>Banco Gigante</b> del Alpe Chiaro para la foto con vistas al Lago de Como, la Grigna y el Monte Rosa, el parque infantil, los senderos panorámicos y el parapente para los valientes. <a href="https://www.alpegiumello.it/la-panchina-gigante/" target="_blank" rel="noopener">El banco gigante</a>.',
k73:'<b>Pian delle Betulle y Alpe di Paglio</b> — paseos entre prados y bosques hasta los refugios Ombrega y Santa Rita; para los más entrenados, la Val Biandino, el Pizzo dei Tre Signori y los alpages de Premana.',
k74:'<b>Pueblos y sabores</b> — Premana, quesos de pasto y tardes tranquilas en el pueblo.',
k75:'Usa el botón ❄️/☀️ de arriba para ver la otra estación.',
k76:'Alpe Giumello',k77:'Nuestra terraza sobre el Lago de Como, a 15 minutos de casa',
k78:'Se llega en coche hasta más de 1.500 metros, con aparcamiento en la cima: prados, aire puro y un panorama que en los días despejados llega hasta el Cervino y el Monte Rosa. El alpe lo cuidan la Asociación Alpe Giumello y los Amigos de Giumello.',
k79:'🛟 Tubing',
k80:'El descenso en flotadores, activo todo el año incluso sin nieve: diversión segura para niños, jóvenes y adultos. Tarifas: 1 descenso 2 €, 3 descensos 5 €, 7 descensos 10 €, 10 descensos 15 €. <a href="https://www.alpegiumello.it/tubing/" target="_blank" rel="noopener">El tubing de Giumello</a>',
k81:'🪑 Banco Gigante',
k82:'La Big Bench #223 del Alpe Chiaro, roja y blanca: un paseo fácil desde el aparcamiento para sentarse con las piernas colgando frente al Lago de Como, la Grigna y el Monte Rosa. La foto para llevarse a casa. <a href="https://www.alpegiumello.it/la-panchina-gigante/" target="_blank" rel="noopener">El banco gigante</a>',
k83:'🌳 Parque infantil y senderos',
k84:'Un parque infantil de madera entre los prados para los más pequeños y senderos panorámicos para todos: el Anillo del Monte Muggio (7,8 km) y el Sendero a la Cruz. <a href="https://www.alpegiumello.it/sentieri/" target="_blank" rel="noopener">Senderos de Giumello</a>',
k85:'🍽️ Refugios y parapente',
k86:'Para comer en altura: Refugio Shambalà, Ristoro Genio y Capanna Vittoria, con platos locales y terrazas sobre el lago. Y para los valientes, vuelos en parapente sobre el Lago de Como. <a href="https://www.alpegiumello.it/" target="_blank" rel="noopener">Alpe Giumello</a>',
k87:'Reservar',k88:'Dinos cuándo te gustaría venir: te respondemos con disponibilidad y precio total.',
k89:'Preguntas rápidas:',k90:'Disponibilidad y precios',k91:'Qué incluye',k92:'Cómo llegar',
k93:'Enviar solicitud por WhatsApp',k94:'Enviar solicitud por correo',
k95:'¿Cómo reservo?',k96:'Completa el formulario o escríbenos por WhatsApp: te respondemos con disponibilidad y precio total. La reserva se confirma solo tras nuestro ok.',
k97:'¿Cómo llego a Casargo?',k98:'En coche desde Lecco (unos 30 minutos) subiendo por Valsassina, o desde la SS36 con salida en Bellano y luego hacia Taceno. La estación más cercana es Bellano, con trenes directos a Milán.',
k99:'¿Horarios de llegada y salida, mascotas, normas?',k100:'La entrada, la salida y las normas de la casa las acordamos juntos al reservar: cuéntanos tus necesidades en el formulario.',
k106:'<b>Villa Carino</b><br>Casargo (LC), Valsassina<br>Correo: <a href="#" onclick="openContact(\'email\',\'\');return false;">Marcofazzini [at] me.com</a><br>WhatsApp: <a href="#" onclick="openContact(\'whatsapp\',WAQ.info);return false;">347 579 ••16</a><br>Teléfono: <a href="#" onclick="openContact(\'tel\',\'\');return false;">347 579 ••16</a><noscript><br>Para contactarnos activa JavaScript o escríbenos en Instagram @fazzini84.</noscript>',
k107:'Los datos que nos envías sirven solo para responder a tu solicitud de reserva. <a href="privacy.html">Privacidad y condiciones</a>.<br>Fotos del territorio: Wikimedia Commons (licencias libres) y Alta Valsassina ITAV (altavalsassina.it). Las fotos de la casa llegan pronto.',
k108:'Foto próximamente',
k109:'Nombre',k110:'Teléfono',k111:'Llegada',k112:'Salida',k113:'Huéspedes',k114:'Notas',
k115:'Necesidades especiales, mascotas, horarios…',
k116:'🍽️ Refugios y buena comida',

k118:'🏔️ Alpe Giumello: refugios y buena comida',
k119:'A 15 minutos de casa, en coche hasta más de 1.500 metros: en invierno, Giumello es el lugar ideal para una pausa deliciosa con vistas al lago. El <b>Refugio Shambalà</b>, el <b>Ristoro Genio</b> y la <b>Capanna Vittoria</b> sirven platos calientes de la tradición de Valsassina: tras una ruta con raquetas entre Paglio y Betulle o un día de esquí en Bobbio, aquí se recupera energía con calma, entre la nieve y el panorama del Lago de Como. <a href="https://www.alpegiumello.it/" target="_blank" rel="noopener">Alpe Giumello</a> · <a href="https://www.rifugioshambala.it/alpe-giumello/" target="_blank" rel="noopener">Refugio Shambalà</a>',
k120:'🏔️ Alpe Giumello',
k121:'Nuestra terraza sobre el Lago de Como, a 15 minutos de casa: se llega en coche hasta más de 1.500 metros, con aparcamiento en la cima. <b>Tubing</b> en flotadores (1 descenso 2 €, 3 descensos 5 €, 7 descensos 10 €, 10 descensos 15 €), el <b>Banco Gigante</b> del Alpe Chiaro para la foto con vistas al lago, la Grigna y el Monte Rosa, un <b>parque infantil</b> de madera para los más pequeños, senderos panorámicos (Anillo del Monte Muggio, 7,8 km), los <b>refugios</b> Shambalà, Genio y Capanna Vittoria y, para los valientes, vuelos en <b>parapente</b> sobre el Lago de Como. <a href="https://www.alpegiumello.it/" target="_blank" rel="noopener">Alpe Giumello</a> · <a href="https://www.alpegiumello.it/tubing/" target="_blank" rel="noopener">El tubing</a> · <a href="https://www.alpegiumello.it/la-panchina-gigante/" target="_blank" rel="noopener">El banco gigante</a>',

k130:'Excursiones que no hay que perderse',k131:'Las caminatas más bonitas del verano, de los refugios a las grandes cimas',k139:'Excursiones',
k132:'<b>Monte Legnone (2.609 m) desde Roccoli Lorla</b> — la cima más alta de la provincia de Lecco. Desde Pagnona se sube en coche a Tremenico y a los Roccoli Lorla (1.463 m), y luego la vía normal por Alpe Agrogno, Porta dei Merli y Bivacco Silvestri: unas 3 horas y media de subida, 1.200 metros de desnivel, tramos equipados. Panorama del Monviso al Ortles. <a href="https://lucagherardi.com/monte-legnone/" target="_blank" rel="noopener">Ruta al Legnone</a>',
k133:'<b>Grigna — Grignone (2.410 m) y Refugio Brioschi</b> — la montaña símbolo de Lecco. Via della Ganda desde el Alpe Cainallo (Esino Lario): Refugio Bogani y luego la cresta equipada hasta el Refugio Brioschi en la cima, unas 3 horas. Desde Valsassina también se sube desde Pasturo, por el Refugio Pialeral. <a href="https://www.trekkinglecco.com/sentiero-grignone-cainallo-via-ganda/" target="_blank" rel="noopener">Grignone desde Cainallo</a>',
k134:'<b>Del Pian delle Betulle al Refugio Santa Rita</b> — con el teleférico desde Margno (5 minutos de casa) se parte en altura a 1.500 metros: el sendero de cresta entre Val Biandino y Val Varrone lleva al Refugio Santa Rita (1.988 m) en unas 3 horas y media, a los pies del Pizzo dei Tre Signori, entre alpages y vistas al lago. <a href="https://www.amicidelpiandellebetulle.org/cosa-fare/nella-bella-stagione" target="_blank" rel="noopener">Excursiones en Betulle</a>',
k135:'<b>Val Biandino y Pizzo dei Tre Signori (2.554 m)</b> — el valle de los refugios (Madonna della Neve, Tavecchia, Grassi) y la gran cima en el límite entre Lecco, Bérgamo y Sondrio: desde Introbio o desde Premana por la Val Varrone y sus alpages. Jornada completa para excursionistas entrenados.',
k136:'<b>Del Alpe di Paglio al Refugio Ombrega</b> — la caminata clásica de la Alta Valsassina: desde el Alpe di Paglio se sube al Pian delle Betulle y se sigue entre prados y alerces por el Alpe Ortighera y el Larice Bruciato hasta el Refugio Ombrega, unas 2 horas de camino fácil, perfecto también en e-bike con comida en el refugio. <a href="https://altavalsassina.it/" target="_blank" rel="noopener">Alta Valsassina ITAV</a>',
k137:'<b>El Haya del Piancone desde Premana</b> — el haya más antigua de Italia: unos 600 años, 28 metros de altura y más de 9 metros de circunferencia, en la Val Piancone sobre Casargo. Desde Via Giabbio (Premana) se sube al <b>Refugio Ariaal</b> (mulattiera 1 hora y 15, sendero naturalístico 1 hora y 45 o pista 2 horas; parada recomendada en el refugio), y luego el tramo final técnico con cadenas hasta la gran haya: unas 2 horas y media en total, prudencia al final. Un monumento natural para abrazar: hacen falta cuatro personas para rodearlo. <a href="https://www.rifugioarial.it/" target="_blank" rel="noopener">Refugio Ariaal</a> · <a href="https://www.comune.casargo.lc.it/Servizi/Alberi-Monumentali" target="_blank" rel="noopener">Árboles monumentales de Casargo</a>',
k138:'Para las cimas hacen falta botas, agua y previsión consultada: las excursiones exigentes son para caminantes entrenados. Para salidas guiadas y e-bikes: <a href="https://altavalsassina.it/" target="_blank" rel="noopener">Alta Valsassina ITAV</a> y <a href="https://tresignoritours.com/e-bike-tours-guidati/" target="_blank" rel="noopener">Tre Signori Tours</a> de Premana.',
k127:'⛰️ Las grandes cimas: Legnone y Grigna',
k128:'Para excursionistas entrenados, las dos cimas símbolo de las montañas de Lecco. El <b>Monte Legnone</b> (2.609 metros, la cima más alta de la provincia): se sube desde <b>Pagnona</b> hacia Tremenico hasta los <b>Roccoli Lorla</b> (1.463 metros), y luego la vía normal por Alpe Agrogno, Porta dei Merli y Bivacco Silvestri — unas 3 horas y media de subida, con tramos equipados y panorama del Monviso al Ortles. La <b>Grigna</b> (Grignone, 2.410 metros): desde Valsassina se sube desde <b>Pasturo</b> hacia el Refugio Pialeral, o desde el Alpe Cainallo por la <b>Via della Ganda</b> (Refugio Bogani, unas 3 horas) hasta el <b>Refugio Brioschi</b> en la cima. Excursiones exigentes: botas, agua y previsión consultada. <a href="https://www.trekkinglecco.com/sentiero-grignone-cainallo-via-ganda/" target="_blank" rel="noopener">Grignone desde Cainallo</a> · <a href="https://lucagherardi.com/monte-legnone/" target="_blank" rel="noopener">Legnone desde Roccoli Lorla</a>',
k129:'<b>Las grandes cimas</b> — el Legnone desde Pagnona y Roccoli Lorla, la Grigna hasta el Refugio Brioschi: jornadas completas para excursionistas entrenados.',
k125:'🏔️ Piani di Bobbio en verano',
k126:'A menos de media hora de casa (22 km), la nueva <b>telecabina desde Barzio</b> sube en pocos minutos a los <b>Piani di Bobbio</b> (unos 1.660 metros): en verano la cuenca se convierte en un gran parque natural. Paseos para todos hasta el <b>Refugio Lecco</b> (45 minutos) y el anillo de los <b>Campelli</b>, senderos para los más entrenados hacia el Pizzo dei Tre Signori, <b>MTB y e-bikes</b> con bike park, escalada en las paredes del Zuccone Campelli y un área de juegos para niños en la estación superior. Y en los refugios — Lecco, Gran Baita, Ratti Cassin — polenta taragna, scapinasc y quesos de alpe. Y para otra tarde en altura, los <b>Piani dei Resinelli</b> bajo las Grigne. <a href="https://www.pianidibobbio.com/" target="_blank" rel="noopener">Bobbio Ski Area</a> · <a href="https://leccotourism.it/piani-di-bobbio/" target="_blank" rel="noopener">Piani di Bobbio en verano</a>',
k123:'🥾 Pian delle Betulle: paseos y excursiones',
k124:'En verano, el teleférico desde Margno (<b>5 minutos de casa</b>) sube a unos 1.500 metros entre prados y bosques de alerces. Paseos fáciles a los <b>alpages</b> Ortighera y Oro y al <b>Larice Bruciato</b>; excursiones a los refugios: el <b>Refugio Ombrega</b> (aprox. 1 hora y 45) y el <b>Refugio Santa Rita</b> (1.988 metros, unas 3 horas y media por la cresta panorámica entre Val Biandino y Val Varrone). Para los más entrenados: la <b>Val Biandino</b> y la cima del <b>Pizzo dei Tre Signori</b> (2.554 metros), y los <b>alpages de Premana</b> — Forni, Caprecolo, Barconcelli — donde en algunos aún se hace queso. <a href="https://www.amicidelpiandellebetulle.org/cosa-fare/nella-bella-stagione" target="_blank" rel="noopener">Excursiones en el Pian delle Betulle</a> · <a href="https://altavalsassina.it/" target="_blank" rel="noopener">Alta Valsassina ITAV</a>',
k122:'<b>Almuerzo en los refugios de Giumello</b> — a 15 minutos, en coche hasta la cima: platos calientes de la tradición y vistas al lago desde el Refugio Shambalà, el Ristoro Genio y la Capanna Vittoria.',
k117:'En invierno, Giumello es el lugar ideal para una pausa deliciosa con vistas al lago: el <b>Refugio Shambalà</b>, el <b>Ristoro Genio</b> y la <b>Capanna Vittoria</b> sirven platos calientes de la tradición de Valsassina. Tras una ruta con raquetas entre Paglio y Betulle o un día de esquí en Bobbio, aquí se recupera energía con calma, entre la nieve y el panorama del Lago de Como. <a href="https://www.alpegiumello.it/" target="_blank" rel="noopener">Alpe Giumello</a> · <a href="https://www.rifugioshambala.it/alpe-giumello/" target="_blank" rel="noopener">Refugio Shambalà</a>',
p1:'VALSASSINA · LAGO DE COMO',p2:'Volver a la página principal',p3:'Privacidad y condiciones',p4:'Quiénes somos',
p5:'Villa Carino, Casargo (LC), Valsassina. Para cualquier pregunta sobre tus datos, escríbenos a <a href="#" onclick="openContact(\'email\',\'\');return false;">Marcofazzini [at] me.com</a> o por WhatsApp al <a href="#" onclick="openContact(\'whatsapp\',\'\');return false;">347 579 ••16</a>.',
p6:'Qué datos recogemos',
p7:'Cuando envías una solicitud de reserva, los datos que introduces (nombre, teléfono, fechas, huéspedes, notas) se usan solo para responderte y gestionar la reserva. La solicitud parte de tu aplicación de correo o de WhatsApp: este sitio no tiene un servidor que almacene tus datos.',
p8:'Cookies',p9:'Este sitio no usa cookies de perfilado ni herramientas de seguimiento publicitario.',
p10:'Condiciones de reserva',
p11:'La solicitud enviada desde el sitio no es una reserva confirmada: te respondemos con disponibilidad y precio total, y la reserva se concluye con nuestra confirmación. Precios, estancia mínima, horarios de entrada y salida y condiciones de cancelación son los indicados en la página principal y en nuestra respuesta.',
p12:'Tus derechos',
p13:'Puedes pedirnos en cualquier momento ver, corregir o cancelar tus datos. Escríbenos a <a href="#" onclick="openContact(\'email\',\'\');return false;">Marcofazzini [at] me.com</a>: te respondemos lo antes posible.',
p14:'<b>Villa Carino</b><br>Casargo (LC), Valsassina<br>Correo: <a href="#" onclick="openContact(\'email\',\'\');return false;">Marcofazzini [at] me.com</a><br>WhatsApp: <a href="#" onclick="openContact(\'whatsapp\',WAQ.info);return false;">347 579 ••16</a><br>Teléfono: <a href="#" onclick="openContact(\'tel\',\'\');return false;">347 579 ••16</a><noscript><br>Para contactarnos activa JavaScript o escríbenos en Instagram @fazzini84.</noscript>',
p15:'Los datos que nos envías sirven solo para responder a tu solicitud de reserva.'
}};
