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
    amp.compareHint = '先把 Cab、Level 和输入电平匹配，再比较同组型号。通道名通常代表前级增益、负反馈或频响开关，Bright、Normal、Jumped 则优先改变进入失真的频谱与混合方式。';
    set(amp, {
      'Marshall Plexi 1959': {
        '1959SLP Normal': 'Normal 输入的高频增益较少，基音更厚，适合把后级推入平滑的经典 Plexi 失真。',
        '1959SLP Treble': 'Treble 输入保留亮电容和更强的高频冲击，拨片边缘更快，低增益清音也更靠前。',
        '1959SLP Jumped': 'Jumped 把 Normal 与 Treble 两路同时混入，可用两只音量旋钮在厚度与亮度之间配平。'
      },
      'Marshall Plexi 1987X': {
        '1987X Normal': '50 W 版本比 100 W SLP 更早进入功率压缩，Normal 通道让低中频保持圆润。',
        '1987X Treble': 'Treble 通道把 1987X 的较早压缩和亮电容叠在一起，适合需要更明显拨片和弦噪的节奏。',
        '1987X Jumped': 'Jumped 允许把两个输入混合，既保留 50 W 的松弛感，也能补回 Treble 通道的起音。'
      },
      '5153 100W 通道': {
        '5153 100W Blue': 'Blue 是中增益通道，清音到粗颗粒过载的动态范围最大，适合踏板和摇滚主音。',
        '5153 100W Green': 'Green 的增益较低、低频更松，右手力度变化比 Red 更明显。',
        '5153 100W Red': 'Red 的前级饱和度和压缩最高，低弦更厚，适合需要长延音的高增益主音。'
      },
      '5153 Stealth 通道': {
        '5153 100W Stealth Blue': 'Stealth Blue 在中增益基础上收紧低频和起音，适合降调节奏与快速闷音。',
        '5153 100W Stealth Green': 'Stealth Green 比普通 Green 更快、更紧，清音边缘少一点松弛，多一点现代响应。',
        '5153 100W Stealth Red': 'Stealth Red 的低频阻尼和高频轮廓更强，失真墙更整齐，适合现代金属分解和弦。'
      },
      'Fender Bassman 变体': {
        '59 Bassguy Normal': 'Normal 通道保留更厚的低中频，重拨时较早进入 5F6-A 的自然压缩。',
        '59 Bassguy Bright': 'Bright 通道强调高频旁路，拨片和高把位更清楚，低增益时比 Normal 更容易保持亮度。',
        '59 Bassguy Jumped': 'Jumped 把两路音量混合，能在同一块 Bassman 上连续调整低中频厚度和高频咬劲。',
        '59 Bassguy RI Jumped': 'RI Jumped 是再版取向的跳线模型，整体压缩和高频边缘更规整，适合直接与原 5F6-A 版本对照。',
        '65 Bassguy Normal': 'AB165 Normal 通道的失真更快出现，低频仍保持独立箱头的硬朗轮廓。',
        '65 Bassguy Bass': 'Bass 通道保留更多低频余量，适合让贝斯或低调弦乐器进入同一前级。'
      },
      'Deluxe Reverb 通道': {
        'Deluxe Verb Normal': 'Normal 通道绕开 Vibrato 的额外调制路径，响应直接、底噪较少，适合踏板平台。',
        'Deluxe Verb Vibrato': 'Vibrato 通道的前级负载和高频响应略有不同，音头更有弹性，适合同时使用颤音或空间效果。'
      },
      'Twin Reverb 通道': {
        'Double Verb Normal': 'Normal 通道给出黑面板 Twin 的最大清音余量，中频开阔，适合承接过载踏板。',
        'Double Verb Vibrato': 'Vibrato 通道带有不同的输入负载和高频轮廓，音头更亮，适合需要更强拨片存在感的清音。',
        'Double Verb Silverface': 'Silverface 版本的负反馈和功率段更紧，清音更硬、更亮，低频收束速度快于黑面板版本。'
      },
      'Super Reverb 通道': {
        'Super Verb Normal': 'Normal 通道把四只扬声器的宽阔低中频留给干净和弦，适合布鲁斯和乡村。',
        'Super Verb Vibrato': 'Vibrato 通道的高频更活跃，强拨时更容易露出玻璃感和轻微的动态压缩。'
      },
      'Archean 通道': {
        'Archean Clean': 'Clean 通道保留最多余量，适合把拾音器和前级踏板的差异放大出来。',
        'Archean': '中增益通道把低频压紧并提高中频密度，适合现代硬摇滚节奏。',
        'Archean Bright': 'Bright 版本在相同增益下增加上中频起音，快速闷音和高把位单音更容易穿出。'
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
        'Recto1 Orange Normal': '第一代 Orange Normal 保留较多松弛的低频和老式 Rectifier 起音。',
        'Recto1 Orange Modern': '第一代 Orange Modern 收紧低频并强调攻击，适合紧密的棕色节奏。',
        'Recto1 Red': '第一代 Red 的饱和和低频量更高，长延音比 Orange 更容易获得。',
        'Recto2 Orange Vintage': '第二代 Orange Vintage 的失真较圆，低频有弹性，适合传统金属和硬摇滚。',
        'Recto2 Orange Modern': '第二代 Orange Modern 的后级反馈更紧，闷音的停顿更利落。',
        'Recto2 Red Vintage': '第二代 Red Vintage 在厚度和粗糙边缘之间取平衡，适合大和弦。',
        'Recto2 Red Modern': '第二代 Red Modern 的低频阻尼和高频攻击更强，适合降调现代金属。'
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
        'Revv Gen Green 1': 'Green 1 是低增益清晰通道，适合弹性节奏和踏板。',
        'Revv Gen Green 2': 'Green 2 增加中频和压缩，适合现代摇滚主音。',
        'Revv Gen Green 3': 'Green 3 把 Green 的饱和推到更高，适合需要延音的和弦。',
        'Revv Gen Purple 1': 'Purple 1 的低频更紧，适合精确的降调闷音。',
        'Revv Gen Purple 2': 'Purple 2 增加中高频咬劲，适合现代硬摇滚主音。',
        'Revv Gen Purple 3': 'Purple 3 的压缩和饱和最高，适合高增益独奏。',
        'Revv Gen Red 1': 'Red 1 的失真更厚，低弦仍保留可分辨的拨片边缘。',
        'Revv Gen Red 2': 'Red 2 提高中频密度，适合厚重节奏和单音。',
        'Revv Gen Red 3': 'Red 3 的持续感和压缩最强，适合需要长延音的主音。'
      },
      'Dumble ODS 通道': {
        'ODS-100 Clean': 'Clean 通道的动态最开放，适合把琴上音量与前级推动的变化保留下来。',
        'ODS-100 Ford': 'Ford 风格通道增加中频和压缩，适合歌唱性布鲁斯主音。',
        'ODS-100 Ford PAB': 'PAB 打开后级前的音调旁路，增益和中频会同时前移。',
        'ODS-100 Ford PAB Mid': 'PAB Mid 在旁路基础上保留更多中频，适合需要主音穿透的乐队编制。',
        'ODS-100 HRM': 'HRM 通道把额外的后级音调塑形纳入失真，适合更厚、更压缩的主音。',
        'ODS-100 HRM Mid': 'HRM Mid 加强中频焦点，适合让单音避开鼓和贝斯的低中频。'
      },
      'Friedman BE/HBE 版本': {
        'Friedman BE V1': 'BE V1 是较平衡的 Plexi 现代化版本，低频有重量但仍保留拨片动态。',
        'Friedman BE V1 Fat': 'BE V1 Fat 在相同增益下增加低中频，适合单线圈或薄声箱体。',
        'Friedman HBE V1': 'HBE V1 进一步增加前级增益和压缩，适合高增益主音。',
        'Friedman HBE V1 Fat': 'HBE V1 Fat 把 HBE 的饱和与更厚的低中频结合，适合降调。',
        'Friedman BE V2': 'BE V2 的高频边缘更利落，和弦分离优于 V1。',
        'Friedman HBE V2': 'HBE V2 在高增益下收紧低频，适合现代节奏。'
      },
      'Ruby Rocket 通道': {
        'Ruby Rocket': '基础版本保留小型 Class-A 组合箱的压缩和中频颗粒，适合低音量边缘破音。',
        'Ruby Rocket Bright': 'Bright 版本提高高频起音，适合让双音和分解和弦更清楚。'
      },
      'Solo 99 通道': {
        'Solo 99 Clean': 'Clean 版本保留高余量，适合外接过载塑造主音。',
        'Solo 99 Rhythm': 'Rhythm 版本的中频和压缩更适合紧凑的节奏和弦。',
        'Solo 99 Lead': 'Lead 版本增加饱和与延音，适合高增益独奏。',
        'Solo 99 Lead Bright': 'Lead Bright 在主音压缩基础上增加高频咬劲，适合穿透双吉他编制。'
      }
    });
  }

  set(blocks.drive, {
    '808 系列': {
      'T808 OD': '标准 TS808 式中频推动，削低低频并把中频推到前面。',
      'T808 Mod': '修改版保留 TS 中频焦点，同时允许更多低频或增益进入后级。',
      'Maxoff 808': 'Maxon 风格版本的压缩和高频边缘更明显，适合把紧实的现代音箱推到更深失真。',
      'TS9DX +': '四档扩展低频的 TS9 家族，低频档位比标准 808 更厚。',
      'TS9DX Hot': 'Hot 档提高输出和饱和，适合单独作为轻失真使用。'
    },
    'RAT 系列': {
      'Rat Distortion': '经典硬削波失真，低增益可作颗粒推动，高增益会压缩成连续墙面。',
      'Fat Rat': 'Fat 版本保留更多低频，适合薄单线圈或需要更厚的独奏。',
      'Plus Distortion': 'Plus 版本扩大音调和增益范围，适合在 RAT 与更现代失真之间取位。'
    },
    'PI Fuzz 系列': {
      'PI Fuzz': '传统 Big Muff 式长延音，低中频厚，起音边缘相对圆。',
      'PI Fuzz - Triangle': 'Triangle 取向的中频更开阔，颗粒更直接，适合复古独奏。',
      "PI Fuzz - Ram's Head": 'Ram’s Head 取向的中频更凹、尾音更长，适合墙式和弦。',
      'PI Fuzz - Russian': 'Russian 取向的高频更暗、低频更紧，适合粗糙节奏和低调弦。',
      'PI Fuzz - Bass': 'Bass 版本保留更多低频基音，适合贝斯与八度法兹。'
    },
    'Suhr Riot 系列': {
      'Suhr Riot Ge (R)': '锗二极管取向，压缩较柔，适合动态主音。',
      'Suhr Riot LED (L)': 'LED 削波取向，音头更开放，适合需要更大动态的节奏。',
      'Suhr Riot LED/Si (M)': 'LED 与硅管混合取向，在开放起音和饱和密度之间折中。'
    },
    'Bass 与现代推动': {
      'Horizon Precision Drive': '内置攻击与低频控制，重点是让高增益音箱的闷音更紧。',
      'Blackglass 7K': '贝斯前级强调中频塑形和较硬的削波边缘，适合让贝斯穿出吉他墙。',
      'NoAmp Bass DI': '偏 DI 与前级染色，保留更多原始低频，适合后接 IR 或录音接口。',
      'NoAmp Bass Pre': '前级版本增加可感知的饱和与音箱式压缩，适合直接进入全频系统。'
    }
  });

  set(blocks.delay, {
    '模拟与数字基础': {
      'Digital Mono': '重复最清楚，适合校准拍点与单声道节奏。',
      'Digital Stereo': '左右通道保持清晰分离，适合双声道编曲。',
      'Analog Mono': '重复逐次变暗，短时间可把干声加厚而不抢起音。',
      'Analog Stereo': '模拟式变暗与立体声宽度同时存在，适合铺底。'
    },
    '磁带与 BBD': {
      'Mono Tape': 'Motor Speed 会改变重复的音高和时间，能听到明显的 wow/flutter。',
      'Stereo Tape': '把磁带的速度漂移分配到双声道，宽度比 Mono Tape 更明显。',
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
      'Modern VCA Compressor': '现代 VCA 的响应更快，适合控制拨片峰值和紧实节奏。',
      'Classic VCA Compressor': '经典 VCA 的压缩更平滑，适合整段电平整理。',
      'VCA FF Sustainer': '前馈检测让起音更容易被压住，延音感比普通 VCA 更明显。',
      'VCA FB Sustainer': '反馈检测保留更多起音，再把尾音托住，演奏感更开放。',
      'VCA Bus Compressor': '总线取向，适合轻压整条并联链路，减少单音之间的跳动。'
    },
    '单块与特殊压缩': {
      'Dynami-Comp Classic': '经典 Dyna Comp 取向，压缩明显，中频和延音容易一起前移。',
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
      'Dimension 1': '最轻的展宽，几乎不产生明显音高摆动。',
      'Dimension 2': '展宽和调制更明显，适合分解和弦。',
      'Dimension 3': '最宽的 Dimension 取向，适合把干声铺到双声道两侧。',
      '4-Voice Analog': '四条模拟声部叠加，密度较高但仍保留自然漂移。',
      '8-Voice Analog': '八条声部让尾音更厚，适合慢速氛围和大和弦。'
    }
  });

  set(blocks.pitch, {
    'Detune 与 Chromatic': {
      'Dual Detune': '两条轻微失谐声部，适合做宽度而不改变和弦功能。',
      'Quad Detune': '四条失谐声部，宽度和密度都高于 Dual。',
      'Dual Chromatic': '两条固定半音关系，音程不会随调性变化。',
      'Quad Chromatic': '四条固定音程同时工作，适合厚重的和声墙。'
    },
    'Diatonic 与 Whammy': {
      'Dual Diatonic': '按当前调性生成两声部和声，适合传统主音。',
      'Quad Diatonic': '四声部调内和声，适合编曲式的平行线条。',
      'Classic Whammy': '传统踏板式单声部滑音，脚控范围直观。',
      'Advanced Whammy': '可独立设定更多音程和控制曲线，适合复杂场景。'
    }
  });

  const patch = (block, names, detail, condition = '') => {
    if (!block) return;
    const wanted = new Set(Array.isArray(names) ? names : [names]);
    for (const param of block.params || []) {
      if (!wanted.has(param.name)) continue;
      param.detail = detail;
      if (condition) param.condition = condition;
    }
  };

  patch(amp, 'Master Volume / Channel MV', '送入虚拟功率放大器的电平，决定后级压缩、功率管失真和动态松紧。它会改变音色结构，不能用来替代最后的 Level。', 'Authentic 放大器页；不同原型的丝印名称可能是 Master、Channel MV 或 Lead Master');
  patch(amp, 'Global MV', '全局后级音量比例。降低它会让所有场景一起变小，适合匹配输出系统，不适合在单个型号内寻找后级失真。', 'Ideal 视图或全局后级控制');
  patch(amp, 'Level', '放大器块的最终输出电平。先用它匹配旁路响度，再用 Master Volume 改变后级工作点。', '所有 Amp 型号');
  patch(amp, 'Preamp Presence', '前级高频存在感，位于虚拟功率段之前。它主要改变前级失真进入功率段时的明暗，听感与后级反馈的 Presence 不同。', '支持前级 Presence 的型号');
  patch(amp, 'Presence / P.A. Presence', '功率放大器负反馈回路的高频控制。提高会让音头和拨片更靠前，过量时会把刺耳频段一起放大。', '原型有 Presence 或 P.A. Presence 控制时');
  patch(amp, 'Supply Sag', '模拟电源在大音量低频下的电压下陷。提高会让重拨后的回弹更松、更压缩，降低则让低弦恢复更快。', 'Power Amp Modeling 开启时');
  patch(amp, 'Speaker Drive', '模拟功率送入扬声器后的非线性。它会增加扬声器压缩和中低频颗粒，和 Master 的功率管失真位置不同。', 'Power Amp Modeling 开启时');
  patch(amp, 'EQ Location', '决定音调均衡位于前级失真前还是后。前置均衡会改变哪一段频率先进入压缩与削波，后置均衡主要改变已经形成的失真轮廓。', 'Ideal EQ 或支持位置切换的型号');
  patch(amp, ['Input EQ Frequency', 'Input EQ Q', 'Input EQ Gain'], '三项共同组成进入前级前的参数均衡。先用 Frequency 找到要推动或削弱的频段，再用 Q 决定范围，最后用 Gain 试听它对失真密度的影响。', 'Input EQ 开启时');

  patch(blocks.cab, 'Mic Type', '选择虚拟麦克风的频响与离轴衰减。相同 Position 下更换 Mic Type，通常比微调 Distance 更明显。', '每个 Cab 槽位独立保存');
  patch(blocks.cab, 'Position', '沿扬声器半径移动麦克风。中心位置提高高频攻击，靠边缘则让上中频更平滑。', '每个 Cab 槽位独立保存');
  patch(blocks.cab, ['Distance', 'Mic Distance / Delay'], 'Distance 改变近距离的频谱与低频近接感，Mic Distance / Delay 则主要校准多个槽位的到达时间。混合四个槽位时，先 Auto Align 再手动微调。', 'DynaCab 或多槽 IR');
  patch(blocks.cab, 'Proximity', '近接效应的低频增益。它会让近麦更厚，但也可能把闷音和低调弦的余量推入后级压缩。', '每个 Cab 槽位独立保存');
  patch(blocks.cab, 'Room Level', '把虚拟房间反射混入箱体信号。它增加距离感和宽度，和 IR 本身的尾部长度无关。', 'DynaCab Room 页');
  patch(blocks.cab, 'Auto Align', '按四个槽位的到达时间自动移动 IR，减少混合时的梳状滤波。自动对齐后仍可用 Mic Distance / Delay 做创造性偏移。', 'DynaCab 多槽混合');

  patch(blocks.delay, 'Feedback', '把延时输出送回输入的比例。模拟、磁带和 BBD 类型会在每次回送时继续变暗或失真，数字类型则更接近等电平重复。', '单路延时类型');
  patch(blocks.delay, 'Mix', '干声与延时输出的比例。并联使用时先保持干声，再用 Mix 加入重复，Kill Dry 则用于全湿串联链路。', '所有 Delay 类型');
  patch(blocks.delay, 'Drive', '延时回路内部的饱和量。它只让重复变脏，适合在保留干声清晰度的同时增加磁带或模拟染色。', '支持 Drive 的类型');
  patch(blocks.delay, ['Compander', 'Compander Time', 'Compander Threshold'], '控制回声回路的压扩。Threshold 决定何时动作，Time 决定包络速度，三者一起可把重复做得更平、更短或更有泵动。', '支持 Compander 的类型');
  patch(blocks.delay, 'Motor Speed', '改变磁带运行速度。它同时影响延时时间和重复的音高，适合做滑音式 wow/flutter；数字延时没有这一耦合。', 'Mono Tape、Stereo Tape、Lo-Fi Tape 等磁带类型');
  patch(blocks.delay, 'Diffusion Mix', '把离散回声分散成更密的尾音。提高后会牺牲拍点清晰度，换来延时与混响之间的连续空间。', '支持扩散的类型');

  patch(blocks.reverb, ['Early Level', 'Late Level'], 'Early Level 控制最先到达的反射，决定房间边界和距离感；Late Level 控制密集尾音，决定持续感。两者一起调可把同一个 Hall 做近场或远场。', 'Room、Hall、Chamber 等早晚反射结构');
  patch(blocks.reverb, ['Early Diffusion', 'Late Input Mix'], 'Early Diffusion 让早期反射更快融合，Late Input Mix 则决定后续尾音接收多少输入。前者影响空间边界，后者影响尾音被持续激发的程度。', '支持早期或晚期扩散的类型');
  patch(blocks.reverb, ['Ducker Threshold', 'Ducker Attenuation', 'Ducker Release'], 'Ducker 在干声演奏时压低混响。Threshold 决定何时触发，Attenuation 决定压低多少，Release 决定停弦后尾音多久恢复。', '支持 Ducking 的类型');
  patch(blocks.reverb, ['Mod Depth', 'Mod Rate'], '尾音调制的深度与速度。Depth 增加音高和空间的摆动幅度，Rate 决定摆动周期，Plate 与 Cloud 的密度会让同样设置听起来不同。', '支持尾音调制的类型');

  patch(blocks.compressor, 'Detector Type', 'RMS 以平均能量决定压缩，Peak 更快抓住拨片尖峰，RMS+Peak 兼顾两者。先选 Detector，再用 Attack 判断音头保留多少。', '支持 Detector Type 的类型');
  patch(blocks.compressor, 'Attack Time', '压缩器开始降低增益的速度。更快会削平拨片，较慢会让起音穿过后再压缩。', '所有支持时值的压缩类型');
  patch(blocks.compressor, 'Release Time', '增益恢复速度。太短会产生泵动，太长会让下一颗音仍处于压缩。', '所有支持时值的压缩类型');
  patch(blocks.compressor, 'Sidechain Source', '决定检测器听哪一路信号。用外部或行输入做侧链时，压缩量由控制信号决定，干声路径仍可保持原来的频谱。', '支持侧链的类型');

  patch(blocks.gate, 'Threshold', '门或扩展器开始动作的电平。Gate 会在低于阈值时快速关断，Expander 则按 Ratio 渐进衰减。', 'Gate、Expander 与 Noise Reducer');
  patch(blocks.gate, 'Ratio', '决定低于门限的信号衰减曲线。高 Ratio 更接近硬门，低 Ratio 更像自然的下扩。', 'Expander 与 Noise Reducer');
  patch(blocks.gate, 'Hold', '信号跌破阈值后保持完全打开的时间。适当增加可防止断奏尾音被过早截断。', 'Gate 与支持 Hold 的类型');

  patch(blocks.mbc, ['Low/Mid Crossover Frequency', 'Mid/High Crossover Frequency'], '两条分频线决定低、中、高三段各自接收哪些频率。改变交叉点会同时改变该段的压缩量与下一段的余量，应先定分频再调 Threshold。', 'Multiband Compressor');
  patch(blocks.mbc, ['Low Attack', 'Mid Attack', 'High Attack'], '该频段压缩器的起动时间。低频较慢可保留踢击的冲击，高频较快可控制拨片和齿音。', '对应频段');
  patch(blocks.mbc, ['Low Release', 'Mid Release', 'High Release'], '该频段增益恢复时间。低频过短会泵动，高频过长会让连续拨弦变暗。', '对应频段');

  patch(blocks.pitch, 'Tracking', '跟踪输入音高的稳定时间。更快能跟上推弦与速弹，但更容易把噪声当成音高；更慢则更稳，起音会有少量延迟。', '支持 Tracking 的 Pitch 类型');
  patch(blocks.pitch, ['Pitch Quantize', 'Formant Correction / Formant Correct'], 'Pitch Quantize 把检测到的音高吸附到离散音程，Formant Correction 则在移调后补偿共振峰。前者改变音程选择，后者改变声音像不像原来的乐器。', '支持量化或共振峰校正的类型');
  patch(blocks.pitch, 'Feedback Type', '决定移调或延时回路如何回送。不同类型会改变反馈中的音高、滤波和空间位置，反馈量高时差异会逐次累积。', '支持 Feedback Type 的类型');
  patch(blocks.pitch, 'Splice 1 Time', '移调算法在切换片段时的交叉衔接时间。较短更利落，较长更平滑但会增加瞬态拖影。', '支持 Splice 的类型');

  patch(blocks.vocoder, ['Number of Bands', 'Min. Frequency', 'Max. Frequency'], 'Number of Bands 决定分析滤波器的颗粒数，Min/Max Frequency 决定它们覆盖的频带。先设覆盖范围，再用 Band Level 做局部共振塑形。', 'Vocoder');
  patch(blocks.vocoder, ['Filter Resonance', 'Frequency Shift'], 'Resonance 增加每个分析带的峰值，Frequency Shift 则整体移动载波频带。前者改变尖锐度，后者改变元音和金属感。', 'Vocoder');
  patch(blocks.vocoder, 'Freeze', '冻结当前分析包络。开启后，输入停止仍可保持上一瞬间的元音或噪声形状，适合做持续的机器人和弦。', 'Vocoder');
  for (let i = 1; i <= 24; i++) {
    patch(blocks.vocoder, 'Level ' + i, '第 ' + i + ' 个分析频带的载波电平。编号从低频到高频排列，低编号塑造基音与胸腔感，高编号塑造齿音和空气感。', 'Vocoder');
    patch(blocks.vocoder, 'Pan ' + i, '第 ' + i + ' 个分析频带的声像。低编号移动会改变主体位置，高编号移动更像把齿音和空气铺到两侧。', 'Vocoder');
  }

  for (const block of Object.values(blocks)) {
    if (block.compareHint) continue;
    if (block.id === 'cab') block.compareHint = '先匹配扬声器尺寸和输入电平，再比较麦克风位置、轴向和离轴衰减。相同 1×12 或 4×12 规格内，扬声器型号和位置通常比箱体名称更容易改变起音。';
    if (block.id === 'reverb') block.compareHint = '先把 Mix 和总电平匹配，再比较早期反射、尾音密度、亮度和调制。Room、Hall、Plate 与 Spring 的差异首先来自反射结构，预设名称只表示一种起点。';
    if (block.id === 'drive') block.compareHint ||= '先匹配输出电平，再比较削波方式、低频削减、中频峰值和压缩。相邻型号的名称相似时，优先听闷音起音与单音尾音。';
    if (block.id === 'delay') block.compareHint = '先匹配干湿比和第一次重复的电平，再比较回送中的衰减、调制、扩散与声像。Digital、Analog、Tape、BBD 和 Reverse 的差异主要出现在每次重复如何退后或变形。';
    if (block.id === 'compressor') block.compareHint = '先用相同 Threshold 与输出电平试听，再比较 Detector、Attack、Release 和 Knee。VCA、Optical、JFET、Vari-Mu 与 Dyna Comp 的区别会同时影响音头、尾音和谐波。';
    if (block.id === 'gate') block.compareHint = '先区分 Gate 的硬关断与 Expander 的渐进衰减，再调整 Threshold、Hold 和 Release。低音闷音、单线圈底噪和长延音需要不同的门限动作。';
    if (block.id === 'mbc') block.compareHint = '先设低中、高三段交叉频率，再分别比较每段的 Threshold、Ratio、Attack、Release 和 Level。低频的泵动、高频的拨片和中频的存在感应分开试听。';
    if (block.id === 'pitch') block.compareHint = '先选跟踪方式和调性，再比较声部数量、Detune、Shift、Delay 与 Feedback。Detune 改宽度，Chromatic 改固定音程，Diatonic 根据 Key 和 Scale 改和声功能。';
    if (block.id === 'vocoder') block.compareHint = '先用 Number of Bands 和 Min/Max Frequency 定义分析网格，再用 Resonance、Shift、Freeze 与每个频带的 Level/Pan 塑形。低编号频带决定主体，高编号频带决定齿音与空气感。';
    if (block.id === 'chorus') block.compareHint = '先匹配 Rate、Depth 和 Mix，再比较延迟线数量、声部相位与预置滤波。CE、Dimension、Tri-Chorus、Tape 和 Digital 的宽度来源不同。';
    if (block.id === 'phaser' || block.id === 'flanger') block.compareHint = '先匹配扫频速度和深度，再比较级数、反馈、过零方式和立体声相位。听长音时关注峰谷移动，听断奏时关注音头是否被抵消。';
  }
})();
