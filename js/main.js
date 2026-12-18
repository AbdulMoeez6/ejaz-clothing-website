(()=>{
const S=window.SITE,$=(s,r=document)=>r.querySelector(s);
const pages=[["index.html","Home"],["collections.html","Collections"],["craftsmanship.html","Our Craft"],["about.html","About"],["contact.html","Contact"]];
let cur=document.body.dataset.page;if(cur==="project.html")cur="portfolio.html";
window.imgStyle=src=>`style="--img:url('${src}')"`;
window.wa=(msg)=>`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;
$("#site-header").innerHTML=`<div class="wrap bar"><a class="logo" href="index.html" aria-label="${S.brand} home">${S.brand}</a>
<nav id="nav" class="nav" aria-label="Primary"><ul>${pages.map(([h,l])=>`<li><a href="${h}"${h===cur?' aria-current="page"':""}>${l}</a></li>`).join("")}</ul></nav>
<button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><span></span><span></span></button></div>`;
$("#site-footer").innerHTML=`<div class="wrap"><div class="f-grid"><div><a class="logo" href="index.html">${S.brand}</a><p>${S.description}</p></div>
<div><h4 class="label">Explore</h4><ul>${pages.map(([h,l])=>`<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
<div><h4 class="label">Follow</h4><ul>${Object.entries(S.social).map(([k,v])=>`<li><a href="${v}" rel="noopener" target="_blank">${k}</a></li>`).join("")}</ul></div>
<div><h4 class="label">Visit &amp; contact</h4><ul><li>${S.address}</li><li><a href="tel:${S.phone.replace(/\s/g,"")}">${S.phone}</a></li><li><a href="mailto:${S.email}">${S.email}</a></li><li><a href="${wa("Hello, I would like to enquire about a bespoke suit.")}" target="_blank" rel="noopener">WhatsApp us</a></li></ul></div></div>
<div class="f-bot"><span>&copy; ${new Date().getFullYear()} ${S.brand}. All rights reserved.</span><span>Bespoke tailoring</span></div></div>`;
/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
window.observeReveal=(root=document)=>root.querySelectorAll("[data-reveal]:not(.in)").forEach(el=>io.observe(el));
observeReveal();
/* subtle parallax */
const par=[...document.querySelectorAll("[data-parallax]")];
if(par.length&&!matchMedia("(prefers-reduced-motion:reduce)").matches){let t=false;
 const run=()=>{par.forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)el.style.transform=`translateY(${(r.top*-.12).toFixed(1)}px)`});t=false};
 addEventListener("scroll",()=>{if(!t){t=true;requestAnimationFrame(run)}},{passive:true});run()}
/* page transition */
document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||a.target||e.metaKey||e.ctrlKey)return;
 const u=new URL(a.href,location.href);if(u.origin!==location.origin||(u.pathname===location.pathname&&u.hash))return;
 e.preventDefault();document.body.classList.add("leaving");setTimeout(()=>location.href=a.href,320)});
addEventListener("pageshow",()=>document.body.classList.remove("leaving"));
/* testimonials slider */
const T=$("#testimonials");if(T){let i=0;const d=window.TESTIMONIALS;
 T.innerHTML=`<div class="testi">${d.map((t,n)=>`<figure class="slide${n?"":" on"}"><blockquote>${t.quote}</blockquote><cite class="label">${t.name}</cite></figure>`).join("")}<div class="t-nav"><button aria-label="Previous testimonial">&larr;</button><button aria-label="Next testimonial">&rarr;</button></div></div>`;
 const sl=T.querySelectorAll(".slide"),[p,n]=T.querySelectorAll(".t-nav button");
 const go=k=>{sl[i].classList.remove("on");i=(k+sl.length)%sl.length;sl[i].classList.add("on")};p.onclick=()=>go(i-1);n.onclick=()=>go(i+1)}
})();
