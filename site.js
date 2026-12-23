const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const OUT='cubic-bezier(.16,1,.3,1)';

// header
const head=$('.head'), burger=$('.burger'), root=document.documentElement;
const edge=$('.hero')?()=>$('.hero').getBoundingClientRect().bottom<head.offsetHeight:()=>true;
const stick=()=>head.classList.toggle('stuck',edge()); addEventListener('scroll',stick,{passive:true}); stick();
const menu=o=>{root.classList.toggle('menu',o);burger.setAttribute('aria-expanded',o);burger.textContent=o?'Close':'Menu'};
burger.onclick=()=>menu(burger.getAttribute('aria-expanded')!=='true');
$$('.nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
matchMedia('(min-width:1001px)').addEventListener('change',()=>menu(false));

// load-in: each piece plays once when it comes into view
if(!still){
  const plan=[['rise','.pair>*,.make__row h3,.make__row p,.order__top>*,.steps li,.occ h2,.flav__text>*,.review .in>*,.ask .in>div:first-child>*,.ask details,.foot .in>*,.gal .in>*:not(.sr),.q__form>*'],['open','.pic,.row3 a,.flav__pic,.occ .chase,.q__side,.tile']];
  // a fully clipped box never counts as visible, so its parent is watched on its behalf
  const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){(e.target._open||[]).concat(e.target.matches('.rise')?e.target:[]).forEach(x=>x.classList.add('shown'));seen.unobserve(e.target)}}),{rootMargin:'0px 0px -7% 0px'});
  plan.forEach(([k,sel])=>$$(sel).forEach(e=>{
    const kin=[...e.parentElement.children].filter(x=>x.matches(sel)); let n=kin.indexOf(e);
    if(e.closest('.make__row')) n=[...e.closest('.make__row').children].indexOf(e.closest('a'));
    if(e.matches('.tile')) n%=innerWidth>1000?4:innerWidth>760?3:2;
    e.style.setProperty('--i',n); e.classList.add(k);
    if(k==='rise'&&!e.closest('.foot')) seen.observe(e); else {const p=e.matches('.tile')?e:e.parentElement;(p._open||=[]).push(e);seen.observe(p)}
  }));
  root.classList.add('js');
}

// occasions: the cake beside the sentence changes with the words
const chase=$('.chase');
if(chase) $$('.occ h2 a').forEach(a=>['pointerenter','focus'].forEach(ev=>a.addEventListener(ev,()=>{
  if(chase.getAttribute('src')===a.dataset.pic) return;
  chase.src=a.dataset.pic;
  if(!still) chase.decode().then(()=>chase.animate({opacity:[0,1]},{duration:900,easing:OUT})).catch(()=>{});
})));

// flavors
const fb=$$('.flav__list button'), fp=$$('.flav__pic img');
fb.forEach((b,i)=>{const s=()=>{if(b.getAttribute('aria-pressed')==='true')return;
  fp.forEach(p=>{p.classList.toggle('was',p.classList.contains('on'));p.classList.remove('on')});fp[i].classList.remove('was');fp[i].classList.add('on');
  fb.forEach((c,j)=>c.setAttribute('aria-pressed',i===j))};
  b.addEventListener('click',s);b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')s()})});

// gallery: filter and viewer
const tiles=$$('.tile');
if(tiles.length){
  const btns=$$('.filters button'), dlg=$('dialog'), big=$('dialog img'), count=$('#count'); let cur=0;
  tiles.forEach((t,i)=>t.style.viewTransitionName='t'+i);
  const shown=()=>tiles.filter(t=>!t.hidden);
  const apply=f=>{
    if(!btns.some(b=>b.dataset.f===f)) f='all';
    btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));
    tiles.forEach(t=>t.hidden=f!=='all'&&!t.dataset.c.split(' ').includes(f));
    count.textContent=shown().length+' designs shown';
  };
  btns.forEach(b=>b.onclick=()=>{
    const go=()=>apply(b.dataset.f);
    document.startViewTransition&&!still?document.startViewTransition(go):go();
    history.replaceState(null,'',b.dataset.f==='all'?location.pathname:'#'+b.dataset.f);
  });
  apply(location.hash.slice(1)||'all');
  addEventListener('hashchange',()=>apply(location.hash.slice(1)||'all'));
  const view=i=>{const s=shown();cur=(i+s.length)%s.length;const im=$('img',s[cur]);big.src=im.src.replace('/s/','/');big.alt=im.alt;
    $('#like').href='quote.html?design='+encodeURIComponent(im.alt)};
  tiles.forEach(t=>t.onclick=()=>{view(shown().indexOf(t));dlg.showModal()});
  $('#prev').onclick=()=>view(cur-1); $('#next').onclick=()=>view(cur+1); $('#shut').onclick=()=>dlg.close();
  dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')view(cur-1);if(e.key==='ArrowRight')view(cur+1)});
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
}

// quote request. Opens the visitor's email app for now; swap for Shopify's contact form later.
const form=$('.q form');
if(form){
  const q=new URLSearchParams(location.search);
  if(q.get('design')) form.theme.value='Similar to: '+q.get('design').slice(0,160);
  if([...form.treat.options].some(o=>o.value===q.get('treat'))) form.treat.value=q.get('treat');
  const g=parseInt(q.get('guests')); if(g>0) form.guests.value=g;
  if([...form.occasion.options].some(o=>o.value===q.get('occasion'))) form.occasion.value=q.get('occasion');
  if(/^\d{4}-\d\d-\d\d$/.test(q.get('date')||'')) form.date.value=q.get('date');
  const d=new Date(); form.date.min=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
  const msg={name:'Enter your name.',email:'Enter an email address, like name@mail.com.',date:'Choose the date of your event, today or later.',treat:'Choose what you would like made.'};
  const check=k=>{const el=form[k],ok=el.checkValidity();$('#e-'+k).textContent=ok?'':msg[k];el.setAttribute('aria-invalid',!ok);return ok};
  Object.keys(msg).forEach(k=>form[k].addEventListener('change',()=>check(k)));
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const bad=Object.keys(msg).filter(k=>!check(k)); if(bad.length){form[bad[0]].focus();return}
    const v=k=>form[k].value.trim()||'Not given';
    const body=[['Name','name'],['Email','email'],['Event date','date'],['Treat','treat'],['Guests','guests'],['Occasion','occasion'],['Theme and design','theme'],['Flavors','flavors'],['Allergies','allergies'],['Pickup or delivery','get']].map(([l,k])=>l+': '+v(k)).join('\n');
    location.href='mailto:nipa@thebakingco.com?subject='+encodeURIComponent('Quote request: '+form.treat.value+' for '+form.date.value)+'&body='+encodeURIComponent(body);
    $('.done').textContent='Your request is written out in your email app. Attach any inspiration photos there, then press send. If no email opened, write to nipa@thebakingco.com.';
  });
}
