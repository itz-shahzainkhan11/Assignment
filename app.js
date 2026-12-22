let W=[];try{W=JSON.parse(localStorage.getItem("vw")||"[]")}catch(e){}
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const IMG=(id,w)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
const P=[
{n:"Maldives Escape",c:"Honeymoon",d:"6 Days",r:"Intl",i:"photo-1507525428034-b723cf961d3e",t:"Overwater stays and calm lagoons for couples."},
{n:"Paris and Rome",c:"Cultural Tours",d:"9 Days",r:"Intl",i:"photo-1502602898657-3e91760cbb34",t:"Museums, old streets and Europe's classic cities."},
{n:"Dubai Family Break",c:"Family",d:"5 Days",r:"Intl",i:"photo-1512453979798-5ea266f8880c",t:"Skyline views, desert outings and family attractions."},
{n:"Tokyo Highlights",c:"Luxury",d:"8 Days",r:"Intl",i:"photo-1540959733332-eab4deabeeaf",t:"Premium hotels and guided city days."},
{n:"Hunza Valley",c:"Adventure",d:"7 Days",r:"Dom",i:"photo-1464822759023-fed622ff2c3b",t:"Mountain roads, forts and orchards in northern Pakistan."},
{n:"Skardu and Deosai",c:"Adventure",d:"8 Days",r:"Dom",i:"photo-1506905925346-21bda4d32df4",t:"High plateaus, lakes and mountain viewpoints."}
];
const CATS=["Adventure","Family","Luxury","Honeymoon","Cultural Tours"];
const FAQ=[["Are these confirmed bookings?","No. Every form sends an enquiry. A booking is only confirmed after you accept a written quote."],["Do you show live flight or hotel availability?","No. We reply by email with options after you send an enquiry."],["How do I get a price?","Prices on this site are samples. Use Enquire Now to request a quote."],["Where are you based?","Karachi, Pakistan."]];
const card=p=>`<article class="card rv in"><img loading="lazy" width="600" height="400" src="${IMG(p.i,600)}" srcset="${IMG(p.i,400)} 400w,${IMG(p.i,600)} 600w" sizes="(max-width:600px) 100vw,300px" alt="${p.n} travel destination scenery"><div class="in"><span class="tag">${p.c}</span><h3>${p.n}</h3><span class="note">${p.d}</span><p>${p.t}</p><span class="price">[Add price] (sample price / request a quote)</span><div class="acts"><button class="btn dark sm" data-v="${p.n}">View Details</button><button class="btn gold sm" data-e="${p.n}">Enquire Now</button><button class="heart" data-w="${p.n}" aria-pressed="${W.includes(p.n)}" aria-label="Save ${p.n}">&#9829;</button></div></div></article>`;
function chips(box,list,cb){box.innerHTML=["All",...list].map((x,i)=>`<button class="chip" aria-pressed="${i==0}">${x}</button>`).join(" ");box.onclick=e=>{const b=e.target.closest(".chip");if(!b)return;$$(".chip",box).forEach(c=>c.setAttribute("aria-pressed",c==b));cb(b.textContent)}}
let pc="All";
function showP(){const q=$("#ps").value.toLowerCase();const l=P.filter(p=>(pc=="All"||p.c==pc)&&(p.n+p.t+p.c).toLowerCase().includes(q));$("#pg").innerHTML=l.length?l.map(card).join(""):"<p>No packages match. Try another category or search.</p>"}
if($("#pg")){chips($("#pf"),CATS,c=>{pc=c;showP()});$("#ps").oninput=showP;const u=new URLSearchParams(location.search);if(u.get("q"))$("#ps").value=u.get("q");if(CATS.includes(u.get("c")))pc=u.get("c");showP();if(pc!="All")$$("#pf .chip").forEach(c=>c.setAttribute("aria-pressed",c.textContent==pc))}
if($("#ig"))$("#ig").innerHTML=P.filter(p=>p.r=="Intl").map(card).join("");
if($("#mg"))$("#mg").innerHTML=P.filter(p=>p.r=="Dom").map(card).join("");
function showD(r){$("#dg").innerHTML=P.filter(p=>r=="All"||p.r==(r=="International"?"Intl":"Dom")).map(p=>`<article class="card"><img loading="lazy" width="600" height="400" src="${IMG(p.i,600)}" alt="${p.n} destination scenery"><div class="in"><h3>${p.n}</h3><span class="tag">${p.r=="Intl"?"International":"Pakistan"}</span></div></article>`).join("")}
if($("#dg")){chips($("#df"),["International","Pakistan"],c=>showD(c));showD("All")}
if($("#fq"))$("#fq").innerHTML=FAQ.map((f,i)=>`<details open style="display:block"><h3 style="margin:0"><button class="q" aria-expanded="false" aria-controls="a${i}" id="q${i}">${f[0]}</button></h3><div class="a" id="a${i}" role="region" aria-labelledby="q${i}" hidden>${f[1]}</div></details>`).join("");
if($("#fq"))$("#fq").onclick=e=>{const b=e.target.closest(".q");if(!b)return;const o=b.getAttribute("aria-expanded")=="true";b.setAttribute("aria-expanded",!o);$("#"+b.getAttribute("aria-controls")).hidden=o};
const F=(n,l,t="text",o)=>({n,l,t,o});
const T=["Adventure","Family","Luxury","Honeymoon","Cultural Tours"];
const FORMS={
"f-trip":{b:"Search Trips",f:[F("dest","Destination"),F("from","Departure location"),F("dep","Travel date","date"),F("ret","Return date","date"),F("pax","Travellers","number"),F("cat","Travel category","select",T)],trip:1},
"f-flight":{b:"Send Flight Enquiry",s:"Flight enquiry",f:[F("name","Full name"),F("email","Email","email"),F("from","From"),F("to","To"),F("dep","Departure date","date"),F("ret","Return date","date"),F("pax","Passengers","number")],note:1},
"f-hotel":{b:"Send Hotel Enquiry",s:"Hotel enquiry",f:[F("name","Full name"),F("email","Email","email"),F("city","City or destination"),F("dep","Check-in","date"),F("ret","Check-out","date"),F("pax","Guests","number")],note:1},
"f-contact":{b:"Send Message",s:"Contact enquiry",f:[F("name","Full name"),F("email","Email","email"),F("msg","Message","textarea")]},
"f-news":{b:"Subscribe by Email",s:"Newsletter signup",f:[F("email","Email","email")]},
"f-enq":{b:"Send Enquiry",s:"Package enquiry",f:[F("name","Full name"),F("email","Email","email"),F("dep","Preferred travel date","date"),F("pax","Travellers","number"),F("msg","Message","textarea")],note:1}
};
function build(id){const d=FORMS[id],h=d.f.map(x=>{const a=`id="${id}-${x.n}" name="${x.n}"`,r=x.n=="msg"&&id=="f-contact"||x.n!="msg";let c=x.t=="select"?`<select ${a}><option value="">Any</option>${x.o.map(o=>`<option>${o}</option>`).join("")}</select>`:x.t=="textarea"?`<textarea ${a} rows="3"></textarea>`:`<input ${a} type="${x.t}" ${x.t=="number"?'min="1" max="50"':""}>`;return `<div ${x.t=="textarea"?'class="full"':""}><label for="${id}-${x.n}">${x.l}</label>${c}<span class="err" id="${id}-${x.n}-e"></span></div>`}).join("");return h+`<div class="full"><button class="btn dark" type="submit">${d.b}</button>${d.note?'<p class="note">This sends an enquiry by email. It is not a confirmed booking.</p>':""}</div>`}
const today=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
function check(form,id){let ok=true;const d=FORMS[id],v=n=>{const e=$(`[name=${n}]`,form);return e?e.value.trim():""};
d.f.forEach(x=>{const e=$(`[name=${x.n}]`,form),m=$(`#${id}-${x.n}-e`);let s="";const val=e.value.trim(),opt=id=="f-trip"&&x.n!="dest";
if(!val&&!(opt||x.t=="select"||(x.n=="ret"&&(id=="f-trip"||id=="f-flight"))||(x.n=="msg"&&id!="f-contact")))s=`Enter ${x.l.toLowerCase()}.`;
else if(x.t=="email"&&val&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val))s="Enter a valid email address.";
else if(x.t=="date"&&val&&val<today())s="Choose today or a future date.";
else if(x.n=="ret"&&val&&v("dep")&&val<v("dep"))s="Return date cannot be before the departure date.";
else if(x.t=="number"&&val&&(+val<1||+val>50))s="Enter a number from 1 to 50.";
m.textContent=s;e.setAttribute("aria-invalid",!!s);e.setAttribute("aria-describedby",m.id);if(s)ok=false});
return ok}
function toast(t,k){const e=document.createElement("div");e.className="t "+k;e.textContent=t;$("#toast").append(e);setTimeout(()=>e.remove(),5000)}
function wire(id,extra){const f=$("#"+id);f.innerHTML=build(id);f.onsubmit=e=>{e.preventDefault();if(!check(f,id)){toast("Please fix the highlighted fields.","bad");const b=$("[aria-invalid=true]",f);b&&b.focus();return}
const d=FORMS[id];if(d.trip){location.href="packages.html?q="+encodeURIComponent($("[name=dest]",f).value)+"&c="+encodeURIComponent($("[name=cat]",f).value);return}
const body=d.f.map(x=>`${x.l}: ${$(`[name=${x.n}]`,f).value}`).join("\n")+(extra?"\nPackage: "+extra:"")+"\n\nThis is an enquiry, not a confirmed booking.";
location.href=`mailto:[Add email address]?subject=${encodeURIComponent("Voyara "+d.s)}&body=${encodeURIComponent(body)}`;
toast("Your email app should open with the enquiry. Send it to complete your request. This is not a confirmed booking.","ok");f.reset()}}
["f-trip","f-flight","f-hotel","f-contact","f-news"].forEach(i=>$("#"+i)&&wire(i));
let last=null;
function openM(h){last=document.activeElement;$("#mb").innerHTML=h;$("#md").classList.add("open");$("#mx").focus()}
function closeM(){$("#md").classList.remove("open");last&&last.focus()}
$("#mx").onclick=closeM;$("#md").onclick=e=>{if(e.target==e.currentTarget)closeM()};
function enq(n){openM(`<h2 id="mt">Enquire: ${n}</h2><form id="f-enq" novalidate></form>`);wire("f-enq",n)}
document.addEventListener("click",e=>{const v=e.target.closest("[data-v]"),q=e.target.closest("[data-e]");
if(q)enq(q.dataset.e);
if(v){const p=P.find(x=>x.n==v.dataset.v);openM(`<h2 id="mt">${p.n}</h2><p><span class="tag">${p.c}</span> ${p.d}</p><p>${p.t}</p><h3>Sample itinerary</h3><p>[Add itinerary]</p><h3>Inclusions</h3><p>[Add inclusions]</p><h3>Exclusions</h3><p>[Add exclusions]</p><p class="price">[Add price] (request a quote)</p><button class="btn gold" data-e="${p.n}">Enquire Now</button>`)}});
document.addEventListener("keydown",e=>{
if(e.key=="Escape"){if($("#md").classList.contains("open"))closeM();else if($("#nv").classList.contains("open")){menu(false);$("#bg").focus()}}
if(e.key=="Tab"&&$("#md").classList.contains("open")){const f=$$("button,input,select,textarea,a[href]",$("#md")).filter(x=>!x.disabled);const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}}});
function menu(o){$("#nv").classList.toggle("open",o);$("#hd").classList.toggle("mo",o);document.body.classList.toggle("lock",o);$("#bg").setAttribute("aria-expanded",o);$("#bg").setAttribute("aria-label",o?"Close menu":"Open menu")}addEventListener("resize",()=>{innerWidth>900&&menu(false)});
$("#bg").onclick=()=>menu(!$("#nv").classList.contains("open"));
$$("#nv a").forEach(a=>a.onclick=()=>menu(false));
const secs=$$("main section[id]"),links=$$("#nv a");
function onS(){$("#hd").classList.toggle("solid",scrollY>40||document.body.dataset.p!="home");$("#top").classList.toggle("show",scrollY>600)}
addEventListener("scroll",onS,{passive:true});onS();
$("#top").onclick=()=>scrollTo({top:0});
$("#yr").textContent=new Date().getFullYear();
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
$$(".rv:not(.in)").forEach(x=>io.observe(x));
const pl=$("#pl");if(pl){if(!document.documentElement.classList.contains("pl-on"))pl.remove();else{pl.innerHTML='<div class="pl-logo">Voyara<span>.</span></div><div class="pl-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="bg" cx="60" cy="60" r="52"/><circle class="fg" id="plc" cx="60" cy="60" r="52"/></svg><span id="pln">0%</span></div>';const c=$("#plc"),n=$("#pln"),L=326.7;let p=0,ok=document.readyState=="complete",done=false;addEventListener("load",()=>{ok=true});const hide=()=>{if(done)return;done=true;pl.classList.add("done");setTimeout(()=>pl.remove(),600)};const step=()=>{if(done)return;p=Math.min(p+(ok?2.5:1.2),ok?100:90);c.style.strokeDashoffset=L*(1-p/100);n.textContent=Math.round(p)+"%";p>=100?setTimeout(hide,250):requestAnimationFrame(step)};requestAnimationFrame(step);setTimeout(hide,5000)}}
(function(){
const tb=document.createElement("div");tb.className="tools2";
tb.innerHTML='<button class="tb" id="dm" aria-label="Switch to dark mode" aria-pressed="false">&#9790;</button><button class="tb" id="wo" aria-label="Open saved trips">&#9829;<span class="bd" id="wb">0</span></button>';
$(".bar").append(tb);
const dm=$("#dm"),setD=d=>{document.body.classList.toggle("dark",d);dm.setAttribute("aria-pressed",d);dm.setAttribute("aria-label",d?"Switch to light mode":"Switch to dark mode");dm.innerHTML=d?"&#9728;":"&#9790;";try{localStorage.setItem("vt",d?"d":"l")}catch(e){}};
let d0=false;try{d0=localStorage.getItem("vt")=="d"}catch(e){}
setD(d0);dm.onclick=()=>setD(!document.body.classList.contains("dark"));
document.body.insertAdjacentHTML("beforeend",'<aside class="drw" id="wd" aria-label="Saved trips" aria-hidden="true"><div class="dh"><h3>Saved Trips (<span id="wc">0</span>)</h3><button class="x2" id="wx" aria-label="Close saved trips">&times;</button></div><div id="wl"></div></aside><div class="tk" aria-hidden="true"><span class="tkt" id="tkt"></span></div>');
const dr=$("#wd"),op=o=>{dr.classList.toggle("open",o);dr.setAttribute("aria-hidden",!o);if(o)$("#wx").focus()};
function wl(){$("#wb").textContent=W.length;$("#wc").textContent=W.length;$("#wl").innerHTML=W.length?W.map(n=>{const p=P.find(x=>x.n==n);return p?`<div class="wi"><div><strong>${p.n}</strong><br><span class="note">${p.c} &middot; ${p.d}</span></div><div class="acts"><button class="btn dark sm" data-v="${p.n}">Details</button><button class="btn gold sm" data-e="${p.n}">Enquire</button><button class="heart" data-w="${p.n}" aria-pressed="true" aria-label="Remove ${p.n}">&#9829;</button></div></div>`:""}).join(""):'<p class="note">Tap the heart on any package to save it here.</p>'}
wl();
$("#wo").onclick=()=>op(true);$("#wx").onclick=()=>{op(false);$("#wo").focus()};
document.addEventListener("click",e=>{const h=e.target.closest(".heart");if(h){const n=h.dataset.w,i=W.indexOf(n);i<0?W.push(n):W.splice(i,1);try{localStorage.setItem("vw",JSON.stringify(W))}catch(x){}$$(".heart").forEach(b=>b.setAttribute("aria-pressed",W.includes(b.dataset.w)));wl();toast(i<0?"Saved to your trips.":"Removed from saved trips.","ok");return}
if(dr.classList.contains("open")&&!e.target.closest("#wd,#wo,[data-v],[data-e]"))op(false)});

document.addEventListener("keydown",e=>{if(e.key=="Escape"&&dr.classList.contains("open"))op(false)});
const tz=(Intl.DateTimeFormat().resolvedOptions().timeZone||"").replace("_"," ");
const tick=()=>{$("#tkt").textContent=new Date().toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"})+"   |   Your time zone: "+tz+"   |   Voyara Travels, Karachi, Pakistan   |   Discover More. Travel Better."};
tick();setInterval(tick,1000);
let v=0;try{v=+localStorage.getItem("vv")||0;if(!sessionStorage.getItem("vs")){v++;localStorage.setItem("vv",v);sessionStorage.setItem("vs","1")}}catch(e){}
const ft=$("footer .wrap");ft&&ft.insertAdjacentHTML("beforeend",`<p class="note" style="color:#b7c7df">Visits from this browser: ${v||1}</p>`);
})();
(function(){
const f=$("footer");if(!f)return;
const ic={};$$("footer .soc a").forEach(a=>{ic[a.getAttribute("aria-label")]=a.innerHTML});
const SOC=[["Facebook","https://www.facebook.com"],["Instagram","https://www.instagram.com"],["WhatsApp","https://wa.me/"],["YouTube","https://www.youtube.com"],["TikTok","https://www.tiktok.com"],["LinkedIn","https://www.linkedin.com"]];
const L=[["index","Home"],["about","About Us"],["destinations","Destinations"],["packages","Packages"],["services","Services"],["faqs","FAQs"],["contact","Contact"]];
f.innerHTML=`<div class="wrap"><div class="ft-cta"><div><h2>Ready to plan your next trip?</h2><p>Tell us where you want to go. We reply with options and a quote.</p></div><a class="btn gold" href="contact.html">Plan Your Trip</a></div><div class="ft-grid"><div><a class="logo" href="index.html">Voyara<span>.</span></a><p>Discover More. Travel Better.<br>A Karachi travel agency planning international tours and Pakistan holidays.</p><div class="soc">${SOC.map(s=>`<a href="${s[1]}" target="_blank" rel="noopener noreferrer" aria-label="${s[0]}" title="${s[0]}">${ic[s[0]]||s[0]}</a>`).join("")}</div></div><div><h3>Quick Links</h3><ul class="qk">${L.map(l=>`<li><a href="${l[0]}.html">${l[1]}</a></li>`).join("")}</ul></div><div><h3>Our Services</h3><ul><li><a href="packages.html">Tour Packages</a></li><li><a href="flights.html">Flight Enquiries</a></li><li><a href="hotels.html">Hotel Enquiries</a></li><li><a href="services.html">Visa Guidance</a></li></ul></div><div><h3>Contact</h3><ul><li>Karachi, Pakistan</li><li>voyara@gmail.com</li></ul></div></div><div class="ft-bot"><p>&copy; ${new Date().getFullYear()} Voyara Travels. All rights reserved.</p></div></div>`;
})();
