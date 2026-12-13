// Exact display names only. Comparisons are editorial audition exercises.
window.attachNotes = () => {
  'use strict';
  const catalog = new Map(window.ATLAS_PARTS.flatMap(p=>p.blocks).map(b=>[b.id,b]));
  function group(id, label, notes) {
    const b = catalog.get(id);
    for (const [name, difference] of Object.entries(notes)) {
      const m = b.models.find(x=>x.name===name);
      if (!m) continue;
      Object.assign(m,{compareGroup:label,difference});
    }
  }
  group('delay','磁带与 BBD',{
    'Lo-Fi Tape':'单声道磁带的低保真版本。用同一记亮和弦与 Mono Tape 比较，从第一声开始听毛边与高频损失。',
    'Worn Tape':'侧重旧磁带的频响衰减。和 Lo-Fi Tape 配平第一声，比较后几次重复中高频轮廓如何退去。',
    'Dual Head Tape':'起始设置使用两只回放磁头。先关小反馈，调第二磁头的时间比例，听一记短音形成两处节奏落点。',
    'Graphite Copy Delay':'以 Carbon Copy 为参照。固定第一次回声的响度，与 DM-Two 交替听高弦泛音在连续回送中消失的速度。'
  });
  group('delay','模拟与数字基础',{
    'Vintage Digital':'用降低位深来制造颗粒。让单音逐渐消失，比较 Digital Mono 清晰的弱尾音和这里的低电平粗糙感。'
  });
  group('delay','声像、滤波与扩散',{
    'Sweep Delay':'通过 LFO 扫动输出端带通滤波器。对比 Pan Delay，重点听亮暗扫动与左右移动的分别。',
    'Ambient Stereo':'扩散叠加宽声场。先和 Diffused Delay 比较重复边缘，再单声道回放，判断宽度与尾音密度各占多少。',
    'Zephyr':'Fractal 自有设计。先用短促泛音对照 Digital Stereo，再拉长反馈，判断更想保留拍点还是尾部纹理。',
    'Stereo Trem Delay':'LFO 3 只给湿声加颤音。单音拖长时，干声仍稳定，回声的音量周期起伏。',
    'Wandering Delays':'LFO 3 让湿声缓慢平移。和 Ping-Pong 比较，留意声像是连续游走还是随每次重复换边。',
    'Pan Delay':'较快的自动声像移动。给两侧相同监听音量，和 Wandering Delays 比较每拍内声像横移的次数。',
    'Surround Delay':'每次重复按 Rotation 指定的角度继续转动。先用正值、再用负值听移动方向，与固定左右交替的 Ping-Pong 对照。'
  });
  group('pitch','Detune 与 Chromatic',{
    'Dual Detune Delay':'相较普通 Dual Detune，每声部延时上限从 250 ms 扩至 2000 ms，并在移调后反馈。适合让微移调的音色按拍重复。',
    'Quad Chromatic Delay':'四路半音移调后再反馈，后续回声保持已移调的音程。对照 Dual Chromatic 的逐次累加效果。'
  });
  group('pitch','Diatonic 与 Whammy',{
    'Quad Diatonic Delay':'调内四声部移调后可反馈。用跨音阶级数的旋律，听旧音和声如何叠在下一拍，普通版没有这条反馈路径。',
    'Custom Shifter':'直接指定各输入音要去往的音高。若某一音需要偏离普通调内三度，只改该音在全局音阶表中的映射。',
    'Arpeggiator':'一条声部依次执行最多 16 步的调内移调。按住单音就能听出顺序，区别于多声部同时和声。'
  });
  group('pitch','移调与分频',{
    'Virtual Capo':'整组和弦一起移调。把它置于失真前、用全湿信号，再比较单音和开放和弦的跟踪，避免琴弦原声干扰判断。',
    'Octave Divider':'对单音作分频，得到低一和低两八度。先弹干净单音，再和能整体移调和弦的 Virtual Capo 比较音色与稳定性。',
    'Crystal Echoes':'把切片移调后送入回路。先听单个片段的接缝，再增加反馈听层层变调，和固定音程的普通延时对比。'
  });
  group('compressor','VCA 动态',{
    'Analog Compressor':'模拟软拐点的向下压缩。和 Analog Sustainer 交替弹重音与弱音，听强音被压住的过程。',
    'Analog Sustainer':'模拟软拐点的向上压缩。减弱琴上音量，留意尾音被托起时，弦噪是否也一起显露。',
    'Compander':'同时具备压缩和扩展。逐渐加重拨弦，在动态曲线上观察弱音与重音分别落在哪一段。',
    'Dynamics Processor':'同一控制可在向下压缩和向上扩展间转换。按同样力度交替弹两音，观察强弱差距缩小还是被拉开。'
  });
  group('compressor','单块与特殊压缩',{
    'Econo-Dyno-Comp':'Dynami-Comp 的低运算量版本。用相同延音和响度对照 Classic，再结合预设的 CPU 占用决定取舍。',
    'JFET Pedal Compressor':'原型把 JFET 放在运放反馈环。用轻重交替的单音对比录音室 1176 取向的 JFET Studio，听音头和尾音的比例。',
    'Rockguy Compressor':'源自 Rockman 压缩段。放在过载前，与 Dynami-Comp 匹配送入放大器的电平，听扫弦强弱是否仍清楚。',
    'Citrus Juicer':'取自 Orange Squeezer。用断奏接滑音，对照 Dynami-Comp Classic，听第二个音的回弹和延音。'
  });
  group('chorus','数字与模拟合唱',{
    'Digital Mono':'先做单声道基准。保持较慢 Rate 和相同 Mix，与 Analog Mono 对照高弦泛音的边缘。',
    'Digital Stereo':'以双声道听两侧调制，再合并成单声道。若变薄，先检查两侧相位和宽度。',
    'Analog Mono':'在单声道里比较干声和调制声的融合程度。与 Digital Mono 使用同一句高把位分解，听起音是否柔和。',
    'Analog Stereo':'与 Analog Mono 使用近似摆幅，先听耳机两侧的分离，再合并听中心是否稳固。',
    'Warm Stereo':'保留立体声的同时从偏暖的高频起调。与 Digital Stereo 对比高把位泛音，决定是否还需降低 High Cut。',
    '80’s Style':'从八十年代机架清音的方向起调。先用延音和弦和 Warm Stereo 比较，再加短延时，听拨片是否被遮住。',
    'Triangle Chorus':'以三角波来回扫动。与正弦式调制配平周期，长音上听两个折返点的速度变化。'
  });
  group('chorus','Dimension 与多声部',{
    '8-Voice Stereo':'以八声部叠加来增加密度。与 8-Voice Analog 听同一段和弦，再和四声部比较内声部清晰度。',
    'Stereo Tri-Chorus':'三合唱取向。长按分解和弦的最后一个音，听多路调制怎样叠在两侧，再对照 Dimension 的宽度。',
    'Dual Chorus':'左右各有独立的 Rate、Tempo 与 Depth。先设同步，再略微错开两侧速度，听声像是否随时间漂移。'
  });
  group('chorus','磁带与音高摆动',{
    'Tape Chorus':'磁带合唱起点。与 Tape Flanger 保持相近速度，逐步增加最短延时，听梳状扫动如何变成两层音。',
    'Tape Flanger':'从更贴近干声的短延时开始听扫动。用明亮扫弦对照 Tape Chorus 的失谐厚度。',
    'Vibrato':'把关注点放在音高摆动上。听纯湿声，再混回干声，区分一条线在摇摆与两条线互相拍频。'
  });
  group('chorus','经典模拟合唱',{
    'MX234':'以 MXR 模拟合唱为参照。和 MX134 Stereo 使用相似调制速度，听低弦清晰度，再比较左右变化。',
    'Small Copy':'Small Clone 取向。用单音长按对照 CE-2，先匹配速度，再听达到明显音高起伏需要多大 Depth。',
    'Japan CE-2 Bass':'从低音乐器的角度对照 CE-2。保持最低音延续，同时弹上方和弦，检查低频中心是否随调制摇摆。',
    'Rockguy':'Rockman 取向的合唱。让轻失真在前，比较它与 80’s Style 对双音厚度、立体声边缘的影响。',
    'MX134 Stereo':'立体声合唱取向。用宽和弦比较 MX234 的声像，再切回单声道确认主旋律是否仍在中央。'
  });
  group('gate','门限以下的处理',{
    'Classic Expander':'门限以下按 Ratio 逐渐衰减。把 Ratio 从 1 开始提高，找刚好能压静底噪又不吞掉尾音的位置。',
    'Modern Expander':'采用不同的包络检测。沿用 Classic Expander 的门限和比例，专听音符接近门限时是否出现不自然的起伏。',
    'Classic Gate':'关门后按 Attenuation 指定衰减量。先用短闷音定门限，再用长音找出不会过早关门的 Release。',
    'Modern Gate':'起音听起来较慢，能做渐入效果。先对照 Classic Gate 的短音，再拉长 Attack 试听拨片尖峰消失的过程。'
  });
  group('nam','捕获链路',{
    'Amp Head':'文件标为箱头时，通常在后面补一个 Cab。保持捕获不变换箱体，分清失真来自哪里、亮度来自哪里。',
    'Amp+Cab':'捕获已包括箱体时，先旁通后接的 Cab，听重复过滤是否把高频削得过多。',
    'Full-Rig':'先核对作者列出的整条链路。相较 Amp+Cab，可能还含前置推动等设备，先旁通自己的驱动块再判断增益。',
    'Pedal':'先接在同一干净 Amp 前，与 Drive 互换并对齐送入 Amp 的响度。单独直听通常缺少后续音箱的滤波。',
    'Other':'标签没有指定固定链路。先读 Gear 和 Comments 判断捕获边界，再用同一段干轨比较是否需要另加 Cab。'
  });
  group('ir','两个脉冲响应的连接',{
    'Parallel':'两路吃到相同输入，再混合输出。把一路从静音慢慢推上，注意相位抵消引起的低频变薄。',
    'Series':'第二路接收第一路滤波后的信号。试一只箱体接一个空间 IR，听两者叠加的频响，与并联混入房间声比较。'
  });
  group('tonematch','采集时序',{
    'Live':'参考和本地同步采集。把同一次演奏分送两边，可减小音区、音符和手劲不同造成的误差。',
    'Off-Line':'参考和本地分开采集。已有录音时尽量选独奏的干净片段，并用接近的音区与奏法重弹，避免把其他声部也学进去。'
  });
  group('in','输入路径',{
    'Input 1':'吉他从前面板直入时先选这一块。若要从电脑重放干轨，核对 Input 1 Source 和 USB 5/6 的设置。',
    'Input 2':'可让另一把乐器拥有独立处理链。先单独监听 2，再与 1 合并，便于分清两路的噪声来源。',
    'Input 3':'用作外设返回时，和 Output 3 配成一条回路。先旁通外设比较返回电平，再接入主链。',
    'Input 4':'第二条独立返回的选择。若 3 和 4 都在用，逐条静音检查外设接线与声道归属。',
    'Input USB':'专用 USB 7/8 入口，可让伴奏走独立支路。让电脑干轨替代前面板吉他时，另查 Input 1 Source。'
  });
  group('out','输出路径',{
    'Output 1':'主混音可同时送物理输出 1 与电脑录音的 USB 1/2。先用它确认带箱体的完整声音。',
    'Output 2':'独立的第二组物理输出，同时送 USB 3/4。录制另一版音色时检查它有没有重复主链。',
    'Output 3':'适合在链中间送往外设。与 Input 3 成对检查，比较外设旁通时的来回电平。',
    'Output 4':'另一组独立物理发送。若 3 已用于外设，可单独从 Cab 前取信号送实体后级和吉他箱。'
  });
  group('ring','和频与差频',{
    'Classic':'两种边带同时出现。输入单个持续音，缓慢升高载波频率，听上下两组分量分开。',
    'SSB Upper':'只取上边带。以固定赫兹量上移，与 Pitch 的固定半音移调比较，在不同把位会听到不同音程。',
    'SSB Lower':'只取下边带。用较高的单音和较低的载波，与 Upper 对照向下平移的感觉。'
  });
  group('volume','音量控制方式',{
    'Volume':'手控或踏板决定音量轨迹。放在 Amp 前能改变前级推动量，放在 Amp 后主要改变响度。',
    'Auto-Swell':'由每次弹奏触发渐入。先比较两次拨弦之间长、短留白的差别，再决定需要多快复位。'
  });
  group('enhancer','立体声展开方式',{
    'Modern Enhancer':'利用频段分离增强宽度。提高 Low Cut 让低音保留在中心，适合需要兼顾单声道的场合。',
    'Classic Enhancer':'Width 让右声道延后 0–20 ms。立体声很宽时要合并试听，排查时间差产生的梳状滤波。',
    'Stereoizer':'用多组高阶滤波器展宽。与 Classic 配平宽度，比较瞬态是否偏向某侧，并复查单声道音色。'
  });
  group('dnd','随力度变化的频段',{
    'Flat':'先用平坦设置比较轻拨与重拨，再换分频段的预设，分开判断失真总量和失真集中的频段。',
    'Dynamic Mid Boost':'重拨时突出中频。用双音和单音交替测试，注意这个模块图上的谷形反而表示中频增强。',
    'Dynamic Mid Cut':'重拨时收起中段，图上的峰对应中频削减。听轻扫的和弦是否仍保持厚度。',
    'Dynamic Presence Boost':'着重听强音时的拨片亮边。与 Mid Boost 比较，是要更明显的起音还是更突出的旋律主体。',
    'Dynamic Presence Cut':'重音时收敛高频边缘。对照静态高架衰减，留意轻拨时是否还保留泛音。',
    'Dynamic Depth Boost':'强音时强调低频份量。用低弦闷音接高把位双音，判断是否开始掩盖下一拍。',
    'Dynamic Depth Cut':'重拨时收束低端。和放在失真前的固定低切对比，听轻拨时保留下来的低弦基音。'
  });
  group('peq','峰值、搁架与截止',{
    'Peaking':'五个频带都可选。以中心频率为焦点增减，先升高 Q 找刺耳点，再降回合适的宽度。',
    'Peaking 2':'五个频带都可选。把 Q 降低再与 Peaking 同频同增益切换，比较宽曲线影响两侧的范围。',
    'Shelving':'第 1、2、4、5 段可选。让转折点外的一整端形成平台，和仅改变中心周围的 Peaking 比较。',
    'Shelving 2':'第 1、2、4、5 段可选。转折附近有被动 EQ 式过冲，用同一频率与普通搁架对照。',
    'Blocking':'只在两端。第 1 段让高频通过，第 5 段让低频通过，Gain 改为每倍频程 6–36 dB 的斜率。'
  });
  group('filter','频带和相位',{
    'All-Pass':'主要旋转相位，单独听可能不明显。并联一条等响干声再调级数，听抵消的频段。',
    'Band-Pass':'只让中心附近通过。录一段宽频和弦，提高 Q 使音色接近窄带电话声。',
    'Notch':'抑制中心附近的频率。和 Band-Pass 对照时，一个挖掉目标区域，一个把它单独留下。',
    'High-Pass':'保留高于截止点的部分。逐步抬高起点消除低频轰鸣，直到低弦开始变薄再稍微退回。',
    'Low-Pass':'保留低于截止点的部分。先下调滤掉毛刺，再和 High-Shelf 比较更高频率是持续衰减还是稳定在平台。',
    'Null':'不改变滤波频响。适合只调电平、声像或极性，作为比较其他滤波模式的基准。'
  });
  group('filter','动态扫频与共振',{
    'Auto-Wah':'用稳定节奏听周期性开合，刻意改变拨弦力度，再对比随包络变化的 Touch-Wah。',
    'Envelope Filter':'轻、重交替让输入包络改变扫动幅度。用短音找触发点，再用长音听回落。',
    'Ladder Filter':'保持频率不动，逐步增加共振，听截止点附近的峰。需要用拨弦自动扫动时对照 Touch-Ladder。',
    'Touch-Ladder':'保留梯形滤波的共振性，让触弦驱动扫动。固定音高，改变力度比较开合范围。',
    'Touch-Wah':'每次触弦驱动哇音。把节拍错开弹，听开口跟着手上的重音而走，与 Auto-Wah 比较。'
  });
  group('filter','梳状滤波',{
    'Feedforward Comb':'原信号与延迟副本相加产生周期峰谷。微调延时，听一串凹口的间距一起改变。',
    'Feedback Comb':'再把一部分输出送回。与前馈型比较，听短音之后留出的共振尾音，先从小反馈量试起。'
  });
  group('filter','曲线形状',{
    'High-Shelf':'以转折点以上为主调整亮度。削一点后仍想保留最上端空气感时，可与 Low-Pass 对照。',
    'Low-Shelf':'转折点以下整体增减，能保留低音基底。与 High-Pass 比较，听最低音的基音还剩多少。',
    'High-Shelf 2':'带模拟搁架的过冲。把 Q 设在 0.5–0.707 附近，与普通高架比较亮度和上中频的关系。',
    'Low-Shelf 2':'带模拟搁架的过冲。提升低端时同时听转折点附近的低中频，和普通 Low-Shelf 对照。',
    'Peaking':'围绕单一中心频率作增减。固定 Gain，再提高 Q，听受影响的音区如何收窄。',
    'Peaking 2':'和普通 Peaking 使用相同的低 Q 及增益，比较宽曲线对相邻音区的影响。',
    'Tilt EQ':'围绕支点同时向相反方向改变两端。若只想改高频并保留原有低频，可改用高架。'
  });
  for (const layout of ['10 Band','8 Band','7 Band','5 Band','10 Band 2/3 Oct']) {
    const short = layout.includes('Oct');
    const step = short ? '十段以 2/3 倍频程排列' : layout.split(' ')[0]+' 段布局';
    group('geq',layout+' · 带宽响应',{
      [layout+(short?' Const Q':' Constant Q')]:step+'，调节增减量时带宽保持不变。先小幅提升中间一段，再加大增益，对比相邻两段的覆盖。',
      [layout+(short?' Var Q':' Variable Q')]:step+'，小幅调节时带宽更宽，增减量加大时更集中。轻削中频时最容易和恒定 Q 区分。'
    });
  }
  group('geq','音调网络与机架均衡',{
    '5 Band Passive':'低、中低、中、中高、高分成五段。和四段版对照，听独立中频能否给主音留出空间。',
    '4 Band Passive':'用中低和中高分开处理主体与存在感。和三段版相比，可以同时减厚重感并加一点咬劲。',
    '3 Band Passive':'低、中、高三段。先用大幅度调整听各段过渡处的变化，再与 Console 版比较。',
    '3 Band Console':'三段调音台取向。与 Passive 使用相似的低高两端提升，对照中频交界的轮廓。',
    '5 Band Mark':'Mesa Mark 式五段布局。先只降低中间一段，再决定是否还需要抬高两端，注意配平响度。',
    '4 Band JMPre-1':'以 Marshall JMP-1 为参照。和普通四段被动 EQ 交替使用，先比较最上面两段对拨片的影响。'
  });
  group('geq','七段踏板',{
    '7 Band Pedal':'GE-7 的吉他频点。先在琴弦存在感区域轻推一段，再比较贝斯版的频点如何分布。',
    '7 Band Bass Pedal':'GE-7B 的贝斯频点。使用最低弦持续音，按面板频率找基音与低次泛音，不照搬吉他版的滑块位置。'
  });
};
