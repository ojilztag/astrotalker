const menuButton=document.querySelector(".menu");const nav=document.querySelector("header nav");menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation");});document.querySelectorAll("header nav a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false");}));document.querySelector("#year")?.replaceChildren(String(new Date().getFullYear()));
const birthForm=document.querySelector("#birthForm");
const dobInput=document.querySelector("#dob");
if(dobInput){const today=new Date();const localToday=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);dobInput.max=localToday;const minDate=new Date(today);minDate.setFullYear(today.getFullYear()-100);dobInput.min=new Date(minDate.getTime()-minDate.getTimezoneOffset()*60000).toISOString().slice(0,10);}
const district=document.querySelector("#birthDistrict");const outside=document.querySelector("#outsideKerala");const otherPlaceInput=document.querySelector("#otherPlace");
function toggleOutsidePlace(){if(!district||!outside||!otherPlaceInput)return;if(district.value===""){outside.classList.remove("hidden");otherPlaceInput.required=true;}else{outside.classList.add("hidden");otherPlaceInput.required=false;otherPlaceInput.value="";}}
toggleOutsidePlace();district?.addEventListener("change",toggleOutsidePlace);
birthForm?.addEventListener("submit",event=>{event.preventDefault();const nameVal=document.querySelector("#name").value.trim();const genderVal=document.querySelector("#gender").value;const dobVal=dobInput.value;const timeVal=document.querySelector("#birthTime").value;const consultVal=document.querySelector("#consultType").value;const districtVal=district.value;const otherPlaceVal=otherPlaceInput.value.trim();if(!districtVal&&!otherPlaceVal){alert("Please select a Kerala district or enter a birth place outside Kerala.");return;}const placeVal=districtVal||otherPlaceVal;const message=`Hi Astro Talker 🪐
I Need Astrology Consultation.

Name: ${nameVal}
Gender: ${genderVal}
Date of Birth: ${dobVal}
Birth Time: ${timeVal}
Birth Place: ${placeVal}
Consultation Type: ${consultVal}

If You Found This Consultation Helpful, Please Recommend It To Your Friends And Family Using This Link: https://astrotalker.in
Dakshina Can Be Offered Via Payment Link.`;window.open("https://wa.me/919447342070?text="+encodeURIComponent(message),"_blank","noopener");});
document.querySelector("#shareButton")?.addEventListener("click",async()=>{const shareData={title:"ASTRO TALKER",text:"BLACK • DEEP • PRECISE — Personalized Astrology Guidance",url:"https://astrotalker.in/"};try{if(navigator.share){await navigator.share(shareData);}else{window.open("https://wa.me/?text="+encodeURIComponent(shareData.text+" "+shareData.url),"_blank","noopener");}}catch(error){if(error?.name!=="AbortError")window.open("https://wa.me/?text="+encodeURIComponent(shareData.text+" "+shareData.url),"_blank","noopener");}});