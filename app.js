'use strict';
const systems={
  4231:{name:'4-2-3-1',line:75,label:'Principal',reason:'Mantener nuestra estructura habitual y aprovechar la creatividad del mediapunta.',purpose:'Doble pivote equilibrado, laterales con recorrido, un mediapunta entre líneas y un delantero que busca asociaciones.',roles:[
  ['POR','Portero con balón','Creación',50,87],['LD','Carrilero','Equilibrado',86,68],['DFC D','Defensa','Defensa',65,74],['DFC I','Defensa con balón','Creación',35,74],['LI','Carrilero','Equilibrado',14,68],['MCD D','Organizador retrasado','Creación',63,52],['MCD I','Contención','Defensa',37,52],['MD','Delantero interior','Equilibrado',86,33],['MCO','Organizador','Libertad de movimientos',50,32],['MI','Organizador de banda','Creación',14,33],['DC','Falso 9','Creación',50,13]]},
  433:{name:'4-3-3',line:70,label:'Alternativa',reason:'Reforzar el mediocampo y proteger los espacios centrales.',purpose:'Un solo pivote, un interior creativo, el extremo derecho cerrándose y el lateral izquierdo ofreciendo profundidad; el lateral derecho conserva el equilibrio.',roles:[
  ['POR','Portero líbero','Equilibrado',50,87],['LD','Lateral','Equilibrado',86,68],['DFC D','Defensa','Defensa',65,74],['DFC I','Defensa con balón','Creación',35,74],['LI','Carrilero ofensivo','Ataque*',14,68],['MCD','Contención','Defensa',50,55],['MC D','Todocampista','Equilibrado',69,40],['MC I','Organizador','Ataque',31,40],['ED','Delantero interior','Ataque',86,20],['EI','Extremo','Equilibrado',14,20],['DC','Delantero avanzado','Ataque',50,13]]}
};
const form=document.querySelector('#match-form');
const byId=id=>document.getElementById(id);
const defaults={level:'similar',style:'balanced',rest:'3',competition:'league'};
const storageKey='carrington-match-v1';
function recommend({level,style,rest,competition}){
 const system=style==='midfield'||style==='transition'||(level==='superior'&&style!=='low')?'433':'4231';
 const rotation=competition==='important'?'Mínimas':competition==='cup'&&level==='inferior'?'6–8':({'2':'5–7','3':'3–5','4':'1–3','5':'0–2'}[rest]||'0–2');
 return {system,rotation};
}
function paintPitch(el,code){
 el.replaceChildren();
 el.setAttribute('aria-label','Formación '+systems[code].name);
 for(const name of ['circle','area top','area bottom']){const div=document.createElement('div');div.className=name;div.setAttribute('aria-hidden','true');el.append(div);}
 for(const [pos,role,focus,x,y] of systems[code].roles){
  const p=document.createElement('span');p.className='player'+(pos==='POR'?' keeper':'');p.textContent=pos.replace(' ','');p.style.left=x+'%';p.style.top=y+'%';p.title=pos+' · '+role+' · '+focus;el.append(p);
 }
}
function showTactic(code){
 const s=systems[code]; document.querySelectorAll('[data-system]').forEach(b=>{const selected=b.dataset.system===code;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));});
 byId('tactic-line').textContent='Línea '+s.line;byId('tactic-purpose').textContent=s.purpose;byId('role-heading').textContent='Roles y enfoques · '+s.name;
 const list=byId('role-list');list.replaceChildren();for(const [pos,role,focus] of s.roles){const row=document.createElement('div');row.className='role-row';for(const [tag,value] of [['b',pos],['span',role],['span',focus]]){const part=document.createElement(tag);part.textContent=value;row.append(part);}list.append(row);}
 byId('role-note').textContent=code==='433'?'* Carrilero ofensivo: elige el enfoque más ofensivo que aparezca en tu menú. No uses “Carrilero — Ataque” si no existe.':'Si un enfoque no está disponible, conserva la intención del rol utilizando el más parecido.';
 paintPitch(byId('tactic-pitch'),code);
}
function getValues(){return Object.fromEntries(new FormData(form));}
function setValues(values){for (const [name,value] of Object.entries(values)){const field=form.elements.namedItem(name);if(field)field.value=value;}}
let currentSystem='4231';
function update(){
 const values=getValues();const {system,rotation}=recommend(values);currentSystem=system;const s=systems[system];byId('formation').textContent=s.name;byId('system-label').textContent=s.label;
 byId('rotation').textContent=rotation;if(rotation!=='Mínimas'){const em=document.createElement('em');em.textContent=' cambios';byId('rotation').append(em);}
 byId('height').textContent=s.line;const unit=document.createElement('em');unit.textContent='/100';byId('height').append(unit);
 byId('reason').textContent=s.reason+(values.competition==='important'?' Utiliza el mejor once disponible, respetando la condición física.':'');paintPitch(byId('result-pitch'),system);
 try{localStorage.setItem(storageKey,JSON.stringify(values));}catch{}
}
try{const saved=JSON.parse(localStorage.getItem(storageKey));if(saved){const options={level:['inferior','similar','superior'],style:['balanced','midfield','low','transition','wide'],rest:['2','3','4','5'],competition:['league','cup','important']};const valid={...defaults};for(const key of Object.keys(options))if(options[key].includes(saved[key]))valid[key]=saved[key];setValues(valid);}}catch{}
form.addEventListener('change',update);form.addEventListener('reset',()=>setTimeout(update,0));form.addEventListener('submit',e=>e.preventDefault());
document.querySelectorAll('[data-system]').forEach(button=>button.addEventListener('click',()=>showTactic(button.dataset.system)));
byId('roles-link').addEventListener('click',()=>showTactic(currentSystem));
const weights=[['Condición física',30],['Rendimiento reciente',30],['Encaje en el rol',20],['Calidad individual',15],['Desarrollo juvenil',5]];
for(const [label,weight] of weights){const row=document.createElement('div');row.className='weight';const name=document.createElement('span');name.textContent=label;const value=document.createElement('strong');value.textContent=weight+'%';const bar=document.createElement('div');bar.className='bar';const fill=document.createElement('i');fill.style.width=weight+'%';bar.append(fill);row.append(name,value,bar);byId('weights').append(row);}
const navLinks=[...document.querySelectorAll('.nav a')];
function syncNav(){let current='partido';for(const section of document.querySelectorAll('main>section'))if(section.getBoundingClientRect().top<=145)current=section.id;for(const link of navLinks){const active=link.hash==='#'+current;link.classList.toggle('active',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}}
window.addEventListener('scroll',syncNav,{passive:true});window.addEventListener('hashchange',syncNav);
update();showTactic('4231');syncNav();
if('serviceWorker' in navigator && ['https:','http:'].includes(location.protocol)){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
