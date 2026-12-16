/* Guardia_Rev v3 · application : connexion obligatoire, cours, QCM, cartes à répétition espacée, exercices,
   XP, niveaux et badges, profils avec photo, classement, défis entre étudiants, entraînements, lexique,
   recherche et partiel blanc. Réalisé par Titan_gp1, avec Raphaël (rbaude) pour le Labo DevSecOps. */
(function(){
'use strict';
const VERSION='9.16.0';
const CFG=window.GR_CONFIG||{};
const DOMAIN=(CFG.domain||'guardiaschool.fr').toLowerCase();
const META={isr:['server','#2563eb'],supervision:['activity','#d97706'],fondamentaux:['lock','#0d9488'],devsecops:['terminal','#16a34a'],web:['code','#ea580c'],incident:['alert','#7c3aed'],anglais:['languages','#db2777'],js:['plug','#ca8a04'],secure:['zap','#0891b2']};
const SUBJECTS=(window.GR&&window.GR.subjects)||[];
SUBJECTS.forEach(s=>{s.fiche=s.fiche||[];s.cards=s.cards||[];s.exos=s.exos||[];
  const m=META[s.id]||['book','#475569'];s.ic=m[0];s.col=m[1];
  s.quiz=(s.quiz||[]).map((q,i)=>({...q,id:s.id+'-'+i,sid:s.id}))});
const QINDEX=new Map();SUBJECTS.forEach(s=>s.quiz.forEach(q=>QINDEX.set(q.id,q)));
/* Niveaux d'apprentissage (assets/data/levels.js) : 1 Bases, 2 Intermédiaire, 3 Avancé. */
const LEV=(window.GR&&window.GR.levels)||{};
const LVN=['','Bases','Intermédiaire','Avancé'];
const LVD=['','Les notions de départ, à maîtriser avant tout le reste.','On combine les bases dans des cas plus riches.','Cas complexes, sujets type examen et projets.'];
SUBJECTS.forEach(s=>{const L=LEV[s.id]||{};
  s.flv=s.fiche.map((_,i)=>(L.fiche&&L.fiche[i])||1);
  s.elv=s.exos.map((_,i)=>(L.exos&&L.exos[i])||2);
  s.ford=(L.ordre&&L.ordre.length===s.fiche.length)?L.ordre.slice():s.fiche.map((_,i)=>i);
  /* QCM : « lv » explicite, sinon sujets type examen et réponses multiples = Avancé, le reste coupé en deux dans l'ordre du fichier. */
  const rest=[];s.quiz.forEach(q=>{if(q.lv)q.lvl=q.lv;else if((q.src&&/type examen/i.test(q.src))||q.a.length>1)q.lvl=3;else rest.push(q)});
  const half=Math.ceil(rest.length/2);rest.forEach((q,k)=>{q.lvl=k<half?1:2;if(q.code&&q.lvl<2)q.lvl=2})});
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const root=$('#root');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const subj=id=>SUBJECTS.find(s=>s.id===id);
const emailOk=e=>new RegExp('^[^\\s@]+@'+DOMAIN.replace(/\./g,'\\.')+'$','i').test(String(e||'').trim());
/* Adresses bannies : empreinte SHA-256 de l'email (en minuscules) comparée à la liste de config.js. */
const BLOCKED=new Set((CFG.blocked||[]).map(h=>String(h).toLowerCase()));
async function isBlocked(e){if(!BLOCKED.size)return false;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(e||'').trim().toLowerCase()));
  return BLOCKED.has([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''))}catch(_){return false}}
/* Comptes Pédagogie : même empreinte, comparée à la liste staff de config.js. */
const STAFF=new Set((CFG.staff||[]).map(h=>String(h).toLowerCase()));
async function isStaffEmail(e){if(!STAFF.size)return false;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(e||'').trim().toLowerCase()));
  return STAFF.has([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''))}catch(_){return false}}
const staffTag=p=>p&&p.staff?`<span class="badge staff" title="Compte de l'équipe pédagogique, hors classement">${ic('grad','sm')}Pédagogie</span>`:'';
/* Adresse interdite : aucun message, on déconnecte et on recharge la page de connexion, vide. */
async function kick(){try{if(S.api)await S.api.signOut()}catch(e){}try{sessionStorage.removeItem('gr-authmsg')}catch(e){}location.replace(U.login)}
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const fold=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const _tmp=document.createElement('div');
const plain=h=>{_tmp.innerHTML=String(h==null?'':h).replace(/></g,'> <');return (_tmp.textContent||'').replace(/\s+/g,' ').trim()};
const pad2=n=>String(n).padStart(2,'0');
const dayKey=(d=new Date())=>d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
const addDays=(k,n)=>{const [y,m,d]=k.split('-').map(Number);return dayKey(new Date(y,m-1,d+n))};
const daysBetween=(a,b)=>{const p=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};return Math.round((p(b)-p(a))/864e5)};
const plural=(n,w,ws)=>n+' '+(n>1?(ws||w+'s'):w);
/* Agenda de la promo (assets/data/agenda.js, généré par tools/agenda.py). */
const AGENDA=((window.GR&&window.GR.agenda)||[]).slice().sort((a,b)=>(a.d+a.s).localeCompare(b.d+b.s));
const AG_SUBJ=[[/algorithmique/i,'secure'],[/devsecops|programmation &/i,'devsecops'],[/supervision/i,'supervision'],[/sécurisation isr/i,'isr'],[/full stack/i,'web'],[/enjeux de la cybers/i,'fondamentaux'],[/crise/i,'incident'],[/^lv1/i,'anglais']];
const agSubj=t=>{for(const [r,id] of AG_SUBJ)if(r.test(t))return id;return null};
const AG_KIND={partiel:["Partiels","#a37a33"],rattrapage:["Rattrapages","#a37a33"],vacances:['Vacances','#2f6b47'],langue:['Langues','#a37a33'],cours:['Cours','#3b4861'],evenement:['Événement','#0b6f8c']};
const fmtDay=k=>new Date(k+'T12:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
const fmtShort=k=>new Date(k+'T12:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'});
/* Prochaine session d'examens : jours marqués « Partiels » à moins de 4 jours les uns des autres. */
function nextExams(kind='partiel'){const t=dayKey();const ds=[...new Set(AGENDA.filter(e=>e.k===kind&&e.d>=t).map(e=>e.d))];if(!ds.length)return null;
  let end=ds[0];for(const d of ds.slice(1)){if(daysBetween(end,d)<=4)end=d;else break}return {start:ds[0],end}}
function upcoming(n){const t=dayKey(),h=new Date().toTimeString().slice(0,5);return AGENDA.filter(e=>e.d>t||(e.d===t&&e.e>=h)).slice(0,n)}
const fmt=n=>Number(n||0).toLocaleString('fr-FR');
const millis=t=>t&&typeof t.toMillis==='function'?t.toMillis():(+t||0);
const ago=t=>{const s=Math.round((Date.now()-t)/1000);if(!t||s<0)return '';if(s<60)return 'à l\'instant';if(s<3600)return 'il y a '+Math.round(s/60)+' min';if(s<86400)return 'il y a '+Math.round(s/3600)+' h';return 'il y a '+plural(Math.round(s/86400),'jour')};

function toast(msg,kind){const box=$('#toasts');if(!box)return;const t=document.createElement('div');t.className='toast'+(kind?' '+kind:'');t.textContent=msg;box.appendChild(t);setTimeout(()=>t.remove(),3800)}

