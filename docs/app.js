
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
/* Servidor de IA (Cloudflare Worker, ver worker/README.md). Cole aqui a URL
   publicada no deploy, ex.: "https://biblioteca-ia.<subdominio>.workers.dev".
   Vazio = botão "Refinar com IA" avisa que ainda não foi conectado e a
   seleção local segue funcionando. Nenhuma chave mora neste site. */
const IA_WORKER_URL="https://biblioteca-ia.albinobrancox.workers.dev/";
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
let onlyOpen=false,scoreMin=0;
/* Seleção vinda de link compartilhado ainda é o estado atual? */
let montarDoLink=false;
/** Ids selecionados para comparar (máx. 3), na ordem de escolha. @type {string[]} */
const compareIds=[];
/** @type {Item|null} */ let current=null;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

/** @param {Item} it @returns {[Status,string]} */
function tagOf(it){
  if(it.sinalizacao.includes('✅')&&!it.rea)return['open','Código aberto'];
  if(it.rea)return['rea','REA'];
  return['check','Híbrido'];
}
/** @template {keyof HTMLElementTagNameMap} K @param {K} tag @param {string} [cls] @param {string} [text] @returns {HTMLElementTagNameMap[K]} */
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}

const io=('IntersectionObserver' in window&&!reduced)?new IntersectionObserver((es,obs)=>{
  for(const e of es)if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target)}
},{rootMargin:'60px'}):null;

/* Busca por significado, 100% local (sem IA, sem cota): sinônimos e
   intenção em pt-BR expandem cada palavra para termos/tags reais do
   acervo. Relevância pondera nome > tags > categoria > descrição. */
/** @type {Record<string,string[]>} */
const SINONIMOS={
  jogo:['game','3d','personagem','sprite'],game:['jogo','3d','sprite'],
  loja:['ecommerce','saas','checkout'],
  pagamento:['checkout','pix','saas'],vender:['loja','landing','saas'],
  login:['auth','autenticacao','saas'],cadastro:['login','auth','saas'],
  video:['motion','animacao'],filme:['video','motion'],
  imagem:['foto','ilustracao','icones'],foto:['imagem','midia'],
  agente:['agentes','mcp','skills','chatbot'],chatbot:['agentes','mcp'],
  site:['landing','css','design-system'],pagina:['landing','css','scroll'],
  app:['react','design-system','api'],mobile:['react','design-system'],
  dados:['api','planilha','grafico'],grafico:['dados','dashboard'],
  texto:['documentacao','seo','conteudo'],blog:['seo','conteudo','landing'],
  teste:['testes','qualidade'],seguranca:['qualidade','testes'],
  desenho:['imagem','icones','animacao'],musica:['audio'],som:['audio'],
  fonte:['fontes','tipografia'],icone:['icones'],animacao:['motion','scroll'],
};
const BUSCA_STOP=new Set(['com','de','do','da','para','pra','um','uma','e','o','a','em','no','na','que','meu','minha']);
/** Por que casou (tags via sinônimo), por id — só para a busca atual.
    @type {Map<string,string[]>} */
