// Editorial groups for browsing. The original model name and circuit description stay on each model.
(() => {
  'use strict';

  const drive = {
    '过载': '过载',
    '电子管过载': '过载',
    '过载/推动': '过载',
    '硬削波失真': '失真',
    '失真': '失真',
    '高增益失真': '失真',
    '法兹': '法兹与八度法兹',
    '八度法兹': '法兹与八度法兹',
    '推动': '推动与前级',
    '紧低频推动': '推动与前级',
    '前级/推动': '推动与前级',
    '贝斯前级': '贝斯效果',
    '贝斯推动': '贝斯效果',
    '贝斯法兹': '贝斯效果',
    '饱和': '磁带饱和与数字降质',
    '数字失真': '磁带饱和与数字降质'
  };

  const reverb = {
    Chamber: '回声室 · Chamber',
    Cloud: '云状空间 · Cloud',
    Echo: '回声混响 · Echo',
    Hall: '大厅与教堂 · Hall',
    Huge: '超大空间 · Huge',
    Plate: '金属板 · Plate',
    Room: '房间与录音室 · Room',
    Sfx: '创意空间 · SFX',
    Spring: '弹簧 · Spring'
  };

  const designs = {
    Compressor: {
      'VCA 压缩与延音': 'Modern VCA Compressor|Classic VCA Compressor|VCA FF Sustainer|VCA Bus Compressor|VCA FB Sustainer',
      '模拟软拐点': 'Analog Compressor|Analog Sustainer',
      'Dyna Comp 系列': 'Dynami-Comp Classic|Dynami-Comp Modern|Dynami-Comp Soft|Econo-Dyno-Comp',
      'JFET 压缩': 'JFET Studio Compressor|JFET Pedal Compressor',
      '光学与电子管': 'Optical Compressor|Vari-Mu Tube Compressor',
      '特定器材原型': 'Rockguy Compressor|Citrus Juicer',
      '压扩与通用动态': 'Compander|Dynamics Processor'
    },
    Delay: {
      '数字与机架延时': 'Digital Mono|Digital Stereo|Vintage Digital|2290 w/ Modulation',
      '模拟与 BBD': 'Analog Mono|Analog Stereo|Mono BBD|Stereo BBD|Deluxe Mind Guy|Stereo Mind Guy|Graphite Copy Delay|DM-Two Delay',
      '磁带与多磁头': 'Mono Tape|Stereo Tape|Lo-Fi Tape|Worn Tape|Dual Head Tape',
      '双路与移动声像': 'Ping-Pong|Dual Delay|Wandering Delays|Pan Delay|Surround Delay',
      '扩散与氛围': 'Ambient Stereo|Diffused Delay|Zephyr',
      '倒放、扫频与动态': 'Reverse Delay|Sweep Delay|Ducking Delay|Stereo Trem Delay'
    },
    'Megatap Delay': {
      '弹跳与节奏抽头': 'Bounce|Take Five|Staccato Spread|Tank Taps',
      '立体声与摇像': 'Diffused Ping-Pong Echo|Motion Echoes|Ping-Pong Echo Verb',
      '扩散与混响': 'Bounce Reverb|Brute Force Reverb|Diffusion Swirl|Echo Room|Gated Reverb|Megaverb|Tap Verb Grit|Tap Verb Plush',
      '渐强与倒吸包络': 'Late Bloomer|Reverb Pre-Swell|Reverse Reverb Echo|Serpentine Swells',
      '特殊音效': 'Creaky|Deceptions|Lazer Zaps'
    },
    'Multitap Delay': {
      '六种核心算法': 'Quad-Tap Delay|Quad Parallel Delay|Quad Series Delay|Quad Diffusor|Quad Tape Delay|Quad Tap Band Delay',
      'A.H. 系列': 'A.H. Clean Long|A.H. Clean Short|A.H. Lead Long|A.H. Lead Short|A.H. Swell Long|A.H. Swell Short',
      '磁带与经典多抽头': 'Ambient Quad Tape|Ambient Tape Delay|Dub Echo|Shadows Taps|Space Tape|Stereo Shadows',
      '循环、摇像与拍点': 'Aurora Delay|Circular Delays|L-C-R-C|PCM Circular|PCM Pan|Swing Ping',
      '滤波、合唱与扩散': 'Comb Filter Delay|Filtered Mod Band Delay|MD Chorus|Mono Diffuser|Quad Chorus|Rhythmic Bands|Ya-Ya Delay',
      '创意预设': '1210|Aerosol|Camera Obscura|Centaurus X-3|Kilimanjaro|Matterhorn|Pealing Bells|Strange Things'
    },
    'Plex Delay': {
      '五种核心算法': 'Plex Delay|Plex Detune|Plex Shift|Plex Verb|Shimmer Verb',
      'Shimmer 泛音': 'Celestial Shimmer|Econo Shimmer|Econo Shimmer 2|Golden Shimmer|Gritty Shimmer|Helium Shimmer|Subtone Shimmer',
      '微失谐与移调': 'Dancing Detune|Detuned Space|Detuned Space 2|Golden Detune|Gnome Shifter|Lunar Detuner',
      '倒放与颗粒': 'Granular Echoes|Ping-Pong Reverse|Reverse Oct 4|Reverse Oct 8|Reverse Plex',
      '节奏与离散回声': 'Demi-Semi Delay|Discrete Echoes|Dissolving 16ths|Golden Delay|Plex Tape Echoes|Sample/Hold Delay',
      '渐强、氛围与空间': 'Ambient Depths|Delay Swell|Echo Hall|Melting Delays|Mod Wash|Occult Verb 1|Occult Verb 2',
      '创意预设': 'Bronze Harps|Cacophonizer|Critters|Ganymede|Gold Harps|Intrigue|Scintillation|Sirocco|The Cytherians'
    },
    Chorus: {
      '经典合唱器材': 'Japan CE-2|Japan CE-1 Chorus|Japan CH-1|MX234|MX134 Stereo|Small Copy|Japan CE-2 Bass|Rockguy',
      'Dimension 展宽': 'Dimension 1|Dimension 2|Dimension 3',
      '多声部与双路': '8-Voice Stereo|4-Voice Analog|8-Voice Analog|Stereo Tri-Chorus|Dual Chorus',
      '磁带与颤音': 'Tape Chorus|Tape Flanger|Japan CE-1 Vibrato|Vibrato',
      '基础与风格化合唱': 'Digital Mono|Digital Stereo|Analog Mono|Analog Stereo|Warm Stereo|80’s Style|Triangle Chorus'
    },
    Flanger: {
      '经典踏板原型': 'BBF-2|D/AD 185|Deluxe Mystery|Electric Mystery|MXF-117',
      '作品音色致意': 'Count of Flanging|Cuda Flange|Hemisflange|Spirit Flange|Starship Flanger',
      '过零与抵消': 'Cancel Flange|Manual Thru-Zero Flanger|Thru-Zero|Zero Flanger',
      '数字、模拟与机架': 'Analog Mono|Analog Stereo|Digital Mono|Digital Stereo|FAS Flanger|80’s Rack Flanger',
      '宽声场与喷射感': 'Scion Stereo Flange|Stereo Jet',
      '阶梯与创意扫频': 'Binary Flange|Harmonoflange|Lofty Flange|Melodic Flange|Pop Flanger|Step Flanger|Trippy Flanger|Tubular|Vowel Flanger'
    },
    Phaser: {
      'MXR Phase 家族': 'Script 45|Script 90|Block 90|Stripe 90',
      'Uni-Vibe 家族': 'Classic Vibe|FAS Vibe|Modern Vibe|Hoodoo Vibe|RT Vibe',
      '其他经典踏板': 'Naughty Rock|Treadle Phaser|Virtuoso Phaser|Borg Phaser|Mutated Twin-Phaser',
      '数字、多级与特殊扫频': 'Digital Mono|Digital Stereo|Stereo 8-Stage|Barber Pole|Ultra-Super-Mega Phaser'
    },
    Pitch: {
      '微移调 · Detune': 'Dual Detune|Quad Detune|Dual Detune Delay',
      '固定音程 · Chromatic': 'Dual Chromatic|Quad Chromatic|Quad Chromatic Delay',
      '调内与自定义和声': 'Dual Diatonic|Quad Diatonic|Quad Diatonic Delay|Custom Shifter',
      '踏板滑音 · Whammy': 'Classic Whammy|Advanced Whammy',
      '整琴变调与八度分频': 'Virtual Capo|Octave Divider',
      '琶音与颗粒回声': 'Arpeggiator|Crystal Echoes'
    },
    Filter: {
      '通带与陷波': 'High-Pass|Low-Pass|Band-Pass|Notch',
      '架式、钟形与倾斜 EQ': 'High-Shelf|High-Shelf 2|Low-Shelf|Low-Shelf 2|Peaking|Peaking 2|Tilt EQ',
      '自动扫频与包络': 'Auto-Wah|Envelope Filter|Touch-Wah',
      '梯形滤波': 'Ladder Filter|Touch-Ladder',
      '梳状滤波': 'Feedback Comb|Feedforward Comb',
      '相位与平坦通路': 'All-Pass|Null'
    },
    'Graphic EQ': {
      '恒定 Q': '10 Band Constant Q|8 Band Constant Q|7 Band Constant Q|5 Band Constant Q|10 Band 2/3 Oct Const Q',
      '可变 Q': '10 Band Variable Q|8 Band Variable Q|7 Band Variable Q|5 Band Variable Q|10 Band 2/3 Oct Var Q',
      '被动均衡': '5 Band Passive|4 Band Passive|3 Band Passive',
      '调音台与音箱前级': '3 Band Console|5 Band Mark|4 Band JMPre-1',
      '踏板与贝斯': '7 Band Pedal|7 Band Bass Pedal'
    },
    'Dynamic Distortion': {
      '平坦响应': 'Flat',
      '中频 · Mid': 'Dynamic Mid Boost|Dynamic Mid Cut',
      '高频临场感 · Presence': 'Dynamic Presence Boost|Dynamic Presence Cut',
      '低频厚度 · Depth': 'Dynamic Depth Boost|Dynamic Depth Cut'
    },
    Wahwah: {
      'Vox 家族': 'Clyde|VX846|VX845',
      '其他经典踏板': 'Cry Babe|Color-Tone|Mortal|Paragon',
      'Fractal 原创与风格调音': 'FAS Wah|Funk Wah'
    },
    'Tremolo/Panner': {
      'VCA 与电子管颤幅': 'VCA Trem|Bias Trem|Harmonic Trem',
      '光电与霓虹灯颤幅': 'Optical Trem 1|Optical Trem 2|Neon Trem',
      '自动摇像': 'Panner'
    }
  };

  const byBlock = new Map();
  for (const [blockName, families] of Object.entries(designs)) {
    const byModel = new Map();
    for (const [family, names] of Object.entries(families)) {
      for (const name of names.split('|')) byModel.set(name, family);
    }
    byBlock.set(blockName, byModel);
  }

  window.ATLAS_BROWSE_FAMILY = (block, item) => {
    const fallback = item.group || '全部型号';
    if (block.name === 'Drive') return drive[item.group] || fallback;
    if (block.name === 'Reverb') return reverb[item.group] || fallback;
    if (block.name === 'Cab') {
      const size = /^DynaCab\s*·\s*(\d+)x(\d+)$/i.exec(item.group || '');
      if (size) return size[1] + '×' + size[2] + ' · ' + size[1] + ' 只 ' + size[2] + ' 英寸扬声器';
    }
    return byBlock.get(block.name)?.get(item.name) || fallback;
  };
})();
