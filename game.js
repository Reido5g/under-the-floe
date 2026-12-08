const $=id=>document.getElementById(id);
const key='under-the-floe-spring-v1';
const names=['Windward plot','Snowdrift plot'];
const weather=['Clear skies','Pale sunshine','Bright & calm','Fresh snowfall','Cloud clearing','Long sunshine','Spring thaw'];
const fresh=()=>({day:1,plot:0,snow:[1,5],growth:[1,1],brushed:false,photos:[],sketch:false,finished:false});
let s=fresh(), persistent=true;
try {const saved=JSON.parse(localStorage.getItem(key));if(saved && Number.isInteger(saved.day) && saved.day>=1 && saved.day<=7 && Array.isArray(saved.photos)&&saved.snow?.length===2&&saved.growth?.length===2)s=saved} catch {}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{persistent=false}}
function modal(html,label='Back to the ice'){
  $('inside').innerHTML=html;$('close').textContent=label;
  if(!$('modal').open)$('modal').showModal();
}
function render(message=''){
  const i=s.plot;
  $('day').textContent='Day '+String(s.day).padStart(2,'0')+' / 07';
  $('weather').textContent=weather[s.day-1];
  $('plotLabel').textContent='ICE GARDEN / PLOT '+(i?'B':'A');
  $('plot').textContent=names[i];
  $('conditions').textContent=['Bare ice','A dusting of snow','A shallow snow layer','A soft snow blanket','A low drift','A deep drift','A deep drift'][s.snow[i]]+'. '+(s.finished?'Your season is recorded.':'Photograph the underside to see how your garden is growing.');
  $('feedback').textContent=message;
  document.querySelectorAll('[data-plot]').forEach((el,n)=>el.setAttribute('aria-pressed',String(i===n)));
  $('tend').disabled=s.brushed||s.snow[i]===0||s.finished;
  $('tend').textContent=s.brushed?'Brush used today':'Brush snow';
  $('camera').disabled=s.finished;
  $('count').textContent=s.photos.length+' / 14';
  $('photos').replaceChildren();
  if(!s.photos.length)$('photos').innerHTML='<p>Your first camera shot goes here.</p>';
  s.photos.slice().reverse().forEach(photo=>{let b=document.createElement('button');b.className='entry';b.textContent='Day '+photo.day+' · '+names[photo.plot];b.onclick=()=>showPhoto(photo);$('photos').append(b)});
  $('request').innerHTML=s.sketch?'<h3>A sketch for Kit ✓</h3><p>Your drawing of a diatom is pinned to Kit’s fridge.</p>':'<h3>A sketch for Kit</h3><p>“What makes the bottom of the ice look brown? Could you draw it for me?”</p><p>Photograph a golden patch to collect a slide for the cabin microscope.</p>';
  if(!s.sketch && !s.finished && s.photos.some(p=>p.growth>=4)){const b=document.createElement('button');b.textContent='Use microscope';b.onclick=scope;$('request').append(b)}
  $('tomorrow').textContent=s.finished?'SEASON COMPLETE':s.day===3?'Snow in the forecast':s.day===7?'Last day on the ice':'Spring · Week one';
  $('rest').textContent=s.finished?'Season journal':s.day===7?'Finish spring →':'End day →';
  landscape(s.day,s.snow);
}
function showPhoto(p){
  const observation=p.growth<2?'Pale ice, with a few amber flecks.':p.growth<4?'A thin dusting of gold is spreading along the ice.':p.growth<8?'Golden-brown patches cling to the bottom of the ice.':'A thick golden fringe lines the underside of the floe.';
  modal('<div class="eyebrow">CAMERA RECORD / DAY '+p.day+'</div><h2>'+names[p.plot]+'</h2><canvas class="view" id="view" width="320" height="130" aria-label="Underwater camera view"></canvas><p>'+observation+'</p><p>Snow cover index: '+p.snow+' / 6.</p>'+(p.growth>=4&&!s.sketch&&!s.finished?'<p>A diatom slide is ready at the cabin microscope.</p>':''));
  underwater($('view'),p.growth,p.plot);
}
$('camera').onclick=()=>{
  let p=s.photos.find(p=>p.day===s.day&&p.plot===s.plot);
  if(!p){p={day:s.day,plot:s.plot,growth:s.growth[s.plot],snow:s.snow[s.plot]};s.photos.push(p);save()}
  render();showPhoto(p);
};
document.querySelectorAll('[data-plot]').forEach(b=>b.onclick=()=>{s.plot=Number(b.dataset.plot);save();render()});
$('tend').onclick=()=>{s.snow[s.plot]=Math.max(0,s.snow[s.plot]-2);s.brushed=true;save();render('You cleared a little snow. Check tomorrow’s photograph for new growth.')};
function scope(){
  modal('<div class="eyebrow">CABIN MICROSCOPE</div><h2>Sketch a diatom</h2><canvas class="view" id="lens" width="240" height="96"></canvas><p><label for="focus">Turn the focus until the fine ribs come into view.</label></p><input id="focus" type="range" min="0" max="100" value="10"><p id="clarity" aria-live="polite"></p><button id="draw" disabled>Draw it for Kit</button>');
  function focus(){let v=Number($('focus').value);microscope($('lens'),v);$('draw').disabled=Math.abs(v-65)>8;$('clarity').textContent=$('draw').disabled?'The outline is blurry.':'In focus. You can trace each rib.'}
  $('focus').oninput=focus;focus();
  $('draw').onclick=()=>{s.sketch=true;save();render();modal('<div class="eyebrow">CABIN VISIT</div><h2>A place on the fridge</h2><p>Kit tapes up your golden diatom and draws a tiny cabin above it. “That’s us, up there!”</p>')};
}
function season(){
  modal('<div class="eyebrow">SPRING / SEASON JOURNAL</div><h2>The thaw arrives</h2><p>You recorded '+s.photos.length+' field photograph'+(s.photos.length===1?'':'s')+' across seven days. '+(s.sketch?'Kit still has your diatom sketch.':'The cabin notebook is ready for another spring.')+'</p><p>Final bloom index · Windward '+s.growth[0].toFixed(1)+' / 12 · Snowdrift '+s.growth[1].toFixed(1)+' / 12.</p><button id="again">Start a fresh spring</button>','Browse journal');
  $('again').onclick=()=>{modal('<h2>Start a fresh spring?</h2><p>This replaces this season’s saved journal.</p><button id="reset">Start new season</button>','Keep journal');$('reset').onclick=()=>{s=fresh();save();render();$('modal').close()}};
}
$('rest').onclick=()=>{
  if(s.day===7){s.finished=true;save();render();season();return}
  s.growth=s.growth.map((g,i)=>Math.min(12,g+(1-s.snow[i]/7)*(1+s.day*.16)));
  s.day++;s.brushed=false;
  if(s.day===4)s.snow=s.snow.map(n=>Math.min(6,n+3));
  if(s.day>=6)s.snow=s.snow.map(n=>Math.max(0,n-1));
  save();render(s.day===4?'Overnight snow has covered both plots.':'A new morning on the bay.');
};
$('notes').onclick=()=>modal('<div class="eyebrow">FIELD GUIDE</div><h2>Life beneath the ice</h2><p>In southeastern Hudson Bay, spring light reaches algae growing in the bottom few centimetres of sea ice. Many are diatoms. Snow changes how much light reaches them.</p><p>Try leaving one plot untouched and brushing the other. Photograph both each day to compare their blooms. You can brush once a day.</p><p>This seven-day season compresses spring. The snow and bloom indices are game values. In the bay, nutrients, salinity and melt also influence the bloom.</p><p><a href="https://www.tandfonline.com/doi/abs/10.1080/11956860.2021.1926137" target="_blank" rel="noopener">Read about the Great Whale River ecosystem ↗</a></p><p>'+ (persistent?'Your field journal saves in this browser.':'Browser storage is unavailable. Your journal lasts for this visit.')+'</p>');
render();
