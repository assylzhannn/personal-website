"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const MAIL="a_kuntubay@kbtu.kz";   // [TODO] put your public contact email here
const VIDEO_ID="USvvLIpWPH0";               // [TODO] official YouTube video id of Ninety One - Tartty
const HOBBIES=[["h1","dramas","own"],["h2","podcast","own"],["h3","cartoons","ai"],["h4","hiking",""]]; // note: own = third-party (c), ai = AI-generated label
const AI={kk:"ЖИ арқылы жасалған сурет",ru:"Изображение создано с помощью ИИ",en:"AI-generated image"};
const CARDS=[["dramas/lovely-runner","Lovely Runner","K-drama"],["dramas/angels-last-mission-love","Angel's Last Mission: Love","K-drama"],
 ["dramas/never-ending-summer","Never-Ending Summer","C-drama"],["dramas/the-first-frost","The First Frost","C-drama"],
 ["books/kulpash","Күлпаш / Kulpash","Beimbet Mailin"],["books/christie-ten-little-indians","And Then There Were None","Agatha Christie"],
 ["books/parasat-maidany","Парасат майданы","Tolen Abdik"]];
const PLACES=[["lapland",66.50,25.73],["seoul",37.57,126.98],["cappadocia",38.64,34.83],["niagara",43.08,-79.07],
 ["positano",40.63,14.49],["cinque",44.11,9.73],["avatar",29.32,110.43]];
const PEAKS=[["bukreev",3010],["kotyr",3030],["brothers",2860],["lake",2511],["kokz",2250],["terra",2630]];
/* extra strings (kept here so edits to i18n/*.json are never overwritten) */
const X={
 kk:{bdT:"Туған күніме дейін",bdSub:"14 қаңтар",days:"күн",hours:"сағ",mins:"мин",secs:"сек",bdToday:"Бүгін менің туған күнім! 🎉",kbtuAlt:"КБТУ-да түскен фотом"},
 ru:{bdT:"До моего дня рождения",bdSub:"14 января",days:"дн",hours:"ч",mins:"мин",secs:"сек",bdToday:"Сегодня мой день рождения! 🎉",kbtuAlt:"Моё фото в КБТУ"},
 en:{bdT:"Until my birthday",bdSub:"14 January",days:"days",hours:"hrs",mins:"min",secs:"sec",bdToday:"Today is my birthday! 🎉",kbtuAlt:"My photo at KBTU"}};
const BD={m:0,d:14};
let L10={},EN={},lang="kk",map,markers={};
const t=k=>L10[k]??EN[k]??k;
const load=async l=>{const r=await fetch("i18n/"+l+".json");if(!r.ok)throw new Error(l);return r.json()};
const el=(tag,props={},...kids)=>{const e=document.createElement(tag);Object.assign(e,props);e.append(...kids);return e};
const imgFb=(base,alt)=>{const ext=["webp","jpg","jpeg","png"];let i=0;const im=new Image();im.alt=alt;im.loading="lazy";
 im.onerror=()=>{i++;if(i<ext.length)im.src=base+"."+ext[i];else im.replaceWith(el("div",{className:"ph",textContent:t("todoPhoto")}))};
 im.src=base+"."+ext[0];return im};