/* ================= Icônes (Lucide, licence ISC) ================= */
const IC={
  folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  folderOpen:'<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>',
  file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
  fileText:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  presentation:'<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
  image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  film:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  external:'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  grad:'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  book:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  bookOpen:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  server:'<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
  activity:'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
  lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
  code:'<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  languages:'<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  calendar:'<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  circleCheck:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  rotate:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
  menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
  arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  chevron:'<path d="m9 18 6-6-6-6"/>',
  printer:'<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
  network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
  list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',
  eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
  trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  swords:'<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" x2="19" y1="19" y2="13"/><line x1="16" x2="20" y1="16" y2="20"/><line x1="19" x2="21" y1="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" x2="9" y1="14" y2="18"/><line x1="7" x2="4" y1="17" y2="20"/><line x1="3" x2="5" y1="19" y2="21"/>',
  award:'<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
  crown:'<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
  camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'
};
const ic=(n,c='')=>`<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const GLOGO='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const LOGO='<svg width="24" height="24" viewBox="8 8 32 32" aria-hidden="true"><path d="M33.2 14.8A13 13 0 1 0 37 24H29.5" fill="none" stroke="#f4eee3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="21.2" y="21.2" width="5.6" height="5.6" rx=".8" fill="#c9a15a" stroke="none" transform="rotate(45 24 24)"/></svg>';
const subjIco=(s,size=44)=>`<span class="subj-ico" style="--c:${s.col};width:${size}px;height:${size}px">${ic(s.ic,size<36?'sm':'')}</span>`;
const tic=name=>`<span class="t-ic">${ic(name)}</span>`;

/* ================= Niveaux, XP et badges ================= */
const LV_T=n=>50*n*(n-1); /* XP pour atteindre le niveau n : 0, 100, 300, 600, 1000, 1500… */
const TITLES=[[20,'RSSI'],[15,'Expert sécurité'],[11,'Pentester'],[8,'Analyste N2'],[5,'Analyste N1'],[3,'Stagiaire SOC'],[1,'Script kiddie']];
function levelOf(xp){xp=Math.max(0,xp||0);let n=1;while(xp>=LV_T(n+1))n++;const a=LV_T(n),b=LV_T(n+1);
  return {n,title:(TITLES.find(t=>n>=t[0])||[0,''])[1],cur:xp-a,need:b-a,left:b-xp,pct:Math.round(100*(xp-a)/(b-a))}}
const AVC=['#2563eb','#7c3aed','#db2777','#ea580c','#0d9488','#16a34a','#b45309','#0891b2'];
const avColor=k=>{let h=0;for(const c of String(k||''))h=(h*31+c.charCodeAt(0))>>>0;return AVC[h%AVC.length]};
const initials=n=>String(n||'?').trim().split(/[\s._-]+/).filter(Boolean).map(w=>w[0]).join('').slice(0,2).toUpperCase()||'?';
const okPhoto=a=>typeof a==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(a);
function avatar(p,s=40){return `<span class="av" style="--s:${s}px;--av:${avColor(p&&(p.id||p.pseudo))}">${p&&okPhoto(p.avatar)?`<img src="${p.avatar}" alt="">`:esc(initials(p&&p.pseudo))}</span>`}
function ringAv(p,s=52,xp){const L=levelOf(xp!=null?xp:(p&&p.xp));return `<span class="ring" style="--s:${s}px;--p:${L.pct}">${avatar(p,s)}<span class="lvl" aria-label="Niveau ${L.n}">${L.n}</span></span>`}

/* ================= Comptes ================= */
const FR_ERR={
  'auth/invalid-credential':'Email ou mot de passe incorrect.','auth/invalid-login-credentials':'Email ou mot de passe incorrect.',
  'auth/wrong-password':'Email ou mot de passe incorrect.','auth/user-not-found':'Aucun compte avec cet email.',
  'auth/email-already-in-use':'Un compte existe déjà avec cet email. Connectez-vous.','auth/weak-password':'Mot de passe trop faible : 8 caractères minimum.',
  'auth/invalid-email':'Adresse email invalide.','auth/too-many-requests':'Trop de tentatives. Patientez quelques minutes.',
  'auth/network-request-failed':'Pas de connexion réseau.','auth/unauthorized-domain':'Ce site n\'est pas encore autorisé dans Firebase (domaines autorisés).',
  'auth/account-exists-with-different-credential':'Un compte existe déjà avec cet email : connectez-vous avec votre mot de passe.',
  'permission-denied':'Accès refusé par le serveur.'};
const fr=e=>{const m=FR_ERR[e&&e.code];return new Error(m||(e&&e.message)||'Erreur inconnue.')};
const PSEUDO_RE=/^[\p{L}0-9 _.'’-]{2,24}$/u,PSEUDO_MSG='Le pseudo doit faire 2 à 24 caractères : lettres, chiffres, espaces, apostrophes, points ou tirets.';
function checkSignup(email,pw,pseudo){
  email=String(email||'').trim().toLowerCase();
  if(!emailOk(email))throw new Error('Utilisez votre adresse école : prenom.nom@'+DOMAIN);
  if(String(pw||'').length<8)throw new Error('Le mot de passe doit faire au moins 8 caractères.');
  pseudo=String(pseudo||'').trim();
  if(!PSEUDO_RE.test(pseudo))throw new Error(PSEUDO_MSG);
  return {email,pseudo};
}

async function firebaseBackend(fb){
  const SDK='https://www.gstatic.com/firebasejs/10.12.2/';
  const [A,U,F]=await Promise.all(['firebase-app.js','firebase-auth.js','firebase-firestore.js'].map(f=>import(SDK+f)));
  const app=A.initializeApp(fb),auth=U.getAuth(app),db=F.getFirestore(app);auth.languageCode='fr';
  const udoc=uid=>F.doc(db,'users',uid),pdoc=uid=>F.doc(db,'profiles',uid),profs=F.collection(db,'profiles'),chs=F.collection(db,'challenges');
  /* Un compte est « vérifié » quand son adresse a été confirmée par un lien reçu par email.
     Comptes email + mot de passe : email de vérification classique.
     Comptes Google : un lien de connexion par email doit aussi être ouvert une fois ; il ajoute
     le fournisseur « password » (lien email) au compte. Sans lui, le compte reste bloqué sur l'écran de vérification. */
  const linked=u=>!!u&&u.providerData.some(p=>p.providerId==='password');
  const LINK_KEY='gr-link-email',SENT_KEY='gr-link-sent';
  const backUrl=()=>new URL('connexion.html',location.href).href;
  const verify=async u=>{
    if(!linked(u)){await U.sendSignInLinkToEmail(auth,u.email,{url:backUrl(),handleCodeInApp:true});
      try{localStorage.setItem(LINK_KEY,u.email.toLowerCase());localStorage.setItem(SENT_KEY,JSON.stringify({e:u.email.toLowerCase(),t:Date.now()}))}catch(e){}return}
    try{await U.sendEmailVerification(u,{url:backUrl()})}
    catch(e){if(/continue-uri|unauthorized/.test(e.code||''))await U.sendEmailVerification(u);else throw e}};
  /* Envoi automatique du lien aux comptes Google, au plus une fois toutes les 10 minutes. */
  const autoSend=async u=>{if(!u||linked(u))return;try{const x=JSON.parse(localStorage.getItem(SENT_KEY)||'null');if(x&&x.e===u.email.toLowerCase()&&Date.now()-x.t<6e5)return}catch(e){}
    try{await verify(u)}catch(e){console.error(e)}};
  const asUser=u=>u?{id:u.uid,email:(u.email||'').toLowerCase(),name:u.displayName||'',verified:!!u.emailVerified&&linked(u),google:!linked(u)}:null;
  /* Retour depuis le lien reçu par email : on rattache la confirmation au compte. */
  if(U.isSignInWithEmailLink(auth,location.href)){
    await auth.authStateReady();
    const cu=auth.currentUser;let em='';try{em=localStorage.getItem(LINK_KEY)||''}catch(e){}
    em=(em||(cu&&cu.email)||window.prompt('Pour confirmer, indiquez votre adresse @'+DOMAIN+' :')||'').trim().toLowerCase();
    try{
      if(em&&!(await isBlocked(em))){
        if(cu&&(cu.email||'').toLowerCase()===em&&!linked(cu))await U.linkWithCredential(cu,U.EmailAuthProvider.credentialWithLink(em,location.href));
        else if(!cu||(cu.email||'').toLowerCase()!==em)await U.signInWithEmailLink(auth,em,location.href);
        if(auth.currentUser){await U.reload(auth.currentUser);await auth.currentUser.getIdToken(true)}
        try{localStorage.removeItem(LINK_KEY)}catch(e){}
      }
    }catch(e){console.error(e);try{sessionStorage.setItem('gr-authmsg',JSON.stringify({k:'err',t:'Ce lien de confirmation est expiré ou a déjà servi. Demandez-en un nouveau.'}))}catch(_){}}
    history.replaceState(null,'',location.pathname);
  }
  const row=d=>({id:d.id,...d.data()});
  return {
    mode:'firebase',
    onAuth:cb=>U.onAuthStateChanged(auth,u=>cb(asUser(u))),
    async signUp(email,pw,pseudo){const r=await U.createUserWithEmailAndPassword(auth,email,pw);
      await U.updateProfile(r.user,{displayName:pseudo});await verify(r.user);return asUser(r.user)},
    async signIn(email,pw){const r=await U.signInWithEmailAndPassword(auth,email,pw);return asUser(r.user)},
    async google(){const p=new U.GoogleAuthProvider();p.setCustomParameters({hd:DOMAIN,prompt:'select_account'});
      try{const r=(await U.signInWithPopup(auth,p)).user;if(!(await isBlocked(r.email)))await autoSend(r);return asUser(r)}catch(e){if(e.code==='auth/popup-blocked'){await U.signInWithRedirect(auth,p);return null}throw e}},
    async reload(){if(!auth.currentUser)return null;await U.reload(auth.currentUser);await auth.currentUser.getIdToken(true);return asUser(auth.currentUser)},
    resend:()=>verify(auth.currentUser),
    autoSend:()=>autoSend(auth.currentUser),
    reset:e=>U.sendPasswordResetEmail(auth,e),
    signOut:()=>U.signOut(auth),
    setName:n=>auth.currentUser?U.updateProfile(auth.currentUser,{displayName:n}):null,
    async load(uid){const s=await F.getDoc(udoc(uid));return s.exists()?s.data():null},
    async save(uid,data){await F.setDoc(udoc(uid),{...data,updatedAt:F.serverTimestamp()},{merge:true})},
    async getProfile(uid){const s=await F.getDoc(pdoc(uid));return s.exists()?row(s):null},
    async saveProfile(uid,d,create){const now=F.serverTimestamp();await F.setDoc(pdoc(uid),{...d,updatedAt:now,...(create?{createdAt:now}:{})},{merge:true})},
    async top(n){return (await F.getDocs(F.query(profs,F.orderBy('xp','desc'),F.limit(n)))).docs.map(row)},
    async countPlayers(){return (await F.getCountFromServer(profs)).data().count},
    async rankOf(xp){return (await F.getCountFromServer(F.query(profs,F.where('xp','>',xp)))).data().count+1},
    async challenges(uid){const [a,b]=await Promise.all([F.getDocs(F.query(chs,F.where('to','==',uid),F.limit(50))),F.getDocs(F.query(chs,F.where('from','==',uid),F.limit(50)))]);
      return [...a.docs,...b.docs].map(d=>{const x=row(d);x.created=millis(x.createdAt);x.done=millis(x.doneAt);return x})},
    async createChallenge(d){await F.addDoc(chs,{...d,toScore:null,toTime:null,status:'pending',createdAt:F.serverTimestamp(),doneAt:null})},
    async answerChallenge(id,d){await F.updateDoc(F.doc(db,'challenges',id),{...d,status:'done',doneAt:F.serverTimestamp()})},
    async deleteChallenge(id){await F.deleteDoc(F.doc(db,'challenges',id))},
    async remove(uid){await F.deleteDoc(pdoc(uid));await F.deleteDoc(udoc(uid));await U.deleteUser(auth.currentUser)}
  };
}
/* Mode local (développement) : comptes, profils et défis gardés dans ce navigateur. */
function localBackend(){
  let cb=null;
  const users=()=>store.get('gr-users',{}),setUsers=u=>store.set('gr-users',u);
  const profs=()=>store.get('gr-profiles',{}),setProfs=p=>store.set('gr-profiles',p);
  const chals=()=>store.get('gr-chals',[]),setChals=c=>store.set('gr-chals',c);
  const hash=async(pw,salt)=>{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+pw));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')};
  const cur=()=>{const e=store.get('gr-session',null),u=users()[e];return u?{id:e,email:e,name:u.pseudo,verified:true}:null};
  const emit=()=>cb&&cb(cur());
  const E=code=>Object.assign(new Error(code),{code});
  return {
    mode:'local',
    onAuth(f){cb=f;setTimeout(emit,0)},
    async signUp(email,pw,pseudo){const U=users();if(U[email])throw E('auth/email-already-in-use');
      const salt=crypto.getRandomValues(new Uint32Array(4)).join('-');U[email]={salt,h:await hash(pw,salt),pseudo};setUsers(U);store.set('gr-session',email);emit();return cur()},
    async signIn(email,pw){const u=users()[email];if(!u||u.h!==await hash(pw,u.salt))throw E('auth/invalid-credential');store.set('gr-session',email);emit();return cur()},
    async reload(){return cur()},async resend(){},
    async reset(){throw new Error('En mode local, la réinitialisation par email n\'existe pas : créez un nouveau compte.')},
    async signOut(){localStorage.removeItem('gr-session');emit()},
    async setName(){},
    async load(uid){return store.get('gr-data-'+uid,null)},
    async save(uid,data){store.set('gr-data-'+uid,Object.assign(store.get('gr-data-'+uid,{}),data))},
    async getProfile(uid){const p=profs()[uid];return p?{id:uid,...p}:null},
    async saveProfile(uid,d,create){const P=profs();P[uid]=Object.assign(P[uid]||{},d,{updatedAt:Date.now()},create?{createdAt:Date.now()}:{});setProfs(P)},
    async top(n){return Object.entries(profs()).map(([id,p])=>({id,...p})).sort((a,b)=>b.xp-a.xp).slice(0,n)},
    async countPlayers(){return Object.keys(profs()).length},
    async rankOf(xp){return Object.values(profs()).filter(p=>p.xp>xp).length+1},
    async challenges(uid){return chals().filter(c=>c.to===uid||c.from===uid).map(c=>({...c,created:c.createdAt,done:c.doneAt||0}))},
    async createChallenge(d){const C=chals();C.push({...d,id:'c'+Date.now()+Math.random().toString(16).slice(2,6),toScore:null,toTime:null,status:'pending',createdAt:Date.now(),doneAt:null});setChals(C)},
    async answerChallenge(id,d){const C=chals();const c=C.find(x=>x.id===id);if(c)Object.assign(c,d,{status:'done',doneAt:Date.now()});setChals(C)},
    async deleteChallenge(id){setChals(chals().filter(c=>c.id!==id))},
    async remove(uid){const U=users();delete U[uid];setUsers(U);const P=profs();delete P[uid];setProfs(P);localStorage.removeItem('gr-data-'+uid);localStorage.removeItem('gr-session');emit()}
  };
}

/* ================= État et progression ================= */
const S={api:null,user:null,ready:false,data:{progress:{}},authView:'login',authMsg:null,saving:null,onKey:null,menu:false,
  me:null,meExists:false,soc:{top:null,count:null,rank:null,chals:null,t:0,loading:false},players:{}};
function prog(){S.data.progress=S.data.progress||{};return S.data.progress}
function sp(id){const p=prog();p[id]=p[id]||{};const x=p[id];x.wrong=x.wrong||[];x.exos=x.exos||[];x.read=x.read||[];x.srs=x.srs||{};x.given=x.given||[];
  if(x.known&&x.known.length){x.known.forEach(i=>{if(!x.srs[i])x.srs[i]={b:3,due:addDays(dayKey(),3)}});delete x.known}return x}
/* Un niveau s'ouvre quand le précédent est acquis : toutes ses sections lues ET son QCM réussi à 60 %.
   Les comptes qui avaient déjà 60 % au QCM complet avant les niveaux gardent leur QCM Bases validé. */
function lvState(s){const p=sp(s.id);if(!p.lvBest){p.lvBest={};p.lvLegacy=(p.quizBest||0)>=60}
  const lv=[1,2,3].filter(n=>s.flv.includes(n)||s.elv.includes(n)||s.quiz.some(q=>q.lvl===n));
  const info={};lv.forEach(n=>{const secs=s.ford.filter(i=>s.flv[i]===n),rd=secs.filter(i=>p.read.includes(i)).length,qs=s.quiz.filter(q=>q.lvl===n).length,best=p.lvBest[n]||0;
    info[n]={secs,rd,qs,best,readOk:rd===secs.length,quizOk:!qs||best>=60||(n===lv[0]&&p.lvLegacy)}});
  let un=lv[0]||1;for(let k=0;k<lv.length-1;k++){const n=lv[k];if(n===un&&info[n].readOk&&info[n].quizOk)un=lv[k+1];else break}
  return {lv,info,un,top:lv[lv.length-1]||1,open:n=>n<=un}}
function lvCheer(s,before){const after=lvState(s).un;if(after>before)toast(`Étape ${LVN[after]} débloquée en ${s.name} !`,'xp')}
function glob(k,d){const p=prog();if(p[k]==null)p[k]=d;return p[k]}
function xpTotal(){return Math.max(0,Math.round(prog()._xp||0))}
function myProfile(){const me=S.me||{};return {id:S.user.id,pseudo:me.pseudo||S.user.name||S.user.email.split('@')[0],avatar:me.avatar||'',bio:me.bio||'',group:me.group||'',hidden:!!me.hidden,staff:!!S.staff,xp:xpTotal()}}
function profileDoc(){const m=myProfile();return {pseudo:m.pseudo.slice(0,24),avatar:okPhoto(m.avatar)?m.avatar:'',bio:m.bio.slice(0,80),group:m.group.slice(0,20),hidden:m.hidden,...(m.staff?{staff:true}:{}),xp:m.xp,level:levelOf(m.xp).n,streak:streak(),badges:earnedBadges()}}
function saveSoon(){clearTimeout(S.saving);S.saving=setTimeout(saveNow,700)}
async function saveNow(){if(!S.user||!S.user.verified)return;const uid=S.user.id;
  try{await S.api.save(uid,{pseudo:myProfile().pseudo,progress:prog()})}catch(e){console.error(e);toast('Progression non enregistrée : '+fr(e).message)}
  try{await S.api.saveProfile(uid,profileDoc(),!S.meExists);S.meExists=true}catch(e){console.error('profil',e)}}
function addXp(n,why,quiet){if(!n)return;const p=prog(),B=levelOf(xpTotal()),before=B.n;p._xp=xpTotal()+n;const L=levelOf(p._xp);
  if(L.n>before)toast(`Niveau ${L.n} atteint !${L.title!==B.title?' Nouveau titre : '+L.title+'.':''}`,'xp');else if(!quiet&&why)toast(`+${n} XP · ${why}`,'xp');saveSoon()}
function bump(n=1){const a=glob('_act',{}),k=dayKey(),first=!a[k];a[k]=(a[k]||0)+n;
  const keys=Object.keys(a).sort();if(keys.length>120)keys.slice(0,keys.length-120).forEach(x=>delete a[x]);
  const st=streak();prog()._bestStreak=Math.max(prog()._bestStreak||0,st);
  if(first)addXp(10*Math.min(st,7),st>1?`Série de ${st} jours`:'Première révision du jour');saveSoon()}
function streak(){const a=glob('_act',{});let d=dayKey(),n=0;if(!a[d])d=addDays(d,-1);while(a[d]){n++;d=addDays(d,-1)}return n}
function giveOnce(sid,key,n,why){const p=sp(sid);if(p.given.includes(key))return;p.given.push(key);addXp(n,why)}
const INT=[0,1,2,4,8,16];
function cardState(sid,i){return sp(sid).srs[i]||null}
function dueList(sid){const s=subj(sid),t=dayKey();return s.cards.map((_,i)=>i).filter(i=>{const c=cardState(sid,i);return c&&c.due<=t})}
function newList(sid){return subj(sid).cards.map((_,i)=>i).filter(i=>!cardState(sid,i))}
function mastered(sid){return Object.values(sp(sid).srs).filter(c=>c.b>=3).length}
function totalDue(){return SUBJECTS.reduce((n,s)=>n+dueList(s.id).length,0)}
function totalWrong(){return SUBJECTS.reduce((n,s)=>n+sp(s.id).wrong.filter(id=>QINDEX.has(id)).length,0)}
function stats(s){const p=sp(s.id);const nq=s.quiz.length,nc=s.cards.length,ne=s.exos.length,nf=s.fiche.length;
  const best=p.quizBest||0,mast=mastered(s.id),ex=p.exos.length,rd=p.read.filter(i=>i<nf).length;
  const pct=Math.round(100*((nq?best/100:0)*.4+(nc?mast/nc:0)*.3+(ne?ex/ne:0)*.15+(nf?rd/nf:0)*.15));
  return {best,runs:p.quizRuns||0,mast,ex,rd,nq,nc,ne,nf,pct,wrong:p.wrong.filter(id=>QINDEX.has(id)).length,due:dueList(s.id).length}}
/* XP de départ pour les comptes créés avant le système d'XP. */
function retroXp(){let x=0;SUBJECTS.forEach(s=>{const p=sp(s.id);x+=p.read.length*15+p.exos.length*40+mastered(s.id)*5+(p.quizRuns||0)*20});
  const d=glob('_drills',{});Object.values(d).forEach(v=>x+=(v.ok||0)*5);x+=glob('_partiels',[]).length*40;return Math.min(x,9000)}

const BADGES=[
 ['first','Premier pas','Gagner ses premiers XP','zap',()=>xpTotal()>0],
 ['streak3','Régulier','3 jours de révision d\'affilée','flame',()=>(prog()._bestStreak||0)>=3],
 ['streak7','Inarrêtable','7 jours de révision d\'affilée','flame',()=>(prog()._bestStreak||0)>=7],
 ['perfect','Sans faute','100 % à un QCM d\'au moins 10 questions','target',()=>!!prog()._perfect],
 ['cards100','Mémoire vive','100 cartes révisées','layers',()=>(prog()._cardReviews||0)>=100],
 ['reader','Rat de bibliothèque','Toutes les sections d\'une matière lues','bookOpen',()=>SUBJECTS.some(s=>s.fiche.length&&sp(s.id).read.length>=s.fiche.length)],
 ['subnet','Masque d\'or','10 sous-réseaux calculés sans erreur','network',()=>((glob('_drills',{}).sousreseaux||{}).ok||0)>=10],
 ['ports','Annuaire vivant','20 ports trouvés','plug',()=>((glob('_drills',{}).ports||{}).ok||0)>=20],
 ['partiel','Prêt pour le jour J','80 % ou plus à un partiel blanc de 20 questions','grad',()=>glob('_partiels',[]).some(h=>h.pct>=80&&h.n>=20)],
 ['duel1','Premier sang','Gagner un défi','swords',()=>(prog()._duelWins||0)>=1],
 ['duel5','Gladiateur','Gagner 5 défis','trophy',()=>(prog()._duelWins||0)>=5],
 ['lvl5','Analyste','Atteindre le niveau 5','award',()=>levelOf(xpTotal()).n>=5],
 ['lvl10','Pentester en herbe','Atteindre le niveau 10','crown',()=>levelOf(xpTotal()).n>=10]];
function earnedBadges(){return BADGES.filter(b=>{try{return b[4]()}catch(e){return false}}).map(b=>b[0])}

/* ================= Social : profils, classement, défis ================= */
async function ensureProfile(){
  try{S.me=await S.api.getProfile(S.user.id)}catch(e){console.error(e);S.me=null}
  S.meExists=!!S.me;
  if(!S.me)S.me={id:S.user.id,pseudo:(S.user.name||S.user.email.split('@')[0]).slice(0,24),avatar:'',bio:'',group:'',hidden:false};
  if(!S.meExists){try{await S.api.saveProfile(S.user.id,profileDoc(),true);S.meExists=true}catch(e){console.error('création du profil',e)}}
  /* Compte Pédagogie : le marqueur est posé dès la connexion, pour sortir aussitôt du classement. */
  else if(S.staff&&!S.me.staff){try{await S.api.saveProfile(S.user.id,profileDoc(),false);S.me.staff=true}catch(e){console.error('profil',e)}}
}
function loadSocial(force){const so=S.soc;if(so.loading||(!force&&Date.now()-so.t<30000))return;so.loading=true;const uid=S.user.id;
  Promise.all([S.api.top(100).catch(()=>null),S.api.countPlayers().catch(()=>null),S.api.rankOf(xpTotal()).catch(()=>null),S.api.challenges(uid).catch(()=>null)])
  .then(([top,count,rank,chals])=>{so.top=top||so.top||[];
    /* Les comptes Pédagogie ne comptent ni dans le nombre d'étudiants ni dans le rang. */
    const st=so.top.filter(p=>p.staff&&p.id!==uid),xp=xpTotal();
    so.count=count==null?null:Math.max(1,count-st.length-(S.staff?1:0));so.rank=S.staff||rank==null?null:Math.max(1,rank-st.filter(p=>p.xp>xp).length);so.chals=chals||so.chals||[];so.t=Date.now();so.loading=false;
    (so.top||[]).forEach(p=>S.players[p.id]=p);settleDuels();
    if(['accueil','classement','defis','joueur'].includes(PAGE))render()})
  .catch(()=>{so.loading=false})}
function duelOutcome(c,meFrom){const a=meFrom?c.fromScore:c.toScore,b=meFrom?c.toScore:c.fromScore;if(a!==b)return a>b?'win':'lose';
  const ta=meFrom?c.fromTime:c.toTime,tb=meFrom?c.toTime:c.fromTime;return ta===tb?'draw':(ta<tb?'win':'lose')}
/* Résultats des défis envoyés : XP et victoires attribués une seule fois. */
function settleDuels(){const uid=S.user.id,seen=glob('_duelsSeen',[]),started=glob('_duelStarted',[]),R=glob('_duelRes',{});let changed=false;S.forfeit=S.forfeit||{};
  /* Défi reçu commencé mais jamais terminé (page fermée, onglet quitté) : on renvoie le résultat s'il existe, sinon il compte comme perdu. */
  (S.soc.chals||[]).forEach(c=>{if(c.to!==uid||c.status!=='pending'||!started.includes(c.id)||S.forfeit[c.id]||(QZ&&QZ.duel&&QZ.duel.c&&QZ.duel.c.id===c.id))return;
    if(R[c.id]){S.forfeit[c.id]=1;S.api.answerChallenge(c.id,R[c.id]).then(()=>loadSocial(true)).catch(()=>{delete S.forfeit[c.id]})}
    else forfeitDuel(c,`Défi de ${c.fromName} non terminé : il compte comme perdu.`)});
  (S.soc.chals||[]).forEach(c=>{if(c.from!==uid||c.status!=='done'||seen.includes(c.id))return;seen.push(c.id);changed=true;
    const r=duelOutcome(c,true);if(r==='win'){prog()._duelWins=(prog()._duelWins||0)+1;addXp(70,'Défi gagné contre '+c.toName)}
    else toast(r==='draw'?`Égalité avec ${c.toName}.`:`${c.toName} a gagné votre défi (${c.toScore}/${c.qids.length}).`)});
  if(seen.length>200)seen.splice(0,seen.length-200);if(changed)saveSoon()}
function incoming(){const uid=S.user.id;return (S.soc.chals||[]).filter(c=>c.to===uid&&c.status==='pending'&&!(S.forfeit||{})[c.id])}
/* Classement : sans les comptes Pédagogie. */
function freshTop(){const me=myProfile();return (S.soc.top||[]).map(p=>p.id===me.id?{...p,...me}:p).filter(p=>!p.staff).sort((a,b)=>b.xp-a.xp)}
function playersList(){const uid=S.user.id;return (S.soc.top||[]).filter(p=>p.id!==uid&&!p.hidden)}

async function boot(){
  /* Mode local de développement : ?local sur localhost, mémorisé pour la session (les liens entre pages le perdent). */
  const lh=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if(lh&&/[?&]local(=|&|$)/.test(location.search))try{sessionStorage.setItem('gr-local','1')}catch(e){}
  let forceLocal=false;try{forceLocal=lh&&sessionStorage.getItem('gr-local')==='1'}catch(e){}
  try{S.api=CFG.firebase&&!forceLocal?await firebaseBackend(CFG.firebase):localBackend()}
  catch(e){console.error(e);root.innerHTML=`<div class="loading"><div class="card pad" style="max-width:420px"><h2>Guardia_Rev</h2><p class="msg err" style="margin-top:12px">Le service de connexion ne répond pas. Vérifiez votre connexion et rechargez la page.</p></div></div>`;return}
  try{const m=sessionStorage.getItem('gr-authmsg');if(m){S.authMsg=JSON.parse(m);sessionStorage.removeItem('gr-authmsg')}}catch(e){}
  S.api.onAuth(async u=>{
    const deny=async t=>{await S.api.signOut();S.authMsg={k:'err',t};try{sessionStorage.setItem('gr-authmsg',JSON.stringify(S.authMsg))}catch(e){}if(PAGE!=='connexion')location.replace(U.login)};
    if(u&&!emailOk(u.email)){await deny('Seules les adresses @'+DOMAIN+' sont acceptées.');return}
    if(u&&await isBlocked(u.email)){await kick();return}
    S.user=u;S.staff=!!u&&await isStaffEmail(u.email);
    if(u&&!u.verified&&u.google&&S.api.autoSend)await S.api.autoSend();
    if(PAGE==='connexion'){if(u&&u.verified){location.replace(safeNext(qp('next')));return}S.ready=true;renderAuth();return}
    if((!u||!u.verified)&&PUBLIC_PAGES.includes(PAGE)&&!S.loggingOut){S.ready=true;renderPublic();return}
    if(!u||!u.verified){location.replace(S.loggingOut?U.login:U.login+'?next='+encodeURIComponent(here()));return}
    S.data={progress:{}};S.me=null;S.soc={top:null,count:null,rank:null,chals:null,t:0,loading:false};
    try{S.data=(await S.api.load(u.id))||{progress:{}}}catch(e){console.error(e);toast('Impossible de charger votre progression.')}
    if(prog()._xp==null)prog()._xp=retroXp();
    await ensureProfile();loadSocial(true);
    S.ready=true;render();
  });
  document.addEventListener('keydown',onKey);
  window.addEventListener('hashchange',()=>{if(PAGE==='fichiers'&&S.ready&&S.user){S.fq='';render();const m=$('#fxMain');if(m)m.focus()}});
  window.addEventListener('beforeunload',e=>{if(QZ&&!QZ.done&&(QZ.answers.length||(QZ.duel&&QZ.duel.mode==='answer'))){e.preventDefault();e.returnValue=''}});
}

/* ================= Connexion (obligatoire) ================= */
function brandBlock(){return `<div class="brand" style="padding:0"><span class="brand-mark">${LOGO}</span><span><b>Guardia_Rev</b><small>Révisions des partiels · GCS1</small></span></div>`}
function msgBlock(){const m=S.authMsg;return `<div class="msg ${m?m.k:''}" id="authMsg" role="alert" ${m?'':'hidden'}>${m?esc(m.t):''}</div>`}
function showMsg(k,t){S.authMsg={k,t};const m=$('#authMsg');if(m){m.className='msg '+k;m.textContent=t;m.hidden=false}else renderAuth()}
function authArt(){return `<aside class="auth-art" aria-hidden="true"><div class="brand" style="color:#fff"><span class="brand-mark" style="background:rgba(255,255,255,.16)">${LOGO}</span><span><b>Guardia_Rev</b><small style="color:rgba(255,255,255,.75)">GCS1 · Guardia Cybersecurity School</small></span></div>
  <div style="display:grid;gap:16px"><h2>Révisez. Progressez. Défiez votre promo.</h2><p>Cours, QCM corrigés et sujets type examen, cartes à répétition espacée, XP, classement et duels entre étudiants.</p></div>
  <ul><li><span class="ic">${ic('bookOpen')}</span>9 matières, près de 350 questions de QCM</li><li><span class="ic">${ic('trophy')}</span>XP, niveaux, badges et classement de la promo</li><li><span class="ic">${ic('swords')}</span>Défiez un camarade sur les mêmes questions</li></ul></aside>`}
function renderAuth(){
  const v=S.authView,demo=S.api.mode==='local';
  if(S.user&&!S.user.verified){
    root.innerHTML=`<div class="auth">${authArt()}<div class="auth-main"><form class="card auth-card fade" id="verifyForm">${brandBlock()}
      <div><h1>Vérifiez votre email</h1><p class="muted" style="margin-top:6px">${S.user.google?'Pour finir la connexion avec Google, ouvrez le lien de confirmation':'Un lien de confirmation a été'} envoyé à <b style="color:var(--ink)">${esc(S.user.email)}</b>${S.user.google?'. Il ouvre directement le site (pensez aux spams).':'. Ouvrez-le (pensez aux spams), puis revenez ici.'}</p></div>
      ${msgBlock()}<button class="btn primary lg" type="submit">J'ai confirmé mon email</button>
      <div class="row spread"><button class="linkbtn" type="button" id="resend">Renvoyer l'email</button><button class="linkbtn" type="button" id="out">Changer de compte</button></div></form></div></div>`;
    $('#verifyForm').onsubmit=async e=>{e.preventDefault();const u=await S.api.reload();if(u&&u.verified){location.replace(safeNext(qp('next')))}
      else{S.authMsg={k:'err',t:'Email pas encore confirmé. Cliquez sur le lien reçu puis réessayez.'};renderAuth()}};
    $('#resend').onclick=async()=>{try{await S.api.resend();S.authMsg={k:'ok',t:'Email renvoyé.'}}catch(e){S.authMsg={k:'err',t:fr(e).message}}renderAuth()};
    $('#out').onclick=()=>S.api.signOut();return;
  }
  root.innerHTML=`<div class="auth">${authArt()}<div class="auth-main"><div class="card auth-card fade">${brandBlock()}
    <div><h1>${v==='signup'?'Créer un compte':v==='reset'?'Mot de passe oublié':'Se connecter'}</h1>
    <p class="muted small" style="margin-top:5px">Accès réservé aux étudiants Guardia : adresse <b>@${esc(DOMAIN)}</b> obligatoire.</p></div>
    ${v!=='reset'?`<div class="seg" role="tablist"><button type="button" role="tab" aria-selected="${v==='login'}" data-v="login">Connexion</button><button type="button" role="tab" aria-selected="${v==='signup'}" data-v="signup">Créer un compte</button></div>`:''}
    ${msgBlock()}
    <form id="authForm" class="grid" novalidate style="gap:13px">
      ${v==='signup'?`<div class="field"><label for="pseudo">Pseudo</label><input class="input" id="pseudo" autocomplete="nickname" required maxlength="24" placeholder="ex. Alex" aria-describedby="pseudoH"><span class="hint2" id="pseudoH">Visible dans le classement et les défis.</span></div>`:''}
      <div class="field"><label for="email">Email école</label><input class="input" id="email" type="email" autocomplete="email" aria-describedby="authMsg" required placeholder="prenom.nom@${esc(DOMAIN)}"></div>
      ${v!=='reset'?`<div class="field"><label for="pw">Mot de passe</label><div class="pw"><input class="input" id="pw" type="password" autocomplete="${v==='signup'?'new-password':'current-password'}" required minlength="8"><button type="button" id="pwT" aria-label="Afficher le mot de passe" aria-pressed="false">${ic('eye')}</button></div>${v==='signup'?'<span class="hint2">8 caractères minimum.</span>':''}</div>`:''}
      ${v==='signup'?`<label class="cgu-check"><input type="checkbox" id="cgu"><span>J'accepte les <a href="cgu.html" target="_blank" rel="noopener">conditions d'utilisation</a> et j'ai lu la <a href="confidentialite.html" target="_blank" rel="noopener">politique de confidentialité</a>.</span></label>`:''}
      <button class="btn primary lg" type="submit" id="go">${v==='signup'?'Créer mon compte':v==='reset'?'Envoyer le lien':'Se connecter'}</button>
    </form>
    ${v!=='reset'&&S.api.google?`<div class="or">ou</div><button class="btn lg" type="button" id="gBtn">${GLOGO}Continuer avec Google (compte école)</button>`:''}
    <div class="row spread">${v==='login'?'<button class="linkbtn" type="button" data-v="reset">Mot de passe oublié ?</button>':'<button class="linkbtn" type="button" data-v="login">Retour à la connexion</button>'}
      <button class="btn ghost icon" type="button" id="themeA" aria-label="Changer de thème" title="Changer de thème">${ic(isDark()?'sun':'moon')}</button></div>
    <p class="auth-legal small muted">${v!=='signup'?'En vous connectant, vous acceptez les <a href="cgu.html">conditions d’utilisation</a>. ':''}<a href="mentions-legales.html">Mentions légales</a> · <a href="confidentialite.html">Confidentialité</a> · <a href="cgu.html">CGU</a> · <a href="fiabilite.html">Fiabilité et sources</a></p>
    ${demo?`<div class="msg" style="background:var(--xp-soft);color:var(--xp-ink);font-size:12.5px"><b>Mode local</b> : comptes, profils et défis gardés dans ce navigateur.</div>`:''}
  </div></div></div>`;
  $$('[data-v]').forEach(b=>b.onclick=()=>{S.authView=b.dataset.v;S.authMsg=null;renderAuth()});
  $('#themeA').onclick=()=>{toggleTheme();renderAuth()};
  const pt=$('#pwT');if(pt)pt.onclick=()=>{const i=$('#pw'),show=i.type==='password';i.type=show?'text':'password';pt.setAttribute('aria-pressed',String(show));pt.setAttribute('aria-label',show?'Masquer le mot de passe':'Afficher le mot de passe');pt.innerHTML=ic(show?'eyeOff':'eye');i.focus()};
  const g=$('#gBtn');if(g)g.onclick=async()=>{g.disabled=true;S.authMsg=null;try{await S.api.google()}catch(err){if(err.code!=='auth/popup-closed-by-user'&&err.code!=='auth/cancelled-popup-request')showMsg('err',fr(err).message);g.disabled=false}};
  const em=$('#email');em.addEventListener('blur',()=>{const bad=!!em.value&&!emailOk(em.value);em.setAttribute('aria-invalid',String(bad));if(bad)showMsg('err','Seules les adresses @'+DOMAIN+' sont acceptées.')});
  em.addEventListener('input',()=>{if(em.getAttribute('aria-invalid')==='true'&&emailOk(em.value))em.setAttribute('aria-invalid','false')});
  $('#authForm').onsubmit=async e=>{e.preventDefault();const go=$('#go'),lbl=go.textContent;go.disabled=true;go.textContent=v==='signup'?'Création du compte…':v==='reset'?'Envoi…':'Connexion…';
    try{
      if(v==='signup'&&!$('#cgu').checked)throw new Error('Cochez la case pour accepter les conditions d’utilisation.');
      if(v==='signup'){const c=checkSignup(em.value,$('#pw').value,$('#pseudo').value);if(await isBlocked(c.email)){await kick();return}S.authMsg=null;await S.api.signUp(c.email,$('#pw').value,c.pseudo)}
      else if(v==='reset'){if(!emailOk(em.value))throw new Error('Indiquez votre adresse @'+DOMAIN+'.');await S.api.reset(em.value.trim().toLowerCase());S.authView='login';S.authMsg={k:'ok',t:'Si ce compte existe, un lien de réinitialisation vient d\'être envoyé.'};renderAuth()}
      else{if(!emailOk(em.value))throw new Error('Seules les adresses @'+DOMAIN+' sont acceptées.');if(await isBlocked(em.value)){await kick();return}S.authMsg=null;await S.api.signIn(em.value.trim().toLowerCase(),$('#pw').value)}
    }catch(err){showMsg('err',(err.code?fr(err):err).message);go.disabled=false;go.textContent=lbl}};
}

/* ================= Mise en page ================= */
function isDark(){const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
function toggleTheme(){const d=document.documentElement;d.dataset.theme=isDark()?'light':'dark';try{localStorage.setItem('gr-theme',d.dataset.theme)}catch(e){}}
/* Le site est découpé en pages HTML : chaque page déclare son identifiant dans <body data-page="…">. */
const PAGE=(document.body&&document.body.dataset.page)||'accueil';
const QS=new URLSearchParams(location.search);
const qp=k=>QS.get(k)||'';
const TABFILE={cours:'cours',qcm:'qcm',cartes:'cartes',exos:'exercices'};
const U={home:'index.html',subjects:'matieres.html',rev:'planning.html',lb:'classement.html',profile:'profil.html',partiel:'partiel.html',login:'connexion.html',
  sub:(id,tab)=>(TABFILE[tab]||'cours')+'.html?m='+encodeURIComponent(id),
  duels:adv=>'defis.html'+(adv?'?adv='+encodeURIComponent(adv):''),
  player:id=>'joueur.html?id='+encodeURIComponent(id)};
const SUBJECT_PAGES=['cours','qcm','cartes','exercices'];
function here(){const f=location.pathname.split('/').pop()||'index.html';const q=new URLSearchParams(location.search);q.delete('local');const qs=q.toString();return f+(qs?'?'+qs:'')+location.hash}
function safeNext(n){return /^[a-z]+\.html([?#][^\s]*)?$/i.test(n||'')&&!/^connexion\.html/i.test(n)?n:'index.html'}
function crumbs(items){return `<nav class="crumbs" aria-label="Fil d'Ariane">${items.map((it,i)=>i<items.length-1?`<a href="${it[1]}">${esc(it[0])}</a><span aria-hidden="true">/</span>`:`<span aria-current="page">${esc(it[0])}</span>`).join('')}</nav>`}
function route(){return {page:PAGE}}
function layout(inner,r){
  const due=totalDue(),wrong=totalWrong(),inc=incoming().length,me=myProfile(),L=levelOf(me.xp);
  /* Pendant un défi ou un partiel blanc, on masque la navigation : rien ne doit distraire. */
  const focus=!!(QZ&&!QZ.done&&(QZ.ctx==='partiel'||QZ.ctx==='duel'))||!!(PAGE==='partiel'&&S.sj&&!S.sj.done);
  const revise=[['accueil','index.html','home','Tableau de bord'],['planning','planning.html','target','Planning de révision',due+wrong],['partiel','partiel.html','grad','Partiel blanc'],['entrainements','entrainements.html','zap','Entraînements'],['labo','labo.html','terminal','Labo DevSecOps'],['agenda','agenda.html','calendar','Agenda'],['lexique','lexique.html','book','Lexique'],['fichiers','fichiers.html','folder','Fichiers de cours']];
  const social=[['defis','defis.html','swords','Défis',inc],['classement','classement.html','trophy','Classement'],['fiabilite','fiabilite.html','eye','Fiabilité et sources']];
  const link=([p,h,i,l,c])=>`<a href="${h}" ${PAGE===p?'aria-current="page"':''}>${ic(i)}<span>${l}</span>${c?`<span class="count" aria-label="${c} en attente">${c}</span>`:''}</a>`;
  const subs=`<a href="matieres.html" ${PAGE==='matieres'?'aria-current="page"':''}>${ic('bookOpen')}<span>Toutes les matières</span></a>`
    +SUBJECTS.map(s=>`<a href="${U.sub(s.id)}" ${SUBJECT_PAGES.includes(PAGE)&&qp('m')===s.id?'aria-current="page"':''}><span class="dot" style="background:${s.col}"></span><span>${esc(s.name)}</span><span class="pct">${stats(s).pct}%</span></a>`).join('');
  const inSubj=PAGE==='matieres'||SUBJECT_PAGES.includes(PAGE);
  const bn=[['accueil','index.html','home','Accueil',0,PAGE==='accueil'],['planning','planning.html','target','Réviser',due+wrong,PAGE==='planning'],['matieres','matieres.html','bookOpen','Matières',0,inSubj],['defis','defis.html','swords','Défis',inc,PAGE==='defis']];
  return `<a class="skip" href="#main" id="skip">Aller au contenu</a><div class="app ${S.menu?'open':''} ${focus?'focus':''}" id="app">
    <header class="mtop"><div class="mtop-l"><button class="circ" data-search aria-label="Rechercher" title="Rechercher (Ctrl K)">${ic('search','sm')}</button><button class="circ" id="themeT" aria-label="${isDark()?'Passer en thème clair':'Passer en thème sombre'}" title="Changer de thème">${ic(isDark()?'sun':'moon','sm')}</button></div><a class="brand" href="index.html"><span class="brand-mark">${LOGO}</span><b>Guardia_Rev</b></a><div class="mtop-r"><a class="circ av-link" href="profil.html" aria-label="Mon profil">${avatar(me,30)}</a><button class="menu-pill" id="menuBtn" aria-label="${S.menu?'Fermer le menu':'Ouvrir le menu'}" aria-controls="side" aria-expanded="${S.menu}"><span class="mp-t">${S.menu?'Fermer':'Menu'}</span><span class="mp-d" aria-hidden="true"><i></i></span></button></div></header>
    <aside class="side" id="side" aria-label="Navigation">
      <a class="brand" href="index.html"><span class="brand-mark">${LOGO}</span><span><b>Guardia_Rev</b><small>Révisions · GCS1</small></span></a>
      <a class="me" href="profil.html" ${PAGE==='profil'?'aria-current="page"':''}><div class="row">${ringAv(me,40)}<div style="min-width:0"><b>${esc(me.pseudo)}</b><span class="t">${me.staff?'Pédagogie · ':''}Niveau ${L.n} · ${esc(L.title)}</span></div></div>
        <div class="xpbar" role="progressbar" aria-label="Progression du niveau" aria-valuenow="${L.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${L.pct}%"></i></div><div class="xpl"><span>${fmt(me.xp)} XP</span><span>niveau ${L.n+1} dans ${fmt(L.left)}</span></div></a>
      <button class="searchbtn" data-search>${ic('search','sm')}<span>Rechercher…</span><kbd>Ctrl K</kbd></button>
      <div class="nav-h">Réviser</div><nav class="nav" aria-label="Réviser">${revise.map(link).join('')}</nav>
      <div class="nav-h">Matières</div><nav class="nav" aria-label="Matières">${subs}</nav>
      <div class="nav-h">Communauté</div><nav class="nav" aria-label="Communauté">${social.map(link).join('')}</nav>
      <div class="side-foot"><button class="btn ghost sm" id="sideOut">${ic('logout','sm')}Se déconnecter</button><button class="btn ghost icon" id="themeB" aria-label="${isDark()?'Passer en thème clair':'Passer en thème sombre'}" title="Changer de thème">${ic(isDark()?'sun':'moon')}</button></div>
    </aside>
    ${S.menu?'<div class="scrim" id="scrim"></div>':''}
    <nav class="bnav" aria-label="Navigation principale">${bn.map(([p,h,i,l,c,on])=>`<a href="${h}" ${on?'aria-current="page"':''}>${ic(i)}<span>${l}</span>${c?`<span class="count" aria-label="${c} en attente">${c}</span>`:''}</a>`).join('')}<button type="button" id="bMenu" aria-label="Ouvrir le menu" aria-controls="side" aria-expanded="${S.menu}">${ic('menu')}<span>Menu</span></button></nav>
    <main class="main ${S.fadeOn?'fade':''}" id="main" tabindex="-1">${inner}<footer class="credit">Guardia_Rev v${VERSION} · Réalisé par <b>Titan_gp1</b>, avec <b>Raphaël</b> (rbaude) pour le Labo DevSecOps · Site d'étudiant <b>non officiel</b>, non rattaché à Guardia Cybersecurity School · Code sous licence MIT, contenu sous licence <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr" target="_blank" rel="noopener license">CC BY-NC-SA 4.0</a><br><a href="mentions-legales.html">Mentions légales</a> · <a href="confidentialite.html">Confidentialité</a> · <a href="cgu.html">Conditions d'utilisation</a> · <a href="fiabilite.html">Sources</a>${S.api.mode==='local'?' · mode local':''}</footer></main>
  </div>`;
}
/* Pages lisibles sans compte : la Fiabilité (d'où vient le contenu) est ouverte à tous, sans menu ni données d'étudiant. */
const PUBLIC_PAGES=['fiabilite'];
function renderPublic(){
  const html=PAGE==='fiabilite'?pageFiabilite().replace(/<nav class="crumbs"[\s\S]*?<\/nav>/,''):notFound();
  root.innerHTML=`<a class="skip" href="#main" id="skip">Aller au contenu</a><div class="legal-page pub-page"><header class="legal-top"><a class="legal-brand" href="connexion.html"><span class="brand-mark" aria-hidden="true">${LOGO}</span><b>Guardia_Rev</b></a><span class="row" style="gap:8px"><button class="btn ghost icon" type="button" id="themeP" aria-label="${isDark()?'Passer en thème clair':'Passer en thème sombre'}" title="Changer de thème">${ic(isDark()?'sun':'moon')}</button><a class="btn primary sm" href="connexion.html">Se connecter</a></span></header>
  <main class="main pub-main" id="main" tabindex="-1">${html}<footer class="credit">Guardia_Rev v${VERSION} · Réalisé par <b>Titan_gp1</b>, avec <b>Raphaël</b> (rbaude) pour le Labo DevSecOps · Site d'étudiant <b>non officiel</b>, non rattaché à Guardia Cybersecurity School<br><a href="mentions-legales.html">Mentions légales</a> · <a href="confidentialite.html">Confidentialité</a> · <a href="cgu.html">Conditions d'utilisation</a></footer></main></div>`;
  $('#themeP').onclick=()=>{toggleTheme();renderPublic()};
  $('#skip').onclick=e=>{e.preventDefault();$('#main').focus()};
}
const AFTER=[];
/* render() reconstruit la page : on mémorise l'élément qui avait le focus pour le lui rendre ensuite. */
function focusKey(el){if(!el||el===document.body||!root.contains(el)||el.id==='main')return null;
  if(el.id)return '#'+CSS.escape(el.id);
  for(const a of el.attributes)if(a.name.startsWith('data-')&&a.name!=='data-search')return `[${a.name}="${CSS.escape(a.value)}"]`;return null}
function render(){
  if(!S.ready)return;
  if(!S.user||!S.user.verified){if(PUBLIC_PAGES.includes(PAGE))renderPublic();else renderAuth();return}
  if(PAGE==='connexion'){renderAuth();return}
  const fk=S.rendered?focusKey(document.activeElement):null;
  S.onKey=null;S.title=null;const r=route();let html;S.fadeOn=!S.rendered;
  try{
    if(SUBJECT_PAGES.includes(PAGE)){const s=subj(qp('m'));html=s?pageSubject(s,PAGE==='exercices'?'exos':PAGE):notFound('Cette matière n\'existe pas.')}
    else if(PAGE==='matieres')html=pageSubjects();
    else if(PAGE==='defis')html=pageDuels(qp('adv'));
    else if(PAGE==='classement')html=pageLeaderboard();
    else if(PAGE==='joueur')html=pagePlayer(qp('id'));
    else if(PAGE==='profil')html=pageProfile();
    else if(PAGE==='partiel')html=pagePartiel();
    else if(PAGE==='entrainements')html=pageDrills(qp('t'));
    else if(PAGE==='lexique')html=pageLexique(qp('m'),qp('q'));
    else if(PAGE==='agenda')html=pageAgenda();
    else if(PAGE==='planning')html=pagePlanning();
    else if(PAGE==='labo')html=pageLabo();
    else if(PAGE==='fiabilite')html=pageFiabilite();
    else if(PAGE==='fichiers')html=pageFichiers();
    else html=pageHome();
  }catch(e){console.error(e);html=notFound()}
  root.innerHTML=layout(html,r);
  if(S.title)document.title=S.title+' · Guardia_Rev';
  $('#themeB').onclick=$('#themeT').onclick=()=>{toggleTheme();render()};
  $('#menuBtn').onclick=$('#bMenu').onclick=()=>{S.menu=!S.menu;render();if(S.menu){const a=$('.side .nav a');if(a)a.focus()}};
  $('#skip').onclick=e=>{e.preventDefault();$('#main').focus()};
  $('#sideOut').onclick=async()=>{QZ=null;FC=null;S.loggingOut=true;await S.api.signOut()};
  const sc=$('#scrim');if(sc)sc.onclick=()=>{S.menu=false;render()};
  $$('[data-search]').forEach(b=>b.onclick=openPalette);
  if(fk){let el=$(fk);if(!el||el.disabled)el=$('#qNext')||$('#qValid:not([disabled])')||$('#cYes:not([disabled])')||$('.opt:not([disabled])');if(el)el.focus({preventScroll:true})}
  S.rendered=true;
  AFTER.splice(0).forEach(f=>{try{f()}catch(e){console.error(e)}});
}
function notFound(msg){return `<section class="card pad"><h1>Page introuvable</h1><p style="margin-top:8px">${esc(msg||'Cette page n\'existe pas ou plus.')} <a href="index.html">Retour au tableau de bord</a></p></section>`}
function onKey(e){
  const pal=$('#palette');
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(S.user&&S.user.verified)pal?closePalette():openPalette();return}
  if(pal){paletteKey(e);return}
  const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable))return;
  if(e.key==='/'&&S.user&&S.user.verified){e.preventDefault();openPalette();return}
  if(e.key==='Escape'&&S.menu){S.menu=false;render();$('#menuBtn').focus();return}
  if(S.onKey&&!e.ctrlKey&&!e.metaKey&&!e.altKey)S.onKey(e);
}

/* ================= Tableau de bord ================= */
/* La prochaine chose à faire, dans l'ordre : cartes échues, erreurs, défis reçus, prochaine section, entraînement. */
function nextSubject(){const all=SUBJECTS.map(s=>({s,st:stats(s)})).sort((a,b)=>a.st.pct-b.st.pct);return all.find(w=>w.st.rd<w.st.nf)||all[0]}
function firstUnread(s){const st=lvState(s),p=sp(s.id);const i=s.ford.find(k=>st.open(s.flv[k])&&!p.read.includes(k));return i==null?0:i}
/* Nouveautés affichées sur l'accueil (les plus récentes d'abord) : date, icône, titre, texte, lien. */
const NEWS=[
 ['2026-12-16','server','Cours GitHub Actions','Nouveau cours en JavaScript & API : pipeline CI/CD, workflow YAML, Gitleaks, Flake8, Bandit, pip-audit, Trivy, ZAP et supply chain, avec QCM, cartes et 6 exercices. Le support est dans les fichiers de cours.','cours.html?m=js'],
 ['2026-12-16','calendar','Un vrai planning de révision','Ton temps par jour, tes jours de repos et des priorités par matière : le planning dit si tout tient d’ici les partiels, montre un calendrier jour par jour, fait revenir chaque matière à J+3 et J+7, finit par un sprint de partiels blancs et s’exporte dans ton agenda.','planning.html'],
 ['2026-12-16','terminal','Exercices regroupés dans le Labo','Les 8 exercices corrigés automatiquement (SQL et API) ont leur propre onglet dans le Labo DevSecOps, à côté des outils. Les matières gardent leurs exercices classiques, sans mélange.','labo.html?outil=exos'],
 ['2026-12-14','terminal','Labo DevSecOps et exercices interactifs','Les outils de DEVLAB, conçu par Raphaël (rbaude@guardiaschool.fr), réunis dans le Labo : SQL dans le navigateur, schémas pas à pas, client d’API, explorateur JSON, monitoring, journal de l’IA et 8 exercices corrigés automatiquement.','labo.html'],
 ['2026-12-08','server','Cours Docker','Nouveau cours en JavaScript & API : conteneur et image, Dockerfile, volumes, Docker Compose, avec QCM, cartes et les 6 exercices corrigés. Support et cahier des charges UE3-3 dans les fichiers.','cours.html?m=js'],
 ['2026-12-04','target','Planning de révision','Un programme jour par jour jusqu’aux partiels qui suit ce que tu as déjà fait. Il remplace « Révisions du jour » : cartes et erreurs se lancent depuis la journée.','planning.html'],
 ['2026-12-02','server','Backend et bases de données','Nouveau cours en JavaScript & API : Flask, CRUD, SQLite, MySQL et SQL, avec QCM, cartes et exercices.','cours.html?m=js'],
 ['2026-12-02','grad','Sujets type examen','Six copies complètes dans le partiel blanc : QCM, exercices, études de cas et rédaction, avec corrigé.','partiel.html'],
 ['2026-12-02','folder','Fichiers de cours','Supports, cahiers des charges, consignes et guides de projet, lisibles directement dans le site.','fichiers.html'],
 ['2026-12-01','eye','Fiabilité ouverte à tous','La page des sources se consulte sans compte, depuis la page de connexion.','fiabilite.html'],
 ['2026-11-30','zap','Programmation sécurisée, C & IA','Nouvelle matière : cours, 36 QCM, 35 cartes et 6 exercices.','cours.html?m=secure'],
 ['2026-11-30','calendar','Infos pratiques dans l’agenda','Rendus Root-Me, dates de l’année, barèmes et règles d’assiduité.','agenda.html'],
];
function newsHtml(){const t=dayKey();return `<section class="card ik-news" aria-labelledby="newsH"><div class="row spread"><p class="eyebrow" id="newsH">Nouveautés</p></div>
  <div class="ik-news-grid">${NEWS.slice(0,3).map(([d,i,ti,tx,h])=>{const fresh=daysBetween(d,t)<=7;return `<a class="ik-news-it" href="${h}">${tic(i)}<span><b>${esc(ti)}${fresh?' <span class="badge xp">Nouveau</span>':''}</b><span>${esc(tx)}</span><small>${esc(fmtDay(d))}</small></span></a>`}).join('')}</div></section>`}
function pageHome(){
  loadSocial();
  const me=myProfile(),L=levelOf(me.xp);
  const due=totalDue(),wrong=totalWrong(),st=streak(),act=glob('_act',{});
  const nxE=nextExams(),exam=glob('_settings',{}).examDate||(nxE&&nxE.start),left=exam?daysBetween(dayKey(),exam):null;
  const so=S.soc,inc=incoming();
  const week=[...Array(7)].map((_,i)=>addDays(dayKey(),i-6));
  const nx=nextSubject(),ns=nx&&nx.s,ni=ns?firstUnread(ns):0;
  const todo=[];
  if(due)todo.push(['planning.html','layers',`${plural(due,'carte')} à revoir`,'Répétition espacée, toutes matières']);
  if(wrong)todo.push(['planning.html','rotate',`${plural(wrong,'question ratée','questions ratées')} à refaire`,'Une bonne réponse les retire de la liste']);
  if(inc.length)todo.push(['defis.html','swords',`${plural(inc.length,'défi')} à relever`,'Un camarade attend votre réponse']);
  if(ns)todo.push([`${U.sub(ns.id)}#s${ni+1}`,'bookOpen',`Lire : ${ns.fiche[ni]?.t||'le cours'}`,ns.name]);
  todo.push(['entrainements.html?t=sousreseaux','network','Entraînement sous-réseaux','Masque, réseau, broadcast']);
  if(todo.length<5)todo.push(['partiel.html','grad','Partiel blanc','Questions mélangées, chronométré']);
  const top5=freshTop().filter(p=>!p.hidden||p.id===me.id).slice(0,5);
  const wd=['D','L','M','M','J','V','S'];
  const nst=ns?stats(ns):null;
  return `
  <section class="ik-hero">
    <div class="ik-arcs" aria-hidden="true"><b></b><i></i><i></i><i></i></div>
    <div class="ik-hero-body">
      <p class="eyebrow">Révisions GCS1 · Guardia Cybersecurity School</p>
      <h1>Bonjour ${esc(String(me.pseudo||'').trim().split(/\s+/)[0]||'toi')},<br>prêt à <span>réviser</span> ?</h1>
      <p class="ik-base">${exam&&left>=0?(left===0?'Les partiels, c\'est <b>aujourd\'hui</b>. Relis tes notions clés et fonce.':`Plus que <b>${plural(left,'jour')}</b> avant les partiels. Cours, QCM et cartes : tout est prêt pour toi.`):`Cours, QCM corrigés et cartes de révision, au même endroit. <a href="profil.html#examDate">Ajouter la date des partiels</a>`}</p>
      <div class="ik-rate">${ringAv(me,36)}<span><b>${esc(L.title)}</b> · niveau ${L.n} · ${fmt(me.xp)} XP</span></div>
      <div class="ik-cta"><a class="ik-btn" href="planning.html">Mon planning du jour</a><a class="ik-btn ghost" href="defis.html">Lancer un défi</a></div>
    </div>
    <div class="ik-school" aria-hidden="true"><span class="ik-mark">${LOGO}</span><span class="ik-school-t">GCS1</span><span class="ik-school-c">Site révisions</span></div>
    <a class="ik-down" href="#accueil-suite" aria-label="Voir la suite">${ic('arrow')}</a>
  </section>
  <ul class="ik-chiffres">
    <li>${ic('calendar')}<span><strong>${exam&&left>=0?left:'—'}</strong>${exam&&left>=0?(left>1?'jours avant les partiels':'jour avant les partiels'):'date des partiels à venir'}</span></li>
    <li>${ic('bookOpen')}<span><strong>${SUBJECTS.reduce((n,x)=>n+x.fiche.length,0)}</strong>sections de cours</span></li>
    <li>${ic('circleCheck')}<span><strong>${SUBJECTS.reduce((n,x)=>n+x.quiz.length,0)}</strong>questions de QCM corrigées</span></li>
    <li>${ic('flame')}<span><strong>${st}</strong>${st>1?'jours de série':'jour de série'}</span></li>
  </ul>
  <section class="ik-home-row" id="accueil-suite">
    <div class="card"><p class="eyebrow">À faire maintenant</p>
      <div>${todo.slice(0,4).map(([h,i,t,s])=>`<a class="todo" href="${h}">${tic(i)}<span class="t-txt"><b>${esc(t)}</b><span>${esc(s)}</span></span><span class="go">${ic('chevron','sm')}</span></a>`).join('')}</div></div>
    ${ns?`<div class="card ik-resume"><p class="eyebrow">Reprendre</p>
      <div class="row" style="gap:14px;flex-wrap:nowrap">${subjIco(ns,48)}<h2>${esc(ns.name)}</h2></div>
      <p class="small muted">${nst.rd}/${nst.nf} sections lues · ${nst.runs?'meilleur QCM '+nst.best+' %':'QCM pas encore fait'} · ${nst.mast}/${nst.nc} cartes sues</p>
      <div class="progress" role="progressbar" aria-label="Maîtrise de ${esc(ns.name)}" aria-valuenow="${nst.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${nst.pct}%;background:var(--gold)"></i></div>
      <div class="row"><a class="btn primary" href="${U.sub(ns.id)}#s${ni+1}">Continuer le cours</a><a class="btn" href="${U.sub(ns.id,'qcm')}">Faire le QCM</a></div></div>`:''}
  </section>
  ${newsHtml()}
  <section class="ik-exp">
    <div class="row spread"><p class="eyebrow">Tes matières</p><a class="btn ghost sm" href="matieres.html">Toutes les matières</a></div>
    <div class="ik-exp-grid">${SUBJECTS.map(x=>{const t=stats(x);return `<a class="ik-exp-card" href="${U.sub(x.id)}" style="--c:${x.col}">${subjIco(x,56)}<b>${esc(x.name)}</b><span class="progress" role="progressbar" aria-label="Maîtrise ${t.pct} %" aria-valuenow="${t.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${t.pct}%;background:var(--gold)"></i></span></a>`}).join('')}</div>
  </section>
  <section class="ik-home-row even">
    <div class="card"><p class="eyebrow">Série</p><div class="big">${st}<small>${st>1?'jours':'jour'} d'affilée</small></div>
      <div class="days" aria-label="Activité des 7 derniers jours">${week.map(d=>`<div><i class="${act[d]?'on':''} ${d===dayKey()?'today':''}">${act[d]?ic('check','sm'):''}</i><span aria-hidden="true">${wd[new Date(d+'T12:00').getDay()]}</span></div>`).join('')}</div></div>
    <div class="card"><div class="row spread"><p class="eyebrow">Classement</p><a class="btn ghost sm" href="classement.html">Voir tout</a></div>
      <div class="mini-lb">${top5.length>1?top5.slice(0,3).map((p,i)=>`<a href="${U.player(p.id)}" class="${p.id===me.id?'me-row':''}"><span class="rk">${i+1}</span>${avatar(p,26)}<span class="nm">${esc(p.pseudo)}${p.id===me.id?' (vous)':''}</span><span class="xpv">${fmt(p.xp)} XP</span></a>`).join(''):`<p class="small muted">${so.top==null?'Chargement…':'Vous êtes le premier inscrit. Partagez le site avec votre promo pour vous mesurer à elle.'}</p>`}</div></div>
  </section>`;
}
function agEvent(e,withDay){const k=AG_KIND[e.k]||AG_KIND.cours,sid=agSubj(e.t),s=sid&&SUBJECTS.find(x=>x.id===sid);
  return `<li class="ag-ev ag-${e.k}"><span class="ag-time">${withDay?`<b>${esc(fmtShort(e.d))}</b>`:''}${e.s}–${e.e}</span><span class="ag-body"><b>${esc(e.t)}</b><span>${[e.sem,e.l].filter(Boolean).map(esc).join(' · ')}${s?` · <a href="${U.sub(s.id)}">Réviser ${esc(s.name)}</a>`:''}</span></span><span class="ag-tag" style="--k:${k[1]}">${k[0]}</span></li>`}
function agendaTile(){if(!AGENDA.length)return '';const up=upcoming(3);
  return `<div class="card tile b4 ag-tile"><div class="row spread"><div class="t-h">${tic('calendar')}Prochains cours</div><a class="btn ghost sm" href="agenda.html">Tout l'agenda</a></div>
  ${up.length?`<ul class="ag-list">${up.map(e=>agEvent(e,true)).join('')}</ul>`:'<p class="small muted">Rien de prévu pour le moment.</p>'}</div>`}
function ctaBox(left){const t=left!=null&&left>=0?(left===0?'Les partiels, c\'est aujourd\'hui.':`Plus que ${plural(left,'jour')} avant les partiels.`):'Prêt pour les partiels ?';
  return `<section class="cta"><p class="cta-body">${t} Faites un partiel blanc chronométré pour savoir où vous en êtes.</p><a class="arrowbtn" href="partiel.html"><span>Lancer un partiel blanc</span><i aria-hidden="true">${ic('arrow')}</i></a></section>`}
/* Vue mois simple : une grille lundi → dimanche, navigation par ?mois=AAAA-MM. */
function monthGrid(m){
  const t=dayKey(),cur=/^\d{4}-\d{2}$/.test(m||'')?m:t.slice(0,7);
  const [y,mo]=cur.split('-').map(Number),first=new Date(y,mo-1,1),days=new Date(y,mo,0).getDate();
  const lead=(first.getDay()+6)%7,prev=dayKey(new Date(y,mo-2,1)).slice(0,7),next=dayKey(new Date(y,mo,1)).slice(0,7);
  const label=first.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
  const by={};AGENDA.forEach(e=>{if(e.d.startsWith(cur))(by[e.d]=by[e.d]||[]).push(e)});
  const cells=[];for(let i=0;i<lead;i++)cells.push('<div class="mg-c mg-out" aria-hidden="true"></div>');
  for(let d=1;d<=days;d++){const k=cur+'-'+String(d).padStart(2,'0'),ev=by[k]||[],wk=new Date(y,mo-1,d).getDay();
    cells.push(`<div class="mg-c${k===t?' mg-today':''}${wk===0||wk===6?' mg-we':''}${ev.some(e=>e.k==='partiel')?' mg-exam':''}${ev.some(e=>e.k==='vacances')?' mg-off':''}"><span class="mg-d">${d}</span>${ev.slice(0,3).map(e=>`<span class="mg-e" style="--k:${(AG_KIND[e.k]||AG_KIND.cours)[1]}" title="${esc(e.s+'–'+e.e+' · '+e.t+(e.l?' · '+e.l:''))}"><b>${e.k==='vacances'||e.k==='partiel'||e.k==='rattrapage'?'':e.s}</b>${esc(e.t)}</span>`).join('')}${ev.length>3?`<span class="mg-more">+${ev.length-3}</span>`:''}</div>`)}
  return `<section class="card pad mg" id="mois"><div class="row spread mg-h"><a class="btn icon" href="agenda.html?mois=${prev}#mois" aria-label="Mois précédent">${ic('chevron')}</a><h2>${esc(label)}</h2><a class="btn icon" href="agenda.html?mois=${next}#mois" aria-label="Mois suivant">${ic('chevron')}</a></div>
  <div class="mg-g">${['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'].map(x=>`<div class="mg-w">${x}</div>`).join('')}${cells.join('')}</div>
  <p class="small muted mg-leg"><span class="dia" style="color:#3b4861"></span> Cours <span class="dia" style="color:#a37a33"></span> Langues, partiels <span class="dia" style="color:#2f6b47"></span> Vacances · Survolez un cours pour voir l'horaire et la salle.</p></section>`}
