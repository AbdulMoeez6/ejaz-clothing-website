(()=>{
const h=document.getElementById("site-header"),b=h.querySelector(".burger"),n=document.getElementById("nav");
const set=o=>{n.classList.toggle("open",o);b.setAttribute("aria-expanded",o);b.setAttribute("aria-label",o?"Close menu":"Open menu");document.body.style.overflow=o?"hidden":""};
b.addEventListener("click",()=>set(!n.classList.contains("open")));
n.addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&n.classList.contains("open")){set(false);b.focus()}});
addEventListener("resize",()=>{if(innerWidth>900)set(false)});
const onS=()=>h.classList.toggle("scrolled",scrollY>40);addEventListener("scroll",onS,{passive:true});onS();
})();
