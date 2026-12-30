
// @ts-check
/**
 * Biblioteca IA — interface (TypeScript gradual, sem build).
 * Tipos via JSDoc: o navegador roda este JS direto; `tsc --checkJs` confere.
 * @typedef {Object} Item
 * @property {string} id
 * @property {string} nome
 * @property {string|null} url
 * @property {number} categoria_id
 * @property {string} categoria
 * @property {string} descricao
 * @property {string} licenca_ou_condicoes
 * @property {string} como_integrar
 * @property {string} sinalizacao
 * @property {boolean} rea
 * @property {number} score
 * @property {string} faixa
 * @property {string[]} tags
 * @property {string|null} autor
 * @typedef {{id:number, nome:string}} Categoria
 * @typedef {{itens:Item[], categorias:Categoria[]}} Catalogo
 * @typedef {'open'|'rea'|'check'} Status
 */
"use strict";
/** @template {HTMLElement} T @param {string} id @returns {T} */
const $=id=>/** @type {T} */(document.getElementById(id));
const grid=$('grid'),count=$('count'),statsEl=$('stats'),empty=$('empty'),sentinel=$('sentinel'),catsEl=$('cats');
/** @type {HTMLInputElement} */ const q=$('q');
/** @type {HTMLSelectElement} */ const sortSel=$('sort');
/** @type {HTMLDialogElement} */ const dlg=$('detail');
const PAGE=36, CAT_COLORS=[['#1d4ed8','#7aa2ff'],['#6d28d9','#c4b5fd'],['#166534','#4ade80'],['#be185d','#f9a8d4'],['#92400e','#fbbf24'],['#0e7490','#67e8f9'],['#c2410c','#fdba74'],['#3f6212','#a3e635'],['#7e22ce','#d8b4fe'],['#334155','#cbd5e1']];
/** @type {Item[]} */ let items=[];
let activeCat=0,activeFaixa='',activeTag='',shown=PAGE,descobrirSeed=Math.random();
/** @type {Status|''} */ let activeStatus='';
/** @type {Item|null} */ let current=null;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

/** @param {Item} it @returns {[Status,string]} */
function tagOf(it){
  if(it.sinalizacao.includes('✅')&&!it.rea)return['open','Código aberto'];
  if(it.rea)return['rea','REA'];
  return['check','Verificar por item'];
}
/** @template {keyof HTMLElementTagNameMap} K @param {K} tag @param {string} [cls] @param {string} [text] @returns {HTMLElementTagNameMap[K]} */
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}

const io=('IntersectionObserver' in window&&!reduced)?new IntersectionObserver((es,obs)=>{
  for(const e of es)if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target)}
},{rootMargin:'60px'}):null;

function filtered(){
  const term=q.value.trim().toLowerCase();
  let list=items.filter(it=>{
    if(activeCat&&it.categoria_id!==activeCat)return false;
    if(activeStatus&&tagOf(it)[0]!==activeStatus)return false;
    if(activeFaixa&&it.faixa!==activeFaixa)return false;
    if(activeTag&&!(it.tags||[]).includes(activeTag))return false;
    if(term){
      const hay=(it.nome+' '+it.descricao+' '+it.licenca_ou_condicoes+' '+it.categoria+' '+it.como_integrar+' '+(it.tags||[]).join(' ')+' '+(it.autor||'')).toLowerCase();
      if(!term.split(/\s+/).every(w=>hay.includes(w)))return false;
    }
    return true;
  });
  if(sortSel.value==='score')list.sort((a,b)=>(b.score||0)-(a.score||0)||a.nome.localeCompare(b.nome,'pt-BR'));
  else if(sortSel.value==='descobrir'){
    const chave=(/** @type {Item} */ it)=>{let x=Math.sin(descobrirSeed*9973+it.nome.length*131+(it.score||0))*10000;return (x-Math.floor(x))*0.75+((it.score||0)/100)*0.25};
    list.sort((a,b)=>chave(b)-chave(a));
  }
  else if(sortSel.value==='az')list.sort((a,b)=>a.nome.localeCompare(b.nome,'pt-BR'));
  else if(sortSel.value==='status'){
    const rank={open:0,check:1,rea:2};
    list.sort((a,b)=>rank[tagOf(a)[0]]-rank[tagOf(b)[0]]||a.nome.localeCompare(b.nome,'pt-BR'));
  }else list.sort((a,b)=>a.categoria_id-b.categoria_id||a.nome.localeCompare(b.nome,'pt-BR'));
  return list;
}

