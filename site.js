const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const slides = [
  [$("h1").innerHTML,$("#intro p").textContent],
  ["A visit for the<br>whole family.","Ask about arranging appointments together at our clinic in Dahisar East."],
  ["Your first<br>consultation.","Talk through your questions and treatment options with Dr. Shweta Sawant."]
];
let active = 0;
function step(diff){
  active = (active + slides.length + diff) % slides.length;
  all(".photo").forEach((el,i)=>el.classList.toggle("current",i===active));
  all(".tracks span").forEach((el,i)=>el.classList.toggle("on",i===active));
  $("h1").innerHTML = slides[active][0];
  $("#intro p").textContent = slides[active][1];
}
$(".prev").onclick = ()=>step(-1);
$(".next").onclick = ()=>step(1);
$(".slider").hidden=false;
let start;
$(".hero").addEventListener("touchstart",e=>start=e.touches[0],{passive:true});
$(".hero").addEventListener("touchend",e=>{
 if(!start)return;
 const dx=e.changedTouches[0].clientX-start.clientX;
 if(Math.abs(dx)>60 && Math.abs(e.changedTouches[0].clientY-start.clientY)<50) step(dx<0?1:-1);
 start=null;
},{passive:true});
const menu=$(".menu");
function showMenu(open){
 menu.setAttribute("aria-expanded",String(open));
 menu.setAttribute("aria-label",open?"Close menu":"Open menu");
 $("#nav").classList.toggle("open",open);
}
menu.onclick=()=>showMenu(!$("#nav").classList.contains("open"));
document.addEventListener("click",e=>{if(!menu.contains(e.target))showMenu(false)});
document.addEventListener("keydown",e=>{
 if(e.key==="Escape" && $("#nav").classList.contains("open")){showMenu(false);menu.focus()}
});
document.addEventListener("focusin",e=>{if(!e.target.closest("header"))showMenu(false)});
const dialog=$("dialog"), day=$("#day"), time=$("#time"), form=$("form"), draft=$("#draft");
const local = () => new Date(Date.now()+19800000).toISOString();
function reset(){
 day.min=local().slice(0,10);
 draft.hidden=true;
 form.hidden=false;
 $("#feedback").textContent="";
}
all("[data-book]").forEach(link=>link.addEventListener("click",e=>{
 e.preventDefault();
 reset();
 dialog.showModal();
}));
$(".close").onclick=()=>dialog.close();
dialog.onclick=e=>{
 if (e.target!==dialog) return;
 const b=dialog.getBoundingClientRect();
 if (e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) dialog.close();
};
$(".edit").onclick=()=>{reset();day.focus()};
form.oninput=()=>$("#feedback").textContent="";
form.onsubmit=e=>{
 e.preventDefault();
 const date=new Date(day.value+'T12:00:00Z'),now=local();
 const fail=msg=>{$("#feedback").textContent=msg;day.focus()};
 if(date.getUTCDay()===0)return fail("The clinic is closed on Sundays. Choose Monday to Saturday.");
 if(day.value<now.slice(0,10) || (day.value===now.slice(0,10) && now.slice(11,16)>=(time.value==="morning"?"13:00":"21:00")))return fail("This time has passed in Mumbai. Choose a later time or date.");
 const msg="Hello Dr. Sawant,\n\nCould I request "+(time.value==="evening"?"an ":"a ")+time.value+" appointment on "+date.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Kolkata"})+"? Please let me know what time is available.\n\nThank you.";
 $("#message").textContent=msg;
 $("#email").href="mailto:dr.shweta.m11@gmail.com?subject=Dental%20appointment%20request&body="+encodeURIComponent(msg);
 form.hidden=true;
 draft.hidden=false;
 $("#email").focus();
};
const links=all("nav a");
function sync(){
 let selected=links.filter(link=>$(link.hash).getBoundingClientRect().top<=innerHeight*.32).pop() || links[0];
 if(scrollY+innerHeight >= document.documentElement.scrollHeight-3)selected=links.at(-1);
 links.forEach(link=>link===selected?link.setAttribute("aria-current","location"):link.removeAttribute("aria-current"));
}
window.addEventListener("scroll",sync,{passive:true});
sync();
window.hallmarkSlots=m=>{for(const [key,value] of Object.entries(m)){
 const slot=document.querySelector('[data-slot="'+CSS.escape(key)+'"]');
 if(!slot)continue;
 const img=new Image();
 img.alt=value.alt||"";
 img.onload=()=>slot.replaceChildren(img);
 img.src=typeof value==="string"?value:value.src;
}};