async function setLang(l){
  try{EN=await load("en");L10=l==="en"?EN:await load(l);$("#err").hidden=true}
  catch(e){const b=$("#err");b.hidden=false;b.textContent="Language files failed to load. / Файлы переводов не загрузились. / Тіл файлдары жүктелмеді.";if(!Object.keys(EN).length)return}
  lang=l;document.documentElement.lang=l;
  try{localStorage.setItem("lang",l)}catch(e){}
  $$("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));
  $$("[data-i18n-alt]").forEach(e=>e.alt=t(e.dataset.i18nAlt));
  $$("[data-x]").forEach(e=>e.textContent=X[l][e.dataset.x]);$$("[data-x-alt]").forEach(e=>e.alt=X[l][e.dataset.xAlt]);
  document.title=t("title");$('meta[name="description"]').content=t("desc");
  $$(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===l));
  render();
}
function render(){
  const g=$("#hobbies");g.textContent="";
  HOBBIES.forEach(([k,f,n])=>g.append(el("figure",{},imgFb(`assets/img/hobby-${f}`,t(k)),
    el("figcaption",{},t(k),...(n?[el("small",{textContent:n==="ai"?AI[lang]:t("own")})]:[])))));
  const c=$("#cards");c.textContent="";
  CARDS.forEach(([f,n,s])=>{const cm=L10["c."+f.split("/")[1]]||EN["c."+f.split("/")[1]]; /* optional comment key, e.g. "c.lovely-runner" */
    c.append(el("article",{className:"mc"},...[imgFb(`assets/img/${f}`,n),el("h4",{textContent:n}),el("p",{className:"note",textContent:s}),
      cm&&el("p",{textContent:cm}),el("small",{textContent:t("own")})].filter(Boolean)))});
  const ul=$("#plist");ul.textContent="";
  PLACES.forEach(([k,la,lo])=>{const b=el("button",{type:"button",textContent:t("pl."+k)});
    b.onclick=()=>{map&&map.flyTo([la,lo],5);markers[k]&&markers[k].openPopup()};ul.append(el("li",{},b))});
  const pk=$("#peaks"),max=Math.max(...PEAKS.map(p=>p[1]||0));pk.textContent="";
  PEAKS.forEach(([k,h])=>{const tri=el("div",{className:"tri"});tri.style.setProperty("--h",(h?h/max*100:40)+"%");
    pk.append(el("div",{className:"peak"+(h?"":" unk")},tri,el("b",{textContent:(h||"?")+" "+t("m")}),el("span",{textContent:t("pk."+k)})))});
  musicLabel();
}
function popup(k){const d=el("div",{className:"pop"});d.append(imgFb(`assets/img/places/${k}`,t("pl."+k)),el("strong",{textContent:t("pl."+k)}),el("small",{textContent:t("credit")}));return d}
function initMap(){
  if(!window.L||map)return;
  map=L.map("map",{worldCopyJump:true,minZoom:1}).setView([30,40],2);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:10,attribution:"&copy; OpenStreetMap contributors"}).addTo(map);
  PLACES.forEach(([k,la,lo])=>{markers[k]=L.circleMarker([la,lo],{radius:8,color:"#fff",weight:2,fillColor:"#d9731f",fillOpacity:1}).addTo(map).bindPopup(()=>popup(k),{minWidth:230,autoPanPadding:[20,20]})});
}
/* music: official YouTube player, only after click */
const mb=$("#musicBtn"),box=$("#musicBox");
function musicLabel(){mb.textContent=t(mb.getAttribute("aria-pressed")==="true"?"mStop":"mPlay")}
mb.onclick=()=>{
  if(!VIDEO_ID){$("#musicFallback").hidden=false;$("#musicFallback").focus();return}
  const on=mb.getAttribute("aria-pressed")==="true";
  if(on){box.textContent="";box.hidden=true}
  else{const f=el("iframe",{src:`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&playsinline=1`,width:320,height:180,title:"Ninety One – Tartty"});
    f.allow="autoplay; encrypted-media";box.replaceChildren(f);box.hidden=false}
  mb.setAttribute("aria-pressed",String(!on));musicLabel();
};
/* form */
$("#form").addEventListener("submit",e=>{
  e.preventDefault();
  const n=$("#fn").value.trim(),m=$("#fe").value.trim(),b=$("#fm").value.trim();
  const bad=[[n.length<2,"#en","eName"],[!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m),"#ee","eEmail"],[b.length<10,"#em","eMsg"]];
  let ok=true;bad.forEach(([x,id,k])=>{$(id).textContent=x?t(k):"";if(x)ok=false});
  if(!ok)return;
  location.href=`mailto:${MAIL}?subject=${encodeURIComponent("Website: "+n)}&body=${encodeURIComponent(b+"\n\n"+n+" <"+m+">")}`;
});
/* scroll effects */
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const io=new IntersectionObserver((es,o)=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");o.unobserve(x.target)}}),{threshold:.3});
$$(".reveal").forEach(r=>io.observe(r));io.observe($("#peaks"));
const nav=$$("#nav a"),so=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)nav.forEach(a=>a.toggleAttribute("aria-current",a.hash==="#"+x.target.id)&&a.setAttribute("aria-current","true"))}),{rootMargin:"-40% 0px -55% 0px"});
$$("section[id]").forEach(s=>so.observe(s));
/* birthday countdown (visitor's local time; Jan 14 00:00 -> Jan 15 00:00 = birthday) */
let party=false,prev={};
function confetti(){
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const c=el("div",{className:"confetti"});c.setAttribute("aria-hidden","true");
  const cols=["#c9bde9","#f6dde3","#6d1a2b","#eba0b0","#fff"];
  for(let i=0;i<45;i++){const p=el("i");p.style.left=Math.random()*100+"%";p.style.background=cols[i%cols.length];
    p.style.animationDuration=(3+Math.random()*3)+"s";p.style.animationDelay=Math.random()*2+"s";c.append(p)}
  document.body.append(c);setTimeout(()=>c.remove(),9000);
}
function tick(){
  const now=new Date(),y=now.getFullYear();
  let start=new Date(y,BD.m,BD.d);const end=new Date(y,BD.m,BD.d+1);
  const today=now>=start&&now<end;
  if(now>=end)start=new Date(y+1,BD.m,BD.d);
  $("#bdCount").hidden=today;$("#bdMsg").hidden=!today;
  if(today){if(!party){party=true;confetti()}return}
  party=false;
  const s=Math.floor((start-now)/1000);
  const v={d:Math.floor(s/86400),h:Math.floor(s%86400/3600),m:Math.floor(s%3600/60),s:s%60};
  for(const k in v){const e=$("#bd-"+k),txt=String(v[k]).padStart(k==="d"?1:2,"0");
    if(e.textContent!==txt){e.textContent=txt;
      if(!reduce&&prev[k]!==undefined)e.animate([{transform:"translateY(-35%)",opacity:0},{transform:"none",opacity:1}],{duration:350,easing:"ease-out"});
      prev[k]=v[k]}}
}
/* init */
$$(".lang button").forEach(b=>b.onclick=()=>setLang(b.dataset.l));
let start=new URLSearchParams(location.search).get("lang");
try{start=start||localStorage.getItem("lang")}catch(e){}
setLang(["kk","ru","en"].includes(start)?start:"kk");
addEventListener("load",initMap);
tick();setInterval(tick,1000);