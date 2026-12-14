(()=>{
const WA='254136116158';
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const slug=s=>String(s||'item').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const money=n=>'KSh '+Number(n||0).toLocaleString('en-KE');
const statusLabel=s=>({sold:'SOLD',reserved:'RESERVED',unavailable:'UNAVAILABLE'})[String(s||'available').toLowerCase()]||'AVAILABLE';
const categoryOf=(p,kind)=>kind==='craft'?'crafts':/used|pre-loved|preloved/i.test(p.condition||'')?'pre-loved':'new-finds';
const categoryLabel=c=>({'pre-loved':'PRE-LOVED','new-finds':'NEW FINDS','crafts':'CREATIONS'})[c]||'ITEM';
const waLink=(p)=>`https://wa.me/${WA}?text=${encodeURIComponent(`Hi ShikaDeal, I'm interested in ${p.name} (${money(p.price)}). Is it still available?`)}`;
async function records(){const [a,b]=await Promise.all([fetch('data/products.json?v='+Date.now()).then(r=>{if(!r.ok)throw Error('products');return r.json()}),fetch('data/prints.json?v='+Date.now()).then(r=>{if(!r.ok)throw Error('crafts');return r.json()})]);const products=(Array.isArray(a)?a:[]).map((p,i)=>({...p,_kind:'product',_category:categoryOf(p,'product'),_key:'product-'+slug(p.name)+'-'+i}));const crafts=(Array.isArray(b)?b:[]).map(p=>({...p,_kind:'craft',_category:'crafts',_key:p.id||'craft-'+slug(p.name)}));return [...products,...crafts].sort((x,y)=>Number(!!y.featured)-Number(!!x.featured)||Number(x.status==='sold')-Number(y.status==='sold'))}
function detailUrl(p){return `product.html?item=${encodeURIComponent(p._key)}`}
function card(p,i){const dead=String(p.status||'available').toLowerCase()!=='available';const images=Array.isArray(p.images)?p.images:[];const image=images[0]||'';const cardLabel=p._kind==='craft'?'Made by ShikaDeal':/used|pre-loved|preloved/i.test(p.condition||'')?'Pre-loved':'New';const inner=`<div class="unified-card-media">${image?`<img src="${esc(image)}" alt="${esc(p.name)}" loading="lazy">`:'<div class="image-placeholder">SHIKADEAL</div>'}</div><div class="unified-card-copy"><h3>${esc(p.name)}</h3><div class="price">${money(p.price)}</div><div class="card-meta-line"><span class="card-condition">${cardLabel}</span>${dead?`<span class="card-status">${statusLabel(p.status)}</span>`:''}</div></div>`;return `<article class="unified-card ${dead?'is-unavailable':''}">${dead?inner:`<a class="unified-card-link" href="${detailUrl(p)}" aria-label="View ${esc(p.name)}">${inner}</a>`}</article>`}
function render(items,filter,grid,limit){const selected=filter==='all'?items:items.filter(p=>p._category===filter);const shown=limit?selected.slice(0,limit):selected;grid.innerHTML=shown.length?shown.map(card).join(''):'<div class="empty">No items in this category just yet.</div>';return selected}
window.initStorefront=async function(opts={}){const grid=document.getElementById(opts.gridId),count=document.getElementById(opts.countId),total=document.getElementById(opts.totalId),filters=document.getElementById(opts.filtersId);if(!grid)return;let all=[],filter='all';try{all=await records();const draw=()=>{const selected=render(all,filter,grid,opts.limit);if(count)count.textContent=`${selected.length} ${selected.length===1?'item':'items'}${opts.limit&&selected.length>opts.limit?' · showing '+opts.limit:''}`;if(total){const avail=all.filter(p=>p.status==='available').length;total.textContent=`${avail} available · ${all.length} total`}};filters?.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{filter=btn.dataset.filter;filters.querySelectorAll('.filter-chip').forEach(x=>x.classList.toggle('active',x===btn));draw()}));draw()}catch(e){grid.innerHTML='<div class="empty">The collection is temporarily unavailable. Please try again later.</div>';if(count)count.textContent=''}};
function lightbox(images,start=0){
let idx=start;
const box=document.createElement('div');
box.className='lightbox open';
box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Image gallery');
box.innerHTML=`<div class="lightbox-topbar"><button type="button" class="lightbox-close" aria-label="Close gallery"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button><div class="lightbox-counter" aria-live="polite"></div><span class="lightbox-spacer"></span></div><div class="lightbox-content"><div class="lightbox-stage"><button type="button" class="lightbox-arrow lightbox-prev" aria-label="Previous image">‹</button><img class="detail-lightbox-img" alt="" draggable="false"><button type="button" class="lightbox-arrow lightbox-next" aria-label="Next image">›</button></div><div class="lightbox-thumbs"></div></div>`;
document.body.appendChild(box);
document.body.style.overflow='hidden';
const stage=box.querySelector('.lightbox-stage'),img=box.querySelector('.detail-lightbox-img'),counter=box.querySelector('.lightbox-counter'),thumbs=box.querySelector('.lightbox-thumbs');
images.forEach((src,i)=>{const t=document.createElement('img');t.src=src;t.alt='Product image '+(i+1);t.onclick=()=>show(i);thumbs.appendChild(t)});
const wrap=n=>(n+images.length)%images.length;
function show(i){
  idx=wrap(i);
  img.src=images[idx];
  img.alt='Product image '+(idx+1);
  counter.textContent=`Gallery (${idx+1} of ${images.length})`;
  [...thumbs.children].forEach((t,n)=>t.classList.toggle('active',n===idx));
  box.querySelector('.lightbox-prev').style.display=images.length>1?'':'none';
  box.querySelector('.lightbox-next').style.display=images.length>1?'':'none';
  if(images.length>1){new Image().src=images[wrap(idx+1)];new Image().src=images[wrap(idx-1)]}
}
/* ---- swipe between images (touch) ---- */
const zoomed=()=>!!(window.visualViewport&&window.visualViewport.scale>1.02);
const syncZoom=()=>box.classList.toggle('is-zoomed',zoomed());
if(window.visualViewport)window.visualViewport.addEventListener('resize',syncZoom);
let tracking=false,axis='',sx=0,sy=0,dx=0,busy=false;
const settle=()=>{img.style.transition='transform .2s ease, opacity .2s ease';img.style.transform='';img.style.opacity=''};
function slide(dir){
  if(busy||images.length<2)return;
  busy=true;
  img.style.transition='transform .16s ease-in, opacity .16s ease-in';
  img.style.transform=`translateX(${-dir*70}px)`;
  img.style.opacity='0';
  setTimeout(()=>{
    show(idx+dir);
    img.style.transition='none';
    img.style.transform=`translateX(${dir*70}px)`;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      img.style.transition='transform .18s ease-out, opacity .18s ease-out';
      img.style.transform='';img.style.opacity='1';
      setTimeout(()=>{busy=false},190);
    }));
  },160);
}
stage.addEventListener('touchstart',e=>{
  if(e.touches.length!==1||zoomed()||busy){tracking=false;return}
  tracking=true;axis='';dx=0;
  sx=e.touches[0].clientX;sy=e.touches[0].clientY;
  img.style.transition='none';
},{passive:true});
stage.addEventListener('touchmove',e=>{
  if(!tracking)return;
  if(e.touches.length!==1||zoomed()){tracking=false;settle();return}
  dx=e.touches[0].clientX-sx;
  const dy=e.touches[0].clientY-sy;
  if(!axis&&(Math.abs(dx)>8||Math.abs(dy)>8))axis=Math.abs(dx)>Math.abs(dy)*1.2?'x':'y';
  if(axis==='x'&&images.length>1)img.style.transform=`translateX(${dx}px)`;
},{passive:true});
stage.addEventListener('touchend',()=>{
  if(!tracking)return;
  tracking=false;
  const need=Math.min(80,(stage.clientWidth||320)*.18);
  if(axis==='x'&&images.length>1&&Math.abs(dx)>need){
    const dir=dx<0?1:-1;
    img.style.transition='none';img.style.transform='';
    slide(dir);
  }else settle();
});
stage.addEventListener('touchcancel',()=>{tracking=false;settle()});
/* ---- close / controls ---- */
function close(){
  box.remove();
  document.body.style.overflow='';
  document.removeEventListener('keydown',keys);
  if(window.visualViewport)window.visualViewport.removeEventListener('resize',syncZoom);
}
function keys(e){if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)}
box.querySelector('.lightbox-close').onclick=close;
box.querySelector('.lightbox-prev').onclick=()=>show(idx-1);
box.querySelector('.lightbox-next').onclick=()=>show(idx+1);
box.addEventListener('click',e=>{if(e.target===box)close()});
document.addEventListener('keydown',keys);
show(start);
box.querySelector('.lightbox-close').focus({preventScroll:true});
}
window.initProductDetail=async function(){const host=document.getElementById('product-detail');if(!host)return;const key=new URLSearchParams(location.search).get('item');try{const all=await records(),p=all.find(x=>x._key===key);if(!p||p.status!=='available'){host.innerHTML='<div class="empty"><h2>Item unavailable</h2><p>This item may have been removed or is no longer available.</p><a class="btn" href="index.html#collection">Back to the collection</a></div>';return}document.title=p.name+' — ShikaDeal';const images=Array.isArray(p.images)?p.images:[];host.innerHTML=`<div class="detail-layout"><div class="detail-gallery"><div class="detail-main-image">${images[0]?`<img id="detail-main-img" src="${esc(images[0])}" alt="${esc(p.name)}">`:'<div class="image-placeholder">SHIKADEAL</div>'}</div>${images.length>1?`<div class="detail-thumbnails">${images.map((src,i)=>`<button type="button" data-image-index="${i}" class="${i===0?'active':''}"><img src="${esc(src)}" alt="${esc(p.name)} image ${i+1}"></button>`).join('')}</div>`:''}</div><section class="detail-info"><p class="eyebrow">${categoryLabel(p._category)}</p><div class="meta"><span class="status-badge status-available">AVAILABLE</span></div><h1>${esc(p.name)}</h1><div class="price detail-price">${money(p.price)}</div><p class="detail-description">${esc(p.description||'')}</p>${p.material?`<p class="detail-spec"><strong>Material</strong> ${esc(p.material)}</p>`:''}<div class="detail-note">Availability is confirmed personally. Payment and delivery arrangements are agreed with you before an order is finalised.</div><a class="btn detail-whatsapp" href="${waLink(p)}" target="_blank" rel="noopener">Enquire on WhatsApp ↗</a></section></div>`;let activeImageIndex=0;host.querySelectorAll('[data-image-index]').forEach(btn=>btn.addEventListener('click',()=>{activeImageIndex=Number(btn.dataset.imageIndex);host.querySelectorAll('[data-image-index]').forEach(x=>x.classList.toggle('active',x===btn));host.querySelector('#detail-main-img').src=images[activeImageIndex]}));host.querySelector('#detail-main-img')?.addEventListener('click',()=>lightbox(images,activeImageIndex))}catch(e){host.innerHTML='<div class="empty">Unable to load this item right now.</div>'}};
})();