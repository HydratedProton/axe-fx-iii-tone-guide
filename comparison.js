// The URL stores both display names so a shared comparison survives catalogue reordering.
function comparisonPath(b, a, other) {
  return itemPath(b, a, 'model') + '/compare/' + encodeURIComponent(other.name);
}

function modelPeers(b, a) {
  const family = m => modelFamily(b, m, modelAxis(b));
  const peers = b.models.filter(m => m !== a && (a.compareGroup
    ? m.compareGroup === a.compareGroup : family(m) === family(a)));
  const words = m => m.name.toLowerCase().split(/[\s:]+/);
  const base = words(a);
  const score = m => words(m).reduce((s, w, i) => s + (base[i] === w ? 3 : base.includes(w) ? 1 : 0), 0);
  return peers.sort((x, y) => score(y) - score(x));
}

function compareCards(b, a) {
  if (b.models.length < 2) return '';
  const peers = modelPeers(b,a);
  const label = a.compareGroup || modelFamily(b,a,modelAxis(b));
  const action = '<a class="pill" href="' + itemPath(b,a,'model') + '/compare">选择对比型号</a>';
  if (!peers.length) return '<div class="inlineactions">' + action + '</div>';
  const card = m => '<a class="compare-card" href="' + comparisonPath(b,a,m) + '"><strong>' +
    esc(m.name) + ' <span>对比 ↗</span></strong><p>' + esc(m.difference || m.tone || m.prototype) + '</p></a>';
  return '<h3>同组对照 · ' + esc(label) + '</h3><div class="compare-grid">' +
    peers.slice(0,4).map(card).join('') + '</div>' + action;
}

function comparisonGroups(b, a) {
  const groups = [];
  const preferred = modelPeers(b,a);
  if (preferred.length) groups.push({title:'推荐 · ' + (a.compareGroup || modelFamily(b,a,modelAxis(b))), items:preferred});
  for (const [title, models] of collectFamilies(b,modelAxis(b))) {
    const items = models.filter(m => m !== a);
    if (items.length && !(items.length === preferred.length && items.every(m=>preferred.includes(m)))) {
      groups.push({title,items});
    }
  }
  return groups;
}

function comparisonControls(b,m) {
  const list = new Map();
  for (const p of m.params || []) list.set(norm(p.name), {name:p.name, href:knobPath(b,m,p)});
  // Only explicitly scoped parameters can be assigned to a model in a comparison.
  for (const p of b.params) if (p.appliesTo?.includes(m.name) && !list.has(norm(p.name))) {
    list.set(norm(p.name), {name:p.name, href:itemPath(b,p,'param')});
  }
  return list;
}

