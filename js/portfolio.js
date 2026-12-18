(()=>{
const $=(s,r=document)=>r.querySelector(s),P=window.PROJECTS.filter(p=>p.published),C=window.COLLECTIONS;
const q=new URLSearchParams(location.search),catName=id=>(C.find(c=>c.id===id)||{}).title||id;
const work=p=>`<figure class="work" data-cat="${p.category}"><button class="zoom" data-lightbox data-src="${p.image}" data-title="${p.title}" data-caption="${catName(p.category)} · ${p.fabric}" aria-label="Open ${p.title} full screen"><div class="ph"><img src="${p.image}" alt="${p.title}, ${p.type}" style="width:100%;height:100%;object-fit:cover;display:block"></div></button>
<figcaption><a href="project.html?slug=${p.slug}">${p.title}</a><span class="label">${catName(p.category)}</span></figcaption></figure>`;
const colCard=(c,href)=>`<a class="col" href="${href}"><div class="ph"><img src="${c.img}" alt="${c.title}" style="width:100%;height:100%;object-fit:cover;display:block"></div><div class="col-info"><h3>${c.title}</h3><p>${c.text}</p><span class="label link">Explore Collection</span></div></a>`;
/* home */
const hc=$("#home-collections");if(hc)hc.innerHTML=window.HOME_COLLECTIONS.map(c=>colCard(c,`collections.html`)).join("");
const hp=$("#home-portfolio");if(hp)hp.innerHTML=P.filter(p=>p.featured).slice(0,6).map(work).join("");
/* collections page */
const cp=$("#collections-grid");if(cp)cp.innerHTML=C.map(c=>colCard(c,`contact.html#consult`)).join("");
/* portfolio page */
const pg=$("#portfolio-grid");if(pg){
 pg.innerHTML=P.map(work).join("");
 const f=$("#filters"),cats=[{id:"all",title:"All"},...C.filter(c=>P.some(p=>p.category===c.id))];
 f.innerHTML=cats.map(c=>`<button class="label" data-f="${c.id}" aria-pressed="false">${c.title}</button>`).join("");
 const apply=id=>{f.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===id));
  let n=0;pg.querySelectorAll(".work").forEach(w=>{const s=id==="all"||w.dataset.cat===id;w.hidden=!s;if(s)n++});
  $("#empty").hidden=n>0;history.replaceState(null,"",id==="all"?"portfolio.html":`portfolio.html?cat=${id}`)};
 f.addEventListener("click",e=>{const b=e.target.closest("button");if(b)apply(b.dataset.f)});
 apply(cats.some(c=>c.id===q.get("cat"))?q.get("cat"):"all");
}
/* detail page */
const dt=$("#project");if(dt){
 const p=P.find(x=>x.slug===q.get("slug"));
 if(!p){dt.innerHTML=`<div class="wrap section"><h1>Project not found</h1><p class="empty">This project may have moved. <a class="link" href="portfolio.html">Return to the portfolio</a></p></div>`}
 else{document.title=`${p.title} | ${window.SITE.brand}`;document.querySelector('meta[name=description]').content=p.description.slice(0,155);
  const all=[p.image,...p.images],rel=P.filter(x=>x.slug!==p.slug).sort((a,b)=>(b.category===p.category)-(a.category===p.category)).slice(0,3);
  dt.innerHTML=`<div class="d-hero dark"><div class="ph" role="img" aria-label="${p.title}" ${imgStyle(p.image)}></div></div>
  <section class="section"><div class="wrap"><span class="label eyebrow">${catName(p.category)}</span><h1>${p.title}</h1>
  <dl class="specs"><div><dt class="label">Suit type</dt><dd>${p.type}</dd></div><div><dt class="label">Colour</dt><dd>${p.color}</dd></div><div><dt class="label">Fabric</dt><dd>${p.fabric}</dd></div><div><dt class="label">Collection</dt><dd>${catName(p.category)}</dd></div></dl>
  <div class="split" style="align-items:start"><div><h2>The <em>brief</em></h2><div class="rule"></div><p>${p.description}</p></div><div><h3>Tailoring details</h3><div class="rule"></div><p>${p.details}</p></div></div></div></section>
  <section class="section charcoal"><div class="wrap"><div class="d-gallery">${all.map((s,i)=>`<button data-lightbox data-src="${s}" data-title="${p.title}" data-caption="Image ${i+1} of ${all.length}" aria-label="Open image ${i+1} full screen"><div class="ph" role="img" aria-label="${p.title}, view ${i+1}" ${imgStyle(s)}></div></button>`).join("")}</div></div></section>
  <section class="section"><div class="wrap"><div class="head"><h2>Related projects</h2><a class="btn btn-ink label" href="portfolio.html">Full portfolio</a></div><div class="masonry">${rel.map(work).join("")}</div></div></section>`;}
}
observeReveal();
})();
