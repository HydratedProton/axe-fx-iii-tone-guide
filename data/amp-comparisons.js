// Exact Type names and visible controls follow the III 33.02 inventory. The
// older Fractal appendix below is a historical reference for names/switches
// only. Listening prompts are editorial comparisons, not measured responses.
(() => {
  'use strict';
  const amp = window.ATLAS_PARTS.flatMap(part => part.blocks || []).find(b => b.id === 'amp');
  if (!amp) return;
  const models = new Map(amp.models.map(model => [model.name, model]));
  const appendix = page => 'https://www.fractalaudio.com/downloads/manuals/axe-fx-2/Axe-Fx-II-Owners-Manual.pdf#page=' + page;
  // Ares 12.05 is a community archive, also listed in the block references.
  const ares = page => 'https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf#page=' + page;
  const firmware = 'https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip';
  const mesa = file => 'https://www.gibson.com/cdn/shop/files/' + file;
  function compare(compareGroup, compareSource, notes) {
    for (const [name, difference] of Object.entries(notes)) {
      const model = models.get(name);
      if (!model) continue;
      Object.assign(model, { compareGroup, difference });
      if (compareSource) model.compareSource = compareSource;
    }
  }

  const brit = 'Brit 800 · 输入、功率与改装';
  compare(brit, 'https://www.marshall.com/us/en/product/jcm800-2203-vintage-reissue-head', {
    'Brit 800 2203 High': '100 W 2203 的高灵敏度输入。先固定 Master，和 Low 等响切换，听同一记强扫弦何时开始破音。',
    'Brit 800 2203 Low': '同一台 2203 的低灵敏度入口，前级更容易保持清音。用 Level 补响度，听和弦重音和轻音之间还差多少。'
  });
  compare(brit, firmware, {
    'Brit 800 2204 High': '50 W 2204 的高灵敏度入口，旧固件的 Brit 800 后来改为这个名字。与 2203 High 对听时逐步推高各自的 Master，每次用 Level 补偿，听低弦重音怎样压缩。',
    'Brit 800 2204 Low': '50 W 2204 的低灵敏度入口。先与同机 High 等响比较清音余量，再切到 2203 Low，保持输入档一致听强拨时的变化。',
    'Brit 800 Studio 20': '20 W Studio Classic SC20H，保留前级 Gain 和 Master 两个旋钮。与 Plexi Studio 20 的双通道音量对照，试着只推 Gain、再配平响度听失真如何增加。'
  });
  compare(brit, appendix(177), {
    'Brit 800 Mod': '改装 50 W 800，取向偏厚、减轻高频的刺感，面板还多出 Depth。与 2204 High 配平后，先听高弦双音，再单独改变 Depth 听闷音的低频尾巴。'
  });
  compare(brit, ares(7), {
    'Brit 800 #34': '这款 #34 改的是 2203 前级的频响，Brit AFS100 1 则模拟 AFD100SCE 的 #34 档。先和 2203 High 调到相近失真与响度，听推弦时的鼻音和高次泛音。'
  });
  compare('Brit AFS100 · 两档模式与同源型号', appendix(177), {
    'Brit AFS100 1': 'AFD100SCE 的 #34 档。先与 2 档等响切换，听开放和弦里各弦是否容易辨认，再和改装 2203 的 Brit 800 #34 对照。',
    'Brit AFS100 2': 'AFD100SCE 的 AFD 档。与 1 档保持同一拾音器和箱体，配平后听快速连奏中弱音能否跟上重音。'
  });
  compare('Brit AFS100 · 两档模式与同源型号', appendix(178), {
    'Brit Super': '同属 AFD100 取向，独立列为电路图版本。用 AFS100 2 作参照，先配平增益感和响度，再听低弦制音后的余响。'
  });
  compare('Brit JM45 · 单路与跳线', appendix(178), {
    'Brit JM45': '用单路作为 JTM45 的基准。和 Jumped 等响切换，听低弦根音和高弦拨片声的比例。',
    'Brit JM45 Jumped': '模拟 JTM45 两个输入通道跳接。逐步加入另一路并用 Level 配平，找出和弦变厚、最高音仍清楚的位置。'
  });

  compare('USA MK IIC+ · Deep、Bright 与改装', appendix(180), {
    'USA MK IIC+': '以不带 Deep、Bright 后缀的 Lead 为基准。固定面板 Bright 和 Treble Shift，每次只换一个后缀、配平后听，避免混淆不同开关。',
    'USA MK IIC+ Bright': '选用 Lead 的亮音版本，保留普通低频轮廓。固定面板上的 Bright，和基础版等响切换，听高把位双音的拨弦边缘。',
    'USA MK IIC+ Deep': '只加入 Deep 的低频增厚。先让前级 Bass 保持较低，配平后比较闷音松手时的低频，和直接推高 Bass 引发的失真作对照。',
    'USA MK IIC+ Deep Bright': '同时选用 Deep 和 Lead 亮音。与 Deep 等响对听可单独辨认亮音，再与 Bright 对听低弦重量。'
  });
  compare('USA MK IIC+ · Deep、Bright 与改装', ares(27), {
    'USA MK IIC++': '双加号标记高增益改型，和 Deep、Bright 两个开关的组合分开看。先降低 Overdrive，把失真量和响度调到接近 IIC+，听轻拨到重拨之间的压缩。'
  });

  compare('USA MK IV · 节奏通道与 Lead 开关', mesa('Mark_4.pdf?v=2623428215835497615'), {
    'USA MK IV Rhythm 1': 'R1 是清音起点，可单独切 Bright。和 R2 等响对听，把吉他音量从一半推到全开，听重音何时产生毛边。',
    'USA MK IV Rhythm 2': 'R2 偏向节奏过载，可调 Fat 和 Pres. Shift。先关 Fat 和 R1 配平，听强扫时的破音，再切 Lead 比较弱音延续多久。',
    'USA MK IV Lead': 'Lead 的基准组合，未选 Mid Gain 和亮音变体。固定 Gain、只推 Overdrive，配平后听从节奏破音进入持续失真的过程。',
    'USA MK IV Lead Bright': '在基础 Lead 上选用亮音，不加 Mid Gain。和 Lead 等响对听高把位双音，分辨拨片摩擦与持续泛音。',
    'USA MK IV Lead Mid': '选用 Mid Gain 档，会改变主音的增益和中频质感。保持 Mid 旋钮不动，和 Lead 配平听连音的饱满度。',
    'USA MK IV Lead Mid Bright': 'Mid Gain 和亮音同时选用。先与 Mid 等响比较起音，再和 Bright 比较持续音，分别判断亮度和中频是否合适。'
  });
  compare('USA MK V · 绿通道与红通道三种模式', mesa('070425-MkV_160928.pdf?v=922277197437092515'), {
    'USA MK V Green': '取自 Mark V 第一通道，适合作为清音基准。把红通道 Gain 调低后配平对听，注意分解和弦里轻拨的内声部。',
    'USA MK V Red IIC+': '第三通道的 IIC+ 模式，侧重紧实的低频和清楚的起音。和独立 USA MK IIC+ 等响对听时，用单只 Gain 匹配对方两只增益旋钮调出的破音量。',
    'USA MK V Red IIC+ Bright': 'IIC+ 模式加亮音。与无后缀版配平，先低 Gain 再高 Gain 弹同一句，听上方泛音怎样随增益改变。',
    'USA MK V Red MKIV': '第三通道的 Mark IV 模式，较 IIC+ 更圆厚。保持 Bright 档一致，等响比较高音推弦的厚度和低弦闷音。',
    'USA MK V Red MKIV Bright': '在 MKIV 的厚度上加入亮音。先和普通 MKIV 等响听拨片轮廓，再和 IIC+ Bright 听单音主体的厚薄。',
    'USA MK V Red XT': 'XT 是 Extreme 模式，强拨的冲击更突出，切换时响度可能大幅改变。先用 Level 配平再与 MKIV 对听连续断奏。',
    'USA MK V Red XT Bright': 'Extreme 模式再开亮音。与 XT 等响切换，听低弦急停前的拨片声，高弦太锐时先试普通 XT。'
  });
  compare('USA JP IIC+ · JP-2C 通道与 Shred', mesa('070494-JP2C-160317-download.pdf?v=1263964903088351154'), {
    'USA JP IIC+ Green': 'JP-2C 第一通道，主打大动态清音。和 Yellow 配平后弹同样力度的分解和弦，听各音衰减时能否分开。',
    'USA JP IIC+ Yellow': '第二通道偏紧实的高增益节奏，未开 Shred。固定 Pres. Shift，和 Red 等响比较快速闷音的起落。',
    'USA JP IIC+ Yellow Shred': '第二通道加 Shred，强化高次泛音。与 Yellow 配平后试听低调弦连拨，判断拨片轮廓是否更清楚。',
    'USA JP IIC+ Red': '第三通道偏向饱和主音，保留常规高频。与 Yellow 等响对听推弦接弱力度勾弦，比较延音和轻音的连贯性。',
    'USA JP IIC+ Red Shred': '第三通道加 Shred，单音高频更突出。先和 Red 等响比较起音锐度，若太尖，再分别回收 Treble 和 Presence。'
  });
  compare('USA Pre · TriAxis 前级模式', appendix(180), {
    'USA Pre Clean': 'TriAxis 清音，前级与后级的 Presence 可分开调。和 LD2 Green 等响对听轻扫，先留意拾音器本身的亮度。',
    'USA Pre LD1 Red': 'Lead 1 的 TX-4 红色模式，和 LD2 Red 分属两套 Lead 电路。把两者调至相近失真与响度，比较低弦的颗粒和制音。',
    'USA Pre LD2 Green': 'Lead 2 绿色档取 Mark IV Mid Gain 方向。保持两只 Presence 不变，和 Yellow 等响听单音中段的厚度。',
    'USA Pre LD2 Yellow': 'Lead 2 黄色档取经典 Mark II 主音方向。与 Green 配平后弹快速交替拨弦，听起音和后续音符是否分明。',
    'USA Pre LD2 Red': 'Lead 2 红色档适合高增益速弹，保留前后级两只 Presence。和 LD1 Red 等响对听，再单调前级 Presence 比较拨弦边缘。'
  });
  compare('MESA · Lone Star 通道', mesa('Lonestar.pdf?v=16959693123235512593'), {
    'Texas Star Clean': 'Lone Star 清音通道，用 Gain 推到强拨刚开始破音。保留 Channel MV 和 Global MV 的设置，用 Level 配平再切 Lead 对听。',
    'Texas Star Lead': '主音通道多出 Overdrive。先固定 Gain 逐步推 Overdrive，等响比较 Clean 的重音和 Lead 的延音。'
  });
  compare('MESA · Triple Crown 通道', mesa('070545-TC100-171121-download.pdf?v=7026000136640819082'), {
    'Triple Crest 2': '对应 TC-100 第二通道 LO。与 3 等响对听，先把吉他音量回收，再听扫弦从清晰到破音的变化。',
    'Triple Crest 3': '第三通道 HI 可获得更深的前级饱和。先关闭前置过载，与 2 配平后听低弦连拨和高音延音。'
  });
  compare('MESA · Bass 400 低频开关', appendix(180), {
    'USA Bass 400 1': 'Bass 400 常规低频档。保留 Bass 旋钮位置，和 2 等响比较空弦与高八度的音量比例。',
    'USA Bass 400 2': '同一台 Bass 400 接入 Bass Shift。与 1 配平再拨最低弦，听基音厚度和指尖触弦声的相对变化。'
  });
  compare('Ampeg · SVT 两版建模', firmware, {
    'SV Bass 1': '保留固件 2.05 之前的 SVT 模型。与 2 使用同一箱体并配平，听低音持续时的中频轮廓。',
    'SV Bass 2': '源自 2.05 重制版，参考 1970 年 SVT、6550 后级和第 3 档中频。等响比较 1，听拨片弹奏的中频穿透力。'
  });

  compare('Marshall Plexi · 100 W 与 Studio', appendix(179), {
    'Plexi 100W High': '1969 年 100 W 的高音通道。与 Normal 等响切换，先把 Gain 放低，听扫弦时细弦起音能否越过低弦。',
    'Plexi 100W Normal': '1969 年 Normal 通道偏重基音。配平后对比 High，听颈拾音器的低弦和弦是否仍有清楚的轮廓。',
    'Plexi 100W Jumped': '1969 年双通道跳线。固定 Treble Gain，渐加 Normal Gain 并用 Level 配平，判断低中频何时开始遮住高弦。',
    'Plexi 100W 1970': '1970 年样机也有两路 Gain，原厂形容它较早期样机暗而平滑。用相近混合比例和 Jumped 等响比较高音双弦的毛边。'
  });
  compare('Marshall Plexi · 100 W 与 Studio', firmware, {
    'Plexi Studio 20': '取自 SV20H，保留 Treble Gain 和 Normal Gain，旧名 Brit Studio 20。与 100W Jumped 配平听强拨压缩，也可和带 Master 的 Brit 800 Studio 20 对照。'
  });
  compare('Marshall Plexi · 50 W 输入与版本', appendix(179), {
    'Plexi 50W High 1': '50 W 的 High Treble 基准。和 High 2 配平后从轻扫到重扫，听高弦破音的颗粒。',
    'Plexi 50W High 2': '历史型号表将它与 High 1 的差别标为第二级多一颗 0.68 μF 阴极旁路电容。等响听高音双弦的亮度与咬劲。',
    'Plexi 50W Normal': 'Normal 单通道，适合先确定低中频厚度。与 High 1 等响切换，听颈拾音器低音弦是否浑浊。',
    'Plexi 50W Jumped': '将普通和高音通道并联混合。先压低 Normal Gain，再逐渐加回并匹配响度，听何时能同时保住根音和拨片声。',
    'Plexi 50W 6550': '取自装 6550 功率管的 1972 年样机。与 6CA7 等响比较重拨压缩时，把差异视作两台完整样机的表现。'
  });
  compare('Marshall Plexi · 50 W 输入与版本', firmware, {
    'Plexi 50W 6CA7': '6CA7 版本的单路输入。先和同版 Jumped 调成相近的亮度和响度，听低把位和弦的基音。',
    'Plexi 50W 6CA7 Jumped': '在 6CA7 版上加入双通道跳线。固定 Normal Gain 并推 Treble Gain，每次用 Level 配平，听拨片轮廓如何露出来。',
    'Plexi 2204': '型号名带 Plexi，原型却是 1981 年 JMP 2204 主音量箱头。可分开推 Gain 和 Master，用 Level 配平后与 High 1 比较破音起点。'
  });
  compare('Hipower · DR103 输入', appendix(179), {
    'Hipower Normal': '普通输入强调音符主体。用清音分解和弦和 Brilliant 等响对听，留意低音弦能否支撑高音。',
    'Hipower Brilliant': '高音输入更突出清脆起音。固定 Presence，与 Normal 配平后听十二品泛音和拨片声。',
    'Hipower Jumped': '把 Brilliant 与 Normal 两路混合。保持 Normal Gain 不动，逐步加入 Treble Gain 并配平，听扫弦何时足够明亮。'
  });
  compare('JS410 · Crunch 与 Lead 色档', appendix(179), {
    'JS410 Crunch Orange': '以橙档作 Crunch 的对比起点。和红档等响切换，听轻扫和重扫能拉开多少失真差距。',
    'JS410 Crunch Red': '红色 Crunch 偏改装 2203 方向。先和 Orange 配平听强力和弦的厚度，再切 Lead Green 比较持续音。',
    'JS410 Lead Orange': 'Lead 的中间增益档。和 Green、Red 等响轮换，试一串击勾弦，找弱音清晰又能连起来的位置。',
    'JS410 Lead Red': 'Lead 中饱和度最高的一档。与 Orange 等响对听，判断换来的延音是否会掩盖快速拨弦。'
  });
  compare('JS410 · Crunch 与 Lead 色档', firmware, {
    'JS410 Lead Green': 'Lead 的低增益起点，属于 Satriani 版 JVM。与同机 Crunch Red 配平，听重音后的衰减和吉他音量回收时的清晰度。'
  });

  compare('AC-20 · 前级管与音色开关', appendix(177), {
    'AC-20 12AX7 Bass': '双三极管 12AX7 配 Bass 档。固定 High Cut，和同管 Treble 档等响听低弦厚度。',
    'AC-20 12AX7 Treble': '12AX7 配 Treble 档。先与同管 Bass 档配平听拨片亮度，再与 EF86 Treble 比较强拨时的破音。',
    'AC-20 EF86 Bass': '五极管 EF86 配 Bass 档。对照 12AX7 Bass，配平清音后逐渐加重右手，听泛音从何时变浓。',
    'AC-20 EF86 Treble': 'EF86 配 Treble 档。与 EF86 Bass 等响听高弦边缘，再固定 Treble 档换 12AX7 比较颗粒。'
  });
  compare('Class-A · AC15 与 AC30 通道', appendix(178), {
    'Class-A 15W TB': 'AC15 的 Top Boost。和 30W TB 使用同一箱体，分别推 Gain 后配平，比较清音转成压缩的过程。',
    'Class-A 30W': '常规 AC30，可用 Bright 和 High Cut 控制亮度。先关 Bright，与 30W Bright 等响听扫弦的高频差别。',
    'Class-A 30W Bright': '来自非 Top Boost 的明亮通道，面板以 Tone 调音色。和 TB 配平，听同一段开放和弦的高音延续。',
    'Class-A 30W Hot': 'AC30HW 的 Hot 档，部分旁路原机音调网络。对照 TB，推 Gain、降低 Master 并配平，听和弦何时粘在一起。',
    'Class-A 30W TB': '30 W Top Boost，Bass 和 Treble 相互影响。保持 High Cut 不变，分别改变这两只旋钮，和 Hot 配平后听清晰度。'
  });
  compare('Class-A · AC15 与 AC30 通道', firmware, {
    'Class-A 30W Brilliant': 'Brilliant 和 Bright 是独立型号，这一款有 Bass、Treble 和 High Cut。与同样可调这三项的 TB 等响对听高音双弦，避免只按名称判断亮度。'
  });
  compare('Matchbox · Chieftain 提升与 DC-30 前级', appendix(177), {
    'Matchbox Chiefman 1': 'Chieftain 的基础版本。先将 Gain 推到重拨刚破音，与 2 等响听轻拨尚余多少清音。',
    'Matchbox Chiefman 2': '加入 Boost 的 Chieftain 版本，增益和高频更突出。调低 Level 与 1 配平，听单音起音与尾音的比例。'
  });
  compare('Matchbox · Chieftain 提升与 DC-30 前级', 'https://www.matchlessamplifiers.com/amplifiers-and-cabinets/c-30', {
    'Matchbox D-30': 'DC-30 的 12AX7 一路可分别调 Bass、Treble。和 EF86 配平后，用同一段琶音听低音与高音能否各自保持轮廓。',
    'Matchbox D-30 EF86': 'EF86 五极管一路改用 Tone 选择音色。固定 High Cut，配平后逐步提高 Gain，和普通 D-30 对比边缘破音。'
  });

  compare('Marshall JMP-1 · 四种音色与 Bass Shift', firmware, {
    'JMPre-1 Clean1': 'Clean 1 偏厚暖。关闭 Bass Shift，与 Clean2 配平后弹低把位大七和弦，听内声部的厚度。',
    'JMPre-1 Clean1 Bass Shift': '在暖色清音上切换低频响应。保持 Bass 不动，与 Clean1 等响比较低弦根音和高弦和声的比例。',
    'JMPre-1 Clean2': 'Clean 2 偏明亮，适合分解和弦。与 Clean1 配平后听高音弦的清脆感，先别改两只 Presence。',
    'JMPre-1 Clean2 Bass Shift': '在明亮清音上加 Bass Shift。和 Clean2 等响对听跳弦琶音，判断低音的变化能否平衡细弦。',
    'JMPre-1 OD1': 'OD1 偏传统英式过载。保持 Bass Shift 关闭，与 OD2 等响听减小吉他音量后恢复多少清音。',
    'JMPre-1 OD1 Bass Shift': '在 OD1 的传统过载上变换低频响应。和 OD1 配平后弹开放五度和弦，听根音会不会盖住上方音。',
    'JMPre-1 OD2': 'OD2 偏集中的高增益。与 OD1 配平后听闷音的分离度，再用 Preamp Presence 调整拨片边缘。',
    'JMPre-1 OD2 Bass Shift': '高增益 OD2 配 Bass Shift。先与 OD2 等响比较低弦连续闷音，再决定是否需要单独调 Bass。'
  });
  compare('Marshall JMP-1 · 四种音色与 Bass Shift', appendix(178), {
    'Brit Pre': '同属 JMP-1 前级取向，面板只列一只 Presence。与 JMPre-1 OD1 配平听中频颗粒，后者还可分开调整前后级 Presence。'
  });
  compare('Cameron CCV · 通道和开关组合', appendix(178), {
    'Cameron CCV 1A': '第一通道的基础版本。与 1B 等响对听，从轻拨到重扫，找出清音边缘。',
    'Cameron CCV 1B': '第一通道的另一种增益设置。和 1A 配平后先弹单音再弹双音，听重音出现破音的时机。',
    'Cameron CCV 2A': '第二通道的 Bright 1、Bright 2 和 Gain Style 均在左位。和 2B 等响比较第二只亮音开关，和 2C 比较增益风格。',
    'Cameron CCV 2B': '以 2A 为基准，只把 Bright 2 切到右位。配平听低至中等 Gain 下的高弦起音，再切 2D 比较 Gain Style。',
    'Cameron CCV 2C': '两只 Bright 在左，Gain Style 在右。和 2A 等响对听重拨后泛音的展开，再切 2D 单听 Bright 2。',
    'Cameron CCV 2D': 'Bright 1 在左，Bright 2 与 Gain Style 在右。先和 2C 配平比较拨片声，再切 2B 听和弦压缩。'
  });
  compare('Cameron Atomica · 两档增益', appendix(177), {
    'Atomica High': '高增益档更容易让轻音持续。和 Low 配平，弹一串击弦再接强力和弦，听弱音和重音的反差。',
    'Atomica Low': '低增益档给右手多留些变化空间。和 High 配平，收小吉他音量听清音恢复程度。'
  });
  compare('Capt Hook · EQ、Boost 与 Edge', appendix(178), {
    'Capt Hook 1A': '第一通道的 EQ 和 Boost 都关。与 1B 等响切换，听清音重拨时的频响和破音一起怎样变。',
    'Capt Hook 1B': '第一通道同时打开 EQ 和 Boost。配平后和 1A 比较音色及压缩，两个开关在这里一起变化。',
    'Capt Hook 2A': '第二通道的节奏音色，Edge 关闭。和 2B 配平后扫强力和弦，听拨片边缘是否合适。',
    'Capt Hook 2B': '第二通道打开 Edge。与 2A 等响比较断奏的起音，再切 3B 保持 Edge 一致听通道变化。',
    'Capt Hook 3A': '第三通道的主音音色，Edge 关闭。与 2A 等响对听长推弦，判断延音是否足够。',
    'Capt Hook 3B': '第三通道打开 Edge。与 3A 配平后弹高音区快句，听拨片轮廓会不会盖住持续音。'
  });
  compare('Dizzy V4 · VH4 面板版本与通道', appendix(178), {
    'Dizzy V4 Blue 2': '蓝面板第二通道，适合从轻破音试起。先与 Blue 3 配平听和弦清晰度，再切 Silver 2 比较同通道的高频。',
    'Dizzy V4 Blue 3': '蓝面板第三通道，偏重型节奏。与 Silver 3 配平听中频位置，再和 Blue 4 比较拨弦动态。',
    'Dizzy V4 Blue 4': '蓝面板第四通道偏饱和主音。与 Blue 3 等响对听弱力度击弦，再切 Silver 4 比较同一长音的泛音。',
    'Dizzy V4 Silver 2': '银面板第二通道，适合试吉他音量回收。与 Blue 2 配平听清音边缘，切 Silver 3 判断是否需要更多增益。',
    'Dizzy V4 Silver 3': '银面板第三通道。与 Blue 3 等响比较低弦闷音的收尾，再切 Silver 2 听重音压缩。',
    'Dizzy V4 Silver 4': '银面板第四通道，饱和度高于同版第三通道。与 Silver 3 配平听延音，再和 Blue 4 比较高音双弦的锐度。',
    'Das Metall': '早期 VH4 电路图取向的独立型号。用 Blue 3 或 Silver 3 作参照，匹配失真量和响度后比较低弦冲击与高频颗粒。'
  });
  compare('Herbie · 第二通道模式与第三通道', 'https://www.diezelamplification.com/manuals/en/Herbert_Manual_25102016.pdf#page=11', {
    'Herbie CH2-': 'Herbert 第二通道较低增益的减号档。和加号档配平，听收小吉他音量后和弦能否恢复清晰。',
    'Herbie CH2+': '第二通道提高增益的加号档。与 CH2- 等响听重拨饱和度，再与 CH3 比较单音延续。',
    'Herbie CH3': '第三通道偏高增益主音。和 CH2+ 配平听推弦和勾弦之间的音量落差。',
    'Herbie MK3': 'MK3 指 Herbert 第三代，CH3 是通道编号。以 CH2+ 为参照，先匹配失真和响度，比较低弦制音与高音延音。'
  });
  compare('ENGL · Savage 轮廓开关与 Powerball', appendix(177), {
    'Angle Severe 1': 'Savage 120 的 Contour 关闭档。固定 Gain 和 Overdrive，与 2 配平听双音和弦的中频。',
    'Angle Severe 2': '同一 Savage 打开 Contour。先不改 Mid，与 1 等响听单音在伴奏里的前后位置。'
  });
  compare('ENGL · Savage 轮廓开关与 Powerball', appendix(178), {
    'Energyball': 'Powerball 高增益取向，面板只有 Gain 控制前级增益。与 Angle Severe 1 等响对听降调断奏，留意低频尾巴。'
  });
  compare('Bogner · Ecstasy 通道与 Structure', appendix(178), {
    'Euro Blue': 'Ecstasy 蓝通道的基础音色。先与 Blue Modern 配平听断奏的起音，再切 Red 比较增益。',
    'Euro Blue Modern': '蓝通道的 Structure 切到 Modern。保持 Bright 和 Presence 不动，与 Blue 等响听强力和弦的颗粒。',
    'Euro Red': '红通道的基础高增益音色。与 Blue 配平对听轻拨的延音，再切 Red Modern 比较低频轮廓。',
    'Euro Red Modern': '红通道搭配 Modern 结构。与 Red 配平听闷音急停，再和 Blue Modern 比较持续音的压缩。',
    'Euro Uber': '取自另一台 Überschall 高增益通道。和 Red Modern 等响对比降调低弦，听基音和失真毛边的比例。'
  });
  compare('Bogner · Fish 机架前级', appendix(177), {
    'Bogfish Brown': 'Fish 的 Brown 偏厚重饱和。与 Strato 等响切换，听高把位主音衰减后保留多少厚度。',
    'Bogfish Strato': 'Fish 的 Strato 偏紧实。和 Brown 配平后比较低弦快速断奏，听两次拨弦之间能否清楚停住。'
  });
  compare('Bogner · Shiva 通道', appendix(180), {
    'Shiver Clean': 'Shiva 清音通道，适合先听不加推动的和弦。和 Lead 配平后，比较扫弦的力度差保留了多少。',
    'Shiver Lead': 'Shiva 主音通道偏突出英式中频。与 Clean 配平，对比双音持续阶段的厚度和泛音。'
  });

  compare('Fender · Champ 两款小功率原型', ares(5), {
    '5F1 Tweed': '经典 Champ 的单端小功率电路，只有一只主要增益旋钮。用 Level 补偿，和 EC 对听轻拨到重拨之间的破音起点。',
    '5F1 Tweed EC': '取自 Eric Clapton 签名 Vibro-Champ。先关闭额外的颤音效果，和 5F1 等响对听强拨中频及和弦的压缩感。'
  });
  compare('Fender · 5F8 Tweed Twin 输入', firmware, {
    '5F8 Tweed Bright': '高功率 Tweed Twin 的亮音通道。保持另一只 Gain 不动，和 Normal 等响比较高弦拨片声。',
    '5F8 Tweed Normal': '普通通道适合先确定根音厚度。和 Bright 配平后弹低把位开放和弦，听低音是否掩盖内声部。',
    '5F8 Tweed Jumped': '两个通道同时进信号。由 Bright Gain 定清晰度，逐渐加入 Normal Gain 并补偿 Level，听扫弦何时变厚。'
  });
  compare('Fender · 棕面板 Concert 与 Super', ares(5), {
    '6G12 Concert': '6G12 Concert 原机常配四只 10 英寸扬声器。先和 6G4 共用一个 Cab，配平后听强拨压缩，再另换 4×10 判断箱体贡献。',
    '6G4 Super': '6G4 Super 原机常配两只 10 英寸扬声器。先和 Concert 等响共用一个 Cab，听 Presence 改变时的高频，再单试 2×10。'
  });
  compare('Fender · Deluxe 早期电路与输入', firmware, {
    'Deluxe 6G3': '棕面板 6G3 的亮通道，面板用 Gain 和 Tone。与 5E3 Bright 配平后听扫弦破音，留意 5E3 多出的另一只通道音量。',
    'Deluxe Tweed Bright': '5E3 亮通道，旧版 Deluxe Tweed 后来改用此名。保持 Bright Gain 不变，转动 Normal Gain 并配平，听两路音量的相互影响。',
    'Deluxe Tweed Normal': '5E3 普通输入，先用 Normal Gain 决定破音量。再缓慢转动 Bright Gain，配平后听高弦轮廓和低弦厚度。',
    'Deluxe Tweed Jumped': '5E3 两路输入跳接，两个通道都直接收到吉他信号。分别把一只 Gain 压低，配平后和对应的单路型号对听。'
  });
  compare('Fender · Princeton 三代原型', appendix(179), {
    'Princetone 5F2': 'Tweed Princeton 的单端后级与单 Tone 控制。和 AA964 配平，听逐步推高 Gain 后强扫和弦的压缩。',
    'Princetone AA964': '取自无混响版 AA964，Bass 和 Treble 可以分调。与 Reverb 等响对听时先关外置混响，听干声破音点。',
    'Princetone Reverb': '1966 年 Princeton Reverb 的放大电路。与 AA964 配平听重音后的尾音，空间感另用 Reverb 模块添加。'
  });
  compare('Fender Bassman 变体', appendix(178), {
    "Dweezil's Bassguy": '取自 Dweezil Zappa 的 1965 年样机，面板突出 Negative Feedback。先与 65 Bassguy Normal 等响对听，再单调反馈量，比较低音收束。'
  });
  compare('Fender · 经典清音与轻破音', null, {
    'Band-Commander': 'Bandmaster 箱头基于 AB763。关 Bright，与 AA763 的 Tremolo Lux 共用箱体并配平，听强拨时的低频支撑。',
    'Tremolo Lux': '黑面板 Tremolux 的 AA763 电路。先关颤音效果，与 Band-Commander 配平，听低把位和弦由净变脏的过程。',
    'Vibrato Lux': '棕面板 Vibrolux 6G11，和名字相近的 Vibroverb 来自不同系列。与 Tremolo Lux 使用同一 Cab 并配平，对比高音双弦的毛边。'
  });
  compare('Fender · 两款 Fat 开关', appendix(179), {
    'JR Blues': 'Blues Junior 的常规档，Gain 与 Master 可分开推。固定 Master，与 Fat 等响比较双音和弦的中频厚度。',
    'JR Blues Fat': 'Blues Junior 接通 Fat 提升。先用 Level 配平，再与普通版比较单线圈重拨时的破音程度。'
  });
  compare('Fender · 两款 Fat 开关', appendix(180), {
    'Vibra-King': 'Vibro-King 的常规档，面板以单只 Gain 掌握推动量。与同机 Fat 配平后，听大动态扫弦的清音余量。',
    'Vibra-King Fat': 'Vibro-King 开启 Fat。和普通版等响切换，听中低音双弦是否更饱满，再比较收小吉他音量的响应。'
  });
  compare('Fender · Vibroverb 电路版本', appendix(180), {
    'Vibrato Verb AA': '黑面板 AA763 版。固定 Bright，和 AB763 配平后逐步提高 Gain，比较低弦破音边缘。',
    'Vibrato Verb AB': 'AB763 是另一版电路。与 AA 使用同一 Cab 并配平，听重拨后基音与泛音衰减的比例。',
    'Vibrato Verb Custom': 'Custom 再版取原机 Mod 开启的状态。和 AB 配平试强力和弦，比较低音压缩和拨片轮廓。'
  });
  compare('Fender · Vibroverb 电路版本', ares(28), {
    'Vibrato Verb': '无后缀的是早期 Vibroverb 模型，另有 AA763 和 AB763 两款明确标出电路的型号。先与 AA 等响对听轻重扫弦的反差。'
  });

  compare('Bludojai · Ojai 与前级旁路', appendix(177), {
    'Bludojai Clean': '清音通道保留三段音调，没有独立的过载控制。和 Lead 配平后弹同一句，听重音破音和轻音延续。',
    'Bludojai Lead': '主音通道保留前级三段音调，可在失真前控制低频。与 PAB 等响对比，先减 Bass 再听低弦分离。',
    'Bludojai Lead PAB': 'PAB 旁路前级音调网络，常规三段旋钮从原机视图消失。用 Level 和 Lead 配平，再听中频集中程度与延音。'
  });
  compare('Two Stone · Jet 35 前级旁路', appendix(180), {
    'Two Stone J35': 'Jet 35 主音保留前级三段音调。固定 Overdrive，和 PAB 等响切换，听低频进入失真时的厚度。',
    'Two Stone J35 PAB': '前级三段音调旁路，面板仍保留 Overdrive 和 Overdrive Volume。先与普通版配平，听长推弦的中频和压缩。'
  });
  compare('Fox ODS · 中频选项', null, {
    'Fox ODS': 'Fuchs ODS 50 的基础音色。固定 Gain 与 Overdrive，和 Mid 配平听颈拾音器的和弦厚度。',
    'Fox ODS Mid': '同一 ODS 的 Mid 选项，面板仍以 Presence 和 Bright 调节高频。与基础版等响听中把位单音能否从伴奏中突出。'
  });
  compare('Div/13 · CJ 11 与 FTR 37 的增益提升', appendix(178), {
    'Div/13 CJ': 'CJ 11 的基础档，Gain 和 Master 可分开控制。固定 Master，和 Boost 配平后比较轻扫的清晰度。',
    'Div/13 CJ Boost': '模拟 CJ 11 拉起音量钮的 Boost 档。与 CJ 等响比较强拨的压缩，再回收 Gain 听音色本身的变化。',
    'Div/13 FT37 Low': 'FTR 37 的 Gain Boost 关闭档。与 High 配平后弹重音和弱音交替的和弦，听清音余量。',
    'Div/13 FT37 High': 'FTR 37 接入 Gain Boost。先降低输出匹配 Low，听单音延续与重音破音如何改变。'
  });
  compare('Carol-Ann · 三款原型与通道', appendix(178), {
    'Carol-Ann OD-2': 'OD-2 的过载音色可分开调 Gain 和 Overdrive。用 Triptik Classic 作参照，配平后比较高把位推弦的中频。',
    'Carol-Ann Triptik Clean': 'Triptik 清音通道是两种过载的参照。与 Classic 配平，听轻拨到重拨的反差。',
    'Carol-Ann Triptik Classic': 'Classic 偏传统英式摇滚。与 Modern 等响对听扫弦的颗粒和低弦饱和程度。',
    'Carol-Ann Triptik Modern': 'Modern 增益和低频更充足。先和 Classic 配平听闷音，若低弦太满再回收 Bass。',
    'Carol-Ann Tucana Clean': 'Tucana 3 清音通道。与 Triptik Clean 使用同一箱体并配平，比较高弦清脆度和强拨余量。',
    'Carol-Ann Tucana Lead': 'Tucana 3 主音通道多一只 Overdrive。和 Clean 配平听弱音延续，再和 OD-2 比较中频位置。'
  });

  compare('Soldano · SLO-100 与 X88R', 'https://www.soldano.com/wp-content/uploads/2020/04/SOLDANO-SLO-100-INSTRUCTION-MANUAL-FINAL.pdf#page=5', {
    'Solo 100 Clean': 'SLO-100 普通通道的 Clean 档。先固定 Bright，与 Rhythm 等响听扫弦的清音余量。',
    'Solo 100 Rhythm': '同一普通通道的 Crunch 档。和 Clean 配平听强拨毛边，再与 Lead 比较音符间的分离度。',
    'Solo 100 Lead': '切到独立的 Overdrive 通道，适合长音。先与 Rhythm 配平听弱音能持续多久，再与 Solo 88 Lead 比较同类机架前级。'
  });
  compare('Soldano · SLO-100 与 X88R', appendix(180), {
    'Solo 88 Clean': 'X88R 的独立清音前级。和 100 Clean 保持 Bright 一致，匹配响度比较轻拨泛音与强扫反差。',
    'Solo 88 Rhythm': 'X88R 节奏通道，处于 Clean 和 Lead 之间。与 100 Rhythm 等响对听吉他音量回收时的破音过渡。',
    'Solo 88 Lead': 'X88R 的高增益主音。与 Solo 100 Lead 调至相近失真和响度，听高把位连奏的压缩与拨片轮廓。'
  });
  compare('CA3+ · 三通道机架前级', appendix(178), {
    'CA3+ Clean': '3+ SE 的清音通道。与 Rhythm 配平，先关 Bright 听强扫的动态，再开 Bright 比较细弦。',
    'CA3+ Rhythm': '第二通道偏节奏过载。与 Lead 等响对听多弦和弦的分离度，收小吉他音量再与 Clean 对比。',
    'CA3+ Lead': '第三通道偏饱和主音。与 Rhythm 配平，用同一组击勾弦判断弱音的延续和压缩。'
  });
  compare('Spawn Q-Rod · 过载模式与三档 Gear', appendix(180), {
    'Spawn Q-Rod OD1-1': 'OD1 第一档是改装 Plexi 方向。与 OD1-2 等响对听扫弦颗粒，再切 OD2-1 单独比较增益提升。',
    'Spawn Q-Rod OD1-2': 'OD1 第二档转向改装 800。与第一档配平听中频，再和 OD2-2 比较同一档的饱和度。',
    'Spawn Q-Rod OD1-3': 'OD1 第三档是更激进的改装 800。和 OD1-2 等响比较低弦闷音，再切 OD2-3 听延音。',
    'Spawn Q-Rod OD2-1': '第一档保留改装 Plexi 方向，用 OD2 增加级内增益。和 OD1-1 配平听轻拨转重拨时的压缩。',
    'Spawn Q-Rod OD2-2': '第二档改装 800 搭配 OD2。与 OD1-2 等响比较单音厚度，再和 OD2-1 听音色走向。',
    'Spawn Q-Rod OD2-3': '第三档再叠加 OD2。与 OD1-3 配平听长音的持续，再与 OD2-2 比较快速闷音是否清楚。'
  });
  compare('Spawn Nitrous · Nitro 两档过载', appendix(180), {
    'Spawn Nitrous 1': 'Nitro 的 OD1，适合先确定低弦清晰度。和 OD2 配平比较急停时低频拖多长。',
    'Spawn Nitrous 2': 'Nitro 的 OD2 偏饱和、低频充足。先固定 Depth 与 1 等响对听，再减少 Depth 看闷音能否更清楚。'
  });
  compare('Fryette D60 · Less 与 More', 'https://www.fryette.com/content/D60H_SFD.pdf#page=4', {
    'Fryette D60 Less': 'Less 保留较低的前级增益。固定 Overdrive，把 Gain 从低推高，和 More 等响比较和弦何时开始压缩。',
    'Fryette D60 More': 'More 接入额外增益级。先和 Less 配平听弱音延续，再回收 Overdrive，比较相近失真下的低弦清晰度。'
  });
  compare('Thordendal · 两种定制音色', appendix(180), {
    'Thordendal Modern': '定制的两种音色中较激进的一款。与 Vintage 配平，用降调断奏听拨片尖峰和低频收尾。',
    'Thordendal Vintage': '较温和的定制档。先与 Modern 等响比较开放和弦，再听密集切分里重音与弱音的反差。'
  });
  compare('Citrus · Orange 吉他箱头', appendix(178), {
    'Citrus A30 Clean': 'AD30 第一通道偏开阔清音和轻破音。和 Dirty 配平，听强扫时高弦能否清晰延续。',
    'Citrus A30 Dirty': 'AD30 第二通道的中频更突出，低频更紧。和 Clean 配平听低弦制音，再比较弱拨破音程度。'
  });
  compare('Citrus · Orange 吉他箱头', appendix(178), {
    'Citrus RV50': 'Rockerverb 50 Mk II 的失真通道，适合较厚的主音。与 A30 Dirty 等响对听长推弦的中频和延音。',
    'Citrus Terrier': 'Tiny Terror 以 High Cut 控制明暗，和另两款的三段音调不同。与 A30 Dirty 配平后转动 High Cut，听扫弦高频如何收敛。'
  });
  compare('Suhr Badger · 后级与整流方式', 'https://www.suhr.com/wp-content/uploads/2021/05/Suhr-Badger-MASTER-v4-Mid-res.pdf#page=6', {
    'Suhr Badger 18': '18 型原机采用 EL84 和 5Y3GT 胆整流。与 30 等响比较连续重扫后的压缩及下一记轻音的恢复。',
    'Suhr Badger 30': '30 型原机换用 EL34 和固态整流。与 18 配平听低频冲击，两款的功率管和整流方式都发生了变化。'
  });
  compare('Mr Z · MAZ 系列与 Route 66', 'https://drzamps.com/support/tube-info/', {
    'Mr Z Highway 66': 'Route 66 采用 EF86 前级与 KT66 后级，面板精简到 Gain、Bass、Treble。和 MZ-38 等响试听重拨破音。',
    'Mr Z MZ-8': 'MAZ 8 的小功率单端后级，面板仍有 Master。与 MZ-38 分别推高 Master 并配平，听重音如何压缩。',
    'Mr Z MZ-38': 'MAZ 38 SR 的多管 EL84 后级。先与 MZ-8 配平听动态余量，再转动 High Cut 比较清音高频。'
  });
  compare('Friedman · Dirty Shirley 两个版本', ares(13), {
    'Dirty Shirley 1': '以常规 40 W Dirty Shirley 为基准。用颈拾音器弹低弦双音，与 2 配平比较中低频厚度。',
    'Dirty Shirley 2': '取自更早的 Dirty Shirley 版本，编号 2 表示另一台样机。与 1 等响对听重扫和弦的破音边缘。'
  });
  compare('Carvin Legacy · 两代签名箱头', 'https://carvinaudio.com/pages/archive-carvin-vl3412b-legacy-3-half-stack-straight-front', {
    'Legend 100': '初代 Legacy VL100。与 Legend 100 II 先调至近似失真和响度，比较高把位推弦的中频和音头。',
    'Legend 100 II': '这里的 II 对应另一款模型，原型是 Legacy III VL300。和 VL100 版等响切换，听连奏里较弱的音能持续多久。'
  });
  compare('Supro · 两款单 Tone 音色', 'https://www.suprousa.com/amplifiers/dual-tone/', {
    'Supremo Trem': '取自 1624T Dual-Tone。先关闭外部颤音，与 Black Magick 配平听轻扫到强扫的破音变化。'
  });
  compare('Supro · 两款单 Tone 音色', 'https://www.suprousa.com/amplifiers/black-magick/black-magik-combo/', {
    'Supro Black Magick': '取自 1695T，旧固件名称为 Supro 1695T。用同一箱体和 Supremo Trem 等响对听双音失真与延音。'
  });

  compare('Trainwreck · 原型与 Fractal 改型', appendix(180), {
    'Wrecker Express': 'Express 以 EL34 后级搭配灵敏的前级。与 Liverpool 调至近似失真和响度，回收琴上音量，听轻拨何时恢复清音。',
    'Wrecker Liverpool': 'Liverpool 把 Express 方向的前级和 EL84 后级结合。与 Express 配平听强拨压缩，再切 Rocket 比较高音泛音。',
    'Wrecker Rocket': 'Rocket 更接近 AC30，改用 High Cut 调高频。和 Liverpool 等响比较分解和弦的清脆度，逐渐增加 Gain 听破音起点。'
  });
  compare('Trainwreck · 原型与 Fractal 改型', firmware, {
    'Wrecker Express Bright': 'Express 原机三档 Bright 切到最亮位置。先用中低增益与普通版配平听拨片声，再提高增益复查。',
    'Wrecker Liverpool Bright': 'Liverpool 的三档 Bright 取最亮位置。与普通 Liverpool 配平听高音双弦，再和 Express Bright 比较相同亮档下的重音。',
    'FAS Express': 'Fractal 设想的 Express 改型，面板多出 Master。推高 Gain、回收 Master 后与 Wrecker Express 配平，听前级过载的颗粒。'
  });
  compare('Trainwreck · 原型与 Fractal 改型', appendix(179), {
    'FAS Wreck': '保留早期 Axe-Fx Ultra 的 Wrecker 1 取向。和带 Master 的 FAS Express 配平，比较吉他音量从一半回到全开时的动态。'
  });
  compare('Komet · 60 与 Concorde', 'https://kometamps.com/products/amplifiers/concorde', {
    'Comet 60': 'Komet 60 原型采用电子管整流。与 Concourse 配平听强扫之后的轻音，留意压缩与恢复。',
    'Comet Concourse': 'Concorde 原型采用固态整流，增益更高、低频更紧。先与 60 配平听快速低弦，再降低 Gain 复查起音。'
  });

  compare('Fractal · Modern 三种设计', appendix(179), {
    'FAS Modern': '初版兼顾高增益节奏和主音。与 II、III 配平，用一段低弦断奏接长推弦，同时比较低频收尾和延音。',
    'FAS Modern II': 'II 调整了音调网络的低频提升，偏紧实的节奏。和初版等响切换，固定 Depth 只转 Bass，听低弦厚度的变化。',
    'FAS Modern III': 'III 走 Rectifier 方向，配阴极偏压后级。和 II 等响比较重音压缩，再分别推高 Master 并重新配平。'
  });
  compare('Fractal · 两种主音设计', appendix(179), {
    'FAS Lead 1': '以相对中性的高增益和紧实中频为起点。与 2 配平，听快速拨弦中每个音头是否清楚。',
    'FAS Lead 2': '英式改装方向，配 CAE 音调网络。和 1 匹配失真与响度后逐步提高 Mid，比较单音穿过伴奏的能力。'
  });
  compare('Fractal · 经典与改装过载', appendix(179), {
    'FAS Crunch': '英式破音偏开放，适合强调扫弦力度。与 Rhythm 配平听开放和弦的强弱，再切 Hot Rod 比较饱和度。',
    'FAS Rhythm': '将英式与美式节奏破音结合。与 Crunch 等响切换，听低弦根音与中间和声的平衡。',
    'FAS Hot Rod': 'Fractal 自定的改装英式取向。与 Crunch 调到近似响度和失真，听重拨双音的中频密度。'
  });
  compare('Fractal · 经典与改装过载', appendix(177), {
    'Big Hair': '偏八十年代金属的突出中频。和 Hot Rod 配平，先关延迟、合唱，听高把位主音能否保持清晰。'
  });
  compare('Brown Sound · 两款 Fractal 设计', appendix(177), {
    'Brit Brown': '以改装英式箱头的 Brown Sound 为目标。和 FAS Brown 配平后弹开放强力和弦，听重音的弹性和高频毛边。'
  });
  compare('Brown Sound · 两款 Fractal 设计', appendix(179), {
    'FAS Brown': '沿用早期 Axe-Fx Ultra 的 Brown 设计。保持 Bright 一致，与 Brit Brown 等响比较轻拨泛音及和弦明暗。'
  });
  compare('Fractal · 高增益节奏设计', appendix(178), {
    'FAS 6160': '在 PVH 6160 基础上减轻高频毛刺。先与 PVH 6160 Block Lead 配平，再切 Brootalz 对听断奏的压缩。'
  });
  compare('Fractal · 高增益节奏设计', appendix(179), {
    'FAS Brootalz': '强调重型节奏的咬劲，保留 Bright。与 FAS 6160 配平听切分节奏的力度，再切 Skull Crusher 比较饱和度。'
  });
  compare('Fractal · 高增益节奏设计', firmware, {
    'FAS Skull Crusher': '极高增益设计，面板未列独立 Bright。先从较低 Gain 起调，与 Brootalz 配平听连续闷音能否逐个停住。'
  });
  compare('5153 Stealth 通道', null, {
    'FAS Stealth Blue': '保留早期 Stealth Blue 发声的 Fractal 版本。和 5153 100W Stealth Blue 配平，听低弦制音和高弦起音的差别。'
  });
  compare('Fractal · 美式清音与边缘破音', appendix(179), {
    'FAS Class-A': '黑面板式前级搭配无负反馈的阴极偏压 6L6 后级。和 Buttery 等响对听重拨低弦，比较音头与压缩。'
  });
  compare('Fractal · 美式清音与边缘破音', firmware, {
    'FAS Buttery': '这款定制模型偏圆滑的单音过载，与 Class-A 一样可调 High Cut。将两款明暗调近、响度配平，比较击勾弦的连贯性。'
  });
  compare('Fractal · 美式清音与边缘破音', appendix(180), {
    'Supertweed': '增强破音的 Tweed 取向，保留三段音调，原机视图没有独立 Master。与 FAS Class-A 配平听低弦双音的粗糙度。'
  });

  // Cross-brand comparisons use a common playing task when there is no
  // second variant of the same amplifier in this firmware.
  compare('贝斯 · 三种前级与音调控制', appendix(178), {
    'Citrus Bass 200': 'Orange AD200B 可分开推 Gain 和 Master。与 Porta-Bass 配平后逐步增加 Gain，听低音基音上出现的粗糙中频。',
    'FAS Bass': 'Fractal 的主动音调设计。与 Citrus Bass 200 配平，从中间位置小幅增减 Mid，听指弹声在伴奏里的位置。'
  });
  compare('贝斯 · 三种前级与音调控制', ares(22), {
    'Porta-Bass': 'Ampeg Portaflex 取向，原机视图提供 Bright 和单只 Gain。先关 Bright，与 Citrus Bass 200 配平比较指弹低中频。'
  });
  compare('清音对照 · 晶体管、电子管与通用前级', appendix(179), {
    'Jazz 120': 'JC-120 的晶体管清音。关闭合唱，和 Car Ambler 配平听大力扫弦瞬间的音头，再单独加入立体声合唱。'
  });
  compare('清音对照 · 晶体管、电子管与通用前级', ares(10), {
    'Car Ambler': 'Carr Rambler 的美式电子管清音，面板可独立调 Mid。与 Jazz 120 配平，比较强拨时高音泛音和动态。'
  });
  compare('清音对照 · 晶体管、电子管与通用前级', appendix(180), {
    'Tube Pre': '低增益通用电子管前级，适合轻微染色。对同一段干声做等响旁通比较，再和 Jazz 120 共用箱体听中频轮廓。'
  });
  compare('小型组合箱 · 极简音调控制', appendix(179), {
    'Gibtone Scout': 'Gibson Scout 的原机视图只有增益和输出电平。与 Nuclear-Tone 配平，先用琴上音色旋钮控制明暗，听破音颗粒。',
    'Nuclear-Tone': 'Swart Atomic Space Tone 多一只 Tone。先关闭颤音，与 Scout 等响对听双音和弦，再用 Tone 调整拨片边缘。'
  });
  compare('小型组合箱 · 极简音调控制', appendix(177), {
    'Blankenship Leeds': '偏小功率英式过载，面板只有 Gain、Tone 和 Level。与 Diamante Fire 配平，再回收吉他音量比较清音过渡。'
  });
  compare('小型组合箱 · 极简音调控制', firmware, {
    'Diamante Fire': '源自 22 W Diamond Del Fuego，同样只有一只 Tone 调明暗。与 Leeds 配平听低音双弦的破音和强拨压缩。'
  });
  compare('小功率音箱 · 清音到过载', appendix(180), {
    'USA Metro Blues': 'Subway Blues 在高低音之外还能调 Mid。与 DuoMaster 配平试布鲁斯双音，再调整 Mid 听主音厚度。'
  });
  compare('小功率音箱 · 清音到过载', null, {
    'Buddah DuoMaster': 'Twinmaster 方向的双 EL84 设计，原机视图只列 Bass 和 Treble 两段音调。逐渐推 Gain 并配平，与 Metro Blues 比较破音起点。'
  });
  compare('摇滚过载 · 增益与音调控制', appendix(178), {
    'Brit Silver': 'Silver Jubilee 采用 Gain 和 Master 分控。与 M50 配平听高音双弦的颗粒，比较单只前级增益与双增益的调整范围。'
  });
  compare('摇滚过载 · 增益与音调控制', null, {
    'Cornfed M50': 'Cornford MK50 II 可拆开调 Gain 与 Overdrive，另有 Presence 和 Depth。与 Hot Kitty 配平听低弦冲击，再单调 Depth。',
    'Hot Kitty': 'Hot Cat 也有 Gain 和 Overdrive，明暗主要靠 Treble 与 High Cut。和 M50 配平后逐步增加 High Cut，听高弦毛刺如何收敛。'
  });
})();
