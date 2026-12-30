
(function(){
"use strict";
var D = window.ONDARA;
document.querySelectorAll("[data-year]").forEach(function(e){e.textContent=new Date().getFullYear();});
var burger=document.querySelector(".burger"),nav=document.getElementById("main-nav");
if(burger&&nav){burger.addEventListener("click",function(){var open=nav.classList.toggle("open");burger.setAttribute("aria-expanded",open);});}

/* ---------- slot engine (shared with booking.js) ---------- */
function toMin(t){var p=t.split(":");return (+p[0])*60+(+p[1]);}
function toTime(m){var h=Math.floor(m/60),mm=m%60;return (h<10?"0":"")+h+":"+(mm<10?"0":"")+mm;}
function seeded(str){var h=2166136261;for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0)/4294967295;}
/* Deterministic sample "already booked" pattern so the demo is stable. */
function isBooked(dateISO,stylistId,startMin){return seeded(dateISO+"|"+stylistId+"|"+startMin)<0.32;}
function slotsFor(date,service,stylistId){
  var hrs=D.hours[date.getDay()]; if(!hrs) return [];
  var open=toMin(hrs[0]),close=toMin(hrs[1]),out=[],now=new Date();
  var iso=date.toISOString().slice(0,10);
  for(var s=open;s<close;s+=D.slotStepMin){
    var end=s+service.dur,reason="";
    if(end>close) reason="Ends "+toTime(end)+" · after "+hrs[1]+" close";
    else if(date.toDateString()===now.toDateString() && s<=now.getHours()*60+now.getMinutes()) reason="In the past";
    else if(stylistId && isBooked(iso,stylistId,s)) reason="Booked";
    out.push({start:s,label:toTime(s),end:end,ok:!reason,reason:reason});
  }
  return out;
}
function nextOpen(service,stylistId){
  for(var d=0;d<14;d++){var date=new Date();date.setDate(date.getDate()+d);
    var s=slotsFor(date,service,stylistId).filter(function(x){return x.ok;})[0];
    if(s) return {date:date,slot:s};}
  return null;
}
function fmtDur(m){return m>=60?(Math.floor(m/60)+" h"+(m%60?" "+(m%60)+" min":"")):(m+" min");}
function money(n){return "$"+(Math.round(n*100)/100).toFixed(n%1?2:0);}
function depositFor(service,price){
  return (service.dur>=D.deposit.minMinutes||price>=D.deposit.minPrice)
    ? Math.round(price*D.deposit.percent)/100 : 0;
}
window.OndaraEngine={slotsFor:slotsFor,nextOpen:nextOpen,fmtDur:fmtDur,money:money,depositFor:depositFor,toTime:toTime};

/* ---------- service lists ---------- */
var level=1;
function svcRow(s,bookHref){
  return '<div class="svc-row"><div><h3>'+s.name+'</h3><p>'+s.desc+'</p></div>'+
    '<span class="dur-chip">'+fmtDur(s.dur)+'</span>'+
    '<span class="svc-price">'+money(s.price*level)+'</span>'+
    '<a class="btn btn-ghost svc-book" href="'+(bookHref||("booking.html?service="+s.id))+'">Book</a></div>';
}
function renderServices(){
  document.querySelectorAll("[data-services]").forEach(function(el){
    var cat=el.getAttribute("data-cat");
    var list=D.services.filter(function(s){return cat==="popular"?s.popular:s.cat===cat;});
    el.innerHTML=list.map(function(s){return svcRow(s);}).join("");
  });
}
renderServices();
document.querySelectorAll(".level-btn").forEach(function(b){
  b.addEventListener("click",function(){
    level=parseFloat(b.getAttribute("data-level"));
    document.querySelectorAll(".level-btn").forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b);});
    renderServices();
  });
});