function pageAgenda(){
  const t=dayKey(),all=qp('tout')==='1',ex=nextExams(),rt=nextExams('rattrapage');
  const fut=AGENDA.filter(e=>e.d>=t),list=all?fut:fut.filter(e=>daysBetween(t,e.d)<28);
  const weeks=[];list.forEach(e=>{const d=new Date(e.d+'T12:00'),mon=addDays(e.d,-((d.getDay()+6)%7));let w=weeks.find(x=>x.k===mon);if(!w){w={k:mon,days:{}};weeks.push(w)}(w.days[e.d]=w.days[e.d]||[]).push(e)});
  const left=ex?daysBetween(t,ex.start):null;
  const counts={};AGENDA.filter(e=>e.k==='cours').forEach(e=>{counts[e.t]=(counts[e.t]||0)+1});
  return crumbs([['Accueil','index.html'],['Agenda','']])+`<section class="head"><div><p class="eyebrow">GCS1 · 2026-2027</p><h1>Agenda</h1><p class="lede">Les cours, les langues, les vacances et les sessions de partiels de la promo, tirés de l'agenda de l'école.</p></div></section>
  <section class="spot">
    <div class="spot-main"><p class="eyebrow">Prochains partiels</p>${ex?`<div class="spot-big">${left<=0?'Aujourd\'hui':left}${left>0?`<small>${left>1?'jours':'jour'}</small>`:''}</div><p>Du ${esc(fmtDay(ex.start))} au ${esc(fmtDay(ex.end))}.</p>`:'<div class="spot-big">—</div><p>Aucune session de partiels à venir dans l\'agenda.</p>'}
      <a class="arrowbtn light" href="partiel.html"><span>S'entraîner maintenant</span><i aria-hidden="true">${ic('arrow')}</i></a></div>
    <div class="spot-side glass"><p class="eyebrow">À venir</p><ul class="ag-list">${upcoming(4).map(e=>agEvent(e,true)).join('')||'<li class="small">Rien de prévu.</li>'}</ul>${rt?`<p class="small" style="margin-top:12px">Rattrapages : du ${esc(fmtShort(rt.start))} au ${esc(fmtShort(rt.end))}.</p>`:''}</div>
  </section>
  ${infosBox()}
  ${monthGrid(qp('mois'))}
  <section class="steps">${weeks.map((w,i)=>`<div class="step"><div class="step-h"><span class="step-n">${String(i+1).padStart(2,'0')}</span><h2>Semaine du ${esc(fmtShort(w.k))}</h2></div>
    <div class="step-body">${Object.entries(w.days).map(([d,evs])=>`<div class="ag-day${d===t?' today':''}"><h3>${esc(fmtDay(d))}${d===t?' <span class="badge">Aujourd\'hui</span>':''}</h3><ul class="ag-list">${evs.map(e=>agEvent(e,false)).join('')}</ul></div>`).join('')}</div></div>`).join('')||'<p class="empty">Aucun événement à venir.</p>'}</section>
  ${all?'':`<p style="text-align:center"><a class="btn lg" href="agenda.html?tout=1">Afficher toute l'année</a></p>`}
  <section class="card pad"><h2>Volume de cours par module</h2><div class="tbl" style="margin-top:14px"><table><tr><th>Module</th><th>Séances</th></tr>${Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([k,v])=>{const sid=agSubj(k),s=sid&&SUBJECTS.find(x=>x.id===sid);return `<tr><td>${s?`<a href="${U.sub(s.id)}">${esc(k)}</a>`:esc(k)}</td><td>${v}</td></tr>`}).join('')}</table></div></section>`;
}
/* Infos pratiques de l'année (assets/data/infos.js) : rendus, dates, Root-Me, engagement étudiant, assiduité. */
function infosBox(){const I=window.GR&&window.GR.infos;if(!I)return '';const t=dayKey();
  const rendus=I.rendus.filter(r=>r.d>=t),next=rendus[0];
  return `<section class="infos" aria-labelledby="infosT"><div class="row spread"><div><p class="eyebrow">À ne pas oublier</p><h2 id="infosT">Infos pratiques</h2></div>${next?`<span class="badge">${ic('clock','sm')} Prochain rendu dans ${plural(daysBetween(t,next.d),'jour')}</span>`:''}</div>
  <div class="infos-grid">
    <div class="card pad"><h3>${ic('calendar','sm')} À rendre</h3><ul class="ag-list">${rendus.map(r=>`<li class="ag-ev"><span class="ag-time"><b>${esc(fmtShort(r.d))}</b>${esc(r.h)}</span><span class="ag-body"><b>${esc(r.t)}</b><span>${esc(r.s)}</span></span><span></span></li>`).join('')||'<li class="small muted">Plus aucun rendu prévu cette année.</li>'}</ul></div>
    <div class="card pad"><h3>${ic('flag'in IC?'flag':'list','sm')} Dates de l'année</h3><div class="tbl"><table>${I.dates.map(([k,v])=>`<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table></div></div>
    <div class="card pad"><h3>${ic('target','sm')} Root-Me PRO</h3><ul class="infos-ul">${I.rootme.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="card pad"><h3>${ic('award','sm')} Engagement étudiant</h3><p class="small">${esc(I.engagement.regle)}</p>
      <details class="infos-more"><summary>Voir le barème des actions</summary><div class="tbl"><table><tr><th>Action</th><th>Points</th></tr>${I.engagement.actions.map(([a,n])=>`<tr><td>${esc(a)}</td><td>${n}</td></tr>`).join('')}</table></div></details></div>
    <div class="card pad infos-wide"><h3>${ic('alert','sm')} Assiduité</h3><div class="tbl"><table><tr><th>Absences non justifiées</th><th>Conséquence</th></tr>${I.assiduite.paliers.map(([h,m])=>`<tr><td><b>${esc(h)}</b></td><td>${esc(m)}</td></tr>`).join('')}</table></div><p class="small muted" style="margin-top:10px">${esc(I.assiduite.regle)}</p></div>
  </div></section>`}
/* ================= Planning de révision =================
   Un emploi du temps jusqu'aux partiels (date du profil, sinon la prochaine session de l'agenda).
   - Le temps : chaque tâche a une durée estimée ; chaque jour reçoit le temps choisi (jours de cours, jours sans
     cours), sauf les jours de repos. Le planning dit si le travail restant tient dans le temps disponible.
   - Le contenu : ce qu'il reste dans chaque matière (sections, QCM d'étape, exercices, cartes, QCM), dans l'ordre
     des étapes, réparti entre les matières selon ce qu'il leur reste et leur priorité.
   - La mémoire : une matière travaillée revient en révision éclair 3 puis 7 jours plus tard, et les cartes à revoir
     ont leur créneau chaque jour.
   - La fin : un sprint (partiels blancs, erreurs, matières les plus faibles), puis une veille légère.
   Tout se recalcule à chaque visite : le travail fait sort du programme. Les tâches du jour sont fixées le matin et
   se cochent toutes seules quand le travail est fait (ou à la main). */
const PL_MIN={lire:12,etape:10,exo:20,qcm:15,eclair:10,revoir:10,partiel:60,erreurs:15,lexique:20};
const PL_PRIO=[['Exclue',0],['Normale',1],['Prioritaire',1.8]];
const PL_WD=['Dim.','Lun.','Mar.','Mer.','Jeu.','Ven.','Sam.'];
const LP={sel:null};
function plCfg(){const c=glob('_planCfg',{});if(c.cours==null)c.cours=60;if(c.libre==null)c.libre=120;c.repos=c.repos||[];c.off=c.off||[];c.prio=c.prio||{};return c}
const plPrio=(c,id)=>c.prio[id]==null?1:c.prio[id];
const plM=u=>u.t==='cartes'?Math.max(5,Math.round(u.c*.8)):PL_MIN[u.t]||10;
const plKey=u=>u.t+':'+(u.sid||'')+':'+(u.i??u.n??'');
const hm=m=>m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+pad2(m%60):'');
function planExam(){const nx=nextExams(),set=glob('_settings',{});return set.examDate&&set.examDate>=dayKey()?set.examDate:(nx&&nx.start)||null}
/* Les jours de partiels : la session de l'agenda si elle commence à cette date, sinon le seul jour choisi. */
function plExamDays(ex){const nx=nextExams();if(nx&&nx.start===ex){const o=[];for(let k=nx.start;k<=nx.end;k=addDays(k,1))if(AGENDA.some(e=>e.d===k&&e.k==='partiel'))o.push(k);return o}return [ex]}
function plDayInfo(k,c){const evs=AGENDA.filter(e=>e.d===k),wd=new Date(k+'T12:00').getDay(),vac=evs.some(e=>e.k==='vacances'),
  cours=!vac&&evs.some(e=>e.k==='cours'||e.k==='langue'),repos=c.repos.includes(wd)||c.off.includes(k);
  return {k,wd,vac,cours,repos,min:repos?0:(cours?c.cours:c.libre),evs}}
/* Ce qu'il reste dans une matière, dans l'ordre : pour chaque étape, ses sections, son QCM et ses exercices ;
   les cartes nouvelles sont réparties entre les étapes ; un QCM complet tant que le meilleur score est sous 80 %. */
function plUnits(s){const p=sp(s.id),lv=lvState(s),st=stats(s),id=s.id,U=[];
  let cartes=[];for(let r=st.nc-Object.keys(p.srs).length;r>0;r-=12)cartes.push({t:'cartes',sid:id,c:Math.min(12,r)});
  const per=Math.ceil(cartes.length/Math.max(1,lv.lv.length));
  lv.lv.forEach(n=>{const I=lv.info[n];
    I.secs.filter(i=>!p.read.includes(i)).forEach(i=>U.push({t:'lire',sid:id,i,n}));
    if(!I.quizOk&&I.qs)U.push({t:'etape',sid:id,n});
    s.exos.map((_,i)=>i).filter(i=>(s.elv[i]||1)===n&&!p.exos.includes(i)).forEach(i=>U.push({t:'exo',sid:id,i,n}));
    U.push(...cartes.splice(0,per))});
  U.push(...cartes);
  if(st.nq&&st.best<80)U.push({t:'qcm',sid:id});
  return U}
/* Le calcul. fixed : les tâches déjà fixées (aujourd'hui) ; hist : matières des jours passés (pour les révisions éclair). */
function plSchedule(ex,c,o={}){
  const t=dayKey(),days=[];for(let k=t;k<ex;k=addDays(k,1))days.push(plDayInfo(k,c));
  const study=days.filter(d=>!d.repos),veille=study.length&&daysBetween(study[study.length-1].k,ex)===1?study[study.length-1].k:null;
  const travail=study.filter(d=>d.k!==veille),nS=travail.length>=8?Math.min(4,Math.max(2,Math.round(travail.length*.15))):travail.length>=4?1:0;
  const sprint=new Set(nS?travail.slice(-nS).map(d=>d.k):[]);
  const Q={},W=[];SUBJECTS.forEach(s=>{const pr=PL_PRIO[plPrio(c,s.id)][1];if(!pr)return;Q[s.id]=plUnits(s);W.push({id:s.id,pr,cur:0})});
  const left=id=>Q[id].reduce((a,u)=>a+plM(u),0),need=W.reduce((a,x)=>a+left(x.id),0);
  const pick=avoid=>{const cand=W.filter(x=>Q[x.id].length);if(!cand.length)return null;const wt=x=>left(x.id)*x.pr,tot=cand.reduce((a,x)=>a+wt(x),0);
    cand.forEach(x=>x.cur+=wt(x));const pool=cand.filter(x=>!avoid.includes(x.id)),ch=(pool.length?pool:cand).sort((a,b)=>b.cur-a.cur)[0];ch.cur-=tot;return ch.id};
  const hist={...(o.hist||{})},out={};let last=o.last||[],nSp=0,slack=0,rot=0;
  days.forEach(d=>{
    const day={...d,tasks:[],ids:[],kind:d.repos?'repos':d.k===veille?'veille':sprint.has(d.k)?'sprint':'travail'};out[d.k]=day;
    if(d.repos)return;
    let B=d.min;const add=u=>{day.tasks.push(u);B-=plM(u)};
    const fx=o.fixed&&o.fixed[d.k];
    if(fx){fx.tasks.forEach(u=>{day.tasks.push(u);if(u.sid&&Q[u.sid]){const j=Q[u.sid].findIndex(x=>plKey(x)===plKey(u));if(j>=0)Q[u.sid].splice(j,1)}});
      day.ids=fx.ids||[];if(day.kind==='sprint')nSp++}
    else if(day.kind==='veille'){add({t:'lexique'});add({t:'revoir'})}
    else if(day.kind==='sprint'){add({t:'revoir'});if(nSp++%2===0&&B>=PL_MIN.partiel)add({t:'partiel'});add({t:'erreurs'});
      const weak=W.map(x=>({id:x.id,b:stats(subj(x.id)).best})).sort((a,b)=>a.b-b.b||a.id.localeCompare(b.id));
      for(let j=0;j<weak.length&&B>=PL_MIN.qcm&&day.ids.length<2;j++){const id=weak[(rot+j)%weak.length].id;if(!day.ids.includes(id)){add({t:'qcm',sid:id});day.ids.push(id)}}
      rot+=2;
      for(const id of day.ids)while(Q[id].length&&plM(Q[id][0])<=B)add(Q[id].shift())}
    else{add({t:'revoir'});
      [...new Set([...(hist[addDays(d.k,-3)]||[]),...(hist[addDays(d.k,-7)]||[])])].filter(id=>Q[id]).slice(0,d.min>=150?2:1).forEach(id=>{if(B-PL_MIN.eclair>=25)add({t:'eclair',sid:id})});
      const B0=B,nMax=B0>=80?2:1,ids=[];
      for(let j=0;j<nMax;j++){const id=pick([...last,...ids]);if(id&&!ids.includes(id))ids.push(id)}
      ids.forEach((id,j)=>{const share=j<ids.length-1?Math.floor(B0/ids.length):B;let used=0;
        while(Q[id].length){const m=plM(Q[id][0]);if(used?used+m>share:m>B+5)break;add(Q[id].shift());used+=m}});
      for(let g=0;B>=20&&g<3;g++){const id=pick([...last,...ids]);if(!id)break;let used=0;
        while(Q[id].length&&plM(Q[id][0])<=B){const u=Q[id].shift();add(u);used+=plM(u)}if(!used)break;if(!ids.includes(id))ids.push(id)}
      if(!ids.length&&W.length&&B>=PL_MIN.qcm){const id=W[rot++%W.length].id;add({t:'qcm',sid:id});ids.push(id)}
      day.ids=ids;slack+=Math.max(0,B)}
    hist[d.k]=day.ids;last=day.ids});
  const reste=W.reduce((a,x)=>a+left(x.id),0),dispo=study.reduce((a,d)=>a+d.min,0);
  return {days:out,need,reste,dispo,slack,veille,sprint:[...sprint]}}
/* Photo de la progression au moment où la journée est fixée : sert à cocher les tâches. */
function plBase(){const b={runs:{},seen:{},part:glob('_partiels',[]).length,wrong:totalWrong(),due:totalDue(),rev:prog()._cardReviews||0};
  SUBJECTS.forEach(s=>{const p=sp(s.id);b.runs[s.id]=p.quizRuns||0;b.seen[s.id]=Object.keys(p.srs).length});return b}
function planGet(){const ex=planExam(),t=dayKey(),c=plCfg();if(!ex)return null;const p=prog();
  if(!p._plan||p._plan.ex!==ex||!p._plan.from)p._plan={ex,from:t,done:{}};
  const P=p._plan;P.done=P.done||{};P.hist=P.hist||{};delete P.d;
  const sig=JSON.stringify([c.cours,c.libre,c.repos,c.off,c.prio]);
  if(daysBetween(t,ex)>0&&(!P.today||P.today.k!==t||P.today.sig!==sig||!P.today.tasks)){
    const keep=P.today&&P.today.k===t&&P.today.base?P.today:null,d=plSchedule(ex,c,{hist:P.hist}).days[t];
    let tasks=d.tasks;const base=keep?keep.base:plBase();
    if(!base.due)tasks=tasks.filter(u=>u.t!=='revoir');if(!base.wrong)tasks=tasks.filter(u=>u.t!=='erreurs');
    P.today={k:t,sig,tasks,ids:d.ids,kind:d.kind,min:d.min,base,man:{}};
    if(d.ids.length)P.hist[t]=d.ids;Object.keys(P.hist).forEach(k=>{if(daysBetween(k,t)>10)delete P.hist[k]});
    saveSoon()}
  return P}
/* Une tâche : texte, lien ou action, et (aujourd'hui) si elle est faite. */
function plInfo(u){const s=u.sid?subj(u.sid):null,nm=s?s.name:'';
  switch(u.t){
    case 'lire':return {i:'bookOpen',t:'Lire « '+(s.fiche[u.i]||{}).t+' »',s:nm+' · étape '+(LVN[u.n]||''),h:U.sub(u.sid)+'#s'+(u.i+1)};
    case 'etape':return {i:'circleCheck',t:'QCM de l\'étape '+(LVN[u.n]||''),s:nm+' · 60 % pour passer à la suite',act:'etape:'+u.sid+':'+u.n};
    case 'exo':return {i:'pencil',t:'Exercice « '+(s.exos[u.i]||{}).t+' »',s:nm+' · rédige puis compare au corrigé',h:U.sub(u.sid,'exos')};
    case 'cartes':return {i:'layers',t:plural(u.c,'nouvelle carte','nouvelles cartes'),s:nm+' · à apprendre',h:U.sub(u.sid,'cartes')};
    case 'qcm':return {i:'target',t:'QCM de 20 questions',s:nm+' · objectif 80 %',act:'qcm:'+u.sid};
    case 'eclair':return {i:'zap',t:'Révision éclair : 10 questions',s:nm+' · pour ne pas oublier',act:'eclair:'+u.sid};
    case 'revoir':return {i:'rotate',t:'Cartes à revoir',s:'Répétition espacée, toutes matières',act:'cards'};
    case 'partiel':return {i:'grad',t:'Partiel blanc chronométré',s:'Toutes matières, comme le jour J',h:'partiel.html'};
    case 'erreurs':return {i:'alert',t:'Refaire mes erreurs',s:'Une bonne réponse les retire de la liste',act:'wrong'};
    case 'lexique':return {i:'book',t:'Relire le lexique et les notions clés',s:'Pas de nouveau chapitre la veille',h:'lexique.html'};
  }return {i:'check',t:u.t,s:''}}
function plOk(u,b){const s=u.sid&&subj(u.sid),p=u.sid&&sp(u.sid);if(u.sid&&!s)return false;
  switch(u.t){
    case 'lire':return p.read.includes(u.i);
    case 'etape':{const I=lvState(s).info[u.n];return !I||I.quizOk}
    case 'exo':return p.exos.includes(u.i);
    case 'cartes':return Object.keys(p.srs).length-(b.seen[u.sid]||0)>=Math.min(u.c,8)||!newList(u.sid).length;
    case 'qcm':case 'eclair':return (p.quizRuns||0)>(b.runs[u.sid]||0);
    case 'revoir':return totalDue()===0||(prog()._cardReviews||0)-b.rev>=Math.min(b.due,20);
    case 'partiel':return glob('_partiels',[]).length>b.part;
    case 'erreurs':return totalWrong()===0||totalWrong()<=b.wrong-Math.min(b.wrong,5);
  }return false}
function plTaskHtml(u,ok,idx){const x=plInfo(u),inner=`${ic(ok?'circleCheck':x.i,'sm')}<span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span><em class="pl-min">${hm(plM(u))}</em>`,cls=`pl-task${ok?' ok':''}`;
  const main=x.act?`<button type="button" class="${cls}" data-pact="${x.act}">${inner}</button>`:`<a class="${cls}" href="${x.h}">${inner}</a>`;
  return `<li class="pl-li">${main}${idx!=null?`<button type="button" class="pl-tick" data-pman="${idx}" aria-pressed="${ok}" title="${ok?'Fait':'Marquer comme fait'}"><span class="sr">${ok?'Fait':'Marquer comme fait'} : ${esc(x.t)}</span>${ic('check','sm')}</button>`:''}</li>`}
const plDots=ids=>ids.map(id=>{const s=subj(id);return s?`<span class="pl-chip"><span class="dot" style="background:${s.col}"></span>${esc(s.name)}</span>`:''}).join('');
const PL_KIND={travail:['Travail','pencil'],sprint:['Sprint final','zap'],veille:['Veille','moon'],repos:['Repos','moon']};
function plCalendar(R,P,ex,t){
  const exd=plExamDays(ex),end=exd[exd.length-1],months=[];for(let m=t.slice(0,7);m<=end.slice(0,7);){months.push(m);const [y,mm]=m.split('-').map(Number);m=mm===12?(y+1)+'-01':y+'-'+pad2(mm+1)}
  const cell=k=>{const d=R.days[k],isEx=exd.includes(k),past=k<t,inPlan=k>=t&&k<ex,sel=LP.sel===k;
    const cls=['pc-d',past?'past':'',k===t?'today':'',sel?'sel':'',isEx?'exam':'',d&&d.kind!=='travail'?d.kind:'',d&&d.vac?'vac':'',P.done[k]?'done':''].filter(Boolean).join(' ');
    let body='';
    if(isEx)body='<span class="pc-tag">Partiel</span>';
    else if(d&&d.repos)body='<span class="pc-tag">Repos</span>';
    else if(d){const tot=d.tasks.reduce((a,u)=>a+plM(u),0);body=`<span class="pc-bars">${d.ids.slice(0,3).map(id=>{const s=subj(id);return s?`<i style="background:${s.col}"></i>`:''}).join('')}${d.tasks.some(u=>u.t==='partiel')?`<i class="pc-pb" title="Partiel blanc"></i>`:''}</span><span class="pc-min">${d.kind==='veille'?'Veille':hm(tot)}</span>`}
    else if(past&&k>=P.from)body=P.done[k]?`<span class="pc-ok">${ic('check','sm')}</span>`:'';
    const lab=`${fmtDay(k)}${isEx?', partiels':d?(d.repos?', repos':`, ${d.ids.map(id=>(subj(id)||{}).name).join(' et ')||PL_KIND[d.kind][0]}`):''}`;
    return inPlan?`<button type="button" class="${cls}" data-psel="${k}" aria-label="${esc(lab)}" aria-pressed="${sel}"><span class="pc-n">${+k.slice(8)}</span>${body}</button>`:`<div class="${cls}" aria-label="${esc(lab)}"><span class="pc-n">${+k.slice(8)}</span>${body}</div>`};
  return months.map(m=>{const [y,mm]=m.split('-').map(Number),n=new Date(y,mm,0).getDate(),first=(new Date(y,mm-1,1).getDay()+6)%7;
    const title=new Date(y,mm-1,15).toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
    return `<div class="pc-month"><h3>${esc(title)}</h3><div class="pc-grid" role="group" aria-label="${esc(title)}">${['L','M','M','J','V','S','D'].map(w=>`<span class="pc-w" aria-hidden="true">${w}</span>`).join('')}${'<span></span>'.repeat(first)}${[...Array(n)].map((_,i)=>cell(m+'-'+pad2(i+1))).join('')}</div></div>`}).join('')}
function plDayHtml(d,P,ex,t){const k=d.k,isT=k===t,T=isT?P.today:null,tasks=T?T.tasks:d.tasks,ok=T?tasks.map((u,i)=>!!T.man[i]||plOk(u,T.base)):[];
  const tot=tasks.reduce((a,u)=>a+plM(u),0),cours=d.evs.filter(e=>e.k==='cours'||e.k==='langue'),done=!!P.done[k],nOk=ok.filter(Boolean).length;
  const badges=`${isT?'<span class="badge xp">Aujourd\'hui</span>':''}<span class="badge">${ic(PL_KIND[d.kind][1],'sm')}${PL_KIND[d.kind][0]}</span>${d.vac?'<span class="badge">Vacances</span>':''}${d.repos?'':`<span class="badge gold">${ic('clock','sm')}${hm(tot)}</span>`}`;
  const head=`<div class="pl-dh"><h3>${esc(fmtDay(k))}</h3><span class="pl-j">J-${daysBetween(k,ex)}</span></div><div class="row pl-badges">${badges}</div>`;
  if(d.repos)return `${head}<p class="muted">Jour de repos : rien de prévu. Le travail est réparti sur les autres jours.</p><button class="btn sm" data-poff="${k}">${ic('rotate','sm')}Finalement, je révise ce jour-là</button>`;
  return `${head}${d.ids.length?`<p class="pl-subj">${plDots(d.ids)}</p>`:''}
    ${isT?`<p class="eyebrow pl-cnt">${nOk}/${tasks.length} fait${nOk>1?'s':''}</p>`:''}
    <ul class="pl-tasks">${tasks.map((u,i)=>plTaskHtml(u,isT&&ok[i],isT?i:null)).join('')||'<li class="small muted">Rien de prévu.</li>'}</ul>
    ${cours.length?`<p class="small muted pl-ev">${ic('calendar','sm')} En cours ce jour-là : ${cours.map(e=>esc(e.s+' '+e.t)).join(' · ')}</p>`:''}
    <div class="row">${isT?`<button class="btn ${done?'':'primary'} sm" data-pday="${k}" aria-pressed="${done}">${ic(done?'circleCheck':'check','sm')}${done?'Journée faite':'Marquer la journée comme faite'}</button>`:''}
      <button class="btn ghost sm" data-poff="${k}">${ic('moon','sm')}En faire un jour de repos</button></div>`}
/* Export .ics : un événement « journée entière » par jour de révision, avec ses tâches. */
function plIcs(R,P,t){const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Guardia_Rev//Planning de revision//FR','CALSCALE:GREGORIAN','X-WR-CALNAME:Révisions Guardia_Rev'];
  const tx=s=>String(s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n'),dt=k=>k.replace(/-/g,'');
  const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
  Object.values(R.days).forEach(d=>{const tasks=d.k===t?P.today.tasks:d.tasks;if(d.repos||!tasks.length)return;const tot=tasks.reduce((a,u)=>a+plM(u),0);
    const names=d.ids.map(id=>(subj(id)||{}).name).filter(Boolean).join(' + ');
    L.push('BEGIN:VEVENT','UID:gr-plan-'+dt(d.k)+'@guardiarev.space','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+dt(d.k),'DTEND;VALUE=DATE:'+dt(addDays(d.k,1)),
      'SUMMARY:'+tx(`Révisions${names?' · '+names:' · '+PL_KIND[d.kind][0]} (${hm(tot)})`),
      'DESCRIPTION:'+tx(tasks.map(u=>{const x=plInfo(u);return `- ${x.t} (${x.s}${x.s?', ':''}${hm(plM(u))})`}).join('\n')+'\n\nhttps://guardiarev.space/planning.html'),'TRANSP:TRANSPARENT','END:VEVENT')});
  L.push('END:VCALENDAR');
  return L.map(l=>{let o='';for(let s=l;s.length;s=s.slice(60))o+=(o?'\r\n ':'')+s.slice(0,60);return o}).join('\r\n')+'\r\n'}
function pagePlanning(){
  S.title='Planning de révision';
  if(QZ)return crumbs([['Accueil','index.html'],['Planning de révision','planning.html'],[QZ.title,'']])+`<section class="head"><div><h1>${esc(QZ.title)}</h1></div></section>`+quizBody();
  if(FC&&FC.key==='_all'){AFTER.push(bindCards);return crumbs([['Accueil','index.html'],['Planning de révision','planning.html'],['Cartes','']])+`<section class="head"><div><h1>Cartes à revoir</h1></div></section>`+cardsBody('planning.html')}
  const t=dayKey(),ex=planExam(),c=plCfg();
  const head=crumbs([['Accueil','index.html'],['Planning de révision','']])+`<section class="head"><div><p class="eyebrow">Jusqu'aux partiels</p><h1>Planning de révision</h1><p class="lede">Ton emploi du temps jour par jour, calé sur le temps que tu as. Il suit ce que tu fais : le travail terminé sort du programme, et les tâches se cochent toutes seules.</p></div></section>`;
  if(!ex)return head+`<section class="card pad"><p>Aucune session de partiels à venir dans l'agenda. <a href="profil.html#examDate">Indique la date de tes partiels</a> pour obtenir un planning.</p></section>`;
  const left=daysBetween(t,ex);
  if(left<=0)return head+`<section class="spot"><div class="spot-main"><p class="eyebrow">Partiels</p><div class="spot-big">Aujourd'hui</div><p>Relis tes notions clés et fonce. Bon courage !</p><a class="arrowbtn light" href="lexique.html"><span>Ouvrir le lexique</span><i aria-hidden="true">${ic('arrow')}</i></a></div></section>`;
  const P=planGet(),R=plSchedule(ex,c,{fixed:{[t]:P.today},hist:P.hist});
  if(!LP.sel||LP.sel<t||LP.sel>=ex)LP.sel=t;
  const T=P.today,okT=T.tasks.map((u,i)=>!!T.man[i]||plOk(u,T.base));
  if(T.tasks.length&&okT.every(Boolean)&&!P.done[t]){P.done[t]=1;bump();saveSoon();AFTER.push(()=>toast('Journée terminée, bravo !','xp'))}
  const total=Object.values(R.days).filter(d=>!d.repos).length+Object.keys(P.done).filter(k=>k>=P.from&&k<t).length;
  const past=[...Array(Math.max(0,daysBetween(P.from,t)))].map((_,i)=>addDays(P.from,i)),done=Object.keys(P.done).filter(k=>k>=P.from&&k<ex).length;
  const late=past.filter(k=>!P.done[k]&&!plDayInfo(k,c).repos).length,pct=total?Math.round(100*done/total):0;
  const verdict=R.reste>0?['bad','alert',`Il manque environ ${hm(R.reste)} pour tout voir. Ajoute du temps par jour, enlève un jour de repos ou passe une matière en « Exclue ».`]
    :R.slack<R.need*.1?['gold','clock','Ça passe, mais sans marge : essaie de ne sauter aucun jour.']
    :['ok','circleCheck',`Ça passe, avec environ ${hm(R.slack)} de marge pour les imprévus.`];
  const ks=Object.keys(R.days).sort(),range=kind=>{const l=ks.filter(k=>R.days[k].kind===kind);return l.length?(l.length===1?fmtShort(l[0]):fmtShort(l[0])+' → '+fmtShort(l[l.length-1])):''};
  const phases=[['travail','pencil','Apprendre et s\'entraîner','Le cours étape par étape, les QCM, les exercices et les cartes, avec des révisions éclair à J+3 et J+7.'],
    ['sprint','zap','Sprint final','Partiels blancs chronométrés, erreurs à refaire et QCM des matières les plus faibles.'],
    ['veille','moon','Veille','Lexique et cartes seulement. Puis dormir : ça compte aussi.']].filter(([k])=>range(k));
  const nRepos=ks.filter(k=>R.days[k].repos).length,sel=R.days[LP.sel];
  const parMat=SUBJECTS.map(s=>{const u=plUnits(s),m=u.reduce((a,x)=>a+plM(x),0),seances=ks.filter(k=>R.days[k].ids.includes(s.id)).length;return {s,m,seances,pr:plPrio(c,s.id)}}).sort((a,b)=>b.pr-a.pr||b.m-a.m);
  const opt=(v,l)=>l.map(m=>`<option value="${m}" ${m===v?'selected':''}>${hm(m)}</option>`).join('');
  AFTER.push(()=>{
    const re=()=>{const y=scrollY;render();scrollTo(0,y)};
    $$('[data-pday]').forEach(b=>b.onclick=()=>{const k=b.dataset.pday;if(P.done[k])delete P.done[k];else{P.done[k]=1;bump();toast('Journée validée, bravo !','xp')}saveSoon();re()});
    $$('[data-pman]').forEach(b=>b.onclick=()=>{const i=+b.dataset.pman;if(T.man[i])delete T.man[i];else T.man[i]=1;saveSoon();re()});
    $$('[data-psel]').forEach(b=>b.onclick=()=>{LP.sel=b.dataset.psel;re();const el=$('#plSel');if(el&&innerWidth<860)el.scrollIntoView({block:'start',behavior:'smooth'})});
    $$('[data-poff]').forEach(b=>b.onclick=()=>{const k=b.dataset.poff,wd=new Date(k+'T12:00').getDay();
      if(c.off.includes(k))c.off=c.off.filter(x=>x!==k);else if(c.repos.includes(wd)){c.repos=c.repos.filter(x=>x!==wd);toast(`Les ${PL_WD[wd].toLowerCase().replace('.','')}s ne sont plus des jours de repos.`)}else c.off=[...c.off,k].sort();
      c.off=c.off.filter(x=>x>=t);saveSoon();re()});
    $$('[data-pwd]').forEach(b=>b.onclick=()=>{const wd=+b.dataset.pwd;c.repos=c.repos.includes(wd)?c.repos.filter(x=>x!==wd):[...c.repos,wd].sort();saveSoon();re()});
    const sc=$('#plCours'),sl=$('#plLibre');if(sc)sc.onchange=()=>{c.cours=+sc.value;saveSoon();re()};if(sl)sl.onchange=()=>{c.libre=+sl.value;saveSoon();re()};
    $$('[data-pprio]').forEach(s=>s.onchange=()=>{c.prio[s.dataset.pprio]=+s.value;saveSoon();re()});
    const ics=$('#plIcs');if(ics)ics.onclick=()=>{download('planning-revisions.ics','text/calendar;charset=utf-8',plIcs(R,P,t));toast('Fichier .ics téléchargé : ouvre-le pour l\'ajouter à ton agenda.')};
    $$('[data-pact]').forEach(b=>b.onclick=()=>{const [a,sid,n]=b.dataset.pact.split(':'),s=sid&&subj(sid);
      if(a==='cards'){const ids=SUBJECTS.map(x=>x.id);FC={key:'_all',multi:true,sids:ids,items:buildDeck(ids,false),i:0,flip:false,done:0,again:0}}
      else if(a==='wrong'){const l=shuffle(SUBJECTS.flatMap(x=>sp(x.id).wrong.map(id=>QINDEX.get(id)).filter(Boolean))).slice(0,30);if(!l.length){toast('Aucune erreur à refaire.');return}startQuiz(l,{ctx:'errors',title:'Mes erreurs · '+plural(l.length,'question'),retry:true})}
      else if(a==='etape'){const pool=s.quiz.filter(q=>q.lvl===+n);if(!pool.length){location.href=U.sub(sid,'qcm');return}startQuiz(shuffle(pool).slice(0,20),{ctx:'subject:'+sid,lv:+n,title:'QCM '+LVN[+n]+' · '+s.name})}
      else{const ls=lvState(s),pool=s.quiz.filter(q=>ls.open(q.lvl||1)),k=a==='eclair'?10:20;if(pool.length<5){location.href=U.sub(sid,'qcm');return}startQuiz(shuffle(pool).slice(0,k),{ctx:'subject:'+sid,title:(a==='eclair'?'Révision éclair · ':'QCM · ')+s.name})}
      render();scrollTo(0,0)})});
  return head+`<section class="spot">
    <div class="spot-main"><p class="eyebrow">Partiels le ${esc(fmtDay(ex))}</p><div class="spot-big">${left}<small>${left>1?'jours':'jour'}</small></div>
      <p>${hm(R.need)} de travail restant · ${hm(R.dispo)} de révision prévues d'ici là${nRepos?` · ${plural(nRepos,'jour')} de repos`:''}.</p>
      <p class="pl-verdict ${verdict[0]}">${ic(verdict[1],'sm')}<span>${verdict[2]}</span></p>
      <div class="xpbar pl-bar" role="progressbar" aria-label="Journées de révision faites" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
      <p class="small">${plural(done,'journée faite','journées faites')} sur ${total}${late?` · ${plural(late,'journée passée','journées passées')} non cochée${late>1?'s':''}`:''}</p></div>
    <div class="spot-side glass"><p class="eyebrow">Le programme</p><ul class="pl-phases">${phases.map(([k,i,n,d])=>`<li>${ic(i,'sm')}<span><b>${n}</b><small class="pl-range">${range(k)}</small><small>${d}</small></span></li>`).join('')}</ul></div>
  </section>
  <section class="pl-main">
    <div class="card pad pl-cal"><div class="row spread"><h2>Calendrier</h2><button class="btn ghost sm" id="plIcs">${ic('calendar','sm')}Ajouter à mon agenda (.ics)</button></div>
      <p class="small muted" style="margin:6px 0 12px">Clique sur un jour pour voir son programme ou en faire un jour de repos.</p>
      ${plCalendar(R,P,ex,t)}
      <p class="pc-leg small muted"><span><i class="pc-k today"></i>Aujourd'hui</span><span><i class="pc-k sprint"></i>Sprint final</span><span><i class="pc-k repos"></i>Repos</span><span><i class="pc-k exam"></i>Partiels</span><span><i class="pc-k pb"></i>Partiel blanc</span></p></div>
    <div class="card pad pl-sel${LP.sel===t?' pl-now':''}" id="plSel">${sel?plDayHtml(sel,P,ex,t):''}</div>
  </section>
  <section class="grid g2 pl-bottom">
    <div class="card pad"><h2>Mon temps de révision</h2>
      <div class="pl-cfg"><label for="plCours">Les jours de cours</label><select class="input sm" id="plCours">${opt(c.cours,[30,45,60,90,120,150])}</select>
        <label for="plLibre">Les jours sans cours<small>week-ends et vacances</small></label><select class="input sm" id="plLibre">${opt(c.libre,[60,90,120,150,180,240,300])}</select></div>
      <p class="small" style="margin:14px 0 8px"><b>Jours de repos chaque semaine</b></p>
      <div class="row pl-wd">${[1,2,3,4,5,6,0].map(w=>`<button type="button" class="btn sm ${c.repos.includes(w)?'primary':''}" data-pwd="${w}" aria-pressed="${c.repos.includes(w)}">${PL_WD[w]}</button>`).join('')}</div>
      ${c.off.length?`<p class="small muted" style="margin-top:10px">Jours de repos ajoutés : ${c.off.map(k=>`<button class="linkbtn" data-poff="${k}" title="Annuler ce repos">${esc(fmtShort(k))} ✕</button>`).join(', ')}</p>`:''}
      <p class="small muted" style="margin-top:12px">Durées estimées : section ${PL_MIN.lire} min, QCM d'étape ${PL_MIN.etape} min, exercice ${PL_MIN.exo} min, 12 cartes 10 min, QCM ${PL_MIN.qcm} min, partiel blanc ${hm(PL_MIN.partiel)}. La date des partiels se change dans <a href="profil.html#examDate">ton profil</a>.</p></div>
    <div class="card pad"><h2>Par matière</h2>
      <div class="tbl" style="margin-top:12px"><table><tr><th>Matière</th><th>Reste</th><th>Séances</th><th>Priorité</th></tr>${parMat.map(({s,m,seances,pr})=>`<tr${pr===0?' class="pl-off"':''}><td><a href="${U.sub(s.id)}"><span class="dot" style="background:${s.col}"></span> ${esc(s.name)}</a></td><td>${m?hm(m):'<span class="badge ok">Terminé</span>'}</td><td>${pr===0?'—':seances}</td>
        <td><label class="sr" for="pp-${s.id}">Priorité de ${esc(s.name)}</label><select class="input sm" id="pp-${s.id}" data-pprio="${s.id}">${PL_PRIO.map(([l],k)=>`<option value="${k}" ${k===pr?'selected':''}>${l}</option>`).join('')}</select></td></tr>`).join('')}</table></div>
      <p class="small muted" style="margin-top:10px">« Prioritaire » donne presque deux fois plus de temps à la matière ; « Exclue » la retire du planning (par exemple si elle n'est pas aux partiels).</p></div>
  </section>
  <section class="card pad"><h2>Où en sont tes cartes</h2>${boxesHtml(SUBJECTS.map(s=>s.id))}</section>`;
}
/* ================= Labo DevSecOps (fusion de DEVLAB) =================
   Les outils de DEVLAB, le laboratoire conçu par Raphaël, réécrits pour fonctionner directement dans Guardia_Rev :
   SQL dans le navigateur, schémas pas à pas, client d'API, explorateur JSON, monitoring et journal de l'IA.
   Tout tourne dans le navigateur : sql.js pour SQLite, fetch vers une liste fermée d'API publiques. */
const LABO_AUTEUR={nom:'Raphaël',mail:'rbaude@guardiaschool.fr'};
const LABO_ONGLETS=[['exos','pencil','Exercices'],['sql','server','SQL'],['schemas','layers','Schémas SQL'],['api','send','Client d\'API'],['json','code','JSON'],['monitoring','activity','Monitoring'],['ia','pencil','Journal de l\'IA']];
const API_HOTES=['pokeapi.co','catfact.ninja','jsonplaceholder.typicode.com'];
const API_MODELES=[
 ['PokéAPI · un Pokémon','GET','https://pokeapi.co/api/v2/pokemon/pikachu',''],
 ['CatFacts · un fait','GET','https://catfact.ninja/fact',''],
 ['JSONPlaceholder · lister','GET','https://jsonplaceholder.typicode.com/posts?userId=1',''],
 ['JSONPlaceholder · créer (POST)','POST','https://jsonplaceholder.typicode.com/posts','{\n  "title": "Mon premier post",\n  "body": "Créé depuis Guardia_Rev",\n  "userId": 1\n}'],
 ['JSONPlaceholder · modifier (PATCH)','PATCH','https://jsonplaceholder.typicode.com/posts/1','{\n  "title": "Titre modifié"\n}'],
 ['JSONPlaceholder · supprimer (DELETE)','DELETE','https://jsonplaceholder.typicode.com/posts/1','']];