const buscaCasou=new Map();
/** @param {Item} it @param {string[]} tokens @returns {number} relevância; -1 = não casa */
function relevancia(it,tokens){
  const nome=norm(it.nome),desc=norm(it.descricao),cat=norm(it.categoria),
    resto=norm(it.licenca_ou_condicoes+' '+it.como_integrar+' '+(it.autor||'')),
    tags=(it.tags||[]).map(norm),idNome=nome+' '+norm(it.id)+' '+norm(it.autor||'');
  /* Fronteira de palavra nos textos: "auth" não casa "author".
     No nome/id/autor e nas tags, vale pedaço da palavra: digitar
     "hyper" acha HyperFrames, "pixi" acha PixiJS. */
  const contem=(/** @type {string} */ texto,/** @type {string} */ exp)=>
    new RegExp('(^|[^a-z0-9])'+exp.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(s)?([^a-z0-9]|$)').test(texto);
  let total=0;
  /** @type {string[]} */
  const casou=[];
  for(const tok of tokens){
    let melhor=0;
    /* Sinônimo também por começo da palavra: "jog" expande como "jogo". */
    const sinonimos=new Set(SINONIMOS[tok]||[]);
    if(tok.length>=3)for(const chave of Object.keys(SINONIMOS))
      if(chave.startsWith(tok))for(const s of SINONIMOS[chave])sinonimos.add(s);
    for(const exp of [tok,...sinonimos]){
      const peso=exp===tok?1:0.65;
      if(contem(nome,exp))melhor=Math.max(melhor,8*peso);
      else if(exp.length>=2&&idNome.includes(exp))melhor=Math.max(melhor,7*peso);
      if(tags.includes(exp)||(exp.length>=3&&tags.some(t=>t.startsWith(exp)))){melhor=Math.max(melhor,6*peso);
        if(exp!==tok&&!casou.includes(exp))casou.push(exp);}
      if(contem(cat,exp))melhor=Math.max(melhor,4*peso);
      if(contem(desc,exp))melhor=Math.max(melhor,3*peso);
      if(contem(resto,exp))melhor=Math.max(melhor,1*peso);
    }
    if(!melhor)return -1;
    total+=melhor;
  }
  if(casou.length)buscaCasou.set(it.id,casou);
  return total;
}
function filtered(){
  const bruto=norm(q.value.trim()).split(/\s+/).filter(Boolean);
  const tokens=bruto.filter(t=>!BUSCA_STOP.has(t));
  const termo=tokens.length?tokens:bruto;
  buscaCasou.clear();
  /** @type {Map<string,number>} */ const rel=new Map();
  let list=items.filter(it=>{
    if(activeCat&&it.categoria_id!==activeCat)return false;
    if(activeStatus&&tagOf(it)[0]!==activeStatus)return false;
    if(onlyOpen&&tagOf(it)[0]!=='open')return false;
    if(scoreMin&&(it.score||0)<scoreMin)return false;
    if(activeFaixa&&it.faixa!==activeFaixa)return false;
    if(activeTag&&!(it.tags||[]).includes(activeTag))return false;
    if(termo.length){
      const r=relevancia(it,termo);
      if(r<0)return false;
      rel.set(it.id,r);
    }
    return true;
  });
  /* Com texto e ordenação padrão, relevância manda; ordenação escolhida
     pela pessoa (A–Z, categoria…) continua respeitada. */
  if(termo.length&&sortSel.value==='score')
    list.sort((a,b)=>(rel.get(b.id)||0)-(rel.get(a.id)||0)||(b.score||0)-(a.score||0)||a.nome.localeCompare(b.nome,'pt-BR'));
  else if(sortSel.value==='score')list.sort((a,b)=>(b.score||0)-(a.score||0)||a.nome.localeCompare(b.nome,'pt-BR'));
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
  const casou=buscaCasou.get(it.id);
  if(casou&&casou.length)c.append(el('div','busca-casou','busca casou: '+casou.join(' · ')));
  const meta=el('div','meta');
  const lic=it.licenca_ou_condicoes.length>90?it.licenca_ou_condicoes.slice(0,90).trimEnd()+'…':it.licenca_ou_condicoes;
  const l1=el('div');l1.append(el('b','','Licença: '),document.createTextNode(lic));
  const open=()=>showDetail(it);
  const det=el('button','details-btn','Detalhes');det.type='button';
  det.setAttribute('aria-label','Detalhes de '+it.nome);
  det.addEventListener('click',e=>{e.stopPropagation();open()});
  const cmp=el('button','compare-btn',compareIds.includes(it.id)?'Na comparação':'Comparar');cmp.type='button';
  cmp.dataset.compareId=it.id;
  cmp.setAttribute('aria-pressed',String(compareIds.includes(it.id)));
  cmp.setAttribute('aria-label',(compareIds.includes(it.id)?'Remover ':'Adicionar ')+it.nome+(compareIds.includes(it.id)?' da comparação':' à comparação'));
  cmp.addEventListener('click',e=>{e.stopPropagation();toggleCompare(it.id)});
  const row=el('div','meta-row');row.append(l1,cmp,det);meta.append(row);c.append(meta);
  c.addEventListener('click',open);
  if(io)io.observe(c);else c.classList.add('in');
  return c;
}


/* ===== Comparar ferramentas (2–3 lado a lado) ===== */
/** @param {string} id */
function toggleCompare(id){
  const i=compareIds.indexOf(id);
  if(i>=0)compareIds.splice(i,1);
  else if(compareIds.length>=3){
    renderCompare('Máximo de 3 para comparar. Remova um para trocar.');
    return;
  }
  else compareIds.push(id);
  renderCompare('');
}
/** @param {string} aviso */
function renderCompare(aviso){
  const selecionados=compareIds.map(id=>items.find(it=>it.id===id)).filter(Boolean);
  /* Botões nos cards já renderizados refletem a seleção sem re-renderizar tudo. */
  for(const b of /** @type {NodeListOf<HTMLButtonElement>} */(document.querySelectorAll('[data-compare-id]'))){
    const dentro=compareIds.includes(b.dataset.compareId||'');
    b.setAttribute('aria-pressed',String(dentro));
    b.textContent=dentro?'Na comparação':'Comparar';
  }
  const bar=$('compareBar');
  bar.hidden=selecionados.length===0;
  $('compareRotulo').textContent='Comparar ('+selecionados.length+'/3)';
  $('compareAviso').textContent=aviso;
  const chips=$('compareChips');chips.replaceChildren();
  for(const it of selecionados){
    if(!it)continue;
    const chip=el('span','compare-chip');
    chip.append(el('span','',it.nome));
    const x=el('button','','×');x.type='button';
    x.setAttribute('aria-label','Remover '+it.nome+' da comparação');
    x.addEventListener('click',()=>toggleCompare(it.id));
    chip.append(x);chips.append(chip);
  }
  const panel=$('comparePanel');
  panel.hidden=selecionados.length<2;
  const grid2=$('compareGrid');grid2.replaceChildren();
  if(selecionados.length>=2){
    $('compareTitle').textContent='Comparando '+selecionados.length+' ferramentas';
    for(const it of selecionados){
      if(!it)continue;
      const col=el('article','compare-col');
      col.append(el('div','cat',it.categoria_id+'. '+it.categoria));
      const h=el('h4');
      if(it.url){const a=el('a','',it.nome);a.href=it.url;a.target='_blank';a.rel='noopener noreferrer';h.append(a);}
      else h.textContent=it.nome;
      col.append(h);
      const[cls,label]=tagOf(it);
      const tags=el('div','tags');tags.append(el('span','tag '+cls,label));
      const s=el('span','score');s.append(el('b','',String(it.score)),document.createTextNode(' · '+it.faixa));tags.append(s);
      col.append(tags);
      const dl=el('dl');
      /** @type {[string,string][]} */ const linhas=[
        ['Nota',it.score+' de 100 · faixa '+it.faixa],
        ['Sinalização',label+' — '+it.sinalizacao],
        ['Licença',it.licenca_ou_condicoes],
        ['Categoria',it.categoria_id+'. '+it.categoria],
        ['Tags',(it.tags||[]).join(' · ')||'—'],
        ['Como integrar',it.como_integrar],
      ];
      for(const [k,v] of linhas){
        const div=el('div');div.append(el('dt','',k),el('dd','',v));dl.append(div);
      }
      col.append(dl);
      if(it.url){
        const a=el('a','btn','Abrir recurso oficial');a.href=it.url;a.target='_blank';a.rel='noopener noreferrer';
        col.append(a);
      }
      grid2.append(col);
    }
  }
}
function clearCompare(){compareIds.length=0;renderCompare('');}
$('compareClear').addEventListener('click',clearCompare);
$('compareBarClear').addEventListener('click',clearCompare);
$('compareGo').addEventListener('click',()=>{
  if(compareIds.length<2){renderCompare('Escolha pelo menos 2 ferramentas nos cards.');return;}
  renderCompare('');
  $('comparePanel').scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
});

function activeCount(){return (activeCat?1:0)+((activeStatus&&!onlyOpen)?1:0)+(onlyOpen?1:0)+(scoreMin?1:0)+(activeFaixa?1:0)+(activeTag?1:0)+(q.value.trim()?1:0)}
function syncUrl(){
  const p=new URLSearchParams();
  if(q.value.trim())p.set('q',q.value.trim());
  if(activeCat)p.set('cat',String(activeCat));
  if(activeStatus)p.set('status',activeStatus);
  if(onlyOpen)p.set('aberto','1');
  if(scoreMin)p.set('nota',String(scoreMin));
  if(activeFaixa)p.set('faixa',activeFaixa);
  if(activeTag)p.set('tag',activeTag);
  if(sortSel.value!=='score')p.set('sort',sortSel.value);
  if(montarDoLink){
    const atual=new URLSearchParams(location.search);
    if(atual.get('projeto'))p.set('projeto',atual.get('projeto')||'');
    if(atual.get('sel'))p.set('sel',atual.get('sel')||'');
  }
  history.replaceState(null,'',p.toString()?'?'+p:location.pathname);
  const n=activeCount(),badge=$('filterCount');
  badge.hidden=n===0;badge.textContent=String(n);
  $('clearFilters').hidden=n===0;
}
/* "Só código aberto" e o filtro de sinalização são espelhos: ligar um
   ajusta o outro, para nunca existir estado impossível (ex.: REA + só ✅). */
function syncLicenca(){
  for(const b of /** @type {HTMLCollectionOf<HTMLElement>} */($('status').children))
    b.setAttribute('aria-pressed',String((b.dataset.st||'')===activeStatus));
  $('onlyOpen').setAttribute('aria-pressed',String(onlyOpen));
}
function syncScoreMin(){
  for(const b of /** @type {HTMLCollectionOf<HTMLElement>} */($('scoreMin').children))
    b.setAttribute('aria-pressed',String(Number(b.dataset.min||0)===scoreMin));
}
function clearFilters(){
  activeCat=0;activeStatus='';onlyOpen=false;scoreMin=0;activeFaixa='';activeTag='';q.value='';
  syncLicenca();syncScoreMin();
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

fetch('data.json?v=2026-12-30-9').then(r=>{if(!r.ok)throw new Error(String(r.status));return r.json()}).then((/** @type {Catalogo} */ data)=>{
  items=data.itens;
  /** @type {Record<Status,number>} */ const by={open:0,rea:0,check:0};
  for(const it of items)by[tagOf(it)[0]]++;
  /** @type {[number,string,string][]} */ const stats=[[items.length,'recursos catalogados',''],[data.categorias.length,'categorias',''],
               [by.open,'código aberto','open'],[by.rea,'sinalizados REA','rea'],
               [by.check,'híbrido','check']];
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
    onlyOpen=activeStatus==='open';
    syncLicenca();
    render();
  });
  $('onlyOpen').addEventListener('click',()=>{
    onlyOpen=!onlyOpen;
    activeStatus=onlyOpen?'open':'';
    syncLicenca();
    render();
  });
  for(const b of /** @type {HTMLCollectionOf<HTMLElement>} */($('scoreMin').children))b.addEventListener('click',()=>{
    scoreMin=Number(b.dataset.min||0);
    syncScoreMin();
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
    onlyOpen=activeStatus==='open';}
  if(params.get('aberto')==='1'){onlyOpen=true;activeStatus='open';}
  syncLicenca();
  if(params.get('nota')){scoreMin=Number(params.get('nota'))||0;syncScoreMin();}
  if(params.get('faixa')){activeFaixa=params.get('faixa')||'';
    for(const x of /** @type {HTMLCollectionOf<HTMLElement>} */($('faixa').children))x.setAttribute('aria-pressed',String(x.dataset.fx===activeFaixa));}
  if(params.get('tag')){activeTag=params.get('tag')||'';
    for(const x of /** @type {HTMLCollectionOf<HTMLElement>} */(tagsEl.children))x.setAttribute('aria-pressed',String(x.dataset.tag===activeTag));}
  if(params.get('sort'))sortSel.value=params.get('sort')||'score';
  render();
  /* Link compartilhado: restaura prompt + seleção sem chamar IA. */
  if(!restaurarDoLink(params)&&
     /** @type {HTMLTextAreaElement} */($('montar-prompt')).value.trim().length>=3)rodarLocal(false);
}).catch(()=>{count.textContent='Não foi possível carregar o catálogo.'});

/* ===== Montar meu projeto =====
   Recomendador local, sem chave e sem custo: vocabulário de intenções em
   pt-BR pontua o acervo e monta, por frente relevante, maior nota +
   alternativa + curinga. Nenhuma chamada externa: tudo roda no navegador
   sobre o catálogo já carregado. */
/** @typedef {{id:string,label:string,keys:string[],tags:string[],cats:number[],playbook?:[string,string]}} Frente */
/** @typedef {{item:Item,papel:string,motivo:string}} Escolha */
/** @type {Frente[]} */
const FRENTES=[
 {id:'landing',label:'Página que converte',keys:['landing','pagina de vendas','página de vendas','vender','curso','captura','leads','conversao','conversão','marketing','produto','lancamento','lançamento'],tags:['landing','design-system','css','scroll','animacao'],cats:[3,4],playbook:['landing-premium','Landing premium']},
 {id:'loja',label:'Loja e pagamento',keys:['loja','ecommerce','e-commerce','vendas online','checkout','pagamento','pix','assinatura','saas','login','cadastro','dashboard','painel','sistema','plataforma','usuarios','usuários'],tags:['saas','login','api','react','design-system'],cats:[3,8],playbook:['saas-login-pagamento','SaaS com login e pagamento']},
 {id:'video',label:'Vídeo e motion',keys:['video','vídeo','motion','reels','youtube','animacao de produto','animação de produto','comercial','trailer','editar video'],tags:['video','animacao','audio'],cats:[5,4],playbook:['video-de-produto','Vídeo de produto']},
 {id:'agente',label:'Agente e automação',keys:['agente','chatbot','assistente','automacao','automação','mcp','skill','workflow','atendimento','whatsapp','bot'],tags:['agentes','skills','mcp','prompts'],cats:[1,2],playbook:['agente-mcp-skills','Agente com MCP e skills']},
 {id:'imagem',label:'Imagem e mídia',keys:['imagem','foto','ilustracao','ilustração','design','logo','identidade','icone','ícone','fonte','tipografia','banner','arte'],tags:['imagem','icones','fontes','design-system'],cats:[6,7]},
 {id:'ia',label:'IA generativa',keys:['gerar imagem','gerar texto','ia generativa','modelo','llm','rag','embeddings','transcrever','audio','áudio','musica','música','voz'],tags:['ia-generativa','audio','imagem','api'],cats:[7,8],playbook:['app-ia-generativa','App de IA generativa']},
 {id:'dados',label:'Dados e APIs',keys:['dados','api','banco de dados','planilha','relatorio','relatório','grafico','gráfico','scraping','integracao','integração'],tags:['dados','api'],cats:[8]},
 {id:'jogo',label:'Jogo e 3D',keys:['jogo','game','3d','webgl','personagem','cenario','cenário'],tags:['3d','animacao','imagem'],cats:[4,6]},
 {id:'mobile',label:'App mobile',keys:['mobile','celular','android','iphone','ios','aplicativo','app'],tags:['react','design-system','api'],cats:[3]},
 {id:'conteudo',label:'Conteúdo e SEO',keys:['blog','conteudo','conteúdo','seo','artigos','noticias','notícias','portal','revista'],tags:['seo','documentacao','landing'],cats:[3,10],playbook:['site-conteudo-seo','Site de conteúdo e SEO']},
 {id:'qualidade',label:'Qualidade e testes',keys:['teste','testes','qualidade','seguranca','segurança','performance','acessibilidade','deploy'],tags:['qualidade','testes','acessibilidade','performance'],cats:[9]},
];
/** @type {Escolha[]} */ let montarSelecao=[];
/** @type {string} */ let montarPrompt='';

/** @param {string} s @returns {string} */
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
/** @param {Item} it @param {Frente} f @param {string} texto @returns {number} */
function pontuaFrente(it,f,texto){
  let p=0;
  for(const t of it.tags||[])if(f.tags.includes(t))p+=3;
  if(f.cats.includes(it.categoria_id))p+=2;
  const desc=norm(it.nome+' '+it.descricao);
  for(const w of texto.split(/\s+/))if(w.length>3&&desc.includes(w))p+=0.6;
  return p+(it.score||0)/50;
}
/** @param {string} prompt @returns {{frentes:{frente:Frente,escolhas:Escolha[]}[],playbooks:[string,string][]}} */
function recomendarLocal(prompt){
  const texto=norm(prompt);
  /* Fronteira de palavra: "pagamento" não pode ativar a frente de "game". */
  const casa=/** @param {string} k */ k=>new RegExp('(^|[^a-z0-9])'+norm(k).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z0-9]|$)').test(texto);
  const ativas=FRENTES.map(f=>({f,hit:f.keys.some(casa)}))
    .filter(x=>x.hit).map(x=>x.f).slice(0,4);
  const frentesUsadas=ativas.length?ativas:[{id:'geral',label:'Base do projeto',keys:[],tags:['agentes','design-system','qualidade'],cats:[1,3]}];
  const usados=new Set();
  const frentes=frentesUsadas.map(f=>{
    const ordenados=items.map(it=>({item:it,pontos:pontuaFrente(it,f,texto)}))
      .filter(x=>x.pontos>2.5).sort((a,b)=>b.pontos-a.pontos);
    /** @type {Escolha[]} */ const escolhas=[];
    const livre=ordenados.filter(x=>!usados.has(x.item.id));
    const topo=livre[0];
    /** Por que entrou, só com dado do acervo: nota/faixa + tags que casam com a frente. @param {Item} it @returns {string} */
    const porque=it=>{
      const casa=(it.tags||[]).filter(t=>f.tags.includes(t));
      return 'nota '+it.score+' ('+it.faixa+')'+(casa.length?', casa com: '+casa.join(' · '):', categoria '+it.categoria)+'.';
    };
    if(topo){escolhas.push({item:topo.item,papel:'Maior nota',motivo:'Puxa a frente "'+f.label.toLowerCase()+'": '+porque(topo.item)});usados.add(topo.item.id);}
    const alt=livre.find(x=>!usados.has(x.item.id)&&topo&&x.item.categoria_id!==topo.item.categoria_id);
    if(alt){escolhas.push({item:alt.item,papel:'Alternativa',motivo:'Outro estilo para o mesmo objetivo ('+alt.item.categoria+'), evita a receita óbvia: '+porque(alt.item)});usados.add(alt.item.id);}
    const cur=livre.find(x=>!usados.has(x.item.id)&&(x.item.faixa==='nicho'||x.item.faixa==='experimental'));
    if(cur){escolhas.push({item:cur.item,papel:'Curinga de nicho',motivo:'Menos óbvio, pode dar identidade própria ao projeto: '+porque(cur.item)});usados.add(cur.item.id);}
    return{frente:f,escolhas};
  }).filter(g=>g.escolhas.length);
  /** @type {[string,string][]} */ const playbooks=[];
  for(const f of ativas)if(f.playbook&&!playbooks.some(p=>f.playbook&&p[0]===f.playbook[0]))playbooks.push(f.playbook);
  return{frentes,playbooks};
}
/** Último resultado exibido (para Trocar re-renderizar sem perder playbooks).
    @type {{frentes:{frente:Frente,escolhas:Escolha[]}[],playbooks:[string,string][]}|null} */
