import {$,el} from '../core/dom.js';
import {localText} from '../core/i18n.js';
import {withSeed} from '../core/rng.js';
import {fld,txt,seg} from './controls.js';

export const draws={};

export function drawSource(key,generate,reset,weighted){
const state=draws[key],view=$('#'+key+'-v');
state.reset=reset;
if(state.mode==='fixed')reset?.();
view.dataset.source=state.mode;
view.dataset.weighted=weighted?'1':'';
view.dataset.step=state.mode==='series'?String(++state.step):'';
const seed=state.mode==='crypto'?'':JSON.stringify([state.seed.value||'42',key,state.step]);
return withSeed(seed,generate)}

export function drawControls(key){
const panel=$('#'+key+'-ctl'),view=$('#'+key+'-v');
const state=(draws[key]={mode:'crypto',step:0});
const seed=(state.seed=txt('42',()=>{state.step=0;state.reset?.()},'42'));
seed.maxLength=80;
seed.setAttribute('aria-label',localText('Seed','Semilla','Graine','Startwert'));
const repeat=el('button','btn',localText('Restart','Reiniciar','Rejouer','Neustart'));
const row=el('div','row'),note=el('span','sub');
row.append(seed,repeat);
function restart(){
state.step=0;
state.reset?.();
if(!seed.value)seed.value='42';
$('#'+key+'-g').click()}
repeat.onclick=restart;
seed.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();restart()}};
const labels=[['crypto',localText('Fresh','Nuevo','Aléatoire','Zufall')],['series',localText('Sequence','Secuencia','Suite','Folge')],['fixed',localText('Fixed','Fijo','Fixe','Fest')]];
function sync(){
row.hidden=state.mode==='crypto';
repeat.hidden=state.mode!=='series';
note.textContent=state.mode==='crypto'?localText('Web Crypto · fresh draws','Web Crypto · al azar','Web Crypto · nouveau tirage','Web Crypto · neue Ziehung'):state.mode==='series'?localText('Same seed, same sequence.','Misma semilla, misma secuencia.','Même graine, même suite.','Gleicher Startwert, gleiche Folge.'):localText('Same inputs, same result. Resets each draw.','Mismos datos, mismo resultado. Se reinicia.','Mêmes données, même résultat. Réinitialisé.','Gleiche Eingaben, gleiches Ergebnis. Neustart je Ziehung.')}
const group=fld(localText('Randomness','Aleatoriedad','Hasard','Zufall'),seg(labels,'crypto',mode=>{
if(mode===state.mode)return;
state.mode=mode;
sync();
restart()}));
group.classList.add('draw-control','full');
group.append(row,note);
panel.prepend(group);
sync();
seed.onchange=()=>{if(!seed.value)seed.value='42'};
panel.addEventListener('input',ev=>{if(ev.target!==seed){state.step=0;state.reset?.()}},true);
panel.addEventListener('click',ev=>{
if(!group.contains(ev.target)&&ev.target.closest(key==='rl'?'.tab,.chip[aria-pressed]':'.tab,.chip,.dd-o')){state.step=0;state.reset?.()}},true)}
