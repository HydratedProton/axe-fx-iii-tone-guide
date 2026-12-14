'use strict';
const guidePdf='https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf';
const firmware='https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip';
const categories={amp:'放大器',cab:'箱体、IR 与捕捉',drive:'驱动与失真',eq:'均衡与滤波',dyn:'动态处理',time:'延时与混响',mod:'调制与声场',pitch:'音高与合成',route:'路由、录音与工具'};
const mapping=[
['amp','Amp','AMP','amp','amp'],['cab','Cab','CAB','cab','cab'],['drive','Drive','DRV','drive','drive'],['delay','Delay','DLY','time','delay'],['reverb','Reverb','REV','time','reverb'],['pitch','Pitch','PIT','pitch','pitch'],['nam','NAM Player','NAM','cab',''],['compressor','Compressor','CMP','dyn','compressor'],
['in','Input','IN','route','in'],['out','Output','OUT','route','out'],['chorus','Chorus','CHO','mod','chorus'],['crossover','Crossover','XVR','eq','crossover'],['dnd','Dynamic Distortion','DND','drive',''],['enhancer','Enhancer','ENH','mod','enhancer'],['filter','Filter','FIL','eq','filter'],['flanger','Flanger','FLG','mod','flanger'],['formant','Formant','FRM','pitch','formant'],['gate','Gate/Expander','GTE','dyn','gate'],['geq','Graphic EQ','GEQ','eq','geq'],['ir','IR Player','IRP','cab',''],['looper','Looper','LPR','route','looper'],['megatap','Megatap Delay','MGT','time','megatap'],['mixer','Mixer','MIX','route','mixer'],['mbc','Multiband Compressor','MBC','dyn','mbc'],['mux','Multiplexer','MUX','route','mux'],['multitap','Multitap Delay','MTD','time','multitap'],['peq','Parametric EQ','PEQ','eq','peq'],['phaser','Phaser','PHA','mod','phaser'],['plex','Plex Delay','PLX','time','plex'],['rta','Realtime Analyzer','RTA','route','rta'],['resonator','Resonator','RES','pitch','resonator'],['ring','Ring Modulator','RNG','pitch','ring'],['rotary','Rotary','ROT','mod','rotary'],['midi','Scene MIDI','MIDI','route',''],['send','Send','SND','route','send'],['return','Return','RTN','route','return'],['synth','Synth','SYN','pitch','synth'],['tentap','Ten-Tap Delay','TTD','time','tentap'],['tonematch','Tone Match','TMA','cab','tonematch'],['tremolo','Tremolo/Panner','TRM','mod','tremolo'],['vocoder','Vocoder','VOC','pitch','vocoder'],['volume','Volume/Pan','VOL','route','volume'],['wah','Wahwah','WAH','eq','wah']
];
// Short captions fit the grid. The full descriptions remain in the detail sheets.
const cardDescriptions={
  "amp": "从前级到功率管，听不同的放大电路怎样响应拨弦力度。",
  "cab": "挑选箱体和话筒，移动拾音位置，最多可混合四路声音。",
  "drive": "低增益时用来推前级，接清音音箱则能听清踏板的失真。",
  "delay": "设好回声的节拍，再让每次重复逐渐变暗或左右移动。",
  "reverb": "从小房间到音乐厅，分别调整空间大小和尾音长短。",
  "pitch": "按调式为旋律配和声，也能整体变调或用踏板做滑音。",
  "nam": "载入捕获文件，重现箱头或踏板在特定旋钮设置下的响应。",
  "compressor": "缩小轻拨与重拨的音量差，放慢起压速度来保留音头。",
  "in": "把乐器或电脑回放接入网格，用噪声门压低停奏时的底噪。",
  "out": "将多行声音混合送出，还能为每个场景单独调整响度。",
  "chorus": "叠入轻微变速的短延时，听起来像几把吉他在齐奏。",
  "crossover": "把高低频分开处理，给贝斯高频加失真时可保留干净的低频。",
  "dnd": "让轻拨保留原声，重拨时只在选定的频段增加失真。",
  "enhancer": "把单声道吉他铺宽，合回单声道时再听低频有没有变薄。",
  "filter": "固定截止频率来修整音色，或让拨弦力度带动哇音扫频。",
  "flanger": "极短的延时扫出一串频谱峰谷，加大反馈能听到喷气机声。",
  "formant": "踩动表情踏板，让吉他在三个元音之间连续过渡。",
  "gate": "放在失真之后、混响之前，压低停奏时的底噪并保留混响尾音。",
  "geq": "推拉滑杆调整各频段，放在音箱前还能改变哪些频率先失真。",
  "ir": "串联或并联两路脉冲响应，为吉他加入箱体音色或房间残响。",
  "looper": "把循环录音放在音箱前，反复播放同一段干声来调音色。",
  "megatap": "沿曲线排布回声，让节奏由疏到密或由密到疏。",
  "mixer": "把几路立体声混在一起，逐路调整音量和相对延时。",
  "mbc": "只压住闷音时突出的低频，保留中高频原有的力度变化。",
  "mux": "在同一预设内切换吉他、电脑回放或不同的效果链。",
  "multitap": "为四道回声分别设置时间、音量和声像，编排左右呼应的节奏。",
  "peq": "独听一个频段找出刺耳的拨片声，再收窄带宽做小幅削减。",
  "phaser": "把相位改变后的声音混回原音，长音里能听到峰谷来回扫动。",
  "plex": "让多条延时线互相反馈，把稀疏的回声叠成绵密的残响。",
  "rta": "在效果链任意位置查看实时频谱，信号保持原样通过。",
  "resonator": "四路谐振可分别定音，让闷弦或敲击声带上清晰的音高。",
  "ring": "让振荡器与琴音相乘，开启跟踪后金属音会随旋律变化。",
  "rotary": "切换转速时，细听低音转鼓和高音号角各自的加速与减速。",
  "midi": "切换场景时自动发送 MIDI 指令，同步外部合成器或效果器。",
  "send": "把一路声音送往同编号的返回模块，同时保留原来的直通信号。",
  "return": "接回发送模块的声音，跨行延长效果链，或构成反馈回路。",
  "synth": "弹奏单音带动三个振荡器，轻微调偏音高就能听到声部漂移。",
  "tentap": "敲出一串回声的节奏，再调量化程度，保留细微的时间差。",
  "tonematch": "先让增益和动态接近参考吉他轨，再匹配两者的频谱。",
  "tremolo": "让音量按节奏起伏，或让吉他声在左右声道间来回移动。",
  "vocoder": "对着话筒说话，同时弹响和弦，让吉他跟着口型发音。",
  "volume": "让每个音自动渐入，或把模块放在失真后，踩踏板控制响度。",
  "wah": "从脚跟踩到脚尖，让共振峰从低频扫到高频。"
};
const tint={amp:'#238873',cab:'#ad753c',drive:'#bc613c',time:'#257e9c',mod:'#546eb2',pitch:'#875ca3',eq:'#518044',dyn:'#8e7824',route:'#55747c'};
const el=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const str=v=>Array.isArray(v)?v.join(' · '):String(v??'');
const norm=v=>String(v??'').normalize('NFKC').toLowerCase().replace(/[\s_\-–—·/’'®™]/g,'');
const urlOK=u=>/^https?:\/\//.test(u||'')||u==='ir-library.html'||u==='./ir-library.html';
const ref=(u,label)=>urlOK(u)?'<a class="ref" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(label||'查看出处')+'</a>':'';
const aliases={wahwah:'wah',wah:'wah',graphicequalizer:'geq',parametricequalizer:'peq',pitchshift:'pitch',multidelay:'multitap',megatap:'megatap',tremolopanner:'tremolo',tremolo:'tremolo',dynamicdist:'dnd',irplayer:'ir',namplayer:'nam'};
const blocks=window.ATLAS_PARTS.flatMap(part=>part.blocks);
for(const b of blocks){
 const descriptor=mapping.find(row=>norm(row[1])===norm(b.name))||mapping.find(row=>row[0]===b.id||row[0]===aliases[norm(b.name)]||row[0]===aliases[norm(b.id)]);
 if(descriptor){b.id=descriptor[0];b.code=descriptor[2];b.category=descriptor[3];b.icon=descriptor[4];}
 b.models??=[];b.params??=[];b.works??=[];b.sources??=[];b.code??=b.name;
}
window.attachNotes?.();
window.attachGuides?.();
const rangeSource='https://github.com/TheAndrewStaker/mcp-midi-control/blob/main/packages/fractal-midi/catalog/axe-fx-iii.json';
for(const b of blocks){
 const labels=window.ATLAS_RANGES?.[b.id];if(!labels)continue;
 const normalized=new Map(Object.entries(labels).map(([n,v])=>[norm(n),v]));
 for(const p of b.params){
  if(p.range)continue;
  const found=normalized.get(norm(p.name));
  if(found){p.range=found;p.rangeSource=rangeSource;}
 }
}
const labelSource='https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json';
for(const b of blocks){
 const surfaces=window.ATLAS_SURFACES?.[b.id];if(!surfaces)continue;
 for(const m of b.models){
  for(const [display,name,group] of surfaces[m.name]||[]){
   const base=b.params.find(p=>p.name===name&&p.group===group);if(!base||m.params?.some(p=>p.name===display))continue;
   (m.params??=[]).push({name:display,group:'Axe-Edit · 已记录的型号控件',detail:base.detail,range:base.range,rangeSource:base.rangeSource,source:labelSource});
  }
 }
 b.sources.push({title:'Big Saurus · Axe-Edit 型号界面标签（FW 32.02，CC BY 4.0）',url:labelSource});
}
const order=new Map(mapping.map((row,i)=>[row[0],i]));
blocks.sort((a,b)=>(order.get(a.id)??99)-(order.get(b.id)??99));
const byId=new Map(blocks.map(b=>[b.id,b]));
const works=[];
function addWork(b,m,w){
 if(!w?.title||!w?.url)return;
 const key=[w.title,w.url,w.detail].join('|');
 let item=works.find(r=>r.key===key);
 if(!item){item={...w,key,targets:[],kind:workKind(w)};works.push(item);}
 if(!item.targets.some(t=>t.b===b&&t.m===m))item.targets.push({b,m});
}
function workKind(w){
 const x=w.scope||'';
 if(/原厂预设|出厂预设/.test(x))return '出厂预设';
 if(!x){
  if(/^听感对照|编者选曲/.test(w.title+' '+w.detail))return '听感对照';
  if(/厂库|原厂预设|出厂预设/.test(w.title+' '+w.detail))return '出厂预设';
  if(/现场|巡演/.test(w.title+' '+w.detail))return '现场与巡演';
  if(/预设|Gift of Tone|演示|官方.*示例|原厂声响对照/.test(w.title))return '预设与演示';
  if(/听辨|技法|原型/.test(w.title+' '+w.detail))return '实机原型与技法';
 }
 if(/实机|原型|同类技法|专辑考证|经典录音|听辨/.test(x))return '实机原型与技法';
 if(/现场|巡演|演出/.test(x))return '现场与巡演';
 if(/预设|示范|演示|下载|试听/.test(x))return '预设与演示';
 return '作品与资料';
}
for(const b of blocks){for(const w of b.works)addWork(b,null,w);for(const m of b.models)for(const w of m.works||[])addWork(b,m,w);}
for(const w of window.ATLAS_MUSIC||[]){
 const b=byId.get(w.block);if(!b)continue;
 const matched=w.match?b.models.filter(m=>new RegExp(w.match,'i').test(m.name)):[];
 if(matched.length)for(const m of matched)addWork(b,m,w);else addWork(b,null,w);
}
const evidenceRank=['现场与巡演','实机原型与技法','作品与资料','预设与演示','出厂预设','听感对照'];
works.sort((a,b)=>evidenceRank.indexOf(a.kind)-evidenceRank.indexOf(b.kind));
const modelRows=blocks.flatMap(b=>b.models.map((item,i)=>({b,item,i,type:'model'})));
const paramRows=blocks.flatMap(b=>b.params.map((item,i)=>({b,item,i,type:'param'})));
const modelKnobs=modelRows.flatMap(({b,item:m})=>(m.params||[]).map((item,i)=>({b,m,item,i,type:'knob'})));
const parameterIndex=[...paramRows,...modelKnobs];
const blockRows=blocks.map(b=>({b,item:b,type:'block'}));
const terms=q=>q.trim().split(/\s+/).filter(Boolean).map(norm);
const contains=(hay,words)=>words.every(w=>hay.includes(w));
const workText=w=>norm([w.title,w.detail,w.scope,w.equipment,w.label,...w.targets.map(t=>t.b.name+' '+t.b.zh+' '+(t.m?.name||''))].join(' '));
works.forEach(w=>w.search=workText(w));
const nameText=b=>[b.name,b.zh,b.code,categories[b.category]].join(' ');
const describe=m=>[m.name,m.prototype,m.tone,m.difference,m.compareGroup,str(m.styles),m.group,m.condition].join(' ');
const paramText=p=>[p.name,p.group,p.detail,p.condition,p.range].join(' ');
modelRows.forEach(r=>{
 const families=[modelFamily(r.b,r.item,modelAxis(r.b))];
 if(r.b.id==='amp')families.push(modelFamily(r.b,r.item,'tone'));
 r.search=norm([nameText(r.b),describe(r.item),...families].join(' '));
});
parameterIndex.forEach(r=>r.search=norm(nameText(r.b)+' '+(r.m?describe(r.m):'')+' '+paramText(r.item)));
blockRows.forEach(r=>{const b=r.b;r.search=norm([nameText(b),b.intro,cardDescriptions[b.id],...b.models.map(describe),...b.params.map(paramText),...works.filter(w=>w.targets.some(t=>t.b===b)).map(w=>w.title)].join(' '));});
const indexes={blocks:{title:'模块',rows:blockRows},models:{title:'模型与模式',rows:modelRows},params:{title:'参数',rows:parameterIndex}};
const opt=(v,label)=>'<option value="'+esc(v)+'">'+esc(label)+'</option>';
const modeButtons=()=>Object.entries(indexes).map(([k,v])=>'<button data-mode="'+k+'" aria-pressed="'+(mode===k)+'">'+glyph(k)+v.title+' <small>'+v.rows.length.toLocaleString('en-US')+'</small></button>').join('');
let mode='blocks',limit=32,wlimit=24,section='catalog',returnHash='#catalog',openFrom=null,detailKey='',localLimit=25;
let indexAxis='',indexFamily='',lastModelShelf=null;
let dialogShelf={url:'',query:'',limit:25};
const path=(b,tab='overview')=>'#block/'+encodeURIComponent(b.id)+(tab==='overview'?'':'/'+tab);
const knobPath=(b,m,p)=>'#knob/'+encodeURIComponent(b.id)+'/'+encodeURIComponent(m.name)+'/'+encodeURIComponent(p.name)+'/'+encodeURIComponent(p.group||'');
const itemPath=(b,item,type)=>'#'+type+'/'+encodeURIComponent(b.id)+'/'+encodeURIComponent(item.name)+(type==='param'?'/'+encodeURIComponent(item.group||''):'');
function setupFilters(){
 el('group').innerHTML=opt('','所有分类')+Object.entries(categories).map(([k,v])=>opt(k,v)).join('');
 el('wtype').innerHTML=opt('','全部资料类型')+[...new Set(works.map(w=>w.kind))].map(s=>opt(s,s)).join('');
 blockOptions();
}
function blockOptions(){const old=el('blockfilter').value;const items=blocks.filter(b=>(mode!=='models'||b.models.length)&&(!el('group').value||el('group').value===b.category));
 el('blockfilter').innerHTML=opt('','所有模块')+items.map(b=>opt(b.id,b.name+' · '+b.zh)).join('');if(items.some(b=>b.id===old))el('blockfilter').value=old;}
function icon(b){return drawArt(illustration(b));}
function blockCard(b){
 const sample=moduleExample(b),art=sample?.art||illustration(b);
 const drawing=drawArt(art,sample?sample.model.name+' · '+art.kind+' · '+art.label:art.label);
 const counts=[b.models.length && b.models.length+' 个型号/模式', b.params.length+' 项参数'].filter(Boolean);
 return '<a class="card" href="'+path(b)+'" style="--tint:'+tint[b.category]+'">'+
   '<div class="board"><span class="code">'+esc(b.code)+'</span>'+drawing+
   (sample?'<small>例 · '+esc(sample.model.name)+'</small>':'')+'</div>'+
   '<div class="cb"><h3><span lang="en">'+esc(b.name)+'</span><small>'+esc(b.zh)+'</small></h3><p>'+esc(cardDescriptions[b.id]||b.intro)+'</p>'+
   '<div class="cardfoot">'+counts.join(' · ')+glyph('arrow')+'</div></div></a>';
}
function rowHTML(r){
 const {item,b,type,m}=r, model=type==='model';
 const url=m?knobPath(b,m,item):itemPath(b,item,type);
 return '<a class="rowitem'+(model?' illustrated-row':'')+'" href="'+url+'">'+(model?modelThumbnail(b,item):'')+
  '<div class="rowcopy"><span class="meta">'+esc(m?b.name+' · '+m.name:b.name)+' · '+esc(item.group||b.zh)+'</span><strong>'+
  esc(item.name)+'</strong><p>'+esc(model?item.prototype+' · '+(item.difference||item.tone):item.detail)+'</p></div></a>';
}
function moreBtn(id,rem,n,unit){return rem>0?'<button class="morebutton" id="'+id+'">再显示 '+Math.min(rem,n)+' '+unit+'</button>':'';}
function renderList(){
 const words=terms(el('q').value),g=el('group').value,bid=el('blockfilter').value;
 el('modes').innerHTML=modeButtons();el('clear').hidden=!(g||bid||words.length);
 el('list').className=mode==='blocks'?'cards':'';
 if(mode==='models'){
  const b=byId.get(bid), view=browseModels({block:b,axis:indexAxis,family:indexFamily,category:g,query:el('q').value,pageSize:32,shown:limit});
  el('q').placeholder=indexFamily?'在「'+indexFamily+'」内搜索型号、原型或风格':b?'搜索 '+b.name+' 的所有型号、原型或风格':'跨模块搜索型号、原型或风格';
  el('count').textContent=view.count;el('list').innerHTML=view.html;el('more').innerHTML=view.more;
  if(b)lastModelShelf={b,url:browserPath(false,b,indexAxis,indexFamily),label:indexFamily||b.name};
  return;
 }
 el('q').placeholder='搜索模块、原型、风格或参数';
 const results=indexes[mode].rows.filter(r=>(!bid||r.b.id===bid)&&(!g||r.b.category===g)&&contains(r.search,words));
 el('count').textContent='已显示 '+Math.min(limit,results.length)+' / '+results.length+' '+(mode==='blocks'?'个模块':'项参数');
 el('list').innerHTML=results.length?results.slice(0,limit).map(r=>mode==='blocks'?blockCard(r.b):rowHTML(r)).join(''):'<p class="empty">没有匹配条目。可以缩短关键词，或清除分类筛选。</p>';
 el('more').innerHTML=moreBtn('next',results.length-limit,32,'项');
}
function workBox(w,related=true){
 const tag=w.scope||w.kind, refs=[ref(w.url,w.label||'查看出处'),...(w.extra||[]).map(s=>ref(s.url,s.title))];
 const targets=related?w.targets.slice(0,5).map(({b,m})=>'<a class="modeljump" href="'+(m?itemPath(b,m,'model'):path(b,'works'))+'">'+esc(m?.name||b.name)+'</a>').join(' '):'';
 return '<article class="work"><span class="wscope">'+esc(tag)+'</span><h3>'+esc(w.title)+'</h3>'+ (w.equipment?'<div class="condition">参考设备 · '+esc(w.equipment)+'</div>':'')+'<p>'+esc(w.detail)+'</p><div class="links">'+refs.join('')+'</div>'+(targets?'<div class="inlineactions">'+targets+'</div>':'')+'</article>';
}
function renderWorks(){
 const words=terms(el('wq').value),kind=el('wtype').value;
 const hits=works.filter(w=>(!kind||kind===w.kind)&&contains(w.search,words));
 el('wcount').textContent=hits.length+' 条作品、演出与预设记录';el('wlist').innerHTML=hits.length?hits.slice(0,wlimit).map(w=>workBox(w)).join(''):'<p class="empty">没有匹配的作品资料。</p>';el('wmore').innerHTML=moreBtn('nextwork',hits.length-wlimit,24,'条');
}
function setSection(s){section=s;for(const k of ['catalog','works','guide'])el(k).hidden=s!==k;
 el('home').hidden=s!=='catalog';document.querySelectorAll('[data-nav]').forEach(a=>{a.classList.toggle('active',a.dataset.nav===s);if(a.dataset.nav===s)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
const tabs={overview:'概览',models:'模型与模式',params:'可调参数',works:'作品与出处'};
function sources(b){return '<div class="links">'+b.sources.map(s=>ref(s.url,s.title||s.label)).join('')+'</div>';}
function renderDetailHead(b,title,sub,active,model){
 const art=detailArt(b,model);
 el('detail').style.setProperty('--tint',tint[b.category]);
 el('toolbar').innerHTML='<span>'+esc(b.code)+' / '+esc(categories[b.category])+'</span><div class="dactions"><button id="copy" type="button">'+glyph('link')+'复制链接</button><button id="close" type="button" aria-label="关闭详情" title="关闭详情">'+glyph('close')+'</button></div>';
 el('dhead').innerHTML='<div class="dhero"><div class="illustrated-heading">'+art.image+'<div><h2 id="dtitle">'+esc(title)+'</h2><p>'+esc(sub)+'</p></div></div>'+art.caption+'</div>';
 el('dtabs').innerHTML='<div class="tabs" aria-label="模块内导航">'+Object.entries(tabs).map(([k,label])=>'<a class="'+(active===k?'active':'')+'" href="'+path(b,k)+'">'+label+(['models','params'].includes(k)?' <small>'+b[k].length+'</small>':'')+'</a>').join('')+'</div>';
}
function paramBox(b,p,extra=false,m=null){return '<article class="paramrow"><a href="'+(m?knobPath(b,m,p):itemPath(b,p,'param'))+'"><strong>'+esc(p.name)+'</strong></a><p>'+esc(p.detail)+'</p>'+(p.condition?'<div class="condition">适用条件　'+esc(p.condition)+'</div>':'')+(p.range?'<div class="range">范围／选项　'+esc(str(p.range))+(p.rangeSource?' · '+ref(p.rangeSource,'2026.07 编辑器范围记录'):'')+'</div>':'')+(p.source||extra?'<div class="links">'+ref(p.source||b.sources[0]?.url,'参数出处')+'</div>':'')+'</article>';}
function localSearch(label,options){return '<div class="filterline dsearch"><label class="search">'+glyph('search')+'<input type="search" id="dq" aria-label="'+label+'" placeholder="'+label+'"></label>'+(options?.length?'<select id="dgroup" aria-label="详情分组">'+opt('','全部分组')+options.map(g=>opt(g,g)).join('')+'</select>':'')+'</div><div id="dresults" class="results" role="status"></div><div id="ditems"></div><div id="dmore"></div>';}
function localParameters(b,query='',group=''){
 const words=terms(query);
 const hits=b.params.filter(i=>(!group||i.group===group)&&contains(norm(paramText(i)),words));
 let last=null;el('dresults').textContent=hits.length+' 项匹配';
 el('ditems').innerHTML=hits.slice(0,localLimit).map(item=>{const g=item.group||'';
 const heading=g&&g!==last?'<h3>'+esc(g)+'</h3>':'';last=g;return heading+paramBox(b,item);}).join('')||'<p class="empty">没有匹配条目。</p>';el('dmore').innerHTML=moreBtn('localmore',hits.length-localLimit,25,'项');
}
function showDialog(b,tab='overview',selected=null,type='',owner=null,modelTab='overview',axis='',family='',other=''){
 const dlg=el('detail');const changing=!dlg.open;
 if(changing){openFrom=document.activeElement;dlg.showModal();document.body.style.overflow='hidden';}
 const key=JSON.stringify([type,other])+'/'+axis+'/'+family+'/'+b.id+'/'+tab+'/'+modelTab+'/'+(owner?.name||'')+'/'+(selected?.name||'')+'/'+(selected?.group||'');
 if(key===detailKey&&!changing)return;detailKey=key;localLimit=25;
 dlg.classList.toggle('ab-mode',modelTab==='compare');
 const caption=selected?b.name+' · '+(owner?.name||b.zh)+(selected.group?' / '+selected.group:''):b.zh;
 renderDetailHead(b,selected?.name||b.name,caption,tab,type==='model'?selected:owner);
 const allWorks=works.filter(w=>w.targets.some(t=>t.b===b));
 const matched=selected&&type==='model'?allWorks.filter(w=>w.targets.some(t=>t.b===b&&t.m===selected)):[];
 const links=sources(b);let html='';
 if(type==='model'&&selected){
  const m=selected, modelURL=itemPath(b,m,'model'), simple=norm(m.name);
  const surface=m.params||[];
  const fit=b.params.filter(p=>p.appliesTo?p.appliesTo.includes(m.name):p.condition&&simple.length>=4&&norm(p.condition).includes(simple));
  const scoped=new Set(surface.map(p=>norm(p.name)));
  const related=fit.filter(p=>!scoped.has(norm(p.name)));
  const panel=surf=>surf.map(p=>paramBox(b,p,false,m)).join('');
  const modelSources='<h3>资料来源</h3><div class="links">'+ref(m.source,'模型出处')+comparisonReference(m)+'</div>'+links;
  const nav=(key,label)=>'<a class="'+(modelTab===key?'active':'')+'" href="'+modelURL+(key==='overview'?'':'/'+key)+'">'+label+'</a>';
  const shelf=lastModelShelf?.b===b?lastModelShelf:{url:browserPath(true,b,modelAxis(b),modelFamily(b,m,modelAxis(b))),label:modelFamily(b,m,modelAxis(b))};
  el('toolbar').firstElementChild.innerHTML='<a class="back-shelf" href="'+esc(shelf.url)+'">'+glyph('back')+'<span>返回<span class="destination"> '+esc(shelf.label===b.name?'型号列表':shelf.label)+'</span></span></a><a class="parent-block" href="'+path(b)+'"><span class="block-name">'+esc(b.name)+'</span>模块概览</a>';
  el('dtabs').innerHTML='<div class="tabs" aria-label="型号内导航">'+nav('overview','型号概览')+(b.models.length>1?nav('compare','型号对比'):'')+nav('params','型号参数')+nav('works','作品与出处')+'</div>';
  if(modelTab==='compare'){
   html=comparePanel(b,m,other);
  }else if(modelTab==='works'){
   html=(matched.length?matched.map(w=>workBox(w,false)).join(''):'<p class="sub">尚未找到足以关联此型号的作品资料。</p>')+'<div class="inlineactions"><a class="pill" href="'+path(b,'works')+'">查阅整个 '+esc(b.name)+' 模块的作品</a></div>'+modelSources;
  }else if(modelTab==='params'){
   html=(surface.length?'<h3>此型号已记录的面板控制</h3>'+panel(surface):'')+(related.length?'<h3>具有明确适用条件的参数</h3>'+related.map(p=>paramBox(b,p)).join(''):'');
   if(!surface.length&&!related.length)html='<p class="sub">此型号沿用 '+esc(b.name)+' 的控制架构。下方可直接进入完整清单，逐项查看调节作用及适用条件。</p>';
   html+='<div class="inlineactions"><a class="pill" href="'+path(b,'params')+'">查看 '+esc(b.name)+' 的全部 '+b.params.length+' 项模块参数</a></div>'+modelSources;
  }else{
   html='<h3>设备原型与设计</h3><p>'+esc(m.prototype)+'</p><h3>音色与演奏反应</h3><p>'+esc(m.tone)+'</p>'+(m.difference?'<h3>听辨重点 · 选用建议</h3><p class="difference">'+esc(m.difference)+'</p>':'')+'<h3>适用风格</h3><p>'+esc(str(m.styles))+'</p>'+(m.condition?'<p class="condition">'+esc(m.condition)+'</p>':'')+compareCards(b,m);
   html+='<div class="inlineactions"><a class="pill" href="'+modelURL+'/params">查阅型号参数</a><a class="pill" href="'+modelURL+'/works">查阅作品与出处</a></div>';
   if(surface.length||related.length)html+='<h3>面板控制选读</h3>'+panel(surface.slice(0,2))+(surface.length<2?related.slice(0,2-surface.length).map(p=>paramBox(b,p)).join(''):'');
   if(matched.length)html+='<h3>作品与设备记录</h3>'+workBox(matched[0],false);
   html+=modelSources;
  }
 }else if((type==='param'||type==='knob')&&selected){const cue=controlNotes(b,selected);html=paramBox(b,selected,true,owner)+(cue?'<h3>关联控制与听辨方法</h3>'+cue:'')+(owner?'<div class="inlineactions"><a class="pill" href="'+itemPath(b,owner,'model')+'">查看 '+esc(owner.name)+' 的面板</a></div>':'')+'<div class="inlineactions"><a class="pill" href="'+path(b,'params')+'">查看同模块其他参数</a></div>'+links;
 }else if(tab==='models'||tab==='params'){
  const params=tab==='params',arr=params?b.params:b.models;
  html=arr.length?localSearch(params?'搜索参数名、听感或适用条件':'搜索本模块的模型、原型或风格',params?[...new Set(arr.map(x=>x.group).filter(Boolean))]:[]):'<p class="empty">'+(params?'这个模块没有独立的可调参数。':'这个模块使用固定处理架构，具体设置见「可调参数」。')+'</p>';
  if(b.id==='cab'&&b.sources.some(x=>/ir-library/.test(x.url)))html='<div class="inlineactions">'+ref('ir-library.html','打开箱体 IR 编号索引')+'</div>'+html;
 }else if(tab==='works'){
  html=allWorks.map(w=>workBox(w,false)).join('')||'<p class="sub">现有资料未能把这个模块对应到具体作品。</p>';html+='<h3>模块资料来源</h3>'+links;
 }else{
  html='<h3>信号与听感</h3><p class="summary">'+esc(cardDescriptions[b.id]||b.intro)+'</p>'+(b.compareHint?'<aside class="comparison-note"><strong>比较重点</strong><p>'+esc(b.compareHint)+'</p></aside>':'')+'<div class="inlineactions">'+(b.models.length?'<a class="pill" href="'+path(b,'models')+'">浏览 '+b.models.length+' 个模型与模式</a>':'')+(b.params.length?'<a class="pill" href="'+path(b,'params')+'">查阅 '+b.params.length+' 项参数</a>':'')+'</div>';
  if(b.models.length>1){
   const demo=({amp:'Brit 800 2203 High',drive:'T808 OD',cab:'4x12 Friedman GB',delay:'Mono Tape',reverb:'Plate: Large Plate',pitch:'Dual Detune',chorus:'Japan CE-1 Chorus',phaser:'Script 90'})[b.id];
   const a=b.models.find(m=>m.name===demo)||b.models[0];
   const c=modelPeers(b,a)[0]||b.models.find(m=>m!==a);
   html+='<a class="ab-example" href="'+comparisonPath(b,a,c)+'"><span>试试型号对比</span><strong>'+esc(a.name)+' <em>与</em> '+esc(c.name)+'</strong><span aria-hidden="true">↗</span></a>';
  }
  if(b.models.length){
   const groups=collectFamilies(b,modelAxis(b));
   if(groups.size>1){
    const popular=[...groups].sort((a,c)=>c[1].length-a[1].length).slice(0,5);
    html+='<h3>'+(b.id==='amp'?'按品牌浏览':'按类别浏览')+'</h3><div class="chips">'+popular.map(([name,items])=>'<a class="modeljump" href="'+browserPath(true,b,modelAxis(b),name)+'">'+esc(name)+' · '+items.length+'</a>').join('')+'<a class="modeljump" href="'+path(b,'models')+'">查看全部 '+groups.size+' 组</a></div>';
   }else html+='<h3>模型索引</h3><div class="chips">'+b.models.slice(0,8).map(m=>'<a class="modeljump" href="'+itemPath(b,m,'model')+'">'+esc(m.name)+'</a>').join('')+'</div>';
  }
  const controls=controlNotes(b);if(controls)html+='<h3>关联控制与听辨方法</h3>'+controls;
  if(allWorks.length)html+='<h3>作品与演出</h3>'+workBox(allWorks[0],false);
  html+='<h3>资料来源</h3>'+links;
 }
 el('dtabs').querySelector('.active')?.setAttribute('aria-current','page');
 el('dbody').className='detailbody';el('dbody').innerHTML=html;
 if(modelTab==='compare')bindComparison(b,selected);
 if(el('dq')){
  const q=el('dq'), browsing=tab==='models'&&!selected;
  if(browsing){
   axis=modelAxis(b,axis);
   const url=browserPath(true,b,axis,family);
   if(dialogShelf.url!==url)dialogShelf={url,query:'',limit:25};
   q.value=dialogShelf.query;localLimit=dialogShelf.limit;
   if(family)q.placeholder='在「'+family+'」内搜索型号、原型或风格';
   lastModelShelf={b,url,label:family||b.name};
  }
  const update=()=>{
   if(!browsing){localParameters(b,q.value,el('dgroup')?.value);return;}
   const view=browseModels({local:true,block:b,axis,family,query:q.value,pageSize:25,shown:localLimit});
   dialogShelf.query=q.value;dialogShelf.limit=localLimit;
   el('dresults').textContent=view.count;el('ditems').innerHTML=view.html;el('dmore').innerHTML=view.more;
  };
  q.oninput=()=>{localLimit=25;update();};
  if(el('dgroup'))el('dgroup').onchange=()=>{localLimit=25;update();};
  el('dmore').onclick=e=>{if(e.target.id==='localmore'){localLimit+=25;update();}};update();
 }
 el('dscroll').scrollTop=0;if(changing)dlg.focus({preventScroll:true});
}
function leaveDialog(){const dlg=el('detail');if(dlg.open){dlg.close();document.body.style.overflow='';detailKey='';if(openFrom?.isConnected)openFrom.focus({preventScroll:true});}}
function route(initial=false){
 let bits;try{bits=location.hash.slice(1).split('/').map(decodeURIComponent);}catch{bits=['catalog'];}
 const [area,id,detail,g]=bits, b=byId.get(id);
 if(['block','model','param','knob'].includes(area)&&b){
  if(area==='knob'){const m=b.models.find(i=>i.name===detail),p=m?.params?.find(i=>i.name===g&&(!bits[4]||i.group===bits[4]));if(p)showDialog(b,'params',p,'knob',m);else showDialog(b,'params');}
  else if(area==='block'){showDialog(b,Object.hasOwn(tabs,detail)?detail:'overview',null,'',null,'overview',g,bits[4]);}
  else if(area==='model'&&g==='compare'&&b.models.length>1){
   const a=b.models.find(m=>m.name===detail);
   if(!a){showDialog(b,'models');return;}
   const other=b.models.find(m=>m!==a&&m.name===bits[4])||comparisonGroups(b,a)[0].items[0];
   if(other.name!==bits[4])history.replaceState(null,'',comparisonPath(b,a,other));
   showDialog(b,'models',a,'model',null,'compare','','',other.name);
  }
  else{const it=(area==='model'?b.models:b.params).find(i=>i.name===detail&&(area!=='param'||g===undefined||(i.group||'')===g));showDialog(b,area==='model'?'models':'params',it,it?area:'',null,area==='model'&&it&&['params','works'].includes(g)?g:'overview');}
 }else{
  const wasOpen=el('detail').open;leaveDialog();const next=area==='guide'?'guide':area==='works'?'works':'catalog';setSection(next);returnHash=location.hash||'#catalog';
  if(area==='index'&&indexes[id]){
   const modeChanged=mode!==id;mode=id;if(!wasOpen)limit=32;
   if(modeChanged)blockOptions();
   if(mode==='models'){
    const nextBlock=byId.get(detail),axis=modelAxis(nextBlock,g),family=bits[4]||'';
    const nextFamily=family&&nextBlock&&collectFamilies(nextBlock,axis).has(family)?family:'';
    if(el('blockfilter').value!==(nextBlock?.id||'')||indexAxis!==axis||indexFamily!==nextFamily){el('q').value='';limit=32;}
    if(el('group').value&&((nextBlock&&el('group').value!==nextBlock.category)||(!nextBlock&&el('blockfilter').value))){
     el('group').value='';blockOptions();
    }
    el('blockfilter').value=nextBlock?.id||'';indexAxis=axis;indexFamily=nextFamily;
   }
  }
  if((area==='home'||area==='catalog')&&mode!=='blocks'){
   mode='blocks';indexAxis='';indexFamily='';el('q').value='';el('group').value='';blockOptions();el('blockfilter').value='';limit=32;
  }
  if(next==='catalog')renderList();else if(next==='works')renderWorks();
  if(!wasOpen&&!initial){if(area==='home')window.scrollTo(0,0);else el(next).scrollIntoView({block:'start'});}
 }
}
function closeDetail(){history.replaceState(null,'',returnHash||'#catalog');route();}
el('detail').addEventListener('cancel',e=>{e.preventDefault();closeDetail();});
el('detail').addEventListener('click',async e=>{
 const zoom=e.target.closest('[data-zoom-art]');
 if(zoom){
  const expanded=zoom.getAttribute('aria-expanded')!=='true', action=expanded?'缩小图示':'放大图示';
  zoom.setAttribute('aria-expanded',String(expanded));zoom.title=action;zoom.setAttribute('aria-label',action+' · '+zoom.dataset.artName);return;
 }
 if(e.target.id==='close'||e.target===el('detail'))closeDetail();
 if(e.target.id==='copy'){const copyBtn=e.target;try{await navigator.clipboard.writeText(location.href);copyBtn.innerHTML=glyph('check')+'已复制';}catch{const input=document.createElement('input');input.value=location.href;input.setAttribute('aria-label','复制当前网址');copyBtn.replaceWith(input);input.select();}}
});
function syncIndex(){
 const b=byId.get(el('blockfilter').value);
 if(mode==='models')indexAxis=modelAxis(b,indexAxis);
 const hash=mode==='models'?browserPath(false,b,indexAxis,indexFamily):'#index/'+mode;
 history.replaceState(null,'',hash);returnHash=hash;limit=32;renderList();
}
el('modes').onclick=e=>{const btn=e.target.closest('[data-mode]');if(btn){mode=btn.dataset.mode;blockOptions();syncIndex();}};
el('q').oninput=()=>{limit=32;renderList();};
el('group').onchange=()=>{blockOptions();indexAxis='';indexFamily='';syncIndex();};
el('blockfilter').onchange=()=>{indexAxis='';indexFamily='';syncIndex();};
el('clear').onclick=()=>{el('q').value='';el('group').value='';blockOptions();el('blockfilter').value='';indexAxis='';indexFamily='';syncIndex();};
el('more').onclick=e=>{if(e.target.id==='next'){limit+=32;renderList();}};
el('wq').oninput=el('wtype').onchange=()=>{wlimit=24;renderWorks();};el('wmore').onclick=e=>{if(e.target.id==='nextwork'){wlimit+=24;renderWorks();}};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){
 const q=el('detail').open?el('dq'):section==='catalog'?el('q'):section==='works'?el('wq'):null;if(q){e.preventDefault();q.focus();}}
});
const box=(head,body)=>'<article class="guidebox"><h3>'+head+'</h3>'+body+'</article>';
el('guidebody').innerHTML=box('版本与机型','<p>本版按 2026 年 11 月版 Blocks Guide 的 Axe-Fx III 栏编目，以固件 33.02 累积发行说明为资料基准。每个模块保留英文控制名称；听感和风格是中文试听建议。不同代际的硬件容量、Turbo 处理资源与部分控制的显示条件见各条目。</p><div class="links">'+ref(guidePdf,'Fractal 官方模块指南 · 114 页')+ref(firmware,'33.02 固件包 · 内含 Release Notes.pdf')+ref('https://www.fractalaudio.com/axe-fx-iii-downloads/','Fractal 官方下载中心')+'</div>')+
box('对比两个型号','<p>打开型号页，选「型号对比」。先看同系列，再按品牌或类别选择另一个型号。点「复制链接」可以把这组对照发给朋友。听辨建议供你在设备上试弹，面板标签按已收录的资料比较。历史机型附录仅用于追溯原型和开关名称，当前功能以 Axe-Fx III 指南与固件说明为准。</p>')+
box('怎样读图标','<p>「原型外观」依据具体设备的实物资料绘制。「系列外观」采用同系列的代表机型，型号详情会列出参考对象。「同类器材示例」用实物解释同类设计。同一台设备的多个通道可以共用外观图。「配置示意」展示扬声器或信号链配置，「功能示意」展示滤波曲线、响应或处理方式。模块目录里的「例」标出图中所用的型号。</p>')+
box('怎样从旋钮找到模型','<p>「模块」展示信号处理大类，「模型与模式」可按具体音箱、单块或算法查找，「参数」直接检索英文旋钮与中文听感。模型页可进入所属模块的参数清单；先选编辑页分组，再对照适用条件。参数行保留声部、频带、抽头或通道编号。站内数字按收录条目计数。</p>')+
box('型号面板与实测标签','<p>音箱、效果器的型号页将有证据对应到该型号的控件单列。模型之间会共用部分旋钮，同一项设置在部分单块上也有独特的丝印名。站内目前有 '+paramRows.length+' 条模块参数说明和 '+modelKnobs.length+' 条按型号关联的面板控件记录；后者包含同一控制在多款模型上的重复出现。Axe-Edit 标签参考 Big Saurus 的固件 32.02 实机映射。较新的控制按 Fractal 33.02 说明补充。</p><div class="links">'+ref(labelSource,'Big Saurus · 面板名称的实机映射')+ref('https://creativecommons.org/licenses/by/4.0/','映射许可 · CC BY 4.0')+'</div>')+
box('用踏板、LFO 和场景控制参数','<p>支持 Modifier 的旋钮可以接受一至两个控制源。用 Channel 决定分配作用于 A–D 哪些通道，Min 和 Max 定义实际的旋钮行程，互换两端可反向控制。</p><p>Start、Mid、End 决定输入在起点、中点和终点时的输出。Slope 改变曲线弯曲程度，Scale 缩放整条曲线，Offset 整体平移。双源时分别用 Source 1 Scale、Source 2 Scale 调整权重，再用 Operation 选择相加、相减或相乘，结果限定在 0–100%。</p><p>Attack 和 Release 分别让向上和向下的变化变慢，Damping 选择线性或指数平滑。Update Rate 决定控制值更新的频率；快 LFO 出现台阶声时可提高。用 Auto-Engage 与 Off Value 让 Wah 随踏板动作接通，PC Reset 可让外部踏板在刚载入预设时先使用已保存的起始值。</p><div class="links">'+ref('https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Owners-Manual.pdf#page=64','官方机主手册 · Modifier 参数与控制曲线')+'</div>')+
box('并联效果与旁通','<p>串联延时要让旧回声自然结束，可试 Mute FX In。并联湿声支路可用 Kill Dry 或合适的全湿设置，再用 Mute In 让尾音衰减。Thru 会让输入直接穿过；Mute Out 会切断输出。各块提供的旁通选项有差异。</p><div class="links">'+ref(guidePdf+'#page=5','公共混合、旁通及输入控制 · 印刷页 4–5')+'</div>')+
box('怎样判断作品证据','<p>优先列艺人演示、巡演预设、制作人访谈与原型厂商记录。记录注明了曲名、版本和能确认的设备。历史录音可用于听辨原型，但使用 Axe-Fx III 的依据以明确写出本机的演出或预设为准。</p><div class="links">'+ref('https://www.fractalaudio.com/gift-of-tone/','Fractal 艺人原始预设')+ref('https://www.g66.eu/en/artists/artist-tone-tours','G66 · 艺人现场音色拆解')+'</div>')+
box('参数显示与覆盖范围','<p>当前资料以官方公开的模块、型号和可编辑控制为依据，另结合 Axe-Edit 枚举、历史固件说明及逐模块来源。某些选项只在特定 Type、通道或 Expert 页面出现。各设备固件、外部载入的 NAM 捕捉、第三方和用户 IR 会改变可用内容。没有可靠记录的范围、默认值和作品归属均留空。</p><div class="links">'+ref('https://www.fractalaudio.com/axe-edit-iii/','Axe-Edit III')+ref('https://www.fractalaudio.com/iii/','Axe-Fx III 产品照片 · Fractal')+'</div>');
drawInterface();
el('totals').innerHTML=[[blocks.length,'类模块'],[modelRows.length,'个模型与模式'],[paramRows.length,'项模块参数']]
 .map(([n,label])=>'<span><b>'+n.toLocaleString('en-US')+'</b> '+label+'</span>').join('');
setupFilters();renderList();setSection('catalog');route(true);window.addEventListener('hashchange',()=>route());if(location.hash==='#catalog'||location.hash.startsWith('#index/'))requestAnimationFrame(()=>el('catalog').scrollIntoView());
