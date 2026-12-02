// Some Fractal types name a specific piece of equipment. Others refer to a family or a circuit.
(() => {
  const guide = page => 'https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=' + page;
  const owner = page => 'https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Owners-Manual.pdf#page=' + page;
  const firmware = 'https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip';
  const exact = '原型外观', family = '系列外观', config = '配置示意', physical = '接口示意';
  const wah = {
    'FAS Wah': ['wah-fas', 'Fractal 自定义带通 · 峰值随控制器移动', guide(111), config],
    'Clyde': ['wah-clyde', 'VOX Clyde McCoy · 亮面踏缘与底部识别铭板', 'https://www.voxshowroom.com/us/misc/clyde.html', exact],
    'Cry Babe': ['wah-cry', 'Dunlop Cry Baby 系列 · 以标准 GCB95 的踏面和侧面插孔为例', 'https://www.jimdunlop.com/cry-baby-standard-wah/', family],
    'VX846': ['wah-v846', 'VOX V846-HW · 银色踏板边缘包住橡胶踏面', 'https://voxamps.com/product/v846-hw-wah-pedal/', exact],
    'Color-Tone': ['wah-colorsound', 'Colorsound Wah · 参考一台 1970 年代实物的金属踏缘和外露趾端开关', 'https://www.long-mcquade.com/GearHunter/550156/1970S-COLORSOUND-WAH-WAH.htm', family],
    'Funk Wah': ['wah-funk', '《Shaft》式节奏哇音 · 重音间的短促扫频', guide(111), config],
    'Mortal': ['wah-morley', 'Morley 哇音系列 · 以早期镀铬宽底座 Power Wah Fuzz 外形为例', 'https://www.morleyproducts.com/the-morley-history/', family],
    'VX845': ['wah-v845', 'VOX V845 · 全黑底座、黑色踏缘与防滑踏面', 'https://voxamps.com/product/v845-wah-pedal/', exact],
    'Paragon': ['wah-parapedal', 'Tycobrahe Parapedal · 横向色带隔开前后两片防滑垫', 'https://artsandculture.google.com/asset/tycobrahe-parapedal-wah-wah-effect-pedal-tycobrahe-sound-company/pgET1nHfPS1QkA?hl=en', exact]
  };
  const rotary = {
    'Rotary': ['leslie-cab', 'Leslie 双转子音箱 · 以 122 系列的木箱与上下两组百叶为例', 'https://hammondorganco.com/products/leslie-speakers/122-147-981-147a', family]
  };
  const reverb = {
    'Spring: Tube Spring': ['reverb-6g15', 'Fender 6G15 · 1962 年独立电子管混响箱的提手与格栅布', 'https://www.galerie-casanova.com/en/produit/1951-fender-deluxe-5a3-copie/', exact],
    'Spring: British Spring': ['spring-parallel', '直通并联式弹簧槽 · 参考 Accutronics Type 8 结构', firmware, config],
    'Spring: Studio Spring': ['spring-studio', 'Fractal 设想的混响槽 · 六条长弹簧并联', firmware, config],
    'Plate: London Plate': ['plate-emt', '大型录音室板式混响 · 开盖 EMT 140 作为机械结构参照', 'https://www.uaudio.com/blogs/ua/emt-reverb-history', config]
  };
  const inputs = {
    'Input 1': ['input-instrument', 'Axe-Fx III · 前置单声道 ¼ 英寸乐器插孔', owner(22), physical],
    'Input 2': ['input-combo', 'Axe-Fx III · 左右并排的 XLR／¼ 英寸复合插孔', owner(23), physical],
    'Input 3': ['input-trs-pair', 'Axe-Fx III · Input 3 背板上下两只平衡 ¼ 英寸插孔', owner(23), physical],
    'Input 4': ['input-trs-pair', 'Axe-Fx III · Input 4 背板上下两只平衡 ¼ 英寸插孔', owner(23), physical],
    'Input USB': ['input-usb', 'Axe-Fx III · 背板方形 USB-B 设备端口', owner(23), physical]
  };
  const gate = {
    'Classic Gate': ['gate-threshold', '越过门限后打开的输入／输出电平示意', guide(53), config],
    'Classic Expander': ['gate-expand', '低于门限时，输出电平的下降速度更快', guide(53), config],
    'Modern Gate': ['gate-swell', '较缓的开门过程 · 虚线表示输入起音，实线表示渐入', guide(53), config],
    'Modern Expander': ['gate-detector', '包络检测 · 细线表示输入，粗线表示检测包络', guide(53), config]
  };
  const pitch = {
    'Octave Divider': ['pitch-octave', '触发器分频 · 由上至下是输入方波、低一和低两个八度', guide(84), config],
    'Crystal Echoes': ['pitch-crystals', '切片、反向移调与反馈形成多层回声', guide(85), config],
    'Virtual Capo': ['pitch-capo', '虚拟变调夹 · 多音移调让整把琴一起升降调', guide(87), config],
    'Advanced Whammy': ['pitch-treadle', '表情踏板可在自定的起止音程间滑动', guide(84), config],
    'Arpeggiator': ['pitch-arp', '单音触发后，步进序列按设定顺序经过多个音程', guide(82), config]
  };
  const tremolo = {
    'VCA Trem': ['trem-vca', '低频控制信号改变压控放大器的增益', guide(107), config],
    'Bias Trem': ['trem-bias', '低频振荡器改变电子管偏置', guide(107), config],
    'Harmonic Trem': ['trem-harmonic', '高低两个频段分别接受调制后再混合', guide(107), config],
    'Optical Trem 1': ['trem-optical', '光源与光敏元件耦合 · 第一种配置的音量起伏较均匀', guide(107), config],
    'Optical Trem 2': ['trem-optical', '光源与光敏元件耦合 · 第二种配置的音量切分更明显', guide(107), config],
    'Neon Trem': ['trem-neon', '霓虹灯与光敏元件 · 参考早期 Fullerton 音箱电路', guide(107), config],
    'Panner': ['trem-panner', '控制信号反向改变左右声道的电平', guide(107), config]
  };
  const compressor = {
    'Vari-Mu Tube Compressor': ['altec-436c', '电子管可变 μ 压缩器家族 · Altec Lansing 436C 的指针表头和控制面板作为同类实物参照', 'https://aboutprosound.com/wp-content/uploads/2022/10/Altec-436C.pdf#page=1', '同类器材示例']
  };
  const chorus = {
    'Dimension 3': ['dimension', '四键式 Dimension 合唱界面 · 图示 BOSS DC-2W，供辨识同类操作布局', 'https://www.boss.info/us/products/dc-2w/', '同类器材示例', 'effects']
  };
  const geq = {
    '7 Band Bass Pedal': ['boss-ge7b', 'BOSS GE-7B Bass Equalizer · 62 Hz 至 4 kHz 的七支频段推子和独立电平推子', 'https://static.roland.com/promos/40th_anniversary_compact_pedals/img/products/geb_product77.png', exact]
  };
  const tables = {wah, rotary, reverb, in: inputs, gate, pitch, tremolo, compressor, chorus, geq};
  window.ATLAS_SPECIAL_ART = function (block, item) {
    if (!block || !item || typeof item.name !== 'string') return null;
    const name = item.name;
    let row = tables[block.id]?.[name];
    if (!row && block.id === 'reverb') {
      if (name.startsWith('Spring: ')) {
        row = ['spring-coupled', '弹簧槽的一种配置 · 左右换能器间有串联接点与并联支路', guide(96), config];
      } else if (name.startsWith('Plate: ')) {
        row = ['plate-section', '悬置金属板 · 中部激振，两个拾振位置形成左右声道', guide(96), config];
      }
    }
    if (block.id === 'geq') {
      if (/^\d+ Band (?:2\/3 Oct )?(?:Constant|Const) Q$/.test(name)) {
        row = ['eq-constant', parseInt(name, 10) + ' 段恒定 Q · 中间一段两种提升量的响应', guide(54), config];
      } else if (/^\d+ Band (?:2\/3 Oct )?(?:Variable|Var) Q$/.test(name)) {
        row = ['eq-variable', parseInt(name, 10) + ' 段可变 Q · 小幅提升时的虚线响应更宽', guide(54), config];
      }
    }
    if (!Array.isArray(row)) return null;
    const [symbol, label, source, kind, file = 'specials'] = row;
    return {file, symbol, label, source, kind};
  };
})();
