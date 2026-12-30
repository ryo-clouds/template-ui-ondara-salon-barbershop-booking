
(function(){
"use strict";
var D=window.ONDARA,E=window.OndaraEngine;
var params=new URLSearchParams(location.search);
var state={service:null,stylist:null,date:null,slot:null,step:1};

/* ---------- confirmation page ---------- */
var conf=document.querySelector("[data-confirmation]");
if(conf){
  var raw=null;try{raw=sessionStorage.getItem("ondara-booking");}catch(e){}
  if(!raw){conf.innerHTML='<div class="confirm-card"><p>No booking in this browser session yet.</p><a class="btn btn-clay" href="booking.html">Start a booking</a></div>';return;}
  var b=JSON.parse(raw);
  conf.innerHTML='<div class="confirm-card"><span class="appt-label" style="color:#C9B696">Appointment · SAMPLE</span>'+
    '<p class="ref-code">'+b.ref+'</p><div class="appt-perf"></div>'+
    row("Service",b.service+" · "+E.fmtDur(b.dur))+row("Stylist",b.stylist)+
    row("When",b.dateLabel+" · "+b.time+"–"+b.endTime)+row("Name",b.name)+
    row("Price",E.money(b.price))+
    row("Deposit",b.deposit>0?E.money(b.deposit)+" due to hold the chair":"$0 — pay at the shop")+
    row("Free cancellation","up to "+D.deposit.freeCancelHours+" h before")+
    '<div class="confirm-actions"><button type="button" class="btn btn-clay" data-ics>Add to calendar (.ics)</button>'+
    '<a class="btn btn-ghost" style="color:#F7F1E6;border-color:#F7F1E6" target="_blank" rel="noopener" href="https://wa.me/15550102030?text='+
    encodeURIComponent("Hi Ondara (sample), I booked "+b.service+" with "+b.stylist+" on "+b.dateLabel+" at "+b.time+". Ref "+b.ref)+
    '">Send via WhatsApp (sample number)</a></div></div>';
  function row(k,v){return '<div class="sum-row"><span>'+k+'</span><strong>'+v+'</strong></div>';}
  conf.querySelector("[data-ics]").addEventListener("click",function(){
    var dt=b.dateISO.replace(/-/g,"")+"T"+b.time.replace(":","")+"00";
    var dtEnd=b.dateISO.replace(/-/g,"")+"T"+b.endTime.replace(":","")+"00";
    var ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Ondara Template//EN","BEGIN:VEVENT",
      "UID:"+b.ref+"@ondara.sample","DTSTART:"+dt,"DTEND:"+dtEnd,
      "SUMMARY:"+b.service+" with "+b.stylist+" (Ondara sample)",
      "DESCRIPTION:Ref "+b.ref+". Sample booking from the Ondara template demo.",
      "END:VEVENT","END:VCALENDAR"].join("\r\n");
    var a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));
    a.download="ondara-"+b.ref+".ics";a.click();URL.revokeObjectURL(a.href);
  });
  return;
}

/* ---------- booking flow ---------- */
var svcEl=document.querySelector("[data-booking-services]");
if(!svcEl) return;
var styEl=document.querySelector("[data-booking-stylists]");
var dateEl=document.querySelector("[data-date-row]");
var slotEl=document.querySelector("[data-slot-grid]");
var slotNote=document.querySelector("[data-slot-note]");
var matchNote=document.querySelector("[data-match-note]");
var summary=document.querySelector("[data-summary]");
var nextBtn=document.querySelector("[data-step-next]");
var backBtn=document.querySelector("[data-step-back]");