let montarResultado=null;
/** Itens já descartados via Trocar nesta seleção: não voltam de imediato. @type {Set<string>} */
const montarDescartados=new Set();
/** @param {Escolha} e @param {{frente:Frente,escolhas:Escolha[]}} g @returns {HTMLElement} */
function montarCard(e,g){
  const c=card(e.item);c.classList.add('montar-card');
  const role=el('div','role',e.papel+' · por quê');c.prepend(role);
  const mot=el('p','motivo',e.motivo);
  const meta=c.querySelector('.meta');if(meta)c.insertBefore(mot,meta);else c.append(mot);
  const trocar=el('button','trocar-btn','Trocar');trocar.type='button';
  trocar.setAttribute('aria-label','Trocar '+e.item.nome+' por outra alternativa');
  trocar.addEventListener('click',ev=>{ev.stopPropagation();trocarEscolha(g,e)});
  const row=c.querySelector('.meta-row');if(row)row.append(trocar);else c.append(trocar);
  return c;
}
/** Substitui uma escolha por outra da mesma frente, mantendo o papel.
    @param {{frente:Frente,escolhas:Escolha[]}} g @param {Escolha} e */
function trocarEscolha(g,e){
  const frente=g.frente.tags.length||g.frente.cats.length?g.frente
    :{id:'ia',label:g.frente.label,keys:[],tags:e.item.tags||[],cats:[e.item.categoria_id]};
  const emUso=new Set(montarSelecao.map(x=>x.item.id));
  const texto=norm(montarPrompt);
  let candidatos=items.filter(it=>!emUso.has(it.id)&&!montarDescartados.has(it.id))
    .map(it=>({item:it,pontos:pontuaFrente(it,frente,texto)}))
    .filter(x=>x.pontos>2.5).sort((a,b)=>b.pontos-a.pontos);
  if(e.papel==='Curinga de nicho')
    candidatos=candidatos.filter(x=>x.item.faixa==='nicho'||x.item.faixa==='experimental');
  if(e.papel==='Alternativa'){
    const topo=g.escolhas.find(x=>x.papel==='Maior nota');
    const outraCat=candidatos.filter(x=>!topo||x.item.categoria_id!==topo.item.categoria_id);
    if(outraCat.length)candidatos=outraCat;
  }
  const novo=candidatos[0];
  if(!novo){montarStatus('Sem substituta para '+e.item.nome+' nesta frente.');return;}
  const antigo=e.item;
  montarDescartados.add(antigo.id);
  const casa=(novo.item.tags||[]).filter(t=>frente.tags.includes(t));
  e.item=novo.item;
  e.motivo='Trocado por você, mantendo o papel de '+e.papel.toLowerCase()+': nota '+novo.item.score+
    ' ('+novo.item.faixa+')'+(casa.length?', casa com: '+casa.join(' · '):', categoria '+novo.item.categoria)+'.';
  if(montarResultado)mostrarSelecao(montarResultado,true);
  $('montar-preview').hidden=true;
  montarStatus('Trocado: '+antigo.nome+' → '+novo.item.nome+'. Copiar e Refinar usam a seleção nova.');
}
/** @param {{frentes:{frente:Frente,escolhas:Escolha[]}[],playbooks:[string,string][]}} r
    @param {boolean} [manterDescartados] true ao re-renderizar após Trocar */
