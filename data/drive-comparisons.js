// Source links supplement each model's Blocks Guide entry. The listening tests
// are editorial suggestions, not measurements of the hardware or the model.
(() => {
  'use strict';

  const blocks = Object.fromEntries(window.ATLAS_PARTS.flatMap(p => p.blocks || []).map(b => [b.id, b]));
  const drive = blocks.drive;
  const wah = blocks.wah;
  const notes = drive?.sources?.find(s => s.url?.endsWith('.zip'))?.url;
  const riot = 'https://www.suhr.com/product/riot/';
  const turbo = 'https://www.ibanez.com/jp/products/detail/ts9dx_99.html';
  const bossOD = 'https://articles.boss.info/40-years-of-the-boss-sd-1-super-overdrive/';
  const bbAT = 'https://users-new.xotic.us/shop/product/x102abbpat01-bbp-at-4716';
  const vox = 'https://voxamps.com/wp-content/uploads/2021/12/V845_V846HW_V847_OM_EFGSJ3.pdf';
  const advanced = 'https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=43';

  function compare(block, group, entries) {
    if (!block) return;
    for (const [name, difference, source] of entries) {
      const model = block.models.find(m => m.name === name);
      if (!model) continue;
      model.compareGroup = group;
      model.difference = difference;
      if (source) model.compareSource = source;
    }
  }

  if (drive) drive.compareHint = '用同一段干吉他录音，固定 Amp 和 Cab，让各型号从默认值开始。听踏板本身时用清音音箱，调 Drive 块的 Level 配平。听推箱效果时保留推入音箱的电平差，在 Cab 之后调到同样响再切换。';

  compare(drive, 'Tube Screamer 与改装型', [
    ['T808 OD', 'TS-808 是这组的参照。先用小 Drive 弹低弦闷音，再把 Dry Level 从默认的 100% 调低，听音色电路前混入的干声怎样托住音头。', advanced],
    ['T808 Mod', 'Fractal 综合了几种常见的 Tube Screamer 改法，没指定单一改装套件。先与 T808 OD 对齐失真量，交替弹空弦低音和高音双音，听低频厚度与高音毛边能否同时保留。'],
    ['Maxoff 808', '同样叫 808，Maxoff 对应 Maxon OD808，T808 OD 对应 Ibanez TS-808。让两者把同一台音箱推到刚要破音，轻重交替拨一根弦，比较哪一档力度开始压住音头。'],
    ['Valve Screamer VS9', '这是标准 TS9 的参照，适合和 TS9DX 两档比较。先用桥拾音器扫开放和弦，再换低弦闷音，听中频突出的同时低音收掉多少。'],
    ['TS9DX +', 'Ibanez 将 + 档描述为比标准 TS9 略粗糙。沿用 VS9 的 Drive 和 Tone 重弹五、六弦，听低弦起音多出来的颗粒。', turbo],
    ['TS9DX Hot', 'Ibanez 把 Hot 档的重点放在提升中频。先与 + 档配平响度，在相同伴奏里弹一段三、四弦旋律，听哪一档更容易从和弦里穿出来。', turbo]
  ]);

  compare(drive, '中频推动与低音调节', [
    ['OD-One Overdrive', 'BOSS OD-1 原型只有电平和过载量两项，适合做非对称削波的参照。保持附加 EQ 平直，轻拨再重扫，和 Super OD 比较破音出现时的中频轮廓。', bossOD],
    ['Super OD', 'SD-1 延续 OD-1 的非对称削波，并在原踏板上增加 Tone。让两款达到相近破音量，先把高音弦亮度调近，再听低弦闷音的清晰度。', bossOD],
    ['77 Custom OD', 'M77 能单独调 100 Hz，补低音时可以少动 Tone。固定增益，交替弹低弦和高把位双音，听低弦变厚时高音有没有失去轮廓。', 'https://www.jimdunlop.com/mxr-custom-badass-modified-o-d/'],
    ['Full OD', 'Full-Drive 适合拿来听持续的中频和轻微压缩。与 Super OD 轮流推微破音箱，弹一下强音再接两个弱音，听弱音能否跟上前一个音。'],
    ['Eternal Love', 'Lovepedal Eternity 的听辨重点在中频延音和上方的亮边。与 Full OD 配平后，先弹连奏再改成逐音拨弦，听拨片声从持续音里露出多少。']
  ]);

  compare(drive, 'Timmy 削波开关', [
    ['Timothy Mid', 'Mid 指开关居中，适合作为另外两档的参照。Bass 和 Treble 顺时针都做衰减，先把它们固定，再逐渐加重拨弦，记住开始出现毛边的力度。', notes],
    ['Timothy Up', '上档可先查 Advanced 页正负两侧的二极管数量和型号，判断削波是否对称。再与 Mid 等响比较同一颗长音从强拨到衰减时的谐波变化。'],
    ['Timothy Down', '下档切换的是削波组合。保持三档的增益与音色相同，先比较一强一弱两下扫弦的音量差，再听重拨时和弦内声部是否挤在一起。']
  ]);

  compare(drive, 'Bluesbreaker 与 Morning Glory', [
    ['Blues OD', 'Marshall Bluesbreaker 是这组比较轻破音的起点。先调到轻拨干净、重拨略破，再和 Tone of Kings 比较三和弦里最轻的那根弦。'],
    ['Tone of Kings', 'King of Tone 是 Bluesbreaker 的衍生设计。用和 Blues OD 相近的破音量弹一段双音推弦，听高音在下方持续音里能否单独听清。'],
    ['Sunrise Splendor', 'Morning Glory 保留高频的常规档。用桥拾音器轻扫一、二弦，再换 Hi-Cut，听拨片刚碰弦的亮边和随后延音的差距。'],
    ['Sunrise Splendor Hi-Cut', '同一款 Morning Glory 打开高频衰减开关。先保持 Tone 和增益不变，比较强拨的尖声收掉多少，再决定要不要把 Tone 往回补。']
  ]);

  compare(drive, 'Xotic 推动与前级', [
    ['Esoteric RCB', 'RC Booster 适合当低增益参照。先配到与旁通一样响，再切到 ACB，比较轻拨和重拨之间还剩多少音量差。'],
    ['Esoteric ACB', 'AC Booster 比 RC 更适合让踏板本身产生破音。用干净音箱逐步增加 Drive，听开放弦从清脆变成带毛边时，低音有没有先糊起来。'],
    ['Esoteric Bass RCB', 'Bass RC 是给贝斯的版本。两款 RC 都先把低音调节放回中位，在最低空弦与高八度间切换，听根音厚度和指尖声的比例。'],
    ['BB Pre', 'Fractal 在固件 20.04 将普通 BB 更新到 1.5 版电路。和 AT 版等响弹同一个长音，听拨弦那一下比后面的持续音突出多少。', notes],
    ['BB Pre AT', 'Andy Timmons 版取法 2005 年的初版 BB，Xotic 强调它平滑的压缩感。与普通 BB 配平，试一组推弦接击勾弦，听弱音能否平顺衔接。', bbAT]
  ]);

  compare(drive, '低增益与弦间清晰度', [
    ['Heartpedal 11', 'OD11 可用 Bass Cut 单独控制进入过载的低频。边弹六弦边收低音，和 Jam Ray 比较最低音变清楚时，高音弦还剩多少厚度。'],
    ['Jam Ray', 'Jan Ray 适合在刚破音的位置听触弦变化。与 Guardian Photon Speed 配平，先轻扫开放和弦再加重低音，听破音是从根音还是高音先冒出来。'],
    ['Guardian Photon Speed', 'Lightspeed 适合检查常开轻过载对原声的影响。先调到与旁通等响，再和 Jam Ray 轮换，比较指弹改拨片时保留下来的力度差。'],
    ['Paradigm Shifter', 'Gain Changer 可从轻微毛边试到更连续的失真。与 OD11 先配到相近的轻破音，再各加一点增益，听和弦里的三度音何时开始模糊。']
  ]);

  compare(drive, '主音过载与低频塑形', [
    ['Klone Chiron', 'Klon 在较低增益时干声的轮廓很明显。固定模块 Mix，用同一段单音从小增益加到中等，和 Zen Master 比较清脆音头与饱和尾音的比例。'],
    ['Zen Master', 'Zendrive 的 Voice 会改变进入削波的低频。先固定 Tone 调 Voice，把低弦从松厚收到紧实，再用 Tone 处理高音弦的亮度。'],
    ['Nobelium OVD-1', 'ODR-1 的低切开关在这里由 Bass Response 模拟，1.0 对应开，5.0 对应关。先固定 Spectrum 听低音闷弦，再与 Griddle Cake 的扩展低频比较。', notes],
    ['Griddle Cake', 'Hot Cake 的 XLF 扩展低频可用 Bass Response 调到最大来模拟。固定 Presence，交替弹低音空弦和高音双音，听加厚低音后双音是否还分明。', notes],
    ['Gauss Drive', 'Mesa Flux-Drive 适合拿来对照较浓的主音。先和 Zen Master 调到相近延音，重拨后慢慢收小吉他音量，听破音何时退回干净音。']
  ]);

  compare(drive, '推动器的频段选择', [
    ['Micro Boost', 'MXR Micro Amp 是宽频运放推动的参照。用有余量的清音音箱先听旁通差异，再把同样电平送入微破音箱，区分音量增加和失真增加。'],
    ['FAS Boost', 'Fractal 自研推动器适合直接和 Micro Boost 对照。先把进入音箱的电平调近，交替弹低弦根音和一弦泛音，听两端的平衡。'],
    ['Treble Boost', '侧重高音与中高频，进入破音前已削弱一部分低音。和 Mid Boost 交替推同一台偏暗的音箱，听低弦变轻多少、拨片尖声增加多少。'],
    ['Mid Boost', '把增益集中在中频，适合在乐队里凸显单音。先和 Treble Boost 配平，在伴奏里弹三弦推弦，比较持续音与拨片声谁更突出。'],
    ['Shimmer Drive', 'Fractal 专为推动无主音量旋钮的音箱设计。选一台刚开始破音的老式音箱，和 Micro Boost 轮换，听扫弦时最高两根弦能否越过低音。']
  ]);

  compare(drive, '低调弦与高增益推动', [
    ['Horizon Precision Drive', 'Attack 调整低频松紧，Bright 负责高频。先固定 Bright，用快速低弦闷音找出每一下都收得住的位置，再与 Bosom Boost 对比拨片声。'],
    ['Bosom Boost', 'Buxom Boost 的 Tight 能在推动音箱前收低音。先关小音箱增益听低音被削去多少，再恢复增益，和 Horizon 比较停顿是否干净。'],
    ['Integral Pre', 'TC Integrated Preamp 可以分开调进音箱的低音和高音。先削低音使闷音接近 Horizon，再单独补高音，听拨片边缘和弦噪是否一起增多。']
  ]);

  compare(drive, 'FET 与延迟器前级', [
    ['FET Boost', 'Fractal 这款推动器带轻柔的削波。先在干净音箱前加大 Drive，和 FET Preamp 比较强拨尖峰何时开始变圆。'],
    ['FET Preamp', '用场效应管前级作参照，先固定低增益，让单音从轻拨逐步变成重拨。对照 FET Boost，听音头变软时还能保留多少响度变化。'],
    ['SDD Preamp', '取自 Korg SDD-3000 的输入前级，回声要由独立 Delay 产生。把它和 FET Preamp 轮流放在同一个 Delay 前，听第一次重复里拨片声的明暗。']
  ]);

  compare(drive, 'Colorsound 推动与过载', [
    ['Colortone Booster', 'Power Boost 模型增设了 Master 控制。先以小增益推微破音箱，再保持最终响度加大增益，和 Colortone OD 比较低音先变厚还是先变毛。', notes],
    ['Colortone OD', 'Overdriver 模型也增设了 Master 控制。把两款都接入清音音箱，逐渐增加增益，听低把位双音何时从过载变得接近法兹。', notes]
  ]);

  compare(drive, '电子管过载与音色控制', [
    ['Tube Drive 3-Knob', '三旋钮 Tube Driver 原型使用 12AX7，音色由单个旋钮统调。与四旋钮版调到相近亮度，再听低弦能否保留同样的厚度。'],
    ['Tube Drive 4-Knob', '四旋钮 Tube Driver 原型把低音和高音分开。先让低弦比三旋钮版紧一些，再把高音调到推弦尾音仍有亮度。'],
    ['Tube Drive 5-Knob', '五旋钮对应 Dean Markley Overlord，原型多了独立中频控制。先配平高低音，再调中频，听单音能否从伴奏中浮出来。']
  ]);

  compare(drive, 'RAT 与高频衰减控制', [
    ['Rat Distortion', '标准 RAT 的 Filter 顺时针收暗。先让拨片的尖声刚好消退，再切到 Fat Rat，比较低弦根音有多饱满。'],
    ['Fat Rat', 'Fractal 修改了 Rat Distortion，使声音更厚、更平滑。先保持 Filter 不变听低弦，再略微调亮，检查上方和弦音能否恢复清晰。'],
    ['MCMLXXXI Drive', '1981 DRV 用 Cut 控制亮度。先把 Cut 和 RAT 的 Filter 调到听感一样亮，再从轻拨加到重扫，听和弦内声部何时连成一片。']
  ]);

  compare(drive, 'DOD 250 与 MXR Distortion+', [
    ['OD 250', '未带后缀的是较晚的黄色版 DOD 250。先用较小增益推微破音箱，再切灰色版，听黄色版的推弦起音是否更亮。'],
    ['OD 250 Gray', 'Gray 对应早期灰色版 250。与黄版轮流接入清音音箱，逐步增加增益，听低弦重拨开始带毛边时，灰版的根音是否更厚。'],
    ['Plus Distortion', 'Plus 指 MXR Distortion+，原型使用锗二极管削波。把增益从低调高，与两款 250 比较强拨的音头和接近法兹的长音。', 'https://www.jimdunlop.com/content/manuals/M104.pdf#page=2']
  ]);

  compare(drive, 'Suhr Riot 三档削波', [
    ['Suhr Riot LED (L)', '左档采用 LED 削波，Suhr 强调它对吉他音量的响应。让琴上音量从全开退至一半，与中档比较哪一档先露出清晰弦声。', riot],
    ['Suhr Riot LED/Si (M)', '中档混合 LED 和硅二极管，原厂强调扎实的中频和紧实的低音。与左右档等响弹低弦闷音，再加一根开放高音弦听分离度。', riot],
    ['Suhr Riot Ge (R)', '右档采用锗二极管，Suhr 把它定位为复古高增益。与中档交替弹双音推弦，比较持续音里两个音高能否清楚分开。', riot]
  ]);

  compare(drive, 'OCD 峰值开关', [
    ['Compulsion Distortion LP', 'OCD 的 LP 档适合保留轻破音和弦的轮廓。固定增益，和 HP 等响轻扫高音三根弦，听拨片边缘是否柔和下来。'],
    ['Compulsion Distortion HP', 'HP 档更强调中高频冲击。先把输出配到与 LP 一样响，再用低音强力和弦接高把位单音，听旋律的突出程度。']
  ]);

  compare(drive, 'BOSS DS-1 与改装型', [
    ['DS1 Distortion', '固件 27.03 将标准模型更新到 DS-1 第二版规格。先把 Tone 从偏暗调到刚能听清拨片，再与 Mod 配平，比较强拨的尖声和余音。', notes],
    ['DS1 Distortion Mod', '这是 DS-1 的 Seeing Eye 改装版。固定 Tone 和增益，在 Advanced 页对照两款的二极管设置，再比较强弱交替扫弦时的压缩感。']
  ]);

  compare(drive, '英式高增益与中频轮廓', [
    ['Shred Distortion', 'Marshall Shred Master 可用 Contour 改变中频轮廓。让和弦循环播放，一边扫 Contour 一边与 Box o’ Crunch 比较，找出根音仍厚、旋律又听得清的位置。'],
    ["Box o' Crunch", 'MI Audio Crunch Box 用 Tone 修饰高频边缘。先和 Shred 调到相近亮度，再弹断奏接长音，比较中频厚度与停顿时的干净程度。'],
    ['Angry Chuck', 'JHS Angry Charlie 适合对照英式音箱失真的中频密度。把它与 Crunch Box 接入同一台清音音箱，先听五度和弦，再加三度音检查和弦是否拥挤。']
  ]);

  compare(drive, '金属失真的频率重心', [
    ['M-Zone Distortion', 'MT-2 原型可调中频中心。先略微提升 Mid，再扫 Mid Frequency 找到最突出的频段，和 Swedish Metal 比较这段频率对闷音的影响。', 'https://www.boss.info/global/products/mt-2/downloads/'],
    ['Swedish Metal', 'HM-2 的标志是低音和上中频一起突出的锯切声。先固定失真量，逐步增加 High，与 M-Zone 等响比较持续和弦上的粗糙边缘。']
  ]);

  compare(drive, '不同削波设计的失真', [
    ['Sonic Drive', 'Ibanez SD9M 适合检查失真较重时的高音清晰度。把 Tone 收到不刺耳，和同厂 MT10 模型交替弹低音持续、高音移动的和弦。'],
    ['MOSFET Distortion', 'Ibanez MT10 以 MOSFET 电路为特色。先把增益调低，和 Sonic Drive 配平后从指弹换到拨片，听中频从清楚变粗的过渡。'],
    ['FAS LED-Drive', 'Fractal 以 LED 削波设计的失真。与 MOSFET Distortion 调到相近饱和度，强拨后放任琴弦衰减，听起音和持续音的音量差。'],
    ['Hoodoo Drive', 'Voodoo Lab Overdrive 适合比较低增益下的颗粒感。与 FAS LED-Drive 交替弹双音，逐渐收小吉他音量，听粗糙的边缘何时消退。']
  ]);

  compare(drive, 'Big Muff 的年代与低音版本', [
    ['PI Fuzz', '标准版可作为比较各代 Muff 的起点。先打开 Tone Switch、关闭 Wicker，等响比较各版，再单独开 Wicker，听高音弦多出的毛边。', notes],
    ['PI Fuzz - Triangle', 'Fractal 以 1971 年的第一代 Triangle 为参照。与 Ram’s Head 保持相同的 Wicker 和 Tone Switch 状态，弹一个缓慢分解和弦，听各弦起音如何融入前一根弦的余音。', notes],
    ["PI Fuzz - Ram's Head", '参照 1970 年代中期的第二代 Ram’s Head。和 Triangle 配平后先弹长推弦，再让另一根弦同时发声，听延音里还能分清多少细节。', notes],
    ['PI Fuzz - Russian', 'Fractal 指南列为 Sovtek Deluxe，27.03 固件说明则称原型为 Sovtek “Civil War”。用低把位五度和弦对照 Triangle，听厚重的低音是否盖住上方声部。', notes],
    ['PI Fuzz - Bass', '30.00 固件说明将贝斯版原型列为 Deluxe Bass Big Muff Pi。先把这款和 Russian 的 Mix 都设为 100%，比较低音基音，再决定要不要混回干声。', notes]
  ]);

  compare(drive, '经典法兹的起音与衰减', [
    ['Face Fuzz', 'Fuzz Face 的反应可用吉他音量旋钮检验。先全开弹一段，再逐渐收小，和 Bender Fuzz 比较毛边退去后还剩多少清音。'],
    ['Bender Fuzz', 'Tone Bender 的辨识点在上中频和粗糙的延音。与 Face Fuzz 配平，反复弹高把位双音，听强拨后两根弦是各自延续还是糅成一团。'],
    ['Master Fuzz', 'Maestro Fuzz-Tone 适合听短促、带锯齿感的起音。用同一个断奏乐句对照 Hard Fuzz，最后一个音留长，听尾音是渐弱还是突然断开。'],
    ['Hard Fuzz', 'Fractal 采用六十年代风格的硬削波。先与 Master Fuzz 等响轻拨，再重击低弦，比较音头被削平后还剩多少力度变化。']
  ]);

  compare(drive, '带高八度的失真与法兹', [
    ['Octave Distortion', 'Tycobrahe Octavia 的高八度适合用单音辨认。选琴颈拾音器在十二品附近弹奏，再加第二个音，与 Super Fuzz 比较八度声何时被杂音盖住。'],
    ['Super Fuzz', 'Univox 模型可用 Tone 移动频响的凹口，用 Bias 改变八度感。先固定 Tone，围绕默认值小幅调 Bias，和 Octave Distortion 比较基音上方的高八度。', notes]
  ]);

  compare(drive, '磁带饱和与数字失真', [
    ['Tape Distortion', '过载磁带机的饱和会让强拨尖峰变圆。逐渐提高 Drive，和 Bit Crusher 对照，听尾音变弱时是否还能自然衰减。'],
    ['Bit Crusher', 'Bit Reduce 表示从 24 位减去的位数，设为 20 就只剩 4 位。先听长音尾部的台阶感，再恢复位深、单独降低 Sample Rate，听滑音时折返的杂音。', advanced]
  ]);

  compare(drive, '贝斯前级与直录', [
    ['NoAmp Bass DI', '这款 Bass Driver DI 保留扬声器模拟。先旁通外部 Cab，与 Pre 在同样的 Blend 下等响比较，听拨片高频被收掉多少。', notes],
    ['NoAmp Bass Pre', '与 DI 版共用 Bass Driver 前级，移除了扬声器模拟。先直听两款的高频差别，再只给 Pre 接独立 Cab，比较箱体如何改变弦噪和齿感。', notes],
    ['Blackglass 7K', 'B7K 的 Grunt 相当于输入低切，Attack 调整进入削波的高频。先用 Grunt 保住低弦轮廓，再用 Attack 调拨片声，和 NoAmp Bass Pre 对照。', notes],
    ['Royal Bass DI', 'Drive 设为 5.00 时增益对应原版 Noble 前级，继续增大可进入额外的过载范围。先与 NoAmp Bass DI 等响比较指弹低音，再调 Low Cut 收掉过重的低频。', notes]
  ]);

  if (wah) wah.compareHint = '固定哇音在失真前或后的同一位置，用同一段录音，按完整的一次扫频配平响度。先保留各型号默认设置，对比脚跟、中点、脚尖，再统一频率上下限，分辨踏板曲线和共鸣强弱的影响。';

  compare(wah, '经典 Vox 与 Cry Baby', [
    ['Clyde', '以早期 Vox Clyde McCoy 为参照，重点听行程中段像人声的转折。按住同一颗长音，与 VX846 轮流缓慢踩过中点，记下元音变化最集中的位置。'],
    ['VX846', 'Vox 为 V846-HW 原型选用定制电位器，追求均匀扫频。先与 VX845 对照长音，再把两款的 Control Taper 设成同一曲线，听转折位置是否仍有差别。', vox],
    ['VX845', '这款 V845 适合作为 Vox 清音节奏的参照。与 VX846 轮流踩到脚跟和脚尖，听低处保留多少和弦厚度、高处是否只剩拨片声。', vox],
    ['Cry Babe', 'Cry Baby 适合对照 Vox 系列的中高频共鸣。先把踏板停在前半程和后半程各一个位置，弹同一句主音，再调 Q Tracking 让靠近脚尖时的峰值柔和下来。']
  ]);

  compare(wah, '带通扫频与放克节奏', [
    ['FAS Wah', 'Fractal 自定义带通哇音适合单独听 Resonance Q。把踏板停在中间，逐渐增大 Q，听宽阔的频段如何收成突出的窄峰，再与 Funk Wah 比较。'],
    ['Funk Wah', 'Fractal 以《Shaft》式放克节奏为目标调音。让左手消音，弹十六分音符切分，与 FAS Wah 交替做短行程扫频，听每次重音能否发出清楚的元音。']
  ]);

  compare(wah, '大幅扫频与特殊共鸣', [
    ['Color-Tone', 'Colorsound 的听辨重点是整个行程的音域跨度。先从脚跟扫到脚尖，与 Mortal 比较两端落点，再拉近 Minimum Frequency 和 Maximum Frequency，听中段是否更易控制。'],
    ['Mortal', 'Morley 适合用持续主音检查踏板前后半程的响应。与 Color-Tone 统一上下限，固定节拍匀速踩动，听最明显的音色变化落在哪一拍。'],
    ['Paragon', 'Tycobrahe Parapedal 适合听共鸣峰如何穿过失真产生的谐波。把它和 Mortal 都放到失真后，缓慢扫过同一颗长音，听峰值是否在某一小段行程突然突出。']
  ]);
})();