function comparePanel(b, a, other) {
  const groups = comparisonGroups(b,a);
  const c = b.models.find(m=>m!==a && m.name===other) || groups[0].items[0];
  const index = groups.findIndex(g=>g.items.includes(c));
  const options = (arr, value) => arr.map(([v,text]) =>
    '<option value="' + esc(v) + '"' + (v===value?' selected':'') + '>' + esc(text) + '</option>').join('');
  const picker = '<div class="ab-pick">' + (groups.length > 1 ?
    '<label>选择分组<select id="ab-family">' + options(groups.map((g,i)=>[i,g.title+' · '+g.items.length]),index) + '</select></label>' : '') +
    '<label>与此型号对比<select id="ab-other">' +
    options(groups[index].items.map(m=>[m.name,m.name]),c.name)+'</select></label>' +
    '<a class="pill" href="'+comparisonPath(b,c,a)+'">'+glyph('swap')+'交换</a></div>';
  const duo = render => '<div class="ab-duo">' + [a,c].map((m,i)=>'<div>'+render(m,i)+'</div>').join('')+'</div>';
  const row = (name,render) => '<section class="ab-row"><h3>'+name+'</h3>'+duo(render)+'</section>';
  const names = duo((m,i)=>'<a class="ab-title" href="'+itemPath(b,m,'model')+'">'+modelThumbnail(b,m)+
    '<strong><b>'+(i?'B':'A')+'</b>'+esc(m.name)+'</strong></a>');
  const maps = [a,c].map(m=>comparisonControls(b,m));
  const chips = items => items.map(({name,href})=>'<a href="'+href+'">'+esc(name)+'</a>').join('');
  const distinct = maps.map((map,i)=>[...map].filter(([k])=>!maps[1-i].has(k)).map(([,v])=>v));
  const common = [...maps[0]].filter(([k])=>maps[1].has(k)).map(([,v])=>v);
  const actions = duo(m=>'<div class="ab-links"><a href="'+itemPath(b,m,'model')+'">型号概览</a><a href="'+
    itemPath(b,m,'model')+'/params">型号参数</a><a href="'+itemPath(b,m,'model')+'/works">作品与出处</a></div>');
  let panel = picker+names+
    row('听辨重点 · 选用建议',m=>esc(m.difference||m.tone))+
    row('原型与设计',m=>esc(m.prototype))+
    row('适用风格',m=>esc(str(m.styles)))+
    (a.condition||c.condition?row('使用条件',m=>esc(m.condition||'未另列条件')):'');
  if (b.compareHint) panel+='<aside class="comparison-note"><strong>怎样试听</strong><p>'+esc(b.compareHint)+'</p></aside>';
  if (maps.every(map=>map.size)) {
    panel+='<h3>面板与条件参数</h3><p class="sub">按已收录的控件名称比对。不同名称可能对应同一功能，未列出也不能据此判断设备缺少该功能。点名称查看作用。</p>';
    if (distinct.some(d=>d.length)) panel+=row('仅在这一侧记录的名称',(_,i)=>
      '<div class="ab-tags">'+(chips(distinct[i])||'无额外名称')+'</div>');
    if (common.length) panel+='<details class="ab-common"><summary>两侧同名的控制 · '+common.length+' 项</summary>'+
      '<p class="sub">以下链接打开 A 的说明。相同名称在两款型号上的调节响应可能不同。</p><div class="ab-tags">'+chips(common)+'</div></details>';
  } else {
    panel+='<p class="sub">部分型号没有独立面板记录，可查阅<a class="ref" href="'+path(b,'params')+'">'+esc(b.name)+' 全部参数与适用条件</a>。</p>';
  }
  return panel+actions+row('对照资料',m=>'<div class="ab-links">'+
    ref(m.source || b.sources[0]?.url,'型号资料')+
    comparisonReference(m)+'</div>')+sources(b);
}

function bindComparison(b,a) {
  const group = el('ab-family'), target = el('ab-other');
  if (group) group.onchange = () => {
    const items = comparisonGroups(b,a)[Number(group.value)].items;
    target.innerHTML = opt('', '选择型号…') + items.map(m=>opt(m.name,m.name)).join('');
    target.focus({preventScroll:true});
  };
  target.onchange = () => {
    const m = b.models.find(item=>item.name===target.value);
    if (m && m!==a) {
      const url = comparisonPath(b,a,m);
      if (location.hash===url) {detailKey='';route();} else location.hash=url;
    }
  };
}

function comparisonReference(m) {
  const url=m.compareSource;
  if(!url || url===m.source) return '';
  const title=/archive\.axefx\.fr/i.test(url) ? '历史型号档案 · Ares（社区）' :
    /\/axe-fx-2\//i.test(url) ? '历史型号依据 · Axe-Fx II 附录' :
    /\.zip$/i.test(url) ? '固件及说明（ZIP）' : '对照参考文档';
  return ref(url,title);
}

function controlLinks(b,guide,selected=null) {
  const params = guide.names.map(name=>{
    const candidates=b.params.filter(p=>p.name===name);
    return candidates.find(p=>p.group===selected?.group)||candidates[0];
  }).filter(p=>p && p!==selected);
  if(!params.length) return '';
  return '<div class="ab-tags">'+params.map(p=>'<a href="'+itemPath(b,p,'param')+'">'+esc(p.name)+'</a>').join('')+'</div>';
}
function controlNotes(b,selected=null) {
  return (b.controlGuides||[]).filter(g=>!selected||g.names.includes(selected.name)).map((guide,i)=>{
    const skip=!selected&&guide.note===b.compareHint;
    const links=controlLinks(b,guide,selected);
    if(skip&&!links) return '';
    return '<div class="control-note">'+(skip?'':'<p>'+esc(guide.note)+'</p>')+links+'</div>';
  }).join('');
}
