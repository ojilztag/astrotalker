/* Unified navigation controller: one active link, accessible toggle, close on selection/outside/Escape. */
(()=>{
 const header=document.querySelector(".site-header");
 const button=header?.querySelector(".menu");
 const nav=header?.querySelector(":scope > nav");
 if(!header||!button||!nav)return;
 const normalize=raw=>{
  const u=new URL(raw,location.href);let p=u.pathname;
  while(p.length>1&&p.endsWith("/"))p=p.slice(0,-1);
  if(p.endsWith("/index.html"))p=p.slice(0,-11)||"/";
  return {path:p||"/",hash:u.hash};
 };
 const here=normalize(location.href);let active=null;
 nav.querySelectorAll(":scope > a[href]").forEach(a=>{
  a.classList.remove("is-current");a.removeAttribute("aria-current");
  const to=normalize(a.getAttribute("href"));
  if(to.path===here.path&&(!to.hash||to.hash===here.hash))active=a;
 });
 if(active){active.classList.add("is-current");active.setAttribute("aria-current","page");}
 const setOpen=open=>{
  nav.classList.toggle("open",open);button.setAttribute("aria-expanded",String(open));
  button.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  button.textContent=open?"×":"☰";
 };
 button.addEventListener("click",()=>setOpen(!nav.classList.contains("open")));
 nav.addEventListener("click",event=>{if(event.target.closest("a"))setOpen(false);});
 document.addEventListener("click",event=>{if(nav.classList.contains("open")&&!header.contains(event.target))setOpen(false);});
 document.addEventListener("keydown",event=>{if(event.key==="Escape")setOpen(false);});
 window.addEventListener("resize",()=>{if(window.innerWidth>980)setOpen(false);});
})();
document.querySelector("#year")?.replaceChildren(String(new Date().getFullYear()));
/* Clear each inline validation message as soon as its own field is corrected. */
document.querySelectorAll(".shared-consultation-form").forEach(form=>{
 const clearFieldError=control=>{
  if(!control)return;
  if(String(control.value||"").trim()){
   control.setCustomValidity("");
   control.setAttribute("aria-invalid","false");
   const field=control.closest(".form-field");
   field?.classList.remove("has-validation-error");
   field?.querySelector(".field-validation-error")?.remove();
  }
 };
 form.querySelectorAll("input,select,textarea").forEach(control=>{
  control.addEventListener("input",()=>clearFieldError(control));
  control.addEventListener("change",()=>clearFieldError(control));
 });
});
document.querySelectorAll(".shared-consultation-form").forEach(form=>form.addEventListener("submit",event=>{
 event.preventDefault();
 const data=new FormData(form);
 const requiredNames=["name","mobile","gender","dob","birthTime","consultationType","district"];
 const district=String(data.get("district")||"").trim();
 const birthPlace=String(data.get("birthPlace")||"").trim();
 const checks=requiredNames.map(key=>({control:form.querySelector(`[name="${key}"]`),message:"Please complete this field before submitting."}));
 const place=form.querySelector("[name=\"birthPlace\"]");
 if(place){
  const requiredPlace=district==="Not from Kerala";
  place.required=requiredPlace;
  place.disabled=!requiredPlace;
  if(requiredPlace)checks.push({control:place,message:"Please enter your birth place before submitting."});
 }
 const missing=[];
 checks.forEach(({control,message})=>{
  if(!control)return;
  const empty=!String(control.value||"").trim();
  const field=control.closest(".form-field");
  let note=field?.querySelector(".field-validation-error");
  if(empty){
   missing.push(control);
   control.setAttribute("aria-invalid","true");
   if(field)field.classList.add("has-validation-error");
   if(!note&&field){note=document.createElement("span");note.className="field-validation-error";note.setAttribute("role","alert");field.appendChild(note);}
   if(note)note.textContent=message;
  }else{
   control.setAttribute("aria-invalid","false");
   field?.classList.remove("has-validation-error");
   note?.remove();
  }
  control.setCustomValidity("");
 });
 if(missing.length){
  const first=missing[0];
  first.scrollIntoView({behavior:"smooth",block:"center"});
  first.focus({preventScroll:true});
  return;
 }
 const fields=[["Name",data.get("name")],["Mobile Number",data.get("mobile")],["Gender",data.get("gender")],["Date of Birth",data.get("dob")],["Time of Birth",data.get("birthTime")],["Consultation Type",data.get("consultationType")],["Birth District",district]];
 if(district==="Not from Kerala"&&birthPlace)fields.push(["Birth Place",birthPlace]);
 const isHoroscope=String(data.get("consultationType")||"").toLowerCase().includes("horoscope");
 const heading=isHoroscope?"ASTRO TALKER — HOROSCOPE CONSULTATION REQUEST":"ASTRO TALKER — CONSULTATION REQUEST";
 const message="*"+heading+"*\n\n"+fields.map(([k,v])=>"*"+k+":* "+v).join("\n")+"\n\n*CONSULTATION & RESPONSE INFORMATION*\nThis is a consultation request, not an instant horoscope report.\nYour submitted details will be used for consultation purposes only.\n*Consultation Hours:* 10:00 AM – 5:00 PM\n*Response Time:* May vary depending on request volume. We will contact you during consultation hours.\n*Consultation Dakshina:* Applicable.\n\nPlease review my details and contact me regarding this consultation request.";
 window.open("https://wa.me/919447342070?text="+encodeURIComponent(message),"_blank","noopener");
}));
function shareSite(){const pageUrl=window.location.href;const shareText="🌼 ASTRO TALKER 🌼\\nBLACK • DEEP • PRECISE\\nPersonalized Guidance • Career • Love • Business • Life\\n"+pageUrl;const data={title:"ASTRO TALKER",text:shareText,url:pageUrl};if(navigator.share){navigator.share(data).catch(e=>{if(e?.name!=="AbortError")window.open("https://wa.me/?text="+encodeURIComponent(shareText),"_blank","noopener");});}else{window.open("https://wa.me/?text="+encodeURIComponent(shareText),"_blank","noopener");}}
document.querySelector("#shareButton")?.addEventListener("click",shareSite);
document.querySelector("#commentButton")?.addEventListener("click",()=>{const pageUrl=window.location.href;const message="Hello Astro Talker, I would like to share my comment or feedback about this page:\\n"+pageUrl+"\\n\\nMy comment:";window.open("https://wa.me/919447342070?text="+encodeURIComponent(message),"_blank","noopener");});
const players=document.querySelectorAll(".astro-media-player");players.forEach(current=>current.addEventListener("play",()=>players.forEach(other=>{if(other!==current){other.pause();try{other.currentTime=0;}catch(e){}}})));