function mostrarSelecao(r,manterDescartados){
  montarResultado=r;
  if(!manterDescartados)montarDescartados.clear();
  montarSelecao=r.frentes.flatMap(g=>g.escolhas);
  const box=$('montar-result');box.replaceChildren();
  for(const g of r.frentes){
    const sec=el('div','montar-front');
    sec.append(el('h3','',g.frente.label));
    const grid2=el('div','montar-grid');
    for(const e of g.escolhas)grid2.append(montarCard(e,g));
    sec.append(grid2);box.append(sec);
  }
  if(r.playbooks.length){
    const p=el('p','montar-play');p.append(el('b','','Playbook: '));
    r.playbooks.forEach((pb,i)=>{
      if(i)p.append(document.createTextNode(' · '));
      const a=el('a','',pb[1]);
      a.href='https://github.com/deivid-wce/biblioteca-ia/blob/main/playbooks/'+pb[0]+'.md';
      a.rel='noopener noreferrer';p.append(a);
    });
    box.append(p);
  }
  $('montar-copy').hidden=montarSelecao.length===0;
  $('montar-ia').hidden=montarSelecao.length===0;
  $('montar-share').hidden=montarSelecao.length===0;
}
/** Prompt local bem montado (fallback sem IA): mesmo esqueleto do gerado. @returns {string} */
function promptDaSelecao(){
  const linhas=montarSelecao.map(e=>'- '+e.item.nome+' ('+(e.item.url||'sem URL')+') — '+e.papel.toLowerCase()+
    ', nota '+e.item.score+'/'+e.item.faixa+'. Licença: '+e.item.licenca_ou_condicoes+
    '. Sinalização: '+e.item.sinalizacao+'. Papel no projeto: '+e.motivo+
    ' Como integrar: '+e.item.como_integrar+'.');
  return 'Objetivo\n'+montarPrompt+'\n\n'+
    'Antes de começar, consulte a Biblioteca IA '+
    '(https://raw.githubusercontent.com/deivid-wce/biblioteca-ia/main/llms.txt) e siga o AGENTS.md.\n\n'+
    'Stack e ferramentas (sugeridas pela plataforma)\n'+linhas.join('\n')+'\n\n'+
    'Regras\n'+
    '- Respeite a licença e a sinalização de cada item: código aberto, reutilizar seguindo a licença; '+
    'REA, não copiar, estudar/reimaginar dentro da lei; híbrido, conferir a licença do item específico antes de usar.\n'+
    '- Design com sistema visual próprio, sem cara de IA: nada de degradê roxo, glassmorphism, glow ou template genérico. Pouco texto na tela, ação imediata.\n'+
    '- Acessibilidade e performance: contraste, foco visível, teclado, alvos de toque, responsivo e rápido.\n'+
    '- Segurança: nunca exponha chaves, tokens ou senhas no cliente nem em repositório público; segredo só em servidor/variável de ambiente.\n\n'+
    'Critérios de aceite e testes\n'+
    '- Implemente em passos pequenos e ordenados.\n'+
    '- Teste cada funcionalidade exercitando o comportamento real após implementar, não só sintaxe/tipos, e relate a evidência.';
}
function montarStatus(/** @type {string} */ t){$('montar-status').textContent=t}
function limparSelecao(){
  montarSelecao=[];montarPrompt='';montarResultado=null;montarDescartados.clear();
  $('montar-result').replaceChildren();
  $('montar-copy').hidden=true;
  $('montar-ia').hidden=true;
  $('montar-share').hidden=true;
  $('montar-link').hidden=true;
  $('montar-preview').hidden=true;
  montarStatus('');
}
/** @param {boolean} [explicito] clique no botão/exemplo; ao digitar, sem erro nem roubo de foco */
function rodarLocal(explicito){
  montarDoLink=false;
  /** @type {HTMLTextAreaElement} */ const ta=$('montar-prompt');
  montarPrompt=ta.value.trim();
  if(montarPrompt.length<3){
    limparSelecao();
    if(explicito){montarStatus('Descreva o projeto em uma frase.');ta.focus();}
    return null;
  }
  if(!items.length){montarStatus('Carregando o catálogo… a seleção monta sozinha em segundos.');return null;}
  const r=recomendarLocal(montarPrompt);
  mostrarSelecao(r);
  montarStatus(montarSelecao.length+' ferramentas selecionadas do acervo.');
  return r;
}
$('montar-go').addEventListener('click',()=>rodarLocal(true));
/* Seleção ao vivo: digitar já filtra, sem precisar clicar no botão. */
/** @type {ReturnType<typeof setTimeout>} */ let montarDeb;
$('montar-prompt').addEventListener('input',()=>{
  clearTimeout(montarDeb);
  montarDeb=setTimeout(()=>rodarLocal(false),250);
});
/* Copiar prompt: a IA escreve um prompt completo a partir da ideia +
   ferramentas sugeridas. Cota/erro/Worker antigo: copia o fallback local.
   A escrita na área de transferência começa ainda no clique (gesto do
   usuário): ClipboardItem aceita a Promise do texto que a IA ainda vai
   gerar. writeText depois do fetch perde o gesto e o navegador nega. */
