/* rooMusic, regalo di Natale: pulsante e banner della tombola.
   Si accendono da soli ogni anno dal 21 dicembre al 7 gennaio compresi, secondo la data del dispositivo. */
(function(){
  var KEY='rm_festeBanner',d=document;
  function anno(){var t=new Date(),m=t.getMonth()+1,g=t.getDate();return m===12&&g>=21?t.getFullYear():m===1&&g<=7?t.getFullYear()-1:0}
  function chiuso(a){try{return localStorage.getItem(KEY)===String(a)}catch(e){return false}}
  try{if(typeof TVMODE!=='undefined'&&TVMODE)return}catch(e){}
  var CSS='.rmTom{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:4px 16px 4px 5px;border-radius:999px;background:#1f4a40;color:#ffd766!important;border:1px solid #c9b06a;font:700 15px/1 "rooText",system-ui,sans-serif;text-decoration:none;white-space:nowrap;box-shadow:0 4px 12px -4px rgba(10,40,32,.6)}'
  +'.rmTom svg{width:30px;height:30px;flex:none}.rmTom:hover{background:#28594d}.rmTom:focus-visible,#rmFeste button:focus-visible{outline:3px solid #ffd766;outline-offset:2px}'
  +'.hlogo.feste{grid-template-columns:auto auto!important;grid-template-areas:"logo logo" "txt tom"!important;column-gap:12px!important;justify-content:center}.hlogo.feste .hlogoH{grid-area:logo}.hlogo.feste .rmPills{grid-area:tom;display:flex;flex-wrap:wrap;gap:8px;align-items:center}.rmRuota{background:#183259;border-color:#ffcc4d}.rmRuota:hover{background:#1d3b66}.hlogo.feste .htxt{align-self:center}'
  +'@media(max-width:599px){.hlogo.feste:has(.rmPills>:nth-child(2):not([hidden])){grid-template-columns:auto!important;grid-template-areas:"logo" "txt" "tom"!important;justify-items:center}.hlogo.feste .rmPills{justify-content:center}}'
  +'@media(min-width:600px){.hlogo.feste{grid-template-areas:"logo tom" "txt tom"!important;column-gap:22px!important;justify-content:start}.hlogo.feste .rmPills{align-self:center}}'
  +'#rmFeste{position:fixed;z-index:50;left:50%;transform:translateX(-50%);bottom:max(12px,env(safe-area-inset-bottom,0px));width:min(620px,calc(100vw - 24px));box-sizing:border-box;overflow:hidden;border-radius:18px;border:1px solid #c9b06a;color:#f1e8d6;background:linear-gradient(#0b1433,#17305a 62%,#12302a);box-shadow:0 12px 34px rgba(5,10,30,.5);font:500 15px/1.42 "rooText",system-ui,sans-serif;text-align:left}'
  +'#rmFeste[hidden],.rmTom[hidden]{display:none!important}#rmFeste>svg{position:absolute;inset:0;width:100%;height:100%}'
  +'#rmFeste>div{position:relative;padding:14px 16px 16px;display:grid;gap:10px}#rmFeste b.t{display:block;font-size:18px;line-height:1.25;color:#ffd766;padding-right:44px;margin-bottom:4px}#rmFeste p{margin:0}'
  +'#rmFeste .rmTom{justify-self:start;min-height:44px}#rmFeste button{position:absolute;top:6px;right:6px;width:44px;height:44px;border:0;border-radius:50%;background:none;color:#f1e8d6;cursor:pointer;display:grid;place-items:center;padding:0}#rmFeste button svg{width:20px;height:20px}'
  +'@media(min-width:600px){#rmFeste>div{grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:18px;padding:16px 20px}#rmFeste .rmTom{margin-top:26px}}';
  var PALLA='<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="14" fill="#e6cf9c"/><circle cx="15" cy="15" r="11.5" fill="none" stroke="#a23c42" stroke-width="1.3"/><text x="15" y="19.6" text-anchor="middle" font-family="rooText,system-ui,sans-serif" font-size="12.5" font-weight="800" fill="#1b2e28">90</text></svg>';
  function link(t){var a=d.createElement('a');a.className='rmTom';a.href='tombola.html';a.target='rm_tombola';a.title='La tombola di Natale, un regalo di rooMusic';a.innerHTML=PALLA+'<span>'+t+'</span>';return a}
  function abete(x,h,c){return '<path fill="'+c+'" d="M'+x+' '+(130-h)+'l'+h*.2+' '+h*.36+'h-'+h*.1+'l'+h*.18+' '+h*.34+'h-'+h*.1+'l'+h*.16+' '+h*.4+'h-'+h*.68+'l'+h*.16+'-'+h*.4+'h-'+h*.1+'l'+h*.18+'-'+h*.34+'h-'+h*.1+'z"/>'}
  function scena(){var s='',i;for(i=0;i<26;i++)s+='<circle cx="'+(i*97%600+8)+'" cy="'+(i*41%84+6)+'" r="'+(i%3?.9:1.5)+'" fill="#ffd766" opacity="'+(i%2?.3:.5)+'"/>';
    for(i=0;i<16;i++)s+=abete(i*41+4,34+i*23%22,i%2?'#1b443a':'#16382f');return '<svg viewBox="0 0 620 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+s+'</svg>'}
  var pill=null,ban=null;
  // contenitore dei pulsantini vicino al logo, usato anche dal gioco riservato all'amministratore
  window.rmPills=function(){var h=d.querySelector('.hlogo');if(!h)return null;var w=h.querySelector('.rmPills');if(!w){w=d.createElement('div');w.className='rmPills';h.appendChild(w)}return w};
  window.rmPillsUpd=function(){var w=window.rmPills();if(!w)return;var on=[].some.call(w.children,function(c){return!c.hidden});w.parentNode.classList.toggle('feste',on)};
  var st0=d.createElement('style');st0.textContent=CSS;d.head.appendChild(st0);
  function agg(){var a=anno(),h=d.querySelector('.hlogo');
    if(a&&!pill){pill=link('Tombola');var w=window.rmPills();if(w)w.insertBefore(pill,w.firstChild);
      ban=d.createElement('aside');ban.id='rmFeste';ban.setAttribute('aria-label','Regalo di Natale di rooMusic');
      ban.innerHTML=scena()+'<div><p><b class="t">Un regalo per le feste</b>rooMusic ti regala la tombola interattiva: estrae e legge i numeri, tiene i premi e festeggia chi vince. A tutti un felice Natale e un buon anno nuovo!</p></div><button type="button" aria-label="Chiudi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
      ban.querySelector('div').appendChild(link('Gioca alla tombola'));
      ban.querySelector('button').onclick=function(){ban.hidden=true;try{localStorage.setItem(KEY,String(anno()))}catch(e){}};
      ban.hidden=true;d.body.appendChild(ban)}
    window.rmPillsUpd();if(!pill)return;pill.hidden=!a;window.rmPillsUpd();
    if(!a)ban.hidden=true;else if(!chiuso(a)&&!ban.dataset.visto){ban.dataset.visto=1;ban.hidden=false}else if(chiuso(a))ban.hidden=true}
  agg();setInterval(agg,60000);d.addEventListener('visibilitychange',function(){if(!d.hidden)agg()});
})();