/* Outside-Kerala birth place: keep this field separate and reveal it only for the outside option. */
document.querySelectorAll(".shared-consultation-form").forEach(form=>{
 const district=form.querySelector('[name="district"]');
 const placeField=form.querySelector("#birthPlaceField");
 const place=form.querySelector('[name="birthPlace"]');
 if(!district||!placeField||!place)return;
 const syncBirthPlace=()=>{
  const outside=district.value.trim()==="Not from Kerala";
  placeField.hidden=!outside;
  place.disabled=!outside;
  place.required=outside;
  place.setAttribute("aria-hidden",String(!outside));
  if(!outside){
   place.value="";
   place.setCustomValidity("");
   place.removeAttribute("aria-invalid");
   placeField.classList.remove("has-validation-error");
   placeField.querySelector(".field-validation-error")?.remove();
  }
 };
 district.addEventListener("change",syncBirthPlace);
 district.addEventListener("input",syncBirthPlace);
 syncBirthPlace();
});
/* Mobile navigation: keep Services submenu selectable and close cleanly */
document.querySelectorAll("header nav .services > button").forEach(button=>{
 button.setAttribute("aria-expanded","false");
 button.addEventListener("click",()=>{
  const group=button.closest(".services");
  const expanded=group.classList.toggle("open");
  button.setAttribute("aria-expanded",String(expanded));
 });
});
document.querySelectorAll("header nav a").forEach(link=>link.addEventListener("click",()=>{
 const group=link.closest(".services");
 if(group){group.classList.remove("open");group.querySelector("button")?.setAttribute("aria-expanded","false");}
}));