/** @param {Item} it */
function card(it){
  const c=el('article','card');
  const cc=CAT_COLORS[(it.categoria_id-1)%CAT_COLORS.length];c.style.setProperty('--cat-l',cc[0]);c.style.setProperty('--cat-d',cc[1]);
  c.append(el('div','cat',it.categoria_id+'. '+it.categoria));
  const h=el('h3');
  if(it.url){const a=el('a','',it.nome);a.href=it.url;a.target='_blank';a.rel='noopener noreferrer';
    a.addEventListener('click',e=>e.stopPropagation());h.append(a)}
  else h.textContent=it.nome;
  c.append(h);
  const[cls,label]=tagOf(it);
  const tags=el('div','tags');tags.append(el('span','tag '+cls,label));
  if(it.score!=null){const s=el('span','score');s.append(el('b','',String(it.score)),document.createTextNode(' · '+it.faixa));tags.append(s);}
  if(it.faixa==='nicho'||it.faixa==='experimental')tags.append(el('span','tag nicho','curinga'));
  c.append(tags);
  c.append(el('p','desc',it.descricao));
  if(it.tags&&it.tags.length)c.append(el('div','cat',it.tags.slice(0,4).join(' · ')));
  const meta=el('div','meta');
  const lic=it.licenca_ou_condicoes.length>90?it.licenca_ou_condicoes.slice(0,90).trimEnd()+'…':it.licenca_ou_condicoes;
  const l1=el('div');l1.append(el('b','','Licença: '),document.createTextNode(lic));
  const open=()=>showDetail(it);
  const det=el('button','details-btn','Detalhes');det.type='button';
  det.setAttribute('aria-label','Detalhes de '+it.nome);
  det.addEventListener('click',e=>{e.stopPropagation();open()});
  const row=el('div','meta-row');row.append(l1,det);meta.append(row);c.append(meta);
  c.addEventListener('click',open);
  if(io)io.observe(c);else c.classList.add('in');
  return c;
}


function activeCount(){return (activeCat?1:0)+(activeStatus?1:0)+(activeFaixa?1:0)+(activeTag?1:0)+(q.value.trim()?1:0)}
function syncUrl(){
  const p=new URLSearchParams();
  if(q.value.trim())p.set('q',q.value.trim());
  if(activeCat)p.set('cat',String(activeCat));
  if(activeStatus)p.set('status',activeStatus);
  if(activeFaixa)p.set('faixa',activeFaixa);
  if(activeTag)p.set('tag',activeTag);
  if(sortSel.value!=='score')p.set('sort',sortSel.value);
  history.replaceState(null,'',p.toString()?'?'+p:location.pathname);
  const n=activeCount(),badge=$('filterCount');
  badge.hidden=n===0;badge.textContent=String(n);
  $('clearFilters').hidden=n===0;
}
function clearFilters(){
  activeCat=0;activeStatus='';activeFaixa='';activeTag='';q.value='';
  for(const b of /** @type {HTMLCollectionOf<HTMLElement>} */($('status').children))b.setAttribute('aria-pressed',String(b.dataset.st===''));
  for(const b of /** @type {HTMLCollectionOf<HTMLElement>} */($('faixa').children))b.setAttribute('aria-pressed',String(b.dataset.fx===''));
  for(const b of /** @type {HTMLCollectionOf<HTMLElement>} */(catsEl.children))b.setAttribute('aria-pressed',String(Number(b.dataset.cat)===0));
  for(const b of /** @type {HTMLCollectionOf<HTMLElement>} */($('tags').children))b.setAttribute('aria-pressed','false');
  render();
}
$('clearFilters').addEventListener('click',clearFilters);
$('emptyClear').addEventListener('click',clearFilters);

function render(reset=true){
  if(reset)shown=PAGE;
  const list=filtered();
  count.textContent=Math.min(shown,list.length)+' de '+list.length+' recursos'+(list.length!==items.length?' (filtrado de '+items.length+')':'');
  empty.hidden=list.length>0;
  syncUrl();
  grid.replaceChildren(...list.slice(0,shown).map(card));
  if(shown<list.length){sentinel.innerHTML='';const d=el('span','dots');
    d.innerHTML='<i></i><i></i><i></i>';
    sentinel.append(d,document.createTextNode('carregando mais ao rolar…'));}
  else sentinel.textContent=list.length?'— fim do acervo —':'';
}
new IntersectionObserver((es,obs)=>{if(es.some(e=>e.isIntersecting)&&shown<filtered().length){
  shown+=PAGE;render(false);}},{rootMargin:'700px 0px'}).observe(sentinel);
