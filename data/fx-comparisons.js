// The guide documents algorithms and controls, but does not publish every factory
// value. Listening tests below are suggestions, not measurements of the presets.
(() => {
  'use strict';
  const blocks = new Map(window.ATLAS_PARTS.flatMap(p => p.blocks || []).map(b => [b.id, b]));
  const guide = page => 'https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=' + page;
  const firmware = 'https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip';
  const flangerUpdate = 'https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/11p0/flanger.pdf';
  function group(id, compareGroup, source, entries) {
    const models = blocks.get(id)?.models;
    if (!models) return;
    const compareSource = typeof source === 'number' ? guide(source) : source;
    for (const [name, difference] of Object.entries(entries)) {
      const model = models.find(m => m.name === name);
      if (model) Object.assign(model, { compareGroup, difference, compareSource });
    }
  }

  group('ten-tap', '十抽头的节奏编排', 105, {
    'Ten-Tap Delay': '用一个 Delay Time 定间距，Shuffle 只挪动奇数拍点，Decay 管强弱。设 4 个等响抽头并关闭 Shuffle，闷弦一下就能数到四声，增加 Decay 也不会添出第五声。',
    'Rhythm Tap Delay': '每个 Time 都从前一声算起，末次反馈会把整段节奏再播一遍。用 Learn 敲入“短、短、长”，第一下代表干声，再从零稍加 Feedback 听第二轮。'
  });

  group('multitap', '四抽头的滤波与带速', 63, {
    'Quad-Tap Delay': '与 Band 版相比，带通滤波器在反馈环内。只开一路，设中等 Q，从低反馈量开始，等响比较第一声和第四声，听频带如何逐次收窄。',
    'Quad Tap Band Delay': '带通在反馈环外，每一轮出来时只经过一次带通。沿用 Quad-Tap 的频率和 Q，听后几声能否保留第一声的频谱轮廓。',
    'Quad Tape Delay': '四个抽头共用虚拟带速，Motor Speed 为 1.000 时是正常速度。让和弦回声延续，慢慢改变带速，听拍点变化时伴随的滑音。'
  });
  group('multitap', '四路延时的连接与反馈', 66, {
    'Quad Parallel Delay': '四路从同一起点计时，可另加跨路反馈。只开前两路，关闭反馈与同步，设 100 和 200 ms，短击后在 100、200 ms 各响一次。',
    'Quad Series Delay': '各级时间逐级累加，Feedback Send 和 Return 决定哪几段参与循环。只开前两路，与并联版同设 100 和 200 ms，关反馈后第二声落在 300 ms。',
    'Aurora Delay': '这是官方示范并联跨路反馈的工厂设置。用短音听一遍，再把非零的跨路反馈逐项归零，听哪一组后续拍点消失。',
    'Quad Diffusor': '四级串接的是扩散器，能把独立拍点堆成密集残响。用单次拍弦，将 Master Time 从 100% 降到 50% 再到 20%，等响比较何时听不清单颗回声。'
  });
  group('multitap', 'A.H. 清音、主奏与渐强', 65, {
    'A.H. Clean Short': '在同一段清音分解和弦上与 Clean Long 等响切换。先看 Time 1–4，再听每颗拨弦后最早的回声是贴着原音还是落在下个音上。',
    'A.H. Clean Long': '用 Clean Short 作基准，弹两个和弦后留一拍空白。先比首轮回声落点，再收低 Master Feedback，分清长间隔和多次重复。',
    'A.H. Lead Short': '用连续十六分音符对照 Lead Long，最后一个音立刻闷住。把湿声调到等响，听紧接着的一两声是否还保留连奏的轮廓。',
    'A.H. Lead Long': '在一次推弦长音后留两拍，和 Lead Short 对比回声接上尾音的时刻。若下一句被盖住，先缩 Master Time，保留各抽头的时间比例。',
    'A.H. Swell Short': '与 Clean Short 等响比较同一段短和弦，听湿声中拨片的边缘。若第一个音来不及浮现，检查包络 Attack Time，再查各路 Time。',
    'A.H. Swell Long': '用一次强拨接长停顿，对照 Swell Short 的渐强峰值落在哪一拍。先匹配 Attack Time 再听，能把输入渐强与延时长度分开。'
  });
  group('multitap', '磁带式多拍点', 65, {
    'Ambient Quad Tape': '对照 Ambient Tape Delay，先在 Master 页核对 Algorithm，再逐路降低 Level 1–4。听单次闷弦后哪些拍点来自不同磁头，哪些来自反馈。',
    'Ambient Tape Delay': '让一个清音和弦自然衰减，与 Quad 版等响切换。把两边的 Diffusion Mix 暂时归零，听原本连成一片的尾音里各有几次清楚的回声。',
    'Space Tape': '想听多磁头节奏时，用前两款作参照，先降低 Master Feedback 再弹切分短句。单听第一轮各抽头的间距，随后恢复反馈检查重拍是否重叠。'
  });
  group('multitap', '左右循环与声像', 66, {
    'L-C-R-C': '把左、中、右、中作为四声定位参照。单击闷弦后对照 Pan 1–4，再合成单声道，听合并声道后是否仍能辨认四个拍点。',
    'Circular Delays': '与 L-C-R-C 等响比较，先听一次短音的回声从哪侧出发、何时回到起点。把 Master Pan 缩到零，留下的律动差别来自时间和电平。',
    'PCM Circular': '与 PCM Pan 交替播放同一个短音，听回声绕回第一处位置需要几拍。再调低反馈，判断路线在首轮内完成还是靠后续重复接续。',
    'PCM Pan': '与 PCM Circular 比较时，先把首轮回声调到等响，再逐个静音抽头。用 Pan 和 Time 找出哪个拍点占据中央，给主音腾位置。',
    'Swing Ping': '以 L-C-R-C 作参照，在节拍器上弹四分音符。先收窄声像听回声间隔的长短，再展开听哪一侧落在弱拍。'
  });

  group('plex', 'Plex 反馈矩阵与移调', 88, {
    'Plex Delay': '基础矩阵没有独立移调器。停掉时间调制，拨一次空弦并提高 Diffusion，听回声由疏到密，作为 Detune 和 Shift 的原音参照。',
    'Plex Detune': '每路只做 ±50 音分内的微调。两路分别试 +5 和 −5 音分，等响比较 Master Detune 归零前后长音的拍频。',
    'Plex Shift': '每路在微调之外还可移 ±24 个半音。让一路升 12 个半音，再把 Master Pitch 降到零，八度层消失，微调部分仍保留。',
    'Plex Verb': '以 Reverb Size 控制反射间隔，Decay Time 控制消散时间。与 Shimmer Verb 匹配尾长，用同一低音和弦听没有额外高八度时的空间厚度。',
    'Shimmer Verb': '在 Plex Verb 式尾音中加入高八度。先将 Shimmer Intensity 从零缓升，再切换 Direction，听倒放的移调小片段怎样改变拨弦边缘。'
  });
  group('plex', 'Plex 颗粒倒放', 90, {
    'Reverse Plex': '用三颗不同音高的短音做参照，先听局部起音是否倒吸，再听三音的先后。Direction 反转的是每个小片段，整句仍按原顺序推进。',
    'Reverse Oct 4': '先与 Reverse Oct 8 对照 Number of Delays 和每路 Pitch Shift。把湿声调到等响，弹低音断奏，听移调片段之间还剩多少空隙。',
    'Reverse Oct 8': '与 Reverse Oct 4 匹配 Decay Time 后试听同一个和弦。逐路降低后几路 Level，听哪些声部填满了音与音之间的空隙。',
    'Ping-Pong Reverse': '对照 Reverse Plex，先用耳机听倒吸声在左右之间的落点，再把 Stereo Spread 收到零。仍然存在的节奏变化与左右位置无关。'
  });
  group('plex', 'Plex 微失谐空间', 90, {
    'Detuned Space': '与 2 号等响比较时，先弹不揉弦的单音，数尾音每秒起伏几次。暂时关掉时间调制，便于单独听微移调造成的拍频。',
    'Detuned Space 2': '用第一款作基准，对照各路 Pitch Detune 的正负与大小。把 Master Detune 归零再听，若宽度仍有差别，再看各路的时间和声像。',
    'Dancing Detune': '用持续双音比较它与 Detuned Space 的摆动是否同步。保持移调量，把 LFO Depth 从原值降到零，分辨周期调制与固定音差。',
    'Golden Detune': '先用一个泛音对照 Detuned Space 的回声节拍，再听微失谐层。调低 Master Detune 后，仍能数出的间距由各路时间决定。',
    'Lunar Detuner': '与 Dancing Detune 等响切换，先用低音长音，再用高八度重复。相同音分差在高八度产生的拍频更快，可帮助听出微失谐。'
  });
  group('plex', 'Plex 回声与扩散', 89, {
    'Discrete Echoes': '把它当作能逐颗数拍的参照，和 Echo Hall 等响比较。保持 Decay Time，缓慢增加 Diffusion，听清晰回声从哪一刻开始互相填满。',
    'Echo Hall': '用一声闷弦对照 Discrete Echoes，分别听最先返回的拍点和后面的连续尾音。降低 Diffusion，辨认有多少厅堂感来自交叉反馈。',
    'Demi-Semi Delay': '先固定速度，与 Dissolving 16ths 比较一拍内出现的回声。看 Delay Tempo 是否跟随节拍，避免把以毫秒固定的回声误当成同步细分。',
    'Dissolving 16ths': '把速度设为 120 BPM，十六分音符间隔就是 125 ms。用短击听首轮能否按这个间距数拍，再与 Discrete Echoes 比较拍点融入尾音的时刻。',
    'Golden Delay': '与 Discrete Echoes 对照各路 Delay Time 的比例。试把 Master Time 减半，同一组相对间距压紧后，听原本分开的回声是否连成背景。'
  });

  group('tremolo', '全频、分频与摇像', 107, {
    'VCA Trem': '压控放大器让整个频段一起起伏。关掉 Ducking，把 LFO Phase 设为 0°，用跨弦和弦听高低音是否同时退下，作为 Harmonic Trem 的参照。',
    'Bias Trem': '改变模拟电子管的偏置，强拨时可能附带轻微失真。与 VCA 同速、等响，交替轻弹和重弹，留意音量起伏之外有没有粗糙感。',
    'Harmonic Trem': '把高低频分开调制，单声道也能听见明暗交替。让低音空弦与高音同时延续，移动 Crossover Frequency，听哪些音开始跟着另一组起伏。',
    'Panner': '左右声道轮流改变音量，重心在空间中移动。用耳机比较 LFO Phase 为 180° 和 0° 的效果，前者左右往返，后者两侧音量同步起伏。'
  });
  group('tremolo', '光电颤幅的深度响应', firmware, {
    'Optical Trem 1': 'Depth 改变 LED 的驱动强度，音量起伏较均匀。与 2 号用同一速度，从浅到深扫 Depth，听每个脉冲的谷底停留多久。',
    'Optical Trem 2': 'Depth 调节混合比例，脉冲比 1 号更有切断感。用同一个延音和弦等响切换，听每拍重新抬起的边缘是否更分明。',
    'Neon Trem': '原型用霓虹灯照射光敏电阻，来自 Blackface 箱载颤幅。保留原设的波形，和两款 LED 踏板式颤幅对齐速度，听每次回升的快慢。'
  });

  group('phaser', '经典 45 与 90 相移', 'https://www.jimdunlop.com/mxr-phase-95/', {
    'Script 45': '45 原型用两级移相，与四级 90 相比扫动较轻。和 Script 90 同速、等响，持续拨同一组闷音，听中频起伏的深浅。',
    'Script 90': '比 45 多两级，保留 Script 式较柔和的扫动。先和 45 比和弦泛音被扫过的次数，再和 Block 90 比共振峰的突出程度。',
    'Block 90': '与四级 Script 90 对照时，重点是反馈带来的共振。用同一段轻过载和弦等响切换，再逐步收低 Feedback，听突出的峰值如何退下。',
    'Stripe 90': '先用 Script 90 和 Block 90 分别作弱反馈与强反馈的参照。对齐 Rate、Mix 后，比较 Stripe 的 Feedback 与扫频上下限，听哪个设置更突出泛音。'
  });
  group('phaser', '光控 Vibe 的脉动', firmware, {
    'Classic Vibe': '用作传统 Vibe 的基准，UNIVIBE 模式下加速会连带加深扫动。与 Modern Vibe 试听同一个长音，分别在慢速和快速比较每次起伏的轮廓。',
    'Modern Vibe': '在传统 Uni-Vibe 基础上改用现代输入缓冲和低频振荡器。与 Classic 同速等响，先比慢速的波峰，再核对 LFO Mode 是否也随速度改变深度。',
    'FAS Vibe': '以 Classic 为参照，先保持两者原设的灯泡参数。固件 33.02 可逐项对齐 Stage Res，听相移级电阻差异对长和弦扫频的影响。',
    'Hoodoo Vibe': '和 RT Vibe 同速比较一个完整周期，听最深的凹口落在何处。固件 33.02 可先核对 Lamp Bias，再试着只匹配灯泡驱动的静态电流。',
    'RT Vibe': '和 Hoodoo 对齐 Rate、Depth，再比较 Lamp Drive Res。固件 33.02 中降低这个电阻会提高灯泡驱动增益，适合听清脉动的深浅变化。'
  });
  group('phaser', '声道相位与扫频方向', 75, {
    'Digital Mono': '以左右同步扫动为基准，和 Digital Stereo 等响切换。相移模块本身有立体声输入输出，听中央的音符是否始终留在原位。',
    'Digital Stereo': '两侧 LFO 的相位差能让扫动错开。给左右输入同一和弦，将 LFO Phase 收到 0°，听与 Digital Mono 之间还有多少宽度差。',
    'Stereo 8-Stage': '八级串接会让多个凹口同时移动。与 Digital Stereo 匹配 LFO Phase 后，把 Order 从 8 改成 4，听和弦泛音被扫过的密度变化。',
    'Mutated Twin-Phaser': '先用 LFO Phase 180° 试听左右反向同步，再与八级款同速对照。手册给出的经典 Bi-Phase 反向同步范例为六级，可把 Order 设为 6 复听。',
    'Barber Pole': '用 Sweep Direction 选择持续上行或下行的听觉错觉。与普通往返相移同速切换，长按一个音，听扫频到顶时是否掉头。'
  });
  group('phaser', '手控与多级相移', 74, {
    'Treadle Phaser': '把 Depth 降到零，用表情踏板控制 Manual，扫频重音就能跟着乐句走。和自动扫动的类型比较，试在推弦最高点停住踏板。',
    'Naughty Rock': '与同为六级风格的 Virtuoso 对照，先把 Depth 归零，手动从低扫到高。再固定到最突出的凹口，等响听和弦里哪些音被压低。',
    'Virtuoso Phaser': '和 Naughty Rock 匹配速度、级数与混合量，再比 Minimum Frequency 和 Maximum Frequency。持续一个有失真的长音，听扫到最高点时哪些泛音重新冒出。',
    'Borg Phaser': '把同一节奏循环送进 Borg 和 Treadle，前者用 LFO 自动扫，后者用 Manual 手动走一遍。听固定周期与随句子停顿的重音位置有何不同。',
    'Ultra-Super-Mega Phaser': '以六级类型作参照，先看 Order，再把 Feedback 暂时归零。若等响后仍觉得扫动密集，就逐级降低 Order，区分级数和反馈的作用。'
  });

  group('flanger', '手动过零与相消', 50, {
    'Manual Thru-Zero Flanger': '把 Depth 归零，将 Manual 接表情踏板，能自行控制两路对齐的时刻。对照自动过零，在同一拍停住踏板，听谷底能否停留。',
    'Thru-Zero': '在 Auto 模式下，湿声相对干声从提前扫到落后。保持扫速不变，调 Dry Delay 改变两路重合的时刻，听它落在周期中的哪个位置。',
    'Cancel Flange': '重点听两路对齐时音量下陷有多深。降低反馈，匹配干湿电平，再将 Phase Reverse 从 Both 切到关闭，比较相消和叠加。',
    'Zero Flanger': '先核对 Thru-Zero 开关、Dry Delay 和 Phase Reverse，再与 Cancel Flange 等响切换。两路同时到达只代表时差为零，相消深度还取决于极性与电平。'
  });
  group('flanger', '经典踏板镶边', flangerUpdate, {
    'BBF-2': '以 BOSS BF-2 为原型。和 MXF-117 匹配速度、深度与反馈，用失真和弦听共振扫到的上下边界，再对照 Minimum Time 与 Maximum Time。',
    'MXF-117': '以 MXR 117 为原型。与 BBF-2 同速等响，先保留各自的 Feedback，再都调到零，听喷射感随反馈减弱了多少。',
    'D/AD 185': '源自 A/DA，原机的压控振荡器采用平方律响应。匹配时间上下限后，比较 Square-law 与 Linear 经过同一段泛音时的快慢。',
    'Electric Mystery': '原型属于 Electric Mistress 家族。低反馈时先听接近合唱的清音，再与 Deluxe 同速切换，对照两者最短延时和扫频高端的位置。',
    'Deluxe Mystery': '对照同源的 Electric Mystery，先固定扫速和 Mix，保留原设滤波。用明亮分解和弦比较拨片边缘，再对齐 High Cut，判断差异是否来自湿声滤波。'
  });
  group('flanger', '单声道与立体声镶边', 50, {
    'Analog Mono': '先以单声道扫动为基准，和 Digital Mono 等响切换。用轻重两种力度拨同一根弦，再将 Drive 归零，分辨湿声饱和与梳状滤波。',
    'Analog Stereo': '与 Analog Mono 保持相同扫速，先听左右声道何时分别扫到最高点。再将 LFO Phase 设为 0°，检查宽度差是否随之消失。',
    'Digital Mono': '用作手动定位梳状共振的基准。与 Analog Mono 同时把 Depth 设为零，慢转 Manual，对比两个端点的共振音高。',
    'Digital Stereo': '把同一单音送入左右声道，与 Digital Mono 同速比较。将 LFO Phase 从 0° 推到 180°，听两侧从同步变成一边升、一边降。'
  });
  group('flanger', '阶梯扫动与节奏', 51, {
    'Binary Flange': '与 Step Flanger 对照时先看 Monitor。数一个周期内有几段平直的平台，再听音色是两端切换还是逐级经过中间位置。',
    'Step Flanger': '把连续扫动分成可辨认的台阶。和 Binary 用相同速度，改变 LFO Quantize，听长和弦中的共振跳变次数是否跟着改变。'
  });

  group('megatap', '抽头间距与弹跳', 59, {
    'Bounce': '先关反馈，用一声闷弦听相邻回声的间距，并对照 Graph 横轴。试将 Time Shape 设为 EXP/LOG、Time Alpha 设为 50%、时间随机量归零，听弹跳如何变成等拍。',
    'Bounce Reverb': '与 Bounce 对齐最后一声的时间，先数前几个拍点，再听后段何时连成残响。把 Diffusion Mix 暂时归零，区分拍点变密和输入扩散。',
    'Take Five': '用节拍器配短击，和 Bounce 比较重音落点。Graph 横向间隔表示时间，纵向高度表示音量，可借此区分拍点偏移与单纯的强弱变化。',
    'Staccato Spread': '对着 Bounce 的单音节奏，先听每个短音从哪里出现。把 Stereo Spread 置零并将 Pan Shape 固定在中央，检查原有的分离感还剩多少。'
  });
  group('megatap', '移动回声与扩散', 59, {
    'Diffused Ping-Pong Echo': '用耳机与 Ping-Pong Echo Verb 等响切换，听左右每声起音的清晰度。逐步收低 Diffusion Mix，检查模糊感是否在抽头之前已经形成。',
    'Ping-Pong Echo Verb': '关注左右回声之间的空隙，先把 Feedback 归零只听第一轮。若尾声仍连成一片，再对照 Diffused Ping-Pong Echo 的抽头数和分布。',
    'Motion Echoes': '与两款乒乓回声对照，听声像是左右跳转还是经过中央。暂时把 Stereo Spread 置零，此时由 Pan Shape 和 Pan Alpha 决定各抽头位置。',
    'Diffusion Swirl': '用长和弦对照 Motion Echoes，先固定抽头声像，再关掉扩散器的 LFO Depth。比较前后摆动是否消失，分辨调制和声像移动。'
  });
  group('megatap', '渐强、倒吸与截尾', 59, {
    'Gated Reverb': '与 Reverse Reverb Echo 同长、等响，弹一下就停，听尾巴何时突然断开。查看 Graph 最后一段的高度，分辨抽头截止和自然变弱。',
    'Reverse Reverb Echo': '逐颗抽头变响也能做出倒吸感。与 Gated Reverb 比较 Graph 的强弱趋势，再弹三个不同的音，听原句次序是否保留。',
    'Reverb Pre-Swell': '与 Late Bloomer 对齐 Predelay，弹一次长和弦，留意湿声从出现到最响花多久。把 Attack 缩短后再听，检查输入包络参与了多少。',
    'Late Bloomer': '用短促断奏和持续音分别触发，和 Pre-Swell 比较起音。缩短 Predelay 会把整团回声前移，改变 Attack 则影响它如何渐强。',
    'Serpentine Swells': '与 Pre-Swell 同速弹连续长音，先用耳机听渐强时位置如何移动，再合成单声道。保留下来的起伏主要体现在音量包络与抽头强弱上。'
  });
  group('megatap', '抽头密度与残响颗粒', 58, {
    'Tap Verb Grit': '把末抽头时间与 Plush 设成相同，拍一下弦并等响切换。若听得出独立颗粒，先核对抽头数，再看 Graph 上有没有特别稀疏的区间。',
    'Tap Verb Plush': '与 Grit 保持同一尾长，逐步减少 Number of Taps。听原本连贯的背景何时开始露出单颗回声，判断所需的最低密度。',
    'Brute Force Reverb': '拿 Megaverb 作对照，关掉反馈和输入扩散，只听一轮抽头。固定 Delay Time 后增加抽头数，试出单靠抽头密度形成连续残响的界限。',
    'Megaverb': '与 Brute Force 等响比较，先保持抽头数，逐步增加 Delay Time。最后一声向后移的同时，各抽头也会散开，留意尾音何时出现可听间隙。',
    'Echo Room': '想让短音具有近墙反射时，与 Megaverb 对照。先固定 Predelay 只改 Delay Time，再反过来做，区分房间反射间距和整组反射的到达时间。',
    'Tank Taps': '与 Tap Verb Grit 对照，用闷弦听微小回声叠出的金属感。这里调的是抽头时间分布，真正的 Drip 和弹簧连接方式要到 Reverb 的 Spring 里调。'
  });

  group('reverb', '弹簧箱结构与驱动', firmware, {
    'Spring: British Spring': '和 Studio Spring 一样采用并联弹簧，没有串并联接点的 Scattering。先对齐 Dwell，再比较 Number of Springs 和 Size，听短音后反射聚拢的速度。',
    'Spring: Studio Spring': '官方设想的六条长弹簧并联结构。与 British 等响比较后，单独降低弹簧数量，听原先密集的尾音何时出现独立回弹。',
    'Spring: Tube Spring': '按 6G15 电子管混响单元设计，连 Tone 的响应也按原机建模。与 Studio 用相同强拨，分别调 Dwell 和 Tone，区分起音飞溅与整体明暗。',
    'Spring: Deluxe Spring': '用 Tube Spring 作参照，固定输入力度与 Dwell，先听一次闷弦的回弹，再从暗到亮转 Tone。不同模型的音色电路有别，旋钮同位置也要复听。',
    'Spring: Vibra-King': '和 Custom 对比时先记录 Tank Type 与弹簧数量，再等响试听强弱交替的单音。若结构相同，先把 Dwell 对齐，听两者还剩多少触弦差异。',
    'Spring: Vibra-King Custom': '把 Vibra-King 的 Dwell、Time 与 Tone 对齐后再拨闷弦，比较第一下回弹的轮廓。若仍不同，再看 Drip，只有串并联箱体才另有 Scattering。'
  });
  group('reverb', '弹簧长度与尾音密度', 96, {
    'Spring: Small Spring': '从小尺寸开始，在切分节奏上与 Medium 等响切换。先对齐 Time 比回弹间距，再调 Drip，避免把更明显的水滴声当成更长的衰减。',
    'Spring: Medium Spring': '作为小、大两款的中间参照，交替弹闷弦和长音。闷弦听 Size 对回弹间距的影响，长音停下后再比 Time 决定的尾长。',
    'Spring: Large Spring': '与 Small 保持相同 Time 和 Dwell，比较短音后能否听出间隔更大的回弹。若只想拖长尾音，单独增加 Time 即可。',
    'Spring: Lush Spring': '与 Large 对照时，先匹配 Size 再查 Number of Springs。逐步减少弹簧数量，听尾音的密度变化，别把厚度和持续时间混在一起。'
  });
  group('reverb', '板式尺寸与密度', 96, {
    'Plate: Small Plate': '用短闷音与 Large 等响比较，先对齐 Time，再听拨片后最初的金属飞溅。板式没有房间的 Early Level，可用 Dispersion 分离起音色散的影响。',
    'Plate: Medium Plate': '与小板和大板匹配尾长后，试听两颗间隔很近的断奏。若想让独立反射更快连起来，增加 Plate Diffusion，保留原来的 Size。',
    'Plate: Large Plate': '用一次强拨与 Small 等响对照，听开头的反射间隔和后段颗粒。把 Size 缩小而不动 Time，判断喜欢的是大板的空间感还是长衰减。'
  });
  group('reverb', '录音室板式色彩', 96, {
    'Plate: London Plate': '作为录音室板式的参照，同一和弦先听单声道，再用耳机与 Gold 对照。改变 Pickup Spacing 只比较左右宽度，起音飞溅另看 Dispersion。',
    'Plate: Gold Plate': '与 London 同尾长、等响，弹高音泛音后立刻止音。先听起音，再单独比较高频尾巴消退的速度，分开判断色散与 High Freq Time。',
    'Plate: Sun Plate': '用带明显拨片声的单音对照 Gold，先把 Dispersion 归零再恢复。若差别主要出现在第一下，优先考虑色散，持续的亮度则检查湿声 EQ。',
    'Plate: Vocal Plate': '用一条有停顿的主旋律与 London 对照。先匹配 Predelay 看起音能否穿出来，再调 Plate Diffusion，听句尾何时铺成连续背景。'
  });
  group('reverb', '回声与混响的组合', 95, {
    'Echo: Echo Hall': '与 Echo Room 同步到相同拍速，匹配回声电平后只听两次重复之间的厅堂尾音。将 Pre-Delay Tap 置于 Input，可让混响先起、回声随后单独出现。',
    'Echo: Echo Room': '对照 Echo Hall，先将 Pre-Delay Mix 降到零，听短音后房间反射的距离。再恢复回声，判断拍点之间给下一次拨弦留了多少空间。',
    'Echo: Echo Plate': '用作 Echo Pitch Plate 的对照。保留同一拍速与预延时反馈，弹一个低音，先辨认重复拍点，再听板声上方是否还有额外音程。',
    'Echo: Echo Pitch Plate': '与 Echo Plate 相比，重点是移调成分。先保持 Pitch Feedback 为零，把 Pitch Mix 从零调回原值，听新音高何时进入板式尾声。',
    'Echo: Fields Of Pyrite': '用前四款作参照，先将 Pre-Delay Mix 推到 100% 单听离散回声，再退回原值。这样能判断节奏变化来自预延时，还是混响尾巴的起伏。'
  });
  group('reverb', '回声室大小与纵深', 94, {
    'Chamber: Small Chamber': '以小回声室为近距离参照，与 Medium 使用同一个短击。先把额外 Predelay 归零，听干声后第一团反射隔了多久，再检查 Size。',
    'Chamber: Medium Chamber': '在 Small 和 Large 之间比较时，先把三者 Time 调成相同。连续弹几个八分音符，听哪些早期反射与下一次拨弦重合。',
    'Chamber: Large Chamber': '与 Small 匹配 Predelay，比较早期反射的疏密。增大 Size 本身也会延后混响起点，因此先听首批反射，再听尾音长度。',
    'Chamber: Deep Chamber': '和 Large 等响比较，先把 Size 对齐，再调低 Late Level 单听早期反射。恢复尾声后若纵深才拉开，重点检查早、晚反射比例。'
  });
  group('reverb', '房间尺寸与距离', 94, {
    'Room: Ambience': '作为近拾声的轻量空间参照，和 Small Room 等响切换。把 Late Level 暂时降低，只听拨弦周围的短反射，再决定需要留多少尾音。',
    'Room: Small Room': '与 Medium 匹配 Predelay，用十六分闷音听反射是否紧贴拨片。想让空间保持紧凑又让音头突出，可小幅加 Predelay，保留 Size。',
    'Room: Medium Room': '先与 Small、Large 对齐 Time 和湿声响度，再听相同的鼓点或拍弦。重点听第一团反射出现多早，避免仅凭尾长判断房间大小。',
    'Room: Large Room': '与 Huge 对照时，先将额外 Predelay 归零，再听首批反射何时出现。若喜欢当前的间距但尾音盖住下一句，缩短 Time 并保持 Size。',
    'Room: Huge Room': '与 Large 匹配衰减时长，单击闷弦后听反射有没有分成独立颗粒。大 Size 会拉开反射间隔，想保留尺度又更平滑可提高 Echo Density。',
    'Room: Hallway': '把 Large Room 当作常规房间参照，先压低尾音，听早期反射是成团还是逐个返回。再降低 Early Diffusion，检查能否听清连续的反射。'
  });
  group('reverb', '房间材质与录音室', 95, {
    'Room: Large Tiled Room': '和 Wooden 匹配 Size、Time 及响度，弹一段带拨片刮弦的短句。听刚反射回来的亮度，再听高频能留几拍，分开判断湿声 EQ 和分频衰减。',
    'Room: Large Wooden Room': '与 Tiled 比较时，先匹配 High Freq Time，再把 Late Level 拉低。若明暗差异仍留在第一批反射里，继续检查 High Cut 与中高频 EQ。',
    'Room: Recording Studio A': '与 Studio C 等响切换，降低 Late Level，用一声拍弦比较早期反射到达时间。再对齐 Predelay，判断差别有多少来自 Size。',
    'Room: Recording Studio C': '和 Studio A 对齐早期反射响度，改用一个持续和弦后突然止音。听尾音聚拢的速度，再对比 Wall Diffusion 与 Echo Density。',
    'Room: Studio': '作为 A、C 两款的录音室参照，先单听早期反射，再用耳机调整 Mic Spacing。若合成单声道后差异变小，选型时优先考虑实际播放方式。',
    'Room: Drum Room': '与 Studio 用同一段强拍对照，降低尾音后听每次拍弦能否一颗颗分开。增加 Early Diffusion 会模糊前几下反射，可检查冲击力是否随之变化。'
  });
  group('reverb', '厅堂尺寸、宽度与纵深', 95, {
    'Hall: Small Hall': '用同一段快速分解和弦对照 Medium，先匹配 Time。若拨弦更贴近反射，再对照 Size 和 Predelay，看空间起点受哪一项影响。',
    'Hall: Medium Hall': '把 Small 和 Large 都调到相同湿声响度，轮流播放一段有空拍的旋律。用 Early Level 比第一团反射，再用 Late Level 比句尾的余韵。',
    'Hall: Large Hall': '用作 Deep 和 Wide 两款的参照，先关掉额外预延时，弹一次短和弦。分别记住反射出现的时刻和左右展开程度，再逐一切换。',
    'Hall: Large Deep Hall': '与 Large Hall 先对齐 Size 和 Time，比较 Predelay 与早晚反射比例。用同一干声等响切换，听深度感来自起音留白还是尾声比重。',
    'Hall: Wide Hall': '用耳机和 Large Hall 对照，压低尾声后改变 Mic Spacing，听早期反射的左右间距。再恢复尾声、收窄 Stereo Spread，分辨整体宽度。',
    'Hall: Chorus Hall': '与普通 Large Hall 同尾长比较一个不揉弦的长音。把 Mod Depth 暂时归零，若尾音不再摇晃，就能把合唱感和空间宽度分开。'
  });

  group('megatap', '抽头随机性与扫动', 59, {
    'Creaky': '短击后对照 Deceptions 的 Graph，先听回声之间的间隔。把 Time Randomize 暂时归零，检查不规则感是否随时间散布一起消失。',
    'Deceptions': '保持原来的时间分布，与 Creaky 等响切换。单独减少 Amplitude Randomize，比较错落感究竟来自忽强忽弱还是拍点本身。',
    'Lazer Zaps': '与 Creaky 比较短音后的扫动方向，先看 Graph 上哪一端的拍点最密。临时反转间距由疏到密的趋势，听扫动是否也反向。'
  });
  group('multitap', '清音加厚与扩散', 65, {
    '1210': '与 MD Chorus 比较干净的开放和弦，先缩窄 Master Pan，再恢复立体声。听变厚的部分留在中央，还是主要靠左右分离。',
    'MD Chorus': '与 Quad Chorus 先对齐响度和 Master Time，听一个不揉弦的长音。逐步收低调制深度，判断波动与固定短延时各占多少。',
    'Quad Chorus': '和 MD Chorus 同时使用清音双音，逐路试听四个抽头。检查各路时间、声像与调制速度，听哪一路加入后拍频最清楚。',
    'Aerosol': '拿 Mono Diffuser 作单声道参照，先弹断奏再持续一个和弦。若主要差别在音头，确认当前算法有 Diffusion Mix 后，调低它复听。',
    'Mono Diffuser': '先与 Aerosol 等响合成单声道，听密集反射是否仍能包住起音。核对 Algorithm，若为 Diffusor，可用 Master Feedback 改变密度建立的速度。'
  });
  group('multitap', '频带、共振与调制', 67, {
    'Comb Filter Delay': '将 Master Comb Depth 调到略高于零，用延音听多个梳状共振峰。轻微改变 Comb Filter Time，对照 Band 版单个带通中心的移动。',
    'Filtered Mod Band Delay': '与 Rhythmic Bands 保持相同拍速，弹一个长和弦。先将 Filter LFO Depth 暂时归零，听重复的音色是否还会连续变化。',
    'Rhythmic Bands': '对照 Filtered Mod Band Delay，用断奏听每拍突出的频带。先看各路 Frequency，再只改变一路，找出负责高频重音的抽头。',
    'Ya-Ya Delay': '与梳状滤波版等响对比，弹连续同音，听元音感是否随拍点改变。检查 Master 页的 Algorithm，再辨别滤波在动还是不同抽头交替发声。',
    'Pealing Bells': '用高把位泛音和普通实音分别触发，与 Comb Filter Delay 比较铃声余韵。逐路静音抽头，分清共振来自单路处理还是多路叠加。'
  });
  group('multitap', '旋律短句与回声路线', 66, {
    'Shadows Taps': '拿一条干净单音旋律和 Stereo Shadows 比，先把两款都收窄到中央。比较首轮拍点的时间与强弱，排除左右声像的干扰。',
    'Stereo Shadows': '恢复双声道后与 Shadows Taps 等响对照，单击闷弦，按返回顺序核对 Pan 1–4。留意居中的主旋律与两侧回声是否分开。',
    'Dub Echo': '与 Shadows Taps 比较时，先只让最后一个音进入回声，再把 Input Gain 降到零。听后续几轮音量与明暗怎样变化，决定句尾要留几拍。',
    'Centaurus X-3': '和 Stereo Shadows 同样只弹一个音，分别记录最早与最晚返回的抽头。对照 Level 和 Pan，辨认重音是在中央还是两侧。'
  });
  group('multitap', '多抽头空间层次', 65, {
    'Kilimanjaro': '与 Matterhorn 同响度，先检查 Algorithm，再将 Master Time 减半。听原本独立的回声是仍可数拍，还是已经连成空间背景。',
    'Matterhorn': '与 Kilimanjaro 对齐最晚的拍点，停掉反馈，只听首轮。各路逐个恢复时，留意哪个抽头改变了和弦尾部的重心。',
    'Camera Obscura': '用相同短击对照 Strange Things，先比首轮回声的明暗，再比后几轮。若差别从第一声就出现，先检查湿声 EQ。',
    'Strange Things': '与 Camera Obscura 交替播放持续音，先看两者有哪些调制参数。逐项减小非零深度，找出让回声音色持续变化的部分。'
  });

  group('plex', '竖琴式回声与颗粒', 90, {
    'Bronze Harps': '与 Gold Harps 匹配响度，连续弹两个高音泛音。先听每颗回声的起音，再对照 High Cut，判断明暗差异是否贯穿整段尾声。',
    'Gold Harps': '与 Bronze 用同一段分解和弦，先对齐高切，再比较每个音后面返回的音高。若有独立 Pitch Shift，逐路核对哪些音程组成了和声。',
    'Granular Echoes': '对照两款 Harps，用不揉弦的单音听颗粒交界。若当前算法提供 Granule Length，逐渐加长，比较片段融合前后的顺滑度。',
    'Gnome Shifter': '和 Granular Echoes 同样只发一颗音，依次听第一层音程和后续累积的音高。先查各路 Shift，再调低 Master Pitch 分离移调层。'
  });
  group('plex', 'Shimmer 移调层次', 90, {
    'Econo Shimmer': '以这款作基准，用一颗低音和 2 号等响对照。先看 Number of Delays 与移调参数，听第一个高音层在原音后隔多久浮现。',
    'Econo Shimmer 2': '与第一款匹配尾长，再把湿声合成单声道。若高音层仍有差异，比较高切与移调强度，避免仅凭 Econo 名称推断运算占用。',
    'Celestial Shimmer': '用慢起音和弦对照 Golden Shimmer，听高八度是紧随原音还是逐层累积。先对齐 Pre-Delay，再比较主音停下后的高音比例。',
    'Golden Shimmer': '和 Celestial 匹配衰减时间，分别弹一个根音和一个大三和弦。听移调层是否掩盖三音，调低湿声后再选适合伴奏的一款。',
    'Gritty Shimmer': '与 Econo 同响度，先听低音断奏后移调层的颗粒，再换成持续音。若只在前沿明显，优先检查片段方向与输入扩散。'
  });
  group('plex', 'Shimmer 高低音域', 90, {
    'Helium Shimmer': '与 Subtone 匹配湿声响度，弹一颗低音并逐个核对移调声部。先听上方出现的音程，再降 High Cut，避免把高频亮度当成音高。',
    'Subtone Shimmer': '用同一高音旋律对照 Helium，听下方有没有独立的低音声部。查看 Pitch Shift 的正负，再提高 Low Cut，判断低音与原音如何叠合。'
  });
  group('plex', '渐强与持续空间', 89, {
    'Delay Swell': '对照 Ambient Depths，强拨后马上闷住，再改成长按。缩短 Attack Time 比较第一下回声是否提前露出，区分包络渐强与纯预延时。',
    'Ambient Depths': '与 Delay Swell 配平尾声响度，暂时把 Pre-Delay 归零。听第一团反射是否仍慢慢浮现，再检查输入包络和扩散。',
    'Melting Delays': '用切分短音与 Mod Wash 对照，数前几颗清楚的回声。降低 Diffusion 后再数一次，判断拍点消融的速度是否受交叉反馈控制。',
    'Mod Wash': '与 Melting Delays 保持同一尾长，弹持续和弦，先把时间调制深度归零。听原有的漂动是否消失，再恢复深度比较宽度。',
    'Plex Tape Echoes': '与 Melting Delays 等响比较每一轮回声的高频。可用矩阵 High Cut 调暗后续重复，想用专门的 Motor Speed 控制带速则选 Multitap 的 Quad Tape。'
  });
  group('plex', 'Plex 长尾纹理', 89, {
    'Occult Verb 1': '与 2 号对齐湿声响度和 Decay Time，拍弦后只听最初半秒。记录反射由颗粒变成一片的时刻，判断哪款更能保留起音。',
    'Occult Verb 2': '沿用 1 号的干声，改弹持续和弦再突然止音。对比尾巴里的调制起伏和明暗，先核对高低切，再决定是否需要缩短衰减。',
    'Ganymede': '和 The Cytherians 使用同一个低音和弦，换和弦时听上一次的根音残留。先调整 Low Cut，对比低频累积和整体尾长。',
    'The Cytherians': '对照 Ganymede，保持同一衰减时间，快速交替弹两个不同的和弦。先收窄 Stereo Spread，听左右展开对和声辨识度的影响。',
    'Sirocco': '拿 Occult Verb 1 作参照，用单音长停顿听尾声中的明暗起伏。检查 Filter 页的 LFO Rate 和 Mod Frequency，辨别是否有周期扫频。'
  });
  group('plex', '碎片与特殊运动', 89, {
    'Sample/Hold Delay': '用持续单音对照 Critters，先听变化是逐级跳动还是连续滑动。检查 LFO 波形和速率，另将 Stack/Hold 关闭以排除冻结尾音的影响。',
    'Critters': '和 Sample/Hold 同样只弹一次闷音，听细碎变化是否每轮都出现在同一拍。缩短矩阵时间后复听，可辨认哪些变化跟随延时节奏。',
    'Cacophonizer': '与 Intrigue 等响比较，先弹根音，再加入三音和五音。若只在和弦时出现明显冲突，优先核对移调声部和每路电平。',
    'Intrigue': '对照 Cacophonizer，把同一颗短音重复三次，比较每次回声的音高和位置。先排除持续调制，再听固定的声部排列。',
    'Scintillation': '与 Critters 对照，先用高音泛音触发，再用低音闷弦触发。逐渐收低高切，听点状细节来自高频突出还是抽头之间的空隙。'
  });

  group('flanger', '摇滚节奏中的镶边', 49, {
    'Cuda Flange': '用连续闷音与 Count of Flanging 等响切换，比较扫到最尖锐位置时哪一拍被强调。先对齐 Rate，再看两款的 Feedback 与时间边界。',
    'Count of Flanging': '以 Cuda 为参照，弹低弦密集切分，听低音是否随扫动明显起伏。单独改变 Bass Focus，检查节奏的厚度能否稳定下来。',
    'Spirit Flange': '与 Hemisflange 交替播放高音分解和弦，听扫过泛音时哪颗音突出。保持 Rate，核对最短延时，越短时共振位置越高。',
    'Hemisflange': '用整组开放和弦与 Spirit 对比，听高低音是否同时被扫薄。试降 Depth 收窄范围，再听原来的和声厚度能否保留。',
    'Starship Flanger': '和 Cuda 对照时改用长延音，计时走完一个扫频周期需要多久。再匹配 Rate，听峰值的停留时间是否仍有区别。'
  });
  group('flanger', '宽声场与机架镶边', 50, {
    'Scion Stereo Flange': '与 Stereo Jet 用相同的单声道输入，先听左右共振峰错开多久。把 LFO Phase 设为 0°，比较仍留在声场两侧的部分。',
    'Stereo Jet': '与 Scion 等响比较一段失真长和弦。先保留原来的左右相位，逐步降低 Feedback，分辨喷射共振和宽度。',
    '80’s Rack Flanger': '与 Stereo Jet 同速比较琴桥拾音器清音，先收拢 Stereo Spread，再降低反馈。听合成单声道后是否还能保留轻微的合唱感。',
    'Pop Flanger': '用带切分的清音与机架款交替播放，先把 Mix 配平。降低湿声后再听拨片和低弦是否清楚，判断哪款更适合密集编曲。'
  });
  group('flanger', '共振音高与音色', 50, {
    'Harmonoflange': '用一颗高音泛音对照 Melodic，保持同样扫速。先听共振经过基音上方各泛音时的强弱，再调低 Feedback 检查哪些峰值退下。',
    'Melodic Flange': '与 Harmonoflange 比较时，先固定 Manual，再从低到高弹半音阶。听哪个音与梳状共振碰在一起，随后恢复 Depth 试听旋律。',
    'Lofty Flange': '与 Tubular 使用同一条高把位长音，先核对最短延时。把 Depth 归零，转动 Manual，比较最高共振点出现在哪一段。',
    'Tubular': '对照 Vowel，用闷音听管状共鸣在止音后还能留多久。收低 Feedback 的绝对值，比较金属余响与单纯梳状滤波的差别。',
    'Vowel Flanger': '与 Tubular 同速等响，用单音模仿元音变化。试在相同的小反馈量下切换正负号，负反馈会改变共振分布，口型感也会变化。'
  });
  group('flanger', '连续扫频轨迹', 51, {
    'FAS Flanger': '用作自定义扫频的参照，与 Trippy 先对齐时间上下限，再保持低反馈。观察 Monitor，听整个周期停在高端和低端的时间比例。',
    'Trippy Flanger': '与 FAS 对齐速度和深度，比较扫频在拐点附近是停留还是突然折返。依次核对 LFO Type 和 VCO Response，分辨波形与控制曲线。'
  });

  group('reverb', '音乐厅与演出空间', 95, {
    'Hall: Concert Hall': '作为音乐厅参照，弹一段带休止的旋律，先把 Late Level 降低，听第一批反射。恢复后与 Symphony 等响切换，比较旋律停下时的包围感。',
    'Hall: Symphony Hall': '与 Concert 对齐 Time 和湿声响度，低音和弦接高音单线条。听低音残响是否压住旋律，再缩短 Low Freq Time 验证。',
    'Hall: Music Hall': '用清音分解和弦和 Concert 对照，先听相邻两颗音之间有没有空隙。暂时调低 Early Level，判断连贯感来自近处反射还是持续的尾声。',
    'Hall: Opera House': '以 Music Hall 为参照，弹带明显拨片声的短句，听起音是否先于空间声出现。对齐 Predelay 后复听，区分额外留白与厅堂本身的距离感。',
    'Hall: Mechanic’s Hall': '和 Concert 比较时只打一次弦，听早期反射向连续尾音过渡的时刻。先匹配 Early Diffusion，再检查后段的 Wall Diffusion。'
  });
  group('reverb', '教堂与大教堂', 94, {
    'Hall: North Church': '与 South 同响度播放一次闷弦，先把额外 Predelay 归零。降低 Late Level，比较第一组反射离干声有多远、左右展开多少。',
    'Hall: South Church': '沿用 North 的干声和尾长，将 Early Level 降低后听后半段。先比较尾音中是否还能数出独立反射，再核对 Echo Density。',
    'Hall: Nashville Church': '与 St. George’s 交替播放根音变化明显的和弦，听下一和弦开始时前一个低音是否还在。缩短 Low Freq Time 后复听。',
    'Hall: St. George’s Church': '与 Nashville 匹配 Time，交替拨低音空弦和高音泛音。观察高低音尾巴消失的先后，再比较分频点与高低两段衰减。',
    'Hall: St. Albans Cathedral': '对照 York Minster，先用短击听反射间距，再用持续音比尾长。把 Time 设为相同后，仍能听见的尺度差异可从 Size 和早期扩散查起。',
    'Hall: York Minster Cathedral': '与 St. Albans 同响度，弹一个高把位和弦后留足空拍。先比较尾部的亮度，再对齐 High Freq Time，检查高频是从开头就少还是消退更快。'
  });
  group('reverb', '特殊建筑反射', 95, {
    'Hall: Marble Hall': '用明亮断奏与 Asylum 比较，先把后段尾音压低，听近处反射是否尖锐。恢复尾音后检查高频衰减，材质名称本身不能确定滤波值。',
    'Hall: Asylum': '以 Marble 为对照，拍弦后听前几次反射是分开的还是连成一团。降低 Early Diffusion，比较最初几下回返的间隔。',
    'Hall: Tunnel': '与 Colosseum 等响切换，弹一颗短而响的闷音，数一数能分开的回声。再收窄 Mic Spacing，检查方向感是否来自早期反射宽度。',
    'Hall: Colosseum': '用 Tunnel 作参照，先把早期反射和尾声分开听。前者比较返回距离，后者比较反射由疏到密的速度，最后恢复原比例复听。'
  });
  group('reverb', '巨大空间的反射间距', 95, {
    'Huge: Gymnasium': '以一次拍弦和 Warehouse 对照，先听有无突出的一两次回声，再看 Size 与 Early Diffusion。把尾声调低，可避免长衰减盖住最初的反射。',
    'Huge: Warehouse': '与 Gymnasium 同响度重复低音切分，听上一拍的低频会不会拖到下一拍。先匹配 Low Freq Time，再比较早期反射强度。',
    'Huge: Stone Quarry': '对照 Cavern，在强音后留下整小节静默。先数分离的反射，再增加 Wall Diffusion，听反射多久才会融合成一片。',
    'Huge: Cavern': '和 Stone Quarry 对齐尾长，用单音听第一团反射的距离。固定 Size 再减小 Predelay，听哪些间距仍然保留。'
  });
  group('reverb', '巨大空间的高低频余韵', 94, {
    'Huge: Deep Space': '与 Ice Castle 和 Mausoleum 等响比较，分别拨一次高音泛音和低音空弦。记下哪个频段最后消失，再检查分频点两侧的时间比例。',
    'Huge: Ice Castle': '以 Deep Space 作参照，用亮音色弹高把位和弦。先对齐 High Cut，再比较 High Freq Time，区分一开始就亮与高频留得更久。',
    'Huge: Mausoleum': '和 Deep Space 对齐 Time，连续弹低音五度。先抬高 Low Cut，再还原并缩短 Low Freq Time，试听减少低频量和缩短低频尾音的区别。'
  });
  group('reverb', '云状空间的密度与起伏', 96, {
    'Cloud: Cirrocumulus': '与 Stratocumulus 匹配湿声响度，用清脆泛音听最初反射的颗粒。先降低输入扩散，再核对 Echo Density，分辨起音柔化和尾声密度。',
    'Cloud: Stratocumulus': '和 Cirrocumulus 使用同一个长音，听尾音有没有成周期的浮动。把 Mod Depth 暂时归零，判断调制与反射本身的区别。',
    'Cloud: Cumulonimbus': '和 Nimbostratus 同尾长比较低音和弦，听换根音时有没有残留。单独缩短低频衰减，检查厚度是否仍在。',
    'Cloud: Nimbostratus': '与 Cumulonimbus 先对齐低频衰减，再用音量渐强送入和弦。听空间铺满的速度，比较 Wall Diffusion 和输入扩散时间。'
  });
  group('reverb', '特效混响的音高与调制', 96, {
    'Sfx: Andromeda': '与 Gemini 对照，单独弹一个不揉弦的长音，先看 Pitch Mix 是否开启。把 Pitch Mix 暂时归零，听额外音高与连续起伏能否分开。',
    'Sfx: Gemini': '对照 Andromeda，检查两路 Voice Shift 和 Voice Balance。若有移调成分，分别偏向两端监听，判断哪一路会改变原和弦的性质。',
    'Sfx: Pegasus': '和 Aquarius 同响度播放高音泛音，先听尾音顶部的亮度。若有移调，调低 Pitch High Cut，再与整体 High Cut 比较受影响的声部。',
    'Sfx: Aquarius': '与 Pegasus 匹配尾长，用慢起音和弦听空间是否随时间摆动。保持原音高设置，只关 Mod Depth，辨认周期起伏的来源。',
    'Sfx: Centaurus': '与 Andromeda 等响比较持续单音，先听立体声，再合成单声道复听。若移动感减弱，比较调制的 LFO Phase 和整体宽度。'
  });
  group('reverb', '特效混响的颗粒与余韵', 95, {
    'Sfx: Pleiades': '与 Sagittarius 同尾长，拨一次高音就停，数一数能分开的反射。再提高 Echo Density，听尾部颗粒是否逐渐融合。',
    'Sfx: Sagittarius': '对照 Pleiades，先检查 Pre-Delay Mix 和 Feedback，听清晰拍点是否来自预延时。把额外回声混至零，再比较尾声本身的纹理。',
    'Sfx: Capricorn': '与 Ursa Major 匹配湿声响度，交替弹低音根音和高音旋律。先抬高低切，检查原先遮住旋律的是低频积累还是中频残响。',
    'Sfx: Ursa Major': '用 Capricorn 作参照，弹一个和弦后立刻闷住。先听背景完全消散要多久，再把 Time 调成相同，比较低音与高音尾巴的相对长度。'
  });
})();