/* Inline date/time wheel pickers — exact row-centre snapping. */
(()=>{
 const dob=document.getElementById("consultDob"),time=document.getElementById("consultBirthTime");
 const datePanel=document.getElementById("consultDatePicker"),timePanel=document.getElementById("consultTimePicker");
 if(!dob||!time||!datePanel||!timePanel)return;
 const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 const pad=n=>String(n).padStart(2,"0");
 const now=()=>new Date();
 const state={day:now().getDate(),month:now().getMonth()+1,year:now().getFullYear(),hour:12,minute:0,ampm:"AM"};
 let activePanel=null;
 function daysInMonth(){return new Date(state.year,state.month,0).getDate();}
 function clampDate(){
  const current=now();
  const maxMonth=state.year===current.getFullYear()?current.getMonth()+1:12;
  state.month=Math.min(state.month,maxMonth);
  state.day=Math.min(state.day,daysInMonth());
  if(state.year===current.getFullYear()&&state.month===current.getMonth()+1)state.day=Math.min(state.day,current.getDate());
 }
 function optionsFor(key){
  if(key==="day"){clampDate();return Array.from({length:daysInMonth()},(_,i)=>i+1).filter(d=>state.year!==now().getFullYear()||state.month!==now().getMonth()+1||d<=now().getDate());}
  if(key==="month"){const limit=state.year===now().getFullYear()?now().getMonth()+1:12;return months.slice(0,limit).map((_,i)=>i+1);}
  if(key==="year"){const y=now().getFullYear();return Array.from({length:101},(_,i)=>y-i);}
  if(key==="hour")return Array.from({length:12},(_,i)=>i+1);
  if(key==="minute")return Array.from({length:60},(_,i)=>i);
  return ["AM","PM"];
 }
 function wheelValue(key,value){return key==="ampm"?String(value):Number(value);}
 function centerOption(wheel,option,behavior){
  if(!wheel||!option)return;
  const top=option.offsetTop-(wheel.clientHeight-option.offsetHeight)/2;
  wheel.scrollTo({top:Math.max(0,Math.min(wheel.scrollHeight-wheel.clientHeight,top)),behavior:behavior||"auto"});
 }
 function renderWheel(panel,key){
  const wheel=panel.querySelector('[data-inline-wheel="'+key+'"]');if(!wheel)return;
  wheel.replaceChildren();
  const spacer=()=>{const el=document.createElement("div");el.className="astro-wheel-spacer";el.setAttribute("aria-hidden","true");wheel.appendChild(el);};
  spacer();
  optionsFor(key).forEach(value=>{
   const button=document.createElement("button");button.type="button";button.className="astro-picker-option";
   button.textContent=key==="month"?months[value-1]:key==="minute"?pad(value):value;
   button.dataset.value=value;
   const selected=String(value)===String(state[key]);
   button.classList.toggle("is-selected",selected);button.setAttribute("aria-pressed",String(selected));
   button.addEventListener("click",()=>{
    state[key]=wheelValue(key,value);
    if(key==="year"||key==="month"){
     clampDate();
     if(key==="year")renderWheel(panel,"month");
     renderWheel(panel,"day");
    }
    updateSelected(wheel,key);
    const chosen=[...wheel.querySelectorAll(".astro-picker-option")].find(item=>String(item.dataset.value)===String(state[key]));
    centerOption(wheel,chosen,"smooth");
   });
   wheel.appendChild(button);
  });
  spacer();
  const selected=[...wheel.querySelectorAll(".astro-picker-option")].find(item=>String(item.dataset.value)===String(state[key]));
  requestAnimationFrame(()=>centerOption(wheel,selected,"auto"));
  if(wheel.dataset.scrollBound!=="true"){
   wheel.dataset.scrollBound="true";
   let settleTimer=0;
   wheel.addEventListener("scroll",()=>{
    clearTimeout(settleTimer);
    settleTimer=setTimeout(()=>{
     const items=[...wheel.querySelectorAll(".astro-picker-option")];if(!items.length)return;
     const center=wheel.getBoundingClientRect().top+wheel.clientHeight/2;
     let nearest=items[0],distance=Infinity;
     items.forEach(item=>{const rect=item.getBoundingClientRect();const d=Math.abs(rect.top+rect.height/2-center);if(d<distance){distance=d;nearest=item;}});
     state[key]=wheelValue(key,nearest.dataset.value);
     updateSelected(wheel,key);
     if(key==="year"||key==="month"){
      clampDate();
      if(key==="year")renderWheel(panel,"month");
      renderWheel(panel,"day");
     }
    },140);
   },{passive:true});
  }
 }
 function updateSelected(wheel,key){
  wheel.querySelectorAll(".astro-picker-option").forEach(item=>{
   const active=String(item.dataset.value)===String(state[key]);
   item.classList.toggle("is-selected",active);item.setAttribute("aria-pressed",String(active));
  });
 }
 function renderPanel(panel,keys){keys.forEach(key=>renderWheel(panel,key));}
 function closePanels(){datePanel.hidden=true;timePanel.hidden=true;activePanel=null;}
 function openDate(){
  const current=now();let parsed=current;
  if(dob.value){const m=dob.value.match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/);if(m){const mi=months.findIndex(x=>x.toLowerCase()===m[2].toLowerCase());if(mi>=0)parsed=new Date(Number(m[3]),mi,Number(m[1]),12);}}
  state.year=Math.min(current.getFullYear(),Math.max(current.getFullYear()-100,parsed.getFullYear()));
  state.month=parsed.getMonth()+1;state.day=parsed.getDate();clampDate();
  closePanels();datePanel.hidden=false;activePanel=datePanel;renderPanel(datePanel,["day","month","year"]);
 }
 function openTime(){
  const current=now(),h=current.getHours();
  const match=(time.value||"").match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if(match){const parsedHour=Number(match[1]);state.hour=((parsedHour+11)%12)+1;state.minute=Math.min(59,Number(match[2]));state.ampm=(match[3]||(parsedHour>=12?"PM":"AM")).toUpperCase();}
  else{state.hour=((h+11)%12)+1;state.minute=current.getMinutes();state.ampm=h>=12?"PM":"AM";}
  closePanels();timePanel.hidden=false;activePanel=timePanel;renderPanel(timePanel,["hour","minute","ampm"]);
 }
 dob.addEventListener("click",openDate);time.addEventListener("click",openTime);
 [datePanel,timePanel].forEach(panel=>panel.querySelector("[data-picker-cancel]").addEventListener("click",closePanels));
 datePanel.querySelector("[data-picker-set]").addEventListener("click",()=>{dob.value=pad(state.day)+" "+months[state.month-1]+" "+state.year;dob.dispatchEvent(new Event("change",{bubbles:true}));closePanels();});
 timePanel.querySelector("[data-picker-set]").addEventListener("click",()=>{time.value=pad(state.hour)+":"+pad(state.minute)+" "+state.ampm;time.dispatchEvent(new Event("change",{bubbles:true}));closePanels();});
 document.addEventListener("click",event=>{if(activePanel&&!activePanel.contains(event.target)&&event.target!==dob&&event.target!==time)closePanels();});
 document.addEventListener("keydown",event=>{if(event.key==="Escape")closePanels();});
})();;



/* Single source of truth: compute exactly one active navigation link from the current URL. */
(()=>{
 const normalize=value=>{
  const url=new URL(value,window.location.href);
  let path=url.pathname;
  while(path.length>1&&path.endsWith("/"))path=path.slice(0,-1);
  if(path.endsWith("/index.html"))path=path.slice(0,-11)||"/";
  if(path==="")path="/";
  return {path,hash:url.hash};
 };
 const current=normalize(window.location.href);
 document.querySelectorAll(".site-header nav").forEach(nav=>{
  let match=null;
  nav.querySelectorAll(":scope > a[href]").forEach(link=>{
   link.classList.remove("is-current");
   link.removeAttribute("aria-current");
   const target=normalize(link.getAttribute("href"));
   const samePath=target.path===current.path;
   const hashMatches=target.hash?target.hash===current.hash:!current.hash;
   if(samePath&&hashMatches)match=link;
  });
  if(match){match.classList.add("is-current");match.setAttribute("aria-current","page");}
 });
})();
