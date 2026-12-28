(()=>{
const PK='Pakistan', $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cat=Object.fromEntries(CATEGORIES.map(c=>[c.id,c]));let byId={};
const GRADES={A:'Can be imported into ArcGIS',B:'Preview online only, or paid to download',C:'Taken from a report, paper, table or image',D:'Needs a request, a visit or a contact',E:'Not accessible'};
const at=p=>DATASETS.filter(d=>d.places.includes(p));
const n=(k,w)=>`${k} ${w}${k===1?'':'s'}`;
const gr=g=>`<span class="grade g${g}" title="Grade ${g}: ${GRADES[g]}">${g}</span>`;
const safe=u=>/^https?:\/\//.test(u||'')?u:'';

/* ---------- map ---------- */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const map=L.map('mapbox',{minZoom:4,maxZoom:18,zoomSnap:.25,zoomControl:false,fadeAnimation:!calm,zoomAnimation:!calm});
L.control.zoom({position:'bottomright'}).addTo(map);
map.attributionControl.setPrefix(false);
const street=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'});
const sat=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:18,attribution:'Imagery © Esri, Vantor and others'});
const prov=L.geoJSON(BOUNDARY.provinces,{interactive:false,style:{color:'#5f7f7c',weight:1.4,dashArray:'5 4',fill:false}}).addTo(map);
map.createPane('land').style.zIndex=250;
const outline=L.geoJSON({type:'Feature',properties:{},geometry:BOUNDARY.outline},{pane:'land',interactive:false,attribution:'Boundary: Natural Earth',style:{color:'#0f3b45',weight:2.5,fillColor:'#f3efdc',fillOpacity:1}}).addTo(map);
// The drawn map shows until street tiles arrive, and stays if they can't load.
const seeThrough=()=>outline.setStyle({fillOpacity:0});
street.on('tileload',seeThrough);sat.on('tileload',seeThrough);
street.addTo(map);
L.control.layers({'Street map':street,'Satellite':sat},{'Provinces':prov},{position:'topright'}).addTo(map);
const home=()=>map.fitBounds([[23.6,60.8],[37.1,79.7]],{padding:[8,8],animate:!calm});

const ico=(k,cls)=>{const s=Math.round(30+Math.min(24,Math.sqrt(k)*4));return L.divIcon({html:k,className:'pin '+cls,iconSize:[s,s]})};
const pins={};let current=null;const LEFT=new Set(['Karachi','Saidpur','F-9 Park','D-12','B-17','Taxila','I-12','Rawalpindi']);
const cluster=L.markerClusterGroup({maxClusterRadius:46,showCoverageOnHover:false,spiderfyOnMaxZoom:true,animate:!calm,
  iconCreateFunction:c=>{const ids=new Set();c.getAllChildMarkers().forEach(m=>at(m.place).forEach(d=>ids.add(d.id)));return ico(ids.size,'group')}});
function drawPins(){cluster.clearLayers();for(const k in pins)delete pins[k];
for(const [p,o] of Object.entries(PLACES)){
  const k=at(p).length;if(!k)continue;
  const m=L.marker([o.lat,o.lng],{icon:ico(k,''),title:`${p}: ${n(k,'dataset')}`,alt:`${p}, ${n(k,'dataset')}`,keyboard:true});
  m.place=p;m.bindTooltip(esc(p),{permanent:true,direction:LEFT.has(p)?'left':'right',offset:[LEFT.has(p)?-18:18,0],className:'lbl'});
  m.on('click',()=>showPlace(p,true));pins[p]=m;cluster.addLayer(m);
}}
cluster.on('clusterkeypress',e=>{if(e.originalEvent?.key==='Enter')e.layer.zoomToBounds()});
map.addLayer(cluster);

