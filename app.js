const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),D=Object.fromEntries(DINOS.map(d=>[d.n,d]));
const komma=v=>String(v).replace(".",",");
const FARBE={"Farmen":"gras","Fliegen und Transport":"eis","Kampf und Boss":"lava","Höhlen":"fels","Wasser":"flach","Support und Zucht":"sand","Schulter und Begleiter":"stroh"};
const farbe=g=>FARBE[g]?`var(--${FARBE[g]})`:"var(--tief)",dunkel=g=>FARBE[g]?"":"dunkel";
const holen=n=>{if(!D[n])throw Error("Unbekannter Dino: "+n);return D[n]};
const bild=(n,k="")=>{const d=holen(n);return d.i?`<img class="kopfbild ${k}" src="img/dinos/${d.i}.png" alt="" loading="lazy">`:""};
const name=n=>(holen(n),`<button class="name" data-dino="${n}">${n}</button>`);
const sattel=d=>d.l?`${d.s}, Level ${d.l}`:d.s;

// Name, Englisch, Karten-Ressource ("" = Karte zeigt die Dinos), Dinos (bester zuerst), Tipp
const RES={
"Grundstoffe":[
["Stein","Stone","","Doedicurus|Ankylosaurus","Liegt überall, darum zeigt die Karte den Doedicurus. Von Hand: Metallaxt."],
["Feuerstein","Flint","","Ankylosaurus","Kommt aus denselben Felsen wie Stein. Von Hand: Metallspitzhacke."],
["Holz","Wood","","Castoroides|Therizinosaur|Mammoth|Thorny Dragon","Jetzt: Mammoth (Sattel 31). Castoroides erst ab 61. Von Hand: Metallaxt."],
["Stroh","Thatch","","Brontosaurus|Megaloceros|Stegosaurus|Therizinosaur","Von Hand: Metallspitzhacke an Bäumen, reicht am Anfang locker."],
["Fasern","Fiber","","Therizinosaur|Moschops|Gigantopithecus","Von Hand: Metallsichel (Metal Sickle, Level 30), sehr stark."],
["Beeren","Berries","","Brontosaurus|Stegosaurus|Triceratops","Euer Triceratops reicht. Narkosebeeren aufheben!"],
["Leder","Hide","","Sabertooth|Direwolf|Therizinosaur","Große Dinos töten und mit dem Sabertooth ernten. Von Hand: Metallaxt."],
["Fleisch und Filet","Raw Meat, Prime","","Carcharodontosaurus|Giganotosaurus|Rex|Spino","Filet gibt es von großen Dinos und verdirbt schnell. Hammelfleisch kommt vom Ovis."]],
"Für Metall, Strom und Flak":[
["Metall","Metal","Metal","Ankylosaurus|Dunkleosteus|Mantis","Ankylosaurus im Ball, Argentavis zum Tragen. Goldglänzende Felsen sind Rich Metal und geben mehr."],
["Reiches Metall","Rich Metal","RichMetal","Ankylosaurus","Hält mehr aus und gibt deutlich mehr."],
["Kristall","Crystal","Crystal","Ankylosaurus|Mantis","Der nächste Punkt ist die einfache Höhle Skellet Canyon. Breite um 20 bis 21, nicht um 18: Dort liegt der Jungle Dungeon."],
["Obsidian","Obsidian","Obsidian","Ankylosaurus|Mantis","Für Polymer. Kleine Mengen in den Höhlen nahe der Bucht, große am Vulkan."],
["Zement","Cementing Paste","BeaverDam","Beelzebufo|Achatina","Am schnellsten: Biberdämme plündern und <b>ganz leeren</b>, sonst wächst keiner nach. Biber werden dabei böse. Sonst im Mörser aus Chitin und Stein."],
["Chitin und Keratin","Chitin, Keratin","","Megatherium|Sabertooth","Insekten (Araneo, Scorpion, Ameisen) und gepanzerte Dinos."],
["Silizium-Perlen","Silica Pearls","Pearls","Anglerfish|Otter","Für Elektronik. Der erste Punkt liegt direkt an Viking Bay unter der Erde, Eingang unter Wasser."],
["Öl","Oil","Oil","Dunkleosteus|Dung Beetle|Basilosaurus","Bequem: Dung Beetles in der Basis. Auf Dauer: Ölpumpe auf eine Ölquelle."],
["Ölquelle","Oil Vein","OilVein","","Hier kommt eine Ölpumpe drauf. Die nächsten liegen im Schnee, warm anziehen."],
["Organisches Polymer","Organic Polymer","Organic_Poly","Pelagornis|Kairuku|Sabertooth|Dire Bear","Ersetzt Polymer, verdirbt aber. Kairuku mit einem Knüppel schlagen."],
["Pelz","Pelt","","Mammoth|Direwolf|Ovis|Megaloceros","Für Pelzkleidung. Felltiere töten und mit Metallaxt oder Sabertooth ernten."]],
"Später und Spezielles":[
["Schwarze Perlen","Black Pearls","Black_Pearl","Eurypterid|Tusoteuthis|Otter","Wenige direkt in Viking Bay unter Wasser. Mehr in der Tiefsee."],
["Honig","Giant Bee Honey","Beehive","Dire Bear","Nur mit dem Dire Bear ernten, der zerstört den Stock nicht."],
["Schwefel","Sulfur","Sulfur","Ankylosaurus|Mantis","Nahe Wyvern-Gebiet, vorsichtig sein."],
["Salz","Raw Salt","Salt","Ankylosaurus|Mantis","Mit Schwefel wird daraus Konservierungssalz."],
["Seltene Blumen","Rare Flowers","RareFlower","Therizinosaur|Moschops","Von Hand essen lockt aggressive Dinos an."],
["Seltene Pilze","Rare Mushrooms","RareMushroom","Therizinosaur|Mammoth","Fast nur in Höhlen. Die großen Vorkommen liegen bei den Carnivorous Caverns, das ist ein Artefakt-Dungeon."],
["Baumsaft","Sap","Sap","Archaeopteryx","Tree Sap Tap an einen großen Baum bauen."],
["Seide","Silk","Silk","Lymantria","Für Wüstenkleidung."],
["Kaktussaft","Cactus Sap","CactusSap","","Wüste. Von Hand."],
["Lehm","Clay","Clay","Doedicurus","Für Lehmbauten in der Wüste."],
["Holzkohle","Charcoal","Charcoal","","Einfacher: Holz im Schmelzofen verbrennen."],
["Gemüse","Wild Crops","WildCrops","","Rockarrot und Co. wachsen wild, gutes Zähmfutter und Samen fürs Beet."],
["Plant Species X","Plant Species X","PlantX","","Samen für die Geschützpflanze."],
["Blaue Gems","Blue Gems","Blue_Gem","Ankylosaurus","Kaltes Gebiet."],
["Wasserquelle","Water Vein","WaterVein","","Hier kommt ein Brunnen drauf."]]};
const RGRUND={"Grundstoffe":"gras","Für Metall, Strom und Flak":"sand","Später und Spezielles":"flach"},R={};
$("#woerter").innerHTML=Object.entries(RES).map(([g,l])=>`<h2>${g}</h2><div class="woerter">${l.map(r=>{R[r[0]]=[...r,RGRUND[g]];return `<button type="button" data-res="${r[0]}">${r[0]}</button>`}).join("")}</div>`).join("");
function buehne(n){
  const [,en,r,c,tipp,grund]=R[n],l=c?c.split("|"):[],b=$("#buehne");
  b.style.setProperty("--grund",`var(--${grund})`);
  b.innerHTML=`${l.length?`<div class="held">${bild(l[0],"gross")}</div>`:""}<div class="text"><h1>${n}</h1><p class="en">${en}</p>${l.length?`<p class="wer">Am besten mit ${name(l[0])}<br>${sattel(D[l[0]])}</p>`:""}<p>${tipp}</p></div>
  <div class="unten">${l.length>1?`<div class="neben">${l.slice(1).map(x=>`<button type="button" data-dino="${x}">${bild(x)}${x}</button>`).join("")}</div>`:""}<button type="button" class="knopf" data-karte="${n}">${r?n:l[0]} auf der Karte</button></div>`;
  $$("#woerter button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.res===n));
}

// Level, Titel, Text, Kopf
const STEPS=[
[20,"Schmelzofen, Werkbank, Mörser","Holz in den Schmelzofen, Metall dazu, Barren raus. Zwei bis drei Öfen sparen viel Warten."],
[24,"Steinbasis mit Betten","Etwa 8 × 8 Fundamente. Betten für beide, Schränke, Futtertrog, Dino-Gehege daneben."],
[31,"Mammoth für Holz",`${name("Mammoth")} lebt im Schnee südlich von euch. Pelzkleidung oder Fackel mitnehmen.`,"Mammoth"],
[34,"Doedicurus und Ankylosaurus",`${name("Doedicurus")} für Stein, ${name("Ankylosaurus")} (Level 36) für Metall. Beide gibt es wenige hundert Meter von Viking Bay.`,"Doedicurus"],
[35,"Flinte und Munition","Longneck Rifle mit Simple Rifle Ammo. Ab Level 62 dazu Tranquilizer Darts, damit fallen große Dinos viel schneller. Bis dahin: Armbrust."],
[45,"Höhlen-Dinos",`${name("Baryonyx")} (49) für Wasser-Höhlen, ${name("Megatherium")} (52) gegen Insekten. Dann der erste Dungeon.`,"Baryonyx"],
[48,"Fabrikator und Strom","Braucht Perlen, Kristall, Zement, Öl und Polymer. Ab dann geht moderne Technik."],
[55,"Starke Schrotflinte","Pump-Action Shotgun für Höhlen und alles, was nah kommt."],
[56,"Flak-Rüstung für beide","Vor jeder Höhle Pflicht. Frisst Metall und Leder: erst Ankylosaurus, dann Flak. Für Schnee Pelz, für Wüste etwas Leichtes."],
[60,"Kühlschrank und Klimaanlage","Fleisch, Kibble und Narkosemittel halten länger. Klimaanlagen (61) brüten Eier aus."],
[61,"Castoroides und Therizinosaur",`${name("Castoroides")} für Holz, ${name("Therizinosaur")} (69) für fast alles Pflanzliche.`,"Castoroides"],
[62,"Argentavis",`${name("Argentavis")} trägt alles und ist die fliegende Werkbank. Zähmen geht schon jetzt, er wartet dann im Ball auf den Sattel.`,"Argentavis"],
[74,"Rex-Zucht",`Zwei gute ${name("Rex")} zähmen und züchten. Bei euren Raten dauert eine Generation keinen Abend.`,"Rex"],
[80,"Industrieschmelze und Chemielabortisch","Verarbeitet riesige Mengen auf einmal. Der Chemielabortisch kommt mit 90."],
[80,"Erste Wyvern",`${name("Lightning Wyvern")} für Schaden, ${name("Fire Wyvern")} als Allrounder. Vorher Milch besorgen: ${name("Bison")} oder Alpha-Wyvern.`,"Lightning Wyvern"],
[90,"Nunatak auf Gamma",`Mit 18 gezüchteten Rexen. <a href="#bosse">So bereitet ihr euch vor.</a>`,"Ice Wyvern"]];
const hat=t=>localStorage.getItem("ark2:"+t)==="1",lvl={du:55,kumpel:35};
for(const k in lvl){const v=+localStorage.getItem("ark:"+k);if(v)lvl[k]=v;$("#"+k).value=lvl[k];
  $("#"+k).oninput=e=>{const v=+e.target.value;if(v>0){lvl[k]=v;localStorage.setItem("ark:"+k,v);weg()}}}
function weg(){
  const offen=STEPS.filter(s=>!hat(s[1])).slice(0,3),marken=[["Du bist hier",lvl.du],["Kumpel ist hier",lvl.kumpel]].sort((a,b)=>a[1]-b[1]);
  const wer=l=>lvl.du>=l&&lvl.kumpel>=l?"Könnt ihr beide schon":lvl.du>=l?"Kannst du schon":lvl.kumpel>=l?"Kann dein Kumpel schon":`Ab Level ${l}`;
  $("#naechste").innerHTML=offen.map(([l,t,x,d])=>`<div>${d?bild(d):`<span class="dela" aria-hidden="true">${l}</span>`}<h3>${t}</h3><strong>${wer(l)}</strong><p>${x}</p></div>`).join("")||"<p>Alles abgehakt. Holt euch Beta.</p>";
  let h="";const marke=l=>{while(marken.length&&marken[0][1]<l){const [t,v]=marken.shift();h+=`<div class="hier">${t}: Level ${v}</div>`}};
  STEPS.forEach(([l,t,x,d],i)=>{marke(l);h+=`<div class="schritt ${hat(t)?"fertig":""}"><div class="lv">${l}</div><div><label><input type="checkbox" data-k="${t}" ${hat(t)?"checked":""}><h3>${t}</h3></label><p>${x}</p></div>${d?bild(d,"hell"):""}</div>`});
  marke(999);$("#weg").innerHTML=h;
}
$("#weg").onchange=e=>{const k=e.target.dataset.k;localStorage.setItem("ark2:"+k,e.target.checked?"1":"0");weg();[...$$("#weg input")].find(x=>x.dataset.k===k).focus()};
weg();

const BASEN=[
["Viking Bay",18.9,33.6,"Hauptbasis an der Brücke am Vali Ridge. Wasser, Perlen und Farm-Dinos in der Nähe, eher ruhig.","Pearls|Oil|Metal"],
["Metall und Zement",24.3,41.3,"Mein Favorit als Außenposten, 1,2 km entfernt: 62 Metall an der Oberfläche, gleich daneben sechs Biberdamm-Plätze.","Metal|BeaverDam"],
["Öl",30.4,36.8,"Außenposten mit drei Ölquellen in der Nähe für Pumpen. Schnee, also Pelzkleidung.","OilVein"],
["Vulkan",20.4,64.6,"Außenposten für Obsidian, Schwefel und Salz. Erst mit Argentavis, die Wyvern sind nicht weit.","Obsidian|Sulfur|Salt"],
["Redwoods",39.9,67.8,"Große Zweitbasis ab etwa Level 75: 77 Metall auf einem Fleck. Schön, aber Thylacoleos fallen von Bäumen.","Metal|RichMetal"],
["Pirate Cave",20.4,24.0,"Höhlenbasis mit Platz für rund 12 × 12 Fundamente. Metall, Obsidian und schwarze Perlen direkt drin.","Metal|Obsidian|Black_Pearl"]];
$("#basen").innerHTML=BASEN.map(([n,a,o,t],i)=>`<li><span class="dela">${n}</span><strong class="zahl">${a.toFixed(1)}, ${o.toFixed(1)}</strong><p>${t}</p><button type="button" class="knopf" data-basis="${i}">Auf der Karte</button></li>`).join("");

const BOSSE=[
["Alpha-Dinos","Ja, immer mitnehmen","ja","Raptor ab etwa Level 50, Carno ab 60, Rex ab 75 mit starken Dinos. Sehr viel XP für beide und gute Beute.",`${name("Alpha Raptor")}, ${name("Alpha Carnotaurus")}, ${name("Alpha Rex")}`,"var(--lava)","Alpha Rex"],
["Lava Elemental","Ja, erste echte Höhle","ja","Etwa Level 65 bis 75 mit Flak und Baryonyx. Beutekiste ab Level 55 mit Rüstung, Sätteln und Waffen, dazu das Artifact of the Hunter. Der Kampf darin ist freiwillig.","Jungle Dungeon, 18.2, 28.4","url(img/lava-elemental.webp)"],
["Iceworm Queen","Mittel","mittel","Etwa Level 80 bis 90. Schwer und eiskalt, aber das Artifact of the Pack aus derselben Höhle braucht ihr später sowieso.","Ice Dungeon, 31.3, 33.7","url(img/iceworm-queen.webp)"],
["Life's Labyrinth","Einmal ja","ja","Etwa Level 85, einen ganzen Abend einplanen. Rätsel, Fallen, fünf Gegnerwellen und vier Artefakte auf einmal.","51.6, 77.7","var(--fels)","Direwolf"]];
$("#bossliste").innerHTML=BOSSE.map(([n,u,k,t,o,b,d])=>`<article class="boss"><div class="bild" style="--b:${b}">${d?bild(d,"gross"):""}</div><div class="txt"><h2>${n}</h2><p class="wort ${k}">${u}</p><p>${t}</p><p><strong>${o}</strong></p></div></article>`).join("");
$("#tribut").innerHTML=[["Thylacoleo Hook-Claw",10,25,"Thylacoleo"],["Argentavis Talon",10,25,"Argentavis"],["Sauropod Vertebra",10,25,"Brontosaurus"],["Megalania Toxin",10,25,"Megalania"],["Titanoboa Venom",10,25,"Titanoboa"],["Tusoteuthis Tentacle",10,25,"Tusoteuthis"],["Basilosaurus Blubber",5,10,"Basilosaurus"],["Megalodon Tooth",10,25,"Megalodon"],["Sarcosuchus Skin",10,25,"Sarco"],["Spinosaurus Sail",10,25,"Spino"]]
.map(([n,b,a,c])=>`<tr><td>${n}</td><td class="zahl">${b}</td><td class="zahl">${a}</td><td>${name(c)}</td></tr>`).join("");

const gruppen=[...new Set(DINOS.map(d=>d.g))];
function wand(q=""){
  const w=q.trim().toLowerCase(),f=DINOS.filter(d=>(d.n+d.s+d.u).toLowerCase().includes(w));
  $("#treffer").textContent=w?`${f.length} Treffer`:"";
  $("#wand").innerHTML=gruppen.map(g=>{const l=f.filter(d=>d.g===g).sort((a,b)=>b.r-a.r);return l.length?`<div class="wand rand ${dunkel(g)}" style="--grund:${farbe(g)}"><h2>${g}</h2><div>${l.map(d=>`<button type="button" class="dino s${d.r}" data-dino="${d.n}">${bild(d.n,dunkel(g)&&"hell")}${d.n}${d.l?`<small>Sattel ${d.l}</small>`:""}</button>`).join("")}</div></div>`:""}).join("");
}
wand();$("#suche").oninput=e=>wand(e.target.value);

// Dialoge: jeder offene Dialog ist ein Verlaufseintrag, damit der Zurück-Knopf ihn schließt
const offen=[];
function oeffnen(d){d.showModal();offen.push(d);history.pushState({dialog:offen.length},"")}
addEventListener("popstate",()=>offen.pop()?.close());
$$("dialog").forEach(d=>{d.addEventListener("cancel",e=>{e.preventDefault();history.back()});d.addEventListener("click",e=>{if(e.target===d)history.back()})});

const STAERKE=["","kaum","wenig","brauchbar","stark","unverzichtbar"];
function blatt(n){
  const d=holen(n),b=$("#blatt");b.className=dunkel(d.g);b.style.setProperty("--grund",farbe(d.g));
  b.innerHTML=`<button type="button" class="knopf zu" data-zu>Schließen</button><div class="innen">${bild(n,dunkel(d.g)?"hell":"gross")}<div class="txt"><h2 id="blattname">${n}</h2><p>${d.u}</p>
  <dl><dt>Nutzen</dt><dd>${STAERKE[d.r]}</dd><dt>Sattel</dt><dd>${d.s}</dd>${d.l?`<dt>Level</dt><dd>${d.l}</dd>`:""}<dt>Zähmen</dt><dd>${d.m}</dd>${/nicht zähmbar/.test(d.m)||d.f==="-"?"":`<dt>Futter</dt><dd>${d.f}</dd>`}${d.p?"<dt>DLC</dt><dd>Zähmen braucht ein kostenpflichtiges Paket</dd>":""}${d.o.length?`<dt>Nächster Ort</dt><dd class="zahl">${d.o[0][0].toFixed(1)}, ${d.o[0][1].toFixed(1)}</dd>`:""}</dl>
  <button type="button" class="knopf" data-karte-dino="${n}">Auf der Karte zeigen</button></div></div>`;
  oeffnen(b);b.scrollTop=0;
}

// Karte: Koordinaten 0 bis 100, Bild aus 4 x 4 Kacheln
const cv=$("canvas"),cx=cv.getContext("2d"),kacheln=[];
let daten,z=8,mx=50,my=50,auswahl={},lauf=0;
const ebenen={};
function laden(){
  return daten??=new Promise((ok,nein)=>{
    for(let x=0;x<4;x++)for(let y=0;y<4;y++){const i=new Image;i.onload=malen;i.src=`img/karte/${x}_${y}.webp`;kacheln.push([i,x*25,y*25])}
    const s=document.createElement("script");s.src="karte-daten.js";s.onload=ok;s.onerror=()=>{daten=null;s.remove();nein()};document.head.append(s)});
}
const klein=()=>Math.min(cv.clientWidth,cv.clientHeight)/100;
const px=o=>(o-mx)*z+cv.clientWidth/2,py=a=>(a-my)*z+cv.clientHeight/2;
function grenzen(){z=Math.max(klein()*.95,Math.min(z,klein()*14));mx=Math.max(0,Math.min(100,mx));my=Math.max(0,Math.min(100,my))}
function schild(t,x,y,f,r=5){
  cx.beginPath();cx.arc(x,y,r,0,7);cx.fillStyle=f;cx.fill();cx.lineWidth=2;cx.strokeStyle="#06181f";cx.stroke();
  cx.font="700 14px Schibsted,sans-serif";cx.textAlign="left";cx.textBaseline="middle";cx.lineWidth=4;cx.lineJoin="round";
  const w=cx.measureText(t).width,l=x+r+5+w>cv.clientWidth&&x-r-5>w?x-r-5-w:x+r+5;cx.strokeText(t,l,y);cx.fillStyle="#fff";cx.fillText(t,l,y);
}
function malen(){
  if(!$("#karte").open)return;
  const dp=devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;
  if(cv.width!==Math.round(w*dp)||cv.height!==Math.round(h*dp)){cv.width=Math.round(w*dp);cv.height=Math.round(h*dp)}
  cx.setTransform(dp,0,0,dp,0,0);cx.fillStyle="#0b4a63";cx.fillRect(0,0,w,h);
  for(const [i,x,y] of kacheln)if(i.complete&&i.naturalWidth)cx.drawImage(i,px(x),py(y),25*z+.6,25*z+.6);
  cx.fillStyle="#06263255";cx.fillRect(0,0,w,h);
  const {dino,res,punkte=[]}=auswahl;
  // Pink kommt auf der Karte nirgends vor, darum fällt es auf Schnee, Wüste und Wald auf
  if(dino&&window.SPAWN_DA){
    const i=SPAWN_NAMEN.indexOf(dino),anteil=MISCHUNG.map(m=>{for(let k=0;k<m.length;k+=2)if(m[k]===i)return m[k+1];return 0}),max=Math.max(...anteil);
    for(let k=0;k<ZONEN.length;k+=6){const p=anteil[ZONEN[k+4]];if(!p)continue;
      const x=px(ZONEN[k+1]),y=py(ZONEN[k]),b=Math.max(4,ZONEN[k+3]*z),t=Math.max(4,ZONEN[k+2]*z);
      cx.globalAlpha=.18+.42*p/max;cx.fillStyle="#ff3d8b";
      if(ZONEN[k+5]){cx.globalAlpha=1;cx.strokeStyle="#ff8dbb";cx.lineWidth=2;cx.setLineDash([4,3]);cx.strokeRect(x,y,b,t);cx.setLineDash([])}else cx.fillRect(x,y,b,t)}
    cx.globalAlpha=1}
  if(res&&window.SPAWN_DA)for(const r of res.split("|")){const p=PUNKTE[r]||[];
    for(let k=0;k<p.length;k+=4){cx.beginPath();cx.arc(px(p[k+1]),py(p[k]),Math.min(16,(1.6+Math.sqrt(p[k+2])*.55)*Math.sqrt(z/klein())),0,7);
      if(p[k+3]){cx.strokeStyle="#ff8dbb";cx.lineWidth=2;cx.stroke()}else{cx.fillStyle="#ff3d8bd0";cx.fill()}}}
  if(window.SPAWN_DA){
    if(ebenen.obelisken)OBELISKEN.forEach(([n,a,o])=>schild(n,px(o),py(a),{Blau:"#4aa3ff",Grün:"#54d66a",Rot:"#ff5a4a"}[n],7));
    if(ebenen.artefakte)ARTEFAKTE.forEach(([n,a,o])=>schild(n,px(o),py(a),"#ffd84a"))}
  schild("Viking Bay",px(33.6),py(18.9),"#f3a950",7);
  punkte.forEach(([a,o],i)=>{const x=px(o),y=py(a);cx.beginPath();cx.arc(x,y,13,0,7);cx.fillStyle="#fff";cx.fill();cx.lineWidth=3;cx.strokeStyle="#06181f";cx.stroke();
    cx.fillStyle="#06181f";cx.font="700 15px Schibsted,sans-serif";cx.textAlign="center";cx.textBaseline="middle";cx.fillText(i+1,x,y+1)});
}
function fliegen(a,o,zoom){
  const von=[my,mx,z],t0=performance.now(),id=++lauf,dauer=matchMedia("(prefers-reduced-motion:reduce)").matches?0:450;
  (function f(t){if(id!==lauf)return;const p=dauer?Math.min(1,Math.max(0,(t-t0)/dauer)):1,e=1-(1-p)**3;
    my=von[0]+(a-von[0])*e;mx=von[1]+(o-von[1])*e;z=von[2]*(zoom/von[2])**e;grenzen();malen();if(p<1)requestAnimationFrame(f)})(t0);
}
function zoomen(f,x=cv.clientWidth/2,y=cv.clientHeight/2){
  lauf++;const o=mx+(x-cv.clientWidth/2)/z,a=my+(y-cv.clientHeight/2)/z;z*=f;grenzen();
  mx=o-(x-cv.clientWidth/2)/z;my=a-(y-cv.clientHeight/2)/z;grenzen();malen();
}
async function karte(titel,a){
  auswahl=a;const p=a.punkte||[];
  for(const k of ["artefakte","obelisken"])ebenen[k]=localStorage.getItem("ark:"+k)==="1";
  if(a.artefakte)ebenen.artefakte=true; // gilt nur für diese eine Ansicht
  schalter();
  $("#kartentitel").textContent=titel;
  $("#hinweis").textContent=a.dino?(p.length?"Je kräftiger das Pink, desto häufiger. Gestrichelt heißt Höhle.":"Dafür sind keine Orte bekannt."):a.res?"Je größer der Punkt, desto mehr liegt dort. Ein Ring heißt Höhle.":"";
  $("#orte").innerHTML=p.map(([la,lo,km,v,x],i)=>`<li><button type="button" data-ort="${i}"><i>${i+1}</i><strong class="zahl">${la.toFixed(1)}, ${lo.toFixed(1)}</strong><small>${km===undefined?"Hier bauen":`${komma(km)} km ab Viking Bay${a.dino?`, ${komma(v)} % der Spawns`:v>1?`, ${v} Vorkommen`:""}${x===1?", Höhle":x===2?", unter Wasser":""}`}</small></button></li>`).join("");
  oeffnen($("#karte"));lauf++;z=0;mx=my=50;grenzen();malen();
  try{await laden();window.SPAWN_DA=1}catch{$("#hinweis").textContent="Die Kartendaten konnten nicht geladen werden. Die Koordinaten stimmen trotzdem."}
  malen();
}
const schalter=()=>$$("[data-ebene]").forEach(b=>b.setAttribute("aria-pressed",!!ebenen[b.dataset.ebene]));
const finger=new Map;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);finger.set(e.pointerId,[e.offsetX,e.offsetY]);lauf++};
cv.onpointermove=e=>{
  const v=finger.get(e.pointerId);if(!v)return;const n=[e.offsetX,e.offsetY];
  if(finger.size===1){mx-=(n[0]-v[0])/z;my-=(n[1]-v[1])/z;grenzen();malen()}
  else if(finger.size===2){const w=[...finger].find(([id])=>id!==e.pointerId)[1],l=q=>Math.hypot(q[0]-w[0],q[1]-w[1]);if(l(v)>5)zoomen(l(n)/l(v),(n[0]+w[0])/2,(n[1]+w[1])/2)}
  finger.set(e.pointerId,n)};
