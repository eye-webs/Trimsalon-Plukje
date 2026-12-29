const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const TAGS=['BIG','P','BR','STRONG','B','EM','I','U','S','H1','H2','H3','H4','UL','OL','LI','BLOCKQUOTE','A'];
const opmaak=h=>{const d=el('div','tekst');
 const kopie=(van,naar)=>van.childNodes.forEach(n=>{
  if(n.nodeType===3){naar.append(n.textContent);return}
  if(n.nodeType!==1||['SCRIPT','STYLE'].includes(n.tagName))return;
  if(!TAGS.includes(n.tagName)){kopie(n,naar);return}
  const e=el(n.tagName.toLowerCase()),u=n.getAttribute('href');
  if(u&&/^(https?:|mailto:|tel:|[a-z-]+\.html)/i.test(u))e.href=u;
  kopie(n,e);naar.append(e)});
 kopie(new DOMParser().parseFromString((h||'').replace(/\[groot\](.*?)\[\/groot\]/gi,'<big>$1</big>'),'text/html').body,d);return d};
const foto=(u,c)=>{const e=el('img','f '+(c||''));e.alt='';e.referrerPolicy='no-referrer';if(u)e.src=u;return e};
const link=(h,x,c)=>{const a=el('a',c,x);a.href=h==='home'?'index.html':h+'.html';return a};
fetch('content.json',{cache:'no-cache'}).then(r=>r.json()).then(C=>{
 function toon(){
  const p=C.paginas.find(p=>p.slug===document.body.dataset.p)||C.paginas[0];
  document.title=p.menu+' | '+C.naam;const logo=el('img');logo.src='logo.svg';logo.alt=C.naam;const thuis=link('home','');thuis.append(logo);naam.replaceChildren(thuis);
  menu.replaceChildren(...C.paginas.filter(q=>q.slug!=='voorwaarden').map(q=>{const a=link(q.slug,q.menu);if(q===p)a.setAttribute('aria-current','page');return a}));
  const kop=el('section','w r'),t=el('div');
  t.append(el('h1','',p.titel),opmaak(p.tekst));
  if(p.slug!=='contact')t.append(link('contact','Maak een afspraak','knop'));
  kop.append(t);if(p.foto||p.stock)kop.append(foto(p.foto||p.stock,p.slug==='home'?'boog':''));
  m.replaceChildren(kop);
  const blok=(titel,kind)=>{const s=el('section','w');if(titel)s.append(el('h2','',titel));s.append(kind);m.append(s)};
  if(p.slug==='home'||p.slug==='behandelingen'){const r=el('div','r');
   C.paginas.filter(q=>['puppy','trimbeurt','overige'].includes(q.slug)).forEach(q=>{const k=el('div','kaart');k.append(foto(q.foto||q.stock),el('h3','',q.titel),link(q.slug,'Lees meer','knop'));r.append(k)});
   blok('Behandelingen',r)}
  if(p.slug==='home')blok('Huisregels',opmaak(C.huisregels));
  if(p.slug==='fotos'){const g=el('div','g');C.galerij.forEach(x=>g.append(foto(x.foto||x.stock)));blok('',g)}
  scrollTo(0,0);
 }
 toon();
});
