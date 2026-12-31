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