const MONITOR=[['PokéAPI','https://pokeapi.co/api/v2/pokemon/1'],['CatFacts','https://catfact.ninja/fact'],['JSONPlaceholder','https://jsonplaceholder.typicode.com/posts/1'],['Guardia_Rev','robots.txt']];
const IA_CHAMPS=[['outil','IA utilisée',1,0,'ChatGPT, Claude, Copilot…'],['exercice','Exercice ou tâche',0,0,'Route PATCH, README, exercice SQL…'],['demande','Demande faite à l\'IA',1,1,'Le prompt exact, si possible.'],['proposition','Ce que l\'IA a proposé',0,1,'Résumé de sa réponse.'],['fichier','Code ou document concerné',0,0,'app.py, validation.py…'],['modifs','Ce que j\'ai modifié, et pourquoi',0,1,'Failles corrigées, simplifications…'],['verifs','Vérifications réalisées',0,1,'Relecture ligne à ligne, documentation officielle…'],['tests','Tests effectués',0,1,'Commandes lancées, résultats observés.'],['compris','Ce que j\'ai compris',0,1,'Avec mes mots, comme devant le jury.'],['limites','Limites et erreurs de l\'IA',0,1,'Ce qui était faux ou risqué.']];
const LB={tab:null,sql:{base:'gameshelf',code:'SELECT * FROM jeux;',out:'',db:null},sch:{cols:['titre','annee','note'],wc:'annee',wo:'>',wv:'2015',oc:'note',od:'DESC',lim:'3',join:'JOIN'},
  api:{method:'GET',url:'https://pokeapi.co/api/v2/pokemon/pikachu',params:[],headers:[],body:'',bearer:'',res:null,gen:'curl'},json:{txt:'',path:'',sel:''},mon:[],ia:{edit:null}};
const labStore=k=>'gr-labo-'+k+'-'+(S.user?S.user.id:'');
const JEUX_COLS=['id','titre','annee','genre','plateforme','note','statut','utilisateur_id'];
const download=(nom,type,contenu)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([contenu],{type}));a.download=nom;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
function laboTab(){if(LB.ex==null){const e=+qp('ex');LB.ex=e>=1&&e<=LABS.length?e-1:0}if(!LB.tab){const t=qp('outil');LB.tab=LABO_ONGLETS.some(o=>o[0]===t)?t:'exos'}return LB.tab}
function pageLabo(){
  S.title='Labo DevSecOps';const tab=laboTab();
  AFTER.push(()=>{bindLabo(tab);$$('[data-labo-tab]').forEach(b=>b.onclick=()=>{LB.tab=b.dataset.laboTab;history.replaceState(null,'','labo.html?outil='+LB.tab);const y=scrollY;render();scrollTo(0,b.closest('.labo-tabs')?y:0)})});
  const corps={exos:laboExos,sql:laboSql,schemas:laboSchemas,api:laboApi,json:laboJson,monitoring:laboMonitoring,ia:laboIa}[tab]();
  return crumbs([['Accueil','index.html'],['Labo DevSecOps','']])+`<section class="head"><div><p class="eyebrow">Pratiquer · fusion avec DEVLAB</p><h1>Labo DevSecOps</h1><p class="lede">Un espace à part pour pratiquer sans rien installer : des exercices corrigés automatiquement, SQL dans le navigateur, requêtes vers de vraies API, lecture de JSON, monitoring et journal de l'IA pour le projet.</p></div></section>
  <nav class="tabs labo-tabs" aria-label="Outils du labo">${LABO_ONGLETS.map(([k,i,l])=>`<button type="button" data-labo-tab="${k}" ${tab===k?'aria-current="page"':''}>${ic(i,'sm')}${l}</button>`).join('')}</nav>
  ${corps}
  <p class="small muted labo-credit">Labo réalisé en collaboration avec <b>${esc(LABO_AUTEUR.nom)}</b> (${esc(LABO_AUTEUR.mail)}), collaborateur de Guardia_Rev : ses outils viennent de DEVLAB, le laboratoire qu'il a conçu. SQLite tourne dans votre navigateur grâce à sql.js (licence MIT).</p>`}
/* ---- Exercices : une liste, et l'exercice choisi en dessous ---- */
function laboExos(){const done=glob('_labs',{}),k=Math.min(Math.max(0,LB.ex||0),LABS.length-1),lab=LABS[k];if(!lab)return '<p class="muted">Aucun exercice.</p>';
  const nT=LABS.reduce((a,l)=>a+labTasks(l).length,0),nOk=LABS.reduce((a,l)=>a+labTasks(l).filter(t=>done[t.id]).length,0);
  const carte=(l,j)=>{const ts=labTasks(l),n=ts.filter(t=>done[t.id]).length,fini=n===ts.length;
    return `<button type="button" class="lx-card${j===k?' cur':''}${fini?' fini':''}" data-lab-ex="${j}" aria-pressed="${j===k}"><span class="lx-n">${pad2(j+1)}</span><span class="lx-t"><b>${esc(l.t)}</b><small>${fini?ic('check','sm')+'Terminé':`${n}/${ts.length} tâche${ts.length>1?'s':''}`}</small></span></button>`};
  const groupe=(th,titre)=>{const l=LABS.map((x,j)=>[x,j]).filter(([x])=>x.theme===th);return l.length?`<div class="lx-g"><p class="eyebrow">${titre}</p><div class="lx-list">${l.map(([x,j])=>carte(x,j)).join('')}</div></div>`:''};
  return `<section class="lx"><div class="card pad lx-side"><div class="row spread"><h2>Exercices</h2><span class="badge ${nOk===nT?'ok':'gold'}">${nOk}/${nT} tâches</span></div>
      <p class="small muted" style="margin:6px 0 12px">Corrigés automatiquement, sans rien installer. Votre code reste dans ce navigateur.</p>
      ${groupe('sql','Bases de données (SQL)')}${groupe('api','API et HTTP')}</div>
    <div class="card pad lx-main"><p class="eyebrow">Exercice ${k+1} sur ${LABS.length}</p><h2>${esc(lab.t)}</h2><p class="lx-q">${lab.q||''}</p>${labHtml(k,lab)}
      <div class="row spread lx-nav">${k>0?`<button class="btn ghost sm" data-lab-ex="${k-1}">${ic('chevron','sm')}Précédent</button>`:'<span></span>'}${k<LABS.length-1?`<button class="btn sm" data-lab-ex="${k+1}">Suivant ${ic('arrow','sm')}</button>`:''}</div></div></section>`}
/* ---- SQL : une session qui garde ses modifications jusqu'à la réinitialisation ---- */
async function laboDb(){if(!LB.sql.db)LB.sql.db=await labDb(LB.sql.base);return LB.sql.db}
function structureHtml(db){const t=lastRes(db.exec("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name"));if(!t)return '<p class="small muted">Aucune table pour l\'instant.</p>';
  return t.values.map(([n])=>{const info=lastRes(db.exec(`PRAGMA table_info("${String(n).replace(/"/g,'""')}")`)),nb=lastRes(db.exec(`SELECT COUNT(*) FROM "${String(n).replace(/"/g,'""')}"`)).values[0][0],fk=lastRes(db.exec(`PRAGMA foreign_key_list("${String(n).replace(/"/g,'""')}")`));
    return `<div class="sch-table"><b>${esc(n)}</b> <span class="small muted">${plural(nb,'ligne')}</span><ul>${info.values.map(v=>{const f=fk&&fk.values.find(x=>x[3]===v[1]);return `<li>${v[5]?'<span class="badge gold">PK</span>':''}${f?`<span class="badge">FK → ${esc(f[2])}</span>`:''}<code>${esc(v[1])}</code> <span class="muted">${esc(v[2]||'')}</span></li>`}).join('')}</ul></div>`}).join('')}
const SQL_EX=[['Tout lire','SELECT * FROM jeux;'],['Filtrer et trier',"SELECT titre, note FROM jeux\nWHERE genre = 'RPG'\nORDER BY note DESC;"],['Relier (JOIN)','SELECT jeux.titre, utilisateurs.pseudo\nFROM jeux\nJOIN utilisateurs ON jeux.utilisateur_id = utilisateurs.id;'],['Ajouter',"INSERT INTO jeux (titre, annee, genre, plateforme, note, statut, utilisateur_id)\nVALUES ('Celeste 2', 2026, 'Plateforme', 'PC', 90, 'À faire', 1);\nSELECT * FROM jeux;"],['Compter par genre','SELECT genre, COUNT(*) AS nombre\nFROM jeux\nGROUP BY genre\nORDER BY nombre DESC;']];
function laboSql(){const ex=SQL_EX;
  return `<section class="grid labo-sql"><div class="card pad"><div class="row spread"><h2>Éditeur SQL</h2><span class="row"><label class="sr" for="lbBase">Base</label><select class="input sm" id="lbBase"><option value="gameshelf" ${LB.sql.base==='gameshelf'?'selected':''}>Base GameShelf d'exemple</option><option value="" ${LB.sql.base===''?'selected':''}>Base vide</option></select></span></div>
    <p class="small muted" style="margin:6px 0 10px">Les modifications sont gardées tant que vous ne réinitialisez pas. <kbd>Ctrl</kbd> + <kbd>Entrée</kbd> pour exécuter.</p>
    <div class="row labo-ex">${ex.map(([l,c],k)=>`<button class="btn ghost sm" data-sql-ex="${k}">${esc(l)}</button>`).join('')}</div>
    <label class="sr" for="lbSql">Requêtes SQL</label><textarea class="lab-ed lab-ed-lg" id="lbSql" spellcheck="false">${esc(LB.sql.code)}</textarea>
    <div class="row"><button class="btn primary" id="lbRun">${ic('zap','sm')}Exécuter</button><button class="btn" id="lbReset">${ic('rotate','sm')}Réinitialiser la base</button><button class="btn ghost" id="lbExport">${ic('download','sm')}Exporter .sqlite</button></div>
    <div id="lbOut" class="lab-out">${LB.sql.out}</div></div>
    <div class="card pad"><h2>Structure</h2><div id="lbStruct" class="sch-list"><p class="small muted">Chargement…</p></div></div></section>`}
/* ---- Schémas : une requête exécutée étape par étape, et une jointure ---- */
function laboSchemas(){const c=LB.sch,opt=(v,a)=>a.map(x=>`<option ${x===v?'selected':''}>${x}</option>`).join('');
  return `<section class="card pad"><h2>Voir une requête s'exécuter</h2><p class="muted" style="margin-top:6px">SQLite ne lit pas la requête dans l'ordre où on l'écrit : il part de la table (FROM), filtre (WHERE), trie (ORDER BY), coupe (LIMIT), et ne choisit les colonnes (SELECT) qu'à la fin.</p>
    <div class="sch-form"><fieldset><legend>SELECT</legend><div class="sch-cols">${JEUX_COLS.map(x=>`<label><input type="checkbox" data-sch-col="${x}" ${c.cols.includes(x)?'checked':''}> ${x}</label>`).join('')}</div></fieldset>
    <fieldset><legend>WHERE</legend><div class="row"><select class="input sm" data-sch="wc"><option value="">(aucun filtre)</option>${opt(c.wc,JEUX_COLS)}</select><select class="input sm" data-sch="wo">${opt(c.wo,['=','!=','>','>=','<','<=','LIKE'])}</select><input class="input sm" data-sch="wv" value="${esc(c.wv)}" aria-label="Valeur"></div></fieldset>
    <fieldset><legend>ORDER BY</legend><div class="row"><select class="input sm" data-sch="oc"><option value="">(aucun tri)</option>${opt(c.oc,JEUX_COLS)}</select><select class="input sm" data-sch="od">${opt(c.od,['ASC','DESC'])}</select></div></fieldset>
    <fieldset><legend>LIMIT</legend><input class="input sm" type="number" min="1" max="10" data-sch="lim" value="${esc(c.lim)}" aria-label="Nombre de lignes" placeholder="aucune"></fieldset></div>
    <div id="schSteps" class="sch-steps"><p class="small muted">Chargement…</p></div></section>
  <section class="card pad"><h2>Voir une jointure</h2><p class="muted" style="margin-top:6px"><code>jeux.utilisateur_id</code> pointe vers <code>utilisateurs.id</code>. Tetris n'a pas de propriétaire (<code>NULL</code>) : regardez ce que fait chaque jointure.</p>
    <div class="row" role="radiogroup" aria-label="Type de jointure" style="margin:10px 0">${['JOIN','LEFT JOIN'].map(j=>`<button class="btn sm ${c.join===j?'primary':''}" data-sch-join="${j}" aria-pressed="${c.join===j}">${j}</button>`).join('')}</div>
    <div id="schJoin"><p class="small muted">Chargement…</p></div></section>
  <section class="card pad"><h2>Concaténer ou paramétrer</h2><p class="muted" style="margin-top:6px">La même saisie, dans une requête collée à la main puis dans une requête paramétrée. Essayez <code>' OR '1'='1</code>.</p>
    <div class="row lab-inline" style="margin-top:10px"><label class="sr" for="schInj">Titre recherché</label><input class="input" id="schInj" value="${esc(LB.sch.inj||'')}" placeholder="Celeste" autocomplete="off" spellcheck="false"><button class="btn sm" id="schInjGo">${ic('zap','sm')}Rechercher</button></div>
    <div id="schInjOut" class="lab-out">${LB.sch.injOut||''}</div></section>`}
async function schRender(){const c=LB.sch,st=$('#schSteps'),jo=$('#schJoin');if(!st)return;
  if(!JEUX_COLS.includes(c.wc))c.wc='';if(!JEUX_COLS.includes(c.oc))c.oc='';if(!['=','!=','>','>=','<','<=','LIKE'].includes(c.wo))c.wo='=';if(!['ASC','DESC'].includes(c.od))c.od='ASC';if(!['JOIN','LEFT JOIN'].includes(c.join))c.join='JOIN';c.cols=c.cols.filter(x=>JEUX_COLS.includes(x));
  try{const db=await labDb('gameshelf');const all=lastRes(db.exec('SELECT * FROM jeux ORDER BY id'));
    const where=c.wc&&c.wv!==''?` WHERE ${c.wc} ${c.wo} ?`:'',val=c.wo==='LIKE'?c.wv:(isNaN(+c.wv)||c.wv===''?c.wv:+c.wv),par=where?[val]:[];
    const kept=lastRes(db.exec(`SELECT id FROM jeux${where}`,par)),ids=new Set(kept?kept.values.map(v=>v[0]):[]);
    const order=c.oc?` ORDER BY ${c.oc} ${c.od}`:'',lim=+c.lim>0?` LIMIT ${Math.min(10,Math.floor(+c.lim))}`:'';
    const tri=lastRes(db.exec(`SELECT * FROM jeux${where}${order}`,par)),cut=lastRes(db.exec(`SELECT * FROM jeux${where}${order}${lim}`,par));
    const cols=c.cols.length?c.cols:['*'],fin=lastRes(db.exec(`SELECT ${cols.join(', ')} FROM jeux${where}${order}${lim}`,par));
    const mini=(r,cls=()=>'')=>r?`<div class="tbl lab-tbl"><table><tr>${r.columns.map(x=>`<th>${esc(x)}</th>`).join('')}</tr>${r.values.map(v=>`<tr class="${cls(v)}">${v.map(x=>`<td>${x===null?'<i class="muted">NULL</i>':esc(String(x))}</td>`).join('')}</tr>`).join('')}</table></div>`:'<p class="small muted">Aucune ligne.</p>';
    const sql=`SELECT ${cols.join(', ')}\nFROM jeux${where?`\nWHERE ${c.wc} ${c.wo} ${typeof val==='number'?val:`'${String(val).replace(/'/g,"''")}'`}`:''}${order?`\nORDER BY ${c.oc} ${c.od}`:''}${lim?`\n${lim.trim()}`:''};`;
    const n=r=>r?r.values.length:0;
    st.innerHTML=`<pre class="sch-sql"><code>${esc(sql)}</code></pre><ol class="sch-step-list">
      <li><b>1. FROM jeux</b><span class="small muted">on part des ${n(all)} lignes de la table</span>${mini(all)}</li>
      <li><b>2. WHERE</b><span class="small muted">${where?`${ids.size} ligne${ids.size>1?'s':''} gardée${ids.size>1?'s':''}, ${n(all)-ids.size} écartée${n(all)-ids.size>1?'s':''} (barrées)`:'pas de filtre : tout est gardé'}</span>${mini(all,v=>where&&!ids.has(v[0])?'sch-out':'')}</li>
      <li><b>3. ORDER BY</b><span class="small muted">${order?`tri par ${c.oc} ${c.od==='DESC'?'décroissant':'croissant'}`:'pas de tri : ordre non garanti'}</span>${mini(tri)}</li>
      <li><b>4. LIMIT</b><span class="small muted">${lim?`on garde les ${Math.min(10,Math.floor(+c.lim))} premières`:'pas de limite'}</span>${mini(cut)}</li>
      <li><b>5. SELECT</b><span class="small muted">enfin, les colonnes demandées</span>${mini(fin)}</li></ol>`;
    const users=lastRes(db.exec('SELECT * FROM utilisateurs')),jeux=lastRes(db.exec('SELECT id, titre, utilisateur_id FROM jeux ORDER BY id'));
    const res=lastRes(db.exec(`SELECT jeux.titre, utilisateurs.pseudo FROM jeux ${c.join} utilisateurs ON jeux.utilisateur_id = utilisateurs.id ORDER BY jeux.id`));
    jo.innerHTML=`<div class="grid sch-join"><div><p class="small"><b>jeux</b></p>${mini(jeux,v=>v[2]===null?'sch-null':'')}</div><div><p class="small"><b>utilisateurs</b></p>${mini(users)}</div><div><p class="small"><b>Résultat du ${c.join}</b> · ${plural(n(res),'ligne')}</p>${mini(res,v=>v[1]===null?'sch-null':'')}</div></div>
      <p class="lab-msg">${c.join==='JOIN'?'<b>JOIN</b> ne garde que les jeux qui ont un propriétaire : Tetris disparaît.':'<b>LEFT JOIN</b> garde tous les jeux de la table de gauche : Tetris reste, avec un pseudo <code>NULL</code>.'}</p>`}
  catch(e){st.innerHTML=`<p class="lab-msg ko">${sqlErr(e)}</p>`}}
