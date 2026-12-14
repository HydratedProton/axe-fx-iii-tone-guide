// One 24-unit grid for small actions. Diagrams use a separate, larger canvas below.
const glyphPaths = {
  blocks: 'M4 3h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM15 3h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1V4q0-1 1-1ZM4 14h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1v-5q0-1 1-1ZM15 14h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1v-5q0-1 1-1Z',
  record: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM14.7 12a2.7 2.7 0 1 1-5.4 0 2.7 2.7 0 0 1 5.4 0ZM6 11q.8-4 5-5m7 7q-.8 4-5 5',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  models: 'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  params: 'M5 3v18M12 3v18M19 3v18M2.5 7h5v5h-5ZM9.5 13h5v5h-5ZM16.5 5h5v5h-5Z',
  compare: 'M9 4H4q-1 0-1 1v14q0 1 1 1h5M15 4h5q1 0 1 1v14q0 1-1 1h-5M12 2v20',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5.5 5 5',
  down: 'M12 3v17m-7-7 7 7 7-7',
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  back: 'M20 12H4m7-7-7 7 7 7',
  link: 'M9 15l6-6m-7 2-3 3a4.3 4.3 0 0 0 6 6l3-3m-4-10 3-3a4.3 4.3 0 0 1 6 6l-3 3',
  close: 'M5 5l14 14M5 19 19 5',
  swap: 'M3 8h17l-5-5m6 13H4l5 5',
  check: 'M4 12l5 5L20 6',
  plus: 'M5 12h14M12 5v14',
  minus: 'M5 12h14'
};
function glyph(name) {
  // Independent panel parts keep the slider tracks still.
  const paths = ['blocks','models','params'].includes(name) ? glyphPaths[name].split(/(?=M)/) : [glyphPaths[name]];
  return '<svg aria-hidden="true" class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths.map(d=>'<path d="'+d+'"/>').join('')+'</svg>';
}
function drawInterface() {
  for(const node of document.querySelectorAll('[data-glyph]')) node.outerHTML=glyph(node.dataset.glyph);
  // Draw the static traces here so they remain visible with motion disabled.
  const tracks = [];
  for(let i=0;i<7;i++) {
    const d = 'M0 150 C85 150 110 '+(88+i*11)+' 171 '+(88+i*11)+
      ' S247 '+(248-i*14)+' 289 '+(248-i*14)+' S437 '+(13+i*16)+' 520 '+(13+i*16)+
      ' S626 '+(248-i*13)+' 682 '+(248-i*13)+' S753 150 800 150';
    tracks.push('<path d="'+d+'" opacity="'+(.65-i*.08)+'"/>');
  }
  el('waves').innerHTML=tracks.join('');
}

// Follow the script version so that cached diagrams cannot outlive the rest of the UI.
const spriteQuery = typeof document !== 'undefined' && document.currentScript?.src
  ? new URL(document.currentScript.src).search : '';
function artReference(art) {
  return 'art/' + esc(art.file) + '.svg' + spriteQuery + '#' + esc(art.symbol);
}

// Model drawings and signal diagrams use the same view box on cards and in the detail panel.
function illustration(block, model) {
  if (model) {
    const referenced = block.id === 'amp' ? window.ATLAS_AMP_ART?.(model) :
      window.ATLAS_SPECIAL_ART?.(block, model) || window.ATLAS_EFFECT_ART?.(block, model) || window.ATLAS_VINTAGE_ART?.(block, model);
    const art = referenced || signalIllustration(block, model);
    if (art) return art;
  }
  return {file: 'blocks', symbol: block.id, kind: model ? '模块示意' : '模块图标', label: block.name + ' · ' + block.zh};
}

function drawArt(art, accessibleName = '') {
  const description = accessibleName
    ? 'role="img" aria-label="' + esc(accessibleName) + '"'
    : 'aria-hidden="true"';
  return '<svg class="ink-art" data-part="'+esc(art.symbol)+'" viewBox="0 0 120 78" fill="none" focusable="false" ' + description +
    '><use href="' + artReference(art) + '"></use></svg>';
}

function groupIllustration(block, models) {
  const model = models[0];
  const art = illustration(block, model);
  const title = '组内示例 · ' + model.name + ' · ' + art.kind + ' · ' + art.label;
  return '<span class="shelf-icon art-swatch" style="--tint:' + tint[block.category] + '" title="' +
    esc(title) + '">' + drawArt(art, title) + '</span>';
}

function modelThumbnail(block, model) {
  const art = illustration(block, model);
  return '<span class="model-art art-swatch" style="--tint:' + tint[block.category] + '" title="' +
    esc(art.label) + '">' + drawArt(art, art.label) + '<small>' + esc(art.kind) + '</small></span>';
}

// Fixed example names make the main module cards familiar across visits. An example is labelled on the card.
const exampleNames = {
  amp: '1959SLP Jumped', drive: 'T808 OD', cab: '4x12 1960TV',
  chorus: 'Japan CE-2', flanger: 'MXF-117', phaser: 'Script 90', delay: 'Graphite Copy Delay',
  compressor: 'Dynami-Comp Classic', wah: 'Cry Babe', geq: '7 Band Pedal', pitch: 'Classic Whammy'
};
const moduleExamples = new Map();
function moduleExample(block) {
  if (!moduleExamples.has(block.id)) {
    const preferred = block.models.find(model => model.name === exampleNames[block.id]);
    const models = preferred ? [preferred, ...block.models.filter(model => model !== preferred)] : block.models;
    const model = models.find(item => {
      const kind = illustration(block, item).kind;
      return kind === '原型外观' || kind === '系列外观' || kind === '接口示意' || (block.id === 'cab' && kind === '配置示意');
    });
    moduleExamples.set(block.id, model ? {model, art: illustration(block, model)} : null);
  }
  return moduleExamples.get(block.id);
}
function detailArt(block, model) {
  const sample = model ? null : moduleExample(block);
  const art = sample?.art || illustration(block, model);
  const linkLabel = /原型外观|系列外观|同类器材示例/.test(art.kind) ? '查看实物参考' : '查看示意依据';
  const exampleTitle = sample ? '型号示例 '+sample.model.name+' · ' : '';
  const caption = model || sample ? '<div class="art-caption"><span>' + esc(exampleTitle + art.kind) + ' · ' + esc(art.label) +
    '</span>' + (art.source && urlOK(art.source) ? ref(art.source, linkLabel) : '') + '</div>' : '';
  const image='<button type="button" class="detail-art" data-zoom-art aria-expanded="false" title="放大图示" aria-label="放大图示 · ' +
    esc(art.label) + '" data-art-name="' + esc(art.label) + '">' + drawArt(art) + '<span aria-hidden="true" class="art-zoom-sign">' + glyph('plus') + glyph('minus') + '</span></button>';
  return {image, caption};
}
