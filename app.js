const FALLBACK_NEWS={
  updated:new Date().toISOString(),
  items:[
    {country:"Maldives",category:"Top stories",source:"Mihaaru",published:new Date(Date.now()-18*6e4).toISOString(),link:"https://mihaaru.com",image:"https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80",title:"މާލެ ސަރަހައްދުގެ ޑިޖިޓަލް ޚިދުމަތްތައް އާ ހަރުފަތަކަށް ގެންދިއުމުގެ މަޝްރޫޢު ފަށައިފި",title_dv:"މާލެ ސަރަހައްދުގެ ޑިޖިޓަލް ޚިދުމަތްތައް އާ ހަރުފަތަކަށް ގެންދިއުމުގެ މަޝްރޫޢު ފަށައިފި",summary:"Public digital infrastructure across the Greater Malé region receives a major speed and accessibility upgrade this quarter.",summary_dv:"މާލެ ސަރަހައްދުގެ އާންމު ޑިޖިޓަލް ޚިދުމަތްތައް އިތުރަށް ހަލުވިކޮށް ފަސޭހަކުރުމުގެ މަސައްކަތް ފަށައިފިއެވެ."},
    {country:"Maldives",category:"Top stories",source:"Edition.mv",published:new Date(Date.now()-34*6e4).toISOString(),link:"https://edition.mv",image:"https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=800&q=80",title:"Raajje Transport Link expands high-speed ferry connectivity across southern atolls",title_dv:"އާރްޓީއެލް ފެރީގެ ޚިދުމަތް ދެކުނުގެ އަތޮޅުތަކަށް އިތުރަށް ފުޅާކޮށްފި",summary:"Commuters across the southern zone can now book inter-island routes with real-time schedule tracking.",summary_dv:"ދެކުނުގެ އަތޮޅުތަކުގެ ދަތުރުފަތުރު ފަސޭހަކުރުމަށް އާރްޓީއެލްގެ އާ ރޫޓުތައް ތަޢާރަފުކޮށްފިއެވެ."},
    {country:"Courses",category:"Courses & admissions",source:"MAPS College",published:new Date(Date.now()-45*6e4).toISOString(),link:"https://maps.edu.mv",title:"Online Diploma in Marketing Management & University Preparation intake open",title_dv:"މާކެޓިންގ މެނޭޖްމަންޓް އޮންލައިން ޑިޕްލޮމާ ކޯސްތަކަށް ހުޅުވާލައިފި",summary:"Study from anywhere with flexible online modules tailored for shift workers and aspiring entrepreneurs."},
    {country:"Tech",category:"Gadgets",source:"The Verge",published:new Date(Date.now()-28*6e4).toISOString(),link:"https://www.theverge.com",image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",title:"Next-gen ultra-thin laptops bring 22-hour battery life and brighter OLED displays",summary:"New ARM and silicon architectures push portable creator workflows further without fan noise."},
    {country:"Science",category:"UK",source:"BBC Science",published:new Date(Date.now()-40*6e4).toISOString(),link:"https://www.bbc.com/news/science_and_environment",image:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",title:"UK researchers unveil high-efficiency perovskite solar cells for marine environments",summary:"Oxford and Cambridge laboratories demonstrate durable tandem solar coatings resistant to salt spray."},
    {country:"World",category:"World",source:"Reuters",published:new Date(Date.now()-22*6e4).toISOString(),link:"https://www.reuters.com",image:"https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80",title:"Global clean energy investment reaches new milestone across Asia-Pacific nations",summary:"Grid modernization and coastal resilience initiatives lead infrastructure spending this year."}
  ]
};

const $=id=>document.getElementById(id);
const PAGE_SIZE=8;
let searchQuery="",listMode=safeGet("streamMode","0")==="1",onlySaved=false;
let savedLinks=new Set();
try{savedLinks=new Set(JSON.parse(safeGet("savedLinks","[]")))}catch(e){}
let data,cur=new URLSearchParams(location.search).get("tab")||safeGet("country","Maldives");
let mvF=safeGet("mvF",safeGet("dvOnly","")=="1"?"dv":"all");
let sourceFilter="",page=1,deckIdx=0,showIdx=0,pop=null,timer=null;
const ORDER=["Maldives","Courses","Tech","Science","Population","World","UK","USA","India","Sri Lanka","Pakistan","UAE","Australia"];
const STEPS=[.85,1,1.15,1.3,1.4];
let si=STEPS.indexOf(+safeGet("fontScale",1));if(si<0)si=1;
let theme=safeGet("theme","light");

function persistSaved(){try{safeSet("savedLinks",JSON.stringify([...savedLinks]))}catch(e){}updateSavedBadge()}
function updateSavedBadge(){const c=$("savedCnt");if(c)c.textContent=savedLinks.size}
const esc=s=>(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const safeHref=s=>{try{const u=new URL(String(s||""),location.href);if(u.protocol==="http:"||u.protocol==="https:")return u.href}catch(e){}return""};
const THAANA=/[\u0780-\u07BF]/,isDv=i=>THAANA.test(i.title||"");
const loc=()=>LANG=="dv"?"dv-MV":"en-GB";
const ago=d=>{if(!d)return"";const m=(Date.now()-new Date(d))/6e4;return m<60?t("minAgo",{n:Math.max(1,m|0)}):m<1440?t("hAgo",{n:m/60|0}):new Date(d).toLocaleDateString(loc())};
const tab=c=>STR[LANG].tabs[c]||STR.en.tabs[c]||c,cat=c=>STR[LANG].cats[c]||c;
const dayKey=d=>{try{return new Date(d).toISOString().slice(0,10)}catch(e){return""}};
const todayKey=()=>new Date().toISOString().slice(0,10);
function storyText(i){
  const tr=LANG=="dv"&&i.title_dv;
  return {tr,T:tr?i.title_dv:i.title,S:tr?(i.summary_dv||i.summary):i.summary};
}
function initials(s){return String(s||"?").trim().slice(0,2).toUpperCase()}

function persistView(){
  $("list").classList.toggle("list-mode",listMode);
  $("list").classList.toggle("grid-mode",!listMode);
  $("viewList").setAttribute("aria-pressed",String(listMode));
  $("viewGrid").setAttribute("aria-pressed",String(!listMode));
  $("viewList").setAttribute("aria-label",t("viewListAria"));
  $("viewGrid").setAttribute("aria-label",t("viewGridAria"));
  $("viewList").innerHTML=uiIcon("list");
  $("viewGrid").innerHTML=uiIcon("grid");
}

function staticText(){
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
  document.title=t("site");
  $("countries").setAttribute("aria-label",t("chooseTab"));
  $("fsg").setAttribute("aria-label",t("textSize"));
  $("fsm").setAttribute("aria-label",t("smaller"));
  $("fsp").setAttribute("aria-label",t("larger"));
  $("qSearch").setAttribute("placeholder",t("searchPh"));
  $("qSearch").setAttribute("aria-label",t("searchPh"));
  $("qClear").setAttribute("aria-label",t("clearSearch"));
  $("savedLb").textContent=t("saved");
  $("viewToggle").setAttribute("aria-label",t("bentoView")+" / "+t("listView"));
  persistView();
  updateSavedBadge();
  const o=Object.keys(LANGS).find(l=>l!=LANG);
  $("lg").textContent=LANGS[o].label;$("lg").lang=o;$("lg").setAttribute("aria-label",t("langAria"));
  document.querySelectorAll("[data-jump]").forEach(b=>{b.textContent=tab(b.dataset.jump)});
}

function applyTheme(x){
  if(x=="light")document.documentElement.dataset.theme="light";
  else delete document.documentElement.dataset.theme;
  $("tm").textContent=x=="light"?t("dark"):t("light");
  $("tm").setAttribute("aria-label",x=="light"?t("toDark"):t("toLight"));
  if(window.applyBrand)applyBrand();
  if(window.renderDock)renderDock();
}
function applySize(){
  const v=STEPS[si];document.documentElement.style.setProperty("--scale",v);safeSet("fontScale",v);
  $("fsm").disabled=si==0;$("fsp").disabled=si==STEPS.length-1;
  $("fsr").setAttribute("aria-pressed",si==1);$("fsr").setAttribute("aria-label",t("reset",{p:Math.round(v*100)}));
}

$("tm").onclick=()=>{theme=theme=="light"?"dark":"light";safeSet("theme",theme);applyTheme(theme)};
$("fsm").onclick=()=>{if(si>0)si--;applySize()};
$("fsp").onclick=()=>{if(si<STEPS.length-1)si++;applySize()};
$("fsr").onclick=()=>{si=1;applySize()};
$("viewList").onclick=()=>{listMode=true;safeSet("streamMode","1");persistView();render()};
$("viewGrid").onclick=()=>{listMode=false;safeSet("streamMode","0");persistView();render()};
$("savedBtn").onclick=()=>{onlySaved=!onlySaved;$("savedBtn").setAttribute("aria-pressed",onlySaved);page=1;render()};
$("qSearch").addEventListener("input",e=>{
  searchQuery=e.target.value.trim().toLowerCase();
  $("qClear").classList.toggle("show",searchQuery.length>0);
  page=1;render();
});
$("qClear").onclick=()=>{$("qSearch").value="";searchQuery="";$("qClear").classList.remove("show");page=1;render()};
$("lg").onclick=()=>{LANG=$("lg").lang;safeSet("lang",LANG);applyAll()};
document.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>jumpTab(b.dataset.jump));

function jumpTab(c){
  onlySaved=false;$("savedBtn").setAttribute("aria-pressed","false");
  cur=c;safeSet("country",cur);sourceFilter="";page=1;deckIdx=0;render();
  scrollTo({top:0,behavior:"smooth"});
}

function newsItems(){return (data&&Array.isArray(data.items))?data.items:[]}
function feedStats(items){
  const days={};
  items.forEach(i=>{const k=dayKey(i.published);if(k)days[k]=(days[k]||0)+1});
  const keys=[];
  const now=new Date();
  for(let n=6;n>=0;n--){
    const d=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()-n));
    keys.push(d.toISOString().slice(0,10));
  }
  const counts=keys.map(k=>days[k]||0);
  const today=days[todayKey()]||0;
  const avg=counts.reduce((a,b)=>a+b,0)/Math.max(counts.length,1);
  const sources=new Set(items.map(i=>i.source).filter(Boolean));
  const cats=new Set(items.map(i=>i.category).filter(Boolean));
  return {days,keys,counts,today,avg,sources:[...sources],cats:[...cats],total:items.length,dated:Object.keys(days).length};
}

