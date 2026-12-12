const images=['rw-jelena-bar-v097.webp','RED_WITCH_Hintergrund_Barwagen.webp','rw-real-cocktail-atmosphere-087.webp','rw-jelena-event-v097.webp','rw-concept-reflektoren-entfernt-v095.webp','rw-winter-wedding.webp','rw-winter-private.webp','rw-winter-corporate.webp','signature.png','klassiker.png','rw-hero-cocktail-v0107.webp']
const alt=['Jelena mixt einen Cocktail','Barwagen bei Nacht','Cocktails im Kerzenschein','Jelena Vorburger','Mobile Bar unter Lichterketten','Festtafel','Private Feier','Firmenapéro','Signature Drinks','Limetten und Minze','Jelena schenkt ein']
const photo=i=>`<img src="img/${images[i]}" alt="${alt[i]}">`
const pages={
jelena:['Wer bin ich?',3,'Jelena Vorburger','Seit meinem 15. Lebensjahr arbeite ich in der Gastronomie. Am liebsten erlebe ich den Moment, in dem die ersten Gäste miteinander ins Gespräch kommen und aus vielen kleinen Gruppen eine Feier wird.','Als Geschäftsführerin der Red Witch GmbH in Basel begleite ich dich von deiner ersten Idee bis zum Anlass. Gemeinsam entscheiden wir, welche Aufgaben ich dir abnehme.'],
events:['Eventmanagement',5,'Planung & Beratung','Du möchtest deine Hochzeit selbst gestalten und brauchst Unterstützung beim Ablauf? Oder suchst du jemanden, der deinen Firmenapéro organisiert und vor Ort begleitet?','Wir besprechen Ort, Gästezahl und deine Vorstellungen. Daraus entwickeln wir ein Konzept und legen fest, welche Teile der Planung und Umsetzung ich übernehme. Auch ohne Barwagen.'],
bar:['Mein Barwagen',4,'In der ganzen Schweiz unterwegs','Unter den Lichtern des Barwagens treffen sich deine Gäste zum ersten Apéro. Hier mixen wir die Drinks direkt vor ihren Augen.','Ich komme mit dem Barwagen an deinen Wunschort in der Schweiz. Die Fahrtkosten berechne ich je nach Veranstaltungsort und führe sie in deiner Offerte separat auf. Sag mir, wo du feierst und wie viele Gäste du erwartest. Dann besprechen wir den Platz für den Wagen und stellen deine Getränkekarte zusammen.'],
drinks:['Getränkewelt',2,'Das Barkonzept','Für den Empfang ein leichter Longdrink, später ein Signature Cocktail oder eine alkoholfreie Kreation. Wir stimmen die Auswahl auf deine Gäste und den Ablauf des Abends ab.','Im Winter duftet es am Wagen nach Glühwein und Punsch. Für Weihnachtsmärkte und Winterfeste sind nach Absprache auch Crêpes möglich.'],
galerie:['Fotogalerie',0,'Impressionen'],
idee:['Philosophie',6,'Persönliche Gastfreundschaft','Woran erinnerst du dich nach einer Feier? Vielleicht an das Gespräch am Tresen, für das du endlich Zeit hattest.','Genau diesen Freiraum möchte ich dir als Gastgeberin oder Gastgeber geben. Wir planen im Voraus, was dir wichtig ist. Während du mit deinen Gästen anstösst, kümmern wir uns um die vereinbarten Details.'],
fest:['Anlässe',7,'Privat & öffentlich','Ein Geburtstagsfest im kleinen Kreis, eine Hochzeit mit langer Tafel oder ein Apéro mit dem ganzen Team. Die Zahl deiner Gäste und die Art, wie du feiern möchtest, bestimmen unseren Rahmen.','Auch für Stadtfeste und Weihnachtsmärkte planen wir ein saisonales Angebot. Nenne uns dafür den Standort und die geplanten Einsatzzeiten.']}
const main=document.querySelector('main'),dialog=document.querySelector('dialog'),menu=document.querySelector('#menu')
const cta='<a class="cta" href="#anfrage">Dein Anlass beginnt hier. <span>⟶</span></a>'
const back='<a class="label" href="#welt">←　Die Welt von RED WITCH</a>'
let slide=0
function change(n){
slide=(slide+n+3)%3
document.querySelector('.scene').innerHTML=photo(slide)
document.querySelector('output').textContent='0'+(slide+1)
}
function toggle(b){document.body.classList.toggle('open',b);menu.setAttribute('aria-expanded',b)}
menu.onclick=()=>toggle(!document.body.classList.contains('open'))
document.querySelector('header').onclick=e=>{if(e.target.closest('a'))toggle(false)}
dialog.onclick=()=>dialog.close()
function render(){
toggle(false);dialog.close()
const key=location.hash.slice(1),p=pages[key]
document.title='RED WITCH · '+(p?.[0]||({kontakt:'Kontakt',welt:'Entdecken',anfrage:'Dein Anlass'})[key]||'Eventmanagement & Mobile Bar')
document.body.classList.toggle('home',!p&&!['welt','anfrage','kontakt'].includes(key))
if(key==='welt')main.innerHTML=`<h1>Die Welt von <em>RED WITCH</em></h1><section>${Object.entries(pages).map(([k,[title,i]])=>`<a href="#${k}">${photo(i)}<strong>${title} →</strong></a>`).join('')}</section>`
else if(key==='kontakt')main.innerHTML=`<article class="contact">${photo(3)}<div><h1>Kontakt</h1><em>Jelena Vorburger</em><p>Red Witch GmbH<br>Güterstrasse 311 · 4053 Basel</p><address><a href="mailto:office@redwitch.ch">office@redwitch.ch</a><a href="tel:+41799384150">+41 79 938 41 50</a></address></div></article>`
else if(key==='anfrage')main.innerHTML=`<article>${photo(1)}<div>${back}<h1>Dein <em>Anlass.</em></h1><p>Demonstration · Es werden keine Daten übermittelt und keine Buchungen vorgenommen.</p><form onsubmit="return false"><label>Name<input autocomplete="off"></label><label>E-Mail<input type="email"></label><label>Datum<input type="date"></label><label>Gäste<input type="number" min="1"></label><label>Ort und Wünsche<textarea></textarea></label><button type="button" class="cta" onclick="this.textContent='Demo · Nichts versendet'">Anfrage simulieren ⟶</button></form></div></article>`
else if(key==='galerie')main.innerHTML=back+`<h1>Fotogalerie</h1><p>Die Bilder dienen zur Inspiration. Aufnahmen vergangener Veranstaltungen folgen nach Freigabe.</p><section>${[3,4,2,8,0,9,5,6,7,1,10].map(i=>`<button onclick="zoom(${i})">${photo(i)}</button>`).join('')}</section>`
else if(p)main.innerHTML=`<article>${photo(p[1])}<div>${back}<h1>${p[0]}</h1><em>${p[2]}</em><p>${p[3]}</p><p>${p[4]}</p>${cta}</div></article>`
else {main.innerHTML=`<div class="scene"></div><div class="intro"><div class="label">Eventmanagement & Mobile Bar</div><h1 lang="en">Every Event Needs<br><em>a Little Magic.</em></h1>${cta}</div>
<div class="steps"><a href="#events">01 <b>Planen</b></a><i></i><a href="#drinks">02 <b>Geniessen</b></a><i></i><a href="#galerie">03 <b>Erleben</b></a></div>
<div class="controls"><output></output> / 03　<button aria-label="Vorheriges Bild" onclick="change(-1)">←</button> <button aria-label="Nächstes Bild" onclick="change(1)">→</button></div>
<a class="discover" href="#welt">Entdecke die Welt von RED WITCH.　↓</a>`;change(0)}
window.scrollTo(0,0)
}
function zoom(i){dialog.querySelector('img').src='img/'+images[i];dialog.querySelector('img').alt=alt[i];dialog.showModal()}
window.onhashchange=render;render()
