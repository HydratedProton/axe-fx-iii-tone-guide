// Shared navigation for the main model index and each block's model tab.
function modelAxis(block, requested) {
  return block?.id === 'amp' ? (requested === 'tone' ? 'tone' : 'brand') : 'type';
}

function modelFamily(block, model, axis) {
  if (block.id !== 'amp') return window.ATLAS_BROWSE_FAMILY(block, model);
  return axis === 'tone' ? window.ATLAS_AMP_VOICING(model) : model.group;
}

function browserPath(local, block, axis, family) {
  if (!block) return '#index/models';
  const root = local ? path(block, 'models') : '#index/models/' + encodeURIComponent(block.id);
  axis = modelAxis(block, axis);
  if (!family && axis === modelAxis(block)) return root;
  return root + '/' + axis + (family ? '/' + encodeURIComponent(family) : '');
}

function collectFamilies(block, axis) {
  const groups = new Map();
  for (const model of block.models) {
    const name = modelFamily(block, model, axis);
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(model);
  }
  return groups;
}

function browseCard(href, label, count, sample, iconHTML = '') {
  return '<a class="shelf-card" href="' + esc(href) + '">' + iconHTML +
    '<div class="shelf-copy"><span class="shelf-title">' + esc(label) +
    '</span><span class="shelf-sample">' + esc(sample) + '</span></div>' +
    '<span class="shelf-count" aria-label="' + count + ' 个型号">' + count + '</span></a>';
}

function browseCrumb(href, label) {
  return href ? '<a href="' + esc(href) + '">' + esc(label) + '</a>' : '<strong aria-current="page">' + esc(label) + '</strong>';
}

function modelDirectory(eligibleBlocks) {
  let html = '';
  const byCategory = new Map();
  for (const block of eligibleBlocks) {
    if (!block.models.length) continue;
    if (!byCategory.has(block.category)) byCategory.set(block.category, []);
    byCategory.get(block.category).push(block);
  }
  for (const [category, items] of byCategory) {
    html += '<section class="shelf-section"><h3>' + esc(categories[category]) + '</h3><div class="shelf-grid">';
    for (const block of items) {
      const largest = [...collectFamilies(block, modelAxis(block))].sort((a, b) => b[1].length - a[1].length);
      const sample = largest.length > 1 ? largest.slice(0, 3).map(([name]) => name.split(' · ')[0]).join('、')
        : block.models.slice(0, 2).map(m => m.name).join('、');
      html += browseCard(browserPath(false, block), block.name + ' · ' + block.zh, block.models.length, sample,
        '<span class="shelf-icon" style="--tint:' + tint[block.category] + '">' + icon(block) + '</span>');
    }
    html += '</div></section>';
  }
  return html;
}

function browseModels({ local = false, block, axis, family, category, query, pageSize, shown }) {
  axis = modelAxis(block, axis);
  const groups = block ? collectFamilies(block, axis) : null;
  if (!groups?.has(family)) family = '';
  const words = terms(query);
  const sectionTitle = block?.id === 'amp' ? (axis === 'tone' ? '音色取向' : '原型品牌与设计来源')
    : block?.id === 'cab' ? '扬声器配置' : '效果与模式分类';
  let head = '';
  if (block) {
    const crumbs = [];
    if (!local) crumbs.push(browseCrumb(browserPath(false), '全部模块'));
    crumbs.push(browseCrumb(family ? browserPath(local, block, axis) : null, block.name));
    if (family) crumbs.push(browseCrumb(null, family));
    head += '<nav class="shelf-crumbs" aria-label="型号索引路径">' + crumbs.join('<span aria-hidden="true">/</span>') + '</nav>';
    if (block.id === 'amp') {
      head += '<div class="shelf-switch" aria-label="Amp 分组方式">' + [['brand', '按品牌'], ['tone', '按音色取向']].map(([key, label]) =>
        '<a href="' + browserPath(local, block, key) + '"' + (axis === key ? ' aria-current="true"' : '') + '>' + label + '</a>').join('') + '</div>';
    }
  }
  if (!words.length && !block) {
    const available = blocks.filter(b => b.models.length && (!category || b.category === category));
    const total = available.reduce((n, b) => n + b.models.length, 0);
    return {html: modelDirectory(available), count: available.length + ' 个模块 · ' + total + ' 个模型与模式', more: ''};
  }
  if (!words.length && groups?.size > 1 && !family) {
    const sorted = [...groups].sort((a, b) => block.id === 'cab'
      ? a[0].localeCompare(b[0], 'en', {numeric: true})
      : b[1].length - a[1].length || a[0].localeCompare(b[0], 'zh-CN'));
    const note = block.id === 'amp' && axis === 'tone'
      ? '<p class="shelf-note">按各通道的增益、动态和音色归组；「复古」「现代」描述听感。</p>' : '';
    const driveExamples = {'过载':'T808 OD','法兹与八度法兹':'Face Fuzz','推动与前级':'Micro Boost'};
    const cards = sorted.map(([name, models]) => {
      const example = block.id === 'drive' && models.find(m => m.name === driveExamples[name]);
      const samples = example ? [example, ...models.filter(m => m !== example)] : models;
      return browseCard(browserPath(local, block, axis, name), name, models.length,
        samples.slice(0, 3).map(m => m.name).join(' · '), groupIllustration(block, samples));
    }).join('');
    return {html: head + '<section class="shelf-section"><h3>' + sectionTitle + '</h3>' + note +
      '<div class="shelf-grid">' + cards + '</div></section>', count: groups.size + ' 组 · ' + block.models.length + ' 个模型与模式', more: ''};
  }
  const hits = modelRows.filter(row => (!block || row.b === block) && (!category || row.b.category === category) &&
    (!family || modelFamily(row.b, row.item, axis) === family) && contains(row.search, words));
  return {html: head + (hits.length ? hits.slice(0, shown).map(rowHTML).join('') :
    '<p class="empty">没有匹配的型号。可以缩短关键词，或返回上一级查找。</p>'),
    count: hits.length > shown ? '显示 ' + shown + ' / ' + hits.length + ' 个型号' : hits.length + ' 个型号',
    more: moreBtn(local ? 'localmore' : 'next', hits.length - shown, pageSize, '项')};
}