function filteredItems(){
  let items=onlySaved?newsItems().filter(i=>savedLinks.has(i.link)):sourceFilter?newsItems().filter(i=>i.source==sourceFilter):newsItems().filter(i=>i.country==cur);
  if(cur=="Science"&&!onlySaved&&!sourceFilter)items=[...items.filter(i=>i.category=="UK"),...items.filter(i=>i.category!="UK")];
  const hasDv=items.some(isDv);
  if(hasDv&&mvF=="dv")items=items.filter(isDv);
  else if(hasDv&&mvF=="en")items=items.filter(i=>!isDv(i));
  else if(LANG=="dv")items=[...items.filter(isDv),...items.filter(i=>!isDv(i))];
  if(searchQuery){
    items=items.filter(i=>{
      const blob=`${i.title||""} ${i.title_dv||""} ${i.summary||""} ${i.summary_dv||""} ${i.source||""} ${i.category||""}`.toLowerCase();
      return blob.includes(searchQuery);
    });
  }
  return {items,hasDv};
}

function renderTicker(){
  const bar=$("tickerBar"),inner=$("tickerInner");
  if(!newsItems().length){bar.style.display="none";return}
  bar.style.display="flex";
  const html=newsItems().slice(0,10).map(i=>{
    const {T}=storyText(i);
    return `<a class="ticker-item" href="${esc(safeHref(i.link))||"#"}" target="_blank" rel="noopener noreferrer"><b>${esc(i.source)}</b> ${esc(T)}</a>`;
  }).join("<span>•</span>");
  inner.innerHTML=html+"<span>•</span>"+html;
}

