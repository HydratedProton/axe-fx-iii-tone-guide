// Each record identifies the photographed hardware and the scope of its relationship to the model.
(() => {
  const x100 = 'https://www.guitar-auctions.co.uk/sale/142/845/Tom-Scholz-Rockman-X100-guitar-headphone-amplifier';
  const devices = {
    flanger: {
      'D/AD 185': ['ada-flanger', 'A/DA Flanger 宽机壳、五个旋钮与下层脚踏开关', 'https://files.plugin-alliance.com/products/ada_flanger/ada_flanger_manual.pdf#page=3', '原型外观'],
    },
    phaser: {
      'Classic Vibe': ['deja-vibe', 'Fulltone Deja Vibe 系列，图示早期金色宽壳版本', 'https://diabloguitars.com/products/fulltone-vintage-deja-vibe-gold-vibrato-chorus-pedal', '系列外观'],
      'Treadle Phaser': ['morley-pfa', 'Morley Pro Phaser PFA 镀铬底座、长踏板与两侧脚踏开关', 'https://www.creamcitymusic.com/vintage-morley-model-pfa-pro-phaser-pedal/', '原型外观'],
      'Virtuoso Phaser': ['maestro-mp1', 'Maestro MP-1 的侧置大滚轮与横纹踏板', 'https://www.centaurguitar.com/shop/Effects/p/Vintage-Maestro-Phaser-MP-1.htm', '原型外观'],
      'Borg Phaser': ['korg-phs1', 'Korg PHS-1 的双旋钮与矩形金属踏片', 'https://stangguitars.com/products/vintage-korg-phs-1-phaser', '原型外观'],
    },
    chorus: {
      'Rockguy': ['rockman-x100', 'Rockman X-100 随身耳机放大器，模型对应其合唱电路', x100, '原型外观'],
    },
    compressor: {
      'Rockguy Compressor': ['rockman-x100', 'Rockman 系统的压缩级，外观以 X-100 随身机为例', x100, '系列外观'],
    },
  };

  window.ATLAS_VINTAGE_ART = (block, item) => {
    const blockId = typeof block === 'string' ? block : block?.id;
    const name = typeof item === 'string' ? item : item?.name;
    if (!Object.hasOwn(devices, blockId) || !Object.hasOwn(devices[blockId], name)) return null;
    const [symbol, label, source, kind] = devices[blockId][name];
    return { file: 'vintage-fx', symbol, label, source, kind };
  };
})();
