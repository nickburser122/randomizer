export function initStudio(){
const $=s=>document.querySelector(s)
const svg=(path,size=24)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`
$('.logo').innerHTML='<g stroke="currentColor" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M6 16h6c17 0 19 32 36 32h10l-10-10m10 10L48 58M6 48h6q7 0 13-9M39 24q5-8 11-8h8L48 6m10 10L48 26"/></g>'
const icons={pw:'<rect x="4.5" y="10" width="15" height="11" rx="2.5"/><path d="M7.5 10V7a4.5 4.5 0 1 1 9 0v3M12 15v2"/>',tb:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M10 10v10"/>',pk:'<path d="m4 3 16 7-7 3-3 7zM13 13l7 7"/>',tk:'<path d="M14 6a6 6 0 0 0-7 7l-5 5 4 4 5-5a6 6 0 0 0 7-7l-4 4-4-4z" transform="translate(3 -3)"/>'}
for(const [key,path] of Object.entries(icons))$(`[data-t="${key}"] svg`).innerHTML=path
const refresh='<path d="M20 10a8 8 0 0 0-14-4L3.5 9m0-5v5H9M4 14a8 8 0 0 0 14 4l2.5-3m0 5v-5H15"/>'
const lines=Array.from({length:65},(_,i)=>{
 const t=i/64
 return `<path opacity="${.42+.56*Math.sin(Math.PI*t)}" d="M-5 ${210-90*t} C125 ${100+285*t} 205 ${370-335*t} 340 ${142+65*t} S490 ${-45+475*t} 630 ${110-195*t}"/>`
}).join('')
const wave=document.createElement('div')
wave.className='wave'
wave.setAttribute('aria-hidden','true')
wave.innerHTML=`<svg viewBox="0 0 600 280" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.05">${lines}</svg>`
const tr=(en,es,fr,de)=>({es,fr,de}[document.documentElement.lang]||en)
const fixed=tr('Seeded · repeatable','Semilla · repetible','Graine · reproductible','Startwert · wiederholbar')
const labels={pattern:'Web Crypto + '+tr('pattern','patrón','motif','Muster'),words:'Web Crypto + '+tr('word list','lista','liste','Wortliste'),syllables:'Web Crypto + '+tr('syllables','sílabas','syllabes','Silben'),crypto:'Web Crypto',series:tr('Seeded','Semilla','Graine','Startwert'),fixed,time:'Web Crypto + '+tr('time','hora','heure','Zeit'),table:'Web Crypto + '+tr('schema','esquema','schéma','Schema'),text:'Web Crypto + '+tr('word list','lista','liste','Wortliste'),palette:tr('Color rules','Reglas de color','Règles de couleur','Farbregeln')}
const shield='<path d="M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM8.5 12l2.4 2.4 4.8-5"/>'
for(const view of document.querySelectorAll('main')){
 const badge=document.createElement('div')
 badge.className='source'
 view.querySelector('.out').prepend(badge)
 function update(){
  const {source='crypto',weighted,step}=view.dataset
  const seeded=['series','fixed'].includes(source)
  badge.classList.toggle('seeded',seeded)
  badge.innerHTML=svg(seeded?refresh:shield,16)
  badge.append(labels[source]+(step?' · #'+step:'')+(weighted?tr(' · weighted',' · ponderado',' · pondéré',' · gewichtet'):''))
 }
 new MutationObserver(update).observe(view,{attributes:true,attributeFilter:['data-source','data-step','data-weighted']})
 update()
}
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const effects=tr('Effects','Efectos','Effets','Effekte')
const box=document.createElement('div')
box.className='fx'
box.innerHTML=`<button class="fx-toggle" aria-label="${effects}" aria-expanded="false" aria-controls="fx-menu">${svg('<path d="M2 12h4l4-8 4 16 4-8h4"/>',19)}<span>${effects}</span></button><div id="fx-menu" hidden><strong>${effects}</strong><div class="tabs"></div><label>${tr('Duration','Duración','Durée','Dauer')}<output></output><input type="range" min="200" max="1200" step="100"></label><small></small></div>`
$('.nav').append(box)
const [toggle,menu]=box.children
const slider=menu.querySelector('input')
const modes=[tr('Scramble','Mezcla','Brouiller','Mischen'),tr('Ripple','Onda','Onde','Welle'),tr('Off','No','Non','Aus')]
let fx=0,duration=600,pulse,frame,cleanup=()=>{}
try{fx=Number(localStorage.getItem('rz-fx'))||0;duration=Number(localStorage.getItem('rz-duration'))||600}catch{}
if(!modes[fx])fx=0
slider.value=duration
function sync(){
 duration=Number(slider.value)
 document.documentElement.dataset.fx=motion.matches?2:fx
 menu.querySelectorAll('.tab').forEach((b,i)=>{b.classList.toggle('on',fx===i);b.setAttribute('aria-pressed',String(fx===i))})
 slider.disabled=fx===2||motion.matches
 menu.querySelector('output').textContent=duration+' ms'
 menu.querySelector('small').textContent=motion.matches?tr('Reduced motion','Movimiento reducido','Animations réduites','Bewegung reduziert'):tr('Visual only. Odds stay the same.','Solo visual. No cambia el azar.','Visuel uniquement. Mêmes chances.','Nur Optik. Gleiche Chancen.')
 try{localStorage.setItem('rz-fx',fx);localStorage.setItem('rz-duration',duration)}catch{}
}
modes.forEach((name,i)=>{
 const b=document.createElement('button');b.className='tab';b.textContent=name
 b.onclick=()=>{fx=i;sync();play()};menu.querySelector('.tabs').append(b)
})
slider.oninput=sync
slider.onchange=()=>play()
motion.addEventListener('change',()=>{sync();stop()})
sync()
function open(show){menu.hidden=!show;toggle.setAttribute('aria-expanded',String(show))}
toggle.onclick=()=>open(menu.hidden)
document.addEventListener('click',e=>{if(!box.contains(e.target))open(false)})
box.onkeydown=e=>{if(e.key==='Escape'){open(false);toggle.focus()}}
box.onfocusout=e=>{if(e.relatedTarget&&!box.contains(e.relatedTarget))open(false)}
function stop(){cancelAnimationFrame(frame);pulse?.cancel();cleanup();cleanup=()=>{}}
function place(){stop();$('main:not([hidden]) .out').prepend(wave)}
function play(){
 stop()
 if(motion.matches||fx===2)return
 const panel=wave.parentNode
 const result=panel.querySelector('.big:not([hidden],.empty,.sm)')
 const target=result||panel.querySelector('.sw:not([hidden]),.tw,.big')
 if(!target||target.classList.contains('empty')||panel.classList.contains('hid'))return
 pulse=wave.firstChild.animate([{transform:'none'},{transform:'translate3d(-4%,4%,0) scale(1.12,1.48)',offset:.3},{transform:'none'}],{duration,easing:'cubic-bezier(.22,.75,.24,1)'})
 const value=result?.textContent
 if(fx===1||!value||value.length>48||/\s/.test(value)){
  const a=target.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration,easing:'ease-out'})
  cleanup=()=>a.cancel();return
 }
 const ghost=document.createElement('span')
 ghost.className='ghost';ghost.setAttribute('aria-hidden','true')
 result.classList.add('reveal');result.append(ghost)
 const chars=Array.from(value),alphabet=/^\d+$/.test(value)?'0123456789':'27Az5YjK9m4x#3Wf6@Rs'
 const start=performance.now()
 cleanup=()=>{ghost.remove();result.classList.remove('reveal')}
 function tick(now){
  const p=(now-start)/duration
  if(p>=1||!ghost.isConnected){cleanup();return}
  ghost.textContent=chars.map((c,i)=>i<Math.floor(p*chars.length)?c:alphabet[(Math.floor(p*16)*7+i*11)%alphabet.length]).join('')
  frame=requestAnimationFrame(tick)
 }
 tick(start)
}
place()
for(const button of document.querySelectorAll('.ball'))button.innerHTML=svg(refresh,25)
document.addEventListener('click',e=>{if(e.target.closest('main'))stop()},true)
document.addEventListener('click',e=>{if(e.target.closest('.ball'))play()})
document.addEventListener('input',e=>{if(e.target.closest('main'))stop()})
for(const tab of document.querySelectorAll('.nv'))tab.addEventListener('click',place)
}