function hideNewsChrome(hide){
  ["hero","overview","sourcesStrip","dash","showcase","feedSplit","pager"].forEach(id=>{
    const el=$(id);if(el)el.hidden=!!hide;
  });
}

function renderHero(items,hasDv){
  const el=$("hero");
  const lead=items[0];
  if(!lead){el.innerHTML=`<p class="kicker"><b>/ 01</b> ${esc(t("featuredStory"))}</p><article class="neo-card"><p>${esc(onlySaved?t("savedEmpty"):t("empty"))}</p></article>`;return}
  const {tr,T,S}=storyText(lead);
  const href=safeHref(lead.link);
  const img=/^https:/.test(lead.image||"")?safeHref(lead.image):"";
  const filt=hasDv?`<div class="filt" role="group" aria-label="${esc(t("filter"))}"><button type="button" data-f="all" aria-pressed="${mvF=="all"}">${esc(t("fAll"))}</button><button type="button" data-f="dv" aria-pressed="${mvF=="dv"}">${esc(t("fDv"))}</button><button type="button" data-f="en" aria-pressed="${mvF=="en"}">${esc(t("fEn"))}</button></div>`:"";
  el.innerHTML=`<p class="kicker"><b>/ 01</b> ${esc(t("featuredStory"))}</p>
    <article class="hero-card${img?" has-image":""}">
      ${img?`<div class="hero-media"><img src="${esc(img)}" alt="${esc(T)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.remove()"></div>`:""}
      <div class="hero-copy">
        <div class="hero-meta"><span>${esc(lead.source||"")}</span><span>${esc(ago(lead.published))}</span><span>${esc(cat(lead.category))}</span></div>
        <h2 dir="auto"><a href="${esc(href)||"#"}" target="_blank" rel="noopener noreferrer">${esc(T)}</a></h2>
        ${S?`<p dir="auto">${esc(S)}</p>`:""}
        ${tr?`<button type="button" class="trp" data-o="${esc(lead.title)}" data-os="${esc(lead.summary||"")}" aria-label="${esc(t("showOrig"))}">${esc(t("translated"))} · ${esc(t("showOrig"))}</button>`:""}
        <div class="hero-actions">
          <a class="cta" href="${esc(href)||"#"}" target="_blank" rel="noopener noreferrer">${esc(t("readAt",{s:lead.source||""}))}${uiIcon("chevronRight","ui-icon-chevron")}</a>
          <button type="button" class="save-btn" data-save="${esc(href)}" aria-pressed="${savedLinks.has(lead.link)}" aria-label="${esc(t("saveStory"))}">${uiIcon("star")}</button>
        </div>
      </div>
    </article>
    <div class="hero-pills">${filt}</div>`;
}

function renderOverview(){
  const st=feedStats(newsItems());
  const date=new Date().toLocaleDateString(loc(),{day:"numeric",month:"short"});
  $("headerStatus").textContent=t("headerStatus",{n:st.total,d:date});
  $("overview").innerHTML=`
    <div class="overview-copy">
      <p class="kicker">${esc(t("overviewTitle"))}</p>
      <h2>${esc(t("site"))}</h2>
      <p>${esc(t("overviewBody"))}</p>
    </div>
    <div class="kpi-grid">
      <div class="kpi"><strong>${st.total}</strong><span>${esc(t("kpiTotal"))}</span></div>
      <div class="kpi"><strong>${st.today}</strong><span>${esc(t("kpiToday"))}</span></div>
      <div class="kpi"><strong>${st.sources.length}</strong><span>${esc(t("kpiSources"))}</span></div>
      <div class="kpi"><strong>${st.cats.length}</strong><span>${esc(t("kpiCats"))}</span></div>
    </div>`;
}