/* Tema: segue o sistema (Windows/macOS/Android); o botão fixa a escolha. */
const mq=matchMedia('(prefers-color-scheme: dark)');
function themeLabel(){const t=document.documentElement.dataset.theme;
  $('themeLabel').textContent=t==='dark'?'Tema escuro':t==='light'?'Tema claro':'Tema do sistema';}
$('themeBtn').addEventListener('click',()=>{
  const cur=document.documentElement.dataset.theme||(mq.matches?'dark':'light');
  const next=cur==='dark'?'light':'dark';
  document.documentElement.dataset.theme=next;
  try{localStorage.setItem('biblioteca-tema',next);}catch(e){}
  themeLabel();});
mq.addEventListener('change',themeLabel);themeLabel();

/** @param {Item} it */
function showDetail(it){
  current=it;
  $('dlg-cat').textContent=it.categoria_id+'. '+it.categoria;
  const cc=CAT_COLORS[(it.categoria_id-1)%CAT_COLORS.length];$('dlg-cat').style.setProperty('--cat-l',cc[0]);$('dlg-cat').style.setProperty('--cat-d',cc[1]);$('dlg-cat').style.color='';
  $('dlg-title').textContent=it.nome;
  const[cls,label]=tagOf(it),tag=$('dlg-tag');
  tag.className='tag '+cls;tag.textContent=label;
  $('dlg-desc').textContent=it.descricao;
  $('dlg-lic').textContent=it.licenca_ou_condicoes;
  $('dlg-how').textContent=it.como_integrar;
  $('dlg-sig').textContent=it.sinalizacao;
  /** @type {HTMLAnchorElement} */ const link=$('dlg-link');
  if(it.url){link.href=it.url;link.hidden=false}else link.hidden=true;
  if(typeof dlg.showModal==='function')dlg.showModal();
}
$('dlg-close').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

/** @param {string} text @param {HTMLElement} btn */
async function copyText(text,btn){
  const old=btn.textContent;
  try{await navigator.clipboard.writeText(text);btn.textContent='Copiado'}
  catch{btn.textContent='Selecione e copie manualmente'}
  setTimeout(()=>btn.textContent=old,2200);
}
$('copy-prompt').addEventListener('click',e=>copyText($('agent-prompt').textContent.trim(),/** @type {HTMLElement} */(e.currentTarget)));
$('copy-prompt-hero').addEventListener('click',e=>copyText($('agent-prompt').textContent.trim(),/** @type {HTMLElement} */(e.currentTarget)));
$('dlg-copy').addEventListener('click',e=>{
  if(!current)return;
  copyText('Considere usar "'+current.nome+'" ('+(current.url||'sem URL')+') da Biblioteca IA. '+
    'Licença: '+current.licenca_ou_condicoes+'. Sinalização: '+current.sinalizacao+
    '. Como integrar: '+current.como_integrar+'.',/** @type {HTMLElement} */(e.currentTarget));
});

document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement&&document.activeElement.tagName||''))){
    e.preventDefault();q.focus();q.select();
  }
});

/** @param {HTMLElement} node @param {number} target */
function animateCount(node,target){
  if(reduced){node.textContent=String(target);return}
  const t0=performance.now(),dur=1100;
  (function tick(t){
    const p=Math.min(1,(t-t0)/dur),ease=1-Math.pow(1-p,3);
    node.textContent=String(Math.round(target*ease));
    if(p<1)requestAnimationFrame(tick);
  })(t0);
}

/* Sidebar recolhível: desktop esconde/mostra, mobile vira drawer. Escolha salva. */
(function(){
  const layout=$('layout'),btn=$('sideToggle'),mobile=matchMedia('(max-width: 900px)');
  function sync(){const open=mobile.matches?layout.classList.contains('side-open'):!layout.classList.contains('no-side');
    btn.setAttribute('aria-expanded',String(open));}
  try{if(localStorage.getItem('biblioteca-filtros')==='fechado'&&!mobile.matches)layout.classList.add('no-side');}catch(e){}
  btn.addEventListener('click',()=>{
    if(mobile.matches)layout.classList.toggle('side-open');
    else{layout.classList.toggle('no-side');
      try{localStorage.setItem('biblioteca-filtros',layout.classList.contains('no-side')?'fechado':'aberto');}catch(e){}}
    sync();});
  $('backdrop').addEventListener('click',()=>{layout.classList.remove('side-open');sync();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){layout.classList.remove('side-open');sync();}});
  mobile.addEventListener('change',sync);sync();
})();

