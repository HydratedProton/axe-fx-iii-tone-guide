// Additional reconciliations against the Blocks Guide, the shipping firmware notes and Axe-Edit observations.
(() => {
  const blocks = Object.fromEntries(window.ATLAS_PARTS.flatMap(part => part.blocks || []).map(block => [block.id, block]));
  const guide = 'https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf';
  const firmware = 'https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip';
  const map = 'https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/axefx_sysex_map.json';
  const labels = 'https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json';
  const route = 'https://www.fractalaudio.com/axe-fx-iii/';
  const at = page => guide + '#page=' + page;
  const get = (id, name) => blocks[id].params.find(param => param.name === name);
  function patch(id, name, attributes) {
    const param = get(id, name);
    if (param) Object.assign(param, attributes);
  }
  function add(id, name, group, detail, source, range = '', condition = '') {
    if (!get(id, name)) blocks[id].params.push({name, group, detail, source, range, condition});
  }
  function putOptions(id, values, source) {
    Object.entries(values).forEach(([name, range]) => patch(id, name, {range, source}));
  }

  // The 12.08 update removed the two range switches. The frequency controls now span the full ranges directly.
  const mb = blocks.mbc;
  mb.params = mb.params.filter(p => !['Frequency Range', 'Detector'].includes(p.name));
  const bands = [['Low', '低'], ['Mid', '中'], ['High', '高']];
  for (const [key, zh] of bands) {
    add('mbc', key + ' Detector', zh+'频段',
      '单独设置'+zh+'频带包络检测。RMS 关注一段时间内的平均能量；Peak 会更快察觉尖峰。可让低频以 RMS 稳住持续音，同时用高频 Peak 捕捉拨片。',
      map, 'RMS / Peak');
    patch('mbc', key+' Ratio', {range:'1:1 至 20:1', source:map});
  }
  patch('mbc', 'Low/Mid Crossover Frequency', {
    range:'50–5000 Hz', detail:'设置低段与中段的分界。提高后更多低中频进入低段压缩器。两条分频线相互约束；固件会调整另一条，使中段至少跨一个八度。',source:at(61)});
  patch('mbc', 'Mid/High Crossover Frequency', {
    range:'100–10000 Hz',detail:'设置中段与高段的分界。降低后更多齿音、拨片和存在感区域进入高段压缩器。若靠低段分界太近，设备会相应移动另一条分频线。',source:at(61)});
  putOptions('mbc', {'Crossover Slope':'12 / 24 dB/oct', 'Knee Type':'Hard / Soft', 'Auto Attack/Release':'Off / On', Mix:'0–100%'}, at(61));

  add('compressor', 'Compander Ratio', 'Compander · 压缩与扩展',
    '决定配对的压缩与扩展处理强度。选定 Time 后提高 Ratio，再用 Transients 试听起音是在变圆还是凸出。',at(30),'','Compander；设备面板也会简称 Ratio。');
  add('compressor', 'Dynamics Processor Threshold', 'Dynamics Processor · 动态处理',
    '设置此算法工作的分界。Dynamics 为负值时压缩动态；为正值时衰减低于阈值的弱信号。调整阈值决定有多少轻拨和尾音受到作用。',at(29),'','Dynamics Processor；面板显示 Threshold。');
  patch('compressor','Auto Attack/Release',{condition:'支持自动时值的类型；VCA Bus Compressor 使用动态时间常数，当前版本已移除这个开关。',source:firmware});
  patch('compressor','Detector Type',{range:'RMS / Peak / RMS+Peak / Half-Wave',detail:'RMS 平均能量；Peak 对尖峰响应快；RMS+Peak 兼顾两者。Half-Wave 使用半波整流，会改变起放包络，并可能使音色多一点颗粒。',source:at(30)});
  patch('compressor','Compression',{detail:'决定所选算法的压缩量。Citrus Juicer 的 Threshold 和 Compression 可分别调，厂商给出的参考起点是 −26 dB 与 8.0；Vari-Mu 的门限和压缩量会交互。',source:firmware});
  patch('compressor','Emphasis',{condition:'JFET Studio、Optical、Vari-Mu、Citrus Juicer 的主页面也会显示此侧链设置；Compander 没有侧链页。',source:at(30)});
  putOptions('compressor',{'Input Level':'Instrument / Line','Sidechain Source':'Block L+R、Block L、Block R、Row 1–6、Input 1–4','Knee Type':'Hard、Med-Hard、Medium、Med-Soft、Soft', 'Emphasis Frequency':'100–10000 Hz'},map);
  putOptions('gate',{'Detector Type':'RMS / Peak','Sidechain Source':'Block L+R、Block L、Block R、Row 1–6、Input 1–4','Knee Type':'Hard、Med-Hard、Medium、Med-Soft、Soft','Threshold':'−100 至 0 dB','Hold':'1–1000 ms','Release':'1–1000 ms'},map);
  patch('gate','Attack',{detail:'调低会更快放行强音；调高会抹去音头。FW32 将最短 Attack 降至 0.1 ms，可分别试听快速低音闷音与较长起音的乐句。',source:firmware});
  patch('in','Attack',{detail:'设置门打开所需时间。FW32 的最小值为 0.1 ms，极短时值可放过尖峰，也更容易在低音上听到包络失真。',source:firmware});
  putOptions('in',{'Mode':'Easy / Advanced','Gate Type':'Classic / Intelligent / Noise Reducer'},at(7));
  putOptions('volume',{'Taper':'Linear、Log 30A、Log 20A、Log 15A、Log 10A、Log 5A、S-Taper','Input Select':'Stereo / Left Only / Right Only','Type':'Volume / Auto-Swell'},at(110));
  patch('volume','Hysteresis',{detail:'FW31.03 起，Auto-Swell 持续跟踪输入平均电平；该项规定短时电平须比平均值低多少才重新待触发。用带停顿的连奏调整，可避免尾音触发第二次渐入。',condition:'Auto-Swell',source:firmware});
  patch('volume','Threshold',{detail:'设置 Auto-Swell 关闭增益门的绝对阈值。先让自然尾音在合适的位置关门，再用 Hysteresis 决定下一音重新武装所需的动态落差。',condition:'Auto-Swell',source:firmware});
  putOptions('mux',{'Input Select':'Row 1–6、Input 1–4、USB 5/6、USB 7/8','Input Mode':'Stereo / Left / Right / Sum L+R'},at(62));
  patch('mux','Input Select',{detail:'一次只选一路。Row 1–6 从相连的上一列对应行取信号；实体输入和两对 USB 可直接取用。可以给 Input Select 分配 modifier 做无间隙切换。',source:at(62)});
  putOptions('rta',{'Bands':'32 / 64 / 128','Window Type':'Hann / Blackman','Input Select':'Left / Right / L+R'},at(92));
  putOptions('looper',{'Record 2nd Press':'Overdub / Play / Stop','Speed':'Full / Half','Loop Quantize':'Off / On'},at(57));
  patch('looper','Record 2nd Press',{detail:'录制中第二次按 Record 会结束本轮录制。Overdub 立即播放并允许继续叠录，Play 只开始播放，Stop 则保留新循环并停止。',source:at(57)});
  putOptions('enhancer',{'Phase Invert':'None / Left / Right / Both'},at(45));
  putOptions('resonator',{'Input Mode':'Mono / Stereo'},at(93));
  putOptions('ring',{'Type':'Classic / SSB Upper / SSB Lower','Pitch Tracking':'Off / On'},at(98));
  for(const key of ['Start Vowel','Middle Vowel','End Vowel']) {
    patch('formant',key,{range:'AAA、EEE、III、OHH、OOO、EHH、AHH、AWW、UHH、ERR',source:map});
  }
  for(let i=1;i<=3;i++) patch('synth','Voice '+i+' Track',{range:'Off / Env Only / Pitch+Env / Quantize',source:at(103)});
  putOptions('vocoder',{'Analysis Source':'Input 1–4、Row 1–6'},at(109));

  // The documented effect bypass modes are specific to each block. Identically named Mute modes do not all preserve dry.
  const thruMute=['crossover','gate','mbc','volume'];
  const wetModes=['compressor','formant','looper','resonator','ring','return','synth','vocoder'];
  for(const id of thruMute) patch(id,'Bypass Mode',{range:'Thru / Mute',detail:'Thru 在旁通时传递原输入，Mute 将整块支路静音。并联支路切换可用 Mute，避免多加一份直通信号。',source:map});
  for(const id of wetModes) patch(id,'Bypass Mode',{range:'Thru / Mute FX Out / Mute Out',detail:'Thru 让原输入直通；Mute FX Out 静掉效果输出而保留干路径；Mute Out 让整个块的输出静音。模式选择会决定旁通时这一路是否仍有干声。',source:map});

  // Scene Ignore operates on the active block channel. The official notes explicitly add it to MUX in 19.06.
  const ignore=['out','compressor','crossover','enhancer','formant','gate','looper','mbc','mux','ring','return','synth','vocoder','volume'];
  for(const id of ignore) add(id,'Scene Ignore','场景控制','开启时，切换场景将保留当前块的设置状态。支持多个通道的块可在不同通道分别设置，从而让某个通道保持、另一个通道接受场景切换。',id==='mux'?firmware:labels,'Off / On');
  const channelSets={in:'A–D',out:'A–D',compressor:'A–D',crossover:'A–B',enhancer:'A–D',formant:'A–D',gate:'A–D',mixer:'A–D',mbc:'A–D',mux:'A–F',resonator:'A–B',ring:'A–B',synth:'A–D',volume:'A–D'};
  for(const [id,range] of Object.entries(channelSets)) {
    const detail=id==='mux'?'六个通道各保存一路来源、输入模式、电平和声像。可以按场景换通道，也可在当前通道内改变 Input Select。':
      '选择本块的一组独立设置，各通道可存不同的参数值。场景中切换通道即可调用该套设置。';
    add(id,'Channel','通道与场景',detail,id==='mux'?firmware:route,range);
  }
  // Document the input and output wiring without presenting Setup > I/O properties as block knobs.
  blocks.in.models.forEach(model=>{
    if(model.name==='Input USB') model.tone='接收电脑送出的 USB 7/8，可让伴奏或重放素材进入当前预设的任意网格位置。电脑送出的 USB 5/6 另可在全局把 Input 1 Source 设为 USB 时进入 Input 1。';
  });
  blocks.out.models.forEach(model=>{
    if(model.name==='Output 1') model.tone+='同时送到电脑录音端的 USB 1/2。';
    if(model.name==='Output 2') model.tone+='同时送到电脑录音端的 USB 3/4。';
  });
})();