/** Última tentativa de cópia, síncrona. @param {string} texto @returns {boolean} */
function copiarComTextarea(texto){
  const ta=document.createElement('textarea');
  ta.value=texto;ta.setAttribute('readonly','');
  ta.style.position='fixed';ta.style.opacity='0';
  document.body.append(ta);ta.select();
  let ok=false;
  try{ok=document.execCommand('copy');}catch{ok=false;}
  ta.remove();
  return ok;
}
/** @param {string} texto @returns {Promise<boolean>} */
async function copiarTexto(texto){
  try{await navigator.clipboard.writeText(texto);return true;}
  catch{return copiarComTextarea(texto);}
}
/** Inicia a cópia dentro do gesto, antes de o texto existir.
    @param {Promise<string>} promessaTexto @returns {Promise<boolean>} */
function iniciarCopia(promessaTexto){
  try{
    if(navigator.clipboard&&navigator.clipboard.write&&typeof ClipboardItem!=='undefined'){
      const item=new ClipboardItem({'text/plain':
        promessaTexto.then(t=>new Blob([t],{type:'text/plain'}))});
      return navigator.clipboard.write([item]).then(()=>true,
        ()=>promessaTexto.then(copiarTexto));
    }
  }catch{/* cai para o caminho comum abaixo */}
  return promessaTexto.then(copiarTexto);
}
/** @returns {Promise<{texto:string,aviso:string}>} */
async function gerarTextoPrompt(){
  let texto='',aviso='';
  try{
    if(!IA_WORKER_URL)throw new Error('sem worker');
    const r=await fetch(IA_WORKER_URL,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({modo:'prompt',prompt:montarPrompt,
        ferramentas:montarSelecao.map(e=>({id:e.item.id,papel:e.papel,motivo:e.motivo}))})});
    if(!r.ok){
      const erro=await r.json().catch(()=>null);
      if(r.status===429&&erro&&erro.erro==='cota_esgotada')
        aviso='Cota de IA de hoje acabou — volta às 21h. Utilize seleção local.';
      throw new Error(String(r.status));
    }
    const dados=/** @type {{prompt_melhorado?:string}} */(await r.json());
    if(!dados.prompt_melhorado||dados.prompt_melhorado.length<200)throw new Error('vazio');
    texto=dados.prompt_melhorado;
  }catch{
    texto=promptDaSelecao();
    if(!aviso)aviso='IA indisponível agora — prompt local copiado.';
  }
  return {texto,aviso};
}
async function copiarPromptGerado(){
  if(montarPrompt.length<3||!montarSelecao.length)return;
  const btn=/** @type {HTMLButtonElement} */($('montar-copy'));
  btn.disabled=true;montarStatus('Gerando prompt com IA…');
  const resultado=gerarTextoPrompt();
  /* Ainda dentro do clique: o navegador aceita a Promise do texto. */
  const copia=iniciarCopia(resultado.then(r=>r.texto));
  const {texto,aviso}=await resultado;
  $('montar-preview-texto').textContent=texto;
  $('montar-preview').hidden=false;
  if(await copia){
    montarStatus(aviso||'Prompt gerado e copiado. Cole no seu agente.');
  }else{
    /** @type {HTMLDetailsElement} */($('montar-preview')).open=true;
    montarStatus((aviso?aviso+' ':'')+'Copiar automático falhou — use o botão Copiar na prévia abaixo.');
  }
  btn.disabled=false;
}
$('montar-copy').addEventListener('click',copiarPromptGerado);
/* Garantia manual: copiar direto da prévia, um clique, gesto fresco. */
$('montar-preview-copy').addEventListener('click',async()=>{
  const texto=$('montar-preview-texto').textContent||'';
  if(!texto)return;
  montarStatus(await copiarTexto(texto)
    ?'Prompt copiado. Cole no seu agente.'
    :'Não consegui copiar — selecione o texto da prévia e copie com Ctrl+C.');
});