function renderSources(){
  const counts={};
  newsItems().forEach(i=>{if(i.source)counts[i.source]=(counts[i.source]||0)+1});
  const ranked=Object.keys(counts).sort((a,b)=>counts[b]-counts[a]||a.localeCompare(b)).slice(0,12);
  $("sourcesStrip").innerHTML=`<p class="kicker">${esc(t("sourcesTitle"))}</p>
    <div class="sources-row">
      <button type="button" class="source-chip" data-src="" aria-pressed="${!sourceFilter}">${esc(t("allSources"))}</button>
      ${ranked.map(s=>`<button type="button" class="source-chip" data-src="${esc(s)}" aria-pressed="${sourceFilter==s}" aria-label="${esc(t("filterSource",{s}))}">${esc(s)} · ${counts[s]}</button>`).join("")}
    </div>`;
}

function gaugeSvg(today,avg){
  const scale=Math.max(Math.ceil(Math.max(today,avg*1.6,1)/10)*10,10);
  const ratio=Math.max(0,Math.min(1,today/scale));
  const cx=120,cy=124,r=78;
  const a0=Math.PI, a1=0;
  const ang=a0+(a1-a0)*ratio;
  const nx=cx+Math.cos(ang)*58, ny=cy-Math.sin(ang)*58;
  let ticks="";
  for(let i=0;i<=20;i++){
    const a=Math.PI-(i/20)*Math.PI;
    const x1=cx+Math.cos(a)*90,y1=cy-Math.sin(a)*90;
    const x2=cx+Math.cos(a)*(i%5==0?76:82),y2=cy-Math.sin(a)*(i%5==0?76:82);
    ticks+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="currentColor" stroke-opacity="${i%5==0?".5":".25"}" stroke-width="${i%5==0?2:1}"/>`;
  }
  const large=ratio>0.5?1:0;
  const ex=cx+Math.cos(ang)*r, ey=cy-Math.sin(ang)*r;
  return `<svg class="gauge-svg" viewBox="0 0 240 156" role="img" aria-label="${esc(t("gaugeTitle"))}">
    <path d="M42 124 A78 78 0 0 1 198 124" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width="12" stroke-linecap="round"/>
    <path d="M42 124 A78 78 0 ${large} 1 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round"/>
    ${ticks}
    <line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="6" fill="currentColor"/>
    <text x="42" y="148" text-anchor="middle" fill="currentColor" font-size="11">0</text>
    <text x="120" y="112" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">${today}</text>
    <text x="198" y="148" text-anchor="middle" fill="currentColor" font-size="11">${scale}</text>
  </svg>`;
}

function trendSvg(counts,keys){
  const w=280,h=128,max=Math.max(...counts,1);
  const pts=counts.map((c,i)=>{
    const x=16+(counts.length==1?w/2:(i/(counts.length-1))*(w-32));
    const y=h-28-(c/max)*(h-48);
    return [x,y];
  });
  let d=`M ${pts[0][0]} ${h-22} L ${pts[0][0]} ${pts[0][1]}`;
  for(let i=1;i<pts.length;i++){
    const [x0,y0]=pts[i-1],[x1,y1]=pts[i];
    const cx=(x0+x1)/2;
    d+=` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
  }
  d+=` L ${pts[pts.length-1][0]} ${h-22} Z`;
  const labels=(keys||[]).map((k,i)=>{
    const x=pts[i][0];
    return `<text x="${x}" y="${h-6}" text-anchor="middle" fill="currentColor" font-size="9" opacity=".7">${esc((k||"").slice(8))}</text>`;
  }).join("");
  return `<svg class="trend-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(t("trendTitle"))}"><path d="${d}" fill="currentColor" opacity=".88"/>${labels}</svg>`;
}

function renderDash(items){
  const st=feedStats(newsItems());
  const deck=items.slice(0,8);
  if(deckIdx>=deck.length)deckIdx=0;
  const curItem=deck[deckIdx];
  let deckHtml=`<p class="hint">${esc(t("empty"))}</p>`;
  if(curItem){
    const {T,S}=storyText(curItem);
    deckHtml=`
      <div class="deck-card is-back" aria-hidden="true"></div>
      <div class="deck-card is-mid" aria-hidden="true"></div>
      <article class="deck-card is-front">
        <div class="row"><span class="src">${esc(curItem.source||"")}</span><span class="meta">${esc(ago(curItem.published))}</span></div>
        <h3 dir="auto"><a href="${esc(safeHref(curItem.link))||"#"}" target="_blank" rel="noopener noreferrer">${esc(T)}</a></h3>
        ${S?`<p dir="auto">${esc(S)}</p>`:`<p class="hint">${esc(curItem.source||"")} · ${esc(cat(curItem.category))}</p>`}
      </article>`;
  }
  const trendBlock=st.dated?trendSvg(st.counts,st.keys):`<p class="hint">${esc(t("noTrend"))}</p>`;
  $("dash").innerHTML=`<p class="kicker"><b>/ 02</b> ${esc(t("bandKicker"))}</p>
    <div class="feature-band">
      <div class="band-left">
        <div class="band-head"><h2>${esc(t("bandTitle"))}</h2><p>${esc(t("bandCopy"))}</p></div>
        <div class="deck-shell" id="deckShell">
          <div class="deck-stack" id="deckStack">${deckHtml}</div>
          <div class="deck-nav">
            <button type="button" class="round-btn" id="deckPrev" aria-label="${esc(t("deckPrev"))}">${uiIcon("chevronUp")}</button>
            <button type="button" class="round-btn" id="deckNext" aria-label="${esc(t("deckNext"))}">${uiIcon("chevronDown")}</button>
          </div>
        </div>
        <div class="widget-row">
          <div class="gauge-card">
            <h3>${esc(t("gaugeTitle"))}</h3>
            <p class="hint">${esc(t("gaugeHint"))}</p>
            ${gaugeSvg(st.today,st.avg)}
            <div class="gauge-readout"><span>${esc(t("gaugeToday"))}: ${st.today}</span><span>${esc(t("gaugeAvg"))}: ${st.avg.toFixed(1)}</span></div>
          </div>
          <div class="trend-card">
            <h3>${esc(t("trendTitle"))} · ${esc(t("trendDays"))}</h3>
            <p class="hint">${esc(t("trendHint"))}</p>
            ${trendBlock}
          </div>
        </div>
      </div>
      <div class="band-metrics">
        <div class="metric-row"><strong>${st.total}</strong><span>${esc(t("kpiTotal"))}</span></div>
        <div class="metric-row"><strong>${st.today}</strong><span>${esc(t("kpiToday"))}</span></div>
        <div class="metric-row"><strong>${st.sources.length}</strong><span>${esc(t("kpiSources"))}</span></div>
        <div class="metric-row"><strong>${Math.round(st.avg)}</strong><span>${esc(t("gaugeAvg"))}</span></div>
      </div>
    </div>`;
}