/* ---- Client d'API (inspiré de l'API Playground de DEVLAB) ---- */
const kvActifs=l=>l.filter(x=>x.k.trim());
function apiFullUrl(a){const p=kvActifs(a.params);if(!p.length)return a.url;return a.url+(a.url.includes('?')?'&':'?')+p.map(x=>encodeURIComponent(x.k)+'='+encodeURIComponent(x.v)).join('&')}
const shq=v=>`'${String(v).replace(/'/g,`'\\''`)}'`;
function apiCode(a,kind){const url=apiFullUrl(a),h=kvActifs(a.headers),corps=a.method!=='GET'&&a.body.trim();
  if(kind==='curl'){const l=[`curl -X ${a.method} ${shq(url)}`];h.forEach(x=>l.push(`  -H ${shq(x.k+': '+x.v)}`));if(a.bearer)l.push(`  -H ${shq('Authorization: Bearer <VOTRE_TOKEN>')}`);
    if(corps){if(!h.some(x=>x.k.toLowerCase()==='content-type'))l.push("  -H 'Content-Type: application/json'");l.push(`  -d ${shq(a.body)}`)}return l.join(' \\\n')}
  if(kind==='python'){const o=['import requests',''];if(a.bearer)o.splice(1,0,'import os');o.push(`url = ${JSON.stringify(a.url)}`);
    const p=kvActifs(a.params);if(p.length){o.push('params = {');p.forEach(x=>o.push(`    ${JSON.stringify(x.k)}: ${JSON.stringify(x.v)},`));o.push('}')}
    if(h.length||a.bearer){o.push('headers = {');h.forEach(x=>o.push(`    ${JSON.stringify(x.k)}: ${JSON.stringify(x.v)},`));if(a.bearer)o.push('    "Authorization": f"Bearer {os.environ[\'API_TOKEN\']}",');o.push('}')}
    let data='';if(corps){try{data=JSON.stringify(JSON.parse(a.body),null,4).replace(/\btrue\b/g,'True').replace(/\bfalse\b/g,'False').replace(/\bnull\b/g,'None');o.push(`data = ${data}`)}catch(e){o.push(`data = ${JSON.stringify(a.body)}`)}}
    const args=['url'];if(p.length)args.push('params=params');if(h.length||a.bearer)args.push('headers=headers');if(corps)args.push(data?'json=data':'data=data');args.push('timeout=10');
    o.push('',`reponse = requests.${a.method.toLowerCase()}(${args.join(', ')})`,'print(reponse.status_code)','if reponse.content:','    print(reponse.json())');return o.join('\n')}
  const opts=[`method: "${a.method}"`],hh=h.map(x=>`    ${JSON.stringify(x.k)}: ${JSON.stringify(x.v)}`);if(corps&&!h.some(x=>x.k.toLowerCase()==='content-type'))hh.push('    "Content-Type": "application/json"');if(a.bearer)hh.push('    "Authorization": `Bearer ${token}`');
  if(hh.length)opts.push(`headers: {\n${hh.join(',\n')}\n  }`);if(corps)opts.push(`body: JSON.stringify(${a.body.trim()})`);
  return `const reponse = await fetch(${JSON.stringify(url)}, {\n  ${opts.join(',\n  ')}\n});\nif (!reponse.ok) throw new Error("Erreur " + reponse.status);\nconst data = await reponse.json();\nconsole.log(data);`}
function kvHtml(nom,liste){return `<div class="kv" data-kv="${nom}">${liste.map((x,k)=>`<div class="kv-row"><input class="input sm mono" data-kv-k="${nom}:${k}" value="${esc(x.k)}" placeholder="clé" aria-label="Clé"><input class="input sm mono" data-kv-v="${nom}:${k}" value="${esc(x.v)}" placeholder="valeur" aria-label="Valeur"><button class="btn ghost icon sm" data-kv-del="${nom}:${k}" aria-label="Supprimer">${ic('x','sm')}</button></div>`).join('')}<button class="btn ghost sm" data-kv-add="${nom}">+ Ajouter</button></div>`}
function laboApi(){const a=LB.api,hist=store.get(labStore('api'),[]);
  return `<section class="grid labo-api"><div class="card pad"><h2>Requête</h2><p class="small muted" style="margin:6px 0 10px">Envoyée depuis votre navigateur vers : ${API_HOTES.join(', ')}. JSONPlaceholder simule les écritures (POST, PUT, PATCH, DELETE) sans rien enregistrer.</p>
    <div class="row labo-ex">${API_MODELES.map((m,k)=>`<button class="btn ghost sm" data-api-modele="${k}">${esc(m[0])}</button>`).join('')}</div>
    <div class="lab-bar"><label class="sr" for="apM">Méthode</label><select class="input sm" id="apM">${['GET','POST','PUT','PATCH','DELETE'].map(m=>`<option ${a.method===m?'selected':''}>${m}</option>`).join('')}</select><label class="sr" for="apU">Adresse</label><input class="input mono" id="apU" value="${esc(a.url)}" spellcheck="false" autocomplete="off"><button class="btn primary sm" id="apGo">${ic('send','sm')}Envoyer</button></div>
    <details class="api-sec" ${a.params.length?'open':''}><summary>Paramètres de l'URL (${a.params.length})</summary>${kvHtml('params',a.params)}</details>
    <details class="api-sec" ${a.headers.length?'open':''}><summary>En-têtes (${a.headers.length})</summary>${kvHtml('headers',a.headers)}</details>
    <details class="api-sec"><summary>Authentification (Bearer)</summary><label class="sr" for="apB">Jeton</label><input class="input sm mono" id="apB" type="password" value="${esc(a.bearer)}" placeholder="jeton (jamais enregistré)" autocomplete="off"><p class="small muted">Le jeton n'est gardé que le temps de la page, jamais dans l'historique ni dans le code généré.</p></details>
    <details class="api-sec" ${a.method!=='GET'?'open':''}><summary>Corps JSON</summary><label class="sr" for="apBody">Corps</label><textarea class="lab-ed" id="apBody" spellcheck="false" placeholder='{"cle": "valeur"}'>${esc(a.body)}</textarea></details>
    <h3 style="margin-top:14px">Le même appel en code</h3><div class="row" role="tablist" aria-label="Langage">${[['curl','curl'],['python','Python (requests)'],['js','JavaScript (fetch)']].map(([k,l])=>`<button class="btn sm ${a.gen===k?'primary':''}" data-api-gen="${k}" aria-pressed="${a.gen===k}">${l}</button>`).join('')}</div>
    <pre class="api-code"><code id="apCode">${esc(apiCode(a,a.gen))}</code></pre></div>
    <div class="card pad"><h2>Réponse</h2><div id="apRes" class="lab-res">${laboApiRes(a.res)}</div>
    <h3 style="margin-top:14px">Historique</h3>${hist.length?`<ul class="api-hist">${hist.map((h,k)=>`<li><button class="linkbtn" data-api-hist="${k}"><span class="badge">${esc(h.m)}</span> ${esc(h.u.replace(/^https:\/\//,''))}</button><span class="small muted">${h.s||'—'} · ${esc(fmtShort(h.d))}</span></li>`).join('')}</ul><button class="btn ghost sm" id="apHistClear">${ic('trash','sm')}Vider l'historique</button>`:'<p class="small muted">Vos 15 dernières requêtes apparaîtront ici (sans jeton).</p>'}</div></section>`}
function laboApiRes(r){if(!r)return '<p class="small muted">Choisissez un modèle ou écrivez une adresse, puis « Envoyer ».</p>';if(r.err)return `<p class="lab-msg ko">${esc(r.err)}</p>`;
  return `<div class="row lab-status"><span class="badge ${r.ok?'ok':'bad'}">${r.status}</span><span class="small muted">${r.ms} ms · ${fxSize(r.taille)}</span><button class="linkbtn small" id="apToJson">Ouvrir dans l'explorateur JSON</button></div>
  ${r.headers.length?`<details class="api-sec"><summary>En-têtes de la réponse (${r.headers.length})</summary><div class="tbl lab-tbl"><table>${r.headers.map(([k,v])=>`<tr><td><code>${esc(k)}</code></td><td>${esc(v)}</td></tr>`).join('')}</table></div></details>`:''}
  <div class="jv-root">${r.json!==undefined?jsonTree(r.json):`<pre>${esc((r.texte||'').slice(0,4000))||'<span class="muted">(réponse vide)</span>'}</pre>`}</div>`}
async function apiEnvoyer(){const a=LB.api,url=apiFullUrl(a);let u;
  try{u=new URL(url)}catch(e){return {err:'Adresse invalide : elle doit commencer par https://'}}
  if(u.protocol!=='https:'||!API_HOTES.includes(u.hostname))return {err:`Pour la sécurité du site, le client n'appelle que : ${API_HOTES.join(', ')} (en https).`};
  const h={Accept:'application/json'};kvActifs(a.headers).forEach(x=>{if(/^[A-Za-z0-9-]+$/.test(x.k))h[x.k]=x.v});if(a.bearer)h.Authorization='Bearer '+a.bearer;
  let body;if(a.method!=='GET'&&a.body.trim()){try{JSON.parse(a.body)}catch(e){return {err:'Le corps n\'est pas un JSON valide : '+e.message}}body=a.body;if(!Object.keys(h).some(k=>k.toLowerCase()==='content-type'))h['Content-Type']='application/json'}
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),10000),t0=performance.now();
  try{const r=await fetch(u.href,{method:a.method,headers:h,body,signal:ctl.signal,credentials:'omit',referrerPolicy:'no-referrer'});const texte=await r.text();let json;try{json=texte?JSON.parse(texte):undefined}catch(e){}
    return {status:r.status,ok:r.ok,ms:Math.round(performance.now()-t0),taille:texte.length,texte,json,headers:[...r.headers.entries()]}}
  catch(e){return {err:e.name==='AbortError'?'Pas de réponse après 10 secondes.':'Requête impossible : réseau coupé, API indisponible, ou méthode refusée par cette API.'}}finally{clearTimeout(tm)}}
/* ---- Explorateur JSON ---- */
const pathJs=parts=>'data'+parts.map(p=>typeof p==='number'?`[${p}]`:/^[A-Za-z_$][\w$]*$/.test(p)?`.${p}`:`[${JSON.stringify(p)}]`).join('');
const pathPy=parts=>'data'+parts.map(p=>typeof p==='number'?`[${p}]`:`[${JSON.stringify(p)}]`).join('');
function jsonTreeClic(v,parts=[],d=0){
  if(v===null||typeof v!=='object')return jsonTree(v);
  const arr=Array.isArray(v),keys=arr?v.map((_,k)=>k):Object.keys(v),max=arr?20:60;if(!keys.length)return arr?'[]':'{}';
  return `<details ${d<1?'open':''}><summary>${arr?`liste de ${keys.length}`:`objet (${plural(keys.length,'clé')})`}</summary><ul class="jv">${keys.slice(0,max).map(k=>{const p=[...parts,k];return `<li><button class="jv-k linkbtn" data-json-path="${esc(JSON.stringify(p))}">${arr?'['+k+']':esc(k)}</button> : ${jsonTreeClic(v[k],p,d+1)}</li>`}).join('')}${keys.length>max?`<li class="muted">… ${plural(keys.length-max,'autre élément','autres éléments')}</li>`:''}</ul></details>`}
function laboJson(){const j=LB.json;if(!j.txt)j.txt=store.get(labStore('json'),'')||JSON.stringify({nom:'pikachu',types:[{slot:1,type:{name:'electric'}}],stats:[{base_stat:35,stat:{name:'hp'}}]},null,2);
  return `<section class="grid labo-json"><div class="card pad"><h2>JSON à analyser</h2><p class="small muted" style="margin:6px 0 10px">Collez une réponse d'API, ou envoyez une requête depuis le client d'API puis « Ouvrir dans l'explorateur JSON ».</p>
    <label class="sr" for="jsTxt">JSON</label><textarea class="lab-ed lab-ed-lg" id="jsTxt" spellcheck="false">${esc(j.txt)}</textarea><div class="row"><button class="btn primary" id="jsGo">${ic('search','sm')}Analyser</button><button class="btn ghost" id="jsFmt">Indenter</button></div></div>
    <div class="card pad"><h2>Arbre et chemins</h2><p class="small muted" style="margin:6px 0 10px">Cliquez sur une clé pour obtenir son chemin en JavaScript et en Python, ou tapez un chemin.</p>
    <div class="row lab-inline"><label class="sr" for="jsPath">Chemin</label><input class="input mono" id="jsPath" value="${esc(j.path)}" placeholder="data.types[0].type.name" spellcheck="false" autocomplete="off"><button class="btn sm" id="jsPathGo">Lire</button></div>
    <div id="jsSel" class="lab-out">${j.sel}</div><div id="jsTree" class="jv-root lab-res" style="margin-top:10px"></div></div></section>`}
function jsonAnalyse(){const j=LB.json,el=$('#jsTree');if(!el)return null;try{const v=JSON.parse(j.txt);el.innerHTML=jsonTreeClic(v);return v}catch(e){const m=String(e.message).match(/position (\d+)/),pos=m?+m[1]:-1;let ligne='';if(pos>=0){const avant=j.txt.slice(0,pos);ligne=` (ligne ${avant.split('\n').length}, colonne ${pos-avant.lastIndexOf('\n')})`}
  el.innerHTML=`<p class="lab-msg ko">JSON invalide${ligne}. Causes fréquentes : guillemets simples au lieu de doubles, virgule en trop avant } ou ], clé sans guillemets.</p>`;return null}}
function jsonSel(v,parts,label){const r=parts?{ok:true,found:true,val:parts.reduce((o,k)=>o==null?o:o[k],v)}:readPath(v,label);
  if(!r.ok||!r.found)return '<p class="lab-msg ko">Ce chemin n\'existe pas dans le JSON.</p>';const val=typeof r.val==='object'&&r.val!==null?`${Array.isArray(r.val)?'liste':'objet'} (${Object.keys(r.val).length})`:JSON.stringify(r.val);
  return parts?`<div class="tbl lab-tbl"><table><tr><td>JavaScript</td><td><code>${esc(pathJs(parts))}</code></td></tr><tr><td>Python</td><td><code>${esc(pathPy(parts))}</code></td></tr><tr><td>Valeur</td><td><code>${esc(val)}</code></td></tr></table></div>`:`<p class="lab-msg ok">Valeur : <code>${esc(val)}</code></p>`}
/* ---- Monitoring ---- */
function laboMonitoring(){const h=LB.mon,last=MONITOR.map(([n])=>h.find(x=>x.n===n));
  const ok=h.filter(x=>x.ok),dispo=h.length?Math.round(100*ok.length/h.length):null,moy=ok.length?Math.round(ok.reduce((s,x)=>s+x.ms,0)/ok.length):null,max=Math.max(1,...ok.map(x=>x.ms));
  return `<section class="card pad"><div class="row spread"><div><h2>Disponibilité des services</h2><p class="small muted" style="margin-top:6px">Une vérification = une vraie requête, chronométrée depuis votre navigateur.</p></div><button class="btn primary" id="monGo">${ic('activity','sm')}Vérifier maintenant</button></div>
    <div class="mon-grid">${MONITOR.map(([n,u],k)=>{const x=last[k];return `<div class="mon-card ${x?(x.ok?'up':'down'):''}"><b>${esc(n)}</b><span class="small muted">${esc(u.replace(/^https:\/\//,''))}</span><span class="mon-v">${x?(x.ok?`${x.ms} ms`:'Hors service'):'—'}</span><span class="small">${x?`${x.code||'erreur'} · ${new Date(x.t).toLocaleTimeString('fr-FR')}`:'pas encore vérifié'}</span></div>`}).join('')}</div>
    <div class="mon-kpi"><div><b>${dispo===null?'—':dispo+' %'}</b><span>disponibilité mesurée</span></div><div><b>${moy===null?'—':moy+' ms'}</b><span>temps de réponse moyen</span></div><div><b>${h.length}</b><span>vérifications</span></div></div></section>
  <section class="card pad"><h2>Temps de réponse</h2>${ok.length?`<div class="mon-bars">${ok.slice(0,24).reverse().map(x=>`<span style="height:${Math.max(6,Math.round(100*x.ms/max))}%" title="${esc(x.n)} · ${x.ms} ms"></span>`).join('')}</div>`:'<p class="small muted">Cliquez sur « Vérifier maintenant » pour mesurer.</p>'}
    <h3 style="margin-top:14px">Journal</h3>${h.length?`<ul class="mon-log">${h.slice(0,20).map(x=>`<li><code>${new Date(x.t).toLocaleTimeString('fr-FR')}</code> GET ${esc(x.n)} → <b class="${x.ok?'ok':'ko'}">${x.code||'erreur'}</b> ${x.ok?x.ms+' ms':''}</li>`).join('')}</ul>`:'<p class="small muted">Vide pour l\'instant.</p>'}</section>
  <section class="card pad"><h2>Les mots du monitoring</h2><div class="tbl" style="margin-top:10px"><table>
    <tr><td><b>Logs</b></td><td>Le journal des événements horodatés, comme celui ci-dessus. On les lit pour comprendre ce qui s'est passé.</td></tr>
    <tr><td><b>Métriques</b></td><td>Des valeurs mesurées dans le temps : temps de réponse, nombre de requêtes, taux d'erreur.</td></tr>
    <tr><td><b>Disponibilité</b></td><td>Le service répond-il ? Exprimée en pourcentage du temps (99,9 % = moins de 9 heures de panne par an).</td></tr>
    <tr><td><b>Performance</b></td><td>Répond-il assez vite ? On suit la latence en millisecondes et ses pics.</td></tr>
    <tr><td><b>Alertes</b></td><td>Une règle qui prévient quelqu'un quand une métrique dépasse un seuil, par exemple « hors service depuis 5 minutes ».</td></tr>
    <tr><td><b>Health check</b></td><td>Une route comme <code>/health</code> qui dit si l'application et sa base vont bien. C'est elle que surveillent Docker et les outils de supervision.</td></tr></table></div></section>`}
async function monVerifier(){const res=await Promise.all(MONITOR.map(async([n,u])=>{const t0=performance.now(),ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),8000);
  try{const r=await fetch(u,{signal:ctl.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});await r.text();return {n,ok:r.ok,code:r.status,ms:Math.round(performance.now()-t0),t:Date.now()}}
  catch(e){return {n,ok:false,code:0,ms:0,t:Date.now()}}finally{clearTimeout(tm)}}));
  LB.mon=[...res,...LB.mon].slice(0,80)}
/* ---- Journal de l'IA (exigé par le cahier des charges UE3-3) ---- */
function iaListe(){return glob('_ia',[])}
function laboIa(){const l=iaListe(),e=LB.ia.edit,f=e===null?null:(e==='new'?{date:dayKey()}:l[e]);
  const form=f?`<section class="card pad ia-form"><h2>${e==='new'?'Nouvelle entrée':'Modifier l\'entrée'}</h2><div class="ia-grid">
    <label class="field"><span>Date *</span><input class="input" type="date" data-ia="date" value="${esc(f.date||dayKey())}"></label>
    ${IA_CHAMPS.map(([k,lab,req,long,ph])=>`<label class="field ${long?'ia-long':''}"><span>${lab}${req?' *':''}</span>${long?`<textarea data-ia="${k}" maxlength="2000" placeholder="${esc(ph)}">${esc(f[k]||'')}</textarea>`:`<input class="input" data-ia="${k}" maxlength="120" value="${esc(f[k]||'')}" placeholder="${esc(ph)}">`}</label>`).join('')}</div>
    <div class="row"><button class="btn primary" id="iaSave">${ic('check','sm')}Enregistrer</button><button class="btn ghost" id="iaCancel">Annuler</button></div></section>`:'';
  return `<section class="card pad"><div class="row spread"><div><h2>Journal d'utilisation de l'IA</h2><p class="small muted" style="margin-top:6px">Le cahier des charges du projet demande de montrer comment vous vérifiez ce que propose une IA. Notez chaque utilisation : il est enregistré avec votre progression, et s'exporte pour le rendu.</p></div>
    <span class="row"><button class="btn primary" id="iaNew">${ic('pencil','sm')}Nouvelle entrée</button>${l.length?`<button class="btn" id="iaMd">${ic('download','sm')}Markdown</button><button class="btn ghost" id="iaJson">${ic('download','sm')}JSON</button>`:''}</span></div></section>
  ${form}
  ${l.length?l.map((x,k)=>`<section class="card pad ia-entry"><div class="row spread"><div><p class="eyebrow" style="margin:0">${esc(fmtDay(x.date))}</p><h3>${esc(x.outil)}${x.exercice?' · '+esc(x.exercice):''}</h3></div><span class="row"><button class="btn ghost sm" data-ia-edit="${k}">${ic('pencil','sm')}Modifier</button><button class="btn ghost sm" data-ia-del="${k}">${ic('trash','sm')}Supprimer</button></span></div>
    <dl class="ia-dl">${IA_CHAMPS.slice(2).filter(([c])=>x[c]).map(([c,lab])=>`<dt>${lab}</dt><dd>${esc(x[c]).replace(/\n/g,'<br>')}</dd>`).join('')}</dl></section>`).join(''):(f?'':'<section class="card pad"><p class="empty">Aucune entrée. Commencez par la prochaine fois que vous demandez du code à une IA.</p></section>')}`}
function iaMarkdown(){const l=iaListe();return ['# Journal d\'utilisation de l\'IA','',...l.flatMap(x=>[`## ${x.date} · ${x.outil}${x.exercice?' · '+x.exercice:''}`,'',...IA_CHAMPS.slice(2).filter(([c])=>x[c]).flatMap(([c,lab])=>[`**${lab}**`,'',x[c],'']),'---',''])].join('\n')}
/* ---- Branchements ---- */
function bindLabo(tab){
  if(tab==='exos'){bindLabs();$$('[data-lab-ex]').forEach(b=>b.onclick=()=>{LB.ex=+b.dataset.labEx;history.replaceState(null,'','labo.html?outil=exos&ex='+(LB.ex+1));render();const m=$('.lx-main');if(m&&innerWidth<860)m.scrollIntoView({block:'start'});else scrollTo(0,0)});return}
  if(tab==='sql'){const ta=$('#lbSql'),out=$('#lbOut'),st=$('#lbStruct');
    const struct=async()=>{try{st.innerHTML=structureHtml(await laboDb())}catch(e){st.innerHTML=`<p class="lab-msg ko">${esc(e.message)}</p>`}};struct();
    ta.oninput=()=>{LB.sql.code=ta.value};ta.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();$('#lbRun').click()}};
    $('#lbRun').onclick=async()=>{try{const db=await laboDb();let r;try{r=lastRes(db.exec(ta.value));LB.sql.out=resTable(r,100)}catch(e){LB.sql.out=`<p class="lab-msg ko">${sqlErr(e)}</p>`}out.innerHTML=LB.sql.out;struct()}catch(e){out.innerHTML=`<p class="lab-msg ko">${esc(e.message)}</p>`}};
    $('#lbReset').onclick=async()=>{if(LB.sql.db)LB.sql.db.close();LB.sql.db=null;LB.sql.out='';out.innerHTML='';await struct();toast('Base réinitialisée.')};
    $('#lbBase').onchange=async e=>{LB.sql.base=e.target.value;if(LB.sql.db)LB.sql.db.close();LB.sql.db=null;LB.sql.out='';out.innerHTML='';await struct()};
    $('#lbExport').onclick=async()=>{const db=await laboDb();download('guardia-rev.sqlite','application/vnd.sqlite3',db.export())};
    $$('[data-sql-ex]').forEach(b=>b.onclick=()=>{ta.value=SQL_EX[+b.dataset.sqlEx][1];LB.sql.code=ta.value;ta.focus()})}
  if(tab==='schemas'){schRender();const c=LB.sch;
    $$('[data-sch-col]').forEach(x=>x.onchange=()=>{c.cols=JEUX_COLS.filter(k=>document.querySelector(`[data-sch-col="${k}"]`).checked);schRender()});
    $$('[data-sch]').forEach(x=>x.oninput=()=>{c[x.dataset.sch]=x.value;schRender()});
    $$('[data-sch-join]').forEach(b=>b.onclick=()=>{c.join=b.dataset.schJoin;$$('[data-sch-join]').forEach(x=>{const on=x.dataset.schJoin===c.join;x.className='btn sm'+(on?' primary':'');x.setAttribute('aria-pressed',String(on))});schRender()});
    const inj=$('#schInj');inj.oninput=()=>{c.inj=inj.value};inj.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#schInjGo').click()}};
    $('#schInjGo').onclick=async()=>{const v=inj.value,concat=`SELECT id, titre FROM jeux WHERE titre = '${v}'`,param='SELECT id, titre FROM jeux WHERE titre = ?';
      const d1=await labDb('gameshelf'),d2=await labDb('gameshelf');let r1,e1='';if(v.includes(';'))e1='Le module sqlite3 de Python refuse plusieurs instructions dans un seul execute() : ce « ; » serait bloqué.';else{try{r1=lastRes(d1.exec(concat))||{columns:['id','titre'],values:[]}}catch(e){e1=sqlErr(e)+' La saisie a cassé la requête : elle est injectable.'}}
      const r2=lastRes(d2.exec(param,[v]))||{columns:['id','titre'],values:[]};
      c.injOut=`<div class="grid g2 lab-cmp"><div><p class="small"><b>Concaténée</b> (vulnérable)</p><pre><code>${esc(concat)}</code></pre>${e1?`<p class="lab-msg ko">${e1}</p>`:resTable(r1,10)}</div><div><p class="small"><b>Paramétrée</b> (sûre)</p><pre><code>${esc(param)}</code></pre>${resTable(r2,10)}</div></div>`;$('#schInjOut').innerHTML=c.injOut}}
  if(tab==='api'){const a=LB.api,code=()=>{const el=$('#apCode');if(el)el.textContent=apiCode(a,a.gen)};
    $('#apM').onchange=e=>{a.method=e.target.value;code()};$('#apU').oninput=e=>{a.url=e.target.value;code()};$('#apU').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#apGo').click()}};
    $('#apB').oninput=e=>{a.bearer=e.target.value;code()};$('#apBody').oninput=e=>{a.body=e.target.value;code()};
    $$('[data-kv-k]').forEach(i=>i.oninput=()=>{const [n,k]=i.dataset.kvK.split(':');a[n][+k].k=i.value;code()});
    $$('[data-kv-v]').forEach(i=>i.oninput=()=>{const [n,k]=i.dataset.kvV.split(':');a[n][+k].v=i.value;code()});
    $$('[data-kv-add]').forEach(b=>b.onclick=()=>{a[b.dataset.kvAdd].push({k:'',v:''});render()});
    $$('[data-kv-del]').forEach(b=>b.onclick=()=>{const [n,k]=b.dataset.kvDel.split(':');a[n].splice(+k,1);render()});
    $$('[data-api-gen]').forEach(b=>b.onclick=()=>{a.gen=b.dataset.apiGen;$$('[data-api-gen]').forEach(x=>{const on=x===b;x.className='btn sm'+(on?' primary':'');x.setAttribute('aria-pressed',String(on))});code()});
    $$('[data-api-modele]').forEach(b=>b.onclick=()=>{const m=API_MODELES[+b.dataset.apiModele];Object.assign(a,{method:m[1],url:m[2],body:m[3],params:[],res:a.res});render()});
    $$('[data-api-hist]').forEach(b=>b.onclick=()=>{const h=store.get(labStore('api'),[])[+b.dataset.apiHist];if(h){Object.assign(a,{method:h.m,url:h.u,body:h.b||'',params:[],headers:h.h||[]});render()}});
    const clr=$('#apHistClear');if(clr)clr.onclick=()=>{store.set(labStore('api'),[]);render()};
    const toJ=$('#apToJson');if(toJ)toJ.onclick=()=>{if(a.res&&a.res.json!==undefined){LB.json.txt=JSON.stringify(a.res.json,null,2);LB.json.sel='';LB.tab='json';history.replaceState(null,'','labo.html?outil=json');render();scrollTo(0,0)}};
    $('#apGo').onclick=async()=>{const b=$('#apGo');b.disabled=true;$('#apRes').innerHTML='<p class="small muted">Requête envoyée…</p>';a.res=await apiEnvoyer();b.disabled=false;
      if(!a.res.err){const h=store.get(labStore('api'),[]);h.unshift({m:a.method,u:apiFullUrl(a),b:a.method!=='GET'?a.body:'',h:kvActifs(a.headers).filter(x=>x.k.toLowerCase()!=='authorization'),s:a.res.status,d:dayKey()});store.set(labStore('api'),h.slice(0,15))}
      render()}}
  if(tab==='json'){const j=LB.json,ta=$('#jsTxt');let v=jsonAnalyse();
    const lier=()=>$$('[data-json-path]').forEach(b=>b.onclick=()=>{const p=JSON.parse(b.dataset.jsonPath);j.path=pathJs(p);$('#jsPath').value=j.path;j.sel=jsonSel(v,p);$('#jsSel').innerHTML=j.sel});lier();
    ta.oninput=()=>{j.txt=ta.value;store.set(labStore('json'),ta.value.length<200000?ta.value:'')};
    $('#jsGo').onclick=()=>{v=jsonAnalyse();lier()};$('#jsFmt').onclick=()=>{try{ta.value=j.txt=JSON.stringify(JSON.parse(ta.value),null,2);v=jsonAnalyse();lier()}catch(e){jsonAnalyse()}};
    const go=()=>{j.path=$('#jsPath').value;j.sel=v?jsonSel(v,null,j.path):'';$('#jsSel').innerHTML=j.sel};$('#jsPathGo').onclick=go;$('#jsPath').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}}}
  if(tab==='monitoring'){$('#monGo').onclick=async()=>{const b=$('#monGo');b.disabled=true;b.textContent='Vérification…';await monVerifier();render()}}
  if(tab==='ia'){const l=iaListe();
    $('#iaNew').onclick=()=>{LB.ia.edit='new';render()};
    const md=$('#iaMd');if(md)md.onclick=()=>download('journal-ia.md','text/markdown;charset=utf-8',iaMarkdown());
    const js=$('#iaJson');if(js)js.onclick=()=>download('journal-ia.json','application/json',JSON.stringify(l,null,2));
    const cancel=$('#iaCancel');if(cancel)cancel.onclick=()=>{LB.ia.edit=null;render()};
    const save=$('#iaSave');if(save)save.onclick=()=>{const x={};$$('[data-ia]').forEach(i=>x[i.dataset.ia]=i.value.trim().slice(0,i.tagName==='TEXTAREA'?2000:120));
      if(!x.outil||!x.demande){toast('L\'IA utilisée et la demande sont obligatoires.');return}
      if(LB.ia.edit==='new'){l.unshift(x);if(l.length>60)l.length=60}else l[LB.ia.edit]=x;LB.ia.edit=null;saveSoon();toast('Entrée enregistrée.');render()};
    $$('[data-ia-edit]').forEach(b=>b.onclick=()=>{LB.ia.edit=+b.dataset.iaEdit;render();scrollTo(0,0)});
    $$('[data-ia-del]').forEach(b=>b.onclick=()=>{if(!confirm('Supprimer cette entrée du journal ?'))return;l.splice(+b.dataset.iaDel,1);saveSoon();render()})}
}
/* ================= Fichiers de cours : explorateur et lecteur ================= */
const FX_TYPES={pdf:['PDF','fileText'],png:['Image','image'],jpg:['Image','image'],jpeg:['Image','image'],mp4:['Vidéo','film'],py:['Python','code'],ps1:['PowerShell','terminal'],sh:['Shell','terminal'],md:['Markdown','fileText'],html:['HTML','code'],css:['CSS','code'],txt:['Texte','fileText']};
const fxExt=n=>(n.split('.').pop()||'').toLowerCase();
const fxType=n=>FX_TYPES[fxExt(n)]||['Fichier','file'];
const fxSize=b=>b<1024?b+' o':b<1048576?Math.round(b/1024)+' Ko':(b/1048576).toFixed(b<10485760?1:0).replace('.',',')+' Mo';
const fxUrl=p=>p.split('/').map(encodeURIComponent).join('/');
const fxHash=parts=>'#/'+parts.map(encodeURIComponent).join('/');
function fxPath(){return location.hash.replace(/^#\/?/,'').split('/').filter(Boolean).map(x=>{try{return decodeURIComponent(x)}catch(e){return x}})}
function fxNode(root,parts){let cur={c:root};for(const p of parts){const n=(cur.c||[]).find(x=>x.c&&x.n===p);if(!n)return null;cur=n}return cur}
/* Le dernier segment de l'adresse peut être un fichier : il s'ouvre alors dans le lecteur. */
function fxFile(root,parts){if(!parts.length)return null;const d=fxNode(root,parts.slice(0,-1));return d&&(d.c||[]).find(x=>!x.c&&x.n===parts[parts.length-1])||null}
function fxAll(nodes,base=[]){let out=[];nodes.forEach(n=>{if(n.c)out=out.concat(fxAll(n.c,base.concat(n.n)));else out.push({...n,dir:base})});return out}
function fxCount(n){return n.c?n.c.reduce((a,x)=>a+fxCount(x),0):1}
function fxRow(n,parts,showDir){
  if(n.c){const k=fxCount(n);return `<a class="fx-row dir" role="listitem" href="${fxHash(parts.concat(n.n))}"><span class="fx-ic">${ic('folder')}</span><span class="fx-n">${esc(n.n)}</span><span class="fx-t">Dossier</span><span class="fx-s">${plural(k,'fichier')}</span><span class="fx-a"></span></a>`}
  const [t,i]=fxType(n.n),url=fxUrl(n.p),dir=n.dir||parts;
  return `<div class="fx-row" role="listitem"><span class="fx-ic f-${fxExt(n.n)}">${ic(i)}</span><a class="fx-n" href="${fxHash(dir.concat(n.n))}">${esc(n.n)}${showDir&&dir.length?`<small>${esc(dir.join(' / '))}</small>`:''}</a><span class="fx-t">${t}</span><span class="fx-s">${fxSize(n.s)}</span>
    <span class="fx-a"><a class="btn ghost icon sm" href="${url}" download aria-label="Télécharger ${esc(n.n)}" title="Télécharger">${ic('download','sm')}</a></span></div>`}
function fxList(root,parts){
  const q=fold((S.fq||'').trim());
  if(q){const hits=fxAll(root).filter(f=>fold(f.n+' '+f.dir.join(' ')).includes(q));
    return hits.length?hits.map(f=>fxRow(f,parts,true)).join(''):`<p class="empty">Aucun fichier ne contient « <b>${esc(S.fq.trim())}</b> ».</p>`}
  const node=fxNode(root,parts)||{c:root};const items=node.c||[];
  return (parts.length?`<a class="fx-row dir up" role="listitem" href="${fxHash(parts.slice(0,-1))}"><span class="fx-ic">${ic('arrow')}</span><span class="fx-n">Dossier parent</span><span class="fx-t"></span><span class="fx-s"></span><span class="fx-a"></span></a>`:'')
    +(items.length?items.map(n=>fxRow(n,parts,false)).join(''):'<p class="empty">Ce dossier est vide.</p>')}
function fxTree(nodes,base,open){return `<ul>${nodes.filter(n=>n.c).map(n=>{const p=base.concat(n.n),here=open.join('/')===p.join('/'),inside=open.slice(0,p.length).join('/')===p.join('/');
  const sub=n.c.some(x=>x.c);return `<li><a href="${fxHash(p)}" ${here?'aria-current="page"':''}>${ic(inside?'folderOpen':'folder','sm')}<span>${esc(n.n)}</span></a>${sub&&inside?fxTree(n.c,p,open):''}</li>`}).join('')}</ul>`}
/* Lecteur : PDF (lecteur intégré du navigateur), images, vidéo, code et texte ; rien à télécharger. */
function fxViewer(f,dir,root){
  const e=fxExt(f.n),url=fxUrl(f.p),sib=((fxNode(root,dir)||{c:root}).c||[]).filter(x=>!x.c),i=sib.findIndex(x=>x.n===f.n);
  const prev=sib[i-1],next=sib[i+1],touch=matchMedia('(pointer: coarse)').matches,media=['png','jpg','jpeg','mp4'].includes(e);
  let body;
  if(e==='pdf')body=`<iframe class="fx-frame" src="${url}#view=FitH" title="${esc(f.n)}"></iframe>${touch?`<p class="fx-note">Le document ne s'affiche pas sur votre téléphone ? <a href="${url}" target="_blank" rel="noopener">Ouvrez-le en plein écran</a>.</p>`:''}`;
  else if(e==='mp4')body=`<div class="fx-img"><video controls preload="metadata" src="${url}"></video></div>`;
  else if(media)body=`<div class="fx-img"><img src="${url}" alt="${esc(f.n)}"></div>`;
  else{body=`<pre class="fx-code"><code id="fxCode">Chargement…</code></pre>`;
    AFTER.push(()=>fetch(url).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const c=$('#fxCode');if(c)c.textContent=t}).catch(()=>{const c=$('#fxCode');if(c)c.textContent='Impossible d’afficher ce fichier.'}))}
  return `<div class="fx-viewer"><div class="fx-vbar"><a class="btn ghost sm fx-back" href="${fxHash(dir)}">${ic('arrow','sm')}<span>Retour</span></a>
      <b class="fx-vtitle"><span class="fx-ic f-${e}">${ic(fxType(f.n)[1],'sm')}</span><span>${esc(f.n)}</span></b>
      <span class="fx-vact">${prev?`<a class="btn ghost icon sm fx-prevb" href="${fxHash(dir.concat(prev.n))}" aria-label="Fichier précédent : ${esc(prev.n)}" title="Précédent">${ic('chevron','sm')}</a>`:''}${next?`<a class="btn ghost icon sm" href="${fxHash(dir.concat(next.n))}" aria-label="Fichier suivant : ${esc(next.n)}" title="Suivant">${ic('chevron','sm')}</a>`:''}<a class="btn ghost icon sm" href="${url}" target="_blank" rel="noopener" aria-label="Ouvrir en plein écran" title="Plein écran">${ic('external','sm')}</a><a class="btn ghost icon sm" href="${url}" download aria-label="Télécharger" title="Télécharger">${ic('download','sm')}</a></span></div>
    <div class="fx-vbody fx-v-${e==='pdf'?'pdf':media?'media':'code'}">${body}</div></div>`}
function pageFichiers(){
  const root=(window.GR&&GR.fichiers)||[];let parts=fxPath();const file=fxFile(root,parts);
  if(file)parts=parts.slice(0,-1);else if(parts.length&&!fxNode(root,parts))parts=[];
  const all=fxAll(root),total=all.reduce((a,f)=>a+f.s,0);S.title=file?file.n:'Fichiers de cours';
  if(!file)AFTER.push(()=>{const inp=$('#fxQ');if(!inp)return;inp.value=S.fq||'';inp.oninput=()=>{S.fq=inp.value;$('#fxList').innerHTML=fxList(root,parts)}});
  const bc=[['Fichiers',fxHash([])]].concat(parts.map((p,i)=>[p,fxHash(parts.slice(0,i+1))]));if(file)bc.push([file.n,'']);
  return crumbs([['Accueil','index.html'],['Fichiers de cours','']])+`<section class="head"><div><p class="eyebrow">Ressources</p><h1>Fichiers de cours</h1><p class="lede">Supports des intervenants, cahiers des charges, consignes et guides de projet, rangés par matière. Tout se lit directement ici, sans rien télécharger.</p></div>
    <div class="row"><span class="badge blue">${ic('file','sm')} ${plural(all.length,'fichier')}</span><span class="badge">${fxSize(total)}</span></div></section>
  <section class="card fx ${file?'reading':''}"><nav class="fx-tree" aria-label="Dossiers"><a href="${fxHash([])}" ${parts.length||file?'':'aria-current="page"'}>${ic('folderOpen','sm')}<span>Tous les fichiers</span></a>${fxTree(root,[],parts)}</nav>
    <div class="fx-main" id="fxMain" tabindex="-1"><div class="fx-bar"><nav class="fx-path" aria-label="Emplacement">${bc.map(([l,h],i)=>i<bc.length-1?`<a href="${h}">${esc(l)}</a><span aria-hidden="true">›</span>`:`<b aria-current="location">${esc(l)}</b>`).join('')}</nav>
      ${file?'':`<label class="fx-search">${ic('search','sm')}<span class="sr">Rechercher un fichier</span><input id="fxQ" type="search" placeholder="Rechercher un fichier…" autocomplete="off"></label>`}</div>
      ${file?fxViewer(file,parts,root):`<div class="fx-head" aria-hidden="true"><span></span><span>Nom</span><span>Type</span><span>Taille</span><span></span></div>
      <div class="fx-list" id="fxList" role="list">${fxList(root,parts)}</div>`}</div></section>
  <p class="small muted">Documents anonymisés : noms des étudiants et coordonnées personnelles retirés. Les supports restent la propriété de leurs auteurs (école et intervenants) ; ils ne sont pas couverts par la licence du site.</p>`;
}
/* ================= Fiabilité : d'où vient chaque contenu ================= */
const SRC_KIND={cours:['Support de cours','Document de l\'intervenant ou de l\'école'],examen:['Sujet type examen','Questions et exercices au format de l\'examen'],projet:['Consignes de projet','Énoncés et pièces des projets'],ressource:['Ressource de la promo','Partagée par un étudiant, à vérifier'],synthese:['Synthèse Guardia_Rev','Rédigé ou reformulé pour réviser']};
function pageFiabilite(){
  const G=(window.GR&&window.GR.sources)||{matieres:{},references:[],autres:[]};
  const isExam=x=>x.src&&/type examen/i.test(x.src);
  const origin=list=>({exam:list.filter(isExam).length,other:list.filter(x=>x.src&&!isExam(x)).length,own:list.filter(x=>!x.src).length});
  const kb=k=>`<span class="src-k src-${k}">${esc((SRC_KIND[k]||SRC_KIND.synthese)[0])}</span>`;
  const subjBlock=s=>{const L=G.matieres[s.id]||[],q=origin(s.quiz),e=origin(s.exos),refs=(G.references||[]).filter(r=>(r.m||[]).includes(s.id));
    return `<section class="card pad src-subj" style="--c:${s.col}"><div class="row" style="gap:12px;flex-wrap:nowrap">${subjIco(s,40)}<h2>${esc(s.name)}</h2></div>
      <ul class="src-list">${L.map(x=>`<li>${kb(x.k)}<span>${x.u?`<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>`:esc(x.t)}</span></li>`).join('')||'<li class="muted">Aucune source renseignée.</li>'}</ul>
      <div class="src-stats"><div><b>${s.quiz.length}</b><span>QCM</span><small>${q.exam?q.exam+' type examen · ':''}${q.other?q.other+' tirés du cours ou du projet · ':''}${q.own} rédigés pour réviser</small></div>
        <div><b>${s.exos.length}</b><span>exercices</span><small>${e.exam?e.exam+' type examen · ':''}${e.other?e.other+' tirés du cours ou du projet · ':''}${e.own} rédigés pour réviser</small></div>
        <div><b>${s.fiche.length}</b><span>sections de cours</span><small>${s.cards.length} cartes</small></div></div>
      ${refs.length?`<p class="small muted src-refs">Références citées : ${refs.map(r=>`<a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.t.split(' — ')[0])}</a>`).join(' · ')}</p>`:''}</section>`};
  const tq=SUBJECTS.reduce((n,s)=>n+s.quiz.length,0),te=SUBJECTS.reduce((n,s)=>n+s.quiz.filter(isExam).length+s.exos.filter(isExam).length,0);
  return crumbs([['Accueil','index.html'],['Fiabilité','']])+`<section class="head"><div><p class="eyebrow">Transparence</p><h1>Fiabilité</h1><p class="lede">D'où vient chaque cours, chaque question et chaque exercice du site, et comment les utiliser en confiance.</p></div></section>
  <section class="card pad src-how"><h2>Comment le contenu est fait</h2>
    <div class="src-kinds">${Object.keys(SRC_KIND).map(k=>`<div>${kb(k)}<p>${esc(SRC_KIND[k][1])}.</p></div>`).join('')}</div>
    <ul class="src-rules"><li>Les cours sont <b>reformulés pour réviser</b> à partir des supports des intervenants, des consignes de projet et des sujets type examen. Une partie a été rédigée avec l'aide d'une IA puis relue et confrontée aux sources ci-dessous.</li>
      <li><b>${te}</b> questions et exercices sont <b>de type examen</b> (badge « Type examen » dans les QCM et les exercices), sur ${tq} questions de QCM au total.</li>
      <li>Guardia_Rev est un site d'étudiant, <b>pas un document officiel</b> de Guardia. En cas de doute, le support et la parole de l'intervenant font foi.</li>
      <li>Une erreur, une source manquante ? Préviens Titan_gp1 sur le Discord de la promo : la correction est faite dans le fichier de la matière.</li></ul>
    <p class="small muted">Dernière mise à jour des sources : ${esc(fmtDay(G.maj||dayKey()))}.</p></section>
  <div class="grid g2">${SUBJECTS.map(subjBlock).join('')}</div>
  <section class="card pad"><h2>Références officielles citées</h2><ul class="src-list">${(G.references||[]).map(r=>`<li>${kb('cours').replace('Support de cours','Référence')}<span><a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.t)}</a></span></li>`).join('')}</ul></section>
  ${(G.autres||[]).length?`<section class="card pad"><h2>Autres données</h2><ul class="src-list">${G.autres.map(r=>`<li><span>${esc(r.t)}</span></li>`).join('')}</ul></section>`:''}`;
}
function subjCard(s){const st=stats(s);return `<a class="card subj" href="${U.sub(s.id)}" style="--c:${s.col}">
  <div class="row spread">${subjIco(s)}<span class="pring" style="--p:${st.pct};--c:${s.col}" aria-label="Maîtrise ${st.pct} %"><span>${st.pct}%</span></span></div>
  <div><span class="lv-chip">Étape ${lvState(s).un} · ${LVN[lvState(s).un]}</span><h3>${esc(s.name)}</h3><p style="margin-top:5px">${esc(s.short)}</p></div>
  <div class="meta"><span><b>${st.rd}/${st.nf}</b> cours</span><span><b>${st.runs?st.best+'%':'—'}</b> QCM</span><span><b>${st.mast}/${st.nc}</b> cartes</span></div></a>`}
function pageSubjects(){
  const all=SUBJECTS.map(stats),tq=SUBJECTS.reduce((n,s)=>n+s.quiz.length,0),tc=SUBJECTS.reduce((n,s)=>n+s.cards.length,0),tf=SUBJECTS.reduce((n,s)=>n+s.fiche.length,0);
  return crumbs([['Accueil','index.html'],['Matières','']])+`<section class="head"><div><h1>Matières</h1><p class="lede">${SUBJECTS.length} matières, ${tf} sections de cours, ${tq} questions de QCM et ${tc} cartes. Chaque matière a son cours, son QCM, ses cartes et ses exercices type partiel.</p></div></section>
  <section class="grid g3">${SUBJECTS.map(subjCard).join('')}</section>
  <section class="card"><div class="pad-sm"><h2>Où en êtes-vous ?</h2></div><div class="tbl" style="border:0;margin:0;border-radius:0"><table><tr><th>Matière</th><th>Cours lus</th><th>Meilleur QCM</th><th>Cartes maîtrisées</th><th>Exercices</th><th>Maîtrise</th></tr>
  ${SUBJECTS.map((s,i)=>{const t=all[i];return `<tr><td><a href="${U.sub(s.id)}">${esc(s.name)}</a></td><td>${t.rd}/${t.nf}</td><td>${t.runs?t.best+' %':'—'}</td><td>${t.mast}/${t.nc}</td><td>${t.ex}/${t.ne}</td><td><b>${t.pct} %</b></td></tr>`}).join('')}</table></div></section>`;
}

/* ================= Matière ================= */
function pageSubject(s,tab){
  const st=stats(s);
  const tabs=[['cours','bookOpen','Cours',s.fiche.length],['qcm','circleCheck','QCM',s.quiz.length],['cartes','layers','Cartes',s.cards.length],['exos','pencil','Exercices',s.exos.length]];
  let body;if(tab==='qcm')body=quizView(s);else if(tab==='cartes')body=cardsView(s);else if(tab==='exos')body=exosView(s);else body=ficheView(s);
  const tabName={cours:'Cours',qcm:'QCM',cartes:'Cartes',exos:'Exercices'}[tab];
  S.title=s.name+' – '+tabName;
  AFTER.push(()=>{const p=$('#print');if(p)p.onclick=()=>window.print()});
  /* En-tête complet sur le cours ; compact sur QCM, cartes et exercices pour laisser la place au contenu. */
  const full=tab==='cours';
  return crumbs([['Accueil','index.html'],['Matières','matieres.html'],[s.name,U.sub(s.id)],[tabName,'']])+`<section class="card ${full?'pad':'pad-sm'} grid subj-head" style="gap:${full?16:12}px;--c:${s.col}">
    <div class="head"><div class="row" style="gap:${full?16:12}px;flex-wrap:nowrap">${subjIco(s,full?48:36)}<div>${full?`<p class="eyebrow" style="margin:0 0 4px">${esc(s.exam||'Matière')}</p>`:''}<h1 ${full?'':'style="font-size:20px"'}>${esc(s.name)}</h1></div></div>
      <div class="row"><span class="pring" style="--p:${st.pct};--c:${s.col}" aria-label="Maîtrise ${st.pct} %"><span>${st.pct}%</span></span>${full?`<button class="btn sm no-print" id="print">${ic('printer','sm')}Imprimer</button>`:''}</div></div>
    ${full&&s.intro?`<p class="muted" style="max-width:80ch">${s.intro}</p>`:''}
    <nav class="tabs" aria-label="Sections de la matière">${tabs.map(([k,i,l,n])=>`<a href="${U.sub(s.id,k)}" ${tab===k?'aria-current="page"':''}>${ic(i,'sm')}${l}<span class="badge">${n}</span></a>`).join('')}</nav>
  </section>${body}`;
}
function lvBanner(s,st){
  const steps=`<div class="lv-steps">${st.lv.map(k=>`<span class="lv-step ${k<st.un?'ok':k===st.un?'cur':'lock'}"><b>${k<st.un?ic('check','sm'):k}</b>${LVN[k]}</span>`).join('<i aria-hidden="true"></i>')}</div>`;
  if(st.un>=st.top)return `<section class="card pad lvbar">${steps}<p>Toutes les étapes sont ouvertes. Les QCM et exercices Avancés sont les plus proches du partiel.</p></section>`;
  const n=st.un,i=st.info[n],next=st.lv[st.lv.indexOf(n)+1];
  const todo=[i.secs.length?`${i.readOk?ic('check','sm'):''} lire les sections ${LVN[n]} (<b>${i.rd}/${i.secs.length}</b>)`:'',i.qs?`${i.quizOk?ic('check','sm'):''} réussir le QCM ${LVN[n]} à 60 % (meilleur : <b>${i.best} %</b>)`:''].filter(Boolean);
  return `<section class="card pad lvbar">${steps}<p>Pour ouvrir l'étape <b>${LVN[next]}</b> : ${todo.join(' et ')}.</p>
    ${i.qs&&!i.quizOk?`<div class="row"><a class="btn primary sm" href="${U.sub(s.id,'qcm')}">${ic('circleCheck','sm')}QCM ${LVN[n]}</a></div>`:''}</section>`}