function price(){return state.service&&state.stylist?Math.round(state.service.price*state.stylist.level*100)/100:(state.service?state.service.price:0);}
function renderSummary(){
  if(!state.service){summary.innerHTML='<p class="fineprint">Pick a service to start. The summary, deposit and cancellation terms update as you go.</p>';return;}
  var p=price(),dep=E.depositFor(state.service,p);
  summary.innerHTML=
    srow("Service",state.service.name+" · "+E.fmtDur(state.service.dur))+
    srow("Stylist",state.stylist?state.stylist.name:"Not chosen yet")+
    srow("When",state.date&&state.slot?state.date.toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short"})+" · "+state.slot.label+"–"+E.toTime(state.slot.end):"Not chosen yet")+
    srow("Price",E.money(p)+(state.stylist&&state.stylist.level!==1?" (level ×"+state.stylist.level+")":""))+
    srow("Deposit",dep>0?E.money(dep)+" ("+D.deposit.percent+"%) to hold the chair":"$0 — pay at the shop")+
    '<p class="fineprint">Free cancellation up to '+D.deposit.freeCancelHours+' h before. '+
    (dep>0?"Inside that window the deposit is kept (sample policy).":"No deposit on this service (sample policy).")+'</p>';
  function srow(k,v){return '<div class="sum-row"><span>'+k+'</span><strong>'+v+'</strong></div>';}
}
function renderServices(){
  svcEl.innerHTML=D.services.map(function(s){
    return '<div class="svc-row pick-row'+(state.service&&state.service.id===s.id?" sel":"")+'" role="button" tabindex="0" aria-pressed="'+!!(state.service&&state.service.id===s.id)+'" data-pick-service="'+s.id+'">'+
    '<div><h3>'+s.name+'</h3><p>'+s.desc+'</p></div><span class="dur-chip">'+E.fmtDur(s.dur)+'</span>'+
    '<span class="svc-price">from '+E.money(s.price)+'</span><span class="chip chip-tint">'+(state.service&&state.service.id===s.id?"Selected":"Select")+'</span></div>';
  }).join("");
  svcEl.querySelectorAll("[data-pick-service]").forEach(function(el){
    function pick(){state.service=D.services.filter(function(s){return s.id===el.getAttribute("data-pick-service");})[0];
      if(state.stylist&&state.stylist.services.indexOf(state.service.id)===-1) state.stylist=null;
      state.slot=null;renderServices();renderStylists();renderSlots();renderSummary();syncNav();}
    el.addEventListener("click",pick);
    el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();pick();}});
  });
}
function renderStylists(){
  if(!state.service){styEl.innerHTML="";return;}
  var ok=D.stylists.filter(function(st){return st.services.indexOf(state.service.id)>-1;});
  var no=D.stylists.filter(function(st){return st.services.indexOf(state.service.id)===-1;});
  matchNote.textContent=ok.length+" of "+D.stylists.length+" stylists offer "+state.service.name+
    (no.length?"; "+no.map(function(s){return s.name;}).join(", ")+" don't, so they are not bookable for it.":".");
  styEl.innerHTML=ok.map(function(st){
    var nx=E.nextOpen(state.service,st.id);
    return '<button type="button" class="stylist-card pick'+(state.stylist&&state.stylist.id===st.id?" sel":"")+'" data-pick-stylist="'+st.id+'" aria-pressed="'+!!(state.stylist&&state.stylist.id===st.id)+'">'+
    '<img src="'+st.img+'" alt="" loading="lazy"><div class="stylist-body"><h3>'+st.name+'</h3>'+
    '<p class="stylist-role">'+st.role+' · ×'+st.level+'</p>'+
    '<div class="stylist-meta"><span class="chip chip-tint">★ '+st.rating.toFixed(1)+'</span>'+
    '<span class="chip chip-tint">'+E.money(Math.round(state.service.price*st.level*100)/100)+'</span>'+
    (nx?'<span class="chip chip-tint">Next '+nx.slot.label+'</span>':"")+'</div></div></button>';
  }).join("");
  styEl.querySelectorAll("[data-pick-stylist]").forEach(function(el){
    el.addEventListener("click",function(){
      state.stylist=D.stylists.filter(function(s){return s.id===el.getAttribute("data-pick-stylist");})[0];
      state.slot=null;renderStylists();renderSlots();renderSummary();syncNav();
    });
  });
}
function renderDates(){
  var html="";
  for(var d=0;d<7;d++){var date=new Date();date.setDate(date.getDate()+d);
    var iso=date.toISOString().slice(0,10);
    var closed=!D.hours[date.getDay()];
    html+='<button type="button" class="date-btn'+(state.date&&state.date.toDateString()===date.toDateString()?" sel":"")+'" data-pick-date="'+iso+'" '+(closed?"disabled":"")+' aria-pressed="'+!!(state.date&&state.date.toDateString()===date.toDateString())+'">'+
      '<small>'+(d===0?"Today":date.toLocaleDateString(undefined,{weekday:"short"}))+'</small>'+
      date.getDate()+" "+date.toLocaleDateString(undefined,{month:"short"})+(closed?" · closed":"")+'</button>';
  }
  dateEl.innerHTML=html;
  dateEl.querySelectorAll("[data-pick-date]").forEach(function(el){
    el.addEventListener("click",function(){
      state.date=new Date(el.getAttribute("data-pick-date")+"T12:00:00");
      state.slot=null;renderDates();renderSlots();renderSummary();syncNav();
    });
  });
}
function renderSlots(){
  if(!state.service||!state.stylist||!state.date){slotEl.innerHTML="";slotNote.textContent="";return;}
  var hrs=D.hours[state.date.getDay()];
  slotNote.textContent=state.service.name+" ("+E.fmtDur(state.service.dur)+") with "+state.stylist.name+
    " · open "+hrs[0]+"–"+hrs[1]+" · last honest start "+E.toTime((+hrs[1].split(":")[0])*60+(+hrs[1].split(":")[1])-state.service.dur)+".";
  slotEl.innerHTML=E.slotsFor(state.date,state.service,state.stylist.id).map(function(s){
    return '<button type="button" class="slot-btn'+(state.slot&&state.slot.start===s.start?" sel":"")+'" data-pick-slot="'+s.start+'" '+(s.ok?"":"disabled")+' aria-pressed="'+!!(state.slot&&state.slot.start===s.start)+'">'+
      s.label+'<small>'+(s.ok?"ends "+E.toTime(s.end):s.reason)+'</small></button>';
  }).join("");
  slotEl.querySelectorAll("[data-pick-slot]").forEach(function(el){
    el.addEventListener("click",function(){
      var start=+el.getAttribute("data-pick-slot");
      state.slot=E.slotsFor(state.date,state.service,state.stylist.id).filter(function(s){return s.start===start;})[0];
      renderSlots();renderSummary();syncNav();
    });
  });
}
function showStep(n){
  state.step=n;
  document.querySelectorAll("[data-panel]").forEach(function(p){p.hidden=+p.getAttribute("data-panel")!==n;});
  document.querySelectorAll("[data-step-dot]").forEach(function(d){d.classList.toggle("on",+d.getAttribute("data-step-dot")<=n);});
  backBtn.hidden=n===1;nextBtn.hidden=n===4;
  syncNav();
}
function syncNav(){
  nextBtn.disabled=!(state.step===1?state.service:state.step===2?state.stylist:state.step===3?(state.date&&state.slot):true);
  nextBtn.textContent=state.step===3?"Continue to details":"Continue";
}
nextBtn.addEventListener("click",function(){if(state.step<4)showStep(state.step+1);});
backBtn.addEventListener("click",function(){if(state.step>1)showStep(state.step-1);});