/* Copiar ferramentas: texto curto e legível da seleção atual, para colar
   onde quiser. A restauração por link (?projeto=&sel=) segue funcionando
   para links já compartilhados — ver restaurarDoLink abaixo. */
/** @type {Record<string,string>} */
const CODIGO_PAPEL={m:'Maior nota',a:'Alternativa',c:'Curinga de nicho'};
/** @type {Record<string,string>} */
const PAPEL_CURTO={'Maior nota':'maior nota','Alternativa':'alternativa','Curinga de nicho':'curinga'};
/** @returns {string} */
function textoDasFerramentas(){
  const linha=/** @param {Escolha} e */ e=>{
    const licenca=(e.item.licenca_ou_condicoes||'').split(';')[0].trim();
    return '- '+e.item.nome+' ('+(PAPEL_CURTO[e.papel]||e.papel.toLowerCase())+
      ', nota '+e.item.score+(licenca?', '+licenca:'')+')'+
      (e.item.url?' — '+e.item.url:'');
  };
  const frentes=montarResultado?montarResultado.frentes:[];
  const corpo=frentes.length>1
    ? frentes.map(g=>g.frente.label+':\n'+g.escolhas.map(linha).join('\n')).join('\n\n')
    : montarSelecao.map(linha).join('\n');
  return 'Projeto: '+montarPrompt+'\n'+corpo;
}
/** @type {ReturnType<typeof setTimeout>|undefined} */ let montarShareTimer;
$('montar-share').addEventListener('click',async()=>{
  if(!montarSelecao.length)return;
  const btn=/** @type {HTMLButtonElement} */($('montar-share'));
  const texto=textoDasFerramentas();
  if(await copiarTexto(texto)){
    $('montar-link').hidden=true;
    btn.textContent='Copiado';
    clearTimeout(montarShareTimer);
    montarShareTimer=setTimeout(()=>{btn.textContent='Copiar ferramentas';},2500);
    montarStatus('Ferramentas copiadas. Cole onde quiser.');
  }else{
    const area=/** @type {HTMLTextAreaElement} */($('montar-link'));
    area.value=texto;area.hidden=false;area.focus();area.select();
    montarStatus('Copiar automático falhou — copie o texto abaixo.');
  }
});
/** Restaura a seleção de ?projeto=&sel= . Id inválido é ignorado.
    @param {URLSearchParams} params @returns {boolean} */