function showcaseSections(){
  return ORDER.filter(c=>c!="Population"&&newsItems().some(i=>i.country==c));
}
function renderShowcase(){
  const secs=showcaseSections();
  if(!secs.length){$("showcase").innerHTML="";return}
  const start=showIdx%secs.length;
  const cards=[0,1,2].map(n=>secs[(start+n)%secs.length]);
  $("showcase").innerHTML=`
    <div class="showcase-copy">
      <p class="kicker"><b>/ 03</b> ${esc(t("showcaseKicker"))}</p>
      <h2>${esc(t("showcaseTitle"))}</h2>
      <p>${esc(t("showcaseSub"))}</p>
      <div class="showcase-controls">
        <button type="button" class="round-btn" id="showPrev" aria-label="${esc(t("showcasePrev"))}">${uiIcon("chevronLeft","ui-icon-chevron")}</button>
        <button type="button" class="round-btn" id="showNext" aria-label="${esc(t("showcaseNext"))}">${uiIcon("chevronRight","ui-icon-chevron")}</button>
      </div>
    </div>
    <div class="show-grid">
      ${cards.map((c,idx)=>{
        const group=newsItems().filter(i=>i.country==c);
        const lead=group[0]||{};
        const {T,S}=storyText(lead);
        const img=/^https:/.test(lead.image||"")?safeHref(lead.image):"";
        return `<article class="show-card">
          <span class="num">0${idx+1}</span>
          <h3>${esc(tab(c))}</h3>
          ${img?`<div class="show-thumb"><img src="${esc(img)}" alt="${esc(T||tab(c))}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.remove()"></div>`:""}
          <p>${esc(t("storiesIn",{n:group.length}))}${T?" · "+esc(T):""}</p>
          <button type="button" class="show-go" data-jump="${esc(c)}" aria-label="${esc(tab(c))}">${uiIcon("chevronRight","ui-icon-chevron")}</button>
        </article>`;
      }).join("")}
    </div>`;
}

