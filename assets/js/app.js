const menuButton=document.querySelector(".menu");
const nav=document.querySelector("header nav");
/* Keep one explicit Home link at the top of every page menu. */
if(nav){
 nav.querySelectorAll(":scope > a").forEach(a=>{if(a.textContent.trim().toLowerCase()==="home")a.remove();});
 const home=document.createElement("a");
 home.className="home-nav-link";
 home.textContent="Home";
 home.href="https://astrotalker.ojilztag.com/";
 home.style.cssText="display:flex!important;visibility:visible!important;opacity:1!important;";
 nav.insertBefore(home,nav.firstElementChild);
}
menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
document.querySelectorAll("header nav a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false");}));
document.querySelector("#year")?.replaceChildren(String(new Date().getFullYear()));
document.querySelectorAll(".shared-consultation-form").forEach(form=>form.addEventListener("submit",event=>{
 event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);
 const fields=[["Name",data.get("name")],["Mobile",data.get("mobile")],["Gender",data.get("gender")],["Date of Birth",data.get("dob")],["Time of Birth",data.get("birthTime")||"Not provided"],["Consultation Type",data.get("consultationType")],["Kerala District",data.get("district")||"Not specified"],["Birth Place",data.get("birthPlace")]];
 const message="ASTRO TALKER — CONSULTATION REQUEST\n\n"+fields.map(([k,v])=>k+": "+v).join("\n")+"\n\nPlease contact me regarding this consultation request.";
 window.open("https://wa.me/919447342070?text="+encodeURIComponent(message),"_blank","noopener");
}));
function shareSite(){const shareText="🌼 ASTRO TALKER 🌼\nBLACK • DEEP • PRECISE\nPersonalized Guidance • Career • Love • Business • Life\nhttps://astrotalker.in/";const data={title:"ASTRO TALKER",text:shareText,url:"https://astrotalker.in/"};if(navigator.share){navigator.share(data).catch(e=>{if(e?.name!=="AbortError")window.open("https://wa.me/?text="+encodeURIComponent(shareText),"_blank","noopener");});}else{window.open("https://wa.me/?text="+encodeURIComponent(shareText),"_blank","noopener");}}
document.querySelector("#shareButton")?.addEventListener("click",shareSite);
const players=document.querySelectorAll(".astro-media-player");players.forEach(current=>current.addEventListener("play",()=>players.forEach(other=>{if(other!==current){other.pause();try{other.currentTime=0;}catch(e){}}})));

/* Backward-compatible submit for the compact name/mobile form on inner pages */
document.querySelectorAll(".shared-consultation-form button[type='button']").forEach(button=>button.addEventListener("click",()=>{
 const form=button.closest("form");if(!form||!form.reportValidity())return;
 const name=form.querySelector("[name='name']")?.value.trim()||"";
 const mobile=form.querySelector("[name='mobile']")?.value.trim()||"";
 const message="ASTRO TALKER — CONSULTATION REQUEST\\nName: "+name+"\\nMobile: "+mobile+"\\nI would like to request an Astrology Consultation. Please contact me during consultation hours.";
 window.open("https://wa.me/919447342070?text="+encodeURIComponent(message),"_blank","noopener");
}));

/* Match the supplied district selector: Not from Kerala first, then Kerala districts.
   Show the outside-Kerala place field only for that selection. */