function restaurarDoLink(params){
  const sel=params.get('sel');if(!sel)return false;
  const porId=new Map(items.map(it=>[it.id,it]));
  /** @type {Map<string,{frente:Frente,escolhas:Escolha[]}>} */
  const grupos=new Map();
  for(const parte of sel.split(',')){
    const [frenteId,codigo,id]=parte.split('~');
    const item=porId.get(id||'');if(!item)continue;
    const frente=FRENTES.find(f=>f.id===frenteId)||
      {id:frenteId||'ia',label:frenteId==='ia'?'Seleção refinada pela IA':'Seleção compartilhada',keys:[],tags:[],cats:[]};
    if(!grupos.has(frente.id))grupos.set(frente.id,{frente,escolhas:[]});
    const papel=CODIGO_PAPEL[codigo||'']||'Alternativa';
    grupos.get(frente.id)?.escolhas.push({item,papel,
      motivo:'Veio no link compartilhado: nota '+item.score+' ('+item.faixa+'), '+
        ((item.tags||[]).length?'tags '+item.tags.join(' · '):'categoria '+item.categoria)+'.'});
  }
  const frentes=[...grupos.values()].filter(g=>g.escolhas.length);
  if(!frentes.length)return false;
  montarPrompt=(params.get('projeto')||'').slice(0,600);
  /** @type {HTMLTextAreaElement} */($('montar-prompt')).value=montarPrompt;
  montarDoLink=true;
  mostrarSelecao({frentes,playbooks:montarPrompt.length>=3?recomendarLocal(montarPrompt).playbooks:[]});
  montarStatus(montarSelecao.length+' ferramentas restauradas do link.');
  return true;
}
/* Refinar com IA: chama o Worker (a chave/conta fica lá, nunca aqui).
   Sem Worker configurado ou com erro, a seleção local permanece. */
