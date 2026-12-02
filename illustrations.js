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
  return '<svg class="ink-art" viewBox="0 0 120 78" fill="none" focusable="false" ' + description +
    '><use href="art/' + esc(art.file) + '.svg#' + esc(art.symbol) + '"></use></svg>';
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
    esc(art.label) + '" data-art-name="' + esc(art.label) + '">' + drawArt(art) + '<span aria-hidden="true" class="art-zoom-sign"></span></button>';
  return {image, caption};
}
