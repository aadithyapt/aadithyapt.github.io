"use strict";
const fcGrid=document.querySelector('#freelanceGrid');
const fcFormat=n=>Number(n).toLocaleString('en-IN',{maximumFractionDigits:3});
if(fcGrid){
 fcGrid.innerHTML=Object.entries(freelanceCases).map(([key,p])=>{
   const metric=p.metrics[0],max=Math.max(...p.chart.map(d=>d.value),1);
   const bars=p.chart.map(d=>'<div class="fc-bar-row"><span>'+esc(d.label)+'</span><div class="fc-bar"><div style="width:'+d.value/max*100+'%"></div></div><span>'+esc(fcFormat(d.value))+'</span></div>').join('');
   return '<article class="fc-card"><div class="fc-top"><span class="project-type">'+esc(p.kind)+'</span><span class="fc-records">'+fcFormat(p.rows)+' records</span></div><h3>'+esc(p.title)+'</h3><p>'+esc(p.description)+'</p><div class="fc-kpis">'+p.metrics.slice(0,2).map(m=>'<div><b>'+fcFormat(m[1])+'</b><span>'+esc(m[0])+'</span></div>').join('')+'</div><a class="fc-preview" href="./freelance/dashboard.html#'+esc(key)+'"><img loading="lazy" src="./freelance/'+(key==='sales'?'dashboard_preview.png':'preview_'+key+'.png')+'" alt="'+esc(p.title)+' data-derived dashboard preview"></a><div class="pill-line">'+tags(p.tags)+'</div><a class="btn secondary" href="./freelance/dashboard.html#'+esc(key)+'">View case study</a></article>';
 }).join('');
}