async function refinarComIA(){
  if(!IA_WORKER_URL){montarStatus('IA ainda não conectada — seleção local mantida.');return;}
  if(montarPrompt.length<3||!montarSelecao.length)return;
  const btn=/** @type {HTMLButtonElement} */($('montar-ia'));
  btn.disabled=true;montarStatus('Refinando com IA…');
  try{
    const r=await fetch(IA_WORKER_URL,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({prompt:montarPrompt})});
    if(!r.ok){
      const erro=await r.json().catch(()=>null);
      if(r.status===429&&erro&&erro.erro==='cota_esgotada'){
        montarStatus('Cota de IA de hoje acabou — volta às 21h. Utilize seleção local.');
        return;
      }
      throw new Error(String(r.status));
    }
    const dados=/** @type {{selecao?:{id:string,papel:string,motivo:string}[]}} */(await r.json());
    const porId=new Map(items.map(it=>[it.id,it]));
    /** @type {Escolha[]} */ const escolhas=[];
    for(const e of dados.selecao||[]){
      const item=porId.get(e.id);if(!item)continue; // id fora do acervo: ignora
      escolhas.push({item,papel:['Maior nota','Alternativa','Curinga de nicho'].includes(e.papel)?e.papel:'Alternativa',
        motivo:String(e.motivo||'').slice(0,160)});
    }
    if(!escolhas.length)throw new Error('vazio');
    const playbooks=recomendarLocal(montarPrompt).playbooks;
    mostrarSelecao({frentes:[{frente:{id:'ia',label:'Seleção refinada pela IA',keys:[],tags:[],cats:[]},escolhas}],playbooks});
    montarStatus(escolhas.length+' ferramentas selecionadas pela IA.');
  }catch{
    montarStatus('IA indisponível agora — seleção local mantida.');
  }finally{btn.disabled=false;}
}
$('montar-ia').addEventListener('click',refinarComIA);
for(const ex of ['Landing para vender meu curso, com vídeo e animação','Loja online com login e pagamento','Agente de atendimento no WhatsApp','App que gera imagens com IA']){
  const b=el('button','chip',ex);b.type='button';
  b.addEventListener('click',()=>{/** @type {HTMLTextAreaElement} */($('montar-prompt')).value=ex;rodarLocal();});
  $('montar-ex').append(b);
}

/* Voltar ao topo: botão fixo no canto inferior direito, visível só
   depois de descer a página; clique rola de volta ao início. */
const toTopBtn=/** @type {HTMLButtonElement} */($('toTop'));
function atualizarToTop(){toTopBtn.hidden=window.scrollY<=400;}
window.addEventListener('scroll',atualizarToTop,{passive:true});
atualizarToTop();
toTopBtn.addEventListener('click',()=>{
  const semMovimento=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({top:0,behavior:semMovimento?'auto':'smooth'});
});