/* ---------- side panel ---------- */
const rows=list=>`<ul class="rows">${list.map(d=>`<li><button data-id="${d.id}"><span>${esc(d.title)}</span>${gr(d.grade)}</button></li>`).join('')}</ul>`;
const grouped=list=>CATEGORIES.map(c=>{const l=list.filter(d=>d.category===c.id);return l.length?`<h2 class="catline"><i class="dot" style="--c:${c.color}"></i>${esc(c.name)}</h2>${rows(l)}`:''}).join('');
function mark(p){if(current&&pins[current])pins[current].setIcon(ico(at(current).length,''));current=p;if(pins[p])pins[p].setIcon(ico(at(p).length,'on'))}
function showStart(){
  mark(null);
  const tops=Object.keys(PLACES).filter(p=>PLACES[p].parent===PK&&at(p).length).sort((a,b)=>at(b).length-at(a).length);
  const li=(p,s)=>`<li class="${s?'sub':''}"><button data-place="${esc(p)}"><span>${esc(p)}</span><b>${at(p).length}</b></button></li>`;
  $('panel').innerHTML=`<h1>Find data for your site</h1>
  <p>${DATASETS.length} datasets collected by ${Object.keys(PROJECTS).length} architecture students. Click a pin, or pick a place below.</p>
  <form class="search" id="ps"><input type="search" aria-label="Search the library" placeholder="Search, e.g. contours"><button class="go">Search</button></form>
  <button class="national" data-place="${PK}"><span>All of Pakistan</span><span>${at(PK).length}</span></button>
  <ul class="placelist">${tops.map(p=>li(p)+Object.keys(PLACES).filter(q=>PLACES[q].parent===p&&at(q).length).sort().map(q=>li(q,1)).join('')).join('')}</ul>`;
  $('panel').scrollTop=0;
}
function showPlace(p,fromMap){
  mark(p===PK?null:p);
  const own=at(p),ids=new Set(own.map(d=>d.id)),up=[];
  for(let q=PLACES[p]?.parent;q;q=PLACES[q]?.parent){const l=at(q).filter(d=>!ids.has(d.id));l.forEach(d=>ids.add(d.id));if(l.length)up.push([q,l])}
  $('panel').innerHTML=`<button class="quiet" data-back>All places</button><h1 style="margin-top:16px">${esc(p===PK?'All of Pakistan':p)}</h1>
  <p>${n(own.length,'dataset')} ${p===PK?'covering the whole country':'for this place'}.</p>${grouped(own)}
  ${up.map(([q,l])=>`<details><summary>Also covers this area: ${esc(q===PK?'all of Pakistan':q)} (${l.length})</summary>${rows(l)}</details>`).join('')}`;
  $('panel').scrollTop=0;
  if(p===PK)home();else{const o=PLACES[p],z=o.parent===PK?(p==='Punjab'?7:11.5):14;const go=()=>map.setView([o.lat,o.lng],fromMap?Math.max(map.getZoom(),z):z,{animate:!calm});go()}
  if(innerWidth<=900)$('panel').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});
}
$('panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.place)showPlace(b.dataset.place);else if('back' in b.dataset){showStart();home()}});
$('panel').addEventListener('submit',e=>{e.preventDefault();$('q').value=e.target.querySelector('input').value;draw();location.hash='library'});

/* ---------- library ---------- */
const opt=(el,all,list)=>el.innerHTML=`<option value="">${all}</option>`+list.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('');
let hay={};
const keep=(el,all,list)=>{const v=el.value;opt(el,all,list);el.value=v;if(el.selectedIndex<0)el.value=''};
function index(){
  byId=Object.fromEntries(DATASETS.map(d=>[d.id,d]));
  keep($('f-cat'),'All subjects',CATEGORIES.map(c=>[c.id,c.name]));
  keep($('f-place'),'All places',[[PK,'All of Pakistan'],...Object.keys(PLACES).sort().map(p=>[p,p])]);
  keep($('f-type'),'All types',[...new Set(DATASETS.map(d=>d.type))].sort().map(t=>[t,t]));
  keep($('f-grade'),'All grades',Object.entries(GRADES).map(([g,t])=>[g,`${g}: ${t}`]));
  hay=Object.fromEntries(DATASETS.map(d=>[d.id,[d.title,cat[d.category].name,d.places.join(' '),d.type,d.format,d.year,d.creator,d.contributors.join(' '),d.use].join(' ').toLowerCase()]));
}
function filtered(){
  const w=$('q').value.toLowerCase().split(/\s+/).filter(Boolean),c=$('f-cat').value,p=$('f-place').value,t=$('f-type').value,g=$('f-grade').value,s=$('f-sort').value;
  return DATASETS.filter(d=>w.every(x=>hay[d.id].includes(x))&&(!c||d.category===c)&&(!p||d.places.includes(p))&&(!t||d.type===t)&&(!g||d.grade===g))
   .sort((a,b)=>(s==='grade'?a.grade.localeCompare(b.grade):s==='category'?CATEGORIES.indexOf(cat[a.category])-CATEGORIES.indexOf(cat[b.category]):0)||a.title.localeCompare(b.title));
}
function draw(){
  const l=filtered();$('count').textContent=l.length===DATASETS.length?`${l.length} datasets`:`${l.length} of ${DATASETS.length} datasets`;
  $('cards').innerHTML=l.length?l.map(d=>`<button class="card" data-id="${d.id}"><span class="top"><span class="catline"><i class="dot" style="--c:${cat[d.category].color}"></i>${esc(cat[d.category].name)}</span>${gr(d.grade)}</span><strong>${esc(d.title)}</strong><span class="use">${esc(d.use)}</span><span class="meta">${esc(d.places.map(p=>p===PK?'All of Pakistan':p).join(', '))}<br>${esc(d.type)}${d.year?' · '+esc(d.year):''}</span></button>`).join(''):'<p class="empty">Nothing matches. Try fewer words or clear a filter.</p>';
}
for(const i of ['q','f-cat','f-place','f-type','f-grade','f-sort'])$(i).addEventListener('input',draw);
$('clear').onclick=()=>{for(const i of ['q','f-cat','f-place','f-type','f-grade'])$(i).value='';draw()};
if(window.claude||/claude/.test(location.hostname))$('csv').hidden=true;
$('csv').onclick=()=>{
  const k=['title','category','places','grade','gradeBy','type','format','year','access','creator','link','download','contributors','use'];
  const cell=v=>{v=Array.isArray(v)?v.join('; '):String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};
  const s='\ufeff'+[k.join(','),...filtered().map(d=>k.map(x=>cell(x==='category'?cat[d.category].name:d[x])).join(','))].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/csv'}));a.download='pakistan-gis-library.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};

/* ---------- projects and sources ---------- */
function drawLists(){
$('projects').innerHTML=Object.keys(PROJECTS).sort().map(s=>{const l=DATASETS.filter(d=>d.contributors.includes(s));return `<div class="proj"><div><h2>${esc(s)}</h2><p>${esc(PROJECTS[s])}</p></div><details><summary>${n(l.length,'dataset')}</summary>${rows(l)}</details></div>`}).join('');
}
const ABOUT={'download.geofabrik.de':['Geofabrik','Ready-made OpenStreetMap shapefiles for all of Pakistan. The quickest starting point.'],'export.hotosm.org':['HOT Export Tool','OpenStreetMap data for only the area you draw.'],'data.humdata.org':['Humanitarian Data Exchange','Official boundaries, schools and points of interest. Free.'],'portal.opentopography.org':['OpenTopography','Free elevation data for contours and slopes.'],'data.nextgis.com':['NextGIS Data','City packages of ready layers. Good previews, but downloads are paid.'],'www.pakgeojson.online':['PakGeoJSON','Census figures on a map, down to tehsil level.'],'pakistangis.org':['Pakistan GIS','Maps and shapefiles of Pakistan. Some are images, some by request.'],'hub.worldpop.org':['WorldPop Hub','Population estimates in a fine grid, by age and sex.'],'story.mapog.com':['MapOG','Many layers by place. Preview is free, files are paid.'],'en-gb.topographic-map.com':['topographic-map.com','Quick look at heights for any town. View only.'],'www.pbs.gov.pk':['Pakistan Bureau of Statistics, GIS section','Census blocks and maps. Spatial files need a request.'],'gisgp.com':['GISGP','Simple province and territory outlines in many formats.'],'browser.dataspace.copernicus.eu':['Copernicus Browser','Recent Sentinel-2 satellite images. Free account.'],'www.cda.gov.pk':['Capital Development Authority','Islamabad transit map. Sector plans need a visit.'],'www.protectedplanet.net':['Protected Planet','Protected areas as shapefiles.'],'livingatlas.arcgis.com':['Esri Wayback','Old satellite photos of the same place over the years.'],'www.maptiler.com':['MapTiler','Tiles for Islamabad. Contours and hillshade are paid.'],'www.globalnaturewatch.org':['Global Nature Watch','Tree cover, forest loss and fire alerts.']};
function drawSources(){const hosts=Object.create(null);DATASETS.forEach(d=>{if(safe(d.link)){try{const u=new URL(d.link);(hosts[u.hostname]??=[]).push(d)}catch{}}});
$('sources').innerHTML=Object.entries(hosts).sort((a,b)=>(!!ABOUT[b[0]]-!!ABOUT[a[0]])||b[1].length-a[1].length||a[0].localeCompare(b[0])).map(([h,l])=>`<div class="src"><h2><a href="https://${esc(h)}/" target="_blank" rel="noopener">${esc(ABOUT[h]?.[0]||h.replace(/^www\./,''))}</a></h2><div>${ABOUT[h]?`<p>${esc(ABOUT[h][1])}</p>`:''}${rows(l)}</div><span>${n(l.length,'dataset')}</span></div>`).join('');
}
$('grades').innerHTML=Object.entries(GRADES).map(([g,t])=>`<div class="gl">${gr(g)}<span>${t}</span></div>`).join('');

/* ---------- dataset window ---------- */
let view='map';
function openData(id){
  const d=byId[id];if(!d)return;const u=safe(d.link),dl=safe(d.download),f=(k,v)=>v?`<dt>${k}</dt><dd>${esc(v)}</dd>`:'';
  const today=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  const cite=`${d.creator} (${/\d{4}/.test(d.year)?d.year:'n.d.'}). ${d.title}.${u?` ${u} (accessed ${today}).`:''}`;
  $('dlg-in').innerHTML=`<div class="dtop"><span class="catline"><i class="dot" style="--c:${cat[d.category].color}"></i>${esc(cat[d.category].name)}</span><button class="close" data-close>Close</button></div>
  <h2 id="dlg-t">${esc(d.title)}</h2><p>${esc(d.use)}</p>
  <div class="gbox">${gr(d.grade)}<span>${GRADES[d.grade]}${d.gradeBy==='student'?'':' (suggested grade)'}</span></div>
  <div class="acts">${u?`<a class="big" href="${esc(u)}" target="_blank" rel="noopener">Go to source</a>`:''}${dl?`<a class="quiet big" style="background:none;color:inherit" href="${esc(dl)}" target="_blank" rel="noopener">Direct download</a>`:''}${!u&&!dl?`<span>No public link. Ask ${esc(d.contributors.join(' or '))}.</span>`:''}</div>
  <dl class="facts">${f('Covers',d.places.map(p=>p===PK?'All of Pakistan':p).join(', '))}${f('Type',d.type)}${f('Format',d.format)}${f('Year',d.year||'Not stated')}${f('Access',d.access||'Not stated')}${f('Made by',d.creator)}${f('Added by',d.contributors.join(', '))}</dl>
  <div class="cite" id="cite">${esc(cite)}</div><p><button class="quiet" id="copy">Copy citation</button></p>`;
  $('copy').onclick=async e=>{try{await navigator.clipboard.writeText(cite);e.target.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents($('cite'));const s=getSelection();s.removeAllRanges();s.addRange(r);e.target.textContent='Selected, now press Ctrl+C'}};
  if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)location.hash='d-'+b.dataset.id;if(e.target.closest('[data-close]')||e.target===$('dlg'))$('dlg').close()});
