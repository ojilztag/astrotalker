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
 const district=(data.get("district")||"Not specified").trim();
 const birthPlace=(data.get("birthPlace")||"").trim();
 const fields=[["Name",data.get("name")],["Mobile",data.get("mobile")],["Gender",data.get("gender")],["Date of Birth",data.get("dob")],["Time of Birth",data.get("birthTime")||"Not provided"],["Consultation Type",data.get("consultationType")],["Kerala District",district]];
 if(district==="Not from Kerala"&&birthPlace)fields.push(["Birth Place",birthPlace]);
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


/* Inline date/time wheel pickers: panels expand directly below the selected field. */
(()=>{
 const dob=document.getElementById("consultDob"),time=document.getElementById("consultBirthTime");
 const datePanel=document.getElementById("consultDatePicker"),timePanel=document.getElementById("consultTimePicker");
 if(!dob||!time||!datePanel||!timePanel)return;
 const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 const pad=n=>String(n).padStart(2,"0");
 const now=()=>new Date();
 const state={day:1,month:1,year:now().getFullYear(),hour:12,minute:0,ampm:"AM"};
 let activePanel=null;
 function daysInMonth(){return new Date(state.year,state.month,0).getDate();}
 function optionsFor(key){
  if(key==="day")return Array.from({length:daysInMonth()},(_,i)=>i+1);
  if(key==="month")return months.map((_,i)=>i+1);
  if(key==="year"){const y=now().getFullYear();return Array.from({length:101},(_,i)=>y-i);}
  if(key==="hour")return Array.from({length:12},(_,i)=>i+1);
  if(key==="minute")return Array.from({length:60},(_,i)=>i);
  return ["AM","PM"];
 }
 function wheelValue(key,value){return key==="ampm"?String(value):Number(value);}
 function renderPanel(panel,keys){
  keys.forEach(key=>{
   const wheel=panel.querySelector('[data-inline-wheel="'+key+'"]');if(!wheel)return;
   wheel.innerHTML="";
   wheel.style.setProperty("height","180px","important");
   wheel.style.setProperty("min-height","180px","important");
   wheel.style.setProperty("max-height","180px","important");
   wheel.style.setProperty("overflow-y","auto","important");
   wheel.style.setProperty("display","block","important");
   wheel.style.setProperty("background","#f8fafc","important");
   wheel.style.setProperty("border","1px solid #d8dee8","important");
   wheel.style.setProperty("border-radius","12px","important");
   wheel.style.setProperty("scroll-snap-type","y mandatory","important");
   wheel.style.setProperty("scrollbar-width","thin","important");
   const topSpacer=document.createElement("div");topSpacer.className="astro-wheel-spacer";topSpacer.setAttribute("aria-hidden","true");wheel.appendChild(topSpacer);
   optionsFor(key).forEach(value=>{
    const button=document.createElement("button");button.type="button";button.className="astro-picker-option";
    button.textContent=key==="month"?months[value-1]:key==="minute"?pad(value):value;
    button.dataset.value=value;
    [["display","flex"],["align-items","center"],["justify-content","center"],["width","100%"],["height","36px"],["min-height","36px"],["max-height","36px"],["margin","0"],["padding","0 2px"],["border","0"],["border-bottom","1px solid #e7ebf0"],["border-radius","0"],["background","transparent"],["color","#172033"],["-webkit-text-fill-color","#172033"],["font-size","16px"],["font-weight","650"],["box-shadow","none"],["scroll-snap-align","center"]].forEach(([prop,val])=>button.style.setProperty(prop,val,"important"));
    button.setAttribute("aria-pressed",String(String(value)===String(state[key])));
    if(String(value)===String(state[key]))button.classList.add("is-selected");
    button.addEventListener("click",()=>{
     state[key]=wheelValue(key,value);
     if(key==="month"&&state.day>daysInMonth())state.day=daysInMonth();
     renderPanel(panel,keys);
    });
    wheel.appendChild(button);
   });
   const bottomSpacer=document.createElement("div");bottomSpacer.className="astro-wheel-spacer";bottomSpacer.setAttribute("aria-hidden","true");wheel.appendChild(bottomSpacer);
   const selected=[...wheel.querySelectorAll(".astro-picker-option")].find(button=>String(button.dataset.value)===String(state[key]));
   if(selected){
    const wheelRect=wheel.getBoundingClientRect(),itemRect=selected.getBoundingClientRect();
    const target=selected.offsetTop-(wheel.clientHeight-selected.offsetHeight)/2;
    wheel.scrollTop=Math.max(0,Math.min(wheel.scrollHeight-wheel.clientHeight,target));
   }
   let scrollTimer,snapTimer;
   const markSelected=(nearest)=>{
    if(!nearest)return;
    state[key]=wheelValue(key,nearest.dataset.value);
    if(key==="month"&&state.day>daysInMonth()){state.day=daysInMonth();renderPanel(panel,keys);return;}
    [...wheel.querySelectorAll(".astro-picker-option")].forEach(item=>{
     const active=item===nearest;
     item.classList.toggle("is-selected",active);
     item.setAttribute("aria-pressed",String(active));
    });
   };
   const nearestOption=()=>{
    const center=wheel.getBoundingClientRect().top+wheel.clientHeight/2;
    let nearest=null,distance=Infinity;
    [...wheel.querySelectorAll(".astro-picker-option")].forEach(button=>{
     const rect=button.getBoundingClientRect(),delta=Math.abs(rect.top+rect.height/2-center);
     if(delta<distance){distance=delta;nearest=button;}
    });
    return nearest;
   };
   wheel.addEventListener("scroll",()=>{
    clearTimeout(scrollTimer);clearTimeout(snapTimer);
    scrollTimer=setTimeout(()=>{
     const nearest=nearestOption();if(!nearest)return;
     const rect=nearest.getBoundingClientRect();
     const center=wheel.getBoundingClientRect().top+wheel.clientHeight/2;
     const correction=(rect.top+rect.height/2)-center;
     wheel.scrollTo({top:wheel.scrollTop+correction,behavior:"smooth"});
     snapTimer=setTimeout(()=>markSelected(nearestOption()),190);
    },110);
   },{passive:true});
  });
 }
 function closePanels(){datePanel.hidden=true;timePanel.hidden=true;activePanel=null;}
 function openDate(){
  const current=now();let parsed=current;
  if(dob.value){const iso=dob.value.match(/^(\\d{4})-(\\d{2})-(\\d{2})$/);const readable=dob.value.match(/^(\\d{1,2})\\s+([A-Za-z]{3})\\s+(\\d{4})$/);if(iso)parsed=new Date(Number(iso[1]),Number(iso[2])-1,Number(iso[3]),12);else if(readable){const mi=months.findIndex(m=>m.toLowerCase()===readable[2].toLowerCase());if(mi>=0)parsed=new Date(Number(readable[3]),mi,Number(readable[1]),12);}}
  state.day=parsed.getDate();state.month=parsed.getMonth()+1;state.year=Math.min(current.getFullYear(),Math.max(current.getFullYear()-100,parsed.getFullYear()));
  if(state.day>daysInMonth())state.day=daysInMonth();
  closePanels();datePanel.hidden=false;activePanel=datePanel;
  renderPanel(datePanel,["day","month","year"]);
 }
 function openTime(){
  const current=now(),h=current.getHours();
  const match=(time.value||"").match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if(match){const parsedHour=Number(match[1]);state.hour=((parsedHour+11)%12)+1;state.minute=Math.min(59,Number(match[2]));state.ampm=(match[3]||(parsedHour>=12?"PM":"AM")).toUpperCase();}
  else{state.hour=((h+11)%12)+1;state.minute=current.getMinutes();state.ampm=h>=12?"PM":"AM";}
  closePanels();timePanel.hidden=false;activePanel=timePanel;
  renderPanel(timePanel,["hour","minute","ampm"]);
 }
 dob.addEventListener("click",openDate);time.addEventListener("click",openTime);
 [datePanel,timePanel].forEach(panel=>{
  panel.querySelector("[data-picker-cancel]").addEventListener("click",closePanels);
 });
 datePanel.querySelector("[data-picker-set]").addEventListener("click",()=>{
  dob.value=pad(state.day)+" "+months[state.month-1]+" "+state.year;
  dob.dispatchEvent(new Event("change",{bubbles:true}));closePanels();
 });
 timePanel.querySelector("[data-picker-set]").addEventListener("click",()=>{
  time.value=pad(state.hour)+":"+pad(state.minute)+" "+state.ampm;
  time.dispatchEvent(new Event("change",{bubbles:true}));closePanels();
 });
 document.addEventListener("click",event=>{
  if(activePanel&&!activePanel.contains(event.target)&&event.target!==dob&&event.target!==time)closePanels();
 });
 document.addEventListener("keydown",event=>{if(event.key==="Escape")closePanels();});
})();