function ficheView(s){
  const p=sp(s.id),st=lvState(s);
  AFTER.push(()=>{
    $$('[data-read]').forEach(b=>b.onclick=()=>{const i=+b.dataset.read,before=lvState(s).un,set=new Set(p.read);if(set.has(i))set.delete(i);else{set.add(i);bump();giveOnce(s.id,'r'+i,15,'Section lue')}p.read=[...set];saveSoon();lvCheer(s,before);
      const y=window.scrollY;render();window.scrollTo(0,y)});
    if(/^#s\d+$/.test(location.hash)&&!S.scrolled){S.scrolled=true;const t=$(location.hash);if(t)setTimeout(()=>t.scrollIntoView({block:'start'}),30)}
  });
  let num=0;
  const toc=st.lv.map(n=>{const open=st.open(n),secs=s.ford.filter(i=>s.flv[i]===n);if(!secs.length)return '';
    return `<div class="toc-lv${open?'':' locked'}"><span>${n}</span>${LVN[n]}${open?'':ic('lock','sm')}</div>`+secs.map(i=>{const rd=p.read.includes(i);
      return open?`<a href="#s${i+1}" class="${rd?'read':''}"><span class="tick">${rd?ic('check','sm'):''}</span>${esc(s.fiche[i].t)}${rd?'<span class="sr"> (lue)</span>':''}</a>`
        :`<span class="toc-lock"><span class="tick">${ic('lock','sm')}</span>${esc(s.fiche[i].t)}</span>`}).join('')}).join('');
  const body=st.lv.map(n=>{const open=st.open(n),secs=s.ford.filter(i=>s.flv[i]===n);if(!secs.length)return '';
    return `<div class="lv-head${open?'':' locked'}"><span class="lv-num">Étape ${n}</span><h2>${LVN[n]}${open?'':' '+ic('lock')}</h2><p>${LVD[n]}</p></div>`+secs.map(i=>{num++;const f=s.fiche[i],rd=p.read.includes(i);
      return open?`<article class="card pad sec" id="s${i+1}"><h2><span class="num" aria-hidden="true">${pad2(num)} · ${LVN[n]}</span>${esc(f.t)}</h2>${f.h}
        <div class="sec-foot"><button class="btn sm" data-read="${i}" aria-pressed="${rd}">${rd?ic('check','sm')+'Lue':'Marquer comme lue'}</button></div></article>`
        :`<article class="card pad sec sec-locked" id="s${i+1}"><h2><span class="num" aria-hidden="true">${pad2(num)} · ${LVN[n]}</span>${esc(f.t)}</h2><p class="muted">${ic('lock','sm')} Cette section s'ouvre quand l'étape précédente est acquise.</p></article>`}).join('')}).join('');
  return `${lvBanner(s,st)}<div class="fiche">
    <nav class="card toc no-print" aria-label="Sommaire"><div class="small muted" style="padding:4px 8px 8px;font-weight:500">${p.read.filter(i=>i<s.fiche.length).length}/${s.fiche.length} sections lues</div>${toc}</nav>
    <div>${body}
    <div class="card pad row spread no-print" style="margin-top:16px"><span>Section finie ? Vérifiez avec le QCM de votre étape.</span><span class="row"><a class="btn" href="${U.sub(s.id,'cartes')}">${ic('layers','sm')}Cartes</a><a class="btn primary" href="${U.sub(s.id,'qcm')}">${ic('circleCheck','sm')}QCM ${LVN[st.un]}</a></span></div></div>
  </div>`;
}

/* ================= QCM (et moteur des défis) ================= */
let QZ=null;
function startQuiz(list,o){QZ={page:PAGE,list:list.map(q=>({...q,order:shuffle(q.o.map((_,i)=>i))})),i:0,answers:[],picked:new Set(),done:false,ctx:o.ctx,title:o.title||'QCM',lv:o.lv||0,timer:o.timer||0,t0:Date.now(),retry:!!o.retry,duel:o.duel||null,xp0:xpTotal(),parts:[],warned:false}}
/* Défis et partiels blancs : pas de correction ni d'XP avant la fin, sinon la barre d'XP trahirait la réponse. */
const blind=z=>z.ctx==='partiel'||z.ctx==='duel';
function quizView(s){
  const ctx='subject:'+s.id;if(QZ&&QZ.ctx===ctx)return quizBody();
  const st=stats(s),ls=lvState(s),wrong=sp(s.id).wrong.map(id=>QINDEX.get(id)).filter(Boolean),allOpen=ls.un>=ls.top;
  AFTER.push(()=>{$$('[data-lv]').forEach(b=>b.onclick=()=>{const n=+b.dataset.lv;startQuiz(shuffle(s.quiz.filter(q=>q.lvl===n)).slice(0,20),{ctx,lv:n,title:'QCM '+LVN[n]+' · '+s.name});render()});
    $$('[data-n]').forEach(b=>b.onclick=()=>{startQuiz(shuffle(s.quiz).slice(0,+b.dataset.n),{ctx,title:'QCM · '+s.name});render()});
    const w=$('#qWrongS');if(w)w.onclick=()=>{startQuiz(shuffle(wrong),{ctx,title:'Mes erreurs · '+plural(wrong.length,'question'),retry:true});render()}});
  return `<section class="card pad grid">
    <div class="head"><div><h2>Un QCM par étape</h2><p class="muted" style="margin-top:5px">Commencez par les Bases. À 60 %, et une fois les sections de l'étape lues, l'étape suivante s'ouvre. Certaines questions ont <b>plusieurs bonnes réponses</b>, comme au partiel.</p></div>
      ${st.runs?`<span class="badge ${st.best>=80?'ok':'gold'}">Meilleur score ${st.best} %</span>`:''}</div>
    <div class="lvq-list">${ls.lv.map(n=>{const i=ls.info[n],open=ls.open(n);if(!i.qs)return '';
      return `<div class="lvq${open?'':' locked'}${n===ls.un?' cur':''}"><span class="lvq-n">${n}</span><div class="lvq-t"><b>${LVN[n]}</b><span>${plural(Math.min(i.qs,20),'question')}${i.qs>20?' tirées parmi '+i.qs:''} · ${i.best?'meilleur '+i.best+' %':'pas encore fait'}${i.best>=60?' '+ic('check','sm'):''}</span></div>
        ${open?`<button class="btn ${n===ls.un?'primary':''}" data-lv="${n}">${i.best?'Refaire':'Commencer'}</button>`:`<span class="badge">${ic('lock','sm')} Après l'étape ${LVN[n-1]||''}</span>`}</div>`}).join('')}</div>
    <div class="row">${allOpen?[10,20].filter(n=>n<s.quiz.length).map(n=>`<button class="btn" data-n="${n}">Tout mélanger : ${n}</button>`).join('')+`<button class="btn" data-n="${s.quiz.length}">Toutes (${s.quiz.length})</button>`:''}
      ${wrong.length?`<button class="btn xp" id="qWrongS">${ic('rotate','sm')}Refaire mes erreurs (${wrong.length})</button>`:''}</div>
  </section>`;
}
function quizBody(){
  const z=QZ;if(z.done)return quizResult();
  const q=z.list[z.i],multi=q.a.length>1,ans=z.answers[z.i];
  AFTER.push(bindQuiz);
  const showTitle=z.ctx.startsWith('subject:');
  return `<section class="card pad q" aria-labelledby="qText">
    <div class="row spread qhead"><span class="row">${showTitle?`<b class="small" style="font-weight:600">${esc(z.title)}</b>`:''}<span class="badge blue">Question ${z.i+1} / ${z.list.length}</span>${q.src?`<span class="badge gold">${esc(q.src)}</span>`:''}${z.ctx!=='subject:'+q.sid?`<span class="badge">${esc(subj(q.sid).name)}</span>`:''}${z.timer?'<span class="badge timer" id="qTimer" role="timer" aria-live="off"></span>':''}</span>
      <button class="btn ghost sm" id="qQuit">${ic('x','sm')}${z.ctx==='duel'?'Abandonner':'Quitter'}</button></div>
    <div class="progress" role="progressbar" aria-label="Avancement" aria-valuenow="${z.i}" aria-valuemin="0" aria-valuemax="${z.list.length}"><i style="width:${100*z.i/z.list.length}%"></i></div>
    <div class="q-text" id="qText">${esc(q.q)}</div>
    ${q.code?`<pre><code>${esc(q.code)}</code></pre>`:''}
    ${multi?`<div class="hint" id="qHint">Plusieurs réponses possibles : cochez toutes les bonnes puis validez.</div>`:''}
    <div class="opts" role="${multi?'group':'radiogroup'}" aria-labelledby="qText"${multi?' aria-describedby="qHint"':''}>${q.order.map((oi,k)=>{const on=ans?ans.picked.includes(oi):z.picked.has(oi);const cls=ans?(q.a.includes(oi)?'good':(ans.picked.includes(oi)?'wrong':'')):(on?'sel':'');
      return `<button class="opt ${cls}" data-o="${oi}" role="${multi?'checkbox':'radio'}" aria-checked="${on}" ${ans?'aria-disabled="true" disabled':''}><span class="l" aria-hidden="true">${'ABCDEF'[k]}</span><span>${esc(q.o[oi])}</span>${ans&&q.a.includes(oi)?ic('check','mark')+'<span class="sr">(bonne réponse)</span>':ans&&ans.picked.includes(oi)?ic('x','mark')+'<span class="sr">(votre réponse, fausse)</span>':''}</button>`}).join('')}</div>
    ${ans?`<div class="expl ${ans.ok?'ok':'bad'}" role="status"><b>${ans.ok?'Bonne réponse.':'Pas tout à fait.'}</b> ${esc(q.e||'')}</div>
      <div class="row" style="justify-content:flex-end"><span class="muted small">Entrée ↵</span><button class="btn primary" id="qNext">${z.i+1<z.list.length?'Question suivante':'Voir le résultat'}${ic('arrow','sm')}</button></div>`
      :(multi?`<div class="row" style="justify-content:flex-end"><button class="btn primary" id="qValid" ${z.picked.size?'':'disabled'}>Valider</button></div>`:'')}
  </section>`;
}
function bindQuiz(){
  const z=QZ;if(!z||z.done)return;const q=z.list[z.i];
  $('#qQuit').onclick=()=>{
    if(z.ctx==='duel'&&z.duel.mode==='answer'){if(!confirm('Abandonner ce défi ? Il comptera comme perdu.'))return;forfeitDuel(z.duel.c);QZ=null;clearInterval(TT);render();return}
    if(z.answers.length&&!confirm(z.ctx==='duel'?'Abandonner ce défi ? Il ne sera pas envoyé.':'Quitter ? Les réponses données ne seront pas comptées.'))return;QZ=null;clearInterval(TT);render()};
  $$('.opt').forEach(b=>b.onclick=()=>choose(+b.dataset.o));
  const v=$('#qValid');if(v)v.onclick=answer;
  const n=$('#qNext');if(n)n.onclick=nextQ;
  S.onKey=e=>{const k=e.key.toLowerCase();const idx='abcdef'.indexOf(k)>=0?'abcdef'.indexOf(k):'123456'.indexOf(k);
    if(idx>=0&&idx<q.order.length&&!z.answers[z.i]){e.preventDefault();choose(q.order[idx])}
    else if(e.key==='Enter'){e.preventDefault();if(z.answers[z.i])nextQ();else if(z.picked.size&&q.a.length>1)answer()}};
  if(z.timer)tickTimer();
}
function choose(oi){const z=QZ,q=z.list[z.i];if(z.answers[z.i])return;if(q.a.length>1){z.picked.has(oi)?z.picked.delete(oi):z.picked.add(oi);render()}else{z.picked=new Set([oi]);answer()}}
function answer(){const z=QZ,q=z.list[z.i],picked=[...z.picked];const ok=picked.length===q.a.length&&picked.every(p=>q.a.includes(p));z.answers[z.i]={picked,ok};bump();
  if(ok&&!blind(z))addXp(10,'',true);
  if(blind(z)){nextQ();return}render()}
/* Après chaque question, on remonte au début de la carte QCM (et non en haut de la page). */
function nextQ(){const z=QZ;z.i++;z.picked=new Set();if(z.i>=z.list.length)finishQuiz();render();const c=$('.q')||$('.result');if(c){const top=c.getBoundingClientRect().top;if(top<0||top>innerHeight*.35)c.scrollIntoView({block:'start'})}}
let TT=null;
function tickTimer(){clearInterval(TT);if(!QZ||!QZ.timer)return;const upd=()=>{if(!QZ||QZ.done){clearInterval(TT);return}
  const left=Math.max(0,QZ.timer*60-Math.floor((Date.now()-QZ.t0)/1000));const e=$('#qTimer');if(e)e.innerHTML=`${ic('clock','sm')} ${Math.floor(left/60)}:${pad2(left%60)}<span class="sr"> restantes</span>`;
  if(left<=300&&!QZ.warned&&QZ.timer>5){QZ.warned=true;toast('Plus que 5 minutes.')}
  if(left<=0){clearInterval(TT);finishQuiz();render();toast('Temps écoulé : le partiel est terminé.')}};upd();TT=setInterval(upd,1000)}
function finishQuiz(){const z=QZ;if(z.done)return;z.done=true;clearInterval(TT);
  const good=z.answers.filter(a=>a&&a.ok).length,pct=Math.round(100*good/z.list.length);z.score={good,pct};z.time=Math.max(1,Math.round((Date.now()-z.t0)/1000));
  z.list.forEach((q,i)=>{const p=sp(q.sid),w=new Set(p.wrong);(z.answers[i]&&z.answers[i].ok)?w.delete(q.id):w.add(q.id);p.wrong=[...w]});
  if(z.ctx.startsWith('subject:')&&!z.retry){const sid=z.ctx.slice(8),sj=subj(sid),before=sj?lvState(sj).un:0,p=sp(sid);p.quizRuns=(p.quizRuns||0)+1;if(z.list.length>=5)p.quizBest=Math.max(p.quizBest||0,pct);
    if(z.lv&&z.list.length>=3)p.lvBest[z.lv]=Math.max(p.lvBest[z.lv]||0,pct);if(sj)lvCheer(sj,before)}
  const part=(n,l)=>{if(n>0)z.parts.push([n,l])};
  part(10*good,plural(good,'bonne réponse','bonnes réponses'));
  if(blind(z))addXp(10*good,'',true);
  if(z.list.length>=5){addXp(20,'',true);part(20,'série terminée')}
  if(pct===100&&z.list.length>=10){prog()._perfect=true;addXp(50,'',true);part(50,'sans faute')}
  if(z.ctx==='partiel'){const h=glob('_partiels',[]);h.unshift({at:Date.now(),pct,n:z.list.length});h.splice(12);addXp(30,'',true);part(30,'partiel blanc')}
  if(z.ctx==='duel')finishDuel(z);
  saveSoon()}
function finishDuel(z){const d=z.duel,uid=S.user.id,me=myProfile();addXp(30,'',true);z.parts.push([30,'défi joué']);
  if(d.mode==='new'){z.duelRes={state:'sending',opp:d.toName};
    S.api.createChallenge({from:uid,fromName:me.pseudo,to:d.to,toName:d.toName,sid:d.sid,qids:z.list.map(q=>q.id),fromScore:z.score.good,fromTime:z.time})
      .then(()=>{z.duelRes.state='sent';toast('Défi envoyé à '+d.toName);loadSocial(true);if(QZ===z)render()})
      .catch(e=>{z.duelRes.state='error';z.duelRes.err=fr(e).message;if(QZ===z)render()})}
  else{const c=d.c,fake={...c,toScore:z.score.good,toTime:z.time},r=duelOutcome(fake,false);z.duelRes={state:r,opp:c.fromName,oppScore:c.fromScore,oppTime:c.fromTime};
    /* Résultat gardé localement : s'il n'a pas pu être envoyé, il sera renvoyé au prochain chargement (et non compté comme abandon). */
    const R=glob('_duelRes',{});R[c.id]={toScore:z.score.good,toTime:z.time};const rk=Object.keys(R);if(rk.length>50)rk.slice(0,rk.length-50).forEach(k=>delete R[k]);
    if(r==='win'){prog()._duelWins=(prog()._duelWins||0)+1;addXp(70,'',true);z.parts.push([70,'victoire'])}
    S.api.answerChallenge(c.id,{toScore:z.score.good,toTime:z.time}).then(()=>loadSocial(true)).catch(e=>toast('Résultat non enregistré : '+fr(e).message))}}
/* Un défi reçu commencé puis abandonné (ou quitté en fermant la page) compte comme perdu : score 0. */
function forfeitDuel(c,msg){S.forfeit=S.forfeit||{};S.forfeit[c.id]=1;const st=glob('_duelStarted',[]);if(!st.includes(c.id))st.push(c.id);saveSoon();
  return S.api.answerChallenge(c.id,{toScore:0,toTime:9999}).then(()=>{toast(msg||'Défi abandonné : il compte comme perdu.');loadSocial(true)}).catch(e=>{delete S.forfeit[c.id];toast('Abandon non enregistré : '+fr(e).message)})}
function quizResult(){
  const z=QZ,{good,pct}=z.score,mention=pct>=90?'Excellent':pct>=75?'Très bien':pct>=50?'Encore un effort':'À retravailler';
  const wrongQs=z.list.filter((q,i)=>!(z.answers[i]&&z.answers[i].ok));
  const by={};z.list.forEach((q,i)=>{by[q.sid]=by[q.sid]||[0,0];by[q.sid][1]++;if(z.answers[i]&&z.answers[i].ok)by[q.sid][0]++});
  AFTER.push(()=>{$('#qAgain').onclick=()=>{QZ=null;render()};
    const w=$('#qWrong');if(w)w.onclick=()=>{startQuiz(shuffle(wrongQs),{ctx:z.ctx.startsWith('subject:')?z.ctx:'errors',title:'Mes erreurs · '+plural(wrongQs.length,'question'),retry:true});render();const c=$('.q');if(c)c.scrollIntoView({block:'start'})}});
  const dr=z.duelRes,n=z.list.length;
  let headline;
  if(dr&&['win','lose','draw'].includes(dr.state)){
    const lab={win:'Victoire',lose:'Défaite',draw:'Égalité'}[dr.state],col={win:'var(--ok)',lose:'var(--bad)',draw:'var(--xp-ink)'}[dr.state];
    headline=`<div class="score" style="color:${col}">${good} – ${dr.oppScore}</div><h2>${lab} contre ${esc(dr.opp)}</h2><p class="muted">${good}/${n} pour vous en ${z.time} s · ${dr.oppScore}/${n} pour ${esc(dr.opp)} en ${dr.oppTime} s</p>`}
  else{
    headline=`<div class="score" style="color:${pct>=75?'var(--ok)':pct>=50?'var(--xp-ink)':'var(--bad)'}">${pct} %</div><h2>${mention}</h2><p class="muted">${good} bonne${good>1?'s':''} réponse${good>1?'s':''} sur ${n} · ${z.time} s</p>`;
    if(dr){const m={sending:['Envoi du défi…',''],sent:[`Défi envoyé. ${esc(dr.opp)} verra votre score après avoir joué.`,'blue'],error:['Défi non envoyé : '+esc(dr.err||''),'bad']}[dr.state];
      headline+=`<span class="badge ${m[1]}" style="height:auto;padding:7px 12px;white-space:normal">${ic('swords','sm')} ${m[0]}</span>`}}
  const parts=z.parts.length?`<p class="xp-gain">${ic('star','sm')} XP gagnés : ${z.parts.map(([v,l])=>`${esc(l)} <b>+${v}</b>`).join(' · ')}</p>`:'';
  return `<section class="card pad result">
    ${z.ctx.startsWith('subject:')?`<p class="eyebrow">${esc(z.title)}</p>`:''}${headline}${parts}
    <div class="row" style="justify-content:center">${wrongQs.length?`<button class="btn xp" id="qWrong">${ic('rotate','sm')}Refaire mes ${wrongQs.length} erreur${wrongQs.length>1?'s':''}</button>`:''}<button class="btn primary" id="qAgain">${z.ctx==='duel'?'Retour aux défis':z.ctx==='partiel'?'Nouveau partiel blanc':'Nouveau QCM'}</button></div>
    ${Object.keys(by).length>1?`<div class="tbl" style="width:100%;text-align:left"><table><tr><th>Matière</th><th>Score</th></tr>${Object.entries(by).map(([sid,[g,t]])=>`<tr><td>${esc(subj(sid).name)}</td><td><b>${g}/${t}</b> <span class="muted">(${Math.round(100*g/t)} %)</span></td></tr>`).join('')}</table></div>`:''}
    <div class="review"><h3 style="margin-top:8px">Correction détaillée</h3>${z.list.map((q,i)=>{const a=z.answers[i];return `<div class="it">
      <div class="row" style="flex-wrap:nowrap;align-items:flex-start"><span class="badge ${a&&a.ok?'ok':'bad'}">${a&&a.ok?'Juste':'Faux'}</span><b>${esc(q.q)}</b></div>
      <p class="small" style="margin-top:6px">Réponse : <b>${q.a.map(x=>esc(q.o[x])).join(' · ')}</b>${a&&!a.ok&&a.picked.length?` <span class="muted">(vous : ${a.picked.map(x=>esc(q.o[x])).join(' · ')})</span>`:''}${!a?' <span class="muted">(sans réponse)</span>':''}</p>
      ${q.e?`<p class="small muted" style="margin-top:4px">${esc(q.e)}</p>`:''}</div>`}).join('')}</div>
  </section>`;
}

/* ================= Cartes (répétition espacée) ================= */
let FC=null;
function buildDeck(sids,cram){let due=[],fresh=[];
  sids.forEach(sid=>{const s=subj(sid);if(cram){s.cards.forEach((_,i)=>due.push({sid,i}));return}
    dueList(sid).forEach(i=>due.push({sid,i}));newList(sid).forEach(i=>fresh.push({sid,i}))});
  return shuffle(due).concat(shuffle(fresh).slice(0,cram?0:(sids.length>1?10:15)))}
function rate(ok){const it=FC.items[FC.i];const p=sp(it.sid),c=p.srs[it.i]||{b:0};
  if(ok){c.b=Math.min(5,c.b+1);c.due=addDays(dayKey(),INT[c.b])}else{c.b=1;c.due=dayKey();FC.items.push(it);FC.again++}
  p.srs[it.i]=c;FC.i++;FC.flip=false;FC.done++;prog()._cardReviews=(prog()._cardReviews||0)+1;bump();addXp(ok?3:1,'',true);render();$('#flash')&&$('#flash').focus({preventScroll:true})}
const NEXT_LABEL=b=>({1:'revient demain',2:'revient dans 2 jours',3:'revient dans 4 jours',4:'revient dans 8 jours',5:'maîtrisée'}[b]||'nouvelle');
function cardsBody(back){
  const it=FC.items[FC.i];
  if(!it)return `<section class="card pad result"><div class="score" style="color:var(--ok)">${ic('circleCheck','xl')}</div><h2>Session terminée</h2>
    <p class="muted">${plural(FC.done,'carte')} révisée${FC.done>1?'s':''}. Elles reviendront au bon moment : demain, dans 2 jours, 4 jours…</p>
    <div class="row" style="justify-content:center"><button class="btn" id="cCram">Tout revoir quand même</button><a class="btn primary" href="${back}">Terminer</a></div></section>`;
  const s=subj(it.sid),c=s.cards[it.i],st=cardState(it.sid,it.i);
  return `<section class="card pad grid">
    <div class="row spread"><span class="row"><span class="badge blue">${FC.i+1} / ${FC.items.length}</span>${st?`<span class="badge">Déjà vue · ${NEXT_LABEL(st.b)}</span>`:'<span class="badge gold">Nouvelle</span>'}${FC.multi?`<span class="badge">${esc(s.name)}</span>`:''}</span>
      <button class="btn ghost sm" id="cQuit">${ic('x','sm')}Quitter</button></div>
    <div class="card-wrap"><div class="flash ${FC.flip?'flip':''}" id="flash" tabindex="0" role="button" aria-pressed="${FC.flip}" aria-label="${FC.flip?'Carte retournée : réponse affichée':'Retourner la carte'}">
      <div class="face" aria-hidden="${FC.flip}"><small>Question</small><div>${c[0]}</div></div>
      <div class="face back" aria-hidden="${!FC.flip}"><small>Réponse</small><div><p class="muted small" style="margin:0 0 12px">${c[0]}</p>${c[1]}</div></div></div></div>
    <p class="muted small" style="text-align:center" aria-live="polite">${FC.flip?'Vous saviez ? <kbd>1</kbd> à revoir · <kbd>2</kbd> je savais':'Cliquez ou <kbd>Espace</kbd> pour retourner la carte'}</p>
    <div class="row" style="justify-content:center"><button class="btn lg" id="cNo" ${FC.flip?'':'disabled'}>${ic('rotate','sm')}À revoir</button><button class="btn primary lg" id="cYes" ${FC.flip?'':'disabled'}>${ic('check','sm')}Je savais</button></div>
  </section>`;
}
function bindCards(){
  const f=$('#flash');if(f)f.onclick=()=>{FC.flip=!FC.flip;render()};
  const y=$('#cYes');if(y)y.onclick=()=>rate(true);const n=$('#cNo');if(n)n.onclick=()=>rate(false);
  const q=$('#cQuit');if(q)q.onclick=()=>{FC=null;render()};
  const cr=$('#cCram');if(cr)cr.onclick=()=>{FC={...FC,items:buildDeck(FC.sids,true),i:0,flip:false,done:0,again:0};render()};
  S.onKey=e=>{if(!FC||!FC.items[FC.i])return;if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!FC.flip){FC.flip=true;render()}else rate(true)}
    else if(FC.flip&&(e.key==='1'||e.key==='ArrowLeft'))rate(false);else if(FC.flip&&(e.key==='2'||e.key==='ArrowRight'))rate(true)};
}
function boxesHtml(sids){const b=[0,0,0,0,0,0];let fresh=0;sids.forEach(sid=>subj(sid).cards.forEach((_,i)=>{const c=cardState(sid,i);c?b[c.b]++:fresh++}));
  return `<div class="boxes"><div><b>${fresh}</b>jamais vues</div><div><b>${b[1]+b[0]}</b>à revoir demain</div><div><b>${b[2]}</b>dans 2 jours</div><div><b>${b[3]+b[4]}</b>dans 4 à 8 jours</div><div><b>${b[5]}</b>maîtrisées</div></div>`}
function cardsView(s){
  if(FC&&FC.key===s.id){AFTER.push(bindCards);return cardsBody(U.sub(s.id,'cartes'))}
  const due=dueList(s.id).length,nw=newList(s.id).length;
  AFTER.push(()=>{$('#cStart').onclick=()=>{FC={key:s.id,sids:[s.id],items:buildDeck([s.id],false),i:0,flip:false,done:0,again:0};if(!FC.items.length)FC.items=buildDeck([s.id],true);render();$('#flash')&&$('#flash').focus({preventScroll:true})}});
  return `<section class="card pad grid">
    <div><h2>Cartes de révision</h2><p class="muted" style="margin-top:5px">Une carte que vous savez revient de plus en plus tard (1, 2, 4, 8 puis 16 jours) ; une carte ratée revient tout de suite.</p></div>
    ${boxesHtml([s.id])}
    <div class="row"><button class="btn primary lg" id="cStart">${ic('layers','sm')}${due||nw?`Commencer : ${due} à revoir, ${Math.min(nw,15)} nouvelles`:'Tout revoir'}</button><a class="btn lg" href="lexique.html?m=${s.id}">${ic('list','sm')}Voir toutes les cartes</a></div>
  </section>`;
}

/* ================= Exercices ================= */
/* ================= Exercices du Labo DevSecOps (d'après DEVLAB) =================
   Les exercices (assets/data/labs.js) ne s'affichent que dans le Labo, onglet « Exercices » : SQL exécuté dans le
   navigateur (sql.js, MIT, assets/vendor/sqljs) et corrigé en comparant au résultat d'une requête de référence ;
   vraies requêtes vers des API publiques ; questions et JSON corrigés immédiatement. Ils ne touchent pas aux
   matières : leur progression est à part (_labs). L'état (code saisi, derniers résultats) vit en mémoire dans LAB
   pour survivre aux render(). Clé d'un exercice : 'x' + son rang dans GR.labs. */
const LABS=(window.GR&&window.GR.labs)||[];
const LAB={code:{},out:{},api:{},path:{},pick:{}};
/* Le code saisi reste dans ce navigateur (comme les brouillons), par utilisateur. */
const labKey=()=>'gr-labcode-'+(S.user?S.user.id:'');
function labCodes(){if(LAB.loadedFor!==labKey()){LAB.code=store.get(labKey(),{});LAB.loadedFor=labKey()}}
function labSaveCode(id,v){LAB.code[id]=v;clearTimeout(LAB.tSave);LAB.tSave=setTimeout(()=>store.set(labKey(),LAB.code),400)}
const labTasks=l=>l?((l.sql&&l.sql.taches)||(l.api&&l.api.taches)||(l.quiz&&l.quiz.taches)||[]):[];
const labOk=id=>!!glob('_labs',{})[id];
let SQLP=null;
function sqlJs(){
  if(!SQLP)SQLP=new Promise((ok,ko)=>{const sc=document.createElement('script');sc.src='assets/vendor/sqljs/sql-wasm.js?v='+VERSION;
    sc.onload=()=>window.initSqlJs({locateFile:f=>'assets/vendor/sqljs/'+f}).then(ok,ko);sc.onerror=()=>ko(new Error('chargement'));document.head.appendChild(sc)})
    .catch(e=>{SQLP=null;throw e});
  return SQLP}
async function labDb(base){const SQL=await sqlJs(),db=new SQL.Database();db.run('PRAGMA foreign_keys = ON');if(base)db.run(GR.bases[base]);return db}
/* Messages de SQLite traduits pour un débutant. */
function sqlErr(e){const m=String(e&&e.message||e);let r;
  if((r=m.match(/no such table: (\S+)/)))return `La table « ${r[1]} » n'existe pas. Vérifiez son nom (ici : jeux, utilisateurs).`;
  if((r=m.match(/no such column: (\S+)/)))return `La colonne « ${r[1]} » n'existe pas dans cette table.`;
  if((r=m.match(/near "([^"]*)": syntax error/)))return `Erreur de syntaxe près de « ${r[1]} ». Vérifiez les virgules, les apostrophes et l'ordre des mots-clés.`;
  if(/incomplete input/.test(m))return 'La requête est incomplète : une parenthèse ou une apostrophe n\'est pas fermée ?';
  if((r=m.match(/table (\S+) already exists/)))return `La table « ${r[1]} » existe déjà : une seule fois suffit (ou IF NOT EXISTS).`;
  if(/FOREIGN KEY constraint failed/.test(m))return 'La clé étrangère refuse cette valeur : l\'utilisateur indiqué n\'existe pas.';
  return 'SQLite : '+m}
const lastRes=r=>r&&r.length?r[r.length-1]:null;
function resTable(r,max=40){if(!r)return '<p class="small muted">Requête exécutée, aucun tableau à afficher (normal pour CREATE, INSERT, UPDATE ou DELETE).</p>';
  const rows=r.values.slice(0,max);
  return `<div class="tbl lab-tbl"><table><tr>${r.columns.map(c=>`<th>${esc(c)}</th>`).join('')}</tr>${rows.map(v=>`<tr>${v.map(x=>`<td>${x===null?'<i class="muted">NULL</i>':esc(String(x))}</td>`).join('')}</tr>`).join('')}</table></div>
  <p class="small muted">${plural(r.values.length,'ligne')}${r.values.length>max?` (les ${max} premières affichées)`:''}</p>`}
/* Compare deux résultats : colonnes remises dans l'ordre de la référence si les noms correspondent. */
function sameRes(a,b,ordre){
  if(!a||!b)return {ok:false,why:a?'':'Votre requête ne renvoie aucun tableau : il faut un SELECT.'};
  if(a.columns.length!==b.columns.length)return {ok:false,why:`Votre résultat a ${plural(a.columns.length,'colonne')}, le résultat attendu en a ${b.columns.length}.`};
  let va=a.values;const na=a.columns.map(c=>c.toLowerCase()),nb=b.columns.map(c=>c.toLowerCase());
  if(nb.every(c=>na.includes(c))&&new Set(na).size===na.length)va=va.map(row=>nb.map(c=>row[na.indexOf(c)]));
  const key=r=>JSON.stringify(r),A=va.map(key),B=b.values.map(key);
  if(A.length!==B.length)return {ok:false,why:`Vous obtenez ${plural(A.length,'ligne')}, le résultat attendu en a ${B.length}.`};
  if(ordre){if(A.every((x,i)=>x===B[i]))return {ok:true};
    const same=[...A].sort().join()===[...B].sort().join();return {ok:false,why:same?'Les bonnes lignes, mais pas dans le bon ordre : pensez à ORDER BY.':'Le nombre de lignes est bon, mais pas leur contenu.'}}
  return [...A].sort().join('|')===[...B].sort().join('|')?{ok:true}:{ok:false,why:'Le nombre de lignes est bon, mais pas leur contenu : vérifiez la condition WHERE.'}}
async function gradeSql(t,code){
  if(t.kind==='select'){const a=await labDb(t.base),b=await labDb(t.base);let ra;
    try{ra=lastRes(a.exec(code))}catch(e){return {ok:false,why:sqlErr(e)}}
    const r=sameRes(ra,lastRes(b.exec(t.ref)),t.ordre);return {...r,res:ra}}
  if(t.kind==='mutation'){const a=await labDb(t.base),b=await labDb(t.base);
    if(/\b(update|delete)\b/i.test(code)&&!/\bwhere\b/i.test(code))return {ok:false,why:'Attention : UPDATE ou DELETE <b>sans WHERE</b> modifie ou supprime <b>toutes</b> les lignes, sans annulation possible. Ajoutez une condition.'};
    try{a.exec(code)}catch(e){return {ok:false,why:sqlErr(e)}}
    b.exec(t.ref);const ra=lastRes(a.exec(t.verif)),rb=lastRes(b.exec(t.verif)),r=sameRes(ra,rb,true);
    return {ok:r.ok,bravo:'Correct : la table contient exactement ce qui était attendu.',why:r.ok?'':'La table ne contient pas ce qui était attendu après votre requête : vérifiez la valeur et la condition.',res:lastRes(a.exec('SELECT * FROM jeux ORDER BY id'))}}
  if(t.kind==='schema'){const a=await labDb('');try{a.exec(code)}catch(e){return {ok:false,why:sqlErr(e)}}
    const manque=[];
    for(const [tb,cols] of Object.entries(t.tables)){const info=lastRes(a.exec(`PRAGMA table_info(${tb})`));
      if(!info){manque.push(`la table <code>${tb}</code>`);continue}
      const have=info.values.map(v=>String(v[1]).toLowerCase()),pk=info.values.filter(v=>v[5]).map(v=>String(v[1]).toLowerCase());
      cols.filter(c=>!have.includes(c)).forEach(c=>manque.push(`la colonne <code>${tb}.${c}</code>`));
      if(!pk.includes('id'))manque.push(`la clé primaire <code>${tb}.id</code>`)}
    const [tb,col,ref,refCol]=t.fk,fks=lastRes(a.exec(`PRAGMA foreign_key_list(${tb})`));
    if(!(fks&&fks.values.some(v=>String(v[2]).toLowerCase()===ref&&String(v[3]).toLowerCase()===col&&String(v[4]||'id').toLowerCase()===refCol)))
      manque.push(`la clé étrangère <code>FOREIGN KEY (${col}) REFERENCES ${ref}(${refCol})</code>`);
    return manque.length?{ok:false,why:'Il manque '+manque.join(', ')+'.'}:{ok:true,bravo:'Correct : les deux tables, leurs colonnes, les clés primaires et la clé étrangère sont en place.',res:lastRes(a.exec("SELECT name AS tables_creees FROM sqlite_master WHERE type = 'table' ORDER BY name"))}}
  return {ok:false,why:''}}
/* Valider une tâche : enregistrer, et féliciter quand toutes les tâches de l'exercice le sont. */
function labValidate(lab,id){const done=glob('_labs',{});if(done[id])return;done[id]=1;bump();addXp(10,'',true);
  if(labTasks(lab).every(t=>done[t.id])){addXp(30,'Exercice du labo terminé');toast('Exercice terminé : toutes les tâches sont validées !','xp')}
  saveSoon()}
/* ---- API en direct ---- */
function jsonTree(v,d=0){
  if(v===null)return '<span class="jv-n">null</span>';
  if(typeof v==='string')return `<span class="jv-s">"${esc(v.length>140?v.slice(0,140)+'…':v)}"</span>`;
  if(typeof v!=='object')return `<span class="jv-v">${esc(String(v))}</span>`;
  const arr=Array.isArray(v),keys=arr?v.map((_,k)=>k):Object.keys(v),max=arr?8:40,shown=keys.slice(0,max);
  if(!keys.length)return arr?'[]':'{}';
  const items=shown.map(k=>`<li><span class="jv-k">${arr?'['+k+']':esc(k)}</span> : ${jsonTree(v[k],d+1)}</li>`).join('')+(keys.length>max?`<li class="muted">… ${plural(keys.length-max,'autre élément','autres éléments')}</li>`:'');
  return `<details ${d<1?'open':''}><summary>${arr?`liste de ${keys.length}`:`objet (${plural(keys.length,'clé')})`}</summary><ul class="jv">${items}</ul></details>`}
/* Lit un chemin JavaScript (p.sprites.front_default, data["fact"], p.types[0].type.name) sans eval. */
function readPath(obj,path){let s=String(path||'').trim().replace(/^(p|data|rep|reponse|res|r|json|pokemon|poke|cat|obj|resultat)(?=[.[])/i,'');if(s&&!/^[.[]/.test(s))s='.'+s;const re=/^(?:\.([A-Za-z_$][\w$-]*)|\[(\d+)\]|\[["']([^"']+)["']\])/;let cur=obj,m,n=0;
  if(!s)return {ok:false};
  while(s){m=s.match(re);if(!m)return {ok:false};const k=m[1]??(m[2]!==undefined?+m[2]:m[3]);if(cur==null||typeof cur!=='object'||!(k in cur))return {ok:true,found:false};cur=cur[k];s=s.slice(m[0].length);n++}
  return {ok:true,found:true,val:cur}}
async function apiSend(key,lab,url){
  let u;try{u=new URL(url)}catch(e){return {err:'Adresse invalide : elle doit commencer par https://'}}
  if(u.protocol!=='https:'||!lab.api.hotes.includes(u.hostname))return {err:`Ce labo n'autorise que : ${lab.api.hotes.join(', ')} (en https).`};
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),9000),t0=performance.now();
  try{const r=await fetch(u.href,{headers:{Accept:'application/json'},signal:ctl.signal,referrerPolicy:'no-referrer',credentials:'omit'});
    let json=null;try{json=await r.json()}catch(e){}
    return {status:r.status,ok:r.ok,ms:Math.round(performance.now()-t0),json,url:u.href,host:u.hostname,path:u.pathname}}
  catch(e){return {err:e.name==='AbortError'?'Pas de réponse après 9 secondes : l\'API est peut-être indisponible.':'Requête impossible (réseau coupé ou API indisponible).'}}
  finally{clearTimeout(tm)}}
function apiResHtml(r){if(!r)return '<p class="small muted">Envoyez une requête pour voir la réponse.</p>';if(r.err)return `<p class="lab-msg ko">${esc(r.err)}</p>`;
  return `<div class="row lab-status"><span class="badge ${r.ok?'ok':'bad'}">${r.status}</span><code class="small">GET ${esc(r.url)}</code><span class="small muted">${r.ms} ms</span></div>
  <div class="jv-root">${r.json===null?'<p class="small muted">Réponse vide ou pas en JSON.</p>':jsonTree(r.json)}</div>`}
/* ---- Rendu d'un exercice du Labo ---- */
function taskState(id){const ok=labOk(id);return `<span class="badge ${ok?'ok':''}" id="ls-${id}">${ok?ic('check','sm')+'Validé':'À faire'}</span>`}
function sqlTaskHtml(t,n){const code=LAB.code[t.id]??t.code??'';
  if(t.kind==='injection'){const v=LAB.code[t.id]??'';return `<li class="lab-task" data-task="${t.id}"><div class="row spread"><b>${n}. Injection SQL</b>${taskState(t.id)}</div><p class="small">${t.txt}</p>
    <label class="small" for="li-${t.id}">Titre recherché</label><div class="row lab-inline"><input class="input" id="li-${t.id}" data-lab-input="${t.id}" value="${esc(v)}" placeholder="Celeste" autocomplete="off" spellcheck="false"><button class="btn sm" data-lab-inj="${t.id}">${ic('zap','sm')}Rechercher</button></div>
    <div id="lo-${t.id}" class="lab-out">${LAB.out[t.id]||''}</div></li>`}
  return `<li class="lab-task" data-task="${t.id}"><div class="row spread"><b>${n}. ${t.txt}</b>${taskState(t.id)}</div>
    <label class="sr" for="lc-${t.id}">Requête SQL</label><textarea class="lab-ed" id="lc-${t.id}" data-lab-code="${t.id}" spellcheck="false" autocomplete="off" placeholder="SELECT …">${esc(code)}</textarea>
    <div class="row"><button class="btn sm" data-lab-run="${t.id}">${ic('zap','sm')}Exécuter</button><button class="btn primary sm" data-lab-check="${t.id}">${ic('circleCheck','sm')}Vérifier</button></div>
    <div id="lo-${t.id}" class="lab-out">${LAB.out[t.id]||''}</div></li>`}
function apiTaskHtml(t,n){let extra='';
  if(t.kind==='chemin')extra=`<div class="row lab-inline"><label class="sr" for="lp-${t.id}">Chemin</label><input class="input mono" id="lp-${t.id}" data-lab-path="${t.id}" value="${esc(LAB.path[t.id]||'')}" placeholder="p.…" autocomplete="off" spellcheck="false"><button class="btn sm" data-lab-pathgo="${t.id}">${ic('search','sm')}Tester le chemin</button></div>`;
  if(t.kind==='json')extra=`<label class="sr" for="lj-${t.id}">Réponse JSON</label><textarea class="lab-ed" id="lj-${t.id}" data-lab-code="${t.id}" spellcheck="false" autocomplete="off" placeholder='{"prenom": "…", "pokemon": "…"}'>${esc(LAB.code[t.id]||'')}</textarea><div class="row"><button class="btn primary sm" data-lab-json="${t.id}">${ic('circleCheck','sm')}Vérifier</button></div>`;
  if(t.kind==='choix')extra=`<div class="lab-choix" role="radiogroup" aria-label="Réponse">${t.options.map((o,k)=>`<button class="btn sm ${LAB.pick[t.id]===k?(k===t.bonne?'primary':'bad'):''}" data-lab-pick="${t.id}:${k}" aria-pressed="${LAB.pick[t.id]===k}">${esc(o)}</button>`).join('')}</div>`;
  return `<li class="lab-task" data-task="${t.id}"><div class="row spread"><b>${n}. ${t.txt}</b>${taskState(t.id)}</div>${extra}<div id="lo-${t.id}" class="lab-out">${LAB.out[t.id]||''}</div></li>`}
function labHtml(k,lab){
  labCodes();
  const o=LABO_ONGLETS.find(x=>x[0]===lab.outil),suite={sql:'écrire vos propres requêtes sur la base GameShelf',schemas:'voir une requête s\'exécuter étape par étape',api:'envoyer GET, POST, PATCH et DELETE à de vraies API',json:'lire n\'importe quelle réponse JSON'}[lab.outil];
  const plus=o?`<div class="lab-devlab"><span class="small"><b>Pour aller plus loin</b> : ${suite}.</span><button type="button" class="btn sm" data-labo-tab="${o[0]}">${ic(o[1],'sm')}${esc(o[2])}</button></div>`:'';
  const ts=labTasks(lab),done=ts.filter(t=>labOk(t.id)).length,key='x'+k;
  let corps;
  if(lab.sql){corps=`<p class="small muted lab-hint">${lab.sql.taches[0].base?`Base d'exemple <b>GameShelf</b> : tables <code>utilisateurs</code> (3 lignes) et <code>jeux</code> (10 lignes). Chaque exécution repart de cette base : vous ne pouvez rien casser.`:'Base vide : vos <code>CREATE TABLE</code> sont exécutés dans votre navigateur.'} <button class="linkbtn" data-lab-base="${key}">Voir la base</button></p>
    <div id="lb-${key}" class="lab-out">${LAB.out['base-'+key]||''}</div>
    <ol class="lab-tasks">${lab.sql.taches.map((t,n)=>sqlTaskHtml(t,n+1)).join('')}</ol>`}
  else if(lab.quiz){corps=`<ol class="lab-tasks">${lab.quiz.taches.map((t,n)=>apiTaskHtml(t,n+1)).join('')}</ol>`}
  else{const st=LAB.api[key]||{};corps=`<div class="lab-bar"><span class="badge">GET</span><label class="sr" for="lu-${key}">Adresse</label><input class="input mono" id="lu-${key}" data-lab-url="${key}" value="${esc(st.url||lab.api.url)}" autocomplete="off" spellcheck="false"><button class="btn primary sm" data-lab-send="${key}">${ic('send','sm')}Envoyer</button></div>
    <div id="lr-${key}" class="lab-res">${apiResHtml(st.last)}</div>
    <ol class="lab-tasks">${lab.api.taches.map((t,n)=>apiTaskHtml(t,n+1)).join('')}</ol>`}
  return `<div class="lab" data-lab="${key}"><div class="row spread lab-h"><span class="row"><span class="badge gold">${ic('zap','sm')}${lab.sql?'SQLite dans votre navigateur':lab.api?'Vraies requêtes vers l\'API':'Corrigé immédiatement'}</span></span><span class="small" id="lk-${key}"><b>${done}/${ts.length}</b> tâche${ts.length>1?'s':''} validée${done>1?'s':''}</span></div>${corps}${plus}</div>`}
/* ---- Interactions (après chaque render) ---- */
function labFind(id){for(const l of LABS)for(const t of labTasks(l))if(t.id===id)return {l,t};return null}
function labCtx(key){return {lab:LABS[+key.slice(1)]}}
function labOut(id,html){LAB.out[id]=html;const el=document.getElementById('lo-'+id);if(el)el.innerHTML=html}
function labMark(id){const b=document.getElementById('ls-'+id);if(b){b.className='badge ok';b.innerHTML=ic('check','sm')+'Validé'}}
function labKeyOfTask(id){const f=labFind(id);if(!f)return null;return {lab:f.l,t:f.t,key:'x'+LABS.indexOf(f.l)}}
function labWin(id,msg){const c=labKeyOfTask(id);if(!c)return;const was=labOk(id);labValidate(c.lab,id);labMark(id);
  const ts=labTasks(c.lab),n=ts.filter(t=>labOk(t.id)).length,cnt=document.getElementById('lk-'+c.key);if(cnt)cnt.innerHTML=`<b>${n}/${ts.length}</b> tâche${ts.length>1?'s':''} validée${n>1?'s':''}`;if(!was&&labTasks(c.lab).every(t=>labOk(t.id))){const y=scrollY;render();scrollTo(0,y)}return msg}
function bindLabs(){
  $$('[data-lab-code]').forEach(t=>t.oninput=()=>labSaveCode(t.dataset.labCode,t.value));
  $$('[data-lab-code]').forEach(t=>t.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();const b=document.querySelector(`[data-lab-check="${t.dataset.labCode}"]`);if(b)b.click()}});
  const wait='<p class="small muted">Exécution…</p>',boot=e=>`<p class="lab-msg ko">Impossible de charger SQLite dans le navigateur (${esc(e.message||'erreur')}). Rechargez la page.</p>`;
  $$('[data-lab-run]').forEach(b=>b.onclick=async()=>{const id=b.dataset.labRun,{t}=labFind(id),code=LAB.code[id]??$('#lc-'+id).value;labOut(id,wait);
    try{const db=await labDb(t.base);let r;try{r=lastRes(db.exec(code))}catch(e){labOut(id,`<p class="lab-msg ko">${sqlErr(e)}</p>`);return}labOut(id,resTable(r))}catch(e){labOut(id,boot(e))}});
  $$('[data-lab-check]').forEach(b=>b.onclick=async()=>{const id=b.dataset.labCheck,{t}=labFind(id),code=LAB.code[id]??$('#lc-'+id).value;
    if(!code.trim()||code===t.code){labOut(id,'<p class="lab-msg ko">Écrivez votre requête avant de vérifier.</p>');return}labOut(id,wait);
    try{const g=await gradeSql(t,code);labOut(id,`<p class="lab-msg ${g.ok?'ok':'ko'}">${g.ok?ic('circleCheck','sm')+' '+(g.bravo||'Correct : votre résultat est identique au résultat attendu.'):g.why}</p>${g.res?resTable(g.res):''}`);if(g.ok)labWin(id)}catch(e){labOut(id,boot(e))}});
  $$('[data-lab-base]').forEach(b=>b.onclick=async()=>{const key=b.dataset.labBase,el=document.getElementById('lb-'+key);const k='base-'+key;
    if(LAB.out[k]){LAB.out[k]='';el.innerHTML='';return}
    try{const db=await labDb('gameshelf');LAB.out[k]=`<p class="small"><b>utilisateurs</b></p>${resTable(lastRes(db.exec('SELECT * FROM utilisateurs')))}<p class="small"><b>jeux</b></p>${resTable(lastRes(db.exec('SELECT * FROM jeux')))}`;el.innerHTML=LAB.out[k]}catch(e){el.innerHTML=boot(e)}});
  $$('[data-lab-input]').forEach(t=>t.oninput=()=>labSaveCode(t.dataset.labInput,t.value));
  $$('[data-lab-input]').forEach(t=>t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();document.querySelector(`[data-lab-inj="${t.dataset.labInput}"]`).click()}});
  $$('[data-lab-inj]').forEach(b=>b.onclick=async()=>{const id=b.dataset.labInj,v=LAB.code[id]??$('#li-'+id).value;
    const concat=`SELECT id, titre FROM jeux WHERE titre = '${v}'`,param='SELECT id, titre FROM jeux WHERE titre = ?';
    try{const d1=await labDb('gameshelf'),d2=await labDb('gameshelf');let r1,e1='';
      if(v.includes(';'))e1='Le module sqlite3 de Python refuse plusieurs instructions dans un seul execute() : ce « ; » serait bloqué. Essayez sans.';
      else{try{r1=lastRes(d1.exec(concat))||{columns:['id','titre'],values:[]}}catch(e){e1=sqlErr(e)+' La saisie a cassé la requête : c\'est déjà le signe qu\'elle est injectable.'}}
      const r2=lastRes(d2.exec(param,[v]))||{columns:['id','titre'],values:[]};
      const win=r1&&r1.values.length>r2.values.length&&r1.values.length>=10;
      labOut(id,`<div class="grid g2 lab-cmp"><div><p class="small"><b>Requête concaténée</b> (vulnérable)</p><pre><code>${esc(concat)}</code></pre>${e1?`<p class="lab-msg ko">${e1}</p>`:resTable(r1,10)}</div>
        <div><p class="small"><b>Requête paramétrée</b> (sûre) avec <code>(${esc(JSON.stringify(v))},)</code></p><pre><code>${esc(param)}</code></pre>${resTable(r2,10)}</div></div>
        <p class="lab-msg ${win?'ok':''}">${win?ic('circleCheck','sm')+' Injection réussie : la saisie a changé le sens de la requête concaténée et affiche toute la table. La requête paramétrée, elle, cherche littéralement ce texte et ne trouve rien. Toujours des <code>?</code> !':'Indice : fermez l\'apostrophe, puis ajoutez une condition toujours vraie, par exemple <code>\' OR \'1\'=\'1</code>.'}</p>`);
      if(win)labWin(id)}catch(e){labOut(id,boot(e))}});
  $$('[data-lab-url]').forEach(t=>t.oninput=()=>{const k=t.dataset.labUrl;LAB.api[k]={...(LAB.api[k]||{}),url:t.value}});
  $$('[data-lab-url]').forEach(t=>t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();document.querySelector(`[data-lab-send="${t.dataset.labUrl}"]`).click()}});
  $$('[data-lab-send]').forEach(b=>b.onclick=async()=>{const key=b.dataset.labSend,{lab}=labCtx(key),url=$('#lu-'+key).value.trim(),el=document.getElementById('lr-'+key);
    const st=LAB.api[key]=LAB.api[key]||{};st.url=url;b.disabled=true;el.innerHTML='<p class="small muted">Requête envoyée…</p>';
    const r=await apiSend(key,lab,url);b.disabled=false;st.last=r;if(!r.err&&r.ok&&r.json)st['json:'+r.host]=r.json;el.innerHTML=apiResHtml(r);
    for(const t of lab.api.taches)if(t.kind==='statut'&&!r.err&&r.host===t.hote&&r.path.startsWith(t.chemin)&&r.status===t.statut){labOut(t.id,`<p class="lab-msg ok">${ic('circleCheck','sm')} Code ${r.status} obtenu.${t.bravo?' '+t.bravo:''}</p>`);labWin(t.id)}});
  $$('[data-lab-path]').forEach(t=>t.oninput=()=>{LAB.path[t.dataset.labPath]=t.value});
  $$('[data-lab-path]').forEach(t=>t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();document.querySelector(`[data-lab-pathgo="${t.dataset.labPath}"]`).click()}});
  $$('[data-lab-pathgo]').forEach(b=>b.onclick=()=>{const id=b.dataset.labPathgo,c=labKeyOfTask(id),t=c.t,key=c.key,st=LAB.api[key]||{},json=st['json:'+t.source],path=LAB.path[id]??$('#lp-'+id).value;
    if(!json){labOut(id,`<p class="lab-msg ko">Envoyez d'abord une requête réussie (200) vers ${esc(t.source)}.</p>`);return}
    const r=readPath(json,path);if(!r.ok){labOut(id,'<p class="lab-msg ko">Chemin illisible : utilisez des points et des crochets, par exemple <code>p.sprites.front_default</code> ou <code>p.types[0]</code>.</p>');return}
    if(!r.found){labOut(id,'<p class="lab-msg ko">Ce chemin n\'existe pas dans la réponse : regardez le nom exact des champs dans l\'arbre ci-dessus (attention aux listes : [0]).</p>');return}
    const att=readPath(json,'p.'+t.attendu),good=att.found&&JSON.stringify(att.val)===JSON.stringify(r.val);
    const val=typeof r.val==='object'&&r.val!==null?'<span class="muted">(un objet ou une liste)</span>':`<code>${esc(String(r.val))}</code>`;
    const img=good&&t.apercu==='image'&&/^https:\/\/raw\.githubusercontent\.com\//.test(String(r.val))?`<img class="lab-sprite" src="${esc(r.val)}" alt="Sprite du Pokémon" width="96" height="96">`:'';
    labOut(id,`<p class="lab-msg ${good?'ok':'ko'}">${good?ic('circleCheck','sm')+' Bon chemin. Valeur : ':'Ce chemin existe mais ne donne pas ce qui est demandé. Valeur : '}${val}</p>${img}`);if(good)labWin(id)});
  $$('[data-lab-json]').forEach(b=>b.onclick=()=>{const id=b.dataset.labJson,{t}=labFind(id),txt=(LAB.code[id]??$('#lj-'+id).value).trim();let v;
    if(!txt){labOut(id,'<p class="lab-msg ko">Collez d\'abord la réponse de votre route.</p>');return}
    try{v=JSON.parse(txt)}catch(e){labOut(id,'<p class="lab-msg ko">Ce n\'est pas du JSON valide. Votre route doit renvoyer <code>jsonify(...)</code>, et vous devez coller exactement ce qu\'affiche le navigateur.</p>');return}
    const objOk=o=>o&&typeof o==='object'&&!Array.isArray(o)&&t.cles.every(k=>typeof o[k]==='string'&&o[k].trim());
    let ok,why;if(t.liste){ok=Array.isArray(v)&&v.length>=t.liste&&v.every(objOk);why=Array.isArray(v)?`Il faut au moins ${t.liste} éléments, chacun avec ${t.cles.map(k=>'<code>'+k+'</code>').join(', ')} (texte non vide).`:'La réponse doit être une <b>liste</b> JSON : <code>[ {...}, {...} ]</code>.'}
    else{ok=objOk(v);why=`Il manque ${t.cles.filter(k=>!(v&&typeof v[k]==='string'&&v[k].trim())).map(k=>'<code>'+k+'</code>').join(', ')||'un objet JSON'} (texte non vide).`}
    labOut(id,`<p class="lab-msg ${ok?'ok':'ko'}">${ok?ic('circleCheck','sm')+' Votre route renvoie un JSON correct : <code>'+esc(JSON.stringify(v).slice(0,140))+'</code>':why}</p>`);if(ok)labWin(id)});
  $$('[data-lab-pick]').forEach(b=>b.onclick=()=>{const [id,k]=b.dataset.labPick.split(':'),{t}=labFind(id);LAB.pick[id]=+k;
    const good=+k===t.bonne;$$(`[data-lab-pick^="${id}:"]`).forEach(x=>{const kk=+x.dataset.labPick.split(':')[1];x.className='btn sm'+(kk===+k?(good?' primary':' bad'):'');x.setAttribute('aria-pressed',String(kk===+k))});
    labOut(id,`<p class="lab-msg ${good?'ok':'ko'}">${good?ic('circleCheck','sm')+' '+(t.bravo||'Exact.'):(t.aide||'Pas tout à fait, réessayez.')}</p>`);if(good)labWin(id)});
}
function exosView(s){
  const p=sp(s.id);
  AFTER.push(()=>{$$('[data-exo]').forEach(b=>b.onclick=()=>{const i=+b.dataset.exo,set=new Set(p.exos);if(set.has(i))set.delete(i);else{set.add(i);bump();giveOnce(s.id,'e'+i,40,'Exercice réussi')}p.exos=[...set];saveSoon();const y=scrollY;render();scrollTo(0,y)});
    $$('textarea[data-draft]').forEach(t=>{const k='gr-draft-'+S.user.id+'-'+t.dataset.draft;t.value=store.get(k,'');t.oninput=()=>store.set(k,t.value)})});
  return `<section class="card pad-sm tip" style="margin:0">${ic('pencil','sm')} Rédigez votre réponse (elle reste dans ce navigateur), <b>puis</b> ouvrez le corrigé pour comparer.</section>
  ${(()=>{const ls=lvState(s);let en=0;return s.exos.map((x,i)=>i).sort((a,b)=>s.elv[a]-s.elv[b]||a-b).map(i=>{const x=s.exos[i],n=s.elv[i];if(!ls.open(n))return `<section class="card pad exo sec-locked"><div class="row spread"><h3>${esc(x.t)}</h3><span class="badge">${ic('lock','sm')} ${LVN[n]}</span></div><p class="muted">S'ouvre quand l'étape ${LVN[n-1]} est acquise (sections lues et QCM à 60 %).</p></section>`;return `<section class="card pad exo">
    <div class="row spread"><h3><span class="num" aria-hidden="true">${pad2(++en)}</span>${esc(x.t)}</h3><span class="row"><span class="badge lvb lv${n}">${LVN[n]}</span>${x.src?`<span class="badge gold">${esc(x.src)}</span>`:''}${x.pts?`<span class="badge">${esc(x.pts)}</span>`:''}${p.exos.includes(i)?'<span class="badge ok">Réussi</span>':''}</span></div>
    <div>${x.q}</div>
    <label class="sr" for="draft-${i}">Votre réponse à l'exercice ${i+1}</label><textarea id="draft-${i}" data-draft="${s.id}-${i}" placeholder="Votre réponse…"></textarea>
    <details><summary>Voir le corrigé</summary><div class="sec">${x.r}</div>
      <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn sm" data-exo="${i}" aria-pressed="${p.exos.includes(i)}">${p.exos.includes(i)?ic('check','sm')+'Réussi (annuler)':'J\'avais trouvé sans le corrigé'}</button></div></details>
  </section>`}).join('')})()}`;
}