$('dlg').addEventListener('close',()=>{if(location.hash.startsWith('#d-'))location.hash=view});

/* ---------- moving between tabs ---------- */
function route(){
  const h=location.hash.slice(1);
  if(h.startsWith('d-')){show(view);openData(h.slice(2));return}
  if($('dlg').open)$('dlg').close();
  show(['map','library','projects','sources','guide','contribute'].includes(h)?h:'map');
}
function show(v){
  const changed=v!==view;view=v;
  document.querySelectorAll('.view').forEach(s=>s.hidden=s.id!=='v-'+v);
  document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(changed){scrollTo(0,0);if(v==='map')map.invalidateSize();if(v==='contribute')pickerSize()}
}
/* ---------- contribute ---------- */
const URL_=/^https:\/\/script\.google(usercontent)?\.com\//.test(window.CONTRIBUTE_URL||'')?window.CONTRIBUTE_URL:'';
const F=['title','category','type','format','year','use','place','newplace','lat','lng','creator','link','download','grade','access','contributor','project'];
const NEW='__new';let picker=null,pickPin=null;
opt($('c-category'),'Choose a subject',CATEGORIES.map(c=>[c.id,c.name]));
opt($('c-type'),'Choose a type',['GIS layer','Raster','CAD','Table','Map image','Web map','Report'].map(t=>[t,t]));
opt($('c-grade'),'Choose a grade',Object.entries(GRADES).map(([g,t])=>[g,`${g}: ${t}`]));
const placeOptions=()=>keep($('c-place'),'Choose a place',[[PK,'All of Pakistan'],[NEW,'A place not on this list'],...Object.keys(PLACES).sort().map(p=>[p,p])]);
$('c-off').hidden=!!URL_;if(!URL_)$('c-send').hidden=true;
const val=i=>$('c-'+i).value.trim();
function setPin(lat,lng){if(!picker)return;if(!pickPin)pickPin=L.marker([lat,lng],{icon:L.divIcon({html:'+',className:'pin',iconSize:[30,30]})}).addTo(picker);else pickPin.setLatLng([lat,lng])}
function pickerSize(){
  const on=$('c-place').value===NEW;$('c-new').hidden=!on;if(!on||view!=='contribute')return;
  if(!picker){
    picker=L.map('c-map',{minZoom:4,zoomSnap:.25,scrollWheelZoom:false});picker.attributionControl.setPrefix(false);
    picker.createPane('land').style.zIndex=250;
    const o=L.geoJSON({type:'Feature',properties:{},geometry:BOUNDARY.outline},{pane:'land',interactive:false,style:{color:'#0f3b45',weight:2,fillColor:'#f3efdc',fillOpacity:1}}).addTo(picker);
    L.tileLayer(street._url,street.options).on('tileload',()=>o.setStyle({fillOpacity:0})).addTo(picker);
    picker.on('click',e=>{$('c-lat').value=e.latlng.lat.toFixed(4);$('c-lng').value=e.latlng.lng.toFixed(4);setPin(e.latlng.lat,e.latlng.lng);save()});
  }
  picker.invalidateSize();if(!pickPin)picker.fitBounds([[23.6,60.8],[37.1,79.7]],{animate:false});
  if(val('lat')&&val('lng')&&isFinite(val('lat'))&&isFinite(val('lng')))setPin(+val('lat'),+val('lng'));
}
$('c-place').addEventListener('change',pickerSize);
for(const i of ['lat','lng'])$('c-'+i).addEventListener('change',pickerSize);
const save=()=>{try{localStorage.setItem('pgl-draft',JSON.stringify(Object.fromEntries(F.map(i=>[i,$('c-'+i).value]))))}catch{}};
const same=u=>u.toLowerCase().replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'');
function dupe(){
  const l=val('link'),t=val('title').toLowerCase();
  const m=DATASETS.filter(d=>(l.length>10&&d.link&&same(d.link)===same(l))||(t.length>5&&d.title.toLowerCase()===t)).slice(0,3);
  $('c-dupe').hidden=!m.length;$('c-dupe').innerHTML=m.length?`This may already be in the library: ${m.map(d=>`<a href="#d-${d.id}">${esc(d.title)}</a>`).join(', ')}. You can still add it if yours is different.`:'';
}
$('cf').addEventListener('input',e=>{e.target.classList.remove('bad');$('c-msg').textContent='';save();dupe()});
function check(){
  const bad=[],msg=[];document.querySelectorAll('#cf .bad').forEach(x=>x.classList.remove('bad'));
  for(const i of ['title','category','type','use','place','creator','grade','contributor'])if(!val(i))bad.push(i);
  if(bad.length)msg.push('Fill in the boxes marked in red.');
  for(const i of ['link','download'])if(val(i)&&!/^https?:\/\/\S+\.\S+$/i.test(val(i))){bad.push(i);msg.push('Links must start with http:// or https://')}
  if(val('place')===NEW){
    if(!val('newplace')){bad.push('newplace');msg.push('Give the new place a name.')}
    const la=+val('lat'),ln=+val('lng');if(!(val('lat')&&la>=20&&la<=38&&ln>=60&&ln<=81)){bad.push('lat','lng');msg.push('Click the map to place a pin inside Pakistan.')}
  }
  bad.forEach(i=>$('c-'+i).classList.add('bad'));
  $('c-msg').className='';$('c-msg').textContent=[...new Set(msg)].join(' ');
  if(bad.length){F.map(i=>bad.includes(i)&&$('c-'+i)).find(Boolean)?.focus();return null}
  const o={};for(const i of F)if(!['newplace','lat','lng'].includes(i))o[i]=val(i);
  const n_=val('place')===NEW,known=n_&&Object.keys(PLACES).find(p=>p.toLowerCase()===val('newplace').toLowerCase());
  o.place=n_?(known||val('newplace')):val('place');o.lat=n_&&!known?val('lat'):'';o.lng=n_&&!known?val('lng'):'';o.website=$('c-website').value;return o;
}
$('cf').addEventListener('submit',async e=>{
  e.preventDefault();if(!URL_)return;const o=check();if(!o)return;
  const b=$('c-send');b.disabled=true;b.textContent='Sending...';
  try{
    const r=await(await fetch(URL_,{method:'POST',body:JSON.stringify(o)})).json();if(!r.ok)throw new Error(r.error||'');
    const who=val('contributor'),pr=val('project');$('cf').reset();$('c-contributor').value=who;$('c-project').value=pr;save();dupe();
    if(pickPin){pickPin.remove();pickPin=null}pickerSize();$('cf').hidden=true;$('c-done').hidden=false;scrollTo(0,0);
  }catch(x){$('c-msg').className='';$('c-msg').textContent=(x instanceof TypeError||x instanceof SyntaxError||!x.message?"It didn't send.":x.message)+' Your answers are still here, so try again, or copy the entry and send it yourself.'}
  b.disabled=false;b.textContent='Submit dataset';
});
$('c-again').onclick=()=>{$('c-done').hidden=true;$('cf').hidden=false;$('c-title').focus()};
$('c-copy').onclick=async()=>{const o=check();if(!o)return;delete o.website;const t=Object.entries(o).filter(x=>x[1]).map(([k,v])=>`${k}: ${k==='category'?cat[v].name:v}`).join('\n');
  try{await navigator.clipboard.writeText(t);$('c-msg').className='ok';$('c-msg').textContent='Copied. Paste it into a message.'}catch{$('c-msg').textContent="Your browser didn't allow copying."}};
