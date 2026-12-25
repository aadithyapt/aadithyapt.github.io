"use strict";
const $=id=>document.getElementById(id);
const cards=Array.from(document.querySelectorAll(".case"));
const filters=Array.from(document.querySelectorAll(".filter"));
function render(filter){
  let count=0;
  cards.forEach(card=>{const show=filter==="all"||card.dataset.category===filter;card.hidden=!show;if(show)count++});
  filters.forEach(button=>{const active=button.dataset.filter===filter;button.classList.toggle("selected",active);button.setAttribute("aria-pressed",String(active))});
  $("count").textContent=count+" "+(count===1?"project":"projects");
}
filters.forEach(button=>button.addEventListener("click",()=>render(button.dataset.filter)));
$("menu").addEventListener("click",()=>{const open=$("menu").getAttribute("aria-expanded")==="true";$("menu").setAttribute("aria-expanded",String(!open));$("navigation").classList.toggle("open",!open);});
$("navigation").addEventListener("click",e=>{if(e.target.closest("a")){$("navigation").classList.remove("open");$("menu").setAttribute("aria-expanded","false")}});
$("copy-email").addEventListener("click",async()=>{try{await navigator.clipboard.writeText("aadithyapt1648@gmail.com");$("copy-status").textContent="Email address copied."}catch(e){$("copy-status").textContent="Copy this address: aadithyapt1648@gmail.com"}});
$("brief").addEventListener("submit",e=>{
 e.preventDefault();
 const name=$("name").value.trim();
 const service=$("service").value;
 const goal=$("goal").value.trim();
 const deadline=$("deadline").value.trim();
 if(!goal){$("form-status").textContent="Please describe your project goal.";return}
 const subject="Freelance project enquiry — "+service;
 const body=["Hello Adithya,","","I would like to discuss a freelance analytics project.","","Name / business: "+(name||"Not specified"),"Service: "+service,"Project goal: "+goal,"Preferred timeline: "+(deadline||"To discuss"),"","Thank you."].join("\n");
 const mail="mailto:aadithyapt1648@gmail.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
 $("form-status").textContent="Opening your email app. Review the draft and send it when you're ready.";
 window.location.href=mail;
});