cv.onpointerup=cv.onpointercancel=e=>finger.delete(e.pointerId);
cv.addEventListener("wheel",e=>{e.preventDefault();zoomen(Math.exp(-e.deltaY*.0015),e.offsetX,e.offsetY)},{passive:false});
cv.onkeydown=e=>{const s=60/z,m={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]}[e.key];
  if(m){e.preventDefault();lauf++;mx+=m[0];my+=m[1];grenzen();malen()}else if(e.key==="+")zoomen(1.4);else if(e.key==="-")zoomen(1/1.4)};
new ResizeObserver(()=>{if($("#karte").open){grenzen();malen()}}).observe(cv);

document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.res){buehne(d.res);if(innerWidth<=820)scrollTo({top:0,behavior:"smooth"})}
  else if(d.dino)blatt(d.dino);
  else if(d.karteDino)karte(d.karteDino,{dino:d.karteDino,punkte:D[d.karteDino].o});
  else if(d.karte){const [,,r,c]=R[d.karte],n=c.split("|")[0];r?karte(d.karte,{res:r,punkte:ORTE[r]}):karte(`${d.karte}: ${n}`,{dino:n,punkte:D[n].o})}
  else if(d.basis){const [n,a,o,,r]=BASEN[d.basis];karte(n,{res:r,punkte:[[a,o]]})}
  else if("artefakte" in d)karte("Artefakte",{artefakte:true})
  else if(d.ebene){ebenen[d.ebene]=!ebenen[d.ebene];localStorage.setItem("ark:"+d.ebene,ebenen[d.ebene]?"1":"0");schalter();malen()}
  else if(d.ort){const p=auswahl.punkte[d.ort];fliegen(p[0],p[1],klein()*5)}
  else if(d.zoom)zoomen(+d.zoom);
  else if("zu" in d)history.back();
});

function seite(){
  const el=document.getElementById(location.hash.slice(1))||$("#farmen"),s=el.closest("main>section")||$("#farmen");
  $$("main>section").forEach(x=>x.classList.toggle("on",x===s));
  $$("nav a").forEach(a=>a.hash==="#"+s.id?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  if(el.tagName==="DETAILS"){el.open=true;el.scrollIntoView()}else scrollTo(0,0);
}
buehne("Metall");addEventListener("hashchange",seite);seite();