/* ---------- stylist cards ---------- */
function stylistCard(st){
  var first=D.services.filter(function(s){return st.services.indexOf(s.id)>-1;})[0];
  var nx=first?nextOpen(first,st.id):null;
  var when=nx?((nx.date.toDateString()===new Date().toDateString()?"Today":nx.date.toLocaleDateString(undefined,{weekday:"short"}))+" "+nx.slot.label):"Ask us";
  return '<article class="stylist-card"><img src="'+st.img+'" alt="'+st.name+' at work (demo photo)" loading="lazy">'+
    '<div class="stylist-body"><h3>'+st.name+'</h3><p class="stylist-role">'+st.role+' · SAMPLE</p>'+
    '<p>'+st.bio+'</p><div class="stylist-meta"><span class="chip chip-tint">★ '+st.rating.toFixed(1)+' ('+st.reviews+' sample)</span>'+
    '<span class="chip chip-tint">Next: '+when+'</span></div>'+
    '<a class="btn btn-ink" href="stylist.html?id='+st.id+'">View &amp; book</a></div></article>';
}
document.querySelectorAll("[data-stylists]").forEach(function(el){
  var n=el.getAttribute("data-stylists");
  var list=n==="all"?D.stylists:D.stylists.slice(0,parseInt(n,10));
  el.innerHTML=list.map(stylistCard).join("");
});

/* stylist detail */
var detail=document.querySelector("[data-stylist-detail]");
if(detail){
  var id=new URLSearchParams(location.search).get("id")||D.stylists[0].id;
  var st=D.stylists.filter(function(x){return x.id===id;})[0]||D.stylists[0];
  document.title=st.name+" — Ondara Salon & Barbershop Template";
  detail.innerHTML='<div class="split"><img class="split-img" src="'+st.img+'" alt="'+st.name+' (demo photo)">'+
    '<div><p class="eyebrow">'+st.role+' · SAMPLE</p><h1>'+st.name+'</h1><p class="lede">'+st.bio+'</p>'+
    '<div class="stylist-meta"><span class="chip chip-tint">★ '+st.rating.toFixed(1)+' ('+st.reviews+' sample reviews)</span>'+
    '<span class="chip chip-tint">Level pricing ×'+st.level+'</span></div>'+
    '<a class="btn btn-clay" href="booking.html?stylist='+st.id+'">Book with '+st.name.split(" ")[0]+'</a></div></div>';
  var svcEl=document.querySelector("[data-stylist-services]");
  if(svcEl){level=st.level;
    svcEl.innerHTML=D.services.filter(function(s){return st.services.indexOf(s.id)>-1;})
      .map(function(s){return svcRow(s,"booking.html?service="+s.id+"&stylist="+st.id);}).join("");}
}

/* ---------- homepage today slots ---------- */
var todayEl=document.querySelector("[data-today-slots]");
if(todayEl){
  var svc=D.services[0],today=new Date(),shown=0,html="";
  var anyStylist=D.stylists[0].id;
  slotsFor(today,svc,anyStylist).forEach(function(s){
    if(shown>=6||s.start<9*60) return;
    if(!s.ok&&s.reason==="In the past") return;
    html+='<a class="slot-chip" '+(s.ok?'href="booking.html?service='+svc.id+'"':'aria-disabled="true" style="text-decoration:line-through;background:var(--sand);color:var(--faint)" title="'+s.reason+'"')+'>'+s.label+'</a>';
    shown++;
  });
  todayEl.innerHTML=html||'<span class="fineprint">Fully booked today (sample) — see tomorrow in the booking flow.</span>';
}

/* gift cards + contact demo */
document.querySelectorAll("[data-gift]").forEach(function(b){
  b.addEventListener("click",function(){
    var note=document.querySelector("[data-gift-note]");
    if(note) note.textContent="Demo only: a $"+b.getAttribute("data-gift")+" card would hand off to your payment link here. Nothing was charged.";
  });
});
var cf=document.querySelector("[data-contact-form]");
if(cf){cf.addEventListener("submit",function(e){e.preventDefault();
  var err=document.querySelector("[data-contact-error]");
  if(!cf.name.value.trim()||!cf.email.value.includes("@")||!cf.message.value.trim()){
    err.hidden=false;err.textContent="Please add your name, a valid email and a message.";return;}
  err.hidden=true;
  document.querySelector("[data-contact-note]").textContent="Demo only: your message was not sent. Connect a form service before launch.";
  cf.reset();
});}
})();