/* preselect from query params */
var preSvc=params.get("service"),preSty=params.get("stylist");
if(preSvc) state.service=D.services.filter(function(s){return s.id===preSvc;})[0]||null;
if(preSty){var cand=D.stylists.filter(function(s){return s.id===preSty;})[0];
  if(cand&&(!state.service||cand.services.indexOf(state.service.id)>-1)) state.stylist=cand;}
state.date=new Date();
renderServices();renderStylists();renderDates();renderSlots();renderSummary();
showStep(state.service&&state.stylist?3:state.service?2:1);

var form=document.querySelector("[data-booking-form]");
form.addEventListener("submit",function(e){
  e.preventDefault();
  var err=document.querySelector("[data-form-error]");
  if(!form.name.value.trim()||form.phone.value.replace(/\D/g,"").length<7){
    err.hidden=false;err.textContent="Please add your name and a phone/WhatsApp number (7+ digits) so the salon can confirm.";return;}
  err.hidden=true;
  var p=price();
  var booking={
    ref:"OND-"+Math.random().toString(36).slice(2,7).toUpperCase(),
    service:state.service.name,dur:state.service.dur,stylist:state.stylist.name,
    dateISO:state.date.toISOString().slice(0,10),
    dateLabel:state.date.toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long"}),
    time:state.slot.label,endTime:E.toTime(state.slot.end),
    name:form.name.value.trim(),price:p,deposit:E.depositFor(state.service,p)
  };
  try{sessionStorage.setItem("ondara-booking",JSON.stringify(booking));}catch(ex){}
  location.href="confirmation.html";
});
})();
