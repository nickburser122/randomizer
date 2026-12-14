import {$,el} from '../core/dom.js';
import {icon} from '../ui/controls.js';
import {get,set} from '../core/storage.js';
import {t} from '../core/i18n.js';

export function initTheme(){
const mq=matchMedia('(prefers-color-scheme: dark)');
let mode='system';
mode=get('rz-mode','system');if(!['system','light','dark'].includes(mode))mode='system';
function setIcon(){
const c=getComputedStyle(document.documentElement),g=k=>c.getPropertyValue(k).trim();
const v="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect x='1.5' y='1.5' width='61' height='61' rx='17' fill='"+g('--sf')+"' stroke='"+g('--mut')+"' stroke-width='3'/><circle cx='32' cy='32' r='22' fill='"+g('--ac')+"'/><g fill='"+g('--acx')+"'><circle cx='24' cy='27' r='6'/><circle cx='42' cy='24' r='3.8'/><circle cx='38' cy='42' r='5'/></g></svg>";
$('#ico').href='data:image/svg+xml,'+encodeURIComponent(v)}
function applyTheme(){
document.documentElement.dataset.theme=mode==='system'?(mq.matches?'dark':'light'):mode;
const nm={system:t('System'),light:t('Light'),dark:t('Dark')}[mode];$('#mode').setAttribute('aria-label',nm);
for(const b of $('#mode').children)b.setAttribute('aria-pressed',String(mode===b.dataset.themeChoice));
setIcon()}
mq.addEventListener('change',()=>{if(mode==='system')applyTheme()});
for(const [key,label,path] of [['light',t('Light'),'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5M16.5 12a4.5 4.5 0 1 0-9 0 4.5 4.5 0 1 0 9 0'],['dark',t('Dark'),'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z'],['system',t('System'),'M4 4h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M12 17v4m-4 0h8']]){
const b=el('button');b.dataset.themeChoice=key;b.title=label;b.setAttribute('aria-label',b.title);b.append(icon(path));
b.onclick=()=>{mode=key;set('rz-mode',mode);applyTheme()};
$('#mode').append(b)}
applyTheme()}
