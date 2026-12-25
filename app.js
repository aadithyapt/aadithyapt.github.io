"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tags=items=>items.map(v=>'<span class="tag">'+esc(v)+'</span>').join("");
const source=portfolio;
$("intro").textContent=source.introduction;
$("biography").textContent=source.biography;
$("languages").innerHTML=tags(source.languages);
const portrait=$("portrait");
portrait.addEventListener("load",()=>portrait.classList.add("loaded"));
portrait.addEventListener("error",()=>{portrait.classList.remove("loaded");portrait.hidden=true});
portrait.src=source.photo;
$("education").innerHTML=source.education.map(e=>'<article class="edu-item"><span class="years">'+esc(e.years)+'</span><h4>'+esc(e.degree)+'</h4><p>'+esc(e.school)+'</p><p>'+esc(e.details)+'</p></article>').join("");
$("expertiseGrid").innerHTML=source.expertise.map(e=>'<article class="expert-card"><span class="expert-icon" aria-hidden="true">'+esc(e.icon)+'</span><h3>'+esc(e.title)+'</h3><p>'+esc(e.desc)+'</p><div class="pill-line">'+tags(e.skills)+'</div></article>').join("");
$("timeline").innerHTML=source.experience.map(e=>'<article class="time-entry"><span class="date">'+esc(e.date)+'</span><h4>'+esc(e.title)+'</h4><div class="org">'+esc(e.org)+'</div><p>'+esc(e.description)+'</p></article>').join("");
$("contributions").innerHTML=source.contributions.map((e,i)=>'<details '+(i===0?'open':'')+'><summary>'+esc(e.title)+'</summary><p>'+esc(e.body)+'</p></details>').join("");
$("interests").innerHTML=source.interests.map(i=>'<div>'+esc(i)+'</div>').join("");
$("trainingGrid").innerHTML=source.training.map(t=>'<article class="training-card"><span class="credential-mark" aria-hidden="true">'+esc(t.mark)+'</span><h3>'+esc(t.name)+'</h3><strong>'+esc(t.topic)+'</strong><p>'+esc(t.detail)+'</p></article>').join("");
const shortcut=p=>p.includes("Microsoft")?"MS":p.includes("Google")?"G":p.includes("Coursera")?"C":p.includes("Accenture")?"A":"✓";
$("credentialsGrid").innerHTML=source.credentials.map((e,i)=>'<article class="credential" '+(i>=6?'hidden':'')+'><span class="credential-mark" aria-hidden="true">'+esc(shortcut(e.provider))+'</span><div><div class="kind">'+esc(e.kind)+'</div><h3>'+esc(e.title)+'</h3><p>'+esc(e.provider)+(e.date?' · '+esc(e.date):'')+'</p></div></article>').join("");
$("moreCredentials").addEventListener("click",()=>{
 const expanded=$("moreCredentials").getAttribute("aria-expanded")==="true";
 document.querySelectorAll(".credential").forEach((e,i)=>{if(i>=6)e.hidden=expanded});
 $("moreCredentials").setAttribute("aria-expanded",String(!expanded));
 $("moreCredentials").textContent=expanded?"Show all learning credentials":"Show fewer credentials";
});
const visual=p=>{
 if(p.preview)return '<div class="project-visual actual-preview"><img loading="lazy" src="'+esc(p.preview)+'" alt="'+esc(p.title)+' — data-derived dashboard preview"></div>';
 const variant=p.category==="AI & Machine Learning"?"ai":p.category==="Education"?"edu":p.category==="Research"?"res":"";
 let design="";
 if(p.visual==="dashboard"||p.visual==="bars"){
  design='<div class="mini mini-dash"><div class="mini-bars">'+[36,55,43,77,65,92].map(h=>'<i style="--h:'+h+'%"></i>').join('')+'</div><div class="mini-flex"><div class="mini-circle"></div><div class="mini-lines"><i></i><i></i></div></div></div>';
 }else if(p.visual==="flow"){
  design='<div class="mini mini-flow"><b>URL</b><span></span><b>AI</b><span></span><b>Q&amp;A</b></div>';
 }else if(p.visual==="text"){
  design='<div class="mini mini-code"><span>text</span> = preprocess()<br><span>features</span> = vectorize()<br>predict(features)</div>';
 }else if(p.visual==="sql"){
  design='<div class="mini mini-code">SELECT <span>insights</span><br>FROM <span>business_data</span><br>GROUP BY <span>category;</span></div>';
 }else if(p.visual==="math"){
  design='<div class="mini mini-formula">∑ xᵢ / n</div>';
 }else if(p.visual==="research"){
  design='<div class="mini mini-flow"><b>♡</b><span></span><b>▥</b><span></span><b>◎</b></div>';
 }else if(p.visual==="vision"){
  design='<div class="mini mini-flow"><b>✋</b><span></span><b>◎</b><span></span><b>ABC</b></div>';
 }else{
  design='<div class="mini mini-notes"><b>Learning path</b><i></i><i></i><i></i><i></i></div>';
 }
 return '<div class="project-visual '+variant+'" aria-hidden="true">'+design+'</div>';
};
let filter="All";
const categories=["All",...new Set(source.projects.map(p=>p.category))];
$("filters").innerHTML=categories.map(c=>'<button class="filter" aria-pressed="'+(c===filter)+'" data-category="'+esc(c)+'">'+esc(c)+'</button>').join("");
function renderProjects(){
 const query=$("projectSearch").value.trim().toLowerCase();
 const matching=source.projects.map((p,i)=>({...p,index:i})).filter(p=>(filter==="All"||p.category===filter)&&[p.title,p.category,p.type,p.summary,...p.tags].join(" ").toLowerCase().includes(query));
 $("results").textContent=matching.length+" "+(matching.length===1?"project":"projects");
 $("projectGrid").innerHTML=matching.length?matching.map(p=>'<article class="project-card">'+visual(p)+'<div class="project-card-body"><div class="project-type">'+esc(p.type)+'</div><h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p><div class="pill-line">'+tags(p.tags)+'</div><div class="project-bottom"><button data-project="'+p.index+'">View details</button><a href="'+esc(p.url)+'" target="_blank" rel="noopener" aria-label="'+esc(p.linkLabel)+' for '+esc(p.title)+'">'+(p.url.includes("github.com")?"GitHub":"LinkedIn")+'</a>'+ (p.dashboard?'<a class="dashboard-link" href="'+esc(p.dashboard)+'">Dashboard</a>':'') +'</div></div></article>').join(""):'<div class="empty">No matching projects. Try searching for a tool or choose another category.</div>';
}
$("filters").addEventListener("click",e=>{
 const b=e.target.closest("button[data-category]");if(!b)return;
 filter=b.dataset.category;
 $("filters").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
 renderProjects();
});
$("projectSearch").addEventListener("input",renderProjects);
const dialog=$("projectDialog");
let prevFocus=null;
$("projectGrid").addEventListener("click",e=>{
 const b=e.target.closest("button[data-project]");if(!b)return;
 const p=source.projects[Number(b.dataset.project)];if(!p)return;
 prevFocus=b;
 $("dialogBody").innerHTML=visual(p)+'<p class="project-type">'+esc(p.category)+' · '+esc(p.type)+'</p><h2 id="dialogTitle">'+esc(p.title)+'</h2>'+(p.period?'<p>'+esc(p.period)+'</p>':'')+'<p>'+esc(p.details)+'</p><div class="pill-line">'+tags(p.tags)+'</div><h3>Project focus</h3><ul>'+p.outcomes.map(o=>'<li>'+esc(o)+'</li>').join("")+'</ul>'+(p.preview?'<p class="muted">Data-derived preview. Open the dashboard to change filters.</p><a class="btn primary" href="'+esc(p.dashboard)+'">Explore interactive dashboard</a> ':'<p class="muted">Cover graphic is an illustration, not a screenshot of the project.</p>')+'<a class="btn primary" href="'+esc(p.url)+'" target="_blank" rel="noopener">'+esc(p.linkLabel)+'</a>';
 dialog.showModal();$("closeDialog").focus();
});
$("closeDialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener("close",()=>prevFocus?.focus());
renderProjects();
const root=document.documentElement;
function applyTheme(theme){root.dataset.theme=theme;$("theme").textContent=theme==="dark"?"☀":"☾";$("theme").setAttribute("aria-label",theme==="dark"?"Switch to light mode":"Switch to dark mode");}
let preferred="dark";try{preferred=localStorage.getItem("apt-theme")||"dark"}catch{}
applyTheme(preferred==="light"?"light":"dark");
$("theme").addEventListener("click",()=>{const next=root.dataset.theme==="dark"?"light":"dark";applyTheme(next);try{localStorage.setItem("apt-theme",next)}catch{}});
$("navToggle").addEventListener("click",()=>{const open=$("navToggle").getAttribute("aria-expanded")==="true";$("navToggle").setAttribute("aria-expanded",String(!open));$("navToggle").setAttribute("aria-label",open?"Open menu":"Close menu");$("nav").classList.toggle("open",!open);});
$("nav").addEventListener("click",e=>{if(e.target.closest("a")){$("nav").classList.remove("open");$("navToggle").setAttribute("aria-expanded","false");$("navToggle").setAttribute("aria-label","Open menu");}});
const navLinks=[...$("nav").querySelectorAll("a")];
if("IntersectionObserver" in window){
 let obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){navLinks.forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id))}})},{rootMargin:"-14% 0px -65% 0px"});
 navLinks.forEach(a=>{const target=document.querySelector(a.hash);if(target)obs.observe(target)});
}
$("copyLink").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.origin+location.pathname);$("copyStatus").textContent="Portfolio link copied."}catch{$("copyStatus").textContent="Copy this link: "+location.origin+location.pathname}});

