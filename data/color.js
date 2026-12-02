window.ATLAS_PARTS.push({
 "blocks": [
  {
   "id": "drive",
   "name": "Drive",
   "zh": "过载、失真与法兹",
   "category": "drive",
   "intro": "从低增益推动到方波式法兹，共 87 个 Type。比较两个模型时先用 Level 配平。增益较低、输出较高可测试推前级的效果；单独听踏板削波时，可接入有余量的清音音箱。",
   "models": [
    {
     "name": "Rat Distortion",
     "prototype": "Pro Co RAT",
     "tone": "起音粗粝，中高频咬字清晰；Filter 顺时针收暗。",
     "styles": "另类摇滚、朋克",
     "group": "硬削波失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Filter。"
    },
    {
     "name": "PI Fuzz",
     "prototype": "Electro-Harmonix Big Muff Pi",
     "tone": "长延音、厚重的低音和凹陷中频，分解和弦会融成一片。",
     "styles": "鞋凝、迷幻摇滚",
     "group": "法兹",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "works": [
      {
       "title": "The Smashing Pumpkins · Siamese Dream",
       "detail": "EHX 自家示范使用 Little Big Muff 加调制延迟，复现专辑式的厚重吉他墙。可在 PI Fuzz 条目听同族颗粒；这是厂商复刻示范。",
       "url": "https://www.ehx.com/blog/ehx-tone-tips-smashing-fuzz/"
      }
     ],
     "condition": "基础页面可见的型号专属标签包括 Tone、Tone Switch、Wicker。"
    },
    {
     "name": "Tube Drive 3-Knob",
     "prototype": "Tube Driver 三旋钮版（12AX7）",
     "tone": "抬高增益可把清亮起音推成圆润持续音，适合单线条。",
     "styles": "布鲁斯摇滚、融合",
     "group": "电子管过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "Super OD",
     "prototype": "BOSS SD-1 Super OverDrive",
     "tone": "中频集中，非对称削波让强拨比轻拨更尖，能收紧失真音箱。",
     "styles": "硬摇滚、金属节奏",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "Treble Boost",
     "prototype": "经典高频推动器",
     "tone": "压低松散的低频，把高音弦和中高频推向前级破音。",
     "styles": "七十年代摇滚、布鲁斯",
     "group": "推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "Mid Boost",
     "prototype": "Fractal 中频推动",
     "tone": "聚焦中段，延音容易浮出伴奏，低频不会和整队一起变大。",
     "styles": "主音、现场独奏",
     "group": "推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "T808 OD",
     "prototype": "Ibanez TS-808 Tube Screamer",
     "tone": "中频隆起、深低频削减；小 Drive 大 Level 时可使闷音利落。",
     "styles": "德州布鲁斯、现代金属",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "Fat Rat",
     "prototype": "Pro Co RAT 改型",
     "tone": "同族的粗粒起音带着更厚的底部和更平顺的高音。",
     "styles": "重型摇滚、另类",
     "group": "硬削波失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Filter。"
    },
    {
     "name": "T808 Mod",
     "prototype": "改装 Ibanez Tube Screamer",
     "tone": "保留中频推动，适合与 T808 OD 等音量对照改装后的频响和压缩感。",
     "styles": "布鲁斯、硬摇滚",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "Octave Distortion",
     "prototype": "Tycobrahe Octavia",
     "tone": "失真里夹着高八度，琴颈拾音器在十二品附近弹单音最容易听清。",
     "styles": "迷幻摇滚、实验主音",
     "group": "八度法兹",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Plus Distortion",
     "prototype": "MXR Distortion+",
     "tone": "有颗粒的边缘与温暖的持续音；高增益时和弦边缘逐渐变毛。",
     "styles": "经典重金属、朋克",
     "group": "硬削波失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "Hard Fuzz",
     "prototype": "Fractal 六十年代硬削波法兹",
     "tone": "强拨形成粗而硬的方波轮廓，适合短 riff 与拖长的单音。",
     "styles": "车库摇滚、噪音摇滚",
     "group": "法兹",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "FET Boost",
     "prototype": "Fractal FET 推动",
     "tone": "轻微软削波、起音柔和，可把原有音箱的边缘推厚。",
     "styles": "清音独奏、布鲁斯",
     "group": "推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Tape Distortion",
     "prototype": "过载的开盘磁带录音机",
     "tone": "压住峰值并软化尖亮的拨片声，叠加时先用小 Drive。",
     "styles": "低保真、复古录音",
     "group": "饱和",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "Full OD",
     "prototype": "Fulltone Full-Drive",
     "tone": "略带压缩的中频推动，和已经轻破的音箱串联时旋律较突出。",
     "styles": "布鲁斯摇滚、流行主音",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Blues OD",
     "prototype": "Marshall Bluesbreaker",
     "tone": "低增益时保留弦间分离度，强拨才显现细碎破音。",
     "styles": "英式布鲁斯、独立摇滚",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "Shred Distortion",
     "prototype": "Marshall Shred Master",
     "tone": "饱和较厚，Contour 能改变中频轮廓，从厚主音调到凹中频节奏。",
     "styles": "九十年代另类、硬摇滚",
     "group": "失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Contour。"
    },
    {
     "name": "M-Zone Distortion",
     "prototype": "BOSS MT-2 Metal Zone",
     "tone": "密度高且频段可塑性强；先调中频中心，再增加失真以免吞掉音头。",
     "styles": "重金属、激流",
     "group": "高增益失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Bender Fuzz",
     "prototype": "Tone Bender 电路",
     "tone": "上中频突出的毛边与长音，开放和弦有明显撕裂质感。",
     "styles": "六十年代摇滚、车库",
     "group": "法兹",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "BB Pre",
     "prototype": "Xotic BB Preamp",
     "tone": "平滑而厚实的削波，低增益可兼作有色提升。",
     "styles": "融合、布鲁斯独奏",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Master Fuzz",
     "prototype": "Maestro Fuzz-Tone",
     "tone": "中高频突出的锯齿感和短促起音，适合反复的单线条。",
     "styles": "六十年代摇滚、车库",
     "group": "法兹",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "works": [
      {
       "title": "The Rolling Stones · (I Can’t Get No) Satisfaction",
       "detail": "Master Fuzz 的原型听例。Fractal 在踏板原型表把它归入这首歌的 Maestro Fuzz-Tone 音色。",
       "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
      }
     ]
    },
    {
     "name": "Face Fuzz",
     "prototype": "Dallas-Arbiter Fuzz Face",
     "tone": "饱满粗糙、对吉他音量和手劲敏感；收吉他音量能听到清理过程。",
     "styles": "迷幻、蓝调摇滚",
     "group": "法兹",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Bit Crusher",
     "prototype": "Fractal 数字位深/采样率破坏",
     "tone": "强烈的台阶颗粒和非谐波折返；用短单音辨认 Sample Rate 与 Bit Reduce 的区别。",
     "styles": "工业、芯片音乐",
     "group": "数字失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Eternal Love",
     "prototype": "Lovepedal Eternity",
     "tone": "厚而连贯的中频，单音会唱，和弦仍保留拨弦边缘。",
     "styles": "布鲁斯、融合",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Esoteric ACB",
     "prototype": "Xotic AC Booster",
     "tone": "较厚、较圆的推动，增加 Drive 后压缩感明显。",
     "styles": "蓝调、流行主音",
     "group": "过载/推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Esoteric RCB",
     "prototype": "Xotic RC Booster",
     "tone": "低增益保留较多拨弦动态，适合提升音量和校正琴的明暗。",
     "styles": "乡村、清音流行",
     "group": "推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Zen Master",
     "prototype": "Hermida Zendrive",
     "tone": "圆润而有中频重心；Voice 改变低频进入削波的方式。",
     "styles": "融合、布鲁斯",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "Tube Drive 4-Knob",
     "prototype": "Tube Driver 四旋钮版",
     "tone": "电子管式延音带有饱满中段；可分别修饰高低频，适合抒情主音。",
     "styles": "前卫摇滚、融合",
     "group": "电子管过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "FAS LED-Drive",
     "prototype": "Fractal LED 削波电路",
     "tone": "拨弦有清楚的压顶边缘，高输出推动下一级时仍有冲击感。",
     "styles": "摇滚、朋克",
     "group": "失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "SDD Preamp",
     "prototype": "Korg SDD-3000 延迟器的输入前级",
     "tone": "轻微染色与增益感，放在节奏延迟前可让重复更有轮廓。",
     "styles": "氛围摇滚、流行",
     "group": "前级/推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "FET Preamp",
     "prototype": "场效应管前级",
     "tone": "从干净增益逐渐走向柔和边缘，适合修饰 DI 或接近破音的放大器。",
     "styles": "独立摇滚、录音",
     "group": "前级/推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Suhr Riot Ge (R)",
     "prototype": "Suhr Riot，锗二极管档",
     "tone": "高增益中带较软、较压缩的削波感，适合延音和连奏。",
     "styles": "硬摇滚、独奏",
     "group": "失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "Micro Boost",
     "prototype": "MXR Micro Amp",
     "tone": "宽频运放推动，音箱有余量时主要变响，接在破音前则增加饱和。",
     "styles": "摇滚、现场独奏",
     "group": "推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "FAS Boost",
     "prototype": "Fractal 自研推动器",
     "tone": "给下游前级增加驱动，适合在同一预置内做干净和破音边缘对比。",
     "styles": "清音、独奏提升",
     "group": "推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Timothy Mid",
     "prototype": "Paul Cochrane Timmy，中档",
     "tone": "中间档的低增益音色；用 Bass/Treble 削去过多边缘，与其他两档等响比较压缩。",
     "styles": "乡村、布鲁斯",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "Shimmer Drive",
     "prototype": "Fractal 为非主音量放大器设计的推动",
     "tone": "提亮起音并推动放大器，适合轻破的大音量式感受。",
     "styles": "经典摇滚、独立",
     "group": "推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Blackglass 7K",
     "prototype": "Darkglass Microtubes B7K",
     "tone": "保留低音基础，上层加入清楚的金属颗粒，尤其适合拨片贝斯。",
     "styles": "现代金属贝斯、前卫",
     "group": "贝斯前级",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Suhr Riot LED (L)",
     "prototype": "Suhr Riot，LED 档",
     "tone": "比压缩较多的削波设置更重视瞬态；强拨时听音头和余音的音量差。",
     "styles": "现代摇滚、硬摇滚",
     "group": "失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "Timothy Up",
     "prototype": "Paul Cochrane Timmy，上档",
     "tone": "切换削波组合；低音和高音旋钮顺时针削减，适合给已有破音增加层次。",
     "styles": "布鲁斯摇滚、乡村",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "Tone of Kings",
     "prototype": "Analog Man King of Tone",
     "tone": "Bluesbreaker 系的动态与颗粒感；低增益和弦保留较多层次。",
     "styles": "蓝调、独立摇滚",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "Heartpedal 11",
     "prototype": "Lovepedal OD11",
     "tone": "接近轻破音箱的质感；用 Bass Cut 清理低弦再判断增益。",
     "styles": "美式根源、乡村",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "Jam Ray",
     "prototype": "Vemuram Jan Ray",
     "tone": "轻驱动时保留弹性、音头清晰，可用于音箱边缘的微破节奏。",
     "styles": "布鲁斯、乡村",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Suhr Riot LED/Si (M)",
     "prototype": "Suhr Riot，LED/硅混合档",
     "tone": "混合削波让强弱变化和齿感不同于另外两档；适合录两轨并比较。",
     "styles": "硬摇滚、金属主音",
     "group": "失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "OD 250",
     "prototype": "DOD Overdrive Preamp 250 黄色版",
     "tone": "强拨产生直接、明亮的粗粒，低增益可推动已失真的前级。",
     "styles": "经典摇滚、新古典金属",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Timothy Down",
     "prototype": "Paul Cochrane Timmy，下档",
     "tone": "同一低增益电路的第三个开关位置；把三个通道配平后比较拨弦压缩。",
     "styles": "融合、蓝调",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "TS9DX +",
     "prototype": "Ibanez TS9DX Turbo Tube Screamer，+ 档",
     "tone": "在 Tube Screamer 的中频骨架上增加厚度，适合需要更大体积的节奏。",
     "styles": "另类摇滚、布鲁斯",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "Box o' Crunch",
     "prototype": "MI Audio Crunch Box",
     "tone": "英式堆栈感强，中频厚、起音紧，清音音箱也能做硬摇滚节奏。",
     "styles": "硬摇滚、流行朋克",
     "group": "失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "OD 250 Gray",
     "prototype": "DOD Overdrive Preamp 250 灰色版",
     "tone": "老式 250 的毛边和动态，和黄色版等音量比较高音和起音。",
     "styles": "七十年代摇滚、速弹",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Horizon Precision Drive",
     "prototype": "Horizon Devices Precision Drive",
     "tone": "Attack 收整低频，Bright 调整高频冲击，低音弦的停顿更清楚。",
     "styles": "Djent、金属核",
     "group": "紧低频推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Bright。"
    },
    {
     "name": "Compulsion Distortion LP",
     "prototype": "Fulltone OCD，Low Peak 档（Fractal 列作 LP）",
     "tone": "较开放、较平顺的档位，低增益时易保留开放和弦区别。",
     "styles": "蓝调、另类摇滚",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Hoodoo Drive",
     "prototype": "Voodoo Lab Overdrive",
     "tone": "有肉感、带颗粒的传统过载；降低音量旋钮可保留轻破边缘。",
     "styles": "根源摇滚、车库",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "Compulsion Distortion HP",
     "prototype": "Fulltone OCD，High Peak 档（Fractal 列作 HP）",
     "tone": "中高频更有冲击，较容易把单音和强力和弦推到前面。",
     "styles": "硬摇滚、另类",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "TS9DX Hot",
     "prototype": "Ibanez TS9DX Turbo Tube Screamer，Hot 档",
     "tone": "更厚的中低频搭配中频突出感；低弦糊时可抬高 Low Cut。",
     "styles": "布鲁斯摇滚、重型节奏",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "DS1 Distortion",
     "prototype": "BOSS DS-1 Distortion",
     "tone": "锐利颗粒、低音和高音轮廓明显；Tone 偏暗可减轻毛刺。",
     "styles": "朋克、垃圾摇滚",
     "group": "失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "DS1 Distortion Mod",
     "prototype": "BOSS DS-1，Seeing Eye 改装",
     "tone": "同源 DS-1 带不同削波和触弦感，用相同和弦比较两款失真的余音。",
     "styles": "另类摇滚、主音",
     "group": "失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "MCMLXXXI Drive",
     "prototype": "1981 Inventions DRV",
     "tone": "从开放颗粒到密集失真；Cut 收暗，可作较清晰的分解和弦底色。",
     "styles": "独立摇滚、后朋克",
     "group": "失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Cut。"
    },
    {
     "name": "Sonic Drive",
     "prototype": "Ibanez SD9M Sonic Distortion",
     "tone": "高增益而清亮，能突出和弦上方的高音声部。",
     "styles": "融合摇滚、主音",
     "group": "失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "Valve Screamer VS9",
     "prototype": "Ibanez TS9 Tube Screamer",
     "tone": "低端收紧、中频向前；推已经破音的音箱时能保持音符边界。",
     "styles": "德州布鲁斯、重型节奏",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "Maxoff 808",
     "prototype": "Maxon OD808",
     "tone": "轻削低频并让中段更扎实；小失真、大输出适合紧凑的掌根闷音。",
     "styles": "现代金属、布鲁斯",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Klone Chiron",
     "prototype": "Klon Centaur",
     "tone": "低增益时保留明显干音，提高增益后中频与延音更明显。",
     "styles": "布鲁斯、流行摇滚",
     "group": "过载/推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Esoteric Bass RCB",
     "prototype": "Xotic Bass RC Booster",
     "tone": "为贝斯保留基础低音，适合给干净音箱增加有控制的力度。",
     "styles": "放克贝斯、现场",
     "group": "贝斯推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "BB Pre AT",
     "prototype": "Xotic BB Preamp Andy Timmons 版",
     "tone": "以流畅持续音为目标的 BB 变体，比较强拨的压缩和推弦尾音。",
     "styles": "融合、器乐摇滚",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Griddle Cake",
     "prototype": "Crowther Hot Cake",
     "tone": "可以从轻破到较毛的失真；Bass Response 最大可还原 XLF 扩展低频。",
     "styles": "独立摇滚、后摇",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Presence。"
    },
    {
     "name": "Bosom Boost",
     "prototype": "Friedman Buxom Boost",
     "tone": "留有余量的提升，Tight 调整低音松紧，有利于使用低调弦。",
     "styles": "现代硬摇滚、金属",
     "group": "推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40",
     "condition": "基础页面可见的型号专属标签包括 Tight。"
    },
    {
     "name": "OD-One Overdrive",
     "prototype": "BOSS OD-1 OverDrive",
     "tone": "不对称削波和集中的中频，把轻破音箱推成更厚的单音。",
     "styles": "经典摇滚、布鲁斯",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Nobelium OVD-1",
     "prototype": "Nobels ODR-1",
     "tone": "低频较厚、Spectrum 改变音色；Bass Response 1/5 分别模拟原踏板低切开启/关闭。",
     "styles": "乡村、根源摇滚",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Spectrum、Bass Response。"
    },
    {
     "name": "Sunrise Splendor Hi-Cut",
     "prototype": "JHS Morning Glory，Hi-Cut 开",
     "tone": "收去最亮边缘，适合明亮单线圈或较亮音箱。",
     "styles": "独立、布鲁斯",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "Gauss Drive",
     "prototype": "Mesa/Boogie Flux-Drive",
     "tone": "中段厚实、延音平滑，能给清音音箱添加浓密的主音声。",
     "styles": "融合、硬摇滚",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Sunrise Splendor",
     "prototype": "JHS Morning Glory",
     "tone": "低增益清脆、随拨弦轻重渐变，比 Hi-Cut 档保留更多顶端。",
     "styles": "独立、清音边缘",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "Integral Pre",
     "prototype": "TC Electronic Integrated Preamp",
     "tone": "调节进失真前的高低频，适合把低调弦的低频收紧。",
     "styles": "现代金属、前卫",
     "group": "前级/推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "PI Fuzz - Triangle",
     "prototype": "Electro-Harmonix Big Muff Pi 第一版 Triangle",
     "tone": "层层叠加的饱和与延音，适合比较早期 Muff 的谐波重心。",
     "styles": "迷幻、鞋凝",
     "group": "法兹",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Tone、Tone Switch、Wicker。"
    },
    {
     "name": "PI Fuzz - Ram's Head",
     "prototype": "Electro-Harmonix Big Muff Pi V2 Ram’s Head",
     "tone": "平滑、歌唱式的持续音和内凹中段，长推弦容易连成线。",
     "styles": "前卫摇滚、独奏",
     "group": "法兹",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Tone、Tone Switch、Wicker。"
    },
    {
     "name": "Colortone Booster",
     "prototype": "Colorsound Power Boost",
     "tone": "开放的大动态，可从高余量推动过渡为粗粝的破音。",
     "styles": "七十年代摇滚、布鲁斯",
     "group": "推动",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Colortone OD",
     "prototype": "Colorsound Overdriver",
     "tone": "较强设置能产生近似法兹的颗粒，EQ 对低高频分布影响显著。",
     "styles": "经典摇滚、迷幻",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "MOSFET Distortion",
     "prototype": "Ibanez MT10 Mostortion",
     "tone": "MOSFET 风格的柔韧中段，能在清音上叠出较自然的破音。",
     "styles": "乡村、录音主音",
     "group": "失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "PI Fuzz - Russian",
     "prototype": "Electro-Harmonix Sovtek Deluxe Big Muff Pi",
     "tone": "浓厚的低端与长延音适合缓慢的和弦和单音 riff。",
     "styles": "石人摇滚、重型贝斯",
     "group": "法兹",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Tone、Tone Switch、Wicker。"
    },
    {
     "name": "Super Fuzz",
     "prototype": "Univox Super-Fuzz",
     "tone": "带倍频感和明显凹口的撕裂失真；Tone 能移动凹口，Bias 改变八度感。",
     "styles": "车库、噪音摇滚",
     "group": "八度法兹",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "Tube Drive 5-Knob",
     "prototype": "Dean Markley Overlord",
     "tone": "可更细地整形中低高频，适合给延音加密度再留出伴奏空间。",
     "styles": "经典摇滚、主音",
     "group": "电子管过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42"
    },
    {
     "name": "77 Custom OD",
     "prototype": "MXR M77 Custom Badass Modified O.D.",
     "tone": "带中频推动但可以调出更厚的低端，适合切换节奏与主音。",
     "styles": "流行摇滚、布鲁斯",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "Angry Chuck",
     "prototype": "JHS Angry Charlie",
     "tone": "英国高增益音箱风格，密集的中频和较硬起音利于节奏分层。",
     "styles": "硬摇滚、流行朋克",
     "group": "失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Guardian Photon Speed",
     "prototype": "Greer Lightspeed Organic Overdrive",
     "tone": "轻微饱和，拨弦动态保留明显，适合作为常开底色。",
     "styles": "独立、乡村",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Paradigm Shifter",
     "prototype": "Barber Gain Changer",
     "tone": "低增益时和弦清楚，增益增加可做更有压缩感的主音。",
     "styles": "布鲁斯、摇滚",
     "group": "过载",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Tone。"
    },
    {
     "name": "PI Fuzz - Bass",
     "prototype": "Electro-Harmonix Bass Big Muff Pi",
     "tone": "保留低音基础并在上方产生浓密毛边，适合贝斯持续音。",
     "styles": "车库贝斯、重型贝斯",
     "group": "贝斯法兹",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "condition": "基础页面可见的型号专属标签包括 Tone、Tone Switch、Wicker。"
    },
    {
     "name": "NoAmp Bass DI",
     "prototype": "Tech 21 SansAmp Bass Driver DI",
     "tone": "带扬声器染色的直录式饱和，适合单独送调音台。",
     "styles": "摇滚贝斯、朋克",
     "group": "贝斯前级",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "NoAmp Bass Pre",
     "prototype": "Tech 21 SansAmp Bass Driver DI，去除扬声器模拟",
     "tone": "保留前级咬字，适合再接独立 Cab 选自己的箱体与话筒。",
     "styles": "现代贝斯、录音",
     "group": "贝斯前级",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Royal Bass DI",
     "prototype": "Noble Bass Preamp DI",
     "tone": "温润干净的低端，Fractal 增设 Drive 让饱和量可调。",
     "styles": "流行贝斯、灵魂乐",
     "group": "贝斯前级",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "name": "Swedish Metal",
     "prototype": "BOSS HM-2 Heavy Metal",
     "tone": "低频和上中频叠成粗糙的锯切感；和 MT-2 并排听，频段重心截然不同。",
     "styles": "瑞典死亡金属、硬核",
     "group": "高增益失真",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=42",
     "works": [
      {
       "title": "Entombed · Left Hand Path",
       "detail": "BOSS 的音乐人访谈把这张专辑点为 HM-2 的听例，对应 Swedish Metal 原型。",
       "url": "https://articles.boss.info/behind-the-board-mattias-johansson-with-the-cure-dinosaur-jr-and-the-black-crowes/"
      }
     ],
     "condition": "基础页面可见的型号专属标签包括 High。"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "Basic",
     "detail": "选择踏板电路与默认参数。试听不同模型后重新核对 Drive、Tone 和输出电平。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Drive / Gain / Distortion / Sustain",
     "group": "Basic",
     "detail": "把更多信号送进削波级，增加谐波、压缩和延音；对低增益推动器，先听后一级放大器何时开始破音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Tone",
     "group": "Basic",
     "detail": "改变削波后的明暗或原型的滤波网络。大多数踏板向右更亮，RAT 的 Filter、部分 Cut 旋钮方向相反；以模型名称和听感为准。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Input Select",
     "group": "Basic",
     "detail": "左、右或 L+R 决定单声道削波路径取哪个信号。立体声合成音叠加前先留意相位抵消。",
     "range": "L+R / Left / Right",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Low Cut",
     "group": "EQ 1",
     "detail": "先滤掉最深的低音再失真。提高截止能让棕榈闷音停止得更干净，过高会抽掉琴体重量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "High Cut",
     "group": "EQ 1",
     "detail": "对失真结果做低通；降低可削去高频砂感，不会改变驱动级受激的频谱。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Bass",
     "group": "EQ 1",
     "detail": "修整低频量。先把 Drive 调好，再和贝斯一起判断底部厚度。",
     "range": "±12 dB",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Mid",
     "group": "EQ 1",
     "detail": "提升可让旋律向前，削减会让节奏呈现更凹的频响；中心由 Mid Frequency 决定。",
     "range": "±12 dB",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Mid Frequency",
     "group": "EQ 1",
     "detail": "移动中频增减的中心，先临时提高 Mid 便容易扫出目标频率。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "High Mid",
     "group": "EQ 1",
     "detail": "调整拨弦和语音般存在感，比 Treble 更直接影响旋律能否穿出伴奏。",
     "range": "±12 dB",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Treble",
     "group": "EQ 1",
     "detail": "修整最高段亮度，配合 High Cut 区分“加亮”和“去掉最尖的毛刺”。",
     "range": "±12 dB",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Graphic EQ Switch",
     "group": "EQ 1",
     "detail": "PRE 先选哪些频段推动削波；POST 在失真后调色，OFF 跳过本页十段 EQ。",
     "range": "Off / Pre / Post",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "100 Hz",
     "group": "EQ 2 · 十段图示",
     "detail": "调节 100 Hz 附近的增益，影响低音的冲击和掌根闷音重量；浑厚有余时小幅下调。",
     "condition": "Graphic EQ 为 PRE 或 POST。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "160 Hz",
     "group": "EQ 2 · 十段图示",
     "detail": "调节 160 Hz 附近的增益，影响琴体厚度；升高让单音更饱满，过多会挤占贝斯空间。",
     "condition": "Graphic EQ 为 PRE 或 POST。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "250 Hz",
     "group": "EQ 2 · 十段图示",
     "detail": "调节 250 Hz 附近的增益，影响低中频的箱体感；削少许可清除拥挤。",
     "condition": "Graphic EQ 为 PRE 或 POST。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "400 Hz",
     "group": "EQ 2 · 十段图示",
     "detail": "调节 400 Hz 附近的增益，影响和弦的木质中频和厚度；凸出时会出现盒状感。",
     "condition": "Graphic EQ 为 PRE 或 POST。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "640 Hz",
     "group": "EQ 2 · 十段图示",
     "detail": "调节 640 Hz 附近的增益，影响和弦的木质中频和厚度；凸出时会出现盒状感。",
     "condition": "Graphic EQ 为 PRE 或 POST。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "1,000 Hz",
     "group": "EQ 2 · 十段图示",
     "detail": "调节 1,000 Hz 附近的增益，影响中频重心与鼻音；适量提升让旋律更易辨认。",
     "condition": "Graphic EQ 为 PRE 或 POST。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "1,600 Hz",
     "group": "EQ 2 · 十段图示",
     "detail": "调节 1,600 Hz 附近的增益，影响演奏轮廓和存在感；提升时听齿音与拨片是否突出。",
     "condition": "Graphic EQ 为 PRE 或 POST。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "2,500 Hz",
     "group": "EQ 2 · 十段图示",
     "detail": "调节 2,500 Hz 附近的增益，影响拨弦边缘与硬度；刺耳时可小幅削减。",
     "condition": "Graphic EQ 为 PRE 或 POST。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "4,000 Hz",
     "group": "EQ 2 · 十段图示",
     "detail": "调节 4,000 Hz 附近的增益，影响拨弦边缘与硬度；刺耳时可小幅削减。",
     "condition": "Graphic EQ 为 PRE 或 POST。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "6,400 Hz",
     "group": "EQ 2 · 十段图示",
     "detail": "调节 6,400 Hz 附近的增益，影响高频砂感和噪声，也影响镲片、原声弦与合成器的清晰度。",
     "condition": "Graphic EQ 为 PRE 或 POST。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Clip Type",
     "group": "Advanced",
     "detail": "33.02 面板可选 LV Tube、Hard、Soft、Germanium、FW Rect、HV Tube、Silicon、4558/Diode、LED、FET、Op-Amp、Variable、CMOS 和 Null。选不同电路会改变进入削波时的转折及谐波；选 Variable 再用 Clip Shape 连续调整。",
     "condition": "提供 Clip Type 的电路。",
     "range": "依型号显示",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Clip Shape",
     "group": "Advanced",
     "detail": "Variable 削波才启用。低值趋柔和，高值让波形转折更陡、听感更硬。",
     "condition": "提供 Clip Type 的电路。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Diode + Type",
     "group": "Advanced",
     "detail": "选择正半周的削波元件。两侧不同会改变偶次谐波和压缩手感。可对照的元件包括 1N270A、1N34A、1N4148、1N914、1N916、FO215、1N4001、BAT41、1S1588、1SS133、MA150、红/绿/蓝/白/黄 LED、D9E、D18、1S1588T、1N5819、1S2473；33.00 增加复合类型，包括 FET+BAT41、BAT41+1N34A+FET、FET+1N34A。",
     "condition": "运放/二极管削波型号。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Diode + Quantity",
     "group": "Advanced",
     "detail": "改变这一侧串联的二极管数量。数量增加通常提高这半周开始削波的电平；只改一侧即可比较不对称削波。",
     "condition": "运放/二极管削波型号。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Diode − Type",
     "group": "Advanced",
     "detail": "选择负半周的削波元件。两侧不同会改变偶次谐波和压缩手感。可对照的元件包括 1N270A、1N34A、1N4148、1N914、1N916、FO215、1N4001、BAT41、1S1588、1SS133、MA150、红/绿/蓝/白/黄 LED、D9E、D18、1S1588T、1N5819、1S2473；33.00 增加复合类型，包括 FET+BAT41、BAT41+1N34A+FET、FET+1N34A。",
     "condition": "运放/二极管削波型号。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Diode − Quantity",
     "group": "Advanced",
     "detail": "改变这一侧串联的二极管数量。数量增加通常提高这半周开始削波的电平；只改一侧即可比较不对称削波。",
     "condition": "运放/二极管削波型号。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Bass Response",
     "group": "Advanced",
     "detail": "调电路自身的低频响应，区别于独立的输入 Low Cut。部分踏板将它映射成 Voice、Bass Cut 或 Attack。",
     "condition": "支持此电路或混合结构的型号。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Dry Level",
     "group": "Advanced",
     "detail": "把原信号加进失真内部，发生在音色电路以前。TS 型通常默认 100%，许多其他型号为 0%；比起 Mix，一并混入的干声仍会经过 Tone。",
     "condition": "支持此电路或混合结构的型号。",
     "range": "最高 200%",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Bias",
     "group": "Advanced",
     "detail": "改变削波正负两半的对称性，听偶次/奇次谐波的比例；极端位置可能使某些模型断续甚至无声。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Slew Rate",
     "group": "Advanced",
     "detail": "限制大信号变化速度。按固件定义，较低的 slew rate 让强音的高频响应更受限，较高可保留快速边缘。用强拨和轻拨对照可区分它与静态 High Cut。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Bit Reduce",
     "group": "Advanced",
     "detail": "从 24 位精度中扣除显示的位数，设 20 得 4 位音频。数值越大颗粒越粗。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Sample Rate",
     "group": "Advanced",
     "detail": "降低内部采样率会让高频折返成非谐波音，为清音或长尾加入数字噪纹。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Oversampling",
     "group": "Mix",
     "detail": "High 将过采样加倍，减弱强失真时的混叠并增加 CPU 用量。先用明亮的高音和弦比较，再决定是否保留。",
     "range": "Normal / High",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Mix",
     "group": "Mix",
     "detail": "调干声与处理声的比例。串联从小比例往上加；并联若已有一路干声，可把本路设为全湿。",
     "range": "0–100%",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Level",
     "group": "Mix",
     "detail": "调模块最终输出电平。先与旁路配平，再决定是否需要独奏提升。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Balance",
     "group": "Mix",
     "detail": "向一侧调整便衰减对侧输出；可用来校正左右音量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Bypass",
     "group": "Mix",
     "detail": "切换模块启用或旁路，可由场景或 Modifier 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix",
     "detail": "Thru 让上游信号直接通过，适合串联；Mute 关闭这一路输出，适合并联。",
     "range": "Thru / Mute",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "name": "Filter / Cut",
     "group": "型号专属 · 基础控制",
     "detail": "RAT 与 Fat Rat 的 Filter 向右收暗；MCMLXXXI 用 Cut 命名高频修整，可从中位和等响电平开始比较。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "Rat Distortion",
      "Fat Rat",
      "MCMLXXXI Drive"
     ]
    },
    {
     "name": "Contour",
     "group": "型号专属 · 基础控制",
     "detail": "Shred Distortion 的中频轮廓旋钮；边扫边听节奏的空心感与主音穿透力。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "Shred Distortion"
     ]
    },
    {
     "name": "Voice",
     "group": "型号专属 · 基础控制",
     "detail": "Zen Master 用它改变低段进入过载的量，影响破音松紧与延音的重心。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "Zen Master"
     ]
    },
    {
     "name": "Bass Cut",
     "group": "型号专属 · 基础控制",
     "detail": "Heartpedal 11 收紧进入过载的低频。Timothy 系的 Bass 与 Treble 顺时针削减，保留原踏板操作方向。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "Heartpedal 11",
      "Timothy Up",
      "Timothy Mid",
      "Timothy Down"
     ]
    },
    {
     "name": "Presence",
     "group": "型号专属 · 基础控制",
     "detail": "Griddle Cake 控制存在感；另把 Bass Response 调到最大会模拟原型 XLF。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "Griddle Cake"
     ]
    },
    {
     "name": "Tight",
     "group": "型号专属 · 基础控制",
     "detail": "Bosom Boost 的低频紧实度。重拨低音弦比较瞬态，确认收紧程度。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "Bosom Boost"
     ]
    },
    {
     "name": "Attack",
     "group": "型号专属 · 基础控制",
     "detail": "Horizon Precision Drive 的驱动前低频响应，调紧能增加闷音分离度。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "Horizon Precision Drive"
     ]
    },
    {
     "name": "Bright",
     "group": "型号专属 · 基础控制",
     "detail": "Horizon Precision Drive 的亮度，和 Attack 分开调，避免把音头变薄误判成速度提升。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "Horizon Precision Drive"
     ]
    },
    {
     "name": "Spectrum",
     "group": "型号专属 · 基础控制",
     "detail": "Nobelium OVD-1 的宽频音色调整。另用 Bass Response 1.0 模拟原型 BC 开，5.0 模拟关。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "Nobelium OVD-1"
     ]
    },
    {
     "name": "Tone Switch",
     "group": "型号专属 · 基础控制",
     "detail": "Big Muff PI 系列可旁路音色网络，切换后重新配平，以区分音色变化和音量差。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "PI Fuzz",
      "PI Fuzz - Triangle",
      "PI Fuzz - Ram's Head",
      "PI Fuzz - Russian",
      "PI Fuzz - Bass"
     ]
    },
    {
     "name": "Wicker",
     "group": "型号专属 · 基础控制",
     "detail": "Big Muff PI 系列的高频扩展开关；开后比较高把位音头和和弦毛边。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "PI Fuzz",
      "PI Fuzz - Triangle",
      "PI Fuzz - Ram's Head",
      "PI Fuzz - Russian",
      "PI Fuzz - Bass"
     ]
    },
    {
     "name": "High",
     "group": "型号专属 · 基础控制",
     "detail": "Swedish Metal 的高频音色；与低段配合时可突出链锯般密集的失真。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "Swedish Metal"
     ]
    },
    {
     "name": "100 Hz",
     "group": "型号专属 · 音色与混合",
     "detail": "调节 100 Hz 附近的低频量。往低设时闷音更利落，往高设时单音更厚；和独立十段 EQ 的 100 Hz 推子分开。",
     "condition": "仅在对应型号的基础页面。",
     "source": "https://www.jimdunlop.com/mxr-custom-badass-modified-o-d/",
     "appliesTo": [
      "77 Custom OD"
     ]
    },
    {
     "name": "Grunt",
     "group": "型号专属 · 音色与混合",
     "detail": "改变失真之前的低频量，让贝斯保持较紧的低音或以更多低频去驱动削波。",
     "condition": "仅在对应型号的基础页面。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40",
     "appliesTo": [
      "Blackglass 7K"
     ]
    },
    {
     "name": "Blend",
     "group": "型号专属 · 音色与混合",
     "detail": "在模拟前级输出与直接贝斯声之间调配，以干声补回音头，或增加前级的谐波与音箱染色。",
     "condition": "仅在对应型号的基础页面。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41",
     "appliesTo": [
      "NoAmp Bass DI",
      "NoAmp Bass Pre"
     ]
    },
    {
     "name": "Attack",
     "group": "型号专属 · 音色与混合",
     "detail": "Blackglass 的 Attack 影响进入削波的高频，改变指弹和拨片的齿感。Horizon 的同名控制主要改变低端松紧，见所在模型。",
     "condition": "仅在对应型号的基础页面。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40",
     "appliesTo": [
      "Blackglass 7K"
     ]
    },
    {
     "name": "Scene Ignore",
     "group": "Mix · 场景",
     "detail": "开启时，本通道忽略场景切换指令并保留此块当前状态。它按通道保存，可针对不同通道选择是否跟随场景。",
     "range": "Off / On",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    }
   ],
   "works": [
    {
     "title": "The Rolling Stones · (I Can’t Get No) Satisfaction",
     "detail": "Master Fuzz 的原型听例。Fractal 在踏板原型表把它归入这首歌的 Maestro Fuzz-Tone 音色。",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=41"
    },
    {
     "title": "The Smashing Pumpkins · Siamese Dream",
     "detail": "EHX 自家示范使用 Little Big Muff 加调制延迟，复现专辑式的厚重吉他墙。可在 PI Fuzz 条目听同族颗粒；这是厂商复刻示范。",
     "url": "https://www.ehx.com/blog/ehx-tone-tips-smashing-fuzz/"
    },
    {
     "title": "Entombed · Left Hand Path",
     "detail": "BOSS 的音乐人访谈把这张专辑点为 HM-2 的听例，对应 Swedish Metal 原型。",
     "url": "https://articles.boss.info/behind-the-board-mattias-johansson-with-the-cure-dinosaur-jr-and-the-black-crowes/"
    }
   ],
   "sources": [
    {
     "title": "Fractal 模块指南 · 印刷页 39",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=40"
    },
    {
     "title": "Fractal · 33.02 固件包内 Release Notes.pdf",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "title": "Big Saurus · FW 32.02 实机标签对照，CC BY 4.0，本页已筛选并作中文释义",
     "url": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "title": "CC BY 4.0 · Big Saurus 数据的授权条款",
     "url": "https://creativecommons.org/licenses/by/4.0/"
    }
   ]
  },
  {
   "id": "cab",
   "name": "Cab",
   "zh": "扬声器箱体与拾音",
   "category": "cab",
   "intro": "Axe-Fx III 的一个 Cab 通道可混合四路箱体。DynaCab 从箱体、话筒和摆位开始；Legacy 读取固定 IR。下面列出 32.02 实机清单的 45 款和固件 33.00 新增的 13 款，共 58 款内置 DynaCab。两个 Factory 库各存 1,024 条 IR，另有 Legacy 库；固定 IR 对应一次拾音，不宜当作 2,048 款不同的物理箱体。",
   "models": [
    {
     "name": "1x8 5F1 Tweed",
     "prototype": "Fender Tweed Champ (5F1) 8\" speaker",
     "tone": "饱满的小箱中频，低频紧凑；单音有清楚的木质边缘。",
     "styles": "车库、布鲁斯",
     "group": "DynaCab · 1x8",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x8 Princetone",
     "prototype": "Fender Tweed Princeton (5F2-A), 8\" Jupiter speaker",
     "tone": "小口径的敏捷音头，适合听轻拨和重拨之间的差异。",
     "styles": "根源摇滚、乡村",
     "group": "DynaCab · 1x8",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x10 BF Princetone",
     "prototype": "Blackface Fender Princeton Reverb (AA964), 10\"",
     "tone": "10 英寸单元把低弦收得较紧，高弦轮廓清楚。",
     "styles": "乡村、放克",
     "group": "DynaCab · 1x10",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x10 Metro Blues",
     "prototype": "MESA Subway Blues combo, 10\" Eminence Black Shadow",
     "tone": "Black Shadow 的清晰中段配合紧凑箱体，适合录节奏或低音量破音。",
     "styles": "融合、布鲁斯",
     "group": "DynaCab · 1x10",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x10 SF Princetone",
     "prototype": "Silverface Fender Princeton (AA964, no reverb), 10\"",
     "tone": "小型 Princeton 的清音轮廓，适合用边缘拾音调软亮度。",
     "styles": "乡村、独立",
     "group": "DynaCab · 1x10",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x12 AC20",
     "prototype": "Morgan AC20 Deluxe combo, 12\" G12 Alnico Blue",
     "tone": "蓝色 Alnico 的上中频让分解和弦有钟鸣感。",
     "styles": "英式流行、独立",
     "group": "DynaCab · 1x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x12 Black Magik",
     "prototype": "Supro 1695T Black Magick, Jensen P12Q",
     "tone": "P12Q 的复古边缘突出，轻破音有木质毛边。",
     "styles": "布鲁斯、车库",
     "group": "DynaCab · 1x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x12 Car Ambler",
     "prototype": "Carr Rambler combo, 12\" （具体单元待确认）",
     "tone": "中频有支撑又能保留开阔清音，比较单线圈的高频弹性。",
     "styles": "美式根源、乡村",
     "group": "DynaCab · 1x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x12 Deluxe Tweed",
     "prototype": "Fender Tweed Deluxe (5E3), 12\" Celestion Alnico Blue",
     "tone": "Tweed 组合箱体配 Alnico Blue，保留明亮的弦间细节。",
     "styles": "布鲁斯、根源摇滚",
     "group": "DynaCab · 1x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x12 Deluxe Verb",
     "prototype": "Fender Deluxe Reverb (AB763), 12\" Jensen C12K",
     "tone": "美式清音的清脆起音与低频底座；适合干净和弦或轻驱动。",
     "styles": "乡村、爵士",
     "group": "DynaCab · 1x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x12 Div13 CJ11",
     "prototype": "Divided By 13 CJ11 combo, 12\" Celestion G12M",
     "tone": "Greenback 系中频比纯亮清音更厚，失真边缘圆润。",
     "styles": "精品过载、英式摇滚",
     "group": "DynaCab · 1x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x12 G12T-100",
     "prototype": "Custom 1x12 cabinet, 12\" Celestion G12T-100",
     "tone": "高承受力单元的轮廓利落；可在较高驱动下保留节奏辨识度。",
     "styles": "硬摇滚、录音节奏",
     "group": "DynaCab · 1x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x12 Hot Kitty",
     "prototype": "Bad Cat Hot Cat 30 combo, 12\" custom Celestion V30",
     "tone": "V30 系上中频存在感明显，适合让单线条从乐队中靠前。",
     "styles": "硬摇滚、融合",
     "group": "DynaCab · 1x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x12 Jr Blues",
     "prototype": "Fender Blues Junior, 12\" (Eminence or Jensen)",
     "tone": "小组合箱便于突出拨片节奏，中频集中，适合现场感清音。",
     "styles": "布鲁斯、独立",
     "group": "DynaCab · 1x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x12 Nuclear Tone",
     "prototype": "Swart Atomic Space Tone, 12\" Mojotone BV-25m",
     "tone": "单 12 英寸的复古中段能让低增益音色保持厚度。",
     "styles": "美式根源、蓝调",
     "group": "DynaCab · 1x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x12 Scholz",
     "prototype": "MojoTone West Coast 1x12, 12\" Scholz SugarCone (Classic)",
     "tone": "SugarCone 的中频与平顺顶端适合延音主音；移向中心可找回起音。",
     "styles": "融合、独奏",
     "group": "DynaCab · 1x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x12 Tweed 20112",
     "prototype": "Victoria 20112 Deluxe Tweed combo, 12\" Eminence",
     "tone": "小功率 tweed 箱体的直接感，轻破和弦有松弛起伏。",
     "styles": "布鲁斯、复古摇滚",
     "group": "DynaCab · 1x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x12 Vibrato Lux",
     "prototype": "Brownface Fender Vibrolux (6G11), 12\"",
     "tone": "棕面板年代的温暖中段，配单线圈能兼顾清脆与厚度。",
     "styles": "乡村、布鲁斯",
     "group": "DynaCab · 1x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x15 Heart Key",
     "prototype": "Hartke bass combo, 15\" HyDrive",
     "tone": "15 英寸混合振膜贝斯单元，重心低而仍能保留拨弹轮廓。",
     "styles": "放克贝斯、摇滚贝斯",
     "group": "DynaCab · 1x15",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x15 Portabass",
     "prototype": "Ampeg Portaflex bass cabinet, 15\" Eminence",
     "tone": "Portaflex 的低频厚度适合圆润指弹，短音仍可保持独立。",
     "styles": "灵魂乐、复古贝斯",
     "group": "DynaCab · 1x15",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x15 Vibroverb",
     "prototype": "Fender Vibroverb (AA763), 15\" JBL D130",
     "tone": "大口径 JBL 的宽松低端与清楚起音，有利于拉开单音的重量。",
     "styles": "德州布鲁斯、清音",
     "group": "DynaCab · 1x15",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "2x10 Heart Key",
     "prototype": "Hartke bass combo, 2x10 HyDrive paper/aluminum cone",
     "tone": "双 10 英寸贝斯箱体强调干脆起音，适合密集拨片或击弦。",
     "styles": "放克贝斯、现代流行",
     "group": "DynaCab · 2x10",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "2x10 Super 6G4",
     "prototype": "Brownface Fender Super (6G4), 2x10",
     "tone": "双 10 英寸使低弦收放迅速，叠加轻破适合循环节奏。",
     "styles": "根源摇滚、布鲁斯",
     "group": "DynaCab · 2x10",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "2x12 5153 Stealth",
     "prototype": "EVH 5150 III Stealth cabinet, 2x12 Celestion G12H (EVH / 30W Ann)",
     "tone": "紧凑的双 12 英寸 EVH 搭配高增益，轮廓直接。",
     "styles": "硬摇滚、现代金属",
     "group": "DynaCab · 2x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "2x12 65 Bassguy",
     "prototype": "Blackface Fender Bassman (AB165), original 12\" speakers",
     "tone": "双扬声器让低弦更充实，黑面板箱体适合厚而开阔的清音。",
     "styles": "乡村、蓝调",
     "group": "DynaCab · 2x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "2x12 Chiefman",
     "prototype": "Matchless Chieftain combo, 2x12 custom Celestion G12H75",
     "tone": "Matchless 双 12 英寸的上中频容易突出，可偏轴缓和边缘。",
     "styles": "独立、流行摇滚",
     "group": "DynaCab · 2x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "2x12 Class-A 30W",
     "prototype": "1963 Vox AC30 combo, 2x12 Alnico Silver Bell",
     "tone": "Silver Bell 的明亮和弦泛音与双 12 英寸规模适合铃音式分解。",
     "styles": "英伦、独立流行",
     "group": "DynaCab · 2x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "2x12 Double Verb",
     "prototype": "Blackface Fender Twin Reverb, original 2x12",
     "tone": "Twin 风格双 12 英寸以干净低端、宽广声像见长。",
     "styles": "放克、爵士、乡村",
     "group": "DynaCab · 2x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "2x12 Lead 80",
     "prototype": "2x12 cabinet （箱体品牌待确认）, Celestion Classic Lead 80",
     "tone": "Classic Lead 80 系响应较均衡，适合在厚主音中保留起音。",
     "styles": "融合、硬摇滚",
     "group": "DynaCab · 2x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "2x12 Texas Star",
     "prototype": "MESA Lone Star 2x12 combo/cabinet, Celestion (M)C90 / Black Shadow",
     "tone": "Black Shadow 中低段有肉感，能支撑流畅主音与宽清音。",
     "styles": "融合、现代布鲁斯",
     "group": "DynaCab · 2x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4x10 Bassguy RI",
     "prototype": "1959 Fender Bassman reissue combo, 4x10 Jensen P10",
     "tone": "四只 10 英寸带来丰满而明确的拨击，适合清音和边缘过载。",
     "styles": "布鲁斯、早期摇滚",
     "group": "DynaCab · 4x10",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4x12 1960TV",
     "prototype": "Marshall 1960 (tall vertical angled) cabinet, G12 Greenback",
     "tone": "高身 Marshall 箱体和 Greenback 的中频毛边适合经典强力和弦。",
     "styles": "经典摇滚、七十年代硬摇滚",
     "group": "DynaCab · 4x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4x12 5153",
     "prototype": "EVH 5150 III cabinet, 4x12 Celestion",
     "tone": "EVH 大箱体提供集中、结实的节奏底盘，可搭配 5153 音箱。",
     "styles": "硬摇滚、金属",
     "group": "DynaCab · 4x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4x12 5153 Stealth",
     "prototype": "EVH 5150 III Stealth cabinet, 4x12 Celestion G12 EVH 20W",
     "tone": "EVH Stealth 单元的中频咬字配合高增益，厚度易于控制。",
     "styles": "现代金属、硬摇滚",
     "group": "DynaCab · 4x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4x12 Citrus",
     "prototype": "Orange 4x12 cabinet, Celestion V30",
     "tone": "Orange V30 的中上频切穿饱和，低弦有宽厚底座。",
     "styles": "重型摇滚、斯通纳",
     "group": "DynaCab · 4x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4x12 Friedman GB",
     "prototype": "Friedman 4x12 cabinet, Celestion Greenback (the GB pair of the GB+V30 cab)",
     "tone": "同一 Friedman 混装箱取 Greenback，较适合厚而不尖的叠录。",
     "styles": "经典硬摇滚、主音",
     "group": "DynaCab · 4x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4x12 Friedman V30",
     "prototype": "Friedman 4x12 cabinet, Celestion V30 (the V30 pair of the GB+V30 cab)",
     "tone": "同一 Friedman 混装箱取 V30，可与 GB 组合调节存在感。",
     "styles": "现代硬摇滚、金属",
     "group": "DynaCab · 4x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4x12 Lerxst",
     "prototype": "Lerxst 4x12 cabinet (Alex Lifeson), Celestion （型号待确认）",
     "tone": "Lerxst 四单元箱体的中频轮廓适合有层次的开放和弦。",
     "styles": "前卫摇滚、器乐摇滚",
     "group": "DynaCab · 4x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4x12 Recto Slant",
     "prototype": "MESA Rectifier 4x12 slant (angled) cabinet",
     "tone": "斜面 Rectifier 的明亮轮廓便于把闷音分开，适合双轨。",
     "styles": "重金属、前卫金属",
     "group": "DynaCab · 4x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4x12 Recto Straight",
     "prototype": "MESA Rectifier 4x12 straight cabinet",
     "tone": "直面 Rectifier 的低频重量适合重节奏；与斜面版本配平比较。",
     "styles": "金属、硬核",
     "group": "DynaCab · 4x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4x12 Rumble EV12L",
     "prototype": "Dumble Overdrive Special 4x12 cabinet, EV-12L speakers",
     "tone": "EV-12L 的清晰瞬态和较硬朗低端，适合大动态单音。",
     "styles": "融合、精品主音",
     "group": "DynaCab · 4x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4x12 Rumble EV12S",
     "prototype": "Dumble Overdrive Special 4x12 cabinet, EV-12S speakers",
     "tone": "EV-12S 变体适合与 EV-12L 对照中段和拨片触感，尤其是较干的独奏。",
     "styles": "融合、布鲁斯",
     "group": "DynaCab · 4x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4x12 Solo 100",
     "prototype": "Soldano SLO-100 4x12 cabinet",
     "tone": "大尺寸 Soldano 箱体让饱和主音有厚实底托，长延音仍有轮廓。",
     "styles": "硬摇滚、八十年代主音",
     "group": "DynaCab · 4x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4x12 USA Mc90",
     "prototype": "1980s MESA 4x12 (metal grille, 'Cliff's Boogie' cab), Celestion (M)C90 / Black Shadow",
     "tone": "金属网罩老 MESA 箱体与 Black Shadow 单元组合，适合厚重的中频节奏。",
     "styles": "前卫金属、硬摇滚",
     "group": "DynaCab · 4x12",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "8x10 SV Bass",
     "prototype": "Ampeg SVT-810 bass cabinet, eight 10\" speakers",
     "tone": "八只 10 英寸的 SVT 贝斯箱体能把中低频推到前面，指弹与拨片都清楚。",
     "styles": "摇滚贝斯、灵魂乐",
     "group": "DynaCab · 8x10",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1x12 Blankenship V30",
     "prototype": "Blankenship 1×12，V30",
     "tone": "紧凑箱体配突出中频的 V30，适合过载节奏。",
     "styles": "摇滚、主音",
     "group": "DynaCab · 1x12",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Axe-Fx III FW 33.00 起，配套 DynaCab 1.10。"
    },
    {
     "name": "1x12 Brit JM T652",
     "prototype": "Brit JM 1×12，T652",
     "tone": "单扬声器的集中感适合经典英式破音；与双 12 对照低频体积。",
     "styles": "经典摇滚、布鲁斯",
     "group": "DynaCab · 1x12",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Axe-Fx III FW 33.00 起，配套 DynaCab 1.10。"
    },
    {
     "name": "1x12 Citrus CV30",
     "prototype": "Citrus 1×12，CV30",
     "tone": "V30 家族的存在感在小箱中更集中，适合独立的节奏轨。",
     "styles": "硬摇滚、独立",
     "group": "DynaCab · 1x12",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Axe-Fx III FW 33.00 起，配套 DynaCab 1.10。"
    },
    {
     "name": "1x12 Class-A 15W Blue",
     "prototype": "Class-A 15W 组合箱，Blue",
     "tone": "明亮的 Alnico 弦音适合开放和弦和分解。",
     "styles": "英伦、流行",
     "group": "DynaCab · 1x12",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Axe-Fx III FW 33.00 起，配套 DynaCab 1.10。"
    },
    {
     "name": "1x12 Suhr ACE50",
     "prototype": "Suhr ACE50 1×12",
     "tone": "可先作为集中、直接的单 12 英寸录音箱使用，再用拾音位置配合音箱亮度。",
     "styles": "现代摇滚、融合",
     "group": "DynaCab · 1x12",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Axe-Fx III FW 33.00 起，配套 DynaCab 1.10。"
    },
    {
     "name": "2x12 Citrus JR CV30",
     "prototype": "Citrus JR 双 12 英寸，CV30",
     "tone": "双单元底部与 V30 式中频结合，兼顾厚度和清晰的齿感。",
     "styles": "现代摇滚、金属",
     "group": "DynaCab · 2x12",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Axe-Fx III FW 33.00 起，配套 DynaCab 1.10。"
    },
    {
     "name": "2x12 Class-A 30W Pre-Rola",
     "prototype": "Class-A 30W 双 12 英寸，Pre-Rola 单元",
     "tone": "复古英式中频与和弦泛音；可和 Silver Bell 版本等响比较。",
     "styles": "英伦、经典摇滚",
     "group": "DynaCab · 2x12",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Axe-Fx III FW 33.00 起，配套 DynaCab 1.10。"
    },
    {
     "name": "2x12 Matchbox D-30 25W",
     "prototype": "Matchbox D-30 双 12 英寸，25 W 单元",
     "tone": "同箱体的 25 W 扬声器取样，可与 30 W 路混合比较中频和毛边。",
     "styles": "独立、布鲁斯",
     "group": "DynaCab · 2x12",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Axe-Fx III FW 33.00 起，配套 DynaCab 1.10。"
    },
    {
     "name": "2x12 Matchbox D-30 30W",
     "prototype": "Matchbox D-30 双 12 英寸，30 W 单元",
     "tone": "同箱体的另一只单元；适合与 25 W 搭配，逐路调节音量而保持相位对齐。",
     "styles": "英式流行、精品摇滚",
     "group": "DynaCab · 2x12",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Axe-Fx III FW 33.00 起，配套 DynaCab 1.10。"
    },
    {
     "name": "4x12 1960B T1221 Pre-Rola",
     "prototype": "1960B 直面 4×12，Pre-Rola T1221",
     "tone": "Greenback 系复古中频适合低到中增益的英式堆栈。",
     "styles": "经典摇滚、硬摇滚",
     "group": "DynaCab · 4x12",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Axe-Fx III FW 33.00 起，配套 DynaCab 1.10。"
    },
    {
     "name": "4x12 1960B T75",
     "prototype": "1960B 直面 4×12，T75",
     "tone": "较硬朗的低频和高频边缘；适合与 V30 交错叠录。",
     "styles": "八十年代金属、硬摇滚",
     "group": "DynaCab · 4x12",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Axe-Fx III FW 33.00 起，配套 DynaCab 1.10。"
    },
    {
     "name": "4x12 1960B Creamback",
     "prototype": "1960B 直面 4×12，Creamback",
     "tone": "温暖而结实的中频，有利于厚节奏同时保留拨弦起音。",
     "styles": "硬摇滚、蓝调摇滚",
     "group": "DynaCab · 4x12",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Axe-Fx III FW 33.00 起，配套 DynaCab 1.10。"
    },
    {
     "name": "4x12 Citrus 1970s",
     "prototype": "七十年代 Citrus 4×12",
     "tone": "复古大箱体的宽厚底座，适合开放和弦或慢速重 riff。",
     "styles": "斯通纳、七十年代摇滚",
     "group": "DynaCab · 4x12",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Axe-Fx III FW 33.00 起，配套 DynaCab 1.10。"
    }
   ],
   "params": [
    {
     "name": "Cab Mode",
     "group": "模式与库",
     "detail": "为当前 Cab 通道选择 DynaCab 连续摆位或 Legacy 固定 IR；A–D 各通道可单独设置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Bank",
     "group": "模式与库",
     "detail": "Factory 1/2 每库 1,024 条。Legacy 收录旧款箱体和房间 IR，Scratchpad 的 16 个临时槽断电清空。User 保存自己的 IR；33.x 的 Mark I 保留一个普通用户库，Mark II 有两个普通用户库与 64 槽 User 3 (FR)。",
     "range": "Legacy 模式",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Cab Number",
     "group": "模式与库",
     "detail": "读出当前 Bank 的指定槽；改变编号会更换整个拾音快照，可用 Enter 打开 Cab Picker。",
     "range": "Legacy 模式",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Sort A–Z / Filter",
     "group": "模式与库",
     "detail": "Cab Picker 内切换按编号/名称排序、按喇叭尺寸筛选，便于定位固定 IR；浏览筛选只改变清单显示。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Transpose",
     "group": "模式与库",
     "detail": "DynaCab 的屏幕表格可横纵对换，便于从面板挑选四路。此操作只改变显示方式。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Cab Type",
     "group": "Cab 1 · 单路",
     "detail": "从 DynaCab 库中挑选箱体。换箱之前先固定 Mic 和 Position，便于分辨扬声器自身差异。",
     "condition": "DynaCab",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Mic Type",
     "group": "Cab 1 · 单路",
     "detail": "选择话筒。Condenser（Soyuz 023 大振膜电容）：保留细节与空间，听弦的泛音和滑弦声。 Ribbon（Royer 121 铝带）：上端较柔和，常用于给明亮近讲动圈补充厚度。 Dynamic 1（Shure SM57 动圈）：中高频存在感清楚，靠中心时容易得到直接的拨片声。 Dynamic 2（Shure SM7B 动圈）：适合追求稳重中频和较平顺的边缘，与 Dynamic 1 等音量比较。",
     "condition": "DynaCab",
     "range": "Condenser / Ribbon / Dynamic 1 / Dynamic 2",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Position",
     "group": "Cab 1 · 单路",
     "detail": "横向移动话筒。0 在防尘帽中央，起音明亮直接；逐渐靠盆边，声音往往变暖。",
     "condition": "DynaCab",
     "range": "0–10",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Distance",
     "group": "Cab 1 · 单路",
     "detail": "与面网间距；拉远减少近讲低频。关闭 Auto Align 时距离同时引入到达时间差。",
     "condition": "DynaCab",
     "range": "0–24 cm",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Mic Distance / Delay",
     "group": "Cab 1 · 单路",
     "detail": "时差用于混合 IR；单路独听通常听不出相位效果，多路合并时会改变梳状滤波。",
     "condition": "Legacy；Align 页亦可调",
     "range": "0–10 ms",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Proximity",
     "group": "Cab 1 · 单路",
     "detail": "增加近讲时的低频隆起，作用频段由 Room 页 Proximity Freq 决定。",
     "condition": "Legacy",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Level",
     "group": "Cab 1 · 单路",
     "detail": "调本路在混合中的相对分量，混合后会归一化。只有一个 IR 发声时改这里无效；总音量请用 Mix 页 Level。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Mute",
     "group": "Cab 1 · 单路",
     "detail": "关闭该路并释放其运算；在保留另外三路的情况下迅速做加减比较。",
     "range": "Off / Mute",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Solo",
     "group": "Cab 1 · 单路",
     "detail": "只听该路，适合找单支话筒毛刺或低频共振，然后回到合奏判断。",
     "range": "Off / Solo",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Pan",
     "group": "Cab 1 · 单路",
     "detail": "将这条箱体拾音定位到立体声像中的位置；与全块 Balance 区分。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Low Cut",
     "group": "Cab 1 · 单路",
     "detail": "本路高通；提高可清理低频隆隆声，并只影响该话筒。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Low Slope",
     "group": "Cab 1 · 单路",
     "detail": "本路高通斜率；值大时截止点以下衰减更快。",
     "range": "6 / 12 / 18 / 24 dB/oct",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "High Cut",
     "group": "Cab 1 · 单路",
     "detail": "本路低通；降低会让该话筒的最高端更暗，保留其他路的亮度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "High Slope",
     "group": "Cab 1 · 单路",
     "detail": "本路低通斜率；较小值过渡自然，较大值能集中去掉高频砂感。",
     "range": "6 / 12 / 18 / 24 dB/oct",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "IR Length",
     "group": "Cab 1 · 单路",
     "detail": "缩短 IR 节约 CPU 并减少晚到反射，同时可能削弱低频分辨率。此槽用于标准/UltraRes IR。",
     "range": "Max / 1024 / 512 / 256",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Smoothing",
     "group": "Cab 1 · 单路",
     "detail": "平整本条 IR 频响的峰谷；提高后更顺耳，也会减少单元自身的共振特色。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Cab Type",
     "group": "Cab 2 · 单路",
     "detail": "从 DynaCab 库中挑选箱体。换箱之前先固定 Mic 和 Position，便于分辨扬声器自身差异。",
     "condition": "DynaCab",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Mic Type",
     "group": "Cab 2 · 单路",
     "detail": "选择话筒。Condenser（Soyuz 023 大振膜电容）：保留细节与空间，听弦的泛音和滑弦声。 Ribbon（Royer 121 铝带）：上端较柔和，常用于给明亮近讲动圈补充厚度。 Dynamic 1（Shure SM57 动圈）：中高频存在感清楚，靠中心时容易得到直接的拨片声。 Dynamic 2（Shure SM7B 动圈）：适合追求稳重中频和较平顺的边缘，与 Dynamic 1 等音量比较。",
     "condition": "DynaCab",
     "range": "Condenser / Ribbon / Dynamic 1 / Dynamic 2",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Position",
     "group": "Cab 2 · 单路",
     "detail": "横向移动话筒。0 在防尘帽中央，起音明亮直接；逐渐靠盆边，声音往往变暖。",
     "condition": "DynaCab",
     "range": "0–10",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Distance",
     "group": "Cab 2 · 单路",
     "detail": "与面网间距；拉远减少近讲低频。关闭 Auto Align 时距离同时引入到达时间差。",
     "condition": "DynaCab",
     "range": "0–24 cm",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Mic Distance / Delay",
     "group": "Cab 2 · 单路",
     "detail": "时差用于混合 IR；单路独听通常听不出相位效果，多路合并时会改变梳状滤波。",
     "condition": "Legacy；Align 页亦可调",
     "range": "0–10 ms",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Proximity",
     "group": "Cab 2 · 单路",
     "detail": "增加近讲时的低频隆起，作用频段由 Room 页 Proximity Freq 决定。",
     "condition": "Legacy",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Level",
     "group": "Cab 2 · 单路",
     "detail": "调本路在混合中的相对分量，混合后会归一化。只有一个 IR 发声时改这里无效；总音量请用 Mix 页 Level。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Mute",
     "group": "Cab 2 · 单路",
     "detail": "关闭该路并释放其运算；在保留另外三路的情况下迅速做加减比较。",
     "range": "Off / Mute",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Solo",
     "group": "Cab 2 · 单路",
     "detail": "只听该路，适合找单支话筒毛刺或低频共振，然后回到合奏判断。",
     "range": "Off / Solo",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Pan",
     "group": "Cab 2 · 单路",
     "detail": "将这条箱体拾音定位到立体声像中的位置；与全块 Balance 区分。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Low Cut",
     "group": "Cab 2 · 单路",
     "detail": "本路高通；提高可清理低频隆隆声，并只影响该话筒。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Low Slope",
     "group": "Cab 2 · 单路",
     "detail": "本路高通斜率；值大时截止点以下衰减更快。",
     "range": "6 / 12 / 18 / 24 dB/oct",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "High Cut",
     "group": "Cab 2 · 单路",
     "detail": "本路低通；降低会让该话筒的最高端更暗，保留其他路的亮度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "High Slope",
     "group": "Cab 2 · 单路",
     "detail": "本路低通斜率；较小值过渡自然，较大值能集中去掉高频砂感。",
     "range": "6 / 12 / 18 / 24 dB/oct",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "IR Length",
     "group": "Cab 2 · 单路",
     "detail": "缩短 IR 节约 CPU 并减少晚到反射，同时可能削弱低频分辨率。此槽用于标准/UltraRes IR。",
     "range": "Max / 1024 / 512 / 256",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Smoothing",
     "group": "Cab 2 · 单路",
     "detail": "平整本条 IR 频响的峰谷；提高后更顺耳，也会减少单元自身的共振特色。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Cab Type",
     "group": "Cab 3 · 单路",
     "detail": "从 DynaCab 库中挑选箱体。换箱之前先固定 Mic 和 Position，便于分辨扬声器自身差异。",
     "condition": "DynaCab",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Mic Type",
     "group": "Cab 3 · 单路",
     "detail": "选择话筒。Condenser（Soyuz 023 大振膜电容）：保留细节与空间，听弦的泛音和滑弦声。 Ribbon（Royer 121 铝带）：上端较柔和，常用于给明亮近讲动圈补充厚度。 Dynamic 1（Shure SM57 动圈）：中高频存在感清楚，靠中心时容易得到直接的拨片声。 Dynamic 2（Shure SM7B 动圈）：适合追求稳重中频和较平顺的边缘，与 Dynamic 1 等音量比较。",
     "condition": "DynaCab",
     "range": "Condenser / Ribbon / Dynamic 1 / Dynamic 2",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Position",
     "group": "Cab 3 · 单路",
     "detail": "横向移动话筒。0 在防尘帽中央，起音明亮直接；逐渐靠盆边，声音往往变暖。",
     "condition": "DynaCab",
     "range": "0–10",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Distance",
     "group": "Cab 3 · 单路",
     "detail": "与面网间距；拉远减少近讲低频。关闭 Auto Align 时距离同时引入到达时间差。",
     "condition": "DynaCab",
     "range": "0–24 cm",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Mic Distance / Delay",
     "group": "Cab 3 · 单路",
     "detail": "时差用于混合 IR；单路独听通常听不出相位效果，多路合并时会改变梳状滤波。",
     "condition": "Legacy；Align 页亦可调",
     "range": "0–10 ms",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Proximity",
     "group": "Cab 3 · 单路",
     "detail": "增加近讲时的低频隆起，作用频段由 Room 页 Proximity Freq 决定。",
     "condition": "Legacy",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Level",
     "group": "Cab 3 · 单路",
     "detail": "调本路在混合中的相对分量，混合后会归一化。只有一个 IR 发声时改这里无效；总音量请用 Mix 页 Level。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Mute",
     "group": "Cab 3 · 单路",
     "detail": "关闭该路并释放其运算；在保留另外三路的情况下迅速做加减比较。",
     "range": "Off / Mute",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Solo",
     "group": "Cab 3 · 单路",
     "detail": "只听该路，适合找单支话筒毛刺或低频共振，然后回到合奏判断。",
     "range": "Off / Solo",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Pan",
     "group": "Cab 3 · 单路",
     "detail": "将这条箱体拾音定位到立体声像中的位置；与全块 Balance 区分。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Low Cut",
     "group": "Cab 3 · 单路",
     "detail": "本路高通；提高可清理低频隆隆声，并只影响该话筒。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Low Slope",
     "group": "Cab 3 · 单路",
     "detail": "本路高通斜率；值大时截止点以下衰减更快。",
     "range": "6 / 12 / 18 / 24 dB/oct",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "High Cut",
     "group": "Cab 3 · 单路",
     "detail": "本路低通；降低会让该话筒的最高端更暗，保留其他路的亮度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "High Slope",
     "group": "Cab 3 · 单路",
     "detail": "本路低通斜率；较小值过渡自然，较大值能集中去掉高频砂感。",
     "range": "6 / 12 / 18 / 24 dB/oct",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "IR Length",
     "group": "Cab 3 · 单路",
     "detail": "缩短 IR 节约 CPU 并减少晚到反射，同时可能削弱低频分辨率。此槽支持 FullRes。",
     "range": "Max / 1024 / 512 / 256",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Smoothing",
     "group": "Cab 3 · 单路",
     "detail": "平整本条 IR 频响的峰谷；提高后更顺耳，也会减少单元自身的共振特色。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Cab Type",
     "group": "Cab 4 · 单路",
     "detail": "从 DynaCab 库中挑选箱体。换箱之前先固定 Mic 和 Position，便于分辨扬声器自身差异。",
     "condition": "DynaCab",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Mic Type",
     "group": "Cab 4 · 单路",
     "detail": "选择话筒。Condenser（Soyuz 023 大振膜电容）：保留细节与空间，听弦的泛音和滑弦声。 Ribbon（Royer 121 铝带）：上端较柔和，常用于给明亮近讲动圈补充厚度。 Dynamic 1（Shure SM57 动圈）：中高频存在感清楚，靠中心时容易得到直接的拨片声。 Dynamic 2（Shure SM7B 动圈）：适合追求稳重中频和较平顺的边缘，与 Dynamic 1 等音量比较。",
     "condition": "DynaCab",
     "range": "Condenser / Ribbon / Dynamic 1 / Dynamic 2",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Position",
     "group": "Cab 4 · 单路",
     "detail": "横向移动话筒。0 在防尘帽中央，起音明亮直接；逐渐靠盆边，声音往往变暖。",
     "condition": "DynaCab",
     "range": "0–10",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Distance",
     "group": "Cab 4 · 单路",
     "detail": "与面网间距；拉远减少近讲低频。关闭 Auto Align 时距离同时引入到达时间差。",
     "condition": "DynaCab",
     "range": "0–24 cm",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Mic Distance / Delay",
     "group": "Cab 4 · 单路",
     "detail": "时差用于混合 IR；单路独听通常听不出相位效果，多路合并时会改变梳状滤波。",
     "condition": "Legacy；Align 页亦可调",
     "range": "0–10 ms",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Proximity",
     "group": "Cab 4 · 单路",
     "detail": "增加近讲时的低频隆起，作用频段由 Room 页 Proximity Freq 决定。",
     "condition": "Legacy",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Level",
     "group": "Cab 4 · 单路",
     "detail": "调本路在混合中的相对分量，混合后会归一化。只有一个 IR 发声时改这里无效；总音量请用 Mix 页 Level。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Mute",
     "group": "Cab 4 · 单路",
     "detail": "关闭该路并释放其运算；在保留另外三路的情况下迅速做加减比较。",
     "range": "Off / Mute",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Solo",
     "group": "Cab 4 · 单路",
     "detail": "只听该路，适合找单支话筒毛刺或低频共振，然后回到合奏判断。",
     "range": "Off / Solo",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Pan",
     "group": "Cab 4 · 单路",
     "detail": "将这条箱体拾音定位到立体声像中的位置；与全块 Balance 区分。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Low Cut",
     "group": "Cab 4 · 单路",
     "detail": "本路高通；提高可清理低频隆隆声，并只影响该话筒。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Low Slope",
     "group": "Cab 4 · 单路",
     "detail": "本路高通斜率；值大时截止点以下衰减更快。",
     "range": "6 / 12 / 18 / 24 dB/oct",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "High Cut",
     "group": "Cab 4 · 单路",
     "detail": "本路低通；降低会让该话筒的最高端更暗，保留其他路的亮度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "High Slope",
     "group": "Cab 4 · 单路",
     "detail": "本路低通斜率；较小值过渡自然，较大值能集中去掉高频砂感。",
     "range": "6 / 12 / 18 / 24 dB/oct",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "IR Length",
     "group": "Cab 4 · 单路",
     "detail": "缩短 IR 节约 CPU 并减少晚到反射，同时可能削弱低频分辨率。此槽支持 FullRes。",
     "range": "Max / 1024 / 512 / 256",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Smoothing",
     "group": "Cab 4 · 单路",
     "detail": "平整本条 IR 频响的峰谷；提高后更顺耳，也会减少单元自身的共振特色。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Preamp Type",
     "group": "Preamp",
     "detail": "选择箱体混合后的话放或染色电路。Tube、晶体管、磁带与变压器各有不同饱和质感；None 关闭此级，整块高低切继续生效。",
     "range": "None / Tube / Bipolar / FET I / FET II / Transformer / Tape 70 μs / Tape 50 μs / Tape 35 μs / Vintage / Modern / Exciter",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Drive",
     "group": "Preamp",
     "detail": "推高话放输入，让 VU 指针接近或越过 0 dB，听清从轻染色到明显削波的变化。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Saturation",
     "group": "Preamp",
     "detail": "提高时加重偶次谐波的饱满感，与 Drive 控制进入电路的电平分开。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Bass",
     "group": "Preamp",
     "detail": "调整话放的低频厚度。Preamp Type 为 None 时停用。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Mid",
     "group": "Preamp",
     "detail": "调整话放中频，给整组话筒增加琴体或削除盒状感。Preamp Type 为 None 时停用。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Treble",
     "group": "Preamp",
     "detail": "调整话放高频，影响整个拾音混合的明暗。Preamp Type 为 None 时停用。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Low Cut",
     "group": "Preamp",
     "detail": "对混合后的全部 IR 作高通。与单路 Low Cut 分开，即使关闭话放仍然有效。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Low Cut Slope",
     "group": "Preamp",
     "detail": "设置全块高通的陡峭程度。",
     "range": "6 / 12 / 18 / 24 dB/oct",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "High Cut",
     "group": "Preamp",
     "detail": "对混合后的全部 IR 作低通。想保持各话筒比例只整体收暗时用这里。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "High Cut Slope",
     "group": "Preamp",
     "detail": "设置全块低通的陡峭程度。",
     "range": "6 / 12 / 18 / 24 dB/oct",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Room Level",
     "group": "Room",
     "detail": "把虚拟房间混入直达箱体声。由零逐步增加，直到音箱与听者之间出现距离感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Room Size",
     "group": "Room",
     "detail": "控制虚拟空间的尺度；较大值增加远处反射的感觉，和 Level 分开比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Room Shape",
     "group": "Room",
     "detail": "Room 偏录音房间，Hall 带更宽广的空间轮廓。",
     "range": "Room / Hall",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "LF Damping",
     "group": "Room",
     "detail": "增加低频阻尼，让房间低端的尾音更快消退。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "HF Damping",
     "group": "Room",
     "detail": "增加高频吸收，让反射变暗；可模拟经过吸声处理的房间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Mic Spacing",
     "group": "Room",
     "detail": "拉大虚拟房间话筒间距会扩展左右分离，默认 17 cm，对应 ORTF 的间距。",
     "range": "默认 17 cm",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Floor Reflections",
     "group": "Room",
     "detail": "提高地板早期反射的比例，增加箱体落地的空间线索。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Room Diffusion",
     "group": "Room",
     "detail": "把离散回声扩散为密集声场，增加后单个反射较难分辨。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Proximity Freq",
     "group": "Room",
     "detail": "设定 Legacy 各路 Proximity 产生低频隆起的工作频段。",
     "range": "Legacy",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Delay 1",
     "group": "Align",
     "detail": "微调第 1 路到达时间；可用波形首个显著峰对齐，也可略错开后听单声道。系统扣除共同延迟，只留下路间差。",
     "range": "0–10 ms",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Delay 2",
     "group": "Align",
     "detail": "微调第 2 路到达时间；可用波形首个显著峰对齐，也可略错开后听单声道。系统扣除共同延迟，只留下路间差。",
     "range": "0–10 ms",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Delay 3",
     "group": "Align",
     "detail": "微调第 3 路到达时间；可用波形首个显著峰对齐，也可略错开后听单声道。系统扣除共同延迟，只留下路间差。",
     "range": "0–10 ms",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Delay 4",
     "group": "Align",
     "detail": "微调第 4 路到达时间；可用波形首个显著峰对齐，也可略错开后听单声道。系统扣除共同延迟，只留下路间差。",
     "range": "0–10 ms",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Zoom",
     "group": "Align",
     "detail": "缩放四路 IR 波形，方便看清首峰或较远反射；显示缩放不改变声音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Auto Align",
     "group": "Mix",
     "detail": "自动补偿不同 DynaCab 距离带来的时间差；关闭后可让远话筒自然滞后。两种状态都可手调 Align。",
     "range": "DynaCab",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20",
     "appliesTo": [
      "1x8 5F1 Tweed",
      "1x8 Princetone",
      "1x10 BF Princetone",
      "1x10 Metro Blues",
      "1x10 SF Princetone",
      "1x12 AC20",
      "1x12 Black Magik",
      "1x12 Car Ambler",
      "1x12 Deluxe Tweed",
      "1x12 Deluxe Verb",
      "1x12 Div13 CJ11",
      "1x12 G12T-100",
      "1x12 Hot Kitty",
      "1x12 Jr Blues",
      "1x12 Nuclear Tone",
      "1x12 Scholz",
      "1x12 Tweed 20112",
      "1x12 Vibrato Lux",
      "1x15 Heart Key",
      "1x15 Portabass",
      "1x15 Vibroverb",
      "2x10 Heart Key",
      "2x10 Super 6G4",
      "2x12 5153 Stealth",
      "2x12 65 Bassguy",
      "2x12 Chiefman",
      "2x12 Class-A 30W",
      "2x12 Double Verb",
      "2x12 Lead 80",
      "2x12 Texas Star",
      "4x10 Bassguy RI",
      "4x12 1960TV",
      "4x12 5153",
      "4x12 5153 Stealth",
      "4x12 Citrus",
      "4x12 Friedman GB",
      "4x12 Friedman V30",
      "4x12 Lerxst",
      "4x12 Recto Slant",
      "4x12 Recto Straight",
      "4x12 Rumble EV12L",
      "4x12 Rumble EV12S",
      "4x12 Solo 100",
      "4x12 USA Mc90",
      "8x10 SV Bass",
      "1x12 Blankenship V30",
      "1x12 Brit JM T652",
      "1x12 Citrus CV30",
      "1x12 Class-A 15W Blue",
      "1x12 Suhr ACE50",
      "2x12 Citrus JR CV30",
      "2x12 Class-A 30W Pre-Rola",
      "2x12 Matchbox D-30 25W",
      "2x12 Matchbox D-30 30W",
      "4x12 1960B T1221 Pre-Rola",
      "4x12 1960B T75",
      "4x12 1960B Creamback",
      "4x12 Citrus 1970s"
     ]
    },
    {
     "name": "Preamp Mode",
     "group": "Mix",
     "detail": "High Quality 增加话放处理精度，Economy 节省 CPU。",
     "range": "High Quality / Economy",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Input Mode",
     "group": "Mix",
     "detail": "Stereo 时左输入到 1/3 槽、右输入到 2/4 槽；其他三档取左、取右或将左右相加。",
     "range": "Stereo / Left / Right / Sum L+R",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Air",
     "group": "Mix",
     "detail": "混入高频空气感，适合让较暗箱体的最上端变开放；先从少量开始。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Air Frequency",
     "group": "Mix",
     "detail": "决定 Air 起作用的频率边界，改变提亮集中在哪一段。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Level",
     "group": "Mix",
     "detail": "调模块最终输出电平。先与旁路配平，再决定是否需要独奏提升。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Balance",
     "group": "Mix",
     "detail": "向一侧调整便衰减对侧输出；可用来校正左右音量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Bypass",
     "group": "Mix",
     "detail": "切换模块启用或旁路，可由场景或 Modifier 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix",
     "detail": "Thru 让上游信号直接通过，适合串联；Mute 关闭这一路输出，适合并联。",
     "range": "Thru / Mute",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    }
   ],
   "works": [
    {
     "title": "Greg Wells · Happy / Rawk",
     "detail": "制作人提供给 Fractal 的预置内含两条自制 User Cab IR。可在 Gift of Tone 原文找到对应下载与作者说明。",
     "url": "https://www.fractalaudio.com/gift-of-tone/"
    },
    {
     "title": "Phillip Bynoe · 8 Mighty Bass Tones",
     "detail": "Steve Vai 的贝斯手提供八个 Axe-Fx III 兼容场景；Fractal 记录了其 Amp/Cab 来源和他实际用于录制新歌的说明。",
     "url": "https://www.fractalaudio.com/gift-of-tone/"
    }
   ],
   "sources": [
    {
     "title": "本站 · 2,247 条固定 IR 编号、名称、制作人与箱体索引",
     "url": "ir-library.html"
    },
    {
     "title": "Fractal 模块指南 · 印刷页 19",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=20"
    },
    {
     "title": "Fractal · 33.02 固件包内 Release Notes.pdf",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "title": "Big Saurus · FW 32.02 实机标签对照，CC BY 4.0，本页已筛选并作中文释义",
     "url": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "title": "Fractal Wiki · Factory 1、Factory 2、Legacy 箱体名称及制作来源",
     "url": "https://wiki.fractalaudio.com/wiki/index.php?title=Cab_models"
    },
    {
     "title": "Fractal 技术支持 · 固件与 DynaCab 文件版本表",
     "url": "https://support.fractalaudio.com/en-US/how-to-resolve-dyna-cabs-not-installed-or-incorrect-version-286538"
    },
    {
     "title": "CC BY 4.0 · Big Saurus 数据的授权条款",
     "url": "https://creativecommons.org/licenses/by/4.0/"
    }
   ]
  },
  {
   "id": "ir-player",
   "name": "IR Player",
   "zh": "双路脉冲响应播放器",
   "category": "cab",
   "intro": "两个槽可装载固定 IR 并串联或并联。可用于吉他箱体、导出的 Tone Match 或最长 1.37 秒的 FullRes 房间卷积。直接通过干湿比将房间 IR 添入原信号。",
   "models": [
    {
     "name": "Parallel",
     "prototype": "双路并联卷积",
     "tone": "两个 IR 各自处理输入，可对两支话筒或两个空间作音量与声像混合。",
     "styles": "录音箱体、立体声环境",
     "group": "路由模式",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Series",
     "prototype": "双路串联卷积",
     "tone": "IR 1 的输出再进入 IR 2；可组合箱体和房间、拾音校正和箱体。",
     "styles": "原声补偿、空间合成",
     "group": "路由模式",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    }
   ],
   "params": [
    {
     "name": "Bank",
     "group": "IR 1 · Config",
     "detail": "在 Factory、User、Legacy、Scratchpad 中确定来源；Mark II 还可选择 User 3 (FR) 长 IR 库。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Number",
     "group": "IR 1 · Config",
     "detail": "选择当前库中的固定 IR。两个槽各自独立，立体声时槽 1 对左、槽 2 对右。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Length",
     "group": "IR 1 · Config",
     "detail": "选择保留的采样数，截短可减轻负载及共鸣；Off 关闭该槽。想保留长房间尾音请用 Max。",
     "range": "Off / 256 / 512 / 1024 / Max",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Level",
     "group": "IR 1 · Config",
     "detail": "设本路在两个 IR 之间的相对音量。",
     "condition": "Parallel；Series 隐藏此控件。",
     "appliesTo": [
      "Parallel"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Pan",
     "group": "IR 1 · Config",
     "detail": "改变本路在立体声中的位置，例如把两个 IR 摆向两侧。",
     "condition": "Parallel；Series 隐藏此控件。",
     "appliesTo": [
      "Parallel"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Bank",
     "group": "IR 2 · Config",
     "detail": "在 Factory、User、Legacy、Scratchpad 中确定来源；Mark II 还可选择 User 3 (FR) 长 IR 库。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Number",
     "group": "IR 2 · Config",
     "detail": "选择当前库中的固定 IR。两个槽各自独立，立体声时槽 1 对左、槽 2 对右。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Length",
     "group": "IR 2 · Config",
     "detail": "选择保留的采样数，截短可减轻负载及共鸣；Off 关闭该槽。想保留长房间尾音请用 Max。",
     "range": "Off / 256 / 512 / 1024 / Max",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Level",
     "group": "IR 2 · Config",
     "detail": "设本路在两个 IR 之间的相对音量。",
     "condition": "Parallel；Series 隐藏此控件。",
     "appliesTo": [
      "Parallel"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Pan",
     "group": "IR 2 · Config",
     "detail": "改变本路在立体声中的位置，例如把两个 IR 摆向两侧。",
     "condition": "Parallel；Series 隐藏此控件。",
     "appliesTo": [
      "Parallel"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Input Select",
     "group": "Mix",
     "detail": "选 Stereo 时左右分别进 IR 1/2；也可只取左、只取右或左右相加。",
     "range": "Stereo / Left / Right / Sum L+R",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Mode",
     "group": "Mix",
     "detail": "Parallel 并列混合；Series 把 IR 1 的结果再次用 IR 2 卷积，改用总音量与总平衡。",
     "range": "Parallel / Series",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Low Cut",
     "group": "Mix",
     "detail": "对卷积结果作高通，去掉房间低频尾音或箱体隆隆声。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "High Cut",
     "group": "Mix",
     "detail": "对卷积结果作低通，减少高频反射或尖锐的扬声器峰。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Filter Slope",
     "group": "Mix",
     "detail": "同时决定高、低切的过渡陡度。",
     "range": "6 / 12 dB/oct",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Mix",
     "group": "Mix",
     "detail": "调干声与处理声的比例。串联从小比例往上加；并联若已有一路干声，可把本路设为全湿。",
     "range": "0–100%",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Level",
     "group": "Mix",
     "detail": "调模块最终输出电平。先与旁路配平，再决定是否需要独奏提升。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Balance",
     "group": "Mix",
     "detail": "向一侧调整便衰减对侧输出；可用来校正左右音量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Bypass",
     "group": "Mix",
     "detail": "切换模块启用或旁路，可由场景或 Modifier 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix",
     "detail": "Thru 让上游信号直接通过，适合串联；Mute 关闭这一路输出，适合并联。",
     "range": "Thru / Mute",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    }
   ],
   "works": [
    {
     "title": "Mikko’s Cab · ML Sound Lab",
     "detail": "Mikko 在 Gift of Tone 提供个人箱体 IR。可把这类固定 IR 加载到播放器，与另一条 IR 或干声比较。",
     "url": "https://www.fractalaudio.com/gift-of-tone/"
    }
   ],
   "sources": [
    {
     "title": "Fractal 模块指南 · 印刷页 54",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=55"
    },
    {
     "title": "Fractal Wiki · 固定 IR 库与 FullRes 房间索引",
     "url": "https://wiki.fractalaudio.com/wiki/index.php?title=Cab_models"
    },
    {
     "title": "本站 · 2,247 条固定 IR 编号索引",
     "url": "ir-library.html"
    }
   ]
  },
  {
   "id": "dynamic-distortion",
   "name": "Dynamic Distortion",
   "zh": "动态失真",
   "category": "drive",
   "intro": "按演奏强弱与频率分配失真。轻弹时原声较完整，重拨时选定频段的谐波才明显；适合在音箱或整体音色后做局部饱和。Preset 页面提供起点，Config 决定实际电路响应。",
   "models": [
    {
     "name": "Flat",
     "prototype": "Fractal 原厂动态失真预设",
     "tone": "平坦起点；以重拨比较 Drive 与 Clip Shape 自身的作用。",
     "styles": "制作、动态比较",
     "group": "原厂预设",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Dynamic Mid Boost",
     "prototype": "Fractal 原厂动态失真预设",
     "tone": "音量升高时令中段更突出，让强拨音符走到伴奏前方。",
     "styles": "独奏、融合",
     "group": "原厂预设",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Dynamic Mid Cut",
     "prototype": "Fractal 原厂动态失真预设",
     "tone": "强音时让中段退后，轻音保留中频，适合给节奏留空。",
     "styles": "摇滚节奏、制作",
     "group": "原厂预设",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Dynamic Presence Boost",
     "prototype": "Fractal 原厂动态失真预设",
     "tone": "随力度突出存在感；重音更清楚，弱奏保持柔和。",
     "styles": "放克、流行",
     "group": "原厂预设",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Dynamic Presence Cut",
     "prototype": "Fractal 原厂动态失真预设",
     "tone": "将强拨时尖锐的存在感收敛，听拨片是否得到控制。",
     "styles": "清音、录音",
     "group": "原厂预设",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Dynamic Depth Boost",
     "prototype": "Fractal 原厂动态失真预设",
     "tone": "让重音有更多低频重量，轻音仍能迅速退开。",
     "styles": "贝斯、厚节奏",
     "group": "原厂预设",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Dynamic Depth Cut",
     "prototype": "Fractal 原厂动态失真预设",
     "tone": "收紧强音低频，避免闷音越弹越轰。",
     "styles": "金属、贝斯",
     "group": "原厂预设",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    }
   ],
   "params": [
    {
     "name": "Preset",
     "group": "Config",
     "detail": "选择原厂示范初值，用同一段轻重相间的演奏听触发位置；修改后保存进自己的预置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=44"
    },
    {
     "name": "Filter Type",
     "group": "Config",
     "detail": "决定动态失真按低架、高架或钟形曲线分布。",
     "range": "Low Shelf / High Shelf / Peaking",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=44"
    },
    {
     "name": "Frequency",
     "group": "Config",
     "detail": "移动被强调或抑制的失真频段，先增大 Drive 来定位，再退回合适程度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=44"
    },
    {
     "name": "Q",
     "group": "Config",
     "detail": "越高越集中在一小段频率；较低使动态变化跨越更宽频带。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=44"
    },
    {
     "name": "Gain",
     "group": "Config",
     "detail": "调频率权重的强弱。图形与最后听感方向相反，谷形可使中频更突出，峰形则收去中频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=44"
    },
    {
     "name": "Clip Shape",
     "group": "Config",
     "detail": "软型起音圆润，硬型颗粒更明显；重弹时比较最容易听到。",
     "range": "Soft / Med-Soft / Medium / Med-Hard / Hard",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=44"
    },
    {
     "name": "Bias",
     "group": "Config",
     "detail": "改正负削波的不对称程度，改变奇偶次谐波占比。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=44"
    },
    {
     "name": "Drive",
     "group": "Config",
     "detail": "决定整体失真量；先用轻重交替拨弦找临界点，确保轻音与重音仍可区分。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=44"
    },
    {
     "name": "Mono/Stereo",
     "group": "Config",
     "detail": "Mono 共用单声道处理，Stereo 保留左右独立处理；用于宽立体声信号时先试 Stereo。",
     "range": "Mono / Stereo",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=44"
    },
    {
     "name": "Level",
     "group": "Mix",
     "detail": "调模块最终输出电平。先与旁路配平，再决定是否需要独奏提升。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=44"
    },
    {
     "name": "Pan",
     "group": "Mix",
     "detail": "调整模块输出在左右声道中的位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=44"
    },
    {
     "name": "Bypass",
     "group": "Mix",
     "detail": "切换模块启用或旁路，可由场景或 Modifier 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=44"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix",
     "detail": "Thru 让上游信号直接通过，适合串联；Mute 关闭这一路输出，适合并联。",
     "range": "Thru / Mute",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=44"
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal 模块指南 · 印刷页 43",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=44"
    },
    {
     "title": "Big Saurus · FW 32.02 实机标签对照，CC BY 4.0，本页已筛选并作中文释义",
     "url": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "title": "Fractal · 33.02 固件包内 Release Notes.pdf",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "title": "CC BY 4.0 · Big Saurus 数据的授权条款",
     "url": "https://creativecommons.org/licenses/by/4.0/"
    }
   ]
  },
  {
   "id": "filter",
   "name": "Filter",
   "zh": "滤波与自动哇音",
   "category": "eq",
   "intro": "可按固定频率、LFO 或弹奏包络移动滤波器。静态滤波适合整理频谱；包络和自动哇音把音量或节拍变成运动，33.00 新增的梯形电路还可饱和与自激。",
   "models": [
    {
     "name": "All-Pass",
     "prototype": "全通相移网络",
     "tone": "主要改变相位；和干声并联后才能明显听见抵消与峰谷。",
     "styles": "相位实验、音色设计",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Auto-Wah",
     "prototype": "周期式 LFO 扫频",
     "tone": "按固定节奏往复开合，按速度同步可做重音律动。",
     "styles": "放克、舞曲",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Band-Pass",
     "prototype": "带通",
     "tone": "仅保留中心附近的频带，频宽收窄时接近电话效果。",
     "styles": "另类、过门",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Envelope Filter",
     "prototype": "包络跟随滤波",
     "tone": "拨弦使滤波弹开再回落，断奏时有跳动的“呱”声。",
     "styles": "放克、放克贝斯",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Feedback Comb",
     "prototype": "反馈梳状滤波",
     "tone": "回授使一列峰谷带共振和音高感，延时决定间距。",
     "styles": "金属质感、实验",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Feedforward Comb",
     "prototype": "前馈梳状滤波",
     "tone": "直达与延后信号干涉产生规律凹口，通常比反馈型更干脆。",
     "styles": "录音特效、合成",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "High-Pass",
     "prototype": "高通",
     "tone": "切去低端，把空间留给贝斯和底鼓。",
     "styles": "分层录音、清音",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "High-Shelf",
     "prototype": "高架",
     "tone": "在转折频率以上整体提升或削弱，适合调总体亮度。",
     "styles": "录音修饰",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "High-Shelf 2",
     "prototype": "模拟架式均衡曲线",
     "tone": "转折附近带轻微反向过冲，能模仿复古调音台的高架。",
     "styles": "复古混音",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Ladder Filter",
     "prototype": "经典 Moog 风格梯形滤波",
     "tone": "共振明亮，Drive 可给滤波器本身染上饱和；共振很高时可自激。",
     "styles": "合成摇滚、电子",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Low-Pass",
     "prototype": "低通",
     "tone": "切去高频；移动截止会由明亮转为闷暗。",
     "styles": "环境、电子",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Low-Shelf",
     "prototype": "低架",
     "tone": "在转折点下方整体改变厚度，保留中高频的细节。",
     "styles": "吉他和贝斯录音",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Low-Shelf 2",
     "prototype": "模拟低架曲线",
     "tone": "过渡处出现控制台式过冲，适合用低端重量换取中低清晰度。",
     "styles": "复古混音",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Notch",
     "prototype": "陷波",
     "tone": "削掉一个窄频带，适合处理突出共振或并联塑形。",
     "styles": "反馈管理、录音",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Null",
     "prototype": "平坦通路",
     "tone": "保留频谱以便单独调声像、极性和电平，可搭建立体声矩阵。",
     "styles": "并行路由、现场",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Peaking",
     "prototype": "钟形均衡",
     "tone": "围绕中心频率作提升或削弱，Q 决定宽度。",
     "styles": "局部修音",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Peaking 2",
     "prototype": "变体钟形均衡",
     "tone": "宽频带、小 Q 时与 Peaking 有不同曲线，适合做柔和的整体染色。",
     "styles": "均衡塑形",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Tilt EQ",
     "prototype": "倾斜均衡",
     "tone": "围绕一个中心同时朝相反方向改变高低频，旋一处即可换偏亮或偏暖。",
     "styles": "现场校音、录音",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Touch-Ladder",
     "prototype": "包络控制的 Moog 风格梯形滤波",
     "tone": "弹奏力度改变梯形滤波峰，旋律会像模拟合成器一样开口。",
     "styles": "合成贝斯、放克",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Touch-Wah",
     "prototype": "跟随音量的动态哇音",
     "tone": "直接追踪音量包络，音符衰减时滤波也随之合拢。",
     "styles": "放克、表情独奏",
     "group": "滤波算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "Config · 静态滤波",
     "detail": "选择滤波模型；配置页会随静态、梳状、包络、自动扫频或梯形电路变更。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Frequency",
     "group": "Config · 静态滤波",
     "detail": "决定截止或中心频率。接入 LFO 后，该值与 Mod Freq 一起决定扫频两端。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Order",
     "group": "Config · 静态滤波",
     "detail": "一般二阶为 12 dB/oct、四阶为 24 dB/oct。全通类型改为串接的全通级数，可选 1–12 级。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Q",
     "group": "Config · 静态滤波",
     "detail": "值大使共振或峰谷更尖、更窄。Shelf 2 的经典过冲可从 0.5–0.707 附近开始。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Gain",
     "group": "Config · 静态滤波",
     "detail": "调架式、钟形或倾斜 EQ 的增减量。Notch 的深度不靠此项设定。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Feedback",
     "group": "Config · 静态滤波",
     "detail": "All-Pass 模式以回授取代 Gain，改变相位网络的共振程度。",
     "range": "All-Pass",
     "appliesTo": [
      "All-Pass"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Low Cut",
     "group": "Config · 静态滤波",
     "detail": "附加一阶高通，清除基本滤波器保留下来的多余深低频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "High Cut",
     "group": "Config · 静态滤波",
     "detail": "附加一阶低通，收暗多余顶端，和核心滤波器的 Frequency 独立。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Delay Time",
     "group": "Config · 静态滤波",
     "detail": "改变梳齿间距；延时越长，峰谷排得越密。",
     "range": "0–40 ms，梳状类型",
     "appliesTo": [
      "Feedback Comb",
      "Feedforward Comb"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Depth",
     "group": "Config · 静态滤波",
     "detail": "调梳状梳齿的深浅，增大后直达音染色更明显。",
     "range": "梳状类型",
     "appliesTo": [
      "Feedback Comb",
      "Feedforward Comb"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "LFO Enable",
     "group": "Config · LFO",
     "detail": "开启或关闭周期性扫频；关掉可停回静态 Frequency。",
     "condition": "普通滤波、All-Pass 与 Ladder Filter 支持 LFO；Auto-Wah 使用自己的速率、节奏和波形控件。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "LFO Type",
     "group": "Config · LFO",
     "detail": "选择正弦、三角、方形、上/下锯齿、随机、对数、指数、梯形或 Astable 等调制波形，决定连续滑动或跳变。",
     "condition": "普通滤波、All-Pass 与 Ladder Filter 支持 LFO；Auto-Wah 使用自己的速率、节奏和波形控件。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Rate",
     "group": "Config · LFO",
     "detail": "控制未同步时每秒扫动次数。低速适合缓慢摇摆，高速可进入颤动质感。",
     "condition": "普通滤波、All-Pass 与 Ladder Filter 支持 LFO；Auto-Wah 使用自己的速率、节奏和波形控件。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Tempo",
     "group": "Config · LFO",
     "detail": "让速率跟随预置/全局拍速与音符细分；设 None 时由 Rate 自由控制。",
     "condition": "普通滤波、All-Pass 与 Ladder Filter 支持 LFO；Auto-Wah 使用自己的速率、节奏和波形控件。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Duty / Duty Cycle",
     "group": "Config · LFO",
     "detail": "调波形正负半周占比，改变每一拍在明、暗端各停多久。",
     "condition": "普通滤波、All-Pass 与 Ladder Filter 支持 LFO；Auto-Wah 使用自己的速率、节奏和波形控件。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Mod Freq",
     "group": "Config · LFO",
     "detail": "设普通滤波 LFO 扫动的另一端；与主 Frequency 拉开距离可加大扫动。",
     "condition": "普通滤波、All-Pass 与 Ladder Filter 支持 LFO；Auto-Wah 使用自己的速率、节奏和波形控件。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "LFO Quantize",
     "group": "Config · LFO",
     "detail": "将连续频率移动分成台阶，适合采样保持式分段滤波。",
     "condition": "普通滤波、All-Pass 与 Ladder Filter 支持 LFO；Auto-Wah 使用自己的速率、节奏和波形控件。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Mode",
     "group": "Config · 包络与自动哇音",
     "detail": "普通动态哇音可选低通、带通、高通或其混合。Ladder / Touch-Ladder 仅有低通和带通。",
     "condition": "Envelope Filter、Touch-Wah 或 Touch-Ladder。Auto-Wah 共享 Mode、Resonance、Start/Stop 与 Sweep Shape，运动来自 LFO。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Sensitivity",
     "group": "Config · 包络与自动哇音",
     "detail": "决定多大音量变化能推开滤波。按正常演奏力度先调此项，再设 Attack/Release。",
     "condition": "Envelope Filter、Touch-Wah 或 Touch-Ladder。Auto-Wah 共享 Mode、Resonance、Start/Stop 与 Sweep Shape，运动来自 LFO。",
     "appliesTo": [
      "Envelope Filter",
      "Touch-Wah",
      "Touch-Ladder"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Attack Time",
     "group": "Config · 包络与自动哇音",
     "detail": "包络上升时间。较短让拨弦立即打开滤波，较长产生渐开效果。",
     "condition": "Envelope Filter、Touch-Wah 或 Touch-Ladder。Auto-Wah 共享 Mode、Resonance、Start/Stop 与 Sweep Shape，运动来自 LFO。",
     "appliesTo": [
      "Envelope Filter",
      "Touch-Wah",
      "Touch-Ladder"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Release Time",
     "group": "Config · 包络与自动哇音",
     "detail": "包络下降时间。延长可让相邻音符之间保持开口，缩短可做短促反弹。",
     "condition": "Envelope Filter、Touch-Wah 或 Touch-Ladder。Auto-Wah 共享 Mode、Resonance、Start/Stop 与 Sweep Shape，运动来自 LFO。",
     "appliesTo": [
      "Envelope Filter",
      "Touch-Wah",
      "Touch-Ladder"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Sweep Shape",
     "group": "Config · 包络与自动哇音",
     "detail": "改变力度与频率的对应曲线；较低时停在高频一侧更久，较高则偏向低频端。",
     "condition": "Envelope Filter、Touch-Wah 或 Touch-Ladder。Auto-Wah 共享 Mode、Resonance、Start/Stop 与 Sweep Shape，运动来自 LFO。",
     "appliesTo": [
      "Envelope Filter",
      "Touch-Wah",
      "Touch-Ladder",
      "Auto-Wah"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Resonance",
     "group": "Config · 包络与自动哇音",
     "detail": "增加后峰值更尖、更接近人声开口。Ladder 的高值可自激，应从低值逐渐上调。",
     "condition": "Envelope Filter、Touch-Wah 或 Touch-Ladder。Auto-Wah 共享 Mode、Resonance、Start/Stop 与 Sweep Shape，运动来自 LFO。",
     "appliesTo": [
      "Envelope Filter",
      "Touch-Wah",
      "Touch-Ladder",
      "Auto-Wah",
      "Ladder Filter"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Start Freq",
     "group": "Config · 包络与自动哇音",
     "detail": "轻弹或扫频起点对应的频率；与 Stop 共同设行程。",
     "condition": "Envelope Filter、Touch-Wah 或 Touch-Ladder。Auto-Wah 共享 Mode、Resonance、Start/Stop 与 Sweep Shape，运动来自 LFO。",
     "range": "100 Hz–10 kHz（包络/哇音）",
     "appliesTo": [
      "Envelope Filter",
      "Touch-Wah",
      "Touch-Ladder",
      "Auto-Wah"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Stop Freq",
     "group": "Config · 包络与自动哇音",
     "detail": "重弹或扫频终点对应的频率，可缩小行程控制夸张程度。",
     "condition": "Envelope Filter、Touch-Wah 或 Touch-Ladder。Auto-Wah 共享 Mode、Resonance、Start/Stop 与 Sweep Shape，运动来自 LFO。",
     "range": "100 Hz–10 kHz（包络/哇音）",
     "appliesTo": [
      "Envelope Filter",
      "Touch-Wah",
      "Touch-Ladder",
      "Auto-Wah"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Emphasis",
     "group": "Config · 包络与自动哇音",
     "detail": "让检测器对高频更敏感，减少低弦主导，突出拨片瞬态；只影响检测侧链。",
     "condition": "Envelope Filter、Touch-Wah 或 Touch-Ladder。Auto-Wah 共享 Mode、Resonance、Start/Stop 与 Sweep Shape，运动来自 LFO。",
     "appliesTo": [
      "Envelope Filter",
      "Touch-Wah",
      "Touch-Ladder"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Detector Source",
     "group": "Config · 包络与自动哇音",
     "detail": "选 Block In 跟随本路，也可选物理输入 1–4，让后置滤波跟随失真前的干吉他。",
     "condition": "Envelope Filter、Touch-Wah 或 Touch-Ladder。Auto-Wah 共享 Mode、Resonance、Start/Stop 与 Sweep Shape，运动来自 LFO。",
     "appliesTo": [
      "Envelope Filter",
      "Touch-Wah",
      "Touch-Ladder"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Drive",
     "group": "Config · 梯形滤波",
     "detail": "把信号推入梯形滤波器的非线性级。轻推保持清音和峰值，高 Drive 带来颗粒并收敛共振。",
     "condition": "Ladder Filter、Touch-Ladder；Bass Comp 限低通。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Ladder Filter",
      "Touch-Ladder"
     ]
    },
    {
     "name": "Bass Comp",
     "group": "Config · 梯形滤波",
     "detail": "在低通模式补回提高 Resonance 时损失的低频，便于保留合成贝斯基音。",
     "condition": "Ladder Filter、Touch-Ladder；Bass Comp 限低通。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Ladder Filter",
      "Touch-Ladder"
     ]
    },
    {
     "name": "Order",
     "group": "Config · 梯形滤波",
     "detail": "选择 2 或 4 极，分别为 12 和 24 dB/oct；四极听起来更陡。",
     "condition": "Ladder Filter、Touch-Ladder；Bass Comp 限低通。",
     "range": "2-pole / 4-pole",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Ladder Filter",
      "Touch-Ladder"
     ]
    },
    {
     "name": "Pan Left",
     "group": "Mix · 立体声",
     "detail": "指定左输入处理后的声像，和右路一起可扩宽或收成单声道。",
     "condition": "Envelope Filter、Auto-Wah 和 Touch-Wah 不提供这组声像与极性控制。",
     "appliesTo": [
      "All-Pass",
      "Band-Pass",
      "Feedback Comb",
      "Feedforward Comb",
      "High-Pass",
      "High-Shelf",
      "High-Shelf 2",
      "Ladder Filter",
      "Low-Pass",
      "Low-Shelf",
      "Low-Shelf 2",
      "Notch",
      "Null",
      "Peaking",
      "Peaking 2",
      "Tilt EQ",
      "Touch-Ladder"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Pan Right",
     "group": "Mix · 立体声",
     "detail": "指定右输入处理后的声像；若两路叠到中间，务必复查总音量和相位。",
     "condition": "Envelope Filter、Auto-Wah 和 Touch-Wah 不提供这组声像与极性控制。",
     "appliesTo": [
      "All-Pass",
      "Band-Pass",
      "Feedback Comb",
      "Feedforward Comb",
      "High-Pass",
      "High-Shelf",
      "High-Shelf 2",
      "Ladder Filter",
      "Low-Pass",
      "Low-Shelf",
      "Low-Shelf 2",
      "Notch",
      "Null",
      "Peaking",
      "Peaking 2",
      "Tilt EQ",
      "Touch-Ladder"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Phase Invert",
     "group": "Mix · 立体声",
     "detail": "选择左、右、两边或都不翻转极性；并联合并时会影响抵消。",
     "condition": "Envelope Filter、Auto-Wah 和 Touch-Wah 不提供这组声像与极性控制。",
     "range": "None / Left / Right / Both",
     "appliesTo": [
      "All-Pass",
      "Band-Pass",
      "Feedback Comb",
      "Feedforward Comb",
      "High-Pass",
      "High-Shelf",
      "High-Shelf 2",
      "Ladder Filter",
      "Low-Pass",
      "Low-Shelf",
      "Low-Shelf 2",
      "Notch",
      "Null",
      "Peaking",
      "Peaking 2",
      "Tilt EQ",
      "Touch-Ladder"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Mix",
     "group": "Mix",
     "detail": "调干声与处理声的比例。串联从小比例往上加；并联若已有一路干声，可把本路设为全湿。",
     "range": "0–100%",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Level",
     "group": "Mix",
     "detail": "调模块最终输出电平。先与旁路配平，再决定是否需要独奏提升。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Balance",
     "group": "Mix",
     "detail": "向一侧调整便衰减对侧输出；可用来校正左右音量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Bypass",
     "group": "Mix",
     "detail": "切换模块启用或旁路，可由场景或 Modifier 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix",
     "detail": "Thru 让上游信号直接通过，适合串联；Mute 关闭这一路输出，适合并联。",
     "range": "Thru / Mute",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "name": "Scene Ignore",
     "group": "Mix · 场景",
     "detail": "开启时，本通道忽略场景切换指令并保留此块当前状态。它按通道保存，可针对不同通道选择是否跟随场景。",
     "range": "Off / On",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    }
   ],
   "works": [
    {
     "title": "Led Zeppelin · No Quarter",
     "detail": "官方指南举作自动滤波听例，适合对照慢速调制带来的频谱运动。",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "title": "Frank Zappa · Ship Ahoy",
     "detail": "官方指南举作自动滤波听例，听连续扫频与分段变化如何改变长音。",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    }
   ],
   "sources": [
    {
     "title": "Fractal 模块指南 · 印刷页 45",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=46"
    },
    {
     "title": "Fractal · 33.02 固件包内 Release Notes.pdf",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    }
   ]
  },
  {
   "id": "nam-player",
   "name": "NAM Player",
   "zh": "神经网络捕获播放器",
   "category": "amp",
   "intro": "固件 33.00 加入 NAM A2。文件记录设备在一个旋钮状态下的非线性响应，可来自箱头、完整箱体链或踏板。Mark I 提供 128 个存储槽，Mark II 为 256。每个预置最多两个 NAM，和 Amp 共用处理核心；非 Turbo 同时启用一个 Amp 与两个 NAM 时，第二个 NAM 自动用 Lite。Info 页显示实际模式。",
   "models": [
    {
     "name": "Amp Head",
     "prototype": "仅箱头的捕获",
     "tone": "后接 Cab 还原麦克风听到的音箱，换箱体可调整整体频谱。",
     "styles": "摇滚、布鲁斯、金属",
     "group": "捕获文件分类",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=70"
    },
    {
     "name": "Amp+Cab",
     "prototype": "箱头与扬声器拾音的组合",
     "tone": "捕获已含拾音颜色，通常可直接送混音。",
     "styles": "直录、现场",
     "group": "捕获文件分类",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=70"
    },
    {
     "name": "Full-Rig",
     "prototype": "整套有源音色链的快照",
     "tone": "可能同时包含踏板、箱头和箱体；音色高度依赖文件作者的接线与设定。",
     "styles": "成品吉他声、复刻",
     "group": "捕获文件分类",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=70"
    },
    {
     "name": "Pedal",
     "prototype": "过载、法兹或其他踏板的捕获",
     "tone": "可放在 Amp 前作为非线性驱动，用 Input Gain 比较轻重拨反应。",
     "styles": "摇滚、贝斯",
     "group": "捕获文件分类",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=70"
    },
    {
     "name": "Other",
     "prototype": "其他设备或未分类文件",
     "tone": "先读 Info 中的 Gear、Comments 和校准状态，再决定接音箱还是直接输出。",
     "styles": "录音、实验",
     "group": "捕获文件分类",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=70"
    }
   ],
   "params": [
    {
     "name": "Capture / Type",
     "group": "Type",
     "detail": "在机器已装的槽位中选择文件，四个通道可各选一条捕获。A2 架构可用；老式 NAM 架构文件需另行确认兼容性。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=70"
    },
    {
     "name": "Sort by",
     "group": "Type",
     "detail": "按槽号、名称或类型重排选择列表，便于在扩展库中查找。",
     "range": "# / Name / Type",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=70"
    },
    {
     "name": "Filter",
     "group": "Type",
     "detail": "只显示某种器材来源；筛选不会改变当前捕获的声音。",
     "range": "All / Amp Head / Amp+Cab / Full-Rig / Pedal / Other",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=70"
    },
    {
     "name": "Input Gain",
     "group": "Config",
     "detail": "在网络之前升降电平。提高会改变捕获自身的失真程度；含校准元数据的文件会自动补偿参考电平。",
     "range": "−20 至 +20 dB",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "Output Level",
     "group": "Config",
     "detail": "在捕获后配平输出，用于切换文件而保持听感音量一致。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "Tone Stack Type",
     "group": "Config",
     "detail": "Active 为主动均衡，其余为相互影响的经典音箱音色电路。三旋钮在中点时为平坦起点，以免重复叠加捕获本身的中频凹陷。",
     "range": "Active / Brownface / Blackface / Bassguy / Top Boost / Plexi / USA Mark IV / USA Pre LD2 / Recto Orange / Recto Red / Skyline / PVH 6160",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "Tone Stack Mode",
     "group": "Config",
     "detail": "PRE 在捕获前调频谱，会改变各频段推动失真的方式；POST 在已失真后整形，便于修正明暗。",
     "range": "Pre / Post",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "Bass",
     "group": "Config",
     "detail": "调音色网络低频。Pre 时过多低频会令闷音变松；Post 时主要调整最终重量。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "Mid",
     "group": "Config",
     "detail": "调中段厚度和穿透力，与所选 Tone Stack 的 Bass、Treble 交互。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "Treble",
     "group": "Config",
     "detail": "调高频起音和存在感；放在 Pre 时也改变进入捕获的高频激励。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "Bright",
     "group": "Config",
     "detail": "模拟增益旋钮的亮音电容作用；正值提亮输入，负值收暗。比较强弱拨弦，避免通过抬输出音量误判变化。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "Bright Cap",
     "group": "Config",
     "detail": "决定 Bright 影响的频段，较大值将作用延伸到中频。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "Phase Invert",
     "group": "Config",
     "detail": "翻转捕获输出极性，和干声或另一条箱体并联时，用低弦试听是否抵消。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "Graphic EQ / Select",
     "group": "Graphic EQ · 33.02",
     "detail": "切换八段或五段图示均衡，作捕获之外的固定频率增减。",
     "condition": "固件 33.02 起。",
     "range": "8 Band / 5 Band",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "80 Hz",
     "group": "Graphic EQ · 8 Band",
     "detail": "调节 80 Hz 附近的增益，影响低音的冲击和掌根闷音重量；浑厚有余时小幅下调。",
     "condition": "8 Band，固件 33.02 起。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "160 Hz",
     "group": "Graphic EQ · 8 Band",
     "detail": "调节 160 Hz 附近的增益，影响琴体厚度；升高让单音更饱满，过多会挤占贝斯空间。",
     "condition": "8 Band，固件 33.02 起。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "320 Hz",
     "group": "Graphic EQ · 8 Band",
     "detail": "调节 320 Hz 附近的增益，影响低中频的箱体感；削少许可清除拥挤。",
     "condition": "8 Band，固件 33.02 起。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "640 Hz",
     "group": "Graphic EQ · 8 Band",
     "detail": "调节 640 Hz 附近的增益，影响和弦的木质中频和厚度；凸出时会出现盒状感。",
     "condition": "8 Band，固件 33.02 起。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "1,250 Hz",
     "group": "Graphic EQ · 8 Band",
     "detail": "调节 1,250 Hz 附近的增益，影响中频重心与鼻音；适量提升让旋律更易辨认。",
     "condition": "8 Band，固件 33.02 起。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "2,500 Hz",
     "group": "Graphic EQ · 8 Band",
     "detail": "调节 2,500 Hz 附近的增益，影响拨弦边缘与硬度；刺耳时可小幅削减。",
     "condition": "8 Band，固件 33.02 起。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "5,000 Hz",
     "group": "Graphic EQ · 8 Band",
     "detail": "调节 5,000 Hz 附近的增益，影响高频砂感和噪声，也影响镲片、原声弦与合成器的清晰度。",
     "condition": "8 Band，固件 33.02 起。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "10,000 Hz",
     "group": "Graphic EQ · 8 Band",
     "detail": "调节 10,000 Hz 附近的增益，影响空气感和高频底噪；经过吉他箱体后这一段的信号通常较少。",
     "condition": "8 Band，固件 33.02 起。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "80 Hz",
     "group": "Graphic EQ · 5 Band",
     "detail": "调节 80 Hz 附近的增益，影响低音的冲击和掌根闷音重量；浑厚有余时小幅下调。",
     "condition": "5 Band，固件 33.02 起。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "240 Hz",
     "group": "Graphic EQ · 5 Band",
     "detail": "调节 240 Hz 附近的增益，影响低中频的箱体感；削少许可清除拥挤。",
     "condition": "5 Band，固件 33.02 起。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "750 Hz",
     "group": "Graphic EQ · 5 Band",
     "detail": "调节 750 Hz 附近的增益，影响中频重心与鼻音；适量提升让旋律更易辨认。",
     "condition": "5 Band，固件 33.02 起。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "2,200 Hz",
     "group": "Graphic EQ · 5 Band",
     "detail": "调节 2,200 Hz 附近的增益，影响演奏轮廓和存在感；提升时听齿音与拨片是否突出。",
     "condition": "5 Band，固件 33.02 起。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "6,600 Hz",
     "group": "Graphic EQ · 5 Band",
     "detail": "调节 6,600 Hz 附近的增益，影响高频砂感和噪声，也影响镲片、原声弦与合成器的清晰度。",
     "condition": "5 Band，固件 33.02 起。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "Amp Head",
      "Amp+Cab",
      "Full-Rig",
      "Pedal",
      "Other"
     ]
    },
    {
     "name": "Input Select",
     "group": "Mix",
     "detail": "选择送进单声道捕获的输入，左右相加时先确认立体声来源的相位。",
     "range": "Left / Right / Sum L+R",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=70"
    },
    {
     "name": "Balance",
     "group": "Mix",
     "detail": "向一侧调整便衰减对侧输出；可用来校正左右音量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=70"
    },
    {
     "name": "Bypass",
     "group": "Mix",
     "detail": "切换模块启用或旁路，可由场景或 Modifier 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=70"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix",
     "detail": "Thru 让上游信号直接通过，适合串联；Mute 关闭这一路输出，适合并联。",
     "range": "Thru / Mute",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=70"
    },
    {
     "name": "Scene Ignore",
     "group": "Mix · 场景",
     "detail": "开启时，本通道忽略场景切换指令并保留此块当前状态。它按通道保存，可针对不同通道选择是否跟随场景。",
     "range": "Off / On",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    }
   ],
   "works": [
    {
     "title": "Amalgam Audio · NAM Models for Axe-Fx III",
     "detail": "Fractal 随 33.x 推荐的示范库，可加载比较不同实体设备捕获。具体制作者、型号和档位见每个文件的 Info。",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/Amalgam_NAM_Models.zip"
    }
   ],
   "sources": [
    {
     "title": "Fractal 模块指南 · 印刷页 69",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=70"
    },
    {
     "title": "Fractal · 33.02 固件包内 Release Notes.pdf",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "title": "Amalgam Audio · 官方入门捕获包",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/Amalgam_NAM_Models.zip"
    }
   ]
  },
  {
   "id": "tone-match",
   "name": "Tone Match",
   "zh": "频谱匹配",
   "category": "eq",
   "intro": "先用 Amp、必要时再用 Cab 把增益和动态调接近目标，再比较本机与参考的频谱。结果保存在预置中，也能导出为 User Cab；参考素材最好是单独的吉他轨或对真实音箱的拾音。",
   "models": [
    {
     "name": "Live",
     "prototype": "真实音箱、话筒前级或调音器线路输出",
     "tone": "把同一演奏同时送进原设备和机内预置，减少时间、音区和手劲差异。",
     "styles": "现场设备匹配、录音一致性",
     "group": "捕获模式",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Off-Line",
     "prototype": "独立录音轨",
     "tone": "先捕获参考片段，再录制状态尽量接近的本地吉他；整首混音会把其他乐器的频率一并算进去。",
     "styles": "录音重建、复刻",
     "group": "捕获模式",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    }
   ],
   "params": [
    {
     "name": "Mode",
     "group": "Config / Monitor",
     "detail": "现场实物或另一个建模器选择 Live，同时捕获两端。与已有素材比较选择 Off-Line，参考和本地可分开收集。",
     "range": "Live / Off-Line",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Reference Source",
     "group": "Config / Monitor",
     "detail": "选择参考入口，默认 Input 3。可取 Input 1–4、Block In、USB 1/2 至 7/8 的四对，后续固件还加入网格 Row 1–6。",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Reference Channel",
     "group": "Config / Monitor",
     "detail": "匹配运算使用单声道，可取参考的左、右或相加。左右内容不同时选单边以免混入其他乐器。",
     "range": "Left / Right / Sum L+R",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Local Channel",
     "group": "Config / Monitor",
     "detail": "选择本机送去分析的声道。与外部参考的声像一致，比较会更可靠。",
     "range": "Left / Right / Sum L+R",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Reference Solo",
     "group": "Config / Monitor",
     "detail": "独听参考声，用 A/B 确认变化；可挂踏板控制。先配平再比较频谱。",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Reference Level",
     "group": "Config / Monitor",
     "detail": "调整参考监听与本机的相对响度，避免较响的一边听起来似乎更清晰。",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Averaging Time",
     "group": "Config / Monitor",
     "detail": "规定分析时间窗口。一般可从约 10 秒开始；置最右 Peak Hold 保留整段演奏的峰值。",
     "range": "含 Peak Hold",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Start / Stop Reference",
     "group": "Capture",
     "detail": "开始或停止外部参考分析。紧贴实际演奏起止采样，避免大段静音占用窗口。",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Start / Stop Local",
     "group": "Capture",
     "detail": "开始或停止机内信号分析。覆盖与参考相近的音区、和弦和力度分布。",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Start Both",
     "group": "Capture",
     "detail": "用于 Live，两路从同一时间开始分析，比较同一段演奏。",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Match",
     "group": "Capture",
     "detail": "结束采集并计算两端频谱差形成滤波曲线。若音箱失真或起音仍差别很大，先回到 Amp 调整再采样。",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Amount",
     "group": "Process / Export",
     "detail": "调整校正曲线作用量，从旁路频响平滑过渡至全部匹配结果。",
     "range": "0–100%",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Smoothing",
     "group": "Process / Export",
     "detail": "平均窄小峰谷，提高后更多保留宽轮廓。若匹配产生尖峰或空洞，先少量增加。",
     "range": "0–100%",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Bank / Slot",
     "group": "Process / Export",
     "detail": "指定导出 User Cab 的库与槽，方便用多个 IR Player 或 Cab 调用不同匹配结果。",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Name",
     "group": "Process / Export",
     "detail": "为导出的 IR 独立命名，便于区分原琴、箱体和采样日期。Store 把匹配留在预置，Export 另存 IR。",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "name": "Level",
     "group": "Mix",
     "detail": "调模块最终输出电平。先与旁路配平，再决定是否需要独奏提升。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=106"
    },
    {
     "name": "Balance",
     "group": "Mix",
     "detail": "向一侧调整便衰减对侧输出；可用来校正左右音量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=106"
    },
    {
     "name": "Bypass",
     "group": "Mix",
     "detail": "切换模块启用或旁路，可由场景或 Modifier 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=106"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix",
     "detail": "Thru 让上游信号直接通过，适合串联；Mute 关闭这一路输出，适合并联。",
     "range": "Thru / Mute",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=106"
    }
   ],
   "works": [
    {
     "title": "Metallica · Enter Sandman（LucasLeCompte 复刻）",
     "detail": "作者于 2021 年上传与个人 Axe-Fx III 预置配套的 Tone Match。Axe-Change 给出了作者、作品目标、设备和可下载的 IR。",
     "url": "https://axechange.fractalaudio.com/detail.php?cab=707"
    }
   ],
   "sources": [
    {
     "title": "Fractal 模块指南 · 印刷页 105",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=106"
    },
    {
     "title": "Fractal · Axe-Fx III Tone Match Mini Manual",
     "url": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Tone-Match-Manual.pdf"
    },
    {
     "title": "Fractal · 33.02 固件包内 Release Notes.pdf",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    }
   ]
  },
  {
   "id": "graphic-eq",
   "name": "Graphic EQ",
   "zh": "图示均衡器",
   "category": "eq",
   "intro": "每个滑杆对应一个频段。可在音箱前塑造哪些音域先失真，或在箱体后直接修整成品声音。选择 Type 会同时改变滑杆数量、中心频率以及曲线相互重叠的方式。",
   "models": [
    {
     "name": "10 Band Constant Q",
     "prototype": "Fractal 10 段恒定 Q 图示均衡器",
     "tone": "每段的带宽较稳定，适合精确比较固定频段。更多推子适合细修。",
     "styles": "现场均衡、录音",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "10 Band Variable Q",
     "prototype": "Fractal 10 段可变 Q 图示均衡器",
     "tone": "小幅增减影响较宽，大幅修正更聚焦。更多推子适合细修。",
     "styles": "现场均衡、录音",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "8 Band Constant Q",
     "prototype": "Fractal 8 段恒定 Q 图示均衡器",
     "tone": "每段的带宽较稳定，适合精确比较固定频段。更多推子适合细修。",
     "styles": "现场均衡、录音",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "8 Band Variable Q",
     "prototype": "Fractal 8 段可变 Q 图示均衡器",
     "tone": "小幅增减影响较宽，大幅修正更聚焦。更多推子适合细修。",
     "styles": "现场均衡、录音",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "7 Band Constant Q",
     "prototype": "Fractal 7 段恒定 Q 图示均衡器",
     "tone": "每段的带宽较稳定，适合精确比较固定频段。较少推子便于快速整形。",
     "styles": "现场均衡、录音",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "7 Band Variable Q",
     "prototype": "Fractal 7 段可变 Q 图示均衡器",
     "tone": "小幅增减影响较宽，大幅修正更聚焦。较少推子便于快速整形。",
     "styles": "现场均衡、录音",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "5 Band Constant Q",
     "prototype": "Fractal 5 段恒定 Q 图示均衡器",
     "tone": "每段的带宽较稳定，适合精确比较固定频段。较少推子便于快速整形。",
     "styles": "现场均衡、录音",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "5 Band Variable Q",
     "prototype": "Fractal 5 段可变 Q 图示均衡器",
     "tone": "小幅增减影响较宽，大幅修正更聚焦。较少推子便于快速整形。",
     "styles": "现场均衡、录音",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "10 Band 2/3 Oct Const Q",
     "prototype": "十段、相隔 2/3 倍频程的恒定 Q",
     "tone": "把十段集中在乐器主要频域，同时保持各段带宽可预期。",
     "styles": "电吉他精细修音",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "10 Band 2/3 Oct Var Q",
     "prototype": "十段、相隔 2/3 倍频程的可变 Q",
     "tone": "小修润色较宽，大幅增减时较集中。",
     "styles": "录音、吉他",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "5 Band Passive",
     "prototype": "五段被动式 EQ",
     "tone": "传统曲线之间有过冲，粗调能保留模拟式交互。",
     "styles": "复古录音",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "4 Band Passive",
     "prototype": "四段被动式 EQ",
     "tone": "低、低中、高中、高四段，便于给吉他留出人声位置。",
     "styles": "乐队混音",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "3 Band Passive",
     "prototype": "三段被动式 EQ",
     "tone": "相互影响的宽频段适合快速找大方向。",
     "styles": "现场、乐器前级",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "3 Band Console",
     "prototype": "三段调音台式 EQ",
     "tone": "宽曲线使整体重心随旋钮移动，适合音箱后的总修整。",
     "styles": "录音、现场",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "5 Band Mark",
     "prototype": "Mesa/Boogie Mark 系五段图示",
     "tone": "经典五段能独立设置 750 Hz 中频凹口和两端轮廓。",
     "styles": "金属节奏、融合",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "4 Band JMPre-1",
     "prototype": "Marshall JMP-1 四段 EQ",
     "tone": "体现机架前级的均衡交互，适合修整经典英式失真。",
     "styles": "硬摇滚、机架主音",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "7 Band Pedal",
     "prototype": "BOSS GE-7",
     "tone": "踏板式吉他七段，适合突出一段独奏音域。",
     "styles": "独奏、现场",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54",
     "works": [
      {
       "title": "Ella Feingold · Tell a Beautiful Lie with Sound",
       "detail": "音乐人在 BOSS 访谈中说明，四轨 Portastudio 缺少中频调节，录这张专辑时用 GE-7 补强吉他的中频与穿透力。对应 7 Band Pedal 的实体原型。",
       "url": "https://articles.boss.info/reverberations-ella-feingold/"
      }
     ]
    },
    {
     "name": "7 Band Bass Pedal",
     "prototype": "BOSS GE-7B",
     "tone": "频点偏向贝斯，能分别修正根音体积和拨片清晰度。",
     "styles": "贝斯、现场",
     "group": "图示均衡",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "EQ",
     "detail": "选择不同频段划分及电路响应；两端通常为架式，其余为钟形。改变 Type 后，按屏幕的新频点重新检视曲线。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "Master Q",
     "group": "EQ",
     "detail": "对所有频段一起调带宽，默认 1.0；降低令相邻段重叠更广，提高使每段更窄、更聚焦。",
     "range": "默认 1.0",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "31 Hz",
     "group": "EQ · 十段全频",
     "detail": "调节 31 Hz 附近的增益，影响次低频的重量和余震；提升前留意监听与扩声的低频余量。",
     "condition": "十段全频时，UI 中 31 / 63 为取整标示。",
     "range": "±12 dB",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "10 Band Constant Q",
      "10 Band Variable Q"
     ]
    },
    {
     "name": "63 Hz",
     "group": "EQ · 十段全频",
     "detail": "调节 63 Hz 附近的增益，影响次低频的重量和余震；提升前留意监听与扩声的低频余量。",
     "condition": "十段全频时，UI 中 31 / 63 为取整标示。",
     "range": "±12 dB",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "10 Band Constant Q",
      "10 Band Variable Q"
     ]
    },
    {
     "name": "125 Hz",
     "group": "EQ · 十段全频",
     "detail": "调节 125 Hz 附近的增益，影响琴体厚度；升高让单音更饱满，过多会挤占贝斯空间。",
     "condition": "十段全频时，UI 中 31 / 63 为取整标示。",
     "range": "±12 dB",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "10 Band Constant Q",
      "10 Band Variable Q"
     ]
    },
    {
     "name": "250 Hz",
     "group": "EQ · 十段全频",
     "detail": "调节 250 Hz 附近的增益，影响低中频的箱体感；削少许可清除拥挤。",
     "condition": "十段全频时，UI 中 31 / 63 为取整标示。",
     "range": "±12 dB",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "10 Band Constant Q",
      "10 Band Variable Q"
     ]
    },
    {
     "name": "500 Hz",
     "group": "EQ · 十段全频",
     "detail": "调节 500 Hz 附近的增益，影响和弦的木质中频和厚度；凸出时会出现盒状感。",
     "condition": "十段全频时，UI 中 31 / 63 为取整标示。",
     "range": "±12 dB",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "10 Band Constant Q",
      "10 Band Variable Q"
     ]
    },
    {
     "name": "1,000 Hz",
     "group": "EQ · 十段全频",
     "detail": "调节 1,000 Hz 附近的增益，影响中频重心与鼻音；适量提升让旋律更易辨认。",
     "condition": "十段全频时，UI 中 31 / 63 为取整标示。",
     "range": "±12 dB",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "10 Band Constant Q",
      "10 Band Variable Q"
     ]
    },
    {
     "name": "2,000 Hz",
     "group": "EQ · 十段全频",
     "detail": "调节 2,000 Hz 附近的增益，影响演奏轮廓和存在感；提升时听齿音与拨片是否突出。",
     "condition": "十段全频时，UI 中 31 / 63 为取整标示。",
     "range": "±12 dB",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "10 Band Constant Q",
      "10 Band Variable Q"
     ]
    },
    {
     "name": "4,000 Hz",
     "group": "EQ · 十段全频",
     "detail": "调节 4,000 Hz 附近的增益，影响拨弦边缘与硬度；刺耳时可小幅削减。",
     "condition": "十段全频时，UI 中 31 / 63 为取整标示。",
     "range": "±12 dB",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "10 Band Constant Q",
      "10 Band Variable Q"
     ]
    },
    {
     "name": "8,000 Hz",
     "group": "EQ · 十段全频",
     "detail": "调节 8,000 Hz 附近的增益，影响高频砂感和噪声，也影响镲片、原声弦与合成器的清晰度。",
     "condition": "十段全频时，UI 中 31 / 63 为取整标示。",
     "range": "±12 dB",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "10 Band Constant Q",
      "10 Band Variable Q"
     ]
    },
    {
     "name": "16,000 Hz",
     "group": "EQ · 十段全频",
     "detail": "调节 16,000 Hz 附近的增益，影响空气感和高频底噪；经过吉他箱体后这一段的信号通常较少。",
     "condition": "十段全频时，UI 中 31 / 63 为取整标示。",
     "range": "±12 dB",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps",
     "appliesTo": [
      "10 Band Constant Q",
      "10 Band Variable Q"
     ]
    },
    {
     "name": "80 Hz",
     "group": "EQ · Mark 五段",
     "detail": "调节 80 Hz 附近的增益，影响低音的冲击和掌根闷音重量；浑厚有余时小幅下调。",
     "condition": "5 Band Mark。",
     "range": "±12 dB",
     "appliesTo": [
      "5 Band Mark"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "240 Hz",
     "group": "EQ · Mark 五段",
     "detail": "调节 240 Hz 附近的增益，影响低中频的箱体感；削少许可清除拥挤。",
     "condition": "5 Band Mark。",
     "range": "±12 dB",
     "appliesTo": [
      "5 Band Mark"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "750 Hz",
     "group": "EQ · Mark 五段",
     "detail": "调节 750 Hz 附近的增益，影响中频重心与鼻音；适量提升让旋律更易辨认。",
     "condition": "5 Band Mark。",
     "range": "±12 dB",
     "appliesTo": [
      "5 Band Mark"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "2,200 Hz",
     "group": "EQ · Mark 五段",
     "detail": "调节 2,200 Hz 附近的增益，影响演奏轮廓和存在感；提升时听齿音与拨片是否突出。",
     "condition": "5 Band Mark。",
     "range": "±12 dB",
     "appliesTo": [
      "5 Band Mark"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "6,600 Hz",
     "group": "EQ · Mark 五段",
     "detail": "调节 6,600 Hz 附近的增益，影响高频砂感和噪声，也影响镲片、原声弦与合成器的清晰度。",
     "condition": "5 Band Mark。",
     "range": "±12 dB",
     "appliesTo": [
      "5 Band Mark"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "100 Hz",
     "group": "EQ · 吉他七段踏板",
     "detail": "调节 100 Hz 附近的增益，影响低音的冲击和掌根闷音重量；浑厚有余时小幅下调。",
     "condition": "7 Band Pedal。",
     "range": "±12 dB",
     "source": "https://www.boss.info/global/products/ge-7/",
     "appliesTo": [
      "7 Band Pedal"
     ]
    },
    {
     "name": "200 Hz",
     "group": "EQ · 吉他七段踏板",
     "detail": "调节 200 Hz 附近的增益，影响琴体厚度；升高让单音更饱满，过多会挤占贝斯空间。",
     "condition": "7 Band Pedal。",
     "range": "±12 dB",
     "source": "https://www.boss.info/global/products/ge-7/",
     "appliesTo": [
      "7 Band Pedal"
     ]
    },
    {
     "name": "400 Hz",
     "group": "EQ · 吉他七段踏板",
     "detail": "调节 400 Hz 附近的增益，影响和弦的木质中频和厚度；凸出时会出现盒状感。",
     "condition": "7 Band Pedal。",
     "range": "±12 dB",
     "source": "https://www.boss.info/global/products/ge-7/",
     "appliesTo": [
      "7 Band Pedal"
     ]
    },
    {
     "name": "800 Hz",
     "group": "EQ · 吉他七段踏板",
     "detail": "调节 800 Hz 附近的增益，影响中频重心与鼻音；适量提升让旋律更易辨认。",
     "condition": "7 Band Pedal。",
     "range": "±12 dB",
     "source": "https://www.boss.info/global/products/ge-7/",
     "appliesTo": [
      "7 Band Pedal"
     ]
    },
    {
     "name": "1,600 Hz",
     "group": "EQ · 吉他七段踏板",
     "detail": "调节 1,600 Hz 附近的增益，影响演奏轮廓和存在感；提升时听齿音与拨片是否突出。",
     "condition": "7 Band Pedal。",
     "range": "±12 dB",
     "source": "https://www.boss.info/global/products/ge-7/",
     "appliesTo": [
      "7 Band Pedal"
     ]
    },
    {
     "name": "3,200 Hz",
     "group": "EQ · 吉他七段踏板",
     "detail": "调节 3,200 Hz 附近的增益，影响拨弦边缘与硬度；刺耳时可小幅削减。",
     "condition": "7 Band Pedal。",
     "range": "±12 dB",
     "source": "https://www.boss.info/global/products/ge-7/",
     "appliesTo": [
      "7 Band Pedal"
     ]
    },
    {
     "name": "6,400 Hz",
     "group": "EQ · 吉他七段踏板",
     "detail": "调节 6,400 Hz 附近的增益，影响高频砂感和噪声，也影响镲片、原声弦与合成器的清晰度。",
     "condition": "7 Band Pedal。",
     "range": "±12 dB",
     "source": "https://www.boss.info/global/products/ge-7/",
     "appliesTo": [
      "7 Band Pedal"
     ]
    },
    {
     "name": "100 Hz",
     "group": "EQ · 十段 2/3 倍频程",
     "detail": "调节 100 Hz 附近的增益，影响低音的冲击和掌根闷音重量；浑厚有余时小幅下调。",
     "condition": "10 Band 2/3 Oct，Constant 或 Variable Q。",
     "range": "±12 dB",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "10 Band 2/3 Oct Const Q",
      "10 Band 2/3 Oct Var Q"
     ]
    },
    {
     "name": "160 Hz",
     "group": "EQ · 十段 2/3 倍频程",
     "detail": "调节 160 Hz 附近的增益，影响琴体厚度；升高让单音更饱满，过多会挤占贝斯空间。",
     "condition": "10 Band 2/3 Oct，Constant 或 Variable Q。",
     "range": "±12 dB",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "10 Band 2/3 Oct Const Q",
      "10 Band 2/3 Oct Var Q"
     ]
    },
    {
     "name": "250 Hz",
     "group": "EQ · 十段 2/3 倍频程",
     "detail": "调节 250 Hz 附近的增益，影响低中频的箱体感；削少许可清除拥挤。",
     "condition": "10 Band 2/3 Oct，Constant 或 Variable Q。",
     "range": "±12 dB",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "10 Band 2/3 Oct Const Q",
      "10 Band 2/3 Oct Var Q"
     ]
    },
    {
     "name": "400 Hz",
     "group": "EQ · 十段 2/3 倍频程",
     "detail": "调节 400 Hz 附近的增益，影响和弦的木质中频和厚度；凸出时会出现盒状感。",
     "condition": "10 Band 2/3 Oct，Constant 或 Variable Q。",
     "range": "±12 dB",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "10 Band 2/3 Oct Const Q",
      "10 Band 2/3 Oct Var Q"
     ]
    },
    {
     "name": "640 Hz",
     "group": "EQ · 十段 2/3 倍频程",
     "detail": "调节 640 Hz 附近的增益，影响和弦的木质中频和厚度；凸出时会出现盒状感。",
     "condition": "10 Band 2/3 Oct，Constant 或 Variable Q。",
     "range": "±12 dB",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "10 Band 2/3 Oct Const Q",
      "10 Band 2/3 Oct Var Q"
     ]
    },
    {
     "name": "1,000 Hz",
     "group": "EQ · 十段 2/3 倍频程",
     "detail": "调节 1,000 Hz 附近的增益，影响中频重心与鼻音；适量提升让旋律更易辨认。",
     "condition": "10 Band 2/3 Oct，Constant 或 Variable Q。",
     "range": "±12 dB",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "10 Band 2/3 Oct Const Q",
      "10 Band 2/3 Oct Var Q"
     ]
    },
    {
     "name": "1,600 Hz",
     "group": "EQ · 十段 2/3 倍频程",
     "detail": "调节 1,600 Hz 附近的增益，影响演奏轮廓和存在感；提升时听齿音与拨片是否突出。",
     "condition": "10 Band 2/3 Oct，Constant 或 Variable Q。",
     "range": "±12 dB",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "10 Band 2/3 Oct Const Q",
      "10 Band 2/3 Oct Var Q"
     ]
    },
    {
     "name": "2,500 Hz",
     "group": "EQ · 十段 2/3 倍频程",
     "detail": "调节 2,500 Hz 附近的增益，影响拨弦边缘与硬度；刺耳时可小幅削减。",
     "condition": "10 Band 2/3 Oct，Constant 或 Variable Q。",
     "range": "±12 dB",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "10 Band 2/3 Oct Const Q",
      "10 Band 2/3 Oct Var Q"
     ]
    },
    {
     "name": "4,000 Hz",
     "group": "EQ · 十段 2/3 倍频程",
     "detail": "调节 4,000 Hz 附近的增益，影响拨弦边缘与硬度；刺耳时可小幅削减。",
     "condition": "10 Band 2/3 Oct，Constant 或 Variable Q。",
     "range": "±12 dB",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "10 Band 2/3 Oct Const Q",
      "10 Band 2/3 Oct Var Q"
     ]
    },
    {
     "name": "6,400 Hz",
     "group": "EQ · 十段 2/3 倍频程",
     "detail": "调节 6,400 Hz 附近的增益，影响高频砂感和噪声，也影响镲片、原声弦与合成器的清晰度。",
     "condition": "10 Band 2/3 Oct，Constant 或 Variable Q。",
     "range": "±12 dB",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "appliesTo": [
      "10 Band 2/3 Oct Const Q",
      "10 Band 2/3 Oct Var Q"
     ]
    },
    {
     "name": "Band Gain",
     "group": "EQ · 其他类型",
     "detail": "同一型号的每根有效推子可分别提升或衰减该标签的中心或架式频段。五、七、八、十段的 Constant / Variable 型共享操作，频点以屏幕所列为准。被动式按 Low、Low Mid、Mid、High Mid、High 等音区显示。",
     "range": "每段 ±12 dB",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "Level",
     "group": "Mix",
     "detail": "调模块最终输出电平。先与旁路配平，再决定是否需要独奏提升。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "Balance",
     "group": "Mix",
     "detail": "向一侧调整便衰减对侧输出；可用来校正左右音量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "Bypass",
     "group": "Mix",
     "detail": "切换模块启用或旁路，可由场景或 Modifier 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix",
     "detail": "Thru 让上游信号直接通过，适合串联；Mute 关闭这一路输出，适合并联。",
     "range": "Thru / Mute",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    }
   ],
   "works": [
    {
     "title": "Ella Feingold · Tell a Beautiful Lie with Sound",
     "detail": "音乐人在 BOSS 访谈中说明，四轨 Portastudio 缺少中频调节，录这张专辑时用 GE-7 补强吉他的中频与穿透力。对应 7 Band Pedal 的实体原型。",
     "url": "https://articles.boss.info/reverberations-ella-feingold/"
    }
   ],
   "sources": [
    {
     "title": "Fractal 模块指南 · 印刷页 53",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "title": "Fractal · 33.02 固件包内 Release Notes.pdf",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "title": "Big Saurus · FW 32.02 实机标签对照，CC BY 4.0，本页已筛选并作中文释义",
     "url": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "title": "CC BY 4.0 · Big Saurus 数据的授权条款",
     "url": "https://creativecommons.org/licenses/by/4.0/"
    }
   ]
  },
  {
   "id": "parametric-eq",
   "name": "Parametric EQ",
   "zh": "五段参数均衡器",
   "category": "eq",
   "intro": "每段独立决定频率、带宽和增益。中间三段适合针对琴体与拨片峰值，两端可作宽架或直接高低切。以 Solo 定位，再恢复全频判断能否与乐队兼容。",
   "models": [
    {
     "name": "Peaking",
     "prototype": "标准钟形",
     "tone": "围绕中心宽窄可调，适合修单一共振。",
     "styles": "去共振、录音",
     "group": "每段滤波类型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Peaking 2",
     "prototype": "钟形变体",
     "tone": "小 Q 时与标准钟形的曲率不同，适合宽幅音色修整。",
     "styles": "混音、总色调",
     "group": "每段滤波类型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Shelving",
     "prototype": "架式均衡",
     "tone": "在转折点一侧整体增减，适合调整低端厚度或空气感。",
     "styles": "宽频塑形",
     "group": "每段滤波类型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Shelving 2",
     "prototype": "被动式架形",
     "tone": "转折带有轻微过冲，能在提升某段同时整理其相邻音域。",
     "styles": "复古录音",
     "group": "每段滤波类型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Blocking",
     "prototype": "边缘阻断滤波",
     "tone": "第 1 段变高通，第 5 段变低通；Gain 位置改为斜率。",
     "styles": "低频清理、箱体高切",
     "group": "每段滤波类型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "Band 1",
     "detail": "选择第 1 段曲线。Blocking 为高通。",
     "range": "Shelving / Shelving 2 / Peaking / Peaking 2 / Blocking",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Frequency",
     "group": "Band 1",
     "detail": "设置第 1 段中心或转折频率，临时提升该段扫频可定位问题，定位后恢复正常增益。",
     "range": "20–2,000 Hz",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Q",
     "group": "Band 1",
     "detail": "调第 1 段带宽，低 Q 覆盖宽，高 Q 集中在窄范围；削啸叫可先试较高 Q。",
     "range": "0.1–10",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Gain",
     "group": "Band 1",
     "detail": "提升或降低第 1 段。单听常偏爱较响者，调整后要比较整体响度。",
     "condition": "非 Blocking。",
     "range": "−20 至 +20 dB",
     "appliesTo": [
      "Peaking",
      "Peaking 2",
      "Shelving",
      "Shelving 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Slope",
     "group": "Band 1",
     "detail": "决定截止以外衰减速度，每增一档让边界更陡。",
     "condition": "仅 Blocking。",
     "range": "6 / 12 / 18 / 24 / 30 / 36 dB/oct",
     "appliesTo": [
      "Blocking"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Solo",
     "group": "Band 1",
     "detail": "单听第 1 段来辨认目标频率；恢复整段信号后再做最终增减。",
     "range": "Off / On",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Type",
     "group": "Band 2",
     "detail": "选择第 2 段曲线。按 2026.11 指南，此段可用钟形与架式。",
     "range": "Shelving / Shelving 2 / Peaking / Peaking 2",
     "appliesTo": [
      "Peaking",
      "Peaking 2",
      "Shelving",
      "Shelving 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Frequency",
     "group": "Band 2",
     "detail": "设置第 2 段中心或转折频率，临时提升该段扫频可定位问题，定位后恢复正常增益。",
     "range": "100–10,000 Hz",
     "appliesTo": [
      "Peaking",
      "Peaking 2",
      "Shelving",
      "Shelving 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Q",
     "group": "Band 2",
     "detail": "调第 2 段带宽，低 Q 覆盖宽，高 Q 集中在窄范围；削啸叫可先试较高 Q。",
     "range": "0.1–10",
     "appliesTo": [
      "Peaking",
      "Peaking 2",
      "Shelving",
      "Shelving 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Gain",
     "group": "Band 2",
     "detail": "提升或降低第 2 段。单听常偏爱较响者，调整后要比较整体响度。",
     "condition": "非 Blocking。",
     "range": "−20 至 +20 dB",
     "appliesTo": [
      "Peaking",
      "Peaking 2",
      "Shelving",
      "Shelving 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Solo",
     "group": "Band 2",
     "detail": "单听第 2 段来辨认目标频率；恢复整段信号后再做最终增减。",
     "range": "Off / On",
     "appliesTo": [
      "Peaking",
      "Peaking 2",
      "Shelving",
      "Shelving 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Type",
     "group": "Band 3",
     "detail": "选择第 3 段曲线。本段只用钟形。",
     "range": "Peaking / Peaking 2",
     "appliesTo": [
      "Peaking",
      "Peaking 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Frequency",
     "group": "Band 3",
     "detail": "设置第 3 段中心或转折频率，临时提升该段扫频可定位问题，定位后恢复正常增益。",
     "range": "100–10,000 Hz",
     "appliesTo": [
      "Peaking",
      "Peaking 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Q",
     "group": "Band 3",
     "detail": "调第 3 段带宽，低 Q 覆盖宽，高 Q 集中在窄范围；削啸叫可先试较高 Q。",
     "range": "0.1–10",
     "appliesTo": [
      "Peaking",
      "Peaking 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Gain",
     "group": "Band 3",
     "detail": "提升或降低第 3 段。单听常偏爱较响者，调整后要比较整体响度。",
     "condition": "非 Blocking。",
     "range": "−20 至 +20 dB",
     "appliesTo": [
      "Peaking",
      "Peaking 2",
      "Shelving",
      "Shelving 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Solo",
     "group": "Band 3",
     "detail": "单听第 3 段来辨认目标频率；恢复整段信号后再做最终增减。",
     "range": "Off / On",
     "appliesTo": [
      "Peaking",
      "Peaking 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Type",
     "group": "Band 4",
     "detail": "选择第 4 段曲线。按 2026.11 指南，此段可用钟形与架式。",
     "range": "Shelving / Shelving 2 / Peaking / Peaking 2",
     "appliesTo": [
      "Peaking",
      "Peaking 2",
      "Shelving",
      "Shelving 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Frequency",
     "group": "Band 4",
     "detail": "设置第 4 段中心或转折频率，临时提升该段扫频可定位问题，定位后恢复正常增益。",
     "range": "100–10,000 Hz",
     "appliesTo": [
      "Peaking",
      "Peaking 2",
      "Shelving",
      "Shelving 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Q",
     "group": "Band 4",
     "detail": "调第 4 段带宽，低 Q 覆盖宽，高 Q 集中在窄范围；削啸叫可先试较高 Q。",
     "range": "0.1–10",
     "appliesTo": [
      "Peaking",
      "Peaking 2",
      "Shelving",
      "Shelving 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Gain",
     "group": "Band 4",
     "detail": "提升或降低第 4 段。单听常偏爱较响者，调整后要比较整体响度。",
     "condition": "非 Blocking。",
     "range": "−20 至 +20 dB",
     "appliesTo": [
      "Peaking",
      "Peaking 2",
      "Shelving",
      "Shelving 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Solo",
     "group": "Band 4",
     "detail": "单听第 4 段来辨认目标频率；恢复整段信号后再做最终增减。",
     "range": "Off / On",
     "appliesTo": [
      "Peaking",
      "Peaking 2",
      "Shelving",
      "Shelving 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Type",
     "group": "Band 5",
     "detail": "选择第 5 段曲线。Blocking 为低通。",
     "range": "Shelving / Shelving 2 / Peaking / Peaking 2 / Blocking",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Frequency",
     "group": "Band 5",
     "detail": "设置第 5 段中心或转折频率，临时提升该段扫频可定位问题，定位后恢复正常增益。",
     "range": "200–20,000 Hz",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Q",
     "group": "Band 5",
     "detail": "调第 5 段带宽，低 Q 覆盖宽，高 Q 集中在窄范围；削啸叫可先试较高 Q。",
     "range": "0.1–10",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Gain",
     "group": "Band 5",
     "detail": "提升或降低第 5 段。单听常偏爱较响者，调整后要比较整体响度。",
     "condition": "非 Blocking。",
     "range": "−20 至 +20 dB",
     "appliesTo": [
      "Peaking",
      "Peaking 2",
      "Shelving",
      "Shelving 2"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Slope",
     "group": "Band 5",
     "detail": "决定截止以外衰减速度，每增一档让边界更陡。",
     "condition": "仅 Blocking。",
     "range": "6 / 12 / 18 / 24 / 30 / 36 dB/oct",
     "appliesTo": [
      "Blocking"
     ],
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Solo",
     "group": "Band 5",
     "detail": "单听第 5 段来辨认目标频率；恢复整段信号后再做最终增减。",
     "range": "Off / On",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Level",
     "group": "Mix",
     "detail": "调模块最终输出电平。先与旁路配平，再决定是否需要独奏提升。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Balance",
     "group": "Mix",
     "detail": "向一侧调整便衰减对侧输出；可用来校正左右音量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Bypass",
     "group": "Mix",
     "detail": "切换模块启用或旁路，可由场景或 Modifier 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix",
     "detail": "Thru 让上游信号直接通过，适合串联；Mute 关闭这一路输出，适合并联。",
     "range": "Thru / Mute",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal 模块指南 · 印刷页 71",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=72"
    }
   ]
  },
  {
   "id": "wah",
   "name": "Wahwah",
   "zh": "哇音踏板",
   "category": "eq",
   "intro": "把 Wah Control 指定给表情踏板，脚跟到脚尖扫出不同元音。放在失真前扫入削波，听感更接近经典踏板；放在失真后则更容易听见响亮、近似合成器的谐振。",
   "models": [
    {
     "name": "FAS Wah",
     "prototype": "Fractal 原创带通哇音",
     "tone": "宽度和 Q 都能大幅调节，适合从宽而平滑扫到尖锐共鸣。",
     "styles": "现场、实验",
     "group": "哇音电路",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Clyde",
     "prototype": "Vox Clyde McCoy",
     "tone": "复古中频咽音，慢踩和弯音结合时元音转换清晰。",
     "styles": "六十年代摇滚、蓝调",
     "group": "哇音电路",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Cry Babe",
     "prototype": "Dunlop Cry Baby",
     "tone": "鲜明的经典摇滚扫频，用脚尖位置可作固定中频独奏。",
     "styles": "硬摇滚、放克",
     "group": "哇音电路",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "VX846",
     "prototype": "Vox V846-HW",
     "tone": "手工 V846 风格的复古扫频，适合连贯的长音与轻破。",
     "styles": "迷幻、布鲁斯",
     "group": "哇音电路",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Color-Tone",
     "prototype": "Colorsound Wah",
     "tone": "大幅扫频有突出的过渡感；行程过宽时可缩小 Min / Max。",
     "styles": "七十年代摇滚、放克",
     "group": "哇音电路",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Funk Wah",
     "prototype": "Fractal 以 Shaft 风格为目标的调音",
     "tone": "短促切分时的元音清楚，配合左手消音往返踩踏。",
     "styles": "放克、灵魂乐",
     "group": "哇音电路",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111",
     "works": [
      {
       "title": "Isaac Hayes · Theme from Shaft",
       "detail": "Fractal 用这部作品的放克哇音作为 Funk Wah 的调音参照，可用十六分切分和消音体会扫动节奏。",
       "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
      }
     ]
    },
    {
     "name": "Mortal",
     "prototype": "Morley Wah",
     "tone": "可用较大行程和固定 Q 做直接、靠前的主音扫频。",
     "styles": "硬摇滚、独奏",
     "group": "哇音电路",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "VX845",
     "prototype": "Vox V845",
     "tone": "经典 Vox 家族的清楚频谱移动，适合干净节奏。",
     "styles": "复古流行、放克",
     "group": "哇音电路",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Paragon",
     "prototype": "Tycobrahe Parapedal",
     "tone": "强烈共鸣随踏板行程起伏，放失真后时效果尤其突出。",
     "styles": "迷幻、石人摇滚",
     "group": "哇音电路",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "Config",
     "detail": "选择电路与初始频率范围；设置自己的表达踏板后再比较不同类型。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Wah Control",
     "group": "Config",
     "detail": "决定当前脚踏位置。可挂外接控制器、LFO 或固定在单一位置做驻留哇音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Control Taper",
     "group": "Config",
     "detail": "改变物理踏板行程与频率间的曲线，保持端点不动也能改变中段脚感。",
     "range": "Linear / Log 30A / Log 20A / Log 15A / Log 10A",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Resonance Q",
     "group": "Config",
     "detail": "提高使滤波峰更窄、元音更强；过强时高频端可能刺耳。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Q Tracking",
     "group": "Config",
     "detail": "增加时，扫向较高频率会降低共振，让脚尖位置更温和。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Low Cut Frequency",
     "group": "Config",
     "detail": "模拟输入耦合电容的高通。提高可整理厚重低弦，过多会让脚跟位置过薄。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Minimum Frequency",
     "group": "Config",
     "detail": "设定最低踏板位置的频率，贝斯或低调弦可按听感向下扩展。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Maximum Frequency",
     "group": "Config",
     "detail": "设定最高踏板位置的频率，脚尖过尖时先降低此项，再考虑改 Q。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Drive",
     "group": "Config",
     "detail": "增加虚拟电路过载，让扫动中的峰值带有谐波和压缩。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Inductor Bias",
     "group": "Config",
     "detail": "调虚拟电感的直流偏置，与 Drive 一起塑造细微非对称失真。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Fat",
     "group": "Config",
     "detail": "把额外低频混回扫频声，提高低弦的体积，适合单线圈或贝斯。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "EQ On/Off",
     "group": "Mix",
     "detail": "决定是否启用八段均衡，旁路比较可确认变化来自扫频电路还是后续 EQ。",
     "range": "Off / On",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "160 Hz",
     "group": "EQ · 八段 2/3 倍频程",
     "detail": "调节 160 Hz 附近的增益，影响琴体厚度；升高让单音更饱满，过多会挤占贝斯空间。",
     "condition": "EQ On 时生效。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "250 Hz",
     "group": "EQ · 八段 2/3 倍频程",
     "detail": "调节 250 Hz 附近的增益，影响低中频的箱体感；削少许可清除拥挤。",
     "condition": "EQ On 时生效。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "400 Hz",
     "group": "EQ · 八段 2/3 倍频程",
     "detail": "调节 400 Hz 附近的增益，影响和弦的木质中频和厚度；凸出时会出现盒状感。",
     "condition": "EQ On 时生效。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "640 Hz",
     "group": "EQ · 八段 2/3 倍频程",
     "detail": "调节 640 Hz 附近的增益，影响和弦的木质中频和厚度；凸出时会出现盒状感。",
     "condition": "EQ On 时生效。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1,000 Hz",
     "group": "EQ · 八段 2/3 倍频程",
     "detail": "调节 1,000 Hz 附近的增益，影响中频重心与鼻音；适量提升让旋律更易辨认。",
     "condition": "EQ On 时生效。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "1,600 Hz",
     "group": "EQ · 八段 2/3 倍频程",
     "detail": "调节 1,600 Hz 附近的增益，影响演奏轮廓和存在感；提升时听齿音与拨片是否突出。",
     "condition": "EQ On 时生效。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "2,500 Hz",
     "group": "EQ · 八段 2/3 倍频程",
     "detail": "调节 2,500 Hz 附近的增益，影响拨弦边缘与硬度；刺耳时可小幅削减。",
     "condition": "EQ On 时生效。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "4,000 Hz",
     "group": "EQ · 八段 2/3 倍频程",
     "detail": "调节 4,000 Hz 附近的增益，影响拨弦边缘与硬度；刺耳时可小幅削减。",
     "condition": "EQ On 时生效。",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "name": "Level",
     "group": "Mix",
     "detail": "调模块最终输出电平。先与旁路配平，再决定是否需要独奏提升。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Balance",
     "group": "Mix",
     "detail": "向一侧调整便衰减对侧输出；可用来校正左右音量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Bypass",
     "group": "Mix",
     "detail": "切换模块启用或旁路，可由场景或 Modifier 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix",
     "detail": "Thru 让上游信号直接通过，适合串联；Mute 关闭这一路输出，适合并联。",
     "range": "Thru / Mute",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    }
   ],
   "works": [
    {
     "title": "Cream · Tales of Brave Ulysses",
     "detail": "Fractal 在 Wahwah 章节举 Eric Clapton 的 1967 年录音说明哇音效果的历史。可听踏板扫过失真泛音的声音。",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "title": "Dante Frisiello · Dante’s Gift of Tone",
     "detail": "可下载的 Axe-Fx III 演奏预置使用 External 1 控制 Wah；这是作者踏板映射的具体实例。",
     "url": "https://www.fractalaudio.com/gift-of-tone/"
    }
   ],
   "sources": [
    {
     "title": "Fractal 模块指南 · 印刷页 110",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=111"
    },
    {
     "title": "Big Saurus · FW 32.02 实机标签对照，CC BY 4.0，本页已筛选并作中文释义",
     "url": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "title": "CC BY 4.0 · Big Saurus 数据的授权条款",
     "url": "https://creativecommons.org/licenses/by/4.0/"
    }
   ]
  }
 ]
});