// Approved entries from the Google Sheet join the library when the page opens.
async function loadApproved(){
  if(!URL_)return;
  try{
    const r=await(await fetch(URL_)).json();if(!r.ok||!Array.isArray(r.entries))return;let added=0;
    for(const x of r.entries){
      const s=k=>String(x[k]??'').trim(),id='added-'+s('id').replace(/[^a-z0-9]/gi,''),p=s('place');
      if(!cat[s('category')]||!Object.hasOwn(GRADES,s('grade'))||!s('title')||!p||p in {}||s('contributor') in {}||byId[id])continue;
      if(p!==PK&&!Object.hasOwn(PLACES,p)){const la=parseFloat(s('lat')),ln=parseFloat(s('lng'));if(!(la>=20&&la<=38&&ln>=60&&ln<=81))continue;PLACES[p]={lat:la,lng:ln,parent:PK}}
      const w=s('contributor')||'Anonymous';if(!Object.hasOwn(PROJECTS,w))PROJECTS[w]=s('project')||'Contributor';
      const d={id,title:s('title'),category:s('category'),places:[p],grade:s('grade'),gradeBy:'student',type:s('type'),format:s('format'),year:s('year'),access:s('access'),creator:s('creator'),link:s('link'),download:s('download'),contributors:[w],use:s('use')};
      DATASETS.push(d);byId[id]=d;added++;
    }
    if(added){refresh();const start=!!$('ps');if(start&&!$('ps').querySelector('input').value)showStart();if(location.hash.startsWith('#d-added-'))route()}
  }catch{}
}
function refresh(){index();drawPins();draw();drawLists();drawSources();placeOptions()}
addEventListener('hashchange',route);addEventListener('resize',()=>map.invalidateSize());
refresh();showStart();
try{const d=JSON.parse(localStorage.getItem('pgl-draft')||'{}');for(const i of F)if(d[i])$('c-'+i).value=d[i]}catch{}
route();map.invalidateSize();home();dupe();loadApproved();
})();