/* ================= Défis entre étudiants ================= */
let DF={to:'',sid:'all',n:10};
function pageDuels(pre){
  if(QZ){const ans=QZ.duel&&QZ.duel.mode==='answer';
    return crumbs([['Accueil','index.html'],['Défis','defis.html'],[QZ.title,'']])+`<section class="head"><div><h1>${esc(QZ.title)}</h1>${QZ.done?'':`<p class="muted" style="margin-top:5px">Correction à la fin. Le temps départage les égalités.${ans?' <b>Une seule tentative</b> : quitter la page compte comme une défaite.':''}</p>`}</div></section>`+quizBody()}
  loadSocial();
  const uid=S.user.id,so=S.soc,me=myProfile(),players=playersList();
  if(pre&&players.some(p=>p.id===pre))DF.to=pre;
  if(DF.to&&!players.some(p=>p.id===DF.to))DF.to='';
  const all=so.chals||[],inc=all.filter(c=>c.to===uid&&c.status==='pending'&&!(S.forfeit||{})[c.id]),sent=all.filter(c=>c.from===uid&&c.status==='pending'),
    done=all.filter(c=>c.status==='done').sort((a,b)=>(b.done||b.created)-(a.done||a.created)).slice(0,20);
  const wins=prog()._duelWins||0,played=done.length;
  S.title='Défis';
  AFTER.push(()=>{const t=$('#dTo'),s=$('#dSid');if(t)t.onchange=e=>DF.to=e.target.value;if(s)s.onchange=e=>DF.sid=e.target.value;
    const go=$('#dGo');if(go)go.onclick=()=>{if(!DF.to){toast('Choisissez un adversaire.');$('#dTo').focus();return}const opp=players.find(p=>p.id===DF.to);
      const pool=DF.sid==='all'?SUBJECTS.flatMap(x=>x.quiz):subj(DF.sid).quiz;
      startQuiz(shuffle(pool).slice(0,DF.n),{ctx:'duel',title:'Défi contre '+opp.pseudo,duel:{mode:'new',to:opp.id,toName:opp.pseudo,sid:DF.sid}});render();scrollTo(0,0)};
    $$('[data-play]').forEach(b=>b.onclick=()=>{const c=inc.find(x=>x.id===b.dataset.play);if(!c)return;const list=c.qids.map(id=>QINDEX.get(id)).filter(Boolean);
      if(!list.length){toast('Ces questions n\'existent plus.');return}
      /* Le défi est marqué « commencé » tout de suite : s'il n'est pas terminé, il comptera comme perdu (pas de seconde tentative). */
      const st=glob('_duelStarted',[]);if(!st.includes(c.id))st.push(c.id);if(st.length>100)st.splice(0,st.length-100);saveNow();
      startQuiz(list,{ctx:'duel',title:'Défi de '+c.fromName,duel:{mode:'answer',c}});render();scrollTo(0,0)});
    $$('[data-del]').forEach(b=>b.onclick=async()=>{if(!confirm(b.dataset.msg))return;try{await S.api.deleteChallenge(b.dataset.del);loadSocial(true)}catch(e){toast(fr(e).message)}})});
  const card=(c,kind)=>{const meFrom=c.from===uid,opp=S.players[meFrom?c.to:c.from]||{id:meFrom?c.to:c.from,pseudo:meFrom?c.toName:c.fromName},n=c.qids.length,sname=c.sid==='all'?'Toutes matières':(subj(c.sid)||{name:'?'}).name;
    let mid,foot;
    if(kind==='inc'){mid=`<div class="vs">? – ?<small>${n} questions</small></div>`;foot=`<span class="small muted">${esc(sname)} · reçu ${ago(c.created)} · une seule tentative, score adverse caché jusqu'à la fin</span><span class="row"><button class="btn ghost sm" data-del="${c.id}" data-msg="Refuser ce défi ?">Refuser</button><button class="btn primary sm" data-play="${c.id}">${ic('swords','sm')}Relever le défi</button></span>`}
    else if(kind==='sent'){mid=`<div class="vs">${c.fromScore} – ?<small>en attente</small></div>`;foot=`<span class="small muted">${esc(sname)} · envoyé ${ago(c.created)} · ${esc(opp.pseudo)} n'a pas encore joué</span><button class="btn ghost sm" data-del="${c.id}" data-msg="Annuler ce défi ?">Annuler</button>`}
    else{const r=duelOutcome(c,meFrom),a=meFrom?c.fromScore:c.toScore,b=meFrom?c.toScore:c.fromScore,ff=(meFrom?c.toTime:c.fromTime)===9999||(meFrom?c.fromTime:c.toTime)===9999;
      mid=`<div class="vs" style="color:${r==='win'?'var(--ok)':r==='lose'?'var(--bad)':'var(--xp-ink)'}">${a} – ${b}<small>${r==='win'?'Victoire':r==='lose'?'Défaite':'Égalité'}</small></div>`;
      foot=`<span class="small muted">${esc(sname)} · ${ago(c.done||c.created)} · ${ff?'abandon':`${meFrom?c.fromTime:c.toTime} s contre ${meFrom?c.toTime:c.fromTime} s`}</span><a class="btn sm" href="${U.duels(opp.id)}">Revanche</a>`}
    return `<div class="card"><div class="duel"><div class="side-p">${avatar(me,40)}<div style="min-width:0"><b>Vous</b><span>Niv. ${levelOf(me.xp).n}</span></div></div>${mid}
      <a class="side-p r" href="${U.player(opp.id)}" style="text-decoration:none;color:inherit"><div style="min-width:0"><b>${esc(opp.pseudo)}</b><span>${opp.xp!=null?'Niv. '+levelOf(opp.xp).n:'Joueur'}</span></div>${avatar(opp,40)}</a></div><div class="duel-foot">${foot}</div></div>`};
  const launch=`<section class="card pad grid" style="gap:14px"><div><h2>Lancer un défi</h2><p class="muted small" style="margin-top:4px">10 questions · correction à la fin · le temps départage les égalités. Votre adversaire reçoit exactement les mêmes questions.</p></div>
    ${players.length?`<div class="row" style="align-items:flex-end;gap:12px">
      <div class="field" style="flex:1;min-width:200px"><label for="dTo">Adversaire</label><select class="select" id="dTo"><option value="">Choisir un étudiant…</option>${players.map(p=>`<option value="${esc(p.id)}" ${DF.to===p.id?'selected':''}>${esc(p.pseudo)}${p.staff?' · Pédagogie':''}${p.group?' · '+esc(p.group):''} · niv. ${levelOf(p.xp).n}</option>`).join('')}</select></div>
      <div class="field" style="flex:1;min-width:200px"><label for="dSid">Matière</label><select class="select" id="dSid"><option value="all">Toutes les matières</option>${SUBJECTS.map(s=>`<option value="${s.id}" ${DF.sid===s.id?'selected':''}>${esc(s.name)}</option>`).join('')}</select></div>
      <button class="btn ${inc.length?'':'primary'} lg" id="dGo">${ic('swords','sm')}Jouer et envoyer</button></div>`
      :`<p class="muted">${so.top==null?'Chargement des joueurs…':'Aucun autre étudiant inscrit pour l\'instant. Partagez le site avec votre promo.'}</p>`}
  </section>`;
  return crumbs([['Accueil','index.html'],['Défis','']])+`<section class="head"><div><h1>Défis</h1><p class="lede">Affrontez un camarade sur une série de questions tirée au hasard. Meilleur score gagne ; à égalité, le plus rapide l'emporte.</p></div>
    <div class="row"><span class="badge xp">${ic('trophy','sm')} ${plural(wins,'victoire')}</span><span class="badge">${plural(played,'défi terminé','défis terminés')}</span></div></section>
  ${inc.length?`<section class="grid"><div class="section-h"><h2>À relever <span class="badge blue">${inc.length}</span></h2></div>${inc.map(c=>card(c,'inc')).join('')}</section>`:''}
  ${launch}
  ${sent.length?`<section class="grid"><div class="section-h"><h2>En attente de réponse</h2></div>${sent.map(c=>card(c,'sent')).join('')}</section>`:''}
  <section class="grid"><div class="section-h"><h2>Historique</h2></div>${done.length?done.map(c=>card(c,'done')).join(''):`<div class="card empty">Aucun défi terminé pour l'instant.</div>`}</section>`;
}

/* ================= Classement et joueurs ================= */
function pageLeaderboard(){
  loadSocial();
  const so=S.soc,me=myProfile(),list=freshTop().filter(p=>!p.hidden||p.id===me.id);
  const pod=[list[1],list[0],list[2]];
  S.title='Classement';
  return crumbs([['Accueil','index.html'],['Classement','']])+`<section class="head"><div><h1>Classement</h1><p class="lede">Les XP s'obtiennent en révisant : bonnes réponses, cartes, cours lus, exercices, entraînements et défis.</p></div>
    <div class="row"><span class="badge blue">${ic('users','sm')} ${so.count!=null?plural(so.count,'étudiant inscrit','étudiants inscrits'):'…'}</span>${me.staff?staffTag(me)+'<span class="badge">Hors classement</span>':so.count>1?`<span class="badge xp">${ic('trophy','sm')} Votre rang : ${so.rank?'#'+so.rank:'—'}</span>`:''}</div></section>
  ${list.length?`${list.length>=3?`<section class="card pad podium-card"><div class="podium">${pod.map((p,i)=>{if(!p)return '<div></div>';const rk=[2,1,3][i];return `<a class="p${rk}" href="${U.player(p.id)}">${rk===1?`<span class="crown">${ic('crown','lg')}</span>`:''}${ringAv(p,rk===1?78:62)}<span class="nm">${esc(p.pseudo)}</span><span class="badge xp">${fmt(p.xp)} XP</span><div class="step" aria-label="Rang ${rk}">${rk}</div></a>`}).join('')}</div></section>`:''}
  <section class="card lb" aria-label="Classement complet">${list.map((p,i)=>`<div class="lb-row ${p.id===me.id?'mine':''}"><span class="rk">${i+1}</span>
    <span class="who">${avatar(p,38)}<span style="min-width:0"><a class="nm" href="${p.id===me.id?'profil.html':U.player(p.id)}">${esc(p.pseudo)}${p.id===me.id?' (vous)':''}</a><span>Niv. ${levelOf(p.xp).n} · ${esc(levelOf(p.xp).title)}${p.group?' · '+esc(p.group):''}</span></span></span>
    <span class="xpv">${fmt(p.xp)} XP</span>${p.id!==me.id?`<a class="act btn sm" href="${U.duels(p.id)}" aria-label="Défier ${esc(p.pseudo)}">${ic('swords','sm')}Défier</a>`:'<span class="act"></span>'}</div>`).join('')}</section>
  ${list.length<2&&so.top!=null?`<section class="card pad-sm muted small">Vous êtes seul pour l'instant. Partagez le site avec votre promo pour vous mesurer à elle.</section>`:''}`
  :`<section class="card empty">${so.top==null?'Chargement du classement…':'Personne dans le classement pour l\'instant.'}</section>`}`;
}
function pagePlayer(id){
  const me=myProfile();if(!id)return notFound('Aucun joueur indiqué.');if(id===me.id){location.replace('profil.html');return ''}
  let p=S.players[id];
  if(!p){S.api.getProfile(id).then(x=>{S.players[id]=x||{id,pseudo:'Joueur introuvable',xp:0,missing:true};render()}).catch(()=>{S.players[id]={id,pseudo:'Joueur introuvable',xp:0,missing:true};render()});
    return `<section class="card empty"><div class="spin" style="margin:0 auto" role="status" aria-label="Chargement"></div></section>`}
  if(p.missing)return `<section class="card pad"><h1>Joueur introuvable</h1><p style="margin-top:8px"><a href="classement.html">Retour au classement</a></p></section>`;
  const L=levelOf(p.xp),earned=new Set(p.badges||[]);
  S.title=p.pseudo;
  /* Bilan des défis contre ce joueur. */
  const vs=(S.soc.chals||[]).filter(c=>c.status==='done'&&(c.from===p.id||c.to===p.id));let w=0,l=0;vs.forEach(c=>{const r=duelOutcome(c,c.from===me.id);if(r==='win')w++;else if(r==='lose')l++});
  return crumbs([['Accueil','index.html'],['Classement','classement.html'],[p.pseudo,'']])+`<section class="card pad grid" style="gap:20px"><div class="profile-head">${ringAv(p,104)}<div style="min-width:0;flex:1"><p class="eyebrow">${esc(L.title)}</p><h1>${esc(p.pseudo)}</h1>${p.staff?`<p style="margin-top:6px">${staffTag(p)}</p>`:''}
    <p class="muted" style="margin-top:4px">${[p.group,p.bio].filter(Boolean).map(esc).join(' · ')||(p.staff?'Équipe pédagogique':'Étudiant GCS1')}</p>
    <div class="stat-row" style="margin-top:14px"><div><b>${L.n}</b><span>niveau</span></div><div><b>${fmt(p.xp)}</b><span>XP</span></div><div><b>${p.streak||0}</b><span>jours de série</span></div><div><b>${earned.size}</b><span>badges</span></div>${vs.length?`<div><b>${w} – ${l}</b><span>vos victoires – défaites</span></div>`:''}</div></div>
    <a class="btn primary lg" href="${U.duels(p.id)}">${ic('swords','sm')}Défier ${esc(p.pseudo)}</a></div></section>
  <section class="card pad grid"><h2>Badges</h2>${badgesHtml(earned)}</section>`;
}
function badgesHtml(earned){return `<div class="badges">${BADGES.map(b=>`<div class="bdg ${earned.has(b[0])?'':'locked'}"><span class="bi">${ic(b[3],'lg')}</span><b>${esc(b[1])}</b><span>${esc(b[2])}</span>${earned.has(b[0])?'':'<span class="sr">(non obtenu)</span>'}</div>`).join('')}</div>`}

/* ================= Profil ================= */
async function processPhoto(file){
  if(!file||!/^image\/(jpeg|png|webp|gif)$/.test(file.type))throw new Error('Choisissez une image JPEG, PNG ou WebP.');
  if(file.size>10e6)throw new Error('Image trop lourde (10 Mo maximum).');
  const url=URL.createObjectURL(file);
  try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('Image illisible.'));i.src=url});
    const N=192,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');const m=Math.min(img.naturalWidth,img.naturalHeight);
    x.drawImage(img,(img.naturalWidth-m)/2,(img.naturalHeight-m)/2,m,m,0,0,N,N);
    let d=c.toDataURL('image/webp',.82);if(!d.startsWith('data:image/webp'))d=c.toDataURL('image/jpeg',.85);if(d.length>110000)d=c.toDataURL('image/jpeg',.6);
    if(d.length>118000)throw new Error('Image trop détaillée, essayez-en une autre.');return d}
  finally{URL.revokeObjectURL(url)}}
const XP_RULES=[['Bonne réponse (QCM, défi, partiel blanc)','+10'],['Série de 5 questions ou plus terminée','+20'],['Sans faute sur 10 questions ou plus','+50'],['Section de cours lue (une fois)','+15'],['Carte révisée','+3 si vous saviez, +1 sinon'],['Exercice trouvé sans le corrigé (une fois)','+40'],['Bonne réponse en entraînement','+5'],['Partiel blanc terminé','+30'],['Défi joué','+30'],['Défi gagné','+70 en plus'],['Première révision du jour','+10 par jour de série (70 max.)']];
function activityHtml(){const act=glob('_act',{}),days=[...Array(28)].map((_,i)=>addDays(dayKey(),i-27)),max=Math.max(5,...days.map(d=>act[d]||0)),tot=days.reduce((n,d)=>n+(act[d]||0),0);
  const all=SUBJECTS.map(stats),avg=all.length?Math.round(all.reduce((a,b)=>a+b.pct,0)/all.length):0;
  return `<section class="grid g2"><div class="card tile"><div class="row spread"><div class="t-h">${tic('activity')}Activité sur 4 semaines</div><span class="badge">${plural(tot,'action')}</span></div>
    <div class="chart c28" role="img" aria-label="Activité des 28 derniers jours : ${plural(tot,'action')}">${days.map(d=>`<i class="${act[d]?'':'z'}" style="height:${Math.max(5,Math.round(100*(act[d]||0)/max))}%" title="${new Date(d+'T12:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'})} : ${act[d]||0}"></i>`).join('')}</div></div>
    <div class="card tile"><div class="t-h">${tic('target')}Maîtrise globale</div><div class="row" style="gap:14px;flex-wrap:nowrap"><span class="pring" style="--p:${avg};--c:var(--ok)" aria-label="Maîtrise ${avg} %"><span>${avg}%</span></span><p class="small muted">Moyenne des matières : meilleur QCM (40 %), cartes sues (30 %), exercices (15 %) et cours lus (15 %).</p></div></div></section>`}
function pageProfile(){
  const me=myProfile(),L=levelOf(me.xp),earned=new Set(earnedBadges()),set=glob('_settings',{}),so=S.soc;
  AFTER.push(()=>{
    const file=$('#pPhoto');file.onchange=async()=>{const f=file.files[0];if(!f)return;try{const d=await processPhoto(f);S.me.avatar=d;saveSoon();toast('Photo mise à jour.');render()}catch(e){toast(e.message)}};
    const rm=$('#pRm');if(rm)rm.onclick=()=>{S.me.avatar='';saveSoon();render()};
    $('#pForm').onsubmit=async e=>{e.preventDefault();const n=$('#pName').value.trim();
      if(!PSEUDO_RE.test(n)){toast(PSEUDO_MSG);$('#pName').setAttribute('aria-invalid','true');$('#pName').focus();return}
      Object.assign(S.me,{pseudo:n,group:$('#pGroup').value.trim().slice(0,20),bio:$('#pBio').value.trim().slice(0,80),hidden:!$('#pShow').checked});
      try{await S.api.setName(n)}catch(_){} await saveNow();loadSocial(true);toast('Profil enregistré.');render()};
    $('#pBio').oninput=e=>$('#pBioN').textContent=e.target.value.length;
    $('#aOut').onclick=async()=>{QZ=null;FC=null;S.loggingOut=true;await S.api.signOut()};
    $('#examDate').onchange=e=>{set.examDate=e.target.value||null;if(!set.examDate)delete set.examDate;saveSoon();toast(set.examDate?'Date des partiels enregistrée.':'Date effacée.')};
    if(location.hash==='#examDate'&&!S.scrolled){S.scrolled=true;const d=$('#examDate');d.scrollIntoView({block:'center'});d.focus({preventScroll:true})}
    $('#aReset').onclick=()=>{if(confirm('Effacer votre progression (QCM, cartes, exercices, série) ? Vos XP et badges sont conservés. Action définitive.')){const keep={_xp:prog()._xp,_duelWins:prog()._duelWins,_duelsSeen:prog()._duelsSeen,_bestStreak:prog()._bestStreak,_perfect:prog()._perfect,_cardReviews:prog()._cardReviews};S.data.progress=keep;saveSoon();FC=null;QZ=null;toast('Progression effacée.');render()}};
    const pw=$('#aPw');if(pw)pw.onclick=async()=>{try{await S.api.reset(S.user.email);toast('Lien envoyé à '+S.user.email)}catch(e){toast(fr(e).message)}};
    $('#aDel').onclick=async()=>{if(!confirm('Supprimer définitivement votre compte, votre profil et votre progression ?'))return;try{await S.api.remove(S.user.id);toast('Compte supprimé.')}catch(e){toast(e.code==='auth/requires-recent-login'?'Par sécurité, déconnectez-vous puis reconnectez-vous avant de supprimer le compte.':fr(e).message)}}});
  return crumbs([['Accueil','index.html'],['Mon profil','']])+`<section class="card pad grid subj-head" style="gap:20px;--c:#2563eb"><div class="profile-head">${ringAv(me,104)}<div style="min-width:0;flex:1"><p class="eyebrow">${esc(L.title)}</p><h1>${esc(me.pseudo)}</h1>${me.staff?`<p style="margin-top:6px">${staffTag(me)} <span class="small muted">hors classement</span></p>`:''}
    <p class="muted" style="margin-top:4px">${esc(S.user.email)}${me.group?' · '+esc(me.group):''}</p>
    <div class="xpbar" style="margin-top:14px;max-width:420px"><i style="width:${L.pct}%"></i></div><p class="small muted" style="margin-top:6px">${fmt(me.xp)} XP · ${fmt(L.left)} XP avant le niveau ${L.n+1}</p>
    <div class="stat-row" style="margin-top:14px"><div><b>${L.n}</b><span>niveau</span></div>${me.staff?'':`<div><b>${so.rank?'#'+so.rank:'—'}</b><span>rang${so.count?' / '+so.count:''}</span></div>`}<div><b>${streak()}</b><span>jours de série</span></div><div><b>${earned.size}/${BADGES.length}</b><span>badges</span></div><div><b>${prog()._duelWins||0}</b><span>défis gagnés</span></div></div></div></div></section>
  <section class="grid g2">
    <form class="card pad grid" id="pForm" style="gap:16px"><h2>Mon profil</h2>
      <div class="photo-edit">${avatar(me,72)}<div class="grid" style="gap:8px"><input type="file" id="pPhoto" accept="image/jpeg,image/png,image/webp" class="sr file-in"><label class="btn" for="pPhoto" style="cursor:pointer">${ic('camera','sm')}${okPhoto(me.avatar)?'Changer la photo':'Ajouter une photo'}</label>
        ${okPhoto(me.avatar)?`<button type="button" class="btn ghost sm danger" id="pRm">${ic('trash','sm')}Retirer</button>`:''}<span class="hint2 small muted">Recadrée en carré 192 px, visible par les étudiants connectés.</span></div></div>
      <div class="field"><label for="pName">Pseudo</label><input class="input" id="pName" value="${esc(me.pseudo)}" maxlength="24" required aria-describedby="pNameH"><span class="hint2" id="pNameH">Visible dans le classement et les défis.</span></div>
      <div class="field"><label for="pGroup">Groupe</label><input class="input" id="pGroup" value="${esc(me.group)}" maxlength="20" placeholder="ex. B1-4"></div>
      <div class="field"><label for="pBio">Bio <span class="muted small">(<span id="pBioN">${me.bio.length}</span>/80)</span></label><input class="input" id="pBio" value="${esc(me.bio)}" maxlength="80" placeholder="ex. Team blue, fan de Wazuh"></div>
      <label class="switch"><input type="checkbox" id="pShow" ${me.hidden?'':'checked'}> Apparaître dans le classement et pouvoir être défié</label>
      <div class="row" style="justify-content:flex-end"><button class="btn primary" type="submit">Enregistrer</button></div></form>
    <div class="card pad grid" style="gap:16px;align-content:start"><h2>Réglages</h2>
      <div class="field"><label for="examDate">${ic('calendar','sm')} Date des partiels</label><input class="input" type="date" id="examDate" value="${esc(set.examDate||'')}" style="max-width:220px"><span class="hint2">Affiche un compte à rebours sur le tableau de bord.</span></div>
      <div class="row">${S.api.mode==='firebase'?`<button class="btn" id="aPw">Changer de mot de passe</button>`:''}<button class="btn" id="aOut">${ic('logout','sm')}Se déconnecter</button></div>
      <div style="border-top:1px solid var(--border);padding-top:14px" class="row"><button class="btn" id="aReset">${ic('rotate','sm')}Effacer ma progression</button><button class="btn danger" id="aDel">${ic('trash','sm')}Supprimer mon compte</button></div></div>
  </section>
  <section class="card pad grid"><div class="row spread"><h2>Badges</h2><span class="badge xp">${earned.size}/${BADGES.length}</span></div>${badgesHtml(earned)}</section>
  ${activityHtml()}
  <section class="card pad"><h2>Progression par matière</h2>
    <div class="tbl"><table><tr><th>Matière</th><th>Cours lus</th><th>Meilleur QCM</th><th>Cartes maîtrisées</th><th>Exercices</th><th>Erreurs</th></tr>${SUBJECTS.map(s=>{const t=stats(s);return `<tr><td><a href="${U.sub(s.id)}">${esc(s.name)}</a></td><td>${t.rd}/${t.nf}</td><td>${t.runs?t.best+' %':'—'}</td><td>${t.mast}/${t.nc}</td><td>${t.ex}/${t.ne}</td><td>${t.wrong}</td></tr>`}).join('')}</table></div></section>
  <section class="card pad"><h2>Comment gagner des XP</h2><div class="tbl"><table><tr><th>Action</th><th>XP</th></tr>${XP_RULES.map(([a,x])=>`<tr><td>${a}</td><td><b>${x}</b></td></tr>`).join('')}</table></div>
    <p class="small muted" style="margin-top:10px">Pendant un défi ou un partiel blanc, les XP sont comptés à la fin pour ne pas trahir les réponses.</p></section>`;
}

/* ================= Partiel blanc ================= */
let PB={sel:new Set(SUBJECTS.map(s=>s.id)),n:30,timer:30};
/* ================= Sujets type examen (partiel blanc) =================
   Copie complète : QCM corrigés automatiquement, questions ouvertes et rédaction auto-évaluées avec le corrigé.
   La copie en cours est gardée dans l'onglet (sessionStorage) : un rechargement ne la perd pas. */
const SUJETS=(window.GR&&window.GR.sujets)||[];
let SJT=null;
const sjMax=s=>s.parts.reduce((a,p)=>a+p.items.reduce((b,it)=>b+it.pts,0),0);
const sjNum=n=>(Math.round(n*100)/100).toString().replace('.',',');
function sjSave(){try{S.sj?sessionStorage.setItem('gr-sujet',JSON.stringify(S.sj)):sessionStorage.removeItem('gr-sujet')}catch(e){}}
function sjLoad(){S.sj=null;try{const x=JSON.parse(sessionStorage.getItem('gr-sujet')||'null');if(x&&SUJETS.some(s=>s.id===x.id))S.sj=x}catch(e){}}
function sjStart(id){S.sj={id,t0:Date.now(),ans:{},grade:{},done:false,saved:false};sjSave();render();scrollTo(0,0)}
function sjScore(s,z){let got=0,pending=0;
  s.parts.forEach((p,pi)=>p.items.forEach((it,ii)=>{const k=pi+'-'+ii;
    if(it.k==='qcm'){if(z.ans[k]===it.a)got+=it.pts}
    else if(z.grade[k]==null)pending++;else got+=it.pts*z.grade[k]}));
  const max=sjMax(s);return {got,max,pending,note:Math.round(200*got/max)/10}}
function sjSubmit(){const z=S.sj;if(!z||z.done)return;z.done=true;z.t1=Date.now();clearInterval(SJT);sjSave();render();scrollTo(0,0)}
function sjFinish(s){const z=S.sj,sc=sjScore(s,z);if(z.saved||sc.pending)return;
  const h=glob('_sujets',[]);h.unshift({id:s.id,at:Date.now(),note:sc.note});h.splice(30);z.saved=true;sjSave();
  addXp(40,'Sujet type examen terminé');bump();toast(`Note enregistrée : ${sjNum(sc.note)}/20`);render()}
