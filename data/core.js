window.ATLAS_PARTS.push({
 "blocks": [
  {
   "id": "in",
   "name": "Input",
   "zh": "输入与噪声门",
   "category": "route",
   "intro": "把乐器、外部效果回路或电脑返回接入网格。每个输入都可先做门限处理。IN 1 还能改变被动拾音器看到的实际阻抗。",
   "models": [
    {
     "name": "Input 1",
     "prototype": "主乐器输入",
     "tone": "适合直接接被动电吉他，比较不同阻抗下拾音器共振和扫弦亮度。",
     "styles": "电吉他、贝斯",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=7"
    },
    {
     "name": "Input 2",
     "prototype": "第二路物理输入",
     "tone": "接收另一声源或外设返回，网格中可给它一条独立处理链。",
     "styles": "双乐器、效果回路",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=7"
    },
    {
     "name": "Input 3",
     "prototype": "第三路物理输入",
     "tone": "与相应输出配对可接入外部效果器，音色取决于实际接回的设备。",
     "styles": "四线法、现场",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=7"
    },
    {
     "name": "Input 4",
     "prototype": "第四路物理输入",
     "tone": "为独立外部信号保留入口，便于把不同回路分开展开。",
     "styles": "复杂现场系统",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=7"
    },
    {
     "name": "Input USB",
     "prototype": "电脑 USB 音频返回",
     "tone": "将电脑回放送进当前预设，便于重放同一段演奏比较参数。",
     "styles": "重放大、伴奏",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=7"
    }
   ],
   "params": [
    {
     "name": "Mode",
     "group": "接口与输入门",
     "detail": "Easy 显示精简门限控制；需要分别控制开门和收尾时切到完整编辑视图。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Gate Type",
     "group": "接口与输入门",
     "detail": "Classic 按门限开关；Intelligent 和 Noise Reducer 加入针对性降噪。先听单音尾巴，再判断哪种算法对演奏影响较小。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Threshold",
     "group": "接口与输入门",
     "detail": "提高门限会更快压住停弦时的底噪，也可能吃掉轻拨。旋到最小可完全关闭输入门。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Ratio",
     "group": "接口与输入门",
     "detail": "加大门限以下的衰减强度。轻度降噪用低比例；停顿要求极静的高增益节奏可逐步加大。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Attack",
     "group": "接口与输入门",
     "detail": "缩短开门时间能保留拨片起音，拉长可软化音头。过短时听低音是否失真。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Release",
     "group": "接口与输入门",
     "detail": "延长关门时间能接住持续音；缩短可让闷音间隙更利落。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Output Level",
     "group": "接口与输入门",
     "detail": "调节门后的电平。把它推高也会把下游放大器推入更深的失真。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Input Impedance",
     "group": "接口与输入门",
     "detail": "Auto 跟随其后第一个启用的效果。降低阻抗会更明显地给被动拾音器加负载，加电容会进一步改变高频。",
     "condition": "限 Input 1 模拟乐器输入",
     "range": "Auto，1 MΩ、230、90、70、32、22 kΩ，各阻值可选并联电容"
    },
    {
     "name": "Bypass",
     "group": "接口与输入门",
     "detail": "启用时取对应实体或 USB 输入，旁通时传递来自网格左侧的信号。外接效果回路可由此切换。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 6",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=7"
    }
   ]
  },
  {
   "id": "out",
   "name": "Output",
   "zh": "输出与场景电平",
   "category": "route",
   "intro": "把相邻网格行混入硬件端口。Out 1、Out 2 还分别出现在电脑的 USB 输入 1/2、3/4；每个输出可为八个场景单独补偿响度。",
   "models": [
    {
     "name": "Output 1",
     "prototype": "实体输出 1",
     "tone": "可给主扩一份带箱体的立体声主混音。",
     "styles": "现场、录音",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=8"
    },
    {
     "name": "Output 2",
     "prototype": "实体输出 2",
     "tone": "可独立控制第二组输出，也可分轨送进电脑。",
     "styles": "监听、分轨",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=8"
    },
    {
     "name": "Output 3",
     "prototype": "实体输出 3",
     "tone": "能独立路由到外接设备或实体后级。",
     "styles": "四线法、舞台",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=8"
    },
    {
     "name": "Output 4",
     "prototype": "实体输出 4",
     "tone": "复杂系统中可另送效果回路或独立音箱系统。",
     "styles": "多机架、舞台",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=8"
    }
   ],
   "params": [
    {
     "name": "Row 1 Level",
     "group": "行混音",
     "detail": "调节网格第 1 行进此输出的增益。行号固定，空行也占位。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 1 Balance",
     "group": "行混音",
     "detail": "调节第 1 行立体声输入的左右平衡；主输出的其余行保持原来的位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 2 Level",
     "group": "行混音",
     "detail": "调节网格第 2 行进此输出的增益。行号固定，空行也占位。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 2 Balance",
     "group": "行混音",
     "detail": "调节第 2 行立体声输入的左右平衡；主输出的其余行保持原来的位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 3 Level",
     "group": "行混音",
     "detail": "调节网格第 3 行进此输出的增益。行号固定，空行也占位。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 3 Balance",
     "group": "行混音",
     "detail": "调节第 3 行立体声输入的左右平衡；主输出的其余行保持原来的位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 4 Level",
     "group": "行混音",
     "detail": "调节网格第 4 行进此输出的增益。行号固定，空行也占位。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 4 Balance",
     "group": "行混音",
     "detail": "调节第 4 行立体声输入的左右平衡；主输出的其余行保持原来的位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 5 Level",
     "group": "行混音",
     "detail": "调节网格第 5 行进此输出的增益。行号固定，空行也占位。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 5 Balance",
     "group": "行混音",
     "detail": "调节第 5 行立体声输入的左右平衡；主输出的其余行保持原来的位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 6 Level",
     "group": "行混音",
     "detail": "调节网格第 6 行进此输出的增益。行号固定，空行也占位。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 6 Balance",
     "group": "行混音",
     "detail": "调节第 6 行立体声输入的左右平衡；主输出的其余行保持原来的位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Main Level",
     "group": "输出",
     "detail": "控制所有输入行相加后的整体电平，降低可给峰值留出余量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Main Balance",
     "group": "输出",
     "detail": "整体向一侧移动，在整套监听中校正主输出的位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass",
     "group": "输出",
     "detail": "旁通会让对应物理输出和这块的网格输出静音。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Scene 1 Level",
     "group": "场景",
     "detail": "只补偿场景 1 的最终输出响度。保持上游增益和驱动不动即可比较节奏与主音的音量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Scene 2 Level",
     "group": "场景",
     "detail": "只补偿场景 2 的最终输出响度。保持上游增益和驱动不动即可比较节奏与主音的音量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Scene 3 Level",
     "group": "场景",
     "detail": "只补偿场景 3 的最终输出响度。保持上游增益和驱动不动即可比较节奏与主音的音量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Scene 4 Level",
     "group": "场景",
     "detail": "只补偿场景 4 的最终输出响度。保持上游增益和驱动不动即可比较节奏与主音的音量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Scene 5 Level",
     "group": "场景",
     "detail": "只补偿场景 5 的最终输出响度。保持上游增益和驱动不动即可比较节奏与主音的音量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Scene 6 Level",
     "group": "场景",
     "detail": "只补偿场景 6 的最终输出响度。保持上游增益和驱动不动即可比较节奏与主音的音量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Scene 7 Level",
     "group": "场景",
     "detail": "只补偿场景 7 的最终输出响度。保持上游增益和驱动不动即可比较节奏与主音的音量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Scene 8 Level",
     "group": "场景",
     "detail": "只补偿场景 8 的最终输出响度。保持上游增益和驱动不动即可比较节奏与主音的音量。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 7",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=8"
    }
   ]
  },
  {
   "id": "compressor",
   "name": "Compressor",
   "zh": "压缩与延音",
   "category": "dyn",
   "intro": "同一个压缩模块可充当前级单块、录音室动态处理器或并联延音器。先匹配旁通音量，再听音头、尾音和强弱音之间的距离。",
   "models": [
    {
     "name": "Modern VCA Compressor",
     "prototype": "前馈式 VCA",
     "tone": "对峰值的控制直接，适合把跳动较大的节奏整理到一起。",
     "styles": "Funk、现代流行",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "Classic VCA Compressor",
     "prototype": "经典前馈 VCA 拓扑",
     "tone": "通过门限和压缩比得到清楚的压缩轮廓，适合拍点鲜明的伴奏。",
     "styles": "流行、录音室",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "VCA FF Sustainer",
     "prototype": "前馈式向上压缩",
     "tone": "把低于门限的尾音拉近，重拨仍有相对明显的音头。",
     "styles": "延音主奏、滑棒",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "VCA Bus Compressor",
     "prototype": "反馈式 VCA",
     "tone": "从输出取检测信号，令动态收敛得较圆润。",
     "styles": "总线、节奏吉他",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "VCA FB Sustainer",
     "prototype": "反馈式向上压缩",
     "tone": "轻音和尾音浮现，控制会随输出起伏。",
     "styles": "融合、慢速独奏",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "Analog Compressor",
     "prototype": "经典模拟软拐点压缩电路",
     "tone": "压缩随着电平逐渐介入，拨弦强弱过渡平滑。",
     "styles": "蓝调、乡村",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "Analog Sustainer",
     "prototype": "模拟软拐点向上压缩",
     "tone": "轻弹容易延长，也会将弦噪带到前面。",
     "styles": "持续音、环境",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "Compander",
     "prototype": "压缩与扩展组合电路",
     "tone": "可同时整顿响音和轻音，用 Transients 单独比较拨片边缘。",
     "styles": "整形、音效",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "Dynami-Comp Classic",
     "prototype": "MXR Dyna Comp",
     "tone": "较暗且挤压感鲜明，短促拨弦容易出现弹跳感。",
     "styles": "乡村、Funk",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "Dynami-Comp Modern",
     "prototype": "Dyna Comp 的现代变体",
     "tone": "保留踏板的延音特征，高频表现更自然。",
     "styles": "流行清音、和弦",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "Dynami-Comp Soft",
     "prototype": "Dyna Comp 软拐点变体",
     "tone": "压缩逐步进入，让轻拨和重拨衔接得更顺。",
     "styles": "独立摇滚、乡村",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "Econo-Dyno-Comp",
     "prototype": "Dyna Comp 低占用变体",
     "tone": "可用较少处理资源得到踏板式延音。",
     "styles": "大型预设、清音",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "Dynamics Processor",
     "prototype": "Fractal 通用动态处理",
     "tone": "负向控制压低动态，正向让强弱对比扩大。",
     "styles": "电子、设计音色",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "JFET Studio Compressor",
     "prototype": "参照 UREI 1176 的 FET 压缩",
     "tone": "动作敏捷，可抓住单音峰值，也能用较慢 Attack 留出冲击。",
     "styles": "摇滚、录音室",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "JFET Pedal Compressor",
     "prototype": "JFET 置于运放反馈回路的踏板",
     "tone": "踩踏式挤压和延音，适合置于放大器之前。",
     "styles": "蓝调、乡村",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "Optical Compressor",
     "prototype": "光学增益控制",
     "tone": "电平回弹平滑，长和弦较容易保持呼吸感。",
     "styles": "抒情、贝斯",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "Vari-Mu Tube Compressor",
     "prototype": "同类原型包括 Altec Lansing 436C",
     "tone": "动态变圆的同时可带入管电路的轻微谐波。",
     "styles": "复古录音、总线",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "Rockguy Compressor",
     "prototype": "Rockman 系统的压缩级",
     "tone": "为层叠吉他提供持续而平稳的输入。",
     "styles": "八十年代摇滚、和声吉他",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "name": "Citrus Juicer",
     "prototype": "Dan Armstrong Orange Squeezer",
     "tone": "短音颗粒鲜明，长音容易衔接，适合干净单线条。 官方给出的起点是 Threshold −26 dB、Compression 8.0。",
     "styles": "乡村、融合",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "检测与包络",
     "detail": "选择检测和增益控制拓扑。切换类型后先重新对齐输出，再比较拨弦响应。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Threshold",
     "group": "检测与包络",
     "detail": "向下压缩时，调低门限让更多音符被压；Sustainer 则提升低于门限的声音。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Ratio",
     "group": "检测与包络",
     "detail": "2:1 表示超过门限的输入每多 2 dB，输出只多 1 dB；更高时峰值更平，∞ 用于限制峰值。 JFET 和 Optical 的低限约为 4:1；Vari-Mu 的控制随工作点变化。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Compression",
     "group": "检测与包络",
     "detail": "选择踏板型的挤压量；加大后长音更平均，也更容易听到底噪。",
     "condition": "提供此控制的踏板类型",
     "range": ""
    },
    {
     "name": "Dynamics",
     "group": "检测与包络",
     "detail": "负值收窄动态，正值强调强弱反差，零点可作听感参照。",
     "condition": "Dynamics Processor",
     "range": ""
    },
    {
     "name": "Attack Time",
     "group": "检测与包络",
     "detail": "缩短更快抓住音头；延长会先放过拨片再收紧音符主体。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Release Time",
     "group": "检测与包络",
     "detail": "缩短让压缩在下一拍前恢复。拉长可防止尾音起伏，过长则会压住下一拍。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Auto Attack/Release",
     "group": "检测与包络",
     "detail": "让包络跟随材料调整时值，适合同时含快速拨弦和长音的声部。",
     "condition": "支持自动时值的类型；VCA Bus 自带动态时间常数。",
     "range": ""
    },
    {
     "name": "Detector Type",
     "group": "检测与包络",
     "detail": "RMS 侧重平均能量，Peak 对尖峰更敏感，RMS+Peak 兼顾两者，Half-Wave 按半波检测。",
     "condition": "随类型显示",
     "range": ""
    },
    {
     "name": "Auto Makeup",
     "group": "检测与包络",
     "detail": "按门限与压缩比补回音量。比较压缩前后先对齐响度，避免把变响听成变好。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Knee Type",
     "group": "检测与包络",
     "detail": "硬拐点令超过门限的音符立即受控，软拐点在临界点附近渐变。",
     "condition": "支持拐点的类型",
     "range": "Hard 至 Soft，共五档"
    },
    {
     "name": "Drive",
     "group": "检测与包络",
     "detail": "增加模拟元件的饱和度，注意驱动与纯电平补偿听起来不同。",
     "condition": "部分类型",
     "range": ""
    },
    {
     "name": "Tone",
     "group": "检测与包络",
     "detail": "改变压缩声的明暗，补偿踏板放在拾音器与放大器之间的音色变化。",
     "condition": "部分类型",
     "range": ""
    },
    {
     "name": "Time",
     "group": "检测与包络",
     "detail": "设定压扩器跟随输入的快慢；用同一个断奏节奏比较恢复时间。",
     "condition": "Compander",
     "range": ""
    },
    {
     "name": "Transients",
     "group": "检测与包络",
     "detail": "让拨片轮廓更突出或更柔软，配合 Time 比较。",
     "condition": "Compander",
     "range": ""
    },
    {
     "name": "Input Level",
     "group": "检测与包络",
     "detail": "Instrument 针对进放大器前的乐器电平，Line 针对较强的放大器后信号。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Look-Ahead Time",
     "group": "检测与包络",
     "detail": "延迟音频让检测器抢先捕获瞬态。干湿两路都增加该延迟。",
     "condition": "混合页",
     "range": "0–2 ms"
    },
    {
     "name": "Sidechain Source",
     "group": "侧链",
     "detail": "可监听块输入、单边、单行或物理输入去驱动压缩。立体声含反相成分时，用单边触发可避免检测信号相消。",
     "condition": "Compander 无侧链页",
     "range": ""
    },
    {
     "name": "Low Cut",
     "group": "侧链",
     "detail": "提高检测高通，让低音弦较少触发整体压缩。",
     "condition": "",
     "range": ""
    },
    {
     "name": "High Cut",
     "group": "侧链",
     "detail": "降低检测低通，让拨片高频尖峰较少主导压缩。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Emphasis",
     "group": "侧链",
     "detail": "加重侧链的高频权重，使低频重音较少带动整轨抽动。",
     "condition": "部分类型也在配置页显示",
     "range": ""
    },
    {
     "name": "Emphasis Frequency",
     "group": "侧链",
     "detail": "移动侧链高架滤波的转折点，决定哪些音域会被加强检测。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Filter Type",
     "group": "侧链",
     "detail": "选择侧链滤波形状；改变触发灵敏度的频谱分布。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Frequency",
     "group": "侧链",
     "detail": "移动侧链滤波器中心或转折频率，可对准特别突出的某根弦。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Q",
     "group": "侧链",
     "detail": "调窄会集中针对一小段触发频率，调宽会让更多邻近声音参与。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Gain",
     "group": "侧链",
     "detail": "提升某段会让压缩器对该段更敏感；削减可减弱该频段造成的抽动。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Mix",
     "group": "混合与旁通",
     "detail": "调节直达声与处理声的比例。把湿声暂时调高听清变化，再退回到需要的距离或质感；并联支路要考虑主线上已经有一份干声。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level",
     "group": "混合与旁通",
     "detail": "整块输出的增益。调好音色后切换旁通，按需要匹配响度，留意下一块的输入余量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass",
     "group": "混合与旁通",
     "detail": "切换处理状态，也可分配给控制器。实际听到的干声、尾音或静音取决于该块的旁通方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass Mode",
     "group": "混合与旁通",
     "detail": "选择旁通后的信号路径。Thru 让输入直通；Mute 使支路静音。可用选项随模块而异。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 27",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=28"
    },
    {
     "title": "Axe-Fx III 固件包 · 累积发行说明",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    }
   ]
  },
  {
   "id": "crossover",
   "name": "Crossover",
   "zh": "双路分频",
   "category": "eq",
   "intro": "用四阶 Linkwitz–Riley 滤波器把立体声分成高低频。可让贝斯低频保持干净，只给高频加失真，也可串联两块做三分频。",
   "models": [],
   "params": [
    {
     "name": "Frequency",
     "group": "分频点",
     "detail": "提高会把更多中低音归入低频段。先在正常监听音量下找到两路接合自然的位置。",
     "condition": "",
     "range": "40–800 Hz，×10 时为 400–8000 Hz"
    },
    {
     "name": "Frequency Multiplier",
     "group": "分频点",
     "detail": "×10 把所设分频点提高十倍，用于只分出高频边缘。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Lo Level Left",
     "group": "分配与声像",
     "detail": "单独调节左输入的低频电平，降低可减少这一频段在合成声中的占比。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Lo Pan Left",
     "group": "分配与声像",
     "detail": "把左输入的低频送往左右输出之间的位置。两个频段分居左右时可接入不同处理链。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Lo Level Right",
     "group": "分配与声像",
     "detail": "单独调节右输入的低频电平，降低可减少这一频段在合成声中的占比。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Lo Pan Right",
     "group": "分配与声像",
     "detail": "把右输入的低频送往左右输出之间的位置。两个频段分居左右时可接入不同处理链。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Hi Level Left",
     "group": "分配与声像",
     "detail": "单独调节左输入的高频电平，降低可减少这一频段在合成声中的占比。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Hi Pan Left",
     "group": "分配与声像",
     "detail": "把左输入的高频送往左右输出之间的位置。两个频段分居左右时可接入不同处理链。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Hi Level Right",
     "group": "分配与声像",
     "detail": "单独调节右输入的高频电平，降低可减少这一频段在合成声中的占比。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Hi Pan Right",
     "group": "分配与声像",
     "detail": "把右输入的高频送往左右输出之间的位置。两个频段分居左右时可接入不同处理链。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level",
     "group": "混合与旁通",
     "detail": "整块输出的增益。调好音色后切换旁通，按需要匹配响度，留意下一块的输入余量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Balance",
     "group": "混合与旁通",
     "detail": "改变总输出的左右电平比例。转向一侧，另一侧逐渐衰减；串联使用时干声也会偏移。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass",
     "group": "混合与旁通",
     "detail": "切换处理状态，也可分配给控制器。实际听到的干声、尾音或静音取决于该块的旁通方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass Mode",
     "group": "混合与旁通",
     "detail": "选择旁通后的信号路径。Thru 让输入直通；Mute 使支路静音。可用选项随模块而异。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 30",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=31"
    }
   ]
  },
  {
   "id": "enhancer",
   "name": "Enhancer",
   "zh": "立体声扩展",
   "category": "mod",
   "intro": "从单声道素材建立宽度，或调整双声道的空间分布。接立体声监听调好后，再折合单声道听一次，特别是使用左右时间差时。",
   "models": [
    {
     "name": "Modern Enhancer",
     "prototype": "分频分配算法",
     "tone": "交错分配不同频带，低音可留在中间。",
     "styles": "录音室、流行",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=45"
    },
    {
     "name": "Classic Enhancer",
     "prototype": "基于左右时间差的 Haas 扩展",
     "tone": "右边的短延迟产生宽度；合并单声道后可能有梳状滤波。",
     "styles": "立体声吉他、音效",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=45"
    },
    {
     "name": "Stereoizer",
     "prototype": "多组高阶滤波器",
     "tone": "左右交错的频带把单声道摊开，可调粗细和分离程度。",
     "styles": "键盘、氛围吉他",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=45"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "配置",
     "detail": "选择以频谱或时间差产生宽度，决定下列旋钮的意义。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Width",
     "group": "Modern",
     "detail": "改变频谱分片的结构，移动旋钮可比较不同频段左右相间的听感。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Depth",
     "group": "Modern",
     "detail": "加大增强左右分离的强度；降低让中心声像更集中。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Low Cut",
     "group": "Modern",
     "detail": "提高增强区下边界，让更多低频原样通过，适合保持低音集中。",
     "condition": "",
     "range": ""
    },
    {
     "name": "High Cut",
     "group": "Modern",
     "detail": "降低增强区上边界，让高频原样通过，减少扩展后刺耳的边缘。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Width",
     "group": "Classic",
     "detail": "调右声道延迟。35% 对应约 7 ms；加大时检查中心声像偏移及单声道抵消。",
     "condition": "",
     "range": "0–20 ms"
    },
    {
     "name": "Phase Invert",
     "group": "Classic",
     "detail": "反转选中声道极性。和 Width 一起调时要检查单声道兼容。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Pan Left",
     "group": "Classic",
     "detail": "把左声道路由到所需位置，可用于收窄或交换左右。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Pan Right",
     "group": "Classic",
     "detail": "独立设定右声道的位置，和左声像交叉时左右互换。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Balance",
     "group": "Classic",
     "detail": "补偿两侧到达时间不同造成的主观声像偏移。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Depth",
     "group": "Stereoizer",
     "detail": "设定频带数。少数宽频带呈现较粗的左右分布，多频带使宽度更均匀。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Width",
     "group": "Stereoizer",
     "detail": "控制分频后左右分配的程度。回到低值可听原始中心位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level",
     "group": "混合与旁通",
     "detail": "整块输出的增益。调好音色后切换旁通，按需要匹配响度，留意下一块的输入余量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass",
     "group": "混合与旁通",
     "detail": "切换处理状态，也可分配给控制器。实际听到的干声、尾音或静音取决于该块的旁通方式。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 44",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=45"
    }
   ]
  },
  {
   "id": "formant",
   "name": "Formant",
   "zh": "元音共振峰",
   "category": "pitch",
   "intro": "用多组共振峰滤波模仿口腔形状，可用表情踏板在三个元音之间连续移动。放在失真之后，谐波较多，元音通常更清楚。",
   "models": [],
   "params": [
    {
     "name": "Start Vowel",
     "group": "配置",
     "detail": "选择控制旋钮脚跟端对应的口型。先静止在这一位置，再逐个试听元音。",
     "condition": "",
     "range": "AAA、EEE、III、OHH、OOO、EHH、AHH、AWW、UHH、ERR"
    },
    {
     "name": "Middle Vowel",
     "group": "配置",
     "detail": "选择控制旋钮中点对应的口型。先静止在这一位置，再逐个试听元音。",
     "condition": "",
     "range": "AAA、EEE、III、OHH、OOO、EHH、AHH、AWW、UHH、ERR"
    },
    {
     "name": "End Vowel",
     "group": "配置",
     "detail": "选择控制旋钮脚尖端对应的口型。先静止在这一位置，再逐个试听元音。",
     "condition": "",
     "range": "AAA、EEE、III、OHH、OOO、EHH、AHH、AWW、UHH、ERR"
    },
    {
     "name": "Resonance",
     "group": "配置",
     "detail": "提高会让元音峰更突出，有鼻音或尖锐感时往回调。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Control",
     "group": "配置",
     "detail": "从起点经过中间到终点连续变换元音。接表达踏板可演奏音节，接 LFO 可重复扫过。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Mix",
     "group": "混合与旁通",
     "detail": "调节直达声与处理声的比例。把湿声暂时调高听清变化，再退回到需要的距离或质感；并联支路要考虑主线上已经有一份干声。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level",
     "group": "混合与旁通",
     "detail": "整块输出的增益。调好音色后切换旁通，按需要匹配响度，留意下一块的输入余量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Balance",
     "group": "混合与旁通",
     "detail": "改变总输出的左右电平比例。转向一侧，另一侧逐渐衰减；串联使用时干声也会偏移。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass",
     "group": "混合与旁通",
     "detail": "切换处理状态，也可分配给控制器。实际听到的干声、尾音或静音取决于该块的旁通方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass Mode",
     "group": "混合与旁通",
     "detail": "选择旁通后的信号路径。Thru 让输入直通；Mute 使支路静音。可用选项随模块而异。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 51",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=52"
    }
   ]
  },
  {
   "id": "gate",
   "name": "Gate/Expander",
   "zh": "噪声门与扩展器",
   "category": "dyn",
   "intro": "适合让另一条干净 DI 决定何时关闭高增益音轨。独立模块还可以放在失真之后或空间效果之前，保留混响的自然尾音。",
   "models": [
    {
     "name": "Classic Expander",
     "prototype": "传统向下扩展器",
     "tone": "门限以下音符逐渐减弱，比硬静音更有层次。",
     "styles": "蓝调、清音",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=53"
    },
    {
     "name": "Classic Gate",
     "prototype": "传统门限电路",
     "tone": "开关感明确，适合停顿密集的乐句。",
     "styles": "金属、碎拍",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=53"
    },
    {
     "name": "Modern Expander",
     "prototype": "Fractal 包络检测扩展器",
     "tone": "包络控制平滑，可利用 Knee 让尾音自然淡出。",
     "styles": "录音、动态伴奏",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=53"
    },
    {
     "name": "Modern Gate",
     "prototype": "现代门限算法",
     "tone": "起音感觉略慢，延长 Attack 可获得渐入。",
     "styles": "氛围、慢起音",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=53"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "配置",
     "detail": "选择简单开闭或按比例减弱弱音的路径。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Threshold",
     "group": "配置",
     "detail": "提高后门更容易关闭，轻拨也可能无法打开；调到停弦噪声上方，再测试最轻的音。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Ratio",
     "group": "配置",
     "detail": "1:1 不改变门限以下的动态；增加会让原本较轻的声音进一步退后。",
     "condition": "Expander",
     "range": ""
    },
    {
     "name": "Attenuation",
     "group": "配置",
     "detail": "设置关门时的衰减，浅衰减保留底噪环境，深衰减带来清楚的停顿。",
     "condition": "Gate",
     "range": ""
    },
    {
     "name": "Attack",
     "group": "配置",
     "detail": "越短越能保留拨弦音头；放慢可消去音头做渐入。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Release",
     "group": "配置",
     "detail": "越长越能让延音退出得自然；快速闷音可缩短。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Knee Type",
     "group": "配置",
     "detail": "软拐点让接近门限的音量平滑过渡，硬拐点更鲜明。",
     "condition": "Modern Expander",
     "range": ""
    },
    {
     "name": "Hold",
     "group": "配置",
     "detail": "过门限后门至少保持打开这段时间，避免颤音间隙频繁开合。",
     "condition": "Gate",
     "range": ""
    },
    {
     "name": "Sidechain Source",
     "group": "配置",
     "detail": "选择负责开门的信号；可用干净输入控制失真后的门，或选单独一行。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Detector Type",
     "group": "配置",
     "detail": "Peak 对尖峰反应敏捷，RMS 更看重整体强度。",
     "condition": "Expander",
     "range": ""
    },
    {
     "name": "Low Cut",
     "group": "配置",
     "detail": "提高检测高通，减少低频震动误触发。滤波只作用于检测路径。",
     "condition": "",
     "range": ""
    },
    {
     "name": "High Cut",
     "group": "配置",
     "detail": "降低检测低通，让过门的拨片噪声较少触发门限。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level",
     "group": "混合与旁通",
     "detail": "整块输出的增益。调好音色后切换旁通，按需要匹配响度，留意下一块的输入余量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Balance",
     "group": "混合与旁通",
     "detail": "改变总输出的左右电平比例。转向一侧，另一侧逐渐衰减；串联使用时干声也会偏移。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass",
     "group": "混合与旁通",
     "detail": "切换处理状态，也可分配给控制器。实际听到的干声、尾音或静音取决于该块的旁通方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass Mode",
     "group": "混合与旁通",
     "detail": "选择旁通后的信号路径。Thru 让输入直通；Mute 使支路静音。可用选项随模块而异。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [
    {
     "title": "Periphery · Prayer Position",
     "detail": "Mark Holcomb 在 Tone Tour 拆解现场 riff：空拍处短暂切换噪声门设定来截断底噪。采访确认了门限切换的做法，未列明是独立 Gate 还是输入门。",
     "url": "https://www.g66.eu/en/artist-tone-tours/mark-holcomb",
     "scope": "Axe-Fx III 现场 · 门限用法"
    }
   ],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 52",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=53"
    }
   ]
  },
  {
   "id": "looper",
   "name": "Looper",
   "zh": "循环录音",
   "category": "route",
   "intro": "把一段演奏录下并叠录，Axe-Fx III 最长可达 229 秒。放在放大器前可反复播放同一条 DI 调音，放在链尾则会录进前面的效果。",
   "models": [],
   "params": [
    {
     "name": "Record",
     "group": "录音与回放",
     "detail": "在停止状态开始录音；若设有触发门限会先待机。再次按下时执行 Record 2nd Press 的设置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Play",
     "group": "录音与回放",
     "detail": "开始或停止循环回放；录制时按下可结束录制，随即继续播放。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Undo",
     "group": "录音与回放",
     "detail": "播放时撤销最后一次叠录，再按可恢复。停止状态下对应 Erase。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Erase",
     "group": "录音与回放",
     "detail": "停止回放后清空整段循环，供重新录制。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Once",
     "group": "录音与回放",
     "detail": "停止时从头播放一遍；播放中可在当前位置的这一圈结束时停下，单次播放期间再按可重新触发。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Reverse",
     "group": "录音与回放",
     "detail": "反转播放方向，反向音头适合铺在旋律后面。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Trim Start",
     "group": "录音与回放",
     "detail": "移动循环起点以去掉提前录入的噪声，对照波形寻找第一下拨弦。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Trim End",
     "group": "录音与回放",
     "detail": "缩短尾部以去掉多余间隙；和起点一起决定接缝是否合拍。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Threshold / Record Threshold",
     "group": "录音与回放",
     "detail": "电平超过门限才开始录音。高于 −80 dB 时先进入待录状态，可避免脚踩与第一音之间的空白。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Max Loop Time",
     "group": "循环设置",
     "detail": "预定最长循环时间。首次达到该长度时执行第二次录音键所选动作。",
     "condition": "",
     "range": "Axe-Fx III 上限 229 秒"
    },
    {
     "name": "Playback Level",
     "group": "循环设置",
     "detail": "独立调节已录循环的响度，避免盖过此刻弹奏的旋律。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Dry Level",
     "group": "循环设置",
     "detail": "控制当前穿过 Looper 的现场信号，与循环回放分开混合。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Overdub Level",
     "group": "循环设置",
     "detail": "设置旧录音相对新叠录的保留量。0 dB 会保留旧层，连续叠录时留意总电平。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Crossfade",
     "group": "循环设置",
     "detail": "交叠循环头尾来缓解咔嗒声；过长可能会软化节拍边缘。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Loop Quantize",
     "group": "循环设置",
     "detail": "把循环长度吸附到当前速度的整拍，录制节奏型前先设置预设速度。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Record 2nd Press",
     "group": "循环设置",
     "detail": "选择再按录音后直接叠录、切到播放或停下。",
     "condition": "",
     "range": "Overdub、Play、Stop"
    },
    {
     "name": "Speed",
     "group": "循环设置",
     "detail": "Half 把回放速度减半，音高随之低一个八度。",
     "condition": "",
     "range": "Full、Half"
    },
    {
     "name": "Low Cut",
     "group": "循环设置",
     "detail": "过滤回放中的低频，减轻伴奏循环的浑浊，录入素材保持原样。",
     "condition": "",
     "range": ""
    },
    {
     "name": "High Cut",
     "group": "循环设置",
     "detail": "让循环高频变暗，给正在弹奏的声部腾出空间。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Balance",
     "group": "混合与旁通",
     "detail": "改变总输出的左右电平比例。转向一侧，另一侧逐渐衰减；串联使用时干声也会偏移。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass",
     "group": "混合与旁通",
     "detail": "切换处理状态，也可分配给控制器。实际听到的干声、尾音或静音取决于该块的旁通方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass Mode",
     "group": "混合与旁通",
     "detail": "选择旁通后的信号路径。Thru 让输入直通；Mute 使支路静音。可用选项随模块而异。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 55",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=56"
    }
   ]
  },
  {
   "id": "mixer",
   "name": "Mixer",
   "zh": "六路立体声混音",
   "category": "route",
   "intro": "在网格中混合最多六行并联声音。看混音器左侧一列的行号以识别推子，即使只接一条第三行信号也应使用 Row 3。",
   "models": [],
   "params": [
    {
     "name": "Row 1 Gain",
     "group": "网格第 1 行",
     "detail": "控制第 1 行在混音中的比例。先独听这路，再逐步加回其余行。",
     "condition": "",
     "range": "0–100%"
    },
    {
     "name": "Row 1 Balance",
     "group": "网格第 1 行",
     "detail": "控制第 1 行立体声的左右平衡，转到最左只保留该路左侧。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 1 Delay",
     "group": "网格第 1 行",
     "detail": "微调第 1 行的延迟来对齐并联声部；合成低频变空时从相邻采样点比较。",
     "condition": "",
     "range": "0–64 samples（约 1.3 ms）"
    },
    {
     "name": "Row 2 Gain",
     "group": "网格第 2 行",
     "detail": "控制第 2 行在混音中的比例。先独听这路，再逐步加回其余行。",
     "condition": "",
     "range": "0–100%"
    },
    {
     "name": "Row 2 Balance",
     "group": "网格第 2 行",
     "detail": "控制第 2 行立体声的左右平衡，转到最左只保留该路左侧。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 2 Delay",
     "group": "网格第 2 行",
     "detail": "微调第 2 行的延迟来对齐并联声部；合成低频变空时从相邻采样点比较。",
     "condition": "",
     "range": "0–64 samples（约 1.3 ms）"
    },
    {
     "name": "Row 3 Gain",
     "group": "网格第 3 行",
     "detail": "控制第 3 行在混音中的比例。先独听这路，再逐步加回其余行。",
     "condition": "",
     "range": "0–100%"
    },
    {
     "name": "Row 3 Balance",
     "group": "网格第 3 行",
     "detail": "控制第 3 行立体声的左右平衡，转到最左只保留该路左侧。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 3 Delay",
     "group": "网格第 3 行",
     "detail": "微调第 3 行的延迟来对齐并联声部；合成低频变空时从相邻采样点比较。",
     "condition": "",
     "range": "0–64 samples（约 1.3 ms）"
    },
    {
     "name": "Row 4 Gain",
     "group": "网格第 4 行",
     "detail": "控制第 4 行在混音中的比例。先独听这路，再逐步加回其余行。",
     "condition": "",
     "range": "0–100%"
    },
    {
     "name": "Row 4 Balance",
     "group": "网格第 4 行",
     "detail": "控制第 4 行立体声的左右平衡，转到最左只保留该路左侧。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 4 Delay",
     "group": "网格第 4 行",
     "detail": "微调第 4 行的延迟来对齐并联声部；合成低频变空时从相邻采样点比较。",
     "condition": "",
     "range": "0–64 samples（约 1.3 ms）"
    },
    {
     "name": "Row 5 Gain",
     "group": "网格第 5 行",
     "detail": "控制第 5 行在混音中的比例。先独听这路，再逐步加回其余行。",
     "condition": "",
     "range": "0–100%"
    },
    {
     "name": "Row 5 Balance",
     "group": "网格第 5 行",
     "detail": "控制第 5 行立体声的左右平衡，转到最左只保留该路左侧。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 5 Delay",
     "group": "网格第 5 行",
     "detail": "微调第 5 行的延迟来对齐并联声部；合成低频变空时从相邻采样点比较。",
     "condition": "",
     "range": "0–64 samples（约 1.3 ms）"
    },
    {
     "name": "Row 6 Gain",
     "group": "网格第 6 行",
     "detail": "控制第 6 行在混音中的比例。先独听这路，再逐步加回其余行。",
     "condition": "",
     "range": "0–100%"
    },
    {
     "name": "Row 6 Balance",
     "group": "网格第 6 行",
     "detail": "控制第 6 行立体声的左右平衡，转到最左只保留该路左侧。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Row 6 Delay",
     "group": "网格第 6 行",
     "detail": "微调第 6 行的延迟来对齐并联声部；合成低频变空时从相邻采样点比较。",
     "condition": "",
     "range": "0–64 samples（约 1.3 ms）"
    },
    {
     "name": "Mono/Stereo",
     "group": "总线",
     "detail": "选择立体声输出或合并单声道。可比较并联声音折合后的相位关系。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Output Level",
     "group": "总线",
     "detail": "调节所有行汇合后的音量，并联增益叠加时降低此值。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Output Balance",
     "group": "总线",
     "detail": "调节最终混音左右平衡；要移动单路应改相应行。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [
    {
     "title": "The Aristocrats 巡演 · Guthrie Govan",
     "detail": "Guthrie 分享的 FM9 现场预设用场景切换 Mixer 通道，配合表情踏板交叉淡化。Fractal 另提供 Axe-Fx III 适配文件。",
     "url": "https://www.fractalaudio.com/gift-of-tone/",
     "scope": "现场预设 · FM9 移植"
    }
   ],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 59",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=60"
    },
    {
     "title": "Axe-Fx III 固件包 · 累积发行说明",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    }
   ]
  },
  {
   "id": "mbc",
   "name": "Multiband Compressor",
   "zh": "三段压缩",
   "category": "dyn",
   "intro": "分别控制低、中、高频的动态。对闷音只压低频，或轻压最刺的拨片声，可以让其余频段保持原来的演奏起伏。",
   "models": [],
   "params": [
    {
     "name": "Low/Mid Crossover Frequency",
     "group": "配置",
     "detail": "决定低频段上界；调高会让更多低中频跟着低音弦受控。",
     "condition": "",
     "range": "50–5000 Hz"
    },
    {
     "name": "Mid/High Crossover Frequency",
     "group": "配置",
     "detail": "决定高频段从哪里开始工作；调低会让更多中高频进入高段。",
     "condition": "",
     "range": "100–10000 Hz"
    },
    {
     "name": "Crossover Slope",
     "group": "配置",
     "detail": "24 dB/oct 的频段边界更陡，12 dB/oct 的交界重叠更多。",
     "condition": "",
     "range": "12 或 24 dB/oct"
    },
    {
     "name": "Detector",
     "group": "配置",
     "detail": "RMS 倾向平顺平均能量，Peak 有助快速控制尖峰。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Knee Type",
     "group": "配置",
     "detail": "选择接近门限时介入的软硬程度；高压缩比下尤其明显。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Auto Attack/Release",
     "group": "配置",
     "detail": "让包络随当前素材变化，在主奏与扫弦之间减少手动折中。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Low Threshold",
     "group": "低频段",
     "detail": "仅作用于低频段。调低门限以压住较弱的峰值。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Low Ratio",
     "group": "低频段",
     "detail": "仅作用于低频段。加大压缩比使超过门限的变化更小。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Low Attack",
     "group": "低频段",
     "detail": "仅作用于低频段。缩短时间可更快控制突出的音头。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Low Release",
     "group": "低频段",
     "detail": "仅作用于低频段。拉长时间让压缩在峰值后更缓慢地消退。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Low Level",
     "group": "低频段",
     "detail": "仅作用于低频段。补偿压缩造成的响度变化，或改变该频带的音量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Low Mute",
     "group": "低频段",
     "detail": "仅作用于低频段。静音本频段，关闭另两段即可独听这一段。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Mid Threshold",
     "group": "中频段",
     "detail": "仅作用于中频段。调低门限以压住较弱的峰值。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Mid Ratio",
     "group": "中频段",
     "detail": "仅作用于中频段。加大压缩比使超过门限的变化更小。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Mid Attack",
     "group": "中频段",
     "detail": "仅作用于中频段。缩短时间可更快控制突出的音头。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Mid Release",
     "group": "中频段",
     "detail": "仅作用于中频段。拉长时间让压缩在峰值后更缓慢地消退。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Mid Level",
     "group": "中频段",
     "detail": "仅作用于中频段。补偿压缩造成的响度变化，或改变该频带的音量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Mid Mute",
     "group": "中频段",
     "detail": "仅作用于中频段。静音本频段，关闭另两段即可独听这一段。",
     "condition": "",
     "range": ""
    },
    {
     "name": "High Threshold",
     "group": "高频段",
     "detail": "仅作用于高频段。调低门限以压住较弱的峰值。",
     "condition": "",
     "range": ""
    },
    {
     "name": "High Ratio",
     "group": "高频段",
     "detail": "仅作用于高频段。加大压缩比使超过门限的变化更小。",
     "condition": "",
     "range": ""
    },
    {
     "name": "High Attack",
     "group": "高频段",
     "detail": "仅作用于高频段。缩短时间可更快控制突出的音头。",
     "condition": "",
     "range": ""
    },
    {
     "name": "High Release",
     "group": "高频段",
     "detail": "仅作用于高频段。拉长时间让压缩在峰值后更缓慢地消退。",
     "condition": "",
     "range": ""
    },
    {
     "name": "High Level",
     "group": "高频段",
     "detail": "仅作用于高频段。补偿压缩造成的响度变化，或改变该频带的音量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "High Mute",
     "group": "高频段",
     "detail": "仅作用于高频段。静音本频段，关闭另两段即可独听这一段。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level",
     "group": "混合与旁通",
     "detail": "整块输出的增益。调好音色后切换旁通，按需要匹配响度，留意下一块的输入余量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Balance",
     "group": "混合与旁通",
     "detail": "改变总输出的左右电平比例。转向一侧，另一侧逐渐衰减；串联使用时干声也会偏移。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass",
     "group": "混合与旁通",
     "detail": "切换处理状态，也可分配给控制器。实际听到的干声、尾音或静音取决于该块的旁通方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass Mode",
     "group": "混合与旁通",
     "detail": "选择旁通后的信号路径。Thru 让输入直通；Mute 使支路静音。可用选项随模块而异。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Frequency Range",
     "group": "分频与混合",
     "detail": "选择低或高的分频点调整范围，以便在低频精细分配或把分界移向中高频。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Mix",
     "group": "分频与混合",
     "detail": "将三段压缩总和与未处理信号混合，降低比例可找回原本的音头。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 60",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=61"
    },
    {
     "title": "Axe-Fx III 固件包 · 累积发行说明",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    }
   ]
  },
  {
   "id": "mux",
   "name": "Multiplexer",
   "zh": "多路信号选择",
   "category": "route",
   "intro": "一次取一个输入，无需把所有物理输入或 USB 输入块都占进网格。可在一套预设内切换吉他、电脑回放或几个独立效果链。",
   "models": [],
   "params": [
    {
     "name": "Input Select",
     "group": "配置",
     "detail": "选取来自左侧相连行或直接来自接口的信号，亦可绑定踏板控制器。",
     "condition": "",
     "range": "Rows 1–6、Input 1–4、USB 5/6 或 7/8"
    },
    {
     "name": "Input Mode",
     "group": "配置",
     "detail": "Stereo 保留双声道；Left、Right 取单边后送双侧；Sum L+R 将两边相加到单声道。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level",
     "group": "混合与旁通",
     "detail": "整块输出的增益。调好音色后切换旁通，按需要匹配响度，留意下一块的输入余量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Balance",
     "group": "混合与旁通",
     "detail": "改变总输出的左右电平比例。转向一侧，另一侧逐渐衰减；串联使用时干声也会偏移。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 61",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=62"
    },
    {
     "title": "Axe-Fx III 固件包 · 累积发行说明",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    }
   ]
  },
  {
   "id": "rta",
   "name": "Realtime Analyzer",
   "zh": "实时频谱分析",
   "category": "route",
   "intro": "在关心的节点观察频谱。信号按原样通过，改变显示设置只影响你怎样看到拾音器、箱体、EQ 和失真后的频谱。",
   "models": [],
   "params": [
    {
     "name": "Decay Time",
     "group": "配置",
     "detail": "延长显示峰值的下落时间，短促拨弦留下的频谱更容易阅读。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Input Select",
     "group": "配置",
     "detail": "分别查看左、右声道，或观察 L+R。混合后出现凹陷时，再比较单边频谱。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bands",
     "group": "配置",
     "detail": "较多频带能分辨狭窄的峰；较少频带更容易一眼看出整体明暗。",
     "condition": "",
     "range": "32、64、128"
    },
    {
     "name": "Window Type",
     "group": "配置",
     "detail": "Hann 与 Blackman 提供不同的频谱泄漏和主瓣宽度，在读取小峰或靠近的大峰时切换比较。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 91",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=92"
    }
   ]
  },
  {
   "id": "resonator",
   "name": "Resonator",
   "zh": "四路谐振器",
   "category": "pitch",
   "intro": "四条极短的反馈延时与带通滤波器并联。给闷弦、敲击或人声提供清晰的共振音高，也可以调成具有金属质感的无人声铺底。",
   "models": [],
   "params": [
    {
     "name": "Mode",
     "group": "配置",
     "detail": "Manual 可给四个共振器各选一个频率；Chordal 按根音和指定和弦自动配音。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Chord",
     "group": "配置",
     "detail": "选择各共振音程的关系。",
     "condition": "Chordal",
     "range": "Major、Major 6、Dominant 7、Major 7、Minor、Minor 6、Minor 7、Diminished、Augmented"
    },
    {
     "name": "Master Frequency",
     "group": "配置",
     "detail": "按同一比例移动四个手动频率，便于保持音程整体扫动。",
     "condition": "Manual",
     "range": ""
    },
    {
     "name": "Frequency",
     "group": "配置",
     "detail": "设置自动和弦的根音频率。",
     "condition": "Chordal",
     "range": "50–5000 Hz"
    },
    {
     "name": "Master Level",
     "group": "配置",
     "detail": "同时缩放四路输出电平。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Master Pan",
     "group": "配置",
     "detail": "同时缩放四路声像，负值可翻转左右排列。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Master Feedback",
     "group": "配置",
     "detail": "提高后四路共振一起拖长；逐步增加以保持音高可辨。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Master Q",
     "group": "配置",
     "detail": "统一缩放四个带通滤波器的 Q，增大时共振带变窄。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Input Mode",
     "group": "配置",
     "detail": "Mono 把左右合并后送四路；Stereo 把左声道送 1、2，右声道送 3、4。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Frequency 1",
     "group": "共振器 1",
     "detail": "设定这个共振器的音高；Manual 模式可在 100–10000 Hz 内设置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Feedback 1",
     "group": "共振器 1",
     "detail": "提高反馈令该音持续更久，敲击输入时最容易听出尾音变化。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Filter Location 1",
     "group": "共振器 1",
     "detail": "选择带通在共振之前或之后，改变激励共振或修饰尾音的方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Filter Q 1",
     "group": "共振器 1",
     "detail": "收窄或放宽这一频率附近的通带，增大时金属峰更突出。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level 1",
     "group": "共振器 1",
     "detail": "单独混入这个共振音，平衡根音与和声音。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Pan 1",
     "group": "共振器 1",
     "detail": "独立摆放这个共振音的立体声位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Frequency 2",
     "group": "共振器 2",
     "detail": "设定这个共振器的音高；Manual 模式可在 100–10000 Hz 内设置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Feedback 2",
     "group": "共振器 2",
     "detail": "提高反馈令该音持续更久，敲击输入时最容易听出尾音变化。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Filter Location 2",
     "group": "共振器 2",
     "detail": "选择带通在共振之前或之后，改变激励共振或修饰尾音的方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Filter Q 2",
     "group": "共振器 2",
     "detail": "收窄或放宽这一频率附近的通带，增大时金属峰更突出。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level 2",
     "group": "共振器 2",
     "detail": "单独混入这个共振音，平衡根音与和声音。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Pan 2",
     "group": "共振器 2",
     "detail": "独立摆放这个共振音的立体声位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Frequency 3",
     "group": "共振器 3",
     "detail": "设定这个共振器的音高；Manual 模式可在 100–10000 Hz 内设置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Feedback 3",
     "group": "共振器 3",
     "detail": "提高反馈令该音持续更久，敲击输入时最容易听出尾音变化。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Filter Location 3",
     "group": "共振器 3",
     "detail": "选择带通在共振之前或之后，改变激励共振或修饰尾音的方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Filter Q 3",
     "group": "共振器 3",
     "detail": "收窄或放宽这一频率附近的通带，增大时金属峰更突出。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level 3",
     "group": "共振器 3",
     "detail": "单独混入这个共振音，平衡根音与和声音。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Pan 3",
     "group": "共振器 3",
     "detail": "独立摆放这个共振音的立体声位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Frequency 4",
     "group": "共振器 4",
     "detail": "设定这个共振器的音高；Manual 模式可在 100–10000 Hz 内设置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Feedback 4",
     "group": "共振器 4",
     "detail": "提高反馈令该音持续更久，敲击输入时最容易听出尾音变化。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Filter Location 4",
     "group": "共振器 4",
     "detail": "选择带通在共振之前或之后，改变激励共振或修饰尾音的方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Filter Q 4",
     "group": "共振器 4",
     "detail": "收窄或放宽这一频率附近的通带，增大时金属峰更突出。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level 4",
     "group": "共振器 4",
     "detail": "单独混入这个共振音，平衡根音与和声音。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Pan 4",
     "group": "共振器 4",
     "detail": "独立摆放这个共振音的立体声位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Mix",
     "group": "混合与旁通",
     "detail": "调节直达声与处理声的比例。把湿声暂时调高听清变化，再退回到需要的距离或质感；并联支路要考虑主线上已经有一份干声。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level",
     "group": "混合与旁通",
     "detail": "整块输出的增益。调好音色后切换旁通，按需要匹配响度，留意下一块的输入余量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Balance",
     "group": "混合与旁通",
     "detail": "改变总输出的左右电平比例。转向一侧，另一侧逐渐衰减；串联使用时干声也会偏移。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass",
     "group": "混合与旁通",
     "detail": "切换处理状态，也可分配给控制器。实际听到的干声、尾音或静音取决于该块的旁通方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass Mode",
     "group": "混合与旁通",
     "detail": "选择旁通后的信号路径。Thru 让输入直通；Mute 使支路静音。可用选项随模块而异。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Input Gain",
     "group": "混合与旁通",
     "detail": "只调节送进湿声处理器的信号。要让已有的尾音自行衰减，可先减少送入量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Global Mix",
     "group": "混合与旁通",
     "detail": "开启后，本块 Mix 接受全局 Effects Mix 偏移。适合演出时一起增减多个空间效果的比例。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 92",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=93"
    }
   ]
  },
  {
   "id": "ring",
   "name": "Ring Modulator",
   "zh": "环形调制",
   "category": "pitch",
   "intro": "把输入与振荡器相乘，产生和频与差频。关掉跟踪听固定金属音，打开跟踪则可让这种不寻常的音色沿着指板保持较稳定的关系。",
   "models": [
    {
     "name": "Classic",
     "prototype": "双边带环形调制电路",
     "tone": "和频、差频同时出现，单音也能形成带金属感的复合音。",
     "styles": "实验摇滚、科幻音效",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=98"
    },
    {
     "name": "SSB Upper",
     "prototype": "上边带频移器",
     "tone": "只保留上方分量，将各频率向上平移相同的赫兹数。",
     "styles": "电子、实验",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=98"
    },
    {
     "name": "SSB Lower",
     "prototype": "下边带频移器",
     "tone": "只保留下方分量，比双边带单纯，适合向下错开的钟声质感。",
     "styles": "氛围、声音设计",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=98"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "配置",
     "detail": "选择双边带或单边带，听新增音高是成对出现还是只偏向一边。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Frequency",
     "group": "配置",
     "detail": "固定载波频率。低端接近快速振幅颤音，提高后产生明显金属边带。",
     "condition": "",
     "range": "2–2000 Hz"
    },
    {
     "name": "Frequency Multiplier",
     "group": "配置",
     "detail": "缩放载波频率。在音高跟踪下可改变载波与演奏音高的比例。",
     "condition": "",
     "range": "0.25–4 倍"
    },
    {
     "name": "Pitch Tracking",
     "group": "配置",
     "detail": "开启后载波频率由输入音高决定；单音旋律较容易得到可预期的结果。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Tracking Mode",
     "group": "配置",
     "detail": "Bass 把检测范围向下移动一个八度，最低约 F♯0；普通吉他可先用 Guitar。",
     "condition": "",
     "range": ""
    },
    {
     "name": "High Cut Frequency",
     "group": "配置",
     "detail": "降低高切来收敛环调产生的高频尖声，让主体更容易坐进混音。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Mix",
     "group": "混合与旁通",
     "detail": "调节直达声与处理声的比例。把湿声暂时调高听清变化，再退回到需要的距离或质感；并联支路要考虑主线上已经有一份干声。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level",
     "group": "混合与旁通",
     "detail": "整块输出的增益。调好音色后切换旁通，按需要匹配响度，留意下一块的输入余量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Balance",
     "group": "混合与旁通",
     "detail": "改变总输出的左右电平比例。转向一侧，另一侧逐渐衰减；串联使用时干声也会偏移。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass",
     "group": "混合与旁通",
     "detail": "切换处理状态，也可分配给控制器。实际听到的干声、尾音或静音取决于该块的旁通方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass Mode",
     "group": "混合与旁通",
     "detail": "选择旁通后的信号路径。Thru 让输入直通；Mute 使支路静音。可用选项随模块而异。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [
    {
     "title": "Black Sabbath · Paranoid",
     "detail": "Fractal 在环形调制章节以独奏段示范这种技法。可对照原曲听未按传统音程排列的失真边音。",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=98",
     "scope": "同类技法 · 手册点名"
    },
    {
     "title": "The Aristocrats · Guthrie Govan 巡演预设",
     "detail": "Guthrie 的 FM9 Synth 场景用同一踏板分段控制环调比例和频率；官方也提供适配 Axe-Fx III 的版本。",
     "url": "https://www.fractalaudio.com/gift-of-tone/",
     "scope": "演出预设 · FM9 移植"
    }
   ],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 97",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=98"
    }
   ]
  },
  {
   "id": "midi",
   "name": "Scene MIDI",
   "zh": "场景 MIDI 指令",
   "category": "route",
   "intro": "切换场景时由 MIDI OUT 发出一组指令，可同步外部合成器、效果器和控制设备。每个场景有八行独立消息。",
   "models": [],
   "params": [
    {
     "name": "Message 1 Type",
     "group": "每场景 · 消息 1",
     "detail": "选 PC 切预设，CC 调参数，或留空跳过。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 1 Channel",
     "group": "每场景 · 消息 1",
     "detail": "匹配外部设备接收的 MIDI 通道（1–16）。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 1 Number",
     "group": "每场景 · 消息 1",
     "detail": "设外设所需的控制或程序编号；CC 时在此指定控制器。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 1 Value",
     "group": "每场景 · 消息 1",
     "detail": "为 CC 设定发送值（0–127）；PC 只需要一个程序编号，按当前界面对应栏填写。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 2 Type",
     "group": "每场景 · 消息 2",
     "detail": "选 PC 切预设，CC 调参数，或留空跳过。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 2 Channel",
     "group": "每场景 · 消息 2",
     "detail": "匹配外部设备接收的 MIDI 通道（1–16）。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 2 Number",
     "group": "每场景 · 消息 2",
     "detail": "设外设所需的控制或程序编号；CC 时在此指定控制器。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 2 Value",
     "group": "每场景 · 消息 2",
     "detail": "为 CC 设定发送值（0–127）；PC 只需要一个程序编号，按当前界面对应栏填写。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 3 Type",
     "group": "每场景 · 消息 3",
     "detail": "选 PC 切预设，CC 调参数，或留空跳过。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 3 Channel",
     "group": "每场景 · 消息 3",
     "detail": "匹配外部设备接收的 MIDI 通道（1–16）。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 3 Number",
     "group": "每场景 · 消息 3",
     "detail": "设外设所需的控制或程序编号；CC 时在此指定控制器。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 3 Value",
     "group": "每场景 · 消息 3",
     "detail": "为 CC 设定发送值（0–127）；PC 只需要一个程序编号，按当前界面对应栏填写。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 4 Type",
     "group": "每场景 · 消息 4",
     "detail": "选 PC 切预设，CC 调参数，或留空跳过。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 4 Channel",
     "group": "每场景 · 消息 4",
     "detail": "匹配外部设备接收的 MIDI 通道（1–16）。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 4 Number",
     "group": "每场景 · 消息 4",
     "detail": "设外设所需的控制或程序编号；CC 时在此指定控制器。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 4 Value",
     "group": "每场景 · 消息 4",
     "detail": "为 CC 设定发送值（0–127）；PC 只需要一个程序编号，按当前界面对应栏填写。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 5 Type",
     "group": "每场景 · 消息 5",
     "detail": "选 PC 切预设，CC 调参数，或留空跳过。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 5 Channel",
     "group": "每场景 · 消息 5",
     "detail": "匹配外部设备接收的 MIDI 通道（1–16）。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 5 Number",
     "group": "每场景 · 消息 5",
     "detail": "设外设所需的控制或程序编号；CC 时在此指定控制器。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 5 Value",
     "group": "每场景 · 消息 5",
     "detail": "为 CC 设定发送值（0–127）；PC 只需要一个程序编号，按当前界面对应栏填写。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 6 Type",
     "group": "每场景 · 消息 6",
     "detail": "选 PC 切预设，CC 调参数，或留空跳过。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 6 Channel",
     "group": "每场景 · 消息 6",
     "detail": "匹配外部设备接收的 MIDI 通道（1–16）。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 6 Number",
     "group": "每场景 · 消息 6",
     "detail": "设外设所需的控制或程序编号；CC 时在此指定控制器。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 6 Value",
     "group": "每场景 · 消息 6",
     "detail": "为 CC 设定发送值（0–127）；PC 只需要一个程序编号，按当前界面对应栏填写。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 7 Type",
     "group": "每场景 · 消息 7",
     "detail": "选 PC 切预设，CC 调参数，或留空跳过。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 7 Channel",
     "group": "每场景 · 消息 7",
     "detail": "匹配外部设备接收的 MIDI 通道（1–16）。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 7 Number",
     "group": "每场景 · 消息 7",
     "detail": "设外设所需的控制或程序编号；CC 时在此指定控制器。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 7 Value",
     "group": "每场景 · 消息 7",
     "detail": "为 CC 设定发送值（0–127）；PC 只需要一个程序编号，按当前界面对应栏填写。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 8 Type",
     "group": "每场景 · 消息 8",
     "detail": "选 PC 切预设，CC 调参数，或留空跳过。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 8 Channel",
     "group": "每场景 · 消息 8",
     "detail": "匹配外部设备接收的 MIDI 通道（1–16）。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 8 Number",
     "group": "每场景 · 消息 8",
     "detail": "设外设所需的控制或程序编号；CC 时在此指定控制器。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Message 8 Value",
     "group": "每场景 · 消息 8",
     "detail": "为 CC 设定发送值（0–127）；PC 只需要一个程序编号，按当前界面对应栏填写。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Scene Down / Scene Up",
     "group": "编辑与试发",
     "detail": "切到要编辑的场景；八个场景各自保存一组消息。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Clear Row",
     "group": "编辑与试发",
     "detail": "清除当前场景的选中行。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Test Row",
     "group": "编辑与试发",
     "detail": "即时发送该行，先确认外设响应，再测试场景联动。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 99",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=100"
    }
   ]
  },
  {
   "id": "send",
   "name": "Send",
   "zh": "内部发送",
   "category": "route",
   "intro": "将所在节点的音频传送给同编号 Return，网格上的声音也继续直通。这块没有独立可调参数。可用它把信号送回左侧列或跨过网格边界。",
   "models": [],
   "params": [],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 100",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=101"
    }
   ]
  },
  {
   "id": "return",
   "name": "Return",
   "zh": "内部返回",
   "category": "route",
   "intro": "接收对应 Send 的声音并混回网格。用来跨行延长信号链，也可以把混响、EQ 或延时放入反馈环路。",
   "models": [],
   "params": [
    {
     "name": "Return Level",
     "group": "配置",
     "detail": "缩放配对 Send 的返回量。制作反馈时从 0% 缓慢提高，持续变大的尾音表示环路增益过高。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Output Level",
     "group": "配置",
     "detail": "在返回量之后对输出再加减电平。跨网格延长信号时，可先让收发两端响度一致。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Balance",
     "group": "混合与旁通",
     "detail": "改变总输出的左右电平比例。转向一侧，另一侧逐渐衰减；串联使用时干声也会偏移。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass",
     "group": "混合与旁通",
     "detail": "切换处理状态，也可分配给控制器。实际听到的干声、尾音或静音取决于该块的旁通方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass Mode",
     "group": "混合与旁通",
     "detail": "选择旁通后的信号路径。Thru 让输入直通；Mute 使支路静音。可用选项随模块而异。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 100",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=101"
    }
   ]
  },
  {
   "id": "synth",
   "name": "Synth",
   "zh": "三振荡器单音合成器",
   "category": "pitch",
   "intro": "从单音吉他提取音高和力度，再驱动三个独立振荡器。三个声部可组成和声，或用极小的失谐制造漂移。固定频率模式还能当测试音源。",
   "models": [],
   "params": [
    {
     "name": "Tracking Mode",
     "group": "配置",
     "detail": "Guitar 用于常规吉他。Bass 把检测音域下移一个八度，约至 F♯0。三声部共用。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 1 Type",
     "group": "振荡器 1",
     "detail": "选择波形。正弦最纯，锯齿泛音多，噪声适合做呼吸和打击；Off 可释放此声部的处理资源。",
     "condition": "",
     "range": "Sine、Triangle、Square、Sawtooth、Random、White Noise、Pink Noise、Off"
    },
    {
     "name": "Voice 1 Track",
     "group": "振荡器 1",
     "detail": "Off 固定音高与电平；Env Only 跟随强弱；Pitch+Env 同时跟音高和力度；Quantize 再将音高吸附到最近音符。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 1 Frequency",
     "group": "振荡器 1",
     "detail": "设固定基频，例如用一声部作持续低音。",
     "condition": "Off 或 Env Only",
     "range": ""
    },
    {
     "name": "Voice 1 Shift",
     "group": "振荡器 1",
     "detail": "按半音移调，让该声部叠在八度、五度等位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 1 Tune",
     "group": "振荡器 1",
     "detail": "以音分微调；两声部在同音高略微错开时会产生拍频。",
     "condition": "",
     "range": "±50 cents"
    },
    {
     "name": "Voice 1 Duty Cycle",
     "group": "振荡器 1",
     "detail": "改变三角波的对称性或方波的脉宽，听谐波如何由实心变薄。",
     "condition": "Triangle、Square",
     "range": ""
    },
    {
     "name": "Voice 1 Pan",
     "group": "振荡器 1",
     "detail": "给这一声部单独的左右位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 1 Filter Freq",
     "group": "振荡器 1",
     "detail": "降低振荡器后低通的截止频率，削弱高次谐波。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 1 Filter Q",
     "group": "振荡器 1",
     "detail": "提高截止点附近的共振，让低通扫频更有口型感。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 1 Attack",
     "group": "振荡器 1",
     "detail": "延长包络起音，让该声部从弹下音符后慢慢浮现。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 1 Level",
     "group": "振荡器 1",
     "detail": "调节这个振荡器在三声部混音中的响度。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 2 Type",
     "group": "振荡器 2",
     "detail": "选择波形。正弦最纯，锯齿泛音多，噪声适合做呼吸和打击；Off 可释放此声部的处理资源。",
     "condition": "",
     "range": "Sine、Triangle、Square、Sawtooth、Random、White Noise、Pink Noise、Off"
    },
    {
     "name": "Voice 2 Track",
     "group": "振荡器 2",
     "detail": "Off 固定音高与电平；Env Only 跟随强弱；Pitch+Env 同时跟音高和力度；Quantize 再将音高吸附到最近音符。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 2 Frequency",
     "group": "振荡器 2",
     "detail": "设固定基频，例如用一声部作持续低音。",
     "condition": "Off 或 Env Only",
     "range": ""
    },
    {
     "name": "Voice 2 Shift",
     "group": "振荡器 2",
     "detail": "按半音移调，让该声部叠在八度、五度等位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 2 Tune",
     "group": "振荡器 2",
     "detail": "以音分微调；两声部在同音高略微错开时会产生拍频。",
     "condition": "",
     "range": "±50 cents"
    },
    {
     "name": "Voice 2 Duty Cycle",
     "group": "振荡器 2",
     "detail": "改变三角波的对称性或方波的脉宽，听谐波如何由实心变薄。",
     "condition": "Triangle、Square",
     "range": ""
    },
    {
     "name": "Voice 2 Pan",
     "group": "振荡器 2",
     "detail": "给这一声部单独的左右位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 2 Filter Freq",
     "group": "振荡器 2",
     "detail": "降低振荡器后低通的截止频率，削弱高次谐波。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 2 Filter Q",
     "group": "振荡器 2",
     "detail": "提高截止点附近的共振，让低通扫频更有口型感。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 2 Attack",
     "group": "振荡器 2",
     "detail": "延长包络起音，让该声部从弹下音符后慢慢浮现。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 2 Level",
     "group": "振荡器 2",
     "detail": "调节这个振荡器在三声部混音中的响度。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 3 Type",
     "group": "振荡器 3",
     "detail": "选择波形。正弦最纯，锯齿泛音多，噪声适合做呼吸和打击；Off 可释放此声部的处理资源。",
     "condition": "",
     "range": "Sine、Triangle、Square、Sawtooth、Random、White Noise、Pink Noise、Off"
    },
    {
     "name": "Voice 3 Track",
     "group": "振荡器 3",
     "detail": "Off 固定音高与电平；Env Only 跟随强弱；Pitch+Env 同时跟音高和力度；Quantize 再将音高吸附到最近音符。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 3 Frequency",
     "group": "振荡器 3",
     "detail": "设固定基频，例如用一声部作持续低音。",
     "condition": "Off 或 Env Only",
     "range": ""
    },
    {
     "name": "Voice 3 Shift",
     "group": "振荡器 3",
     "detail": "按半音移调，让该声部叠在八度、五度等位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 3 Tune",
     "group": "振荡器 3",
     "detail": "以音分微调；两声部在同音高略微错开时会产生拍频。",
     "condition": "",
     "range": "±50 cents"
    },
    {
     "name": "Voice 3 Duty Cycle",
     "group": "振荡器 3",
     "detail": "改变三角波的对称性或方波的脉宽，听谐波如何由实心变薄。",
     "condition": "Triangle、Square",
     "range": ""
    },
    {
     "name": "Voice 3 Pan",
     "group": "振荡器 3",
     "detail": "给这一声部单独的左右位置。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 3 Filter Freq",
     "group": "振荡器 3",
     "detail": "降低振荡器后低通的截止频率，削弱高次谐波。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 3 Filter Q",
     "group": "振荡器 3",
     "detail": "提高截止点附近的共振，让低通扫频更有口型感。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 3 Attack",
     "group": "振荡器 3",
     "detail": "延长包络起音，让该声部从弹下音符后慢慢浮现。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Voice 3 Level",
     "group": "振荡器 3",
     "detail": "调节这个振荡器在三声部混音中的响度。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Mix",
     "group": "混合与旁通",
     "detail": "调节直达声与处理声的比例。把湿声暂时调高听清变化，再退回到需要的距离或质感；并联支路要考虑主线上已经有一份干声。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level",
     "group": "混合与旁通",
     "detail": "整块输出的增益。调好音色后切换旁通，按需要匹配响度，留意下一块的输入余量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Balance",
     "group": "混合与旁通",
     "detail": "改变总输出的左右电平比例。转向一侧，另一侧逐渐衰减；串联使用时干声也会偏移。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass",
     "group": "混合与旁通",
     "detail": "切换处理状态，也可分配给控制器。实际听到的干声、尾音或静音取决于该块的旁通方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass Mode",
     "group": "混合与旁通",
     "detail": "选择旁通后的信号路径。Thru 让输入直通；Mute 使支路静音。可用选项随模块而异。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Global Mix",
     "group": "混合与旁通",
     "detail": "开启后，本块 Mix 接受全局 Effects Mix 偏移。适合演出时一起增减多个空间效果的比例。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 102",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=103"
    }
   ]
  },
  {
   "id": "vocoder",
   "name": "Vocoder",
   "zh": "声码器",
   "category": "pitch",
   "intro": "把语音的频带包络施加到网格送来的载波上。把麦克风设为 Analysis Source，另一路持续弹和弦或接锯齿波，能够听见口型在改变乐器。",
   "models": [],
   "params": [
    {
     "name": "Analysis Source",
     "group": "配置",
     "detail": "选择供分析的调制源，如人声输入或网格某行。载波则由连到 Vocoder 的网格音频提供。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Analysis Channel",
     "group": "配置",
     "detail": "选择调制源的左边或右边，当两个输入分别接了话筒和其他乐器时尤其重要。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Number of Bands",
     "group": "配置",
     "detail": "较多频带可精细重建元音；减少后会更粗粒、更像早期机器人声。",
     "condition": "",
     "range": "最多 24 段"
    },
    {
     "name": "Min. Frequency",
     "group": "配置",
     "detail": "设最低分析频带，升高可减少胸腔低频或碰麦声的参与。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Max. Frequency",
     "group": "配置",
     "detail": "确定最高频带，调高让辅音信息有更大传递空间。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Filter Resonance",
     "group": "配置",
     "detail": "提高 Q 会收窄每段滤波，强化电子化的尖峰。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Frequency Shift",
     "group": "配置",
     "detail": "整体错开合成与分析频带，改变听感上的声道长度和口型。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Freeze",
     "group": "配置",
     "detail": "锁定当前各段包络，音高或载波仍可继续变化。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Highpass Mix",
     "group": "配置",
     "detail": "混入经过高通的信号，使气声和齿音更清楚。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Attack",
     "group": "配置",
     "detail": "较短时辅音起始更灵敏，较长时语音切换更平滑。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Decay",
     "group": "配置",
     "detail": "延长会把前一个音节带进下一个，减小则更清楚分字。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Master Level",
     "group": "配置",
     "detail": "统一缩放滤波器组输出，补偿频带配置带来的响度变化。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Master Pan",
     "group": "配置",
     "detail": "统一缩放滤波器组的声像，与逐段声像一起调整。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level 1",
     "group": "逐频带控制",
     "detail": "调整第 1 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 1",
     "group": "逐频带控制",
     "detail": "将第 1 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 2",
     "group": "逐频带控制",
     "detail": "调整第 2 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 2",
     "group": "逐频带控制",
     "detail": "将第 2 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 3",
     "group": "逐频带控制",
     "detail": "调整第 3 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 3",
     "group": "逐频带控制",
     "detail": "将第 3 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 4",
     "group": "逐频带控制",
     "detail": "调整第 4 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 4",
     "group": "逐频带控制",
     "detail": "将第 4 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 5",
     "group": "逐频带控制",
     "detail": "调整第 5 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 5",
     "group": "逐频带控制",
     "detail": "将第 5 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 6",
     "group": "逐频带控制",
     "detail": "调整第 6 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 6",
     "group": "逐频带控制",
     "detail": "将第 6 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 7",
     "group": "逐频带控制",
     "detail": "调整第 7 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 7",
     "group": "逐频带控制",
     "detail": "将第 7 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 8",
     "group": "逐频带控制",
     "detail": "调整第 8 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 8",
     "group": "逐频带控制",
     "detail": "将第 8 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 9",
     "group": "逐频带控制",
     "detail": "调整第 9 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 9",
     "group": "逐频带控制",
     "detail": "将第 9 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 10",
     "group": "逐频带控制",
     "detail": "调整第 10 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 10",
     "group": "逐频带控制",
     "detail": "将第 10 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 11",
     "group": "逐频带控制",
     "detail": "调整第 11 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 11",
     "group": "逐频带控制",
     "detail": "将第 11 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 12",
     "group": "逐频带控制",
     "detail": "调整第 12 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 12",
     "group": "逐频带控制",
     "detail": "将第 12 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 13",
     "group": "逐频带控制",
     "detail": "调整第 13 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 13",
     "group": "逐频带控制",
     "detail": "将第 13 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 14",
     "group": "逐频带控制",
     "detail": "调整第 14 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 14",
     "group": "逐频带控制",
     "detail": "将第 14 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 15",
     "group": "逐频带控制",
     "detail": "调整第 15 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 15",
     "group": "逐频带控制",
     "detail": "将第 15 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 16",
     "group": "逐频带控制",
     "detail": "调整第 16 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 16",
     "group": "逐频带控制",
     "detail": "将第 16 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 17",
     "group": "逐频带控制",
     "detail": "调整第 17 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 17",
     "group": "逐频带控制",
     "detail": "将第 17 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 18",
     "group": "逐频带控制",
     "detail": "调整第 18 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 18",
     "group": "逐频带控制",
     "detail": "将第 18 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 19",
     "group": "逐频带控制",
     "detail": "调整第 19 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 19",
     "group": "逐频带控制",
     "detail": "将第 19 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 20",
     "group": "逐频带控制",
     "detail": "调整第 20 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 20",
     "group": "逐频带控制",
     "detail": "将第 20 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 21",
     "group": "逐频带控制",
     "detail": "调整第 21 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 21",
     "group": "逐频带控制",
     "detail": "将第 21 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 22",
     "group": "逐频带控制",
     "detail": "调整第 22 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 22",
     "group": "逐频带控制",
     "detail": "将第 22 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 23",
     "group": "逐频带控制",
     "detail": "调整第 23 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 23",
     "group": "逐频带控制",
     "detail": "将第 23 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Level 24",
     "group": "逐频带控制",
     "detail": "调整第 24 段的合成输出，可压下某个突出的元音峰。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Pan 24",
     "group": "逐频带控制",
     "detail": "将第 24 段在左右之间定位，可让不同共振峰分布在立体声场。",
     "condition": "该频带启用时",
     "range": ""
    },
    {
     "name": "Mix",
     "group": "混合与旁通",
     "detail": "调节直达声与处理声的比例。把湿声暂时调高听清变化，再退回到需要的距离或质感；并联支路要考虑主线上已经有一份干声。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Level",
     "group": "混合与旁通",
     "detail": "整块输出的增益。调好音色后切换旁通，按需要匹配响度，留意下一块的输入余量。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Balance",
     "group": "混合与旁通",
     "detail": "改变总输出的左右电平比例。转向一侧，另一侧逐渐衰减；串联使用时干声也会偏移。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass",
     "group": "混合与旁通",
     "detail": "切换处理状态，也可分配给控制器。实际听到的干声、尾音或静音取决于该块的旁通方式。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass Mode",
     "group": "混合与旁通",
     "detail": "选择旁通后的信号路径。Thru 让输入直通；Mute 使支路静音。可用选项随模块而异。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Global Mix",
     "group": "混合与旁通",
     "detail": "开启后，本块 Mix 接受全局 Effects Mix 偏移。适合演出时一起增减多个空间效果的比例。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 108",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=109"
    }
   ]
  },
  {
   "id": "volume",
   "name": "Volume/Pan",
   "zh": "音量、渐入与声像",
   "category": "route",
   "intro": "将音量曲线分配给表情踏板，或用检测器为每个音自动渐入。放在失真前会改变饱和度，放在失真后更适合只控制响度。",
   "models": [
    {
     "name": "Volume",
     "prototype": "音量踏板／立体声电平控制",
     "tone": "随踏板增减电平，可保持和弦纹理的同时改变前后距离。",
     "styles": "现场、环境、总线",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=110"
    },
    {
     "name": "Auto-Swell",
     "prototype": "经典 Slow Gear 类渐起音效果",
     "tone": "自动消去拨片尖峰，使长音接近弓弦或音量旋钮渐强。",
     "styles": "后摇、配乐、氛围",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=110"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "配置",
     "detail": "选手动音量或自动渐入。要用脚精确塑造短音可从手动开始。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Volume",
     "group": "配置",
     "detail": "为控制器指定衰减量。放在延时前，抬起踏板后回声仍可延续。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Threshold",
     "group": "配置",
     "detail": "设定关闭渐入门的绝对阈值。",
     "condition": "Auto-Swell",
     "range": ""
    },
    {
     "name": "Attack",
     "group": "配置",
     "detail": "改变打开的时间。拉长会淡去更多拨片音头，过长可能听不到短音。",
     "condition": "Auto-Swell",
     "range": ""
    },
    {
     "name": "Release",
     "group": "配置",
     "detail": "设置关闭所需时间，按乐句空隙调到下一个音能稳定重新触发。",
     "condition": "Auto-Swell",
     "range": ""
    },
    {
     "name": "Hysteresis",
     "group": "配置",
     "detail": "定义短时电平须低于平均电平多少才重新待触发。连奏误触发时调整此项。",
     "condition": "Auto-Swell",
     "range": ""
    },
    {
     "name": "Taper",
     "group": "配置",
     "detail": "改变踏板行程与响度的关系。Linear 为线性，Log 系列表现不同电位器，S-Taper 适合渐强。",
     "condition": "",
     "range": "Linear、Log 30A/20A/15A/10A/5A、S-Taper"
    },
    {
     "name": "Input Select",
     "group": "配置",
     "detail": "Stereo 保留左右；Left Only 或 Right Only 只取所需一边。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Pan Left",
     "group": "配置",
     "detail": "设定左路在输出中的位置，可与右路一起收窄立体声。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Pan Right",
     "group": "配置",
     "detail": "独立设定右路声像，两路互换可以翻转声场。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Balance",
     "group": "配置",
     "detail": "调节左右总平衡。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass Mode",
     "group": "配置",
     "detail": "决定旁通时直通还是静音，适合设置静音琴或切换并联分支。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Bypass",
     "group": "配置",
     "detail": "可由脚钉或控制器切换当前块。",
     "condition": "",
     "range": ""
    },
    {
     "name": "Output Level",
     "group": "配置",
     "detail": "设置最终输出电平，独立于表情踏板控制的 Volume。",
     "condition": "",
     "range": ""
    }
   ],
   "works": [],
   "sources": [
    {
     "title": "Fractal Blocks Guide · 印刷页 109",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=110"
    },
    {
     "title": "Axe-Fx III 固件包 · 累积发行说明",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    }
   ]
  }
 ]
});