const photoGallery=$("photoGallery"),photoDialog=$("photoDialog");
photoGallery.innerHTML=source.gallery.map((photo,i)=>'<figure class="gallery-card"><button type="button" class="gallery-image" data-gallery-index="'+i+'" aria-label="Enlarge '+esc(photo.title)+'"><img src="'+esc(photo.image)+'" width="'+photo.width+'" height="'+photo.height+'" alt="'+esc(photo.alt)+'" loading="lazy" decoding="async"><span class="photo-zoom" aria-hidden="true">＋</span></button><figcaption><p class="gallery-category">'+esc(photo.category)+'</p><h3>'+esc(photo.title)+'</h3><p class="gallery-description">'+esc(photo.description)+'</p><a class="gallery-source" href="'+esc(photo.url)+'" target="_blank" rel="noopener">View on LinkedIn</a></figcaption></figure>').join("");
let photoFocus=null;
photoGallery.addEventListener("click",e=>{
 const button=e.target.closest("[data-gallery-index]");
 if(!button)return;
 const photo=source.gallery[Number(button.dataset.galleryIndex)];
 if(!photo)return;
 photoFocus=button;
 $("fullPhoto").src=photo.image;
 $("fullPhoto").alt=photo.alt;
 $("photoDialogTitle").textContent=photo.title;
 $("photoDialogDescription").textContent=photo.description;
 $("photoSource").href=photo.url;
 photoDialog.showModal();
 $("closePhoto").focus();
});
$("closePhoto").addEventListener("click",()=>photoDialog.close());
photoDialog.addEventListener("click",e=>{if(e.target===photoDialog){const r=photoDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)photoDialog.close()}});
photoDialog.addEventListener("close",()=>photoFocus?.focus());
