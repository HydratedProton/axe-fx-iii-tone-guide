// Editorial distinctions for adjacent models. These notes describe what to listen for
// when switching models at matched level and cabinet, rather than claiming a recording
// used the model itself.
(() => {
  'use strict';

  const blocks = Object.fromEntries(window.ATLAS_PARTS.flatMap(part => part.blocks || []).map(block => [block.id, block]));
  const amp = blocks.amp;
  const byName = block => Object.fromEntries((block?.models || []).map(model => [model.name, model]));
  const set = (block, groups) => {
    const models = byName(block);
    for (const [group, notes] of Object.entries(groups)) {
      for (const [name, difference] of Object.entries(notes)) {
        if (!models[name]) continue;
        models[name].compareGroup = group;
        models[name].difference = difference;
      }
    }
  };

  if (amp) {
    amp.compareHint = '固定 Cab 与输入电平，用 Level 配平响度，再比较同组型号。通道名通常代表前级增益、负反馈或频响开关，Bright、Normal、Jumped 则优先改变进入失真的频谱与混合方式。';
    set(amp, {
      'Marshall Plexi 1959': {
        '1959SLP Normal': 'Normal 输入的高频增益较少，基音更厚，适合把后级推入平滑的经典 Plexi 失真。',
        '1959SLP Treble': 'Treble 输入保留亮电容和更强的高频冲击，拨片边缘更快，低增益清音也更靠前。',
        '1959SLP Jumped': 'Jumped 把 Normal 与 Treble 两路同时混入，可用两只音量旋钮在厚度与亮度之间配平。'
      },
      'Marshall Plexi 1987X': {
        '1987X Normal': '50 W 1987X 的普通通道。先在低增益听低弦基音，再切到 Treble 比较右手摩擦声所占的比例。',
        '1987X Treble': '同一 50 W 机型的高音通道。先用较小音量试亮电容对拨片的影响，再升高增益看两路色差是否缩小。',
        '1987X Jumped': 'Jumped 允许把两个输入混合，既保留 50 W 的松弛感，也能补回 Treble 通道的起音。'
      },
      '5153 100W 通道': {
        '5153 50W Blue': '50 W 原型的蓝通道。与 100W Blue 比较时先把前级破音程度调近，再用 Depth 微调低弦的重量，听闷音是否遮住下一拍。',
        '5153 100W Blue': '标准版蓝通道是清音与高增益之间的起点。用同一支琴在 Blue 和 Red 上回收音量，比较颗粒何时消退。',
        '5153 100W Green': 'Green 的增益较低、低频更松，右手力度变化比 Red 更明显。',
        '5153 100W Red': 'Red 的前级饱和度和压缩最高，低弦更厚，适合需要长延音的高增益主音。'
      },
      '5153 Stealth 通道': {
        '5153 100W Stealth Blue': 'Stealth 的蓝通道适合从节奏过载开始。先和标准版 Blue 对齐响度，再逐步回收 Gain，听闷音和开放和弦各剩下多少颗粒。',
        '5153 100W Stealth Green': '这组先从 Green 试清音余量。保持同一箱体，交替轻扫与重扫，和 Blue 对照第一下破音的位置。',
        '5153 100W Stealth Red': '红通道适合连续的高增益单音。对照同机 Blue，逐渐降低 Gain，找到长音仍连贯、而低弦不再粘成一片的位置。'
      },
      'Fender Bassman 变体': {
        '59 Bassguy Normal': 'Normal 通道保留更厚的低中频，重拨时较早进入 5F6-A 的自然压缩。',
        '59 Bassguy Bright': 'Bright 通道强调高频旁路，拨片和高把位更清楚，低增益时比 Normal 更容易保持亮度。',
        '59 Bassguy Jumped': 'Jumped 把两路音量混合，能在同一块 Bassman 上连续调整低中频厚度和高频咬劲。',
        '59 Bassguy RI Jumped': '原型是 Bassman LTD 再版，和 59 Jumped 一样可混合两路。先把两路音量设成相同配比，再换型号听强扫后的衰减。',
        '65 Bassguy Normal': 'AB165 Normal 通道的失真更快出现，低频仍保持独立箱头的硬朗轮廓。',
        '65 Bassguy Bass': 'Bass 通道保留更多低频余量，适合让贝斯或低调弦乐器进入同一前级。'
      },
      'Deluxe Reverb 通道': {
        'Deluxe Verb Normal': '普通通道。先接一块轻过载，保留相同踏板电平，和 Vibrato 对比高弦拨片声及重扫时的破音程度。',
        'Deluxe Verb Vibrato': '选用原机 Vibrato 通道的放大路径。低增益时对照 Normal 听亮度，想要周期性的音量起伏可另接 Tremolo。'
      },
      'Twin Reverb 通道': {
        'Double Verb Normal': 'Normal 通道给出黑面板 Twin 的最大清音余量，中频开阔，适合承接过载踏板。',
        'Double Verb Vibrato': '切到 Vibrato 通道后，用同样的清音扫弦比较高弦的位置。要听颤音本身，另用 Tremolo 模块。',
        'Double Verb Silverface': '这是银面板版本。固定相同 Cab 和麦克风，与黑面板 Normal 交替弹低音八度，分辨重拨时的余量和低频尾巴。'
      },
      'Super Reverb 通道': {
        'Super Verb Normal': '先用普通通道建立干净和弦的基准。固定 Cab，换 Vibrato 听亮度，再另换 4×10 以区分箱体的贡献。',
        'Super Verb Vibrato': 'Vibrato 通道的高频更活跃，强拨时更容易露出玻璃感和轻微的动态压缩。'
      },
      'Archean 通道': {
        'Archean Clean': 'Clean 通道保留最多余量，适合把拾音器和前级踏板的差异放大出来。',
        'Archean': 'Archon 的 Lead 通道。先用同一组低音强力和弦对照 Clean 听增益，再与 Bright 版比较拨片边缘。',
        'Archean Bright': 'Lead 的明亮设定。在较低 Gain 下与普通 Archean 交替弹高弦双音，听轻拨时上方的亮边。'
      },
      'Brit JVM 通道': {
        'Brit JVM Crunch Green': '绿色 Crunch 是低增益起点，保留较多弹性，适合边缘破音和踏板推动。',
        'Brit JVM Crunch Orange': '橙色 Crunch 增加前级饱和和中频密度，和弦更厚，压缩更明显。',
        'Brit JVM Crunch Red': '红色 Crunch 进入更深的失真区，音头更短，适合硬摇滚节奏。',
        'Brit JVM OD1 Green': 'OD1 Green 在保持 JVM 咬劲的同时降低饱和，适合需要清楚和弦分离的主音。',
        'Brit JVM OD1 Orange': 'OD1 Orange 让中频和压缩进一步前移，适合持续音和歌唱性主音。',
        'Brit JVM OD1 Red': 'OD1 Red 的前级饱和最高，适合高增益主音和降调节奏。',
        'Brit JVM OD2 Green': 'OD2 Green 的低频更有重量，仍保留相对清楚的拨片边缘。',
        'Brit JVM OD2 Orange': 'OD2 Orange 提高厚度和延音，适合大和弦与现代硬摇滚。',
        'Brit JVM OD2 Red': 'OD2 Red 以更深的压缩和更强的低中频为主，适合独奏与高增益墙。'
      },
      'Mesa Rectifier 通道': {
        'Recto1 Orange Normal': '双通道原型的 Orange 常规设定。先弹开放和弦，切同机 Orange Modern 后重新配平输出，听重音轮廓如何改变。',
        'Recto1 Orange Modern': '仍是双通道原型的 Orange，切到 Modern 发声。与 Orange Normal 比较低弦的冲击和高频边缘，再试 Red。',
        'Recto1 Red': '双通道原型的红通道。与 Orange Modern 同样用重拨测试，辨别中频的颗粒和停弦前的低频拖尾。',
        'Recto2 Orange Vintage': '三通道原型的橙通道 Vintage 模式。用较低 Gain 找到圆润的破音起点，再切同通道 Modern 比较。',
        'Recto2 Orange Modern': '同一个橙通道切到 Modern。先用 Level 抵消响度差，再听闷音的冲击与松弦后低频的衰减，最后微调 Presence。',
        'Recto2 Red Vintage': '三通道原型的红通道 Vintage 模式。保持 Vintage，切换 Orange 与 Red 听中频，再固定红通道换 Modern。',
        'Recto2 Red Modern': '红通道的 Modern 设定。先配平音量，用同通道 Vintage 的高音双音作参照，听拨片锐度与低弦重量能否兼顾。'
      },
      'PVH 6160 版本': {
        'PVH 6160 Block Clean': 'Block Clean 保留最多清音余量和低频弹性，适合在前面放过载。',
        'PVH 6160 Block Crunch': 'Block Crunch 让中频和压缩更早出现，适合八十年代硬摇滚节奏。',
        'PVH 6160 Block Lead': 'Block Lead 的前级饱和和延音更高，适合主音与高把位推弦。',
        'PVH 6160+ Clean': 'Plus 版本的 Clean 更紧、更亮，低弦停顿比 Block 更清晰。',
        'PVH 6160+ Clean Bright': 'Clean Bright 在 Plus 的紧实基础上增加高频旁路，适合降调和弦的拨片轮廓。',
        'PVH 6160+ Crunch': 'Plus Crunch 以更紧的低频承接中高增益，适合现代节奏。',
        'PVH 6160+ Crunch Bright': 'Crunch Bright 提高高频起音，适合需要穿透双吉他编制的节奏。',
        'PVH 6160+ Lead': 'Plus Lead 把压缩、饱和与低频阻尼都推高，适合高增益独奏。'
      },
      'Revv Gen 通道': {
        'Revv Gen Green 1': '绿色节奏通道的 1 档。先收小吉他音量找清音边缘，再推回全开，与 2 档比较触弦余量。',
        'Revv Gen Green 2': '绿色节奏通道的 2 档。轻扫和重扫交替，比较 1、3 档之间和弦分离与持续感的平衡。',
        'Revv Gen Green 3': '绿色节奏通道的 3 档。保持 Gain 对比 Green 1 的重音，再换 Purple 1 判断是否要改用高增益通道。',
        'Revv Gen Purple 1': '紫通道 Aggression 的第 1 个设定。先不加前级推动，用短促闷音检查低弦收尾，再换 2 档。',
        'Revv Gen Purple 2': '紫通道的第 2 个 Aggression 设定。对比 1 档时用同一组十六分音符，听拨片与失真主体的比例。',
        'Revv Gen Purple 3': '紫通道的第 3 个 Aggression 设定。切回 2 档比较连奏的平顺性，再用大三和弦检查内声部。',
        'Revv Gen Red 1': '红通道 Aggression 的第 1 个设定。和 Purple 1 弹同一段降调节奏，优先听中低频的厚度。',
        'Revv Gen Red 2': '红通道的第 2 个 Aggression 设定。让低弦空弦与高把位旋律交替，和 Red 1 比较哪一部分更突出。',
        'Revv Gen Red 3': '红通道的第 3 个 Aggression 设定。先试长推弦的尾音，再和 Red 2 对照快速换把时的弦间杂音。'
      },
      'Dumble ODS 通道': {
        'ODS-100 Clean': 'Clean 通道的动态最开放，适合把琴上音量与前级推动的变化保留下来。',
        'ODS-100 Ford': 'Ford 风格通道增加中频和压缩，适合歌唱性布鲁斯主音。',
        'ODS-100 Ford PAB': 'PAB 是前级提升，改变音调网络的作用。先与 Ford 匹配输出，再转动音调旋钮，听它们对过载的影响有何不同。',
        'ODS-100 Ford PAB Mid': 'PAB Mid 在旁路基础上保留更多中频，适合需要主音穿透的乐队编制。',
        'ODS-100 HRM': 'HRM 增加过载级之后的内部音调网络。与 Ford 比较时先配平增益感，再听延音中的中频轮廓。',
        'ODS-100 HRM Mid': 'HRM Mid 加强中频焦点，适合让单音避开鼓和贝斯的低中频。'
      },
      'Friedman BE/HBE 版本': {
        'Friedman BE 2010': '早期 BE 版本。先用同年的 HBE 听增益差，再与 BE V1 比较强力和弦里中频的轮廓。',
        'Friedman HBE 2010': '早期机型的高增益设定。让一个双音自然衰减，和 BE 2010 比较由饱和回落到清晰的过程。',
        'Friedman BE C45': 'BE 通道启用 C45。和 V1 Fat 匹配响度，先听高音双音，再听低把位闷音，区分高频轮廓和低中频增厚。',
        'Friedman HBE C45': 'HBE 的 C45 设定。先与 BE C45 比较额外增益的压缩，再切 HBE V1 对比速弹起音。',
        'Friedman BE V3': 'BE 的第三个 Voice 位置。用同一和弦切换 V2 与 V3，选出高弦亮度和内声部最容易兼顾的一档。',
        'Friedman HBE V3': 'HBE 的第三个 Voice 位置。把 Gain 收至仍能连奏的程度，与 HBE V2 对比单音尾部的高频颗粒。',
        'Friedman Small Box': '取自 Small Box 的第二通道。用 BE V1 作参照，比较轻拨的干净程度和推高琴上音量时的破音过渡。',
        'Friedman BE V1': 'BE V1 是较平衡的 Plexi 现代化版本，低频有重量但仍保留拨片动态。',
        'Friedman BE V1 Fat': 'BE V1 Fat 在相同增益下增加低中频，适合单线圈或薄声箱体。',
        'Friedman HBE V1': 'HBE V1 进一步增加前级增益和压缩，适合高增益主音。',
        'Friedman HBE V1 Fat': 'HBE V1 Fat 把 HBE 的饱和与更厚的低中频结合，适合降调。',
        'Friedman BE V2': 'Voice 的第二个位置。与 V1 保持同样的 Gain，弹几次开放和弦，听高音弦与低弦的相对突出程度。',
        'Friedman HBE V2': 'HBE 的第二个 Voice 位置。与 BE V2 比较增益，再用 HBE V1 对照发声，分两次切换能区分两种变化。'
      },
      'Ruby Rocket 通道': {
        'Ruby Rocket': 'Paul Ruby 的 Rocket 基础版。先用低增益弹高音双音，再对照 Bright 版判断需要保留多少亮边。',
        'Ruby Rocket Bright': 'Bright 版本提高高频起音，适合让双音和分解和弦更清楚。'
      },
      'Solo 99 通道': {
        'Solo 99 Clean': 'Clean 版本保留高余量，适合外接过载塑造主音。',
        'Solo 99 Lead': 'Lead 版本增加饱和与延音，适合高增益独奏。',
        'Solo 99 Lead Bright': 'Lead Bright 在主音压缩基础上增加高频咬劲，适合穿透双吉他编制。'
      }
    });
  }

  set(blocks.delay, {
    '模拟与数字基础': {
      'Digital Mono': '重复最清楚，适合校准拍点与单声道节奏。',
      'Digital Stereo': '左右通道保持清晰分离，适合双声道编曲。',
      'Analog Mono': '重复逐次变暗，短时间可把干声加厚而不抢起音。',
      'Analog Stereo': '模拟式变暗与立体声宽度同时存在，适合铺底。'
    },
    '磁带与 BBD': {
      'Mono Tape': '有专用带速和磁头控制。长音还在回放时改变 Motor Speed，听音高滑动和重复间隔一起变化。',
      'Stereo Tape': '保留双声道输入的磁带回声。用左右内容不同的信号试听，对照 Mono Tape 的带速和磁头控制。',
      'Mono BBD': '桶链带宽更窄，重复逐次退后，适合复古短延时。',
      'Stereo BBD': '桶链的暗色尾音延伸到双声道，适合温暖的空间铺底。',
      'Deluxe Mind Guy': 'Memory Man 取向，重复带轻微调制和较明显的模拟压缩。',
      'Stereo Mind Guy': '把 Memory Man 取向扩展到双声道，适合慢速分解和弦。',
      'DM-Two Delay': 'DM-2 取向的短而暗的回声，反馈较少时最容易与干声粘合。'
    },
    '功能型对照': {
      'Ping-Pong': '每次重复交替移动左右声道，节拍感比一般 Stereo 明显。',
      'Dual Delay': '左右两条延时可设不同时间，适合做不对称的双拍。',
      'Reverse Delay': '把起音移到片段末端，Mix 提高后会出现反向吸入效果。',
      'Ducking Delay': '演奏时压低重复，停顿时放开，适合快速主奏。',
      '2290 w/ Modulation': '2290 取向的清晰数字重复上叠加轻微调制，适合八十年代机架音色。',
      'Diffused Delay': '重复经过扩散后变成延时与混响之间的过渡。'
    }
  });

  set(blocks.compressor, {
    'VCA 动态': {
      'Modern VCA Compressor': '前馈式向下压缩，强音越过门限后受到控制。用一组重音切分与 FF Sustainer 对照，听强弱两端哪边发生变化。',
      'Classic VCA Compressor': '与 Modern 同为前馈向下压缩。对齐压缩量和输出，用断奏接长音听恢复过程，不把两者当成 FF 与 FB 的区别。',
      'VCA FF Sustainer': '前馈检测的向上压缩，抬起门限以下的弱音。对照 Modern VCA，听尾音被托起和强音被压低的区别。',
      'VCA FB Sustainer': '反馈检测的向上压缩。先匹配 VCA FF Sustainer 的尾音响度，再听连弹时的回弹与空隙里的底噪。',
      'VCA Bus Compressor': '检测输出的反馈式向下压缩。和检测输入的 Modern VCA 配平压缩量，比较强和弦后第二次拨弦的力度。'
    },
    '单块与特殊压缩': {
      'Dynami-Comp Classic': '以原版 Dyna Comp 偏暗的音色为参照。和 Modern 同响度比较高弦起音，再用 Soft 试听拐点差异。',
      'Dynami-Comp Modern': '现代版本的低频和瞬态更完整，适合高增益前的紧实化。',
      'Dynami-Comp Soft': '软拐点版本在轻压时更自然，适合清音分解。',
      'Optical Compressor': '光学式起放更圆，适合让清音尾音变得连贯。',
      'Vari-Mu Tube Compressor': '电子管可变增益取向，压缩和饱和会随电平一起变厚。',
      'JFET Studio Compressor': 'JFET 工作区带来较快起音与轻微谐波，适合录音室主音。'
    }
  });

  set(blocks.chorus, {
    '经典模拟合唱': {
      'Japan CE-2': '单延迟线的温和摆动，声像稳定，适合清音和弦。',
      'Japan CE-1 Chorus': 'CE-1 取向更宽、更有前级染色，调制深度比 CE-2 更容易听见。',
      'Japan CE-1 Vibrato': '只保留变调而减少干湿混合，音高运动比 Chorus 模式更直接。',
      'Japan CH-1': '高频更亮、立体声更明显，适合流行和八十年代清音。'
    },
    'Dimension 与多声部': {
      'Dimension 1': '先以第一套 Dimension 设定为基准。长按清音和弦，听中央基音和两侧展开之间的比例。',
      'Dimension 2': '用第二套设定弹相同的分解和弦，集中听单音之间的音高摆动和两侧位置，再切回 1。',
      'Dimension 3': '第三套 Dimension 设定。轻扫持续和弦，对照 1、2 的声像和音高摆动，再合成单声道复查厚度。',
      '4-Voice Analog': '四条模拟声部叠加，密度较高但仍保留自然漂移。',
      '8-Voice Analog': '八条声部让尾音更厚，适合慢速氛围和大和弦。'
    }
  });

  set(blocks.pitch, {
    'Detune 与 Chromatic': {
      'Dual Detune': '两声部各可微调 ±50 音分，延时最长 250 ms，无反馈。用于轻微加宽时先从左右反向微调开始。',
      'Quad Detune': '四声部可各延时至 2000 ms，移调在反馈环内。微调音分后加少量反馈，听音高如何逐次偏移。',
      'Dual Chromatic': '双声部使用固定半音间隔，移调在回路内。小幅度开反馈，听每轮重复是否继续爬升或下降。',
      'Quad Chromatic': '四个固定半音声部，各自可延时，普通版没有反馈。要重复已移调的和弦，选带 Delay 后缀的版本。'
    },
    'Diatonic 与 Whammy': {
      'Dual Diatonic': '按当前调性生成两声部和声，适合传统主音。',
      'Quad Diatonic': '四个调内和声声部，音程跟随 Key 和 Scale。可错开进入时间，普通版没有反馈。',
      'Classic Whammy': '传统踏板式单声部滑音，脚控范围直观。',
      'Advanced Whammy': '踏板两端可用半音设定，范围达上下 24 个半音。先试只跨五度的行程，再和 Classic 的整八度滑音比较。'
    }
  });

  for (const model of amp.models) {
    if (/^Friedman (H?BE) V[12]$/.test(model.name)) {
      model.tone = model.tone.replace(/Voice 开关的 V. 位置，.*$/, 'V1、V2、V3 对应不同的 Voice 开关位置。');
    }
    if (/^Revv Gen |^5153 50W Blue/.test(model.name)) model.compareSource = amp.sources[1].url;
  }
  for (const block of Object.values(blocks)) {
    if (block.compareHint) continue;
    if (block.id === 'cab') block.compareHint = '先匹配扬声器尺寸和输入电平，再比较麦克风位置、轴向和离轴衰减。相同 1×12 或 4×12 规格内，扬声器型号和位置通常比箱体名称更容易改变起音。';
    if (block.id === 'reverb') block.compareHint = '先把 Mix 和总电平匹配，再比较早期反射、尾音密度、亮度和调制。Room、Hall、Plate 与 Spring 的差异首先来自反射结构，预设名称只表示一种起点。';
    if (block.id === 'drive') block.compareHint ||= '先匹配输出电平，再比较削波方式、低频削减、中频峰值和压缩。相邻型号的名称相似时，优先听闷音起音与单音尾音。';
    if (block.id === 'delay') block.compareHint = '先匹配干湿比和第一次重复的电平，再比较回送中的衰减、调制、扩散与声像。Digital、Analog、Tape、BBD 和 Reverse 的差异主要出现在每次重复如何退后或变形。';
    if (block.id === 'compressor') block.compareHint = '先在各型号上匹配压缩量与输出响度，再比较 Detector、Attack、Release 和 Knee。VCA、Optical、JFET、Vari-Mu 与 Dyna Comp 的区别会同时影响音头、尾音和谐波。';
    if (block.id === 'gate') block.compareHint = '先区分 Gate 的硬关断与 Expander 的渐进衰减，再调整 Threshold、Hold 和 Release。低音闷音、单线圈底噪和长延音需要不同的门限动作。';
    if (block.id === 'mbc') block.compareHint = '先设低、中、高三段之间的两个分频点，再分别比较每段的 Threshold、Ratio、Attack、Release 和 Level。低频的泵动、高频的拨片和中频的存在感应分开试听。';
    if (block.id === 'pitch') block.compareHint = '先选跟踪方式和调性，再比较声部数量、Detune、Shift、Delay 与 Feedback。Detune 改宽度，Chromatic 改固定音程，Diatonic 根据 Key 和 Scale 改和声功能。';
    if (block.id === 'vocoder') block.compareHint = '先用 Number of Bands 和 Min/Max Frequency 定义分析网格，再用 Resonance、Shift、Freeze 与每个频带的 Level/Pan 塑形。低编号频带决定主体，高编号频带决定齿音与空气感。';
    if (block.id === 'chorus') block.compareHint = '先匹配 Rate、Depth 和 Mix，再比较延迟线数量、声部相位与预置滤波。CE、Dimension、Tri-Chorus、Tape 和 Digital 的宽度来源不同。';
    if (block.id === 'phaser') block.compareHint = '先匹配扫频速度和深度，比较级数和反馈位置。听长音时关注峰谷移动，再用断奏听拨片音头。';
    if (block.id === 'flanger') block.compareHint = '先匹配扫频速度和深度，比较最短和最长延时。再调整反馈量，听过零时的抵消感和左右声像。';
  }
})();