document.querySelectorAll(".shared-consultation-form").forEach(form=>{
 const district=form.querySelector("#consultDistrict");
 const placeField=form.querySelector("#birthPlaceField");
 const place=form.querySelector("#consultBirthPlace");
 if(!district||!placeField||!place)return;
 const syncBirthPlace=()=>{
  const outside=district.value==="Not from Kerala";
  placeField.hidden=!outside;
  place.disabled=!outside;
  place.required=outside;
  if(!outside)place.value="";
 };
 district.addEventListener("change",syncBirthPlace);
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


/* Custom swipe-wheel Date & Time selector for Astro Talker consultation form. */
(()=>{
 const modal=document.getElementById("astroWheelPicker");
 const dob=document.getElementById("consultDob");
 const time=document.getElementById("consultBirthTime");
 if(!modal||!dob||!time)return;
 const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 const state={day:1,month:1,year:2000,hour:12,minute:0,ampm:"AM"};
 const wheels={};
 const pad=n=>String(n).padStart(2,"0");
 const daysInMonth=()=>new Date(state.year,state.month,0).getDate();
 function valuesFor(key){
  if(key==="day")return Array.from({length:daysInMonth()},(_,i)=>i+1);
  if(key==="month")return months.map((_,i)=>i+1);
  if(key==="year"){const currentYear=new Date().getFullYear();return Array.from({length:101},(_,i)=>currentYear-i);}
  if(key==="hour")return Array.from({length:12},(_,i)=>i+1);
  if(key==="minute")return Array.from({length:60},(_,i)=>i);
  return ["AM","PM"];
 }
 function renderWheel(key){
  const el=wheels[key];if(!el)return;
  const vals=valuesFor(key);el.innerHTML="";
  vals.forEach(v=>{const b=document.createElement("button");b.type="button";b.className="astro-wheel-option";b.textContent=key==="month"?months[v-1]:key==="minute"?pad(v):v;b.dataset.value=v;b.addEventListener("click",()=>{state[key]=key==="ampm"?v:Number(v);if(key==="month"&&state.day>daysInMonth())state.day=daysInMonth();renderAll();});el.appendChild(b);});
  const selected=[...el.children].find(b=>String(b.dataset.value)===String(state[key]));
  if(selected)el.scrollTop=selected.offsetTop-el.clientHeight/2+selected.clientHeight/2;
 }
 function renderAll(){Object.keys(wheels).forEach(renderWheel);}
 Object.keys(state).forEach(k=>wheels[k]=modal.querySelector('[data-wheel="'+k+'"]'));
 function open(){
  const now=new Date();
  const d=dob.value?new Date(dob.value+"T12:00:00"):now;
  if(!Number.isNaN(d.getTime())){state.day=d.getDate();state.month=d.getMonth()+1;state.year=d.getFullYear();}
  const currentHour=now.getHours();
  const defaultHour=((currentHour+11)%12)+1;
  const tm=(time.value||"").match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if(tm){let h=Number(tm[1]);state.ampm=(tm[3]|| (h>=12?"PM":"AM")).toUpperCase();state.hour=((h+11)%12)+1;state.minute=Number(tm[2]);}
  else{state.hour=defaultHour;state.minute=now.getMinutes();state.ampm=currentHour>=12?"PM":"AM";}
  modal.hidden=false;modal.setAttribute("aria-hidden","false");document.body.classList.add("astro-wheel-open");
  renderAll();
  requestAnimationFrame(()=>renderAll());
 }
 function close(){modal.hidden=true;modal.setAttribute("aria-hidden","true");document.body.classList.remove("astro-wheel-open");}
 dob.addEventListener("click",open);time.addEventListener("click",open);
 modal.querySelector("#astroWheelClose").addEventListener("click",close);
 modal.querySelector("#astroWheelCancel").addEventListener("click",close);
 modal.addEventListener("click",e=>{if(e.target===modal)close();});
 modal.querySelector("#astroWheelSet").addEventListener("click",()=>{
  if(state.day>daysInMonth())state.day=daysInMonth();
  dob.value=state.year+"-"+pad(state.month)+"-"+pad(state.day);
  time.value=pad(state.hour)+":"+pad(state.minute)+" "+state.ampm;
  dob.dispatchEvent(new Event("change",{bubbles:true}));time.dispatchEvent(new Event("change",{bubbles:true}));close();
 });
 Object.keys(wheels).forEach(key=>{
  let timer;wheels[key].addEventListener("scroll",()=>{
   clearTimeout(timer);timer=setTimeout(()=>{
    const el=wheels[key],center=el.scrollTop+el.clientHeight/2;
    let best=null,dist=Infinity;
    [...el.children].forEach(b=>{const d=Math.abs(b.offsetTop+b.offsetHeight/2-center);if(d<dist){dist=d;best=b;}});
    if(best){state[key]=key==="ampm"?best.dataset.value:Number(best.dataset.value);if(key==="month"&&state.day>daysInMonth())state.day=daysInMonth();renderAll();}
   },90);
  },{passive:true});
 });
})();