fetch('data.json?v=2026-12-30-8').then(r=>{if(!r.ok)throw new Error(String(r.status));return r.json()}).then((/** @type {Catalogo} */ data)=>{
  items=data.itens;
  /** @type {Record<Status,number>} */ const by={open:0,rea:0,check:0};
  for(const it of items)by[tagOf(it)[0]]++;
  /** @type {[number,string,string][]} */ const stats=[[items.length,'recursos catalogados',''],[data.categorias.length,'categorias',''],
               [by.open,'código aberto','open'],[by.rea,'sinalizados REA','rea'],
               [by.check,'verificar por item','check']];
  statsEl.replaceChildren(...stats.map(([n,label,cls])=>{
    const s=el('div','stat '+cls),num=el('div','n','0');
    s.append(num,el('div','l',label));animateCount(num,n);return s;
  }));

  const counts=new Map();
  for(const it of items)counts.set(it.categoria_id,(counts.get(it.categoria_id)||0)+1);
  /** @param {number} id @param {string} label @param {number} n */
  const mkChip=(id,label,n)=>{
    const b=el('button','chip');b.type='button';b.dataset.cat=String(id);
    b.append(document.createTextNode(label));
    const s=el('small','',String(n));b.append(s);
    b.setAttribute('aria-pressed',String(id===activeCat));
    b.addEventListener('click',()=>{activeCat=(activeCat===id&&id!==0)?0:id;syncChips();render()});
    return b;
  };
  catsEl.append(mkChip(0,'Todas',items.length));
  for(const c of data.categorias)catsEl.append(mkChip(c.id,c.id+'. '+c.nome,counts.get(c.id)||0));
  function syncChips(){for(const b of /** @type {HTMLCollectionOf<HTMLElement>} */(catsEl.children))b.setAttribute('aria-pressed',String(Number(b.dataset.cat)===activeCat))}
  const tagCounts=new Map();
  for(const it of items)for(const t of it.tags||[])tagCounts.set(t,(tagCounts.get(t)||0)+1);
  const tagsEl=$('tags');
  for(const [t,n] of [...tagCounts.entries()].sort((a,b)=>b[1]-a[1]).slice(0,14)){
    const b=el('button','chip');b.type='button';b.dataset.tag=t;
    b.append(document.createTextNode(t));b.append(el('small','',String(n)));
    b.setAttribute('aria-pressed','false');
    b.addEventListener('click',()=>{activeTag=activeTag===t?'':t;
      for(const x of /** @type {HTMLCollectionOf<HTMLElement>} */(tagsEl.children))x.setAttribute('aria-pressed',String(x.dataset.tag===activeTag));
      render()});
    tagsEl.append(b);
  }

  for(const b of /** @type {HTMLCollectionOf<HTMLElement>} */($('status').children))b.addEventListener('click',()=>{
    activeStatus=/** @type {Status|''} */(b.dataset.st||'');
    for(const x of /** @type {HTMLCollectionOf<HTMLElement>} */($('status').children))x.setAttribute('aria-pressed',String(x===b));
    render();
  });
  /** @type {ReturnType<typeof setTimeout>} */ let deb; q.addEventListener('input',()=>{clearTimeout(deb);deb=setTimeout(()=>render(),120)});
  sortSel.addEventListener('change',()=>{if(sortSel.value==='descobrir')descobrirSeed=Math.random();render()});
  for(const b of /** @type {HTMLCollectionOf<HTMLElement>} */($('faixa').children))b.addEventListener('click',()=>{
    activeFaixa=b.dataset.fx||'';
    for(const x of /** @type {HTMLCollectionOf<HTMLElement>} */($('faixa').children))x.setAttribute('aria-pressed',String(x===b));
    render();
  });

  const params=new URLSearchParams(location.search);
  if(params.get('q'))q.value=params.get('q')||'';
  if(params.get('cat')){activeCat=Number(params.get('cat'))||0;syncChips();}
  if(params.get('status')){activeStatus=/** @type {Status|''} */(params.get('status')||'');
    for(const x of /** @type {HTMLCollectionOf<HTMLElement>} */($('status').children))x.setAttribute('aria-pressed',String(x.dataset.st===activeStatus));}
  if(params.get('faixa')){activeFaixa=params.get('faixa')||'';
    for(const x of /** @type {HTMLCollectionOf<HTMLElement>} */($('faixa').children))x.setAttribute('aria-pressed',String(x.dataset.fx===activeFaixa));}
  if(params.get('tag')){activeTag=params.get('tag')||'';
    for(const x of /** @type {HTMLCollectionOf<HTMLElement>} */(tagsEl.children))x.setAttribute('aria-pressed',String(x.dataset.tag===activeTag));}
  if(params.get('sort'))sortSel.value=params.get('sort')||'score';
  render();
}).catch(()=>{count.textContent='Não foi possível carregar o catálogo.'});
