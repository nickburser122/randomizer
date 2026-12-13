import {installDropdownClose} from './ui/controls.js';
import {initTheme} from './core/theme.js';
import {initHistory} from './core/history.js';
import {liveOn} from './core/live.js';
import {translateDom} from './core/i18n.js';
import {initShell} from './app.js';
import {draws,drawControls} from './ui/draws.js';
import {initStudio} from './ui/studio.js';
import * as password from './features/password.js';
import * as table from './features/table.js';
import * as pick from './features/pick.js';
import * as roll from './features/roll.js';
import * as tools from './features/tools.js';

translateDom();
installDropdownClose();
initHistory();
initShell();
initTheme();
const modules={pw:password,tb:table,pk:pick,rl:roll,tk:tools};
function activate(key){
if(!Object.hasOwn(modules,key))return;
if(key==='pk'||key==='rl')draws[key]={mode:'crypto',step:0};
const feature=modules[key].init();
if(key==='pk'||key==='rl')drawControls(key);
delete modules[key];
feature.refresh()}
activate(document.querySelector('.nv.on').dataset.t);
document.querySelectorAll('.nv').forEach(button=>button.addEventListener('click',()=>activate(button.dataset.t)));
liveOn();
initStudio();
