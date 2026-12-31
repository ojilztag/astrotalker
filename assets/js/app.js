const menuButton=document.querySelector(".menu");const nav=document.querySelector("header nav");menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation");});document.querySelectorAll("header nav a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false");}));document.querySelector("#year")?.replaceChildren(String(new Date().getFullYear()));
const requestConsultation=document.querySelector("#requestConsultation");
requestConsultation?.addEventListener("click",()=>{
const name=document.querySelector("#consultName").value.trim();
const mobile=document.querySelector("#consultMobile").value.trim();
if(name===""||mobile===""){alert("Please enter your Name and Mobile Number.");return;}
const message="Astro Talker - Consultation Request\n"+"Name: "+name+"\n"+"Mobile: "+mobile+"\n\n"+"I would like to request an Astrology Consultation. Please contact me during your consultation hours.";
const whatsappURL="https://wa.me/919447342070?text="+encodeURIComponent(message);
window.open(whatsappURL,"_blank","noopener");
});
function shareSite(){
const shareText=`🌼 ASTRO TALKER 🌼

BLACK • DEEP • PRECISE

🌙 Find Your Path - Career • Love • Business • Life

🔮 Services• Astrology Consultation• Hastha (Palm) Reading• Psychological Consulting• Gemstone Guidance• Nadi & Urukku Remedies... Etc.

⭐ Rated 5.0 ★★★★★

🌿 Clarity • Peace • Success

🔯 For Remedies & Consultations Link : https://astrotalker.in

🪀 Can Share This Service Among Friends And Family With This Link`;
const shareData={title:"ASTRO TALKER",text:shareText,url:"https://astrotalker.in/"};
if(navigator.share){navigator.share(shareData).catch(error=>{if(error?.name!=="AbortError"){window.open("https://wa.me/?text="+encodeURIComponent(shareText+" https://astrotalker.in/"),"_blank","noopener");}});}
else{window.open("https://wa.me/?text="+encodeURIComponent(shareText+" https://astrotalker.in/"),"_blank","noopener");}
}
document.querySelector("#shareButton")?.addEventListener("click",shareSite);

const astroMediaPlayers=document.querySelectorAll(".astro-media-player");
astroMediaPlayers.forEach(current=>current.addEventListener("play",()=>{
astroMediaPlayers.forEach(other=>{if(other!==current){other.pause();try{other.currentTime=0;}catch(error){}}});
}));
