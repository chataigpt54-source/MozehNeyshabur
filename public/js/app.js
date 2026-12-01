
(function(){
const $ = (s,r=document)=>r.querySelector(s);
const app = $('#app'), M = DATA.martyrs, byId = id => M.find(m=>m.id===id);
const SIL = '<svg viewBox="0 0 100 100"><circle cx="50" cy="35" r="18" fill="#9a907c"/><path d="M15 95c0-24 15-36 35-36s35 12 35 36z" fill="#9a907c"/></svg>';
let query = '';

function photo(src, label, alt){
  return `<div class="photo"><div class="ph">${SIL}<span>${label}</span></div>
  <img src="${src}" alt="${alt}" loading="lazy" onerror="this.remove()" onload="this.parentNode.querySelector('.ph').style.display='none'"></div>`;
}
function frame(m, big){
  return `<a class="frame ${m.featured?'featured':''}" href="#/m/${m.id}"><div class="wood"><div class="mat">
    ${photo(m.photoUrl || `images/martyrs/${m.id}.jpg`,'عکس مستند موجود نیست<br>(تصویر نمادین جایگزین نشده)',m.name)}</div></div>
    <div class="cap">${m.name}<small>${m.born.split(' ')[0]} – ${shortDeath(m)}</small></div></a>`;
}
function shortDeath(m){ const x=(m.death.match(/[۰-۹]{4}/)||[]); return x[0]||'؟'; }
function leaderFrame(l){
  return `<div class="frame"><div class="wood"><div class="mat">${photo(l.photoUrl || `images/leaders/${l.id}.jpg`,'تصویر آرشیوی بارگذاری نشده',l.name)}</div></div>
  <div class="cap">${l.name}<small>${l.title}</small></div></div>`;
}
const iranFlag = `<svg viewBox="0 0 120 210" role="img" aria-label="پرچم رسمی ایران؛ سبز، سفید و قرمز با نشان جمهوری اسلامی">
  <rect width="40" height="210" fill="#239f40"/><rect x="40" width="40" height="210" fill="#fff"/><rect x="80" width="40" height="210" fill="#da0000"/>
  <g fill="#da0000" transform="translate(60 105)">
    <text text-anchor="middle" dominant-baseline="central" font-size="35" font-family="serif">ﷲ</text>
  </g>
  <g fill="#fff" font-size="7" font-weight="bold" font-family="serif" text-anchor="middle">
    <text transform="translate(38 105) rotate(-90)">الله اکبر الله اکبر الله اکبر</text>
    <text transform="translate(82 105) rotate(90)">الله اکبر الله اکبر الله اکبر</text>
  </g>
</svg>`;
const iraqFlag = `<svg viewBox="0 0 90 150" preserveAspectRatio="none"><rect width="90" height="50" fill="#ce1126"/><rect y="50" width="90" height="50" fill="#fff"/><rect y="100" width="90" height="50" fill="#000"/><text x="45" y="83" text-anchor="middle" font-size="13" fill="#007a3d" font-family="serif" font-weight="bold">الله أكبر</text></svg>`;

/* ===== map ===== */
const OUTLINE = [[44.0,39.4],[44.8,39.7],[45.4,38.9],[46.5,38.9],[47.7,39.6],[48.4,38.4],[48.9,38.4],[49.4,37.4],[50.3,37.0],[51.2,36.7],[53.0,36.9],[53.9,37.3],[54.8,37.4],[55.5,38.0],[56.5,38.2],[57.3,37.6],[58.4,37.6],[59.3,37.4],[60.3,36.6],[60.5,34.8],[60.8,33.6],[60.5,32.1],[61.2,31.4],[61.7,30.5],[60.9,29.8],[61.6,28.0],[62.8,27.2],[63.3,26.7],[61.9,25.2],[57.3,25.7],[56.6,27.1],[54.5,26.6],[52.6,27.4],[51.2,28.2],[50.2,29.9],[49.0,30.3],[48.5,29.9],[48.0,30.5],[47.7,31.0],[47.4,32.0],[46.2,33.0],[45.5,34.2],[45.7,35.2],[45.2,36.0],[44.8,37.2],[44.3,38.3]];
const W=900,H=720,K=44;
const px = (lon,lat)=>[ (lon-43)*K+20, (40.2-lat)*K*1.18+20 ];
function mapHTML(list, opts={}){
  const pts = OUTLINE.map(([lo,la])=>px(lo,la).join(',')).join(' ');
  const [nx,ny]=px(58.8,36.2);
  const jit = {}; let pins='';
  list.forEach(m=>{
    if(!m.region) return; const r=DATA.regions[m.region]; let [x,y]=px(r.lon,r.lat);
    const k=m.region; jit[k]=(jit[k]||0)+1; x+= (jit[k]-1)*14; y+= (jit[k]-1)*9;
    pins+=`<g class="pin ${r.approx?'approx':''}" data-id="${m.id}"><circle cx="${x}" cy="${y}" r="8"/><text x="${x-12}" y="${y+4}" text-anchor="end">${m.name}</text></g>`;
  });
  return `<div class="mapwrap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="نقشه ایران و محل شهادت‌ها">
   <polygon class="land" points="${pts}"/>
   <text class="sea-fa" x="500" y="145" text-anchor="middle">دریای خزر</text><text class="sea-label" x="500" y="169" text-anchor="middle">CASPIAN SEA</text>
   <text class="sea-fa" x="330" y="590" text-anchor="middle">خلیج فارس</text><text class="sea-label" x="330" y="614" text-anchor="middle">PERSIAN GULF</text>
   <text class="sea-fa" x="700" y="665" text-anchor="middle">دریای عمان</text><text class="sea-label" x="700" y="687" text-anchor="middle">OMAN SEA</text>
   <text class="country-label" x="590" y="420" text-anchor="middle">ایران</text>
   <circle cx="${nx}" cy="${ny}" r="6" fill="#f7e7b5" stroke="#075a78" stroke-width="2"/><text x="${nx+12}" y="${ny+4}" font-size="13" fill="#fff" font-weight="900" stroke="#075a78" stroke-width="3" paint-order="stroke">نیشابور</text>${pins}
   <text x="30" y="${H-14}" font-size="11" fill="#e9f7fa">نشانگر نارنجی: منطقه تقریبی؛ نشانگر قرمز: محل مشخص‌شده</text></svg></div>
   <div class="mapinfo" id="mapinfo">روی یکی از نشانگرها کلیک کنید.</div>`;
}
function bindMap(root){
  root.querySelectorAll('.pin').forEach(p=>p.addEventListener('click',()=>{
    root.querySelectorAll('.pin').forEach(x=>x.classList.remove('on')); p.classList.add('on');
    const m=byId(p.dataset.id), r=DATA.regions[m.region];
    root.querySelector('#mapinfo').innerHTML=`<b>${m.name}</b><br>تاریخ شهادت: ${m.death}<br>محل: ${r.name} ${r.approx?'<span class="approx">(منطقه تقریبی، نه نقطه دقیق)</span>':''}<br>${m.line}<br><a href="#/m/${m.id}" style="color:#1f3d2b;font-weight:700">صفحه اختصاصی ←</a>`;
  }));
}

/* ===== pages ===== */
function filtered(){ const q=query.trim(); return q?M.filter(m=>m.name.includes(q)):M; }
function home(){
  app.innerHTML=`<div class="room"><section class="wall">
   <div class="flags iran"><div class="flag">${iranFlag}</div><div class="pole"></div></div>
   <div class="flags iraq"><div class="flag">${iraqFlag}</div><div class="pole"></div></div>
   <h1>روایت ۱۵ زندگی، ۱۵ خاطره، یک تاریخ</h1><p class="sub">موزه دیجیتال شهدای نیشابور در دوران جنگ ایران و عراق</p>
   <div class="leaders">${leaderFrame(DATA.leaders[0])}${leaderFrame(DATA.leaders[1])}</div>
   <div class="grid" id="wallgrid"></div>
   <div class="mapboard"><div class="plaque">نقشه محل شهادت‌ها</div><div class="board" id="hmap"></div></div>
  </section><div class="baseboard"></div><div class="floor"></div></div>`;
  $('#wallgrid').innerHTML = filtered().map(m=>frame(m)).join('') || '<div class="empty">شهیدی با این نام یافت نشد.</div>';
  const hm=$('#hmap'); hm.innerHTML=mapHTML(M); bindMap(hm);
}
function archive(){
  app.innerHTML=`<div class="page"><h2>آرشیو ۱۵ شهید</h2><p class="lead">برای دیدن زندگی‌نامه روی هر قاب کلیک کنید.</p><div class="cards">${filtered().map(m=>frame(m)).join('')||'<div class="empty">موردی یافت نشد.</div>'}</div></div>`;
}
function tl(items){ return `<div class="tl">${items.map((t,i)=>`<div class="it" style="animation-delay:${i*.12}s"><b>${t.k}</b><span>${t.d}</span></div>`).join('')}</div>`; }
function martyr(id){
  const m=byId(id); if(!m) return archive();
  const row=(a,b)=>`<tr><td>${a}</td><td>${b||NA}</td></tr>`;
  const theme = id==='alakbar-hosseini'?'theme-hosseini':id==='ahmad-hajnaghi'?'theme-hajnaghi':'';
  const r = m.region?DATA.regions[m.region]:null;
  app.innerHTML=`<div class="${theme}"><div class="page">
   <a href="#/" class="tag">← بازگشت به دیوار اصلی</a>
   <div class="hero" style="margin-top:18px"><div id="portrait">${frame(m).replace('href="#/m/'+m.id+'"','href="javascript:void(0)" data-zoom="1"')}</div>
    <div><h1>${m.name}</h1><span class="tag">${m.role||''}</span>
     <table class="id">${row('نام پدر',m.father)}${row('تاریخ تولد',m.born)}${row('محل تولد',m.birthPlace)}${row('تاریخ شهادت',m.death)}${row('محل شهادت',m.deathPlace)}${row('مسئولیت',m.role)}</table>
     <p style="margin-top:14px">${m.line}</p></div></div>
   ${m.brother?`<div class="twin">👥 برادر: <a href="#/m/${m.brother}"><b>${byId(m.brother).name}</b></a> — این دو برادر در یک عملیات و یک تاریخ مفقود شدند و پس از ۳۱ سال شناسایی شدند.</div>`:''}
   ${m.timeline?`<h2>خط زمانی زندگی</h2><div class="flow">${m.timeline.map((t,i)=>`${i?'<span class="ar">←</span>':''}<span class="st">${t.k}</span>`).join('')}</div>${tl(m.timeline)}`:''}
   <h2>زندگی‌نامه</h2>${m.sections.map(s=>`<div class="sect"><h3>${s.t}</h3><p>${s.p}</p></div>`).join('')}
   ${m.notes.map(n=>`<div class="note">${n}</div>`).join('')}
   ${m.glance?`<div class="glance"><h3>روایت زندگی او در یک نگاه</h3><p>${m.glance}</p></div>`:''}
   <h2>محل شهادت</h2>
   ${r?`<div class="board">${mapHTML([m])}</div>`:`<div class="sect"><p>محل شهادت روی نقشه نمایش داده نمی‌شود: ${NA}.</p></div>`}
   <h2>منابع و تصویر</h2><div class="sect"><p>منبع زندگی‌نامه: ${m.source||'لینک منبع هنوز ثبت نشده — پیش از انتشار تکمیل شود.'}<br>منبع عکس: ${m.photoCredit||'عکس مستند هنوز اضافه نشده (فایل را در images/martyrs/'+m.id+'.jpg بگذارید).'}</p></div>
  </div></div>`;
  const p=$('[data-zoom]'); if(p) p.addEventListener('click',()=>{const img=p.querySelector('img'); if(img) zoom(img.src,m.name);});
  const mm=$('.board'); if(mm){bindMap(mm); const pin=mm.querySelector('.pin'); if(pin) pin.click();}
}
function picks(){
  const a=byId('alakbar-hosseini'), b=byId('ahmad-hajnaghi');
  app.innerHTML=`<div class="page"><h2>انتخاب‌های من!</h2><p class="lead">دو زندگی‌نامه کامل‌تر موزه.</p><div class="picks-hero">
   ${[a,b].map(m=>`<div class="pick"><div style="max-width:240px;margin:0 auto">${frame(m)}</div><p>${m.line}</p><a class="btn" href="#/m/${m.id}">خواندن زندگی‌نامه و خط زمانی</a></div>`).join('')}</div></div>`;
}
function mapPage(){
  app.innerHTML=`<div class="page"><h2>نقشه و محل شهادت‌ها</h2><p class="lead">فقط محل شهادت نمایش داده می‌شود، نه محل تولد. شهدایی که محلشان مستند نیست، روی نقشه نیامده‌اند.</p><div class="board" id="pm"></div>
   <div class="sect"><h3>بدون نشانگر</h3><p>${M.filter(m=>!m.region).map(m=>m.name).join('، ')}</p></div></div>`;
  const pm=$('#pm'); pm.innerHTML=mapHTML(M); bindMap(pm);
}
function sources(){
  app.innerHTML=`<div class="page"><h2>منابع و اسناد تاریخی</h2><p class="lead">منابع پیشنهادی برای تطبیق و تکمیل اطلاعات. این نسخه آفلاین ساخته شده و لینک دقیق هر منبع هنوز ثبت نشده است.</p>
   <div class="sect src"><ul>${DATA.sources.map(s=>`<li>${s}</li>`).join('')}</ul></div>
   <h2>اختلاف‌ها و موارد نیازمند تطبیق</h2>${M.filter(m=>m.notes.length).map(m=>`<div class="sect"><h3><a href="#/m/${m.id}">${m.name}</a></h3>${m.notes.map(n=>`<p>${n}</p>`).join('')}</div>`).join('')}
   <h2>قواعد محتوایی</h2><div class="sect"><p>هیچ خاطره، وصیت‌نامه، نقل‌قول یا گفت‌وگویی ساخته نشده است. جای اطلاعات ناموجود عبارت «${NA}» آمده. عکس هر شهید فقط با منبع ثبت شود و تصویر تولیدشده به‌عنوان عکس واقعی معرفی نشود.</p></div></div>`;
}
function zoom(src,cap){const lb=$('#lightbox');$('img',lb).src=src;$('p',lb).textContent=cap;lb.hidden=false;}
$('#lightbox').addEventListener('click',e=>{ if(e.target.id==='lightbox'||e.target.tagName==='BUTTON') $('#lightbox').hidden=true; });
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#lightbox').hidden=true;});

function route(){
  const h=location.hash||'#/'; const [,a,b]=h.split('/');
  document.querySelectorAll('.top nav a').forEach(x=>x.classList.toggle('on',x.getAttribute('href')===h));
  window.scrollTo(0,0);
  if(a==='m') martyr(b); else if(a==='archive') archive(); else if(a==='picks') picks(); else if(a==='map') mapPage(); else if(a==='sources') sources(); else home();
}
$('#search').addEventListener('input',e=>{ query=e.target.value; const h=location.hash||'#/'; if(h==='#/'){ $('#wallgrid').innerHTML=filtered().map(m=>frame(m)).join('')||'<div class="empty">شهیدی با این نام یافت نشد.</div>'; } else if(h==='#/archive') archive(); else location.hash='#/archive'; });
window.addEventListener('hashchange',route);
route();

/* ===== site credit ===== */
const credit = document.createElement('footer');
credit.className = 'site-credit';
credit.textContent = 'Made by Mehrab Boozhmehrani';
app.appendChild(credit);

})();
