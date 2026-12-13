// Separate listening exercises from the documented definition, range and scope.
window.attachGuides = () => {
  'use strict';
  const tips = {
    amp:[
      ['Gain / Input Drive|Master Volume / Channel MV|Global MV|Level','固定箱体，先升 Gain 听前级颗粒，再回收 Gain、推 Master 听后级压缩。有第二只主音量时，Channel MV 和 Global MV 共同决定后级驱动。每次仅用 Level 补偿响度。'],
      ['EQ Location|Input EQ Frequency|Input EQ Q|Input EQ Gain','先轻推同一段中频。把图示 EQ 放在 INPUT、PRE P.A. 和 OUTPUT，比较推动整台放大器、只推动后级和最后修饰音色的差别。Input EQ 另有自己的频率、带宽和增益。'],
      ['Presence / P.A. Presence|Preamp Presence|Treble','先降低前级增益，再推回常用位置。留意前级高频对削波颗粒的影响，再用后级 Presence 整理亮度。可见控制依型号而异。'],
      ['Normal Drive / Gain|Treble Drive / Bright Drive','Jumped 机型可先听单独的 Normal，再慢慢加亮通道。每次配平输出，区分高频增加和总增益提高。'],
      ['Supply Sag|B+ Time Constant|Speaker Drive','同一记闷音接一个长音，先听电源下陷及恢复速度，再单独改变扬声器驱动。两者产生非线性的环节不同。']
    ],
    cab:[
      ['Position|Distance|Auto Align|Mic Distance / Delay','DynaCab 的 Position 由中心移向边缘，Distance 改变 0–24 cm 的拾音距离。关掉 Auto Align 后，距离还会带来时差。另用 Align 页的 Delay 检查多路相消。'],
      ['Mic Type|Position|Proximity|Proximity Freq','先保持一支麦克风的位置不动再换型号。Legacy 的 Proximity 单独模拟近讲低频，不能把它当作 DynaCab 的位置旋钮。']
    ],
    delay:[
      ['Time|Tempo|Feedback|Master Feedback','先关 Tempo 同步，调 Time 让第一声落在空拍，再用反馈决定重复次数。有多个回路时注意总反馈与分路反馈会共同生效。'],
      ['Motor Speed|Head 2 Ratio|Head 2 Level','先把第二磁头调小。改变带速听整个间隔缩放，再补回第二磁头，通过 Ratio 调出交错的拍点。'],
      ['Compander|Compander Time|Compander Threshold','用一段有停顿的乐句，先开关压扩器，再单独调门限和响应时间。听回声末尾的底噪何时退下、退得多快。'],
      ['Repeat Stack/Hold|Stack Feedback|Hold Feedback','先录入一个短和弦。比较允许新声叠入和维持已有循环的状态，再分别设置两种状态下的衰减。']
    ],
    reverb:[
      ['Predelay|Time|Size','用一个短和弦分三次听。Predelay 改变干声与空间起点的间隔，Size 改变空间尺度，Time 决定尾音延续多久。'],
      ['Early Level|Late Level|Late Input Mix','先只听早期反射，再混入晚期尾音。最后动 Late Input Mix，听进入尾音的信号构成如何影响起势。'],
      ['Low Freq Time|High Freq Time|Crossover Frequency|High Cut','固定基础衰减时长。用分频点上下的时间比例改变尾音逐渐变暗的速度，再用 High Cut 处理从一开始就过亮的问题。']
    ],
    compressor:[
      ['Detector Type|Attack Time|Release Time|Look-Ahead Time','先匹配压缩量，用 Peak 和 RMS 比较检测目标，再调 Attack 保留拨片。支持时可用 Look-Ahead 提前捕捉瞬态，注意额外延迟。'],
      ['Threshold|Ratio|Knee Type|Auto Makeup','先确定哪些音需要被压，再调超过门限后的压缩比例。Knee 改变门限附近的过渡。关自动补偿后手动配平，避免把更响误听成更好。']
    ],
    gate:[
      ['Threshold|Ratio|Attenuation|Detector Type','Expander 用 Ratio 渐进衰减，Gate 用 Attenuation 决定关门后压低多少。先选模式，再用同一段长音调整门限。'],
      ['Attack|Hold|Release','Attack 影响开门起音，Hold 让门多保持一会，Release 控制之后收尾的速度。先用闷音找节奏，再以长音确认没有截尾。']
    ],
    mbc:[['Low/Mid Crossover Frequency|Mid/High Crossover Frequency|Crossover Slope','两处分频点划出低、中、高三段。先定频段边界，再比较 12 和 24 dB/oct 的重叠，最后才对问题频段调压缩。']],
    pitch:[
      ['Pitch Tracking|Tracking|Tracking Mode|Detector Source','先分清是为单音或和弦优化、微调算法切片，还是更换检测信号。移调前后用一段低音滑弦和一个完整和弦分别检查。'],
      ['Splice 1 Time|Splice 1 Tempo|Splice 2 Time|Splice 2 Tempo','Crystal Echoes 的切片可分别设时长或按拍同步。先对齐两路，再只错开第二路的长度，听颗粒交替出现。']
    ],
    drive:[['Drive / Gain / Distortion / Sustain|Tone|Level','先将后接 Amp 调到刚好将破未破。低 Drive、高 Level 主要推动放大器，反过来则更容易听见单块本身的削波。比较时在链尾配平响度。']],
    chorus:[['Rate|Tempo|Depth|Number of Voices','先用少量声部听 Rate 的快慢与 Depth 的失谐幅度，再加声部听密度。若速度随节拍锁定，先检查 Tempo。']],
    flanger:[['Minimum Time|Maximum Time|Thru-Zero|Dry Delay','最短和最长时间划定扫动区间。启用过零时再动干声延迟，让两路的相对时差穿过零，听扫频中心的变化。']],
    phaser:[['Order|Feedback|Feedback Point','先用较少反馈听级数对峰谷的影响。再逐步回送，比较回送位置和回送量如何改变共鸣。']],
    enhancer:[['Width|Depth|Low Cut|High Cut','Modern 的 Width 改变频段分离特性，Classic 的 Width 改右声道时差。合并单声道后复查，留意低频是否变薄。']],
    filter:[['Frequency|Q|Order','先调中心或截止频率，再用 Q 定峰宽。切换 Order 时，普通滤波器改变斜率，而 All-Pass 改变级数。']],
    peq:[['Frequency|Q|Gain|Slope','先定频率，用 Q 控制影响宽度，再决定增减量。首尾频段切到 Blocking 后改用斜率，区别于搁架的固定增减。']],
    geq:[['Type|Master Q','同一段先提升少许，再大幅提升。可变 Q 会随增减量改变带宽，Master Q 则一起改变各段的宽窄。']],
    dnd:[['Frequency|Q|Gain|Drive','轻拨与重拨交替，听失真在哪个频段增加。这里图上的谷形对应中频增强，峰形对应削减。']],
    crossover:[['Frequency|Frequency Multiplier|Lo Level Left|Hi Level Left','先分别监听分频后的两路，再合并。分频点决定频带归属，分路电平决定合并后的高低比例。']],
    formant:[['Start Vowel|Middle Vowel|End Vowel|Control','先把起点和终点选成对比明显的元音，缓慢移动 Control，再改变中点元音试听过渡路径。']],
    wah:[['Wah Control|Control Taper|Minimum Frequency|Maximum Frequency|Resonance Q','先定脚跟和脚尖的频率，再用 Taper 决定变化集中在行程哪一段。Q 控制共鸣有多尖，和扫动范围分开调。']],
    nam:[['Input Gain|Output Level|Tone Stack Mode','先确认文件是否包含箱体。用 Input Gain 试捕获的非线性响应，再以 Output Level 补偿响度，最后检查音调网络的位置。']],
    ir:[['Mode|Length|Mix','并联时听两路混合的相位，串联时听两次滤波的累积。再比较截短 IR 与减小混合量对尾部的不同影响。']],
    tonematch:[['Reference Source|Local Channel|Amount|Smoothing','先核对参考与本地信号。Amount 改匹配强度，Smoothing 让曲线细碎的峰谷变平，分两次调整。']],
    ring:[['Frequency|Frequency Multiplier|Pitch Tracking','先用固定载波从低到高弹一遍音阶，再启用跟踪。听固定频差与跟随演奏音高的金属泛音有何不同。']],
    rotary:[['Rate|Low Rate Multi|Low Time Constant|Hi Time Constant','Rate 决定基础转速，低转子可另设比例。切换速度时分别听高低转子的加速和刹车过程，再加立体声宽度。']],
    looper:[['Playback Level|Overdub Level|Dry Level','先录一小节，区分原有循环、新叠录和现场直达声。多轮叠录后再判断旧层是否需要逐渐退下。']],
    megatap:[['Number of Taps|Delay Time|Time Shape|Amplitude Shape','用一个闷音触发整串回声。先听抽头的时间分布，再把音量包络换成反向趋势，区分越来越密与越来越响。']],
    multitap:[['Algorithm|Master Time|Master Feedback|Master Pan','先分清抽头是共用、并联还是串接。整体缩放时间后再动反馈和声像，检查同一节奏是否保持。']],
    plex:[['Number of Delays|Decay Time|Diffusion|Pre-Delay','按一次短和弦，先听能分辨出几道回声。提高扩散使边缘融合，再用 Decay 控制尾音，保留前面的节奏空隙。']],
    tentap:[['Number of Taps|Shuffle|Quantize|Learn','规则节奏先调抽头数和摇摆感。需要不规则落点时试 Rhythm Tap 的 Learn，再用量化决定保留多少手动偏移。']],
    tremolo:[['Rate|Depth / Width|Tempo','用单声道听音量起伏，再用双声道听左右平移。Panner 的运动在合并单声道后可能明显减弱。']],
    vocoder:[['Analysis Source|Number of Bands|Frequency Shift|Freeze','先确认哪一路负责分析。用持续和弦作载波，改变频带数量听辅音清晰度，再冻结元音比较移动频带的效果。']],
    volume:[['Volume|Taper|Threshold|Attack','踏板模式下先调行程曲线。Auto-Swell 则由输入触发，先让弱音能越过门限，再用 Attack 控制渐入。']],
    synth:[['Voice 1 Track|Voice 1 Frequency|Voice 1 Shift|Voice 1 Tune','先只留第一声部。关闭追踪听固定音高，再随琴音追踪，分别调整半音移调与微调。']],
    resonator:[['Master Frequency|Master Feedback|Master Q','让一个短音激起共鸣。先定音高，再调回送产生的延续感和滤波峰的宽窄，避免把长尾误判成高音量。']],
    rta:[['Bands|Window Type|Decay Time','先看持续音峰值，再换断奏。频带数和窗函数影响如何分辨频率，衰减时间影响峰值在屏幕上停留多久。']],
    in:[['Gate Type|Threshold|Input Impedance','Input 1 直连被动拾音器时，先比较阻抗对亮度的影响，再调输入门。需要处理链中段的噪声时另看 Gate/Expander。']],
    out:[['Row 1 Level|Main Level|Scene 1 Level','先独听一行，再合并各行检查总电平。如果只需让一个场景突出，优先调整对应的 Scene Level。']],
    mixer:[['Row 1 Gain|Row 1 Balance|Row 1 Delay|Output Level','先单听各路再合并。Gain 控制每路贡献，Delay 用于微调相对时差。合并后低频消失时先查相位。']],
    mux:[['Input Select|Input Mode|Level','在多条候选路径中切换一路时用 Mux。若要同时保留几路并调整比例，可用 Mixer。']],
    midi:[['Message 1 Type|Message 1 Channel|Message 1 Number|Message 1 Value','先核对接收通道与消息类型，再核对编号和值。这里控制外部设备，切换场景前确认对应的接收设置。']],
    return:[['Return Level|Output Level','Return Level 管理回送信号，Output Level 调整整块输出。调试反馈路径时从很小的回送量开始，先检查电平。']],
    send:[['','Send 把信号送往 Return，本身没有独立可调参数。需要听回送量时从 Return 的低电平开始，避免形成过强反馈。']]
  };
  for(const block of window.ATLAS_PARTS.flatMap(p=>p.blocks)) {
    const guides=[...(tips[block.id]||[])];
    if(block.params.some(p=>p.name==='Kill Dry')) guides.push(['Mix|Kill Dry|Level','主路已有干声时，并联效果支路可打开 Kill Dry 去掉重复干声。调 Mix 听湿声贡献，再用 Level 配平模块输出。']);
    if(block.params.some(p=>p.name==='Ducker Threshold')) guides.push(['Ducker Threshold|Ducker Attenuation|Ducker Release','先用重拨决定触发点，再调演奏时压低多少湿声，最后用 Release 让尾音在乐句空隙里恰好回来。']);
    block.controlGuides=guides.map(([names,note])=>({names:names.split('|').filter(Boolean),note}));
    block.compareHint ||= guides[0]?.[1];
  }
};