function sjItem(s,z,it,pi,ii,n){
  const k=pi+'-'+ii,done=z.done,pts=`<span class="sj-pts">${sjNum(it.pts)} pt${it.pts>1?'s':''}</span>`;
  let body='',corr='';
  if(it.k==='qcm'){const sel=z.ans[k];
    body=`<div class="sj-opts" role="radiogroup" aria-label="Question ${n}">${it.o.map((o,i)=>{const cls=done?(i===it.a?'ok':(i===sel?'bad':'')):'';
      return `<label class="sj-opt ${cls}"><input type="radio" name="sj${k}" data-k="${k}" value="${i}" ${sel===i?'checked':''} ${done?'disabled':''}><span class="l">${'ABCDEF'[i]}</span><span>${esc(o)}</span></label>`}).join('')}</div>`;
    if(done)corr=`<div class="sj-corr ${sel===it.a?'ok':'bad'}"><b>${sel===it.a?'Bonne réponse':sel==null?'Sans réponse':'Mauvaise réponse'}</b> · réponse ${'ABCDEF'[it.a]}. ${it.e||''}</div>`}
  else{
    if(it.k==='essay')body=`<ol class="sj-choices">${it.choices.map((c,i)=>`<li><label><input type="radio" name="sj${k}c" data-kc="${k}" value="${i}" ${z.ans[k+'c']===i?'checked':''} ${done?'disabled':''}><span><b>Question ${i+1}.</b> ${esc(c)}</span></label></li>`).join('')}</ol>`;
    body+=`<label class="sr" for="sjT${k}">Votre réponse</label><textarea class="sj-text" id="sjT${k}" data-kt="${k}" rows="${it.k==='essay'||it.pts>=4?14:6}" placeholder="${it.k==='essay'?'Question number … — your essay':'Votre réponse'}" ${done?'readonly':''}>${esc(z.ans[k]||'')}</textarea>`;
    if(done){const g=z.grade[k],ch=z.ans[k+'c'];
      corr=`<div class="sj-corr"><b>Corrigé</b><div>${it.r}</div>${it.rs&&ch!=null?`<p class="sj-plan"><b>Pistes pour la question ${ch+1}</b> : ${it.rs[ch]}</p>`:''}
        <div class="sj-grade" role="group" aria-label="Auto-évaluation"><span>Comparez avec le corrigé :</span>${[[1,'Tout bon'],[.5,'À moitié'],[0,'Raté']].map(([v,l])=>`<button type="button" class="btn sm ${g===v?'primary':''}" data-g="${k}" data-v="${v}" aria-pressed="${g===v}">${l} · ${sjNum(it.pts*v)} pt</button>`).join('')}</div></div>`}}
  return `<article class="sj-q" id="sjq${k}"><div class="sj-qh"><span class="sj-n">${n}</span><div class="sj-qt">${it.q}</div>${pts}</div>${body}${corr}</article>`}
function sujetView(s,z){
  const sc=sjScore(s,z),end=z.t0+s.dur*60000;let n=0;
  AFTER.push(()=>{
    $$('[data-k]').forEach(r=>r.onchange=()=>{z.ans[r.dataset.k]=+r.value;sjSave()});
    $$('[data-kc]').forEach(r=>r.onchange=()=>{z.ans[r.dataset.kc+'c']=+r.value;sjSave()});
    $$('[data-kt]').forEach(t=>t.oninput=()=>{z.ans[t.dataset.kt]=t.value;sjSave()});
    $$('[data-g]').forEach(b=>b.onclick=()=>{z.grade[b.dataset.g]=+b.dataset.v;sjSave();render()});
    const sub=$('#sjSubmit');if(sub)sub.onclick=()=>{const left=end-Date.now();if(left>0&&!confirm('Rendre la copie maintenant ? Vous ne pourrez plus modifier vos réponses.'))return;sjSubmit()};
    const sub2=$('#sjSubmit2');if(sub2)sub2.onclick=()=>$('#sjSubmit').click();
    const fin=$('#sjFin');if(fin)fin.onclick=()=>sjFinish(s);
    $$('[data-sjq]').forEach(b=>b.onclick=()=>{if(!z.done&&!confirm('Abandonner ce sujet ? Vos réponses seront perdues.'))return;S.sj=null;sjSave();clearInterval(SJT);render();scrollTo(0,0)});
    clearInterval(SJT);
    if(!z.done){const tm=$('#sjTimer');const upd=()=>{const left=Math.max(0,Math.round((end-Date.now())/1000));
      if(tm){tm.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');tm.classList.toggle('late',left<=300)}
      if(left<=0){sjSubmit();toast('Temps écoulé : la copie est rendue.')}};upd();SJT=setInterval(upd,1000)}});
  S.title=s.t;
  return crumbs([['Accueil','index.html'],['Partiel blanc','partiel.html'],[s.t,'']])+`<section class="head"><div><p class="eyebrow">Sujet type examen · ${esc(s.m)}</p><h1>${esc(s.t)}</h1><p class="lede">${esc(s.c)}</p></div></section>
  <div class="sj-bar card">${z.done
    ?`<span class="sj-score"><b>${sjNum(sc.note)}</b>/20</span><span class="small muted">${sc.pending?`${plural(sc.pending,'réponse rédigée','réponses rédigées')} à comparer au corrigé : la note se complète au fur et à mesure.`:z.saved?'Note enregistrée dans votre historique.':'Toutes les réponses sont évaluées.'}</span>
      <span class="row" style="gap:8px;margin-left:auto">${!z.saved?`<button class="btn primary" id="sjFin" ${sc.pending?'disabled':''}>${ic('check','sm')}Enregistrer ma note</button>`:''}<button class="btn" data-sjq>Retour aux sujets</button></span>`
    :`<span class="sj-time">${ic('clock','sm')}<b id="sjTimer">--:--</b><span class="small muted">sur ${s.dur} min</span></span><span class="small muted">Noté sur 20 · ${plural(s.parts.reduce((a,p)=>a+p.items.length,0),'question')}</span>
      <span class="row" style="gap:8px;margin-left:auto"><button class="btn ghost sm" data-sjq>Abandonner</button><button class="btn primary" id="sjSubmit">${ic('send','sm')}Rendre ma copie</button></span>`}</div>
  ${s.parts.map((p,pi)=>`<section class="card pad sj-part"><h2>${esc(p.t)} <span class="sj-pts">${sjNum(p.pts)} pt${p.pts>1?'s':''}</span></h2>${p.items.map((it,ii)=>sjItem(s,z,it,pi,ii,++n)).join('')}</section>`).join('')}
  ${z.done?'':`<div class="row" style="justify-content:center"><button class="btn primary lg" id="sjSubmit2">${ic('send','sm')}Rendre ma copie</button></div>`}`;
}
function sujetsList(){
  const h=glob('_sujets',[]);
  return `<section class="card pad grid"><div><h2>Sujets type examen</h2><p class="small muted" style="margin-top:4px">La copie complète, comme le jour J : QCM, questions ouvertes et rédaction, chronométrés. Les QCM sont corrigés automatiquement ; pour le reste, vous comparez avec le corrigé et notez-vous honnêtement.</p></div>
    <div class="grid g3">${SUJETS.map(s=>{const mine=h.filter(x=>x.id===s.id),best=mine.length?Math.max(...mine.map(x=>x.note)):null;
      return `<button type="button" class="preset sj-pick" data-sj="${s.id}"><span class="dot" style="background:var(--gold)"></span><span><b>${esc(s.t)}</b><span>${esc(s.m)} · ${s.dur} min${best!=null?` · meilleure note ${sjNum(best)}/20`:''}</span></span>${ic('arrow','sm')}</button>`}).join('')}</div></section>`}
function pagePartiel(){
  if(QZ)return crumbs([['Accueil','index.html'],['Partiel blanc','partiel.html'],[QZ.ctx==='partiel'?'En cours':QZ.title,'']])+`<section class="head"><div><h1>${esc(QZ.title)}</h1></div></section>`+quizBody();
  if(S.sj===undefined)sjLoad();
  if(S.sj){const sj=SUJETS.find(x=>x.id===S.sj.id);if(sj)return sujetView(sj,S.sj)}
  const hist=glob('_partiels',[]);
  const presets=[{ids:SUBJECTS.map(s=>s.id),n:30,t:30,l:'Partiel complet',d:'Toutes les matières',col:'var(--primary-solid)',main:1}]
    .concat(SUBJECTS.map(s=>({ids:[s.id],n:Math.min(20,s.quiz.length),t:20,l:s.name,d:'',col:s.col})));
  const start=(ids,n,t,l)=>{const pool=SUBJECTS.filter(s=>ids.includes(s.id)).flatMap(s=>s.quiz),k=Math.min(n,pool.length);
    startQuiz(shuffle(pool).slice(0,k),{ctx:'partiel',title:(l||'Partiel blanc')+' · '+plural(k,'question'),timer:t});render();scrollTo(0,0)};
  AFTER.push(()=>{$$('[data-sj]').forEach(b=>b.onclick=()=>sjStart(b.dataset.sj));$$('[data-pre]').forEach(b=>b.onclick=()=>{const p=presets[+b.dataset.pre];start(p.ids,p.n,p.t,p.main?'Partiel complet':'Partiel · '+p.l)});
    $$('[data-ps]').forEach(c=>c.onchange=()=>{c.checked?PB.sel.add(c.dataset.ps):PB.sel.delete(c.dataset.ps);$('#pbGo').disabled=!PB.sel.size});
    $('#pbN').onchange=e=>PB.n=+e.target.value;$('#pbT').onchange=e=>PB.timer=+e.target.value;
    $('#pbGo').onclick=()=>start([...PB.sel],PB.n,PB.timer,'Partiel blanc')});
  return crumbs([['Accueil','index.html'],['Partiel blanc','']])+`<section class="head"><div><h1>Partiel blanc</h1><p class="lede">Questions tirées au hasard, chronomètre et <b>aucune correction avant la fin</b> : comme le jour J.</p></div></section>
  ${SUJETS.length?sujetsList():''}
  <section class="card pad grid"><h2>Prêts à lancer</h2>
    <div class="grid g3">${presets.map((p,i)=>`<button type="button" class="preset ${p.main?'preset-main':''}" data-pre="${i}"><span class="dot" style="background:${p.col}"></span><span><b>${esc(p.main?p.l:'Partiel · '+p.l)}</b><span>${p.d?esc(p.d)+' · ':''}${p.n} questions · ${p.t} min</span></span>${ic('arrow','sm')}</button>`).join('')}</div>
  </section>
  <section class="card pad grid"><h2>Partiel sur mesure</h2>
    <fieldset class="grid g3" style="border:0;padding:0;margin:0"><legend class="small muted" style="margin-bottom:8px">Matières incluses</legend>${SUBJECTS.map(s=>`<label class="check"><input type="checkbox" data-ps="${s.id}" ${PB.sel.has(s.id)?'checked':''}><span class="dot" style="width:9px;height:9px;border-radius:3px;background:${s.col};flex:none"></span><span>${esc(s.name)} <span class="muted small">(${s.quiz.length})</span></span></label>`).join('')}</fieldset>
    <div class="row" style="gap:14px;align-items:flex-end">
      <div class="field"><label for="pbN">Questions</label><select id="pbN" class="select">${[10,20,30,40,60].map(n=>`<option ${PB.n===n?'selected':''}>${n}</option>`).join('')}</select></div>
      <div class="field"><label for="pbT">Durée</label><select id="pbT" class="select">${[[0,'sans chrono'],[10,'10 min'],[20,'20 min'],[30,'30 min'],[45,'45 min'],[60,'1 h']].map(([v,l])=>`<option value="${v}" ${PB.timer===v?'selected':''}>${l}</option>`).join('')}</select></div>
      <button class="btn lg" id="pbGo" ${PB.sel.size?'':'disabled'}>${ic('grad','sm')}Commencer</button></div>
  </section>
  ${hist.length?`<section class="card pad"><h2>Mes derniers partiels blancs</h2><div class="tbl"><table><tr><th>Date</th><th>Questions</th><th>Score</th></tr>${hist.map(h=>`<tr><td>${new Date(h.at).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'})}</td><td>${h.n}</td><td><b>${h.pct} %</b></td></tr>`).join('')}</table></div></section>`:''}`;
}

/* ================= Entraînements ================= */
const D={};
function drillSave(k,ok){const d=glob('_drills',{});d[k]=d[k]||{ok:0,n:0,best:0};d[k].n++;if(ok){d[k].ok++;addXp(5,'',true)}bump()}
function pageDrills(id){
  const list=[['sousreseaux','network','#0d9488','Sous-réseaux','Masque, réseau, broadcast, plage et nombre d\'hôtes à partir d\'une IP/CIDR.'],
    ['ports','plug','#2563eb','Ports','Le numéro de port de chaque service (AD, web, Squid, Wazuh…).'],
    ['osi','layers','#7c3aed','Modèle OSI','Remettre les couches dans l\'ordre et placer chaque protocole.'],
    ['commandes','terminal','#16a34a','Commandes','Linux, Git, Windows, Docker, Squid : la bonne commande pour chaque tâche.']];
  const dr=glob('_drills',{});
  const cur=list.find(x=>x[0]===id);if(cur)S.title=cur[3]+' – Entraînement';
  const head=crumbs(cur?[['Accueil','index.html'],['Entraînements','entrainements.html'],[cur[3],'']]:[['Accueil','index.html'],['Entraînements','']])+`<section class="head"><div><h1>${cur?esc(cur[3]):'Entraînements'}</h1><p class="lede">Des exercices générés à l'infini sur ce qui tombe à coup sûr.</p></div></section>
  <nav class="tabs" aria-label="Entraînements">${list.map(([k,i,,l])=>`<a href="entrainements.html?t=${k}" ${id===k?'aria-current="page"':''}>${ic(i,'sm')}${l}</a>`).join('')}</nav>`;
  if(id==='sousreseaux')return head+drillSubnet();
  if(id==='ports')return head+drillPorts();
  if(id==='osi')return head+drillOsi();
  if(id==='commandes')return head+drillCmd();
  return head+`<section class="grid g2">${list.map(([k,i,c,l,d])=>{const x=dr[k];return `<a class="card subj" href="entrainements.html?t=${k}" style="--c:${c}"><div class="row spread"><span class="subj-ico">${ic(i)}</span>${x?`<span class="badge">${x.ok}/${x.n} justes</span>`:''}</div><div><h3>${l}</h3><p style="margin-top:5px">${d}</p></div></a>`}).join('')}</section>`;
}
const ip2s=n=>[n>>>24,(n>>>16)&255,(n>>>8)&255,n&255].join('.');
function genSubnet(){const r=pick(['10','172','192','192','192']);let ip,cidr;
  if(r==='10'){ip=(10<<24>>>0)+rnd(0,0xFFFFFF);cidr=pick([8,16,20,22,24,26,27])}
  else if(r==='172'){ip=((172<<24)>>>0)+((rnd(16,31))<<16)+rnd(0,0xFFFF);cidr=pick([16,20,22,23,24,25,26,28])}
  else{ip=((192<<24)>>>0)+(168<<16)+rnd(0,0xFFFF);cidr=pick([24,24,25,26,26,27,27,28,29,30])}
  ip>>>=0;const mask=(0xFFFFFFFF<<(32-cidr))>>>0,net=(ip&mask)>>>0,bc=(net|(~mask>>>0))>>>0;
  return {ip:ip2s(ip),cidr,ans:{mask:ip2s(mask),net:ip2s(net),bc:ip2s(bc),first:ip2s(net+1),last:ip2s(bc-1),hosts:String(Math.pow(2,32-cidr)-2)}}}
function drillSubnet(){
  if(!D.sub)D.sub={q:genSubnet(),checked:false,vals:{}};const z=D.sub,F=[['mask','Masque décimal'],['net','Adresse réseau'],['bc','Broadcast'],['first','Première adresse utilisable'],['last','Dernière adresse utilisable'],['hosts','Nombre d\'hôtes']];
  AFTER.push(()=>{const go=()=>{F.forEach(([k])=>z.vals[k]=$('#s-'+k).value.trim());z.checked=true;const ok=F.every(([k])=>z.vals[k]===z.q.ans[k]);drillSave('sousreseaux',ok);render()};
    const sc=$('#sCheck');if(sc)sc.onclick=go;$('#sNew').onclick=()=>{D.sub=null;render();setTimeout(()=>$('#s-mask')&&$('#s-mask').focus(),0)};
    const ss=$('#sShow');if(ss)ss.onclick=()=>{F.forEach(([k])=>z.vals[k]=z.q.ans[k]);z.checked=true;z.shown=true;render()};
    $$('.drill .input').forEach(i=>i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();z.checked?$('#sNew').click():go()}});
    if(!z.checked)setTimeout(()=>{const f=$('#s-mask');if(f&&(document.activeElement===document.body||document.activeElement===$('#main')))f.focus()},0)});
  const all=z.checked&&F.every(([k])=>z.vals[k]===z.q.ans[k]);
  return `<section class="card pad drill">
    <div class="row spread"><div><p class="muted small">Adresse à analyser</p><div class="big-q">${z.q.ip}/${z.q.cidr}</div></div>${z.checked?`<span class="badge ${all&&!z.shown?'ok':'bad'}">${z.shown?'Solution affichée':all?'Tout est juste · +5 XP':'Il y a des erreurs'}</span>`:''}</div>
    <div class="grid g3">${F.map(([k,l])=>{const v=z.vals[k]||'',st=z.checked?(v===z.q.ans[k]?'ok':'bad'):'';return `<div class="field"><label for="s-${k}">${l}</label><input class="input ${st}" id="s-${k}" value="${esc(v)}" inputmode="decimal" autocomplete="off" ${z.checked?'readonly':''}>${z.checked&&st==='bad'?`<span class="small" style="color:var(--ok)">→ ${z.q.ans[k]}</span>`:''}</div>`}).join('')}</div>
    <div class="row">${z.checked?'':'<button class="btn primary" id="sCheck">Vérifier</button><button class="btn ghost" id="sShow">Voir la solution</button>'}<button class="btn ${z.checked?'primary':''}" id="sNew">${ic('rotate','sm')}Nouvelle adresse</button></div>
    <details class="tip" style="margin:0"><summary style="cursor:pointer;font-weight:600">Méthode</summary><div class="sec small" style="margin-top:6px">
      <p>1. Bits hôtes = 32 − CIDR ; nombre d'adresses du bloc = 2<sup>bits hôtes</sup> ; hôtes = bloc − 2.</p>
      <p>2. Dans l'octet « coupé », le <b>pas</b> = 256 − valeur du masque dans cet octet (/26 → masque .192 → pas de 64).</p>
      <p>3. Adresse réseau = le multiple du pas juste en dessous de l'IP ; broadcast = réseau + pas − 1 ; première = réseau + 1 ; dernière = broadcast − 1.</p></div></details>
  </section>`;
}
const PORTS=[['FTP (commande)',['21']],['SSH',['22']],['Telnet',['23']],['SMTP',['25']],['DNS',['53']],['DHCP (serveur)',['67']],['DHCP (client)',['68']],['HTTP',['80']],['Kerberos',['88']],['POP3',['110']],['NTP',['123']],['RPC Endpoint Mapper',['135']],['IMAP',['143']],['SNMP',['161']],['LDAP',['389']],['HTTPS',['443']],['SMB',['445']],['Kerberos (changement de mot de passe)',['464']],['Syslog',['514']],['LDAPS',['636']],['Wazuh (agent → manager)',['1514']],['Wazuh (enrôlement des agents)',['1515']],['Squid (proxy)',['3128']],['Catalogue global AD',['3268']],['MySQL',['3306']],['RDP (bureau à distance)',['3389']],['Webmin',['10000']]];
function drillPorts(){
  if(!D.port)D.port={q:pick(PORTS),ans:null,streak:0};const z=D.port,best=(glob('_drills',{}).ports||{}).best||0;
  AFTER.push(()=>{const inp=$('#pIn');const go=()=>{if(z.ans!=null){z.q=pick(PORTS.filter(p=>p!==z.q));z.ans=null;render();return}
      const v=inp.value.trim();if(!v)return;z.ans=v;const ok=z.q[1].includes(v);z.streak=ok?z.streak+1:0;drillSave('ports',ok);const d=glob('_drills',{});d.ports.best=Math.max(d.ports.best||0,z.streak);render()};
    $('#pGo').onclick=go;if(inp){inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}};inp.focus()}
    S.onKey=e=>{if(e.key==='Enter'&&z.ans!=null){e.preventDefault();go()}}});
  const ok=z.ans!=null&&z.q[1].includes(z.ans);
  return `<section class="card pad drill">
    <div class="row"><span class="badge blue">${ic('flame','sm')} Série ${z.streak}</span><span class="badge">Record ${best}</span></div>
    <p class="muted small">Quel est le port de…</p><div class="big-q" style="font-family:var(--f-display)">${esc(z.q[0])}</div>
    <div class="row"><input class="input ${z.ans!=null?(ok?'ok':'bad'):''}" id="pIn" inputmode="numeric" autocomplete="off" placeholder="ex. 443" aria-label="Numéro de port" style="width:160px" value="${z.ans!=null?esc(z.ans):''}" ${z.ans!=null?'readonly':''}>
      <button class="btn primary" id="pGo">${z.ans!=null?'Suivant':'Vérifier'}</button>
      ${z.ans!=null?`<span class="badge ${ok?'ok':'bad'}">${ok?'Juste · +5 XP':'Réponse : '+z.q[1].join(' ou ')}</span>`:''}</div>
  </section>
  <section class="card pad"><details><summary style="cursor:pointer;font-weight:600">Voir le tableau complet</summary><div class="tbl"><table><tr><th>Service</th><th>Port</th></tr>${PORTS.map(p=>`<tr><td>${esc(p[0])}</td><td><code>${p[1].join(', ')}</code></td></tr>`).join('')}</table></div></details></section>`;
}
const OSI=['Physique','Liaison de données','Réseau','Transport','Session','Présentation','Application'];
const OSIQ=[['HTTP',7],['DNS',7],['SSH',7],['SMTP',7],['LDAP',7],['TLS (chiffrement)',6],['JPEG / encodage ASCII',6],['RPC',5],['NetBIOS (session)',5],['TCP',4],['UDP',4],['Les ports 80 et 443',4],['IP',3],['ICMP (ping)',3],['Routeur',3],['Switch',2],['Adresse MAC',2],['Ethernet',2],['VLAN (802.1Q)',2],['Câble, fibre, Wi-Fi (signal)',1],['Hub',1]];
function drillOsi(){
  if(!D.osi)D.osi={order:shuffle(OSI.map((_,i)=>i)),next:0,err:0,q:pick(OSIQ),ans:null};const z=D.osi;
  const nextQ2=()=>{z.q=pick(OSIQ.filter(x=>x!==z.q));z.ans=null;render()};
  AFTER.push(()=>{$$('[data-layer]').forEach(b=>b.onclick=()=>{const i=+b.dataset.layer;if(i===z.next){z.next++;if(z.next===7)drillSave('osi',z.err===0)}else z.err++;render()});
    $('#oReset').onclick=()=>{D.osi={...z,order:shuffle(OSI.map((_,i)=>i)),next:0,err:0};render()};
    $$('[data-ol]').forEach(b=>b.onclick=()=>{if(z.ans!=null)nextQ2();else{z.ans=+b.dataset.ol;drillSave('osi',z.ans===z.q[1]);render()}});
    const n=$('#oNext');if(n)n.onclick=nextQ2;
    S.onKey=e=>{if(/^[1-7]$/.test(e.key)&&z.ans==null){z.ans=+e.key;drillSave('osi',z.ans===z.q[1]);render()}else if(e.key==='Enter'&&z.ans!=null)nextQ2()}});
  return `<section class="grid g2">
  <div class="card pad drill"><h3>Remettre les couches dans l'ordre</h3><p class="muted small">Cliquez de la couche <b>1</b> (en bas) à la couche <b>7</b>. ${z.err?`<span style="color:var(--bad)">${plural(z.err,'erreur')}</span>`:''}</p>
    <div class="osi">${z.order.map(i=>{const done=i<z.next;return `<button class="btn ${done?'primary':''}" data-layer="${i}" ${done?'disabled':''}>${done?`<b>${i+1}</b> · `:''}${OSI[i]}</button>`}).join('')}</div>
    <div class="row spread">${z.next===7?`<span class="badge ${z.err?'gold':'ok'}">${z.err?'Terminé avec '+plural(z.err,'erreur'):'Parfait · +5 XP'}</span>`:'<span></span>'}<button class="btn sm" id="oReset">${ic('rotate','sm')}Recommencer</button></div>
    <p class="small muted">Moyen mnémotechnique : « <b>P</b>our <b>L</b>e <b>R</b>éseau <b>T</b>out <b>S</b>e <b>P</b>asse <b>A</b>utomatiquement ».</p></div>
  <div class="card pad drill"><h3>À quelle couche ?</h3><div class="big-q" style="font-family:var(--f-display)">${esc(z.q[0])}</div>
    <div class="grid" style="grid-template-columns:repeat(7,1fr);gap:6px">${[1,2,3,4,5,6,7].map(n=>`<button class="btn ${z.ans!=null?(n===z.q[1]?'primary':n===z.ans?'danger':''):''}" data-ol="${n}" title="${OSI[n-1]}" aria-label="Couche ${n} : ${OSI[n-1]}">${n}</button>`).join('')}</div>
    ${z.ans!=null?`<div class="row spread"><span class="badge ${z.ans===z.q[1]?'ok':'bad'}">${z.ans===z.q[1]?'Juste · +5 XP':'Couche '+z.q[1]}</span><span class="small muted">${z.q[1]} = ${OSI[z.q[1]-1]}</span><button class="btn primary sm" id="oNext">Suivant</button></div>`:'<p class="small muted">Touches <kbd>1</kbd> à <kbd>7</kbd>.</p>'}</div>
  </section>`;
}
const CMDS=[
 ['Linux','Afficher le dossier courant',['pwd']],
 ['Linux','Lister tous les fichiers (cachés compris) en format détaillé',['ls -la','ls -al','ls -l -a','ls -a -l']],
 ['Linux','Créer le dossier « projet »',['mkdir projet']],
 ['Linux','Suivre en direct le fichier /var/log/syslog',['tail -f /var/log/syslog']],
 ['Linux','Chercher « ERROR » dans app.log',['grep error app.log']],
 ['Linux','Donner les droits rwxr-x--- à script.sh',['chmod 750 script.sh']],
 ['Linux','Afficher l\'état du service squid',['systemctl status squid','sudo systemctl status squid']],
 ['Linux','Installer le paquet squid (Debian)',['apt install squid','sudo apt install squid','apt-get install squid','sudo apt-get install squid','apt install -y squid','sudo apt install -y squid']],
 ['Squid','Vérifier la syntaxe de squid.conf',['squid -k parse','sudo squid -k parse']],
 ['Squid','Recharger la configuration de Squid sans couper le service',['systemctl reload squid','sudo systemctl reload squid','squid -k reconfigure','sudo squid -k reconfigure']],
 ['Git','Initialiser un dépôt',['git init']],
 ['Git','Préparer app.py pour le prochain commit',['git add app.py']],
 ['Git','Enregistrer un commit avec le message fix',['git commit -m fix']],
 ['Git','Créer la branche develop et basculer dessus',['git switch -c develop','git checkout -b develop']],
 ['Git','Envoyer main vers origin la première fois (avec suivi)',['git push -u origin main','git push --set-upstream origin main']],
 ['Git','Récupérer et fusionner les changements distants',['git pull']],
 ['Git','Afficher l\'historique sur une ligne par commit',['git log --oneline']],
 ['Windows','Appliquer immédiatement les GPO',['gpupdate /force']],
 ['Windows','Afficher les GPO appliquées au poste et à l\'utilisateur',['gpresult /r']],
 ['Windows','Afficher la configuration IP complète',['ipconfig /all']],
 ['Windows','Redemander une adresse au serveur DHCP',['ipconfig /renew']],
 ['Réseau','Interroger le DNS sur le nom srv-ad01',['nslookup srv-ad01']],
 ['Réseau','Tester la connectivité vers 192.168.10.10',['ping 192.168.10.10']],
 ['Réseau','Scanner les services et versions de 192.168.10.20 avec nmap',['nmap -sv 192.168.10.20']],
 ['Docker','Construire l\'image « app » à partir du dossier courant',['docker build -t app .']],
 ['Docker','Lister les conteneurs en cours d\'exécution',['docker ps']],
 ['Python','Installer les dépendances listées dans requirements.txt',['pip install -r requirements.txt','python -m pip install -r requirements.txt']],
 ['Python','Créer un environnement virtuel nommé venv',['python -m venv venv','python3 -m venv venv']]
];
const normCmd=s=>String(s||'').toLowerCase().replace(/["']/g,'').replace(/\s+/g,' ').trim();
function drillCmd(){
  if(!D.cmd)D.cmd={q:pick(CMDS),ans:null,streak:0};const z=D.cmd;
  AFTER.push(()=>{const inp=$('#cIn');const go=()=>{if(z.ans!=null){z.q=pick(CMDS.filter(c=>c!==z.q));z.ans=null;render();return}
      const v=inp.value;if(!v.trim())return;z.ans=v;const ok=z.q[2].includes(normCmd(v));z.streak=ok?z.streak+1:0;drillSave('commandes',ok);render()};
    $('#cGo').onclick=go;if(inp){inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}};inp.focus()}
    S.onKey=e=>{if(e.key==='Enter'&&z.ans!=null){e.preventDefault();go()}}});
  const ok=z.ans!=null&&z.q[2].includes(normCmd(z.ans));
  return `<section class="card pad drill">
    <div class="row"><span class="badge">${esc(z.q[0])}</span><span class="badge blue">${ic('flame','sm')} Série ${z.streak}</span></div>
    <div class="big-q" style="font-family:var(--f-display);font-size:21px">${esc(z.q[1])}</div>
    <div class="row" style="flex-wrap:nowrap"><input class="input ${z.ans!=null?(ok?'ok':'bad'):''}" id="cIn" autocomplete="off" spellcheck="false" aria-label="Commande" placeholder="$ commande" style="flex:1;font-family:var(--f-mono)" value="${z.ans!=null?esc(z.ans):''}" ${z.ans!=null?'readonly':''}>
      <button class="btn primary" id="cGo">${z.ans!=null?'Suivant':'Vérifier'}</button></div>
    ${z.ans!=null?`<div class="expl ${ok?'ok':'bad'}">${ok?'<b>Juste · +5 XP.</b>':'<b>Attendu :</b>'} <code>${esc(z.q[2][0])}</code>${z.q[2].length>1?` <span class="muted small">(aussi accepté : ${z.q[2].slice(1).map(x=>'<code>'+esc(x)+'</code>').join(', ')})</span>`:''}</div>`:'<p class="small muted">La casse et les guillemets ne comptent pas.</p>'}
  </section>`;
}

/* ================= Lexique ================= */
function pageLexique(m,q){
  const sid=SUBJECTS.some(s=>s.id===m)?m:'';q=q||'';
  AFTER.push(()=>{const inp=$('#lxQ');const apply=()=>{const f=fold(inp.value);let n=0;$$('.lx').forEach(el=>{const show=(!f||el.dataset.t.includes(f));el.hidden=!show;if(show)n++});$('#lxN').textContent=n;const em=$('#lxEmpty');em.hidden=n>0;em.querySelector('b').textContent=inp.value};
    inp.oninput=apply;apply();if(!sid)inp.focus()});
  const subs=sid?[subj(sid)]:SUBJECTS;
  return crumbs([['Accueil','index.html'],['Lexique','']])+`<section class="head"><div><h1>Lexique</h1><p class="lede">Toutes les notions des cartes, avec leur réponse. Pratique pour une relecture rapide.</p></div></section>
  <section class="card pad grid">
    <div class="row"><input class="input" id="lxQ" aria-label="Filtrer le lexique" placeholder="Filtrer : port, VLAN, git push…" value="${esc(q)}" style="flex:1;min-width:200px"><span class="badge" role="status"><span id="lxN">0</span> notions</span></div>
    <p class="empty" id="lxEmpty" hidden>Aucune notion ne contient « <b></b> ». Essayez un mot plus court, ou la recherche complète (<kbd>Ctrl</kbd> <kbd>K</kbd>).</p>
    <div class="row"><a class="badge ${sid?'':'blue'}" href="lexique.html" style="text-decoration:none">Toutes</a>${SUBJECTS.map(s=>`<a class="badge ${sid===s.id?'blue':''}" href="lexique.html?m=${s.id}" style="text-decoration:none" ${sid===s.id?'aria-current="page"':''}>${esc(s.name)}</a>`).join('')}</div>
  </section>
  ${subs.map(s=>`<section class="card"><div class="pad-sm row" style="border-bottom:1px solid var(--border)">${subjIco(s,30)}<h3>${esc(s.name)}</h3></div>
    <div class="tbl" style="border:0;margin:0;border-radius:0"><table>${s.cards.map(c=>`<tr class="lx" data-t="${esc(fold(plain(c[0])+' '+plain(c[1])))}"><td style="width:42%"><b>${c[0]}</b></td><td>${c[1]}</td></tr>`).join('')}</table></div></section>`).join('')}`;
}

/* ================= Recherche (Ctrl+K) ================= */
let IDX=null;
const PAGES_IDX=[['index.html','home','Tableau de bord'],['planning.html','target','Planning de révision'],['matieres.html','bookOpen','Matières'],['defis.html','swords','Défis'],['classement.html','trophy','Classement'],['profil.html','user','Mon profil'],['partiel.html','grad','Partiel blanc'],['entrainements.html','zap','Entraînements'],['lexique.html','book','Lexique'],['labo.html','terminal','Labo DevSecOps']];
function buildIndex(){IDX=[];
  PAGES_IDX.forEach(([p,i,l])=>IDX.push({k:'Page',i,t:l,s:'',h:p,f:fold(l)}));
  [['sousreseaux','Sous-réseaux'],['ports','Ports'],['osi','Modèle OSI'],['commandes','Commandes']].forEach(([k,l])=>IDX.push({k:'Entraînement',i:'zap',t:'Entraînement : '+l,s:'',h:'entrainements.html?t='+k,f:fold('entrainement exercice '+l)}));
  SUBJECTS.forEach(s=>{IDX.push({k:'Matière',i:s.ic,t:s.name,s:s.short,h:U.sub(s.id),f:fold(s.name+' '+s.short)});
    s.fiche.forEach((f,i)=>{const txt=plain(f.h);IDX.push({k:'Cours · '+s.name,i:'bookOpen',t:f.t,s:'',raw:txt,h:`${U.sub(s.id)}#s${i+1}`,f:fold(f.t+' '+txt),tf:fold(f.t)})});
    s.cards.forEach(c=>{const a=plain(c[0]),b=plain(c[1]);IDX.push({k:'Carte · '+s.name,i:'layers',t:a,s:b,h:'lexique.html?q='+encodeURIComponent(a.slice(0,40)),f:fold(a+' '+b),tf:fold(a)})});
    s.quiz.forEach(q=>{const ans=q.a.map(x=>q.o[x]).join(' · ');IDX.push({k:'QCM · '+s.name,i:'circleCheck',t:q.q,s:'',h:U.sub(s.id,'qcm'),f:fold(q.q+' '+ans+' '+(q.e||'')),tf:fold(q.q)})});
    s.exos.forEach(x=>IDX.push({k:'Exercice · '+s.name,i:'pencil',t:x.t,s:'',h:U.sub(s.id,'exos'),f:fold(x.t+' '+plain(x.q)),tf:fold(x.t)}))})}
function searchIdx(q){if(!IDX)buildIndex();const w=fold(q).split(/\s+/).filter(Boolean);
  const players=(S.soc.top||[]).filter(p=>!p.hidden&&p.id!==S.user.id).map(p=>({k:'Joueur',i:'user',t:p.pseudo,s:'Niv. '+levelOf(p.xp).n+' · '+fmt(p.xp)+' XP',h:U.player(p.id),f:fold(p.pseudo+' '+(p.group||''))}));
  const pool=IDX.concat(players);
  if(!w.length)return pool.filter(x=>x.k==='Page'||x.k==='Matière');
  const res=[];for(const x of pool){if(!w.every(t=>x.f.includes(t)))continue;let sc=0;const tf=x.tf||fold(x.t);w.forEach(t=>{if(tf.includes(t))sc+=3});if(x.k==='Page'||x.k==='Matière'||x.k==='Joueur')sc+=2;if(x.k.startsWith('Cours'))sc+=1;
    let s=x.s;if(x.raw&&!s){const pos=x.f.indexOf(w[0]);const a=Math.max(0,pos-50);s=(a?'…':'')+x.raw.slice(a,a+140)+'…'}res.push({...x,s,sc})}
  return res.sort((a,b)=>b.sc-a.sc).slice(0,40)}
let PAL={sel:0,res:[]};
function openPalette(){if($('#palette'))return;if(S.menu){S.menu=false;render()}const ov=document.createElement('div');ov.className='overlay';ov.id='palette';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Recherche');PAL.ret=document.activeElement;
  ov.innerHTML=`<div class="palette"><div class="pin">${ic('search')}<input id="palQ" placeholder="Rechercher un cours, une notion, un joueur…" autocomplete="off" spellcheck="false" aria-label="Rechercher"><kbd>Échap</kbd></div><div class="res" id="palR"></div></div>`;
  document.body.appendChild(ov);ov.onclick=e=>{if(e.target===ov)closePalette()};
  const inp=$('#palQ');inp.oninput=()=>{PAL.sel=0;drawPalette(inp.value)};drawPalette('');inp.focus()}
function closePalette(nav){const p=$('#palette');if(!p)return;p.remove();const r=PAL.ret;PAL.ret=null;if(!nav&&r&&document.contains(r))r.focus({preventScroll:true})}
function drawPalette(q){PAL.res=searchIdx(q);const box=$('#palR');
  box.innerHTML=PAL.res.length?PAL.res.map((x,i)=>`<a href="${x.h}" class="${i===PAL.sel?'on':''}" data-i="${i}">${ic(x.i||'search')}<span style="min-width:0"><b>${esc(x.t)}</b><span>${esc(x.k)}${x.s?' · '+esc(x.s.length>160?x.s.slice(0,160)+'…':x.s):''}</span></span></a>`).join(''):`<div class="empty">Aucun résultat pour « ${esc(q)} »</div>`;
  $$('#palR a').forEach(a=>{a.onclick=()=>closePalette(true);a.onmousemove=()=>{if(PAL.sel!==+a.dataset.i){PAL.sel=+a.dataset.i;$$('#palR a').forEach(b=>b.classList.toggle('on',b===a))}}})}
function paletteKey(e){if(e.key==='Escape'){e.preventDefault();closePalette();return}
  const items=$$('#palR a');if(!items.length)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();PAL.sel=(PAL.sel+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;items.forEach((a,i)=>a.classList.toggle('on',i===PAL.sel));items[PAL.sel].scrollIntoView({block:'nearest'})}
  else if(e.key==='Enter'){e.preventDefault();const a=items[PAL.sel];closePalette(true);location.href=a.getAttribute('href')}}

boot();
})();