function renderFeedSplit(items){
  const lead=items[0];
  const rest=items.slice(1,6);
  if(!lead){$("feedSplit").innerHTML="";return}
  const {tr,T,S}=storyText(lead);
  const href=safeHref(lead.link);
  const img=/^https:/.test(lead.image||"")?safeHref(lead.image):"";
  $("feedSplit").innerHTML=`
    <div class="feed-head">
      <div><p class="kicker"><b>/ 04</b> ${esc(t("feedKicker"))}</p><h2>${esc(t("feedTitle"))}</h2></div>
    </div>
    <div class="feed-split">
      <article class="lead-card">
        <span class="lead-badge">${esc(t("leadBadge"))}</span>
        ${img?`<a class="thumb" href="${esc(href)||"#"}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="${esc(img)}" alt="${esc(T)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.remove()"></a>`:""}
        <div class="lead-body">
          <div class="row"><span class="src">${esc(lead.source||"")}</span><span class="meta">${esc(cat(lead.category))} · ${esc(ago(lead.published))}</span>
            <div class="row-end"><button type="button" class="save-btn" data-save="${esc(href)}" aria-pressed="${savedLinks.has(lead.link)}" aria-label="${esc(t("saveStory"))}">${uiIcon("star")}</button></div>
          </div>
          ${tr?`<button type="button" class="trp" data-o="${esc(lead.title)}" data-os="${esc(lead.summary||"")}" aria-label="${esc(t("showOrig"))}">${esc(t("translated"))} · ${esc(t("showOrig"))}</button>`:""}
          <h2 dir="auto"><a href="${esc(href)||"#"}" target="_blank" rel="noopener noreferrer">${esc(T)}</a></h2>
          ${S?`<p dir="auto">${esc(S)}</p>`:""}
        </div>
      </article>
      <div class="stack-list">
        ${rest.map(i=>{
          const tx=storyText(i);
          return `<a class="story-row" href="${esc(safeHref(i.link))||"#"}" target="_blank" rel="noopener noreferrer">
            <span class="icon-badge">${esc(initials(i.source))}</span>
            <span><h3 dir="auto">${esc(tx.T)}</h3><span class="meta">${esc(i.source||"")} · ${esc(ago(i.published))}</span></span>
            <span class="chev">${uiIcon("chevronRight","ui-icon-chevron")}</span>
          </a>`;
        }).join("")||`<p class="hint" style="padding:16px">${esc(t("empty"))}</p>`}
      </div>
    </div>`;
}

function cardTpl(i){
  const isSaved=savedLinks.has(i.link);
  const {tr,T,S}=storyText(i);
  const hasImg=/^https:/.test(i.image||"");
  const href=safeHref(i.link);
  return `<article>
    <span class="list-badge icon-badge">${esc(initials(i.source))}</span>
    ${hasImg?`<a class="thumb" href="${esc(href)||"#"}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="${esc(safeHref(i.image))}" alt="${esc(T)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.remove()"></a>`:""}
    <div class="row"><span class="src" dir="auto">${esc(i.source)}</span><span class="meta">${esc(cat(i.category))} · ${ago(i.published)}</span><div class="row-end"><button type="button" class="save-btn" data-save="${esc(href)}" aria-pressed="${isSaved}" aria-label="${esc(t("saveStory"))}">${uiIcon("star")}</button></div></div>
    ${tr?`<button type="button" class="trp" data-o="${esc(i.title)}" data-os="${esc(i.summary||"")}" aria-label="${esc(t("showOrig"))}">${esc(t("translated"))} · ${esc(t("showOrig"))}</button>`:""}
    <h2 dir="auto"><a href="${esc(href)||"#"}" target="_blank" rel="noopener noreferrer">${esc(T)}</a></h2>
    ${S?`<p dir="auto">${esc(S)}</p>`:""}
    <div class="card-foot"><a class="read" href="${esc(href)||"#"}" target="_blank" rel="noopener noreferrer">${esc(t("readAt",{s:i.source}))}${uiIcon("chevronRight","ui-icon-chevron")}</a></div>
    <a class="list-chev" href="${esc(href)||"#"}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t("openStory"))}">${uiIcon("chevronRight","ui-icon-chevron")}</a>
  </article>`;
}

function renderPager(total){
  const pages=Math.max(1,Math.ceil(total/PAGE_SIZE));
  if(page>pages)page=pages;
  const el=$("pager");
  if(total<=PAGE_SIZE){el.hidden=true;el.innerHTML="";return}
  el.hidden=false;
  const nums=[];
  const from=Math.max(1,page-1),to=Math.min(pages,from+3);
  for(let n=from;n<=to;n++)nums.push(n);
  el.setAttribute("aria-label",t("pageLabel"));
  el.innerHTML=`<button type="button" id="pagePrev" ${page<=1?"disabled":""} aria-label="${esc(t("pagePrev"))}">${uiIcon("chevronLeft","ui-icon-chevron")}</button>
    ${nums.map(n=>`<button type="button" data-page="${n}" ${n==page?'aria-current="page"':""}>${n}</button>`).join("")}
    <button type="button" id="pageNext" ${page>=pages?"disabled":""} aria-label="${esc(t("pageNext"))}">${uiIcon("chevronRight","ui-icon-chevron")}</button>`;
}

function bindStoryUi(root){
  root.querySelectorAll(".trp").forEach(b=>b.onclick=()=>{
    const a=b.closest("article"),h=a.querySelector("h2 a, h3 a"),p=a.querySelector("p");
    if(!a||!h)return;
    a.classList.remove("swap");void a.offsetWidth;a.classList.add("swap");
    if(!b.dataset.d){b.dataset.d=h.textContent;b.dataset.ds=p?p.textContent:"";h.textContent=b.dataset.o;h.parentNode.dir="ltr";if(p){p.textContent=b.dataset.os;p.dir="ltr"}b.textContent=t("showDv")}
    else{h.textContent=b.dataset.d;h.parentNode.dir="auto";if(p){p.textContent=b.dataset.ds;p.dir="auto"}delete b.dataset.d;b.textContent=t("translated")+" · "+t("showOrig")}
  });
  root.querySelectorAll("[data-save]").forEach(b=>b.onclick=e=>{
    e.preventDefault();
    const url=b.dataset.save;
    if(savedLinks.has(url))savedLinks.delete(url);else savedLinks.add(url);
    persistSaved();
    b.setAttribute("aria-pressed",savedLinks.has(url));
    if(onlySaved)render();
  });
  root.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{mvF=b.dataset.f;safeSet("mvF",mvF);page=1;render()});
  root.querySelectorAll("[data-src]").forEach(b=>b.onclick=()=>{sourceFilter=b.dataset.src||"";page=1;render()});
  root.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>jumpTab(b.dataset.jump));
}

function renderNav(){
  const nav=$("countries");
  const cs=ORDER.filter(c=>c=="Population"?pop:newsItems().some(i=>i.country==c));
  if(!cs.includes(cur))cur="Maldives";
  const keys=cs.join("|");
  if(nav.dataset.keys!==keys){
    nav.dataset.keys=keys;
    nav.innerHTML=cs.map(c=>`<button type="button" aria-pressed="${c==cur&&!onlySaved}" data-c="${c}">${esc(tab(c))}</button>`).join("");
    nav.querySelectorAll("button").forEach(b=>b.onclick=()=>jumpTab(b.dataset.c));
  }else{
    nav.querySelectorAll("button").forEach(b=>{
      b.setAttribute("aria-pressed",String(b.dataset.c==cur&&!onlySaved));
      b.textContent=tab(b.dataset.c);
    });
  }
  document.querySelectorAll(".header-nav [data-jump]").forEach(b=>{
    b.setAttribute("aria-pressed",String(b.dataset.jump==cur&&!onlySaved));
  });
}

function applyAll(){
  setLangAttrs();staticText();applyTheme(theme);applySize();
  persistView();
  if(data){
    $("upd").textContent=t("updated",{t:new Date(data.updated).toLocaleString(loc())});
    renderTicker();
    render();
  }
}

function render(){
  persistView();
  renderNav();
  clearInterval(timer);
  if(cur=="Population"&&!onlySaved&&!searchQuery&&!sourceFilter){
    hideNewsChrome(true);
    try{return renderPop()}catch(e){console.error(e);pop=POP_FB;return renderPop()}
  }
  hideNewsChrome(false);
  const {items,hasDv}=filteredItems();
  renderHero(items,hasDv);
  renderOverview();
  renderSources();
  renderDash(items);
  renderShowcase();
  renderFeedSplit(items);
  const head=onlySaved?t("saved"):sourceFilter?sourceFilter:(STR[LANG].tabs[cur]&&["Maldives","World","UK","USA","India","Sri Lanka","Pakistan","UAE","Australia"].includes(cur)?t("tabNews",{c:tab(cur)}):tab(cur));
  const filt=hasDv?`<div class="filt" role="group" aria-label="${esc(t("filter"))}"><button type="button" data-f="all" aria-pressed="${mvF=="all"}">${esc(t("fAll"))}</button><button type="button" data-f="dv" aria-pressed="${mvF=="dv"}">${esc(t("fDv"))}</button><button type="button" data-f="en" aria-pressed="${mvF=="en"}">${esc(t("fEn"))}</button></div>`:"";
  const start=(page-1)*PAGE_SIZE;
  const pageItems=items.slice(start,start+PAGE_SIZE);
  $("list").innerHTML=`<div class="sec-bar"><div class="sec-title-wrap"><h2>${esc(head)}</h2><span class="count-pill">${esc(t("storiesCount",{n:items.length}))}</span></div>${filt}</div>`+(pageItems.length?pageItems.map(cardTpl).join(""):`<article class="wide-card"><p>${esc(onlySaved?t("savedEmpty"):t("empty"))}</p></article>`);
  renderPager(items.length);
  bindStoryUi(document);
  const prev=$("deckPrev"),next=$("deckNext");
  if(prev&&next){
    prev.onclick=()=>{deckIdx=Math.max(0,deckIdx-1);renderDash(items);bindStoryUi($("dash"));rebindDeck(items)};
    next.onclick=()=>{deckIdx=Math.min(Math.max(items.slice(0,8).length-1,0),deckIdx+1);renderDash(items);bindStoryUi($("dash"));rebindDeck(items)};
  }
  const sp=$("showPrev"),sn=$("showNext");
  if(sp&&sn){
    sp.onclick=()=>{showIdx=(showIdx-1+showcaseSections().length)%Math.max(showcaseSections().length,1);renderShowcase();bindStoryUi($("showcase"))};
    sn.onclick=()=>{showIdx=(showIdx+1)%Math.max(showcaseSections().length,1);renderShowcase();bindStoryUi($("showcase"))};
  }
  const pp=$("pagePrev"),pn=$("pageNext");
  if(pp)pp.onclick=()=>{if(page>1){page--;render();$("list").scrollIntoView({behavior:"smooth",block:"start"})}};
  if(pn)pn.onclick=()=>{page++;render();$("list").scrollIntoView({behavior:"smooth",block:"start"})};
  $("pager").querySelectorAll("[data-page]").forEach(b=>b.onclick=()=>{page=+b.dataset.page;render();$("list").scrollIntoView({behavior:"smooth",block:"start"})});
  if(window.syncGlassPills)requestAnimationFrame(syncGlassPills);
  if(window.renderDock)renderDock();
}
function rebindDeck(items){
  const prev=$("deckPrev"),next=$("deckNext");
  if(prev&&next){
    prev.onclick=()=>{deckIdx=Math.max(0,deckIdx-1);renderDash(items);bindStoryUi($("dash"));rebindDeck(items)};
    next.onclick=()=>{deckIdx=Math.min(Math.max(items.slice(0,8).length-1,0),deckIdx+1);renderDash(items);bindStoryUi($("dash"));rebindDeck(items)};
  }
}

const POP_FB={source:"World Bank Open Data (UN World Population Prospects) - built-in estimate",source_url:"https://data.worldbank.org/indicator/SP.POP.TOTL",world:{pop:{value:8215424893,year:2025},growth:{value:0.91,year:2025},birth_rate:{value:16.3,year:2024},death_rate:{value:7.6,year:2024},life_exp:{value:73.5,year:2024},urban_pct:{value:57.8,year:2024}},maldives:{pop:{value:529676,year:2025},growth:{value:0.35,year:2025}},top:[["India",1463865525],["China",1406585000],["United States",341784857],["Indonesia",285721236],["Pakistan",255219554],["Nigeria",237527782],["Brazil",212812405],["Bangladesh",175686899],["Russian Federation",143513328],["Ethiopia",135472051]].map(([name,pop])=>({name,pop,year:2025}))};
function fixPop(p){
  p=p||{};const w=Object.assign({},POP_FB.world,p.world||{}),r={...POP_FB,...p,world:w};
  for(const k in POP_FB.world)if(!w[k]||typeof w[k].value!="number")w[k]=POP_FB.world[k];
  if(!r.maldives||!r.maldives.pop||!r.maldives.growth)r.maldives=POP_FB.maldives;
  if(!Array.isArray(r.top)||r.top.length<5)r.top=POP_FB.top;
  return r;
}
pop=POP_FB;
const nf=n=>Math.round(n).toLocaleString("en-US");
function renderPop(){
  const w=pop.world,b=w.pop.value,y0=Date.UTC(w.pop.year,6,1),yr=365.25*864e5,g=Math.log(1+w.growth.value/100);
  const now=new Date(),ys=Date.UTC(now.getUTCFullYear(),0,1);
  const cards=[["popLive","pop","globe"],["popBirths","b","sprout"],["popDeaths","d","sunset"],["popGrowth","n","trend"]];
  const src=`${esc(t("source"))} <a href="${esc(safeHref(pop.source_url))||"#"}" target="_blank" rel="noopener noreferrer">${esc(pop.source)}</a>`;
  const maxTop=Math.max(...pop.top.map(x=>x.pop));
  $("list").classList.remove("list-mode");
  $("list").classList.add("grid-mode");
  $("list").innerHTML=
    `<div class="sec-bar"><div class="sec-title-wrap"><h2>${esc(t("popTitle"))}</h2><span class="count-pill">${esc(t("popLive"))}</span></div></div>`+
    `<p class="meta">${t("popNote",{y:w.pop.year,b:nf(b),gy:w.growth.year,g:w.growth.value.toFixed(2),br:w.birth_rate.value.toFixed(1),dr:w.death_rate.value.toFixed(1)})} ${src}</p>`+
    cards.map(([k1,k,ic])=>`<article class="pop-stat-card"><div class="row"><span class="pop-stat-icon" aria-hidden="true">${uiIcon(ic)}</span><span class="meta">${esc(t(k1))}</span></div><h2 id="pc-${k}" dir="ltr">…</h2></article>`).join("")+
    `<article class="side-card"><div class="row"><span class="meta">${esc(t("mvPop",{y:pop.maldives.pop.year}))}</span></div><h2>${nf(pop.maldives.pop.value)}</h2><p>${esc(t("mvGrowth",{g:pop.maldives.growth.value.toFixed(2),y:pop.maldives.growth.year}))} ${src}</p><div class="gauge-row"><div class="gauge-box"><span class="gauge-val">${w.life_exp.value.toFixed(1)}</span><span class="meta">${esc(t("life"))} (${esc(t("years"))})</span></div><div class="gauge-box"><span class="gauge-val">${w.urban_pct.value.toFixed(1)}%</span><span class="meta">${esc(t("urban"))}</span></div></div></article>`+
    `<article class="wide-card"><span class="meta">${esc(t("top",{y:pop.top[0].year}))}</span><ol class="country-bar-list">${pop.top.map((x,idx)=>`<li class="country-bar-item"><div class="country-bar-top"><span><strong>#${idx+1} ${esc(x.name)}</strong></span><strong dir="ltr">${nf(x.pop)}</strong></div><div class="country-bar-track"><div class="country-bar-fill" style="--w:${Math.max(8,Math.round(x.pop/maxTop*100))}%"></div></div></li>`).join("")}</ol><p class="meta">${src}</p></article>`;
  const tick=()=>{
    const T=Date.now(),P=b*Math.exp(g*(T-y0)/yr),Ps=b*Math.exp(g*(ys-y0)/yr),f=(T-ys)/yr;
    const B=P*w.birth_rate.value/1000*f,D=P*w.death_rate.value/1000*f;
    for(const[k,v]of[["pop",P],["b",B],["d",D],["n",P-Ps]]){const e=$("pc-"+k);if(e)e.textContent=nf(v)}
  };
  tick();timer=setInterval(tick,1000);
  $("list").classList.remove("list-mode");
  $("list").classList.add("grid-mode");
  if(window.renderDock)renderDock();
}

function setFeedError(on){
  const el=$("feedStatus");
  if(!el)return;
  if(!on){el.hidden=true;el.replaceChildren();return}
  el.hidden=false;
  el.replaceChildren();
  const p=document.createElement("p");
  p.textContent=t("loadFail");
  const btn=document.createElement("button");
  btn.type="button";btn.id="retryFeed";btn.textContent=t("retry");
  btn.onclick=()=>loadNews();
  el.append(p,btn);
}
function loadNews(){
  return fetch("data/news.json?"+Date.now())
    .then(r=>{if(!r.ok)throw new Error("http "+r.status);return r.json()})
    .then(d=>{
      if(d&&Array.isArray(d.items)&&d.items.length){data=d;applyAll();setFeedError(false);return}
      throw new Error("empty");
    })
    .catch(()=>{
      if(!data||!Array.isArray(data.items)||!data.items.length){data=FALLBACK_NEWS;applyAll()}
      setFeedError(true);
    });
}

data=FALLBACK_NEWS;
applyAll();
fetch("data/population.json?"+Date.now()).then(r=>{if(!r.ok)throw new Error("http");return r.json()}).then(p=>{pop=fixPop(p);if(data)render()}).catch(()=>{});
loadNews();
