(()=>{
const f=document.getElementById("consult-form");if(!f)return;
const S=window.SITE,ok=document.getElementById("ok"),bad=document.getElementById("bad");
const rules={name:v=>v.trim().length>=2||"Enter your full name.",
 email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||"Enter a valid email address, like name@example.com.",
 phone:v=>/^[+\d][\d\s().-]{6,}$/.test(v.trim())||"Enter a phone number with country code, like +92 300 0000000.",
 date:v=>!v||new Date(v)>=new Date(new Date().toDateString())||"Choose today or a future date.",
 suit:v=>!!v||"Select the type of suit you need.",
 message:v=>v.trim().length>=10||"Tell us a little more (at least 10 characters)."};
const check=el=>{const r=rules[el.name]?.(el.value),w=el.closest(".field");const good=r===true||r===undefined;
 w.classList.toggle("err",!good);w.querySelector(".err-msg").textContent=good?"":r;el.setAttribute("aria-invalid",!good);return good};
f.querySelectorAll("input,select,textarea").forEach(el=>el.addEventListener("blur",()=>check(el)));
f.querySelectorAll(".err input,.err select,.err textarea").forEach(()=>{});
f.addEventListener("input",e=>{if(e.target.closest(".err"))check(e.target)});
const text=()=>{const d=Object.fromEntries(new FormData(f));
 return `Hello, I'd like to book a consultation.\nName: ${d.name||"-"}\nPhone: ${d.phone||"-"}\nSuit: ${d.suit||"-"}\nPreferred date: ${d.date||"-"}\nMessage: ${d.message||"-"}`};
document.getElementById("wa-btn").addEventListener("click",()=>window.open(wa(text()),"_blank","noopener"));
f.addEventListener("submit",async e=>{e.preventDefault();ok.classList.remove("show");bad.classList.remove("show");
 const fields=[...f.querySelectorAll("input,select,textarea")],valid=fields.map(check).every(Boolean);
 if(!valid){fields.find(x=>x.closest(".err"))?.focus();return}
 const btn=f.querySelector("[type=submit]");btn.disabled=true;btn.textContent="Sending…";
 try{
  if(S.formEndpoint){const r=await fetch(S.formEndpoint,{method:"POST",headers:{Accept:"application/json"},body:new FormData(f)});if(!r.ok)throw 0}
  else{location.href=`mailto:${S.email}?subject=${encodeURIComponent("Consultation request")}&body=${encodeURIComponent(text())}`}
  ok.classList.add("show");f.reset();ok.focus();
 }catch{bad.classList.add("show")}
 btn.disabled=false;btn.textContent="Request consultation"});
const m=document.getElementById("map");if(m)new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){m.src=`https://www.google.com/maps?q=${encodeURIComponent(S.mapQuery)}&output=embed`;o.disconnect()}}).observe(m);
if(location.hash==="#consult")document.getElementById("consult")?.scrollIntoView();
})();
