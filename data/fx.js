window.ATLAS_PARTS.push({
 "blocks": [
  {
   "id": "delay",
   "name": "Delay",
   "zh": "延时",
   "category": "time",
   "intro": "先决定回声的节奏，再决定它如何失真、变暗和移动。Axe-Fx III 单路延时时间最长 16 秒；Dual Delay 可分别设定两侧时间，Mono Tape 则模拟两颗回放磁头。",
   "models": [
    {
     "name": "Digital Mono",
     "prototype": "Fractal 延时算法",
     "tone": "单条清楚的回声留在同一位置，适合测准拍点。",
     "styles": "放克、乡村",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Digital Stereo",
     "prototype": "Fractal 延时算法",
     "tone": "左右声道保留独立空间，适合先有立体声合唱的信号。",
     "styles": "流行、后摇",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Analog Mono",
     "prototype": "Fractal 延时算法",
     "tone": "重叠的回声边缘柔和，短延时可让独奏变厚。",
     "styles": "蓝调、车库摇滚",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Analog Stereo",
     "prototype": "Fractal 延时算法",
     "tone": "保留模拟式柔和尾音，又能把节奏让给两侧。",
     "styles": "氛围流行、独立",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Mono Tape",
     "prototype": "双磁头磁带回声架构",
     "tone": "调 Motor Speed 时连带改变运行中的音高，长音能清楚听到滑动。",
     "styles": "Dub、迷幻",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Stereo Tape",
     "prototype": "Fractal 延时算法",
     "tone": "磁带式染色与立体声声像结合，适合在主唱两边铺底。",
     "styles": "梦幻流行",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Ping-Pong",
     "prototype": "Fractal 延时算法",
     "tone": "同一乐句的回声左右应答；听众用耳机或双箱时尤其明显。",
     "styles": "电子、后摇",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Dual Delay",
     "prototype": "Fractal 延时算法",
     "tone": "给左、右声部设不同节拍，再用交叉反馈形成循环。",
     "styles": "前卫、数学摇滚",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Reverse Delay",
     "prototype": "Fractal 延时算法",
     "tone": "分段倒放能让拨弦的强起音移到片段末端；Mix 全湿便于听清接缝。",
     "styles": "迷幻、实验",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Sweep Delay",
     "prototype": "Fractal 延时算法",
     "tone": "带滤波运动的回声让长音持续变色。",
     "styles": "电子、迷幻",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Ducking Delay",
     "prototype": "Fractal 延时算法",
     "tone": "演奏时回声压低，留白时才浮出，不容易淹没快速主奏。",
     "styles": "流行独奏",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Vintage Digital",
     "prototype": "Fractal 延时算法",
     "tone": "用位深退化获得低电平毛边，在较长的重复中格外明显。",
     "styles": "Lo-fi、合成器流行",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "2290 w/ Modulation",
     "prototype": "TC Electronic 2290 数字延时",
     "tone": "清楚的拍点上带小幅摆动，适合明亮的机架主奏。",
     "styles": "八十年代流行、摇滚",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Ambient Stereo",
     "prototype": "Fractal 延时算法",
     "tone": "宽声场中的重复逐渐融到一起，适合与干声保持明显前后层次。",
     "styles": "氛围、后摇",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Deluxe Mind Guy",
     "prototype": "Electro-Harmonix Deluxe Memory Man 家族",
     "tone": "有轻微音高摆动的模拟尾音，用短反馈可听清每次触弦。",
     "styles": "独立、另类",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Mono BBD",
     "prototype": "BBD 桶链延时",
     "tone": "带宽受限的桶链式回声。用小节奏句可听到重复逐次向后退。",
     "styles": "布鲁斯、复古",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Stereo BBD",
     "prototype": "立体声 BBD 桶链延时",
     "tone": "桶链式频响放到双声道，适合既要温暖又要宽度的尾音。",
     "styles": "复古流行",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Lo-Fi Tape",
     "prototype": "Fractal 延时算法",
     "tone": "刻意磨损的磁带感使重复显得粗糙；少量湿声就会留下年代感。",
     "styles": "Lo-fi、车库",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Stereo Mind Guy",
     "prototype": "立体声扩展的 Deluxe Memory Man 风格",
     "tone": "在双侧铺开 Memory Man 风格的回声，适合慢速分解和弦。",
     "styles": "独立、梦幻流行",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Diffused Delay",
     "prototype": "Fractal 延时算法",
     "tone": "散开的重复趋向混响，适合用作延时与空间声之间的过渡。",
     "styles": "氛围、配乐",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Graphite Copy Delay",
     "prototype": "MXR Carbon Copy",
     "tone": "温厚的暗回声适合和有咬劲的干声叠在一起。",
     "styles": "布鲁斯、摇滚",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Worn Tape",
     "prototype": "Fractal 延时算法",
     "tone": "削去回声两端的清晰度，留下旧磁带的窄带轮廓。",
     "styles": "Dub、Lo-fi",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Zephyr",
     "prototype": "Fractal 原创",
     "tone": "扩散与慢调制让回声尾端起伏；可先把 Mix 调高听扩散器。",
     "styles": "氛围",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "DM-Two Delay",
     "prototype": "BOSS DM-2",
     "tone": "模拟踏板式回声，反馈较少时容易和干声粘合。",
     "styles": "复古摇滚、乡村",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Stereo Trem Delay",
     "prototype": "Fractal 延时算法",
     "tone": "重复声自身断续起伏，干声维持原来的动态。",
     "styles": "独立、电子",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Wandering Delays",
     "prototype": "Fractal 延时算法",
     "tone": "慢速自动摇像让回声在空间中游动。",
     "styles": "氛围、后摇",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Pan Delay",
     "prototype": "Fractal 延时算法",
     "tone": "比 Wandering 的摇像更活跃，短句能突出左右运动。",
     "styles": "电子、放克",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Dual Head Tape",
     "prototype": "多磁头磁带回声",
     "tone": "两颗回放头同时发声；调第二头时间比例能听出交错的回声。",
     "styles": "Dub、摇滚",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Surround Delay",
     "prototype": "Fractal 延时算法",
     "tone": "每次重复都转向另一声像位置；Rotation 决定步幅和方向。",
     "styles": "立体声配乐",
     "group": "数字与模拟延时",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "型号",
     "detail": "切换模型并载入相应初值。更改前可把当前调法复制到另一 Channel，以便同音量比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "name": "Time",
     "group": "Config · 时间与反馈",
     "detail": "两次重复之间的时间；在 Reverse 里也是每个倒放片段的录制时长。手动修改前把 Tempo 设为 None。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=33",
     "range": "最高 16 秒（常规延时）"
    },
    {
     "name": "Tempo",
     "group": "Config · 时间与反馈",
     "detail": "选择回声间隔的音符长度。120 BPM 下四分音符为 500 ms、附点八分音符为 375 ms。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=33"
    },
    {
     "name": "Master Feedback",
     "group": "Config · 时间与反馈",
     "detail": "同时缩放各路反馈。超过 100% 是对当前各反馈值再放大，可能从渐弱转为渐强。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=33",
     "range": "0–200%"
    },
    {
     "name": "Master Time",
     "group": "Config · 时间与反馈",
     "detail": "同时按比例缩放各路时间，保留左右及各磁头之间的节奏关系。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=33",
     "range": "25–400%"
    },
    {
     "name": "Feedback",
     "group": "Config · 时间与反馈",
     "detail": "决定已有的回声返回输入的强度。正负值可以有相似的持续度，负值每次回送反相。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=33"
    },
    {
     "name": "Echo Pan",
     "group": "Config · 时间与反馈",
     "detail": "只移动湿回声的位置，适合让原音居中、短回声偏向一边。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=33"
    },
    {
     "name": "Repeat Stack/Hold",
     "group": "Config · 时间与反馈",
     "detail": "Hold 冻结当前重复并关掉新输入。Stack 保持循环并继续录入新弹的音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=33"
    },
    {
     "name": "Stack Feedback",
     "group": "Config · 时间与反馈",
     "detail": "在 Stack 状态决定旧素材多久淡去。100% 保持已有素材，低些可避免层层堆积。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=33"
    },
    {
     "name": "Hold Feedback",
     "group": "Config · 时间与反馈",
     "detail": "在 Hold 状态控制冻结段的衰减，100% 能持续重复，较低值会自然退场。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=33"
    },
    {
     "name": "Drive",
     "group": "Config · 时间与反馈",
     "detail": "增加延时路径的饱和，反馈较多时每一圈累积，先用较低输出电平比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=33"
    },
    {
     "name": "Compander",
     "group": "Advanced · 染色",
     "detail": "启用输入压缩、输出扩展的组合；长音末尾容易听到模拟延时特有的呼吸感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=34",
     "condition": "提供压扩器的延时类型"
    },
    {
     "name": "Compander Time",
     "group": "Advanced · 染色",
     "detail": "决定压扩器追随包络的速度，缩短更贴近每次拨弦，延长会平滑电平变化。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=34"
    },
    {
     "name": "Compander Threshold",
     "group": "Advanced · 染色",
     "detail": "决定弱音衰减到什么程度时压扩才明显；用轻弹和渐弱长音比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=34"
    },
    {
     "name": "Bit Reduction",
     "group": "Advanced · 染色",
     "detail": "数值代表从 24 位减掉的位数；设为 8 得到 16 位，继续增加会听到尾音的量化颗粒。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=34"
    },
    {
     "name": "Right Post Delay",
     "group": "Advanced · 染色",
     "detail": "只延后右侧湿声，让单声道回声展开；长值会形成第二次可辨拍点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=34",
     "range": "0–100 ms"
    },
    {
     "name": "Spread",
     "group": "Advanced · 染色",
     "detail": "缩放各路声像。有单声道干声时可逐步拉开湿回声的位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=34"
    },
    {
     "name": "L/R Time Ratio",
     "group": "Stereo · 左右声道",
     "detail": "右侧时间占左侧的百分比；75% 形成 3 对 4 的节奏，接近 100% 时更像扩宽。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=34",
     "condition": "立体声类型；Rotation 只在 Surround Delay"
    },
    {
     "name": "Spread (Width)",
     "group": "Stereo · 左右声道",
     "detail": "100% 两路左右分开，0% 都在中央，−100% 交换声道。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=34",
     "condition": "立体声类型；Rotation 只在 Surround Delay"
    },
    {
     "name": "Feedback L",
     "group": "Stereo · 左右声道",
     "detail": "调整左边回声的重复强度。把一边减小便可让立体声尾音逐渐偏向另一侧。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=34",
     "condition": "立体声类型；Rotation 只在 Surround Delay"
    },
    {
     "name": "Feedback R",
     "group": "Stereo · 左右声道",
     "detail": "调整右边反馈。更改时间比时系统会自动补偿，随后仍可手动覆盖。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=34",
     "condition": "立体声类型；Rotation 只在 Surround Delay"
    },
    {
     "name": "Rotation",
     "group": "Stereo · 左右声道",
     "detail": "每次重复继续转动的角度；改成负值反转移动方向。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=34",
     "condition": "立体声类型；Rotation 只在 Surround Delay",
     "appliesTo": [
      "Surround Delay"
     ]
    },
    {
     "name": "Time L",
     "group": "Dual Delay · 双延时",
     "detail": "左声部的独立延时时间，改变这一侧的节奏位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Dual Delay",
     "appliesTo": [
      "Dual Delay"
     ]
    },
    {
     "name": "Tempo L",
     "group": "Dual Delay · 双延时",
     "detail": "左声部的独立拍值；设 None 后改用毫秒。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Dual Delay",
     "appliesTo": [
      "Dual Delay"
     ]
    },
    {
     "name": "Level L",
     "group": "Dual Delay · 双延时",
     "detail": "左声部的输出强度，和另一路配平。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Dual Delay",
     "appliesTo": [
      "Dual Delay"
     ]
    },
    {
     "name": "Pan L",
     "group": "Dual Delay · 双延时",
     "detail": "左声部的在立体声输出中的位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Dual Delay",
     "appliesTo": [
      "Dual Delay"
     ]
    },
    {
     "name": "Time R",
     "group": "Dual Delay · 双延时",
     "detail": "右声部的独立延时时间，改变这一侧的节奏位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Dual Delay",
     "appliesTo": [
      "Dual Delay"
     ]
    },
    {
     "name": "Tempo R",
     "group": "Dual Delay · 双延时",
     "detail": "右声部的独立拍值；设 None 后改用毫秒。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Dual Delay",
     "appliesTo": [
      "Dual Delay"
     ]
    },
    {
     "name": "Level R",
     "group": "Dual Delay · 双延时",
     "detail": "右声部的输出强度，和另一路配平。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Dual Delay",
     "appliesTo": [
      "Dual Delay"
     ]
    },
    {
     "name": "Pan R",
     "group": "Dual Delay · 双延时",
     "detail": "右声部的在立体声输出中的位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Dual Delay",
     "appliesTo": [
      "Dual Delay"
     ]
    },
    {
     "name": "Feedback L→L",
     "group": "Dual Delay · 反馈矩阵",
     "detail": "L 路输出返回 L 路输入的量。控制同侧重复。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Dual Delay",
     "appliesTo": [
      "Dual Delay"
     ]
    },
    {
     "name": "Feedback R→R",
     "group": "Dual Delay · 反馈矩阵",
     "detail": "R 路输出返回 R 路输入的量。控制同侧重复。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Dual Delay",
     "appliesTo": [
      "Dual Delay"
     ]
    },
    {
     "name": "Feedback L→R",
     "group": "Dual Delay · 反馈矩阵",
     "detail": "L 路输出返回 R 路输入的量。增加跨声道应答，注意与反向反馈叠加。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Dual Delay",
     "appliesTo": [
      "Dual Delay"
     ]
    },
    {
     "name": "Feedback R→L",
     "group": "Dual Delay · 反馈矩阵",
     "detail": "R 路输出返回 L 路输入的量。增加跨声道应答，注意与反向反馈叠加。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Dual Delay",
     "appliesTo": [
      "Dual Delay"
     ]
    },
    {
     "name": "Start Freq",
     "group": "Sweep · 滤波运动",
     "detail": "设置扫频的一个端点。缩窄两个端点的距离能减少音色摆幅。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Sweep Delay",
     "appliesTo": [
      "Sweep Delay"
     ]
    },
    {
     "name": "Stop Freq",
     "group": "Sweep · 滤波运动",
     "detail": "设置另一端点。和 Start Freq 一起决定滤波器覆盖的音域。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Sweep Delay",
     "appliesTo": [
      "Sweep Delay"
     ]
    },
    {
     "name": "Resonance",
     "group": "Sweep · 滤波运动",
     "detail": "调高会突出截止点附近的峰值，使回声带更强的元音感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Sweep Delay",
     "appliesTo": [
      "Sweep Delay"
     ]
    },
    {
     "name": "Filter Type",
     "group": "Sweep · 滤波运动",
     "detail": "低通聚焦低频，带通突出一段中频，高通留下较亮的细节。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Sweep Delay",
     "appliesTo": [
      "Sweep Delay"
     ]
    },
    {
     "name": "Sweep Type",
     "group": "Sweep · 滤波运动",
     "detail": "选择驱动滤波的波形，决定滤波器如何来回移动。 设备波形表含 Sine、Triangle、Square、Saw Up、Saw Down、Random、Log、Exponential、Trapezoid、Astable；可选项取决于当前算法。 调制延时时间时，瞬时音高变化取决于波形斜率；三角波会带来两档相反的音高偏移。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Sweep Delay",
     "appliesTo": [
      "Sweep Delay"
     ]
    },
    {
     "name": "Sweep Rate",
     "group": "Sweep · 滤波运动",
     "detail": "决定扫滤频率；可使用独立于延时拍点的慢速扫动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Sweep Delay",
     "appliesTo": [
      "Sweep Delay"
     ]
    },
    {
     "name": "Sweep Tempo",
     "group": "Sweep · 滤波运动",
     "detail": "选择滤波扫动的同步拍值，可与回声节奏形成复合运动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Sweep Delay",
     "appliesTo": [
      "Sweep Delay"
     ]
    },
    {
     "name": "Sweep Phase",
     "group": "Sweep · 滤波运动",
     "detail": "改变左右扫滤之间的相位，增大能听见滤波在两侧错开。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=35",
     "condition": "Sweep Delay",
     "appliesTo": [
      "Sweep Delay"
     ]
    },
    {
     "name": "Motor Speed",
     "group": "Tape · 双磁头",
     "detail": "改变虚拟带速。1 为原速，运行时推高会让现有回声先滑高并缩短间隔。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=36",
     "condition": "Mono Tape 家族",
     "range": "0.5–2.0 倍",
     "appliesTo": [
      "Mono Tape",
      "Lo-Fi Tape",
      "Dual Head Tape"
     ]
    },
    {
     "name": "Head 1 Time",
     "group": "Tape · 双磁头",
     "detail": "用录音至第一回放头的间隔设定基础时间，实际到达时间还受 Motor Speed 影响。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=36",
     "condition": "Mono Tape 家族",
     "appliesTo": [
      "Mono Tape",
      "Lo-Fi Tape",
      "Dual Head Tape"
     ]
    },
    {
     "name": "Head 1 Tempo",
     "group": "Tape · 双磁头",
     "detail": "让第一磁头间隔跟随系统节拍。选 None 才能按毫秒设置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=36",
     "condition": "Mono Tape 家族",
     "appliesTo": [
      "Mono Tape",
      "Lo-Fi Tape",
      "Dual Head Tape"
     ]
    },
    {
     "name": "Head 2 Ratio",
     "group": "Tape · 双磁头",
     "detail": "第二磁头相对第一磁头的位置。50% 在主拍中间再敲一次，接近 100% 使两下几乎重合。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=36",
     "condition": "Mono Tape 家族",
     "range": "0–100%",
     "appliesTo": [
      "Mono Tape",
      "Lo-Fi Tape",
      "Dual Head Tape"
     ]
    },
    {
     "name": "Head 1 Level",
     "group": "Tape · 双磁头",
     "detail": "第 1 颗回放头的输出量，可静音单头辨别每组拍点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=36",
     "condition": "Mono Tape 家族",
     "appliesTo": [
      "Mono Tape",
      "Lo-Fi Tape",
      "Dual Head Tape"
     ]
    },
    {
     "name": "Head 1 Pan",
     "group": "Tape · 双磁头",
     "detail": "第 1 颗回放头的回放声像，左右分放可分辨两头。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=36",
     "condition": "Mono Tape 家族",
     "appliesTo": [
      "Mono Tape",
      "Lo-Fi Tape",
      "Dual Head Tape"
     ]
    },
    {
     "name": "Head 1 Feedback",
     "group": "Tape · 双磁头",
     "detail": "第 1 颗回放头的送回录音头的强度。两头会相互叠加，增加前留意总反馈。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=36",
     "condition": "Mono Tape 家族",
     "appliesTo": [
      "Mono Tape",
      "Lo-Fi Tape",
      "Dual Head Tape"
     ]
    },
    {
     "name": "Head 2 Level",
     "group": "Tape · 双磁头",
     "detail": "第 2 颗回放头的输出量，可静音单头辨别每组拍点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=36",
     "condition": "Mono Tape 家族",
     "appliesTo": [
      "Mono Tape",
      "Lo-Fi Tape",
      "Dual Head Tape"
     ]
    },
    {
     "name": "Head 2 Pan",
     "group": "Tape · 双磁头",
     "detail": "第 2 颗回放头的回放声像，左右分放可分辨两头。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=36",
     "condition": "Mono Tape 家族",
     "appliesTo": [
      "Mono Tape",
      "Lo-Fi Tape",
      "Dual Head Tape"
     ]
    },
    {
     "name": "Head 2 Feedback",
     "group": "Tape · 双磁头",
     "detail": "第 2 颗回放头的送回录音头的强度。两头会相互叠加，增加前留意总反馈。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=36",
     "condition": "Mono Tape 家族",
     "appliesTo": [
      "Mono Tape",
      "Lo-Fi Tape",
      "Dual Head Tape"
     ]
    },
    {
     "name": "Run",
     "group": "Reverse · 倒放",
     "detail": "开关反向回放，关闭时仍在后台录制。适合由脚踏控制乐句何时出现。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=37",
     "condition": "Reverse Delay",
     "appliesTo": [
      "Reverse Delay"
     ]
    },
    {
     "name": "Trigger Restart",
     "group": "Reverse · 倒放",
     "detail": "Run 打开时同时重启录制窗口，让倒放段与脚踩或新乐句对齐。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=37",
     "condition": "Reverse Delay",
     "appliesTo": [
      "Reverse Delay"
     ]
    },
    {
     "name": "Crossfade Time",
     "group": "Reverse · 倒放",
     "detail": "延长相邻片段的重叠，衔接更平滑；缩短能保留更明显的分段。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=37",
     "condition": "Reverse Delay",
     "appliesTo": [
      "Reverse Delay"
     ]
    },
    {
     "name": "Low Cut",
     "group": "湿声 EQ",
     "detail": "调高高通截止，让低音声部从尾音或调制声里退出来，保留干声低频支点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=37"
    },
    {
     "name": "High Cut",
     "group": "湿声 EQ",
     "detail": "调低低通截止，减少处理声中的拨弦噪声及尖锐泛音，使效果听起来更远。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=37"
    },
    {
     "name": "Low Cut Slope",
     "group": "湿声 EQ",
     "detail": "决定低切截止以下每个倍频程的衰减速度。斜率越陡，低频边界越明确。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=37"
    },
    {
     "name": "High Cut Slope",
     "group": "湿声 EQ",
     "detail": "决定高切截止以上的衰减速度。浅斜率保留高频的渐变，陡斜率更容易做窄带音色。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=37"
    },
    {
     "name": "Q",
     "group": "湿声 EQ",
     "detail": "控制两个截止点的共振；斜率超过一阶（6 dB/oct）时生效。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=37"
    },
    {
     "name": "Freq 1",
     "group": "EQ · 第 1 带",
     "detail": "选择等化带中心；可对准回声里与干声冲突的频率。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=37",
     "range": "20 Hz–2 kHz"
    },
    {
     "name": "Q 1",
     "group": "EQ · 第 1 带",
     "detail": "带宽选择；高 Q 集中在窄带，低 Q 塑造宽缓色彩。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=37"
    },
    {
     "name": "Gain 1",
     "group": "EQ · 第 1 带",
     "detail": "正值提升，负值削减该中心频段。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=37"
    },
    {
     "name": "Freq 2",
     "group": "EQ · 第 2 带",
     "detail": "选择等化带中心；可对准回声里与干声冲突的频率。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=37",
     "range": "100 Hz–10 kHz"
    },
    {
     "name": "Q 2",
     "group": "EQ · 第 2 带",
     "detail": "带宽选择；高 Q 集中在窄带，低 Q 塑造宽缓色彩。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=37"
    },
    {
     "name": "Gain 2",
     "group": "EQ · 第 2 带",
     "detail": "正值提升，负值削减该中心频段。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=37"
    },
    {
     "name": "LFO Depth Range",
     "group": "Modulation · 延时调制",
     "detail": "为前两个 LFO 选择浅或深的延时时间摆幅；需要显著失谐时再切换到高档。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "Phase Reverse",
     "group": "Modulation · 延时调制",
     "detail": "把左、右或两侧湿输出反相。与原音或并联信号混合时音色和单声道兼容性会改变。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 1 Type",
     "group": "Modulation · LFO 1",
     "detail": "选择波形。正弦的拐点圆滑，三角形以较均匀的速度往返，方波会在两端切换。 设备波形表含 Sine、Triangle、Square、Saw Up、Saw Down、Random、Log、Exponential、Trapezoid、Astable；可选项取决于当前算法。 调制延时时间时，瞬时音高变化取决于波形斜率；三角波会带来两档相反的音高偏移。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 1 Rate",
     "group": "Modulation · LFO 1",
     "detail": "控制调制重复速度；有 Tempo 时先选 None，才能手动改变速度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 1 Tempo",
     "group": "Modulation · LFO 1",
     "detail": "以音符时值同步到当前 BPM。选 None 可自由设定 Hz。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 1 Depth",
     "group": "Modulation · LFO 1",
     "detail": "设置目标参数围绕中心摆动的幅度。先把速度放慢，较容易听出两端的极值。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 1 Phase",
     "group": "Modulation · LFO 1",
     "detail": "设置各声部之间的调制相位差，同相较集中，错开后声场更活动。 Random 波形没有固定的相位对齐关系。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 1 Target",
     "group": "Modulation · LFO 1",
     "detail": "选择左、右或两个延时线。单声道只使用左线；专用磁带算法没有此项。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38",
     "condition": "具有目标选择的非磁带算法；Tape Delay 不显示"
    },
    {
     "name": "LFO 2 Type",
     "group": "Modulation · LFO 2",
     "detail": "选择波形。正弦的拐点圆滑，三角形以较均匀的速度往返，方波会在两端切换。 设备波形表含 Sine、Triangle、Square、Saw Up、Saw Down、Random、Log、Exponential、Trapezoid、Astable；可选项取决于当前算法。 调制延时时间时，瞬时音高变化取决于波形斜率；三角波会带来两档相反的音高偏移。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 2 Rate",
     "group": "Modulation · LFO 2",
     "detail": "控制调制重复速度；有 Tempo 时先选 None，才能手动改变速度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 2 Tempo",
     "group": "Modulation · LFO 2",
     "detail": "以音符时值同步到当前 BPM。选 None 可自由设定 Hz。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 2 Depth",
     "group": "Modulation · LFO 2",
     "detail": "设置目标参数围绕中心摆动的幅度。先把速度放慢，较容易听出两端的极值。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 2 Phase",
     "group": "Modulation · LFO 2",
     "detail": "设置各声部之间的调制相位差，同相较集中，错开后声场更活动。 Random 波形没有固定的相位对齐关系。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 2 Target",
     "group": "Modulation · LFO 2",
     "detail": "选择左、右或两个延时线。单声道只使用左线；专用磁带算法没有此项。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38",
     "condition": "具有目标选择的非磁带算法；Tape Delay 不显示"
    },
    {
     "name": "LFO 3 Type",
     "group": "Modulation · LFO 3",
     "detail": "选择波形。正弦的拐点圆滑，三角形以较均匀的速度往返，方波会在两端切换。 设备波形表含 Sine、Triangle、Square、Saw Up、Saw Down、Random、Log、Exponential、Trapezoid、Astable；可选项取决于当前算法。 调制延时时间时，瞬时音高变化取决于波形斜率；三角波会带来两档相反的音高偏移。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 3 Rate",
     "group": "Modulation · LFO 3",
     "detail": "控制调制重复速度；有 Tempo 时先选 None，才能手动改变速度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 3 Tempo",
     "group": "Modulation · LFO 3",
     "detail": "以音符时值同步到当前 BPM。选 None 可自由设定 Hz。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 3 Depth",
     "group": "Modulation · LFO 3",
     "detail": "设置目标参数围绕中心摆动的幅度。先把速度放慢，较容易听出两端的极值。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 3 Phase",
     "group": "Modulation · LFO 3",
     "detail": "设置各声部之间的调制相位差，同相较集中，错开后声场更活动。 Random 波形没有固定的相位对齐关系。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO 3 Target",
     "group": "Modulation · LFO 3",
     "detail": "选择无、音量、声像或宽度；用于只调制湿声的颤音和自动摇像。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38",
     "condition": "LFO 3；Level / Pan / Spread 等可用目标随算法"
    },
    {
     "name": "Ducker Attenuation",
     "group": "Ducker · 演奏避让",
     "detail": "决定拨弦超过门限时，湿声让出多少电平；0 dB 关闭避让。增大后，尾音更集中在句子间隙。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "Ducker Threshold",
     "group": "Ducker · 演奏避让",
     "detail": "输入超过此电平才开始衰减。可从低值向上调，直到轻弹保留效果、重弹才触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "Ducker Release",
     "group": "Ducker · 演奏避让",
     "detail": "输入回落后恢复湿声的时间。短释放容易听清第一道回声，长释放更像渐渐浮起的背景。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "Diffusion Mix",
     "group": "Diffuser · 扩散",
     "detail": "选择输入或回声中扩散声的比例。增加后，单个回声边缘变软，更接近混响。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "Diffusion Time",
     "group": "Diffuser · 扩散",
     "detail": "调节扩散网络的时间尺度；短时更紧凑，延长后瞬态会被摊到更长的时间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "Dry Diffusion",
     "group": "Diffuser · 扩散",
     "detail": "为原音路径叠入扩散，可在清晰回声到来之前铺一层短空间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO Rate",
     "group": "Diffuser · 扩散",
     "detail": "扩散器自身调制速度，与调制延时时间的 LFO 独立。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "LFO Depth",
     "group": "Diffuser · 扩散",
     "detail": "扩散器调制深度；从 0 增加，听回声边缘由静止转为柔和晃动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=38"
    },
    {
     "name": "Mix",
     "group": "Mix · 输入输出",
     "detail": "将原音与处理声混合。仅听湿声便于找反馈、失谐或尾音中的问题，调好后再带回原音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Level",
     "group": "Mix · 输入输出",
     "detail": "调节整个模块的输出电平。用同一乐句反复切换旁通，匹配效果开关时的感知响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Balance",
     "group": "Mix · 输入输出",
     "detail": "向一侧调节时衰减对侧的整体输出，干声和湿声都会跟随。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass",
     "group": "Mix · 输入输出",
     "detail": "切换模块的启用状态，可用 Modifier 或脚控开关触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix · 输入输出",
     "detail": "选择旁通时声音怎样通过。Thru 直通；在支持的时间类模块中，串联选 Mute FX In 可保留干声及残响，并联选 Mute In 可保留支路的尾音。具体选项随机型及模块。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Global Mix",
     "group": "Mix · 输入输出",
     "detail": "决定是否接受 Setup → Global 的 Effects Mix 偏移，方便在不同场地一起增加或减少所选效果量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Input Gain",
     "group": "Mix · 输入输出",
     "detail": "控制送入效果部分的电平；干声保持原电平。可用踏板控制进入尾音的新音符。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Kill Dry",
     "group": "Mix · 输入输出",
     "detail": "去除模块输出中的干声。接并联回路时可留下 Mix 作为效果返回量，避免两条干声叠加。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    }
   ],
   "sources": [
    {
     "title": "Fractal Audio Blocks Guide · 2026.11 · 印刷页 31",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=32"
    },
    {
     "title": "官方波形、占空比与相位对照 · 印刷页 111",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=112"
    }
   ],
   "works": [
    {
     "title": "Neal Schon · Gift of Tone 现场预设",
     "detail": "Fractal 与艺人发布的四场景预设。第二只表情踏板一起调 Delay 与 Reverb；可下载后看他如何留出独奏的空间。",
     "url": "https://www.fractalaudio.com/gift-of-tone/"
    }
   ]
  },
  {
   "id": "megatap",
   "name": "Megatap Delay",
   "zh": "多抽头纹理延时",
   "category": "time",
   "intro": "可在最长 4 秒内安排 1–128 个回声抽头，用曲线统一决定它们何时出现、多响、在哪一侧。轻敲一根闷弦最容易判断节奏图形。",
   "models": [
    {
     "name": "Bounce",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "试听逐次弹跳般的重复，重点比较前后两次拍点的间距。",
     "styles": "电子、配乐",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block",
     "works": [
      {
       "title": "Bounce 与 Bounce Reverb · 原厂声响对照",
       "detail": "选同一通道的两个副本，以一记闷弦对比离散弹跳与连续空间。型号索引可核对这两个起点。",
       "url": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
      }
     ]
    },
    {
     "name": "Bounce Reverb",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "弹跳的拍点铺成一层空间声；可调末次抽头时间让弹跳更长。",
     "styles": "氛围",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block",
     "works": [
      {
       "title": "Bounce 与 Bounce Reverb · 原厂声响对照",
       "detail": "选同一通道的两个副本，以一记闷弦对比离散弹跳与连续空间。型号索引可核对这两个起点。",
       "url": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
      }
     ]
    },
    {
     "name": "Brute Force Reverb",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "用密集抽头构成残响；单击闷音可分辨短促的反射颗粒。",
     "styles": "实验、打击乐",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Creaky",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "以短促的拨弦测试不规则的纹理；可将 Time Randomize 逐步归零听差别。",
     "styles": "拟音、实验",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Deceptions",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "让单个持续音经由不规则抽头延展；改变包络曲线观察错落感。",
     "styles": "电子、配乐",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Diffused Ping-Pong Echo",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "左右应答的回声边缘较软，抽头不易突兀地抢拍。",
     "styles": "后摇",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Diffusion Swirl",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "适合把拨弦推成涌动的声团，先听全湿再退回少量。",
     "styles": "氛围、配乐",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Echo Room",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "调整末次抽头与预延时，可以用短音分辨房间尺度与远近。",
     "styles": "流行、配乐",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Gated Reverb",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "适合刻画突然收尾的空间；可在短促强拍上试听包络边界。",
     "styles": "八十年代流行",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Late Bloomer",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "以延迟浮现的尾音填补乐句后的空白；可调整输入包络。",
     "styles": "氛围、后摇",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Lazer Zaps",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "在短脉冲上试听密集回声形成的扫动，适合单音点缀。",
     "styles": "电子、拟音",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Megaverb",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "致密反射压成持续背景，适合在延音后听尾部的纹理。",
     "styles": "配乐、后摇",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Motion Echoes",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "尝试将两个音交替演奏，留意抽头沿声场移动。",
     "styles": "电子、流行",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Ping-Pong Echo Verb",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "左右移动的边缘仍在，重复之间以较绵密的背景衔接。",
     "styles": "后摇、氛围",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Reverb Pre-Swell",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "在和弦前沿留出渐强的空间；连奏比密集扫弦更容易听清。",
     "styles": "氛围",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Reverse Reverb Echo",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "用短击比较由弱到强的反射轮廓；这是抽头构成的倒吸感。",
     "styles": "迷幻、后摇",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Serpentine Swells",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "让音量渐强与声像移动叠在一起，适合耳机中的宽声场。",
     "styles": "氛围、配乐",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Staccato Spread",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "用断奏把连续抽头听成分离的左右节奏点。",
     "styles": "放克、数学摇滚",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Tank Taps",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "以较低混合量配单音，可试听一串分离反射的金属感。",
     "styles": "实验、冲浪",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Tap Verb Grit",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "把颗粒清楚的回声作为粗糙空间底纹，适合短促独奏。",
     "styles": "车库、Lo-fi",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Tap Verb Plush",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "把密集抽头调到围住干声，适合平滑的和弦垫底。",
     "styles": "流行、氛围",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    },
    {
     "name": "Take Five",
     "prototype": "Fractal Megatap 多抽头算法",
     "tone": "按曲目拍号演奏短句，再用 Graph 对照抽头重音与小节的关系。",
     "styles": "爵士、复合拍",
     "group": "抽头分布预设",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "型号",
     "detail": "切换模型并载入相应初值。更改前可把当前调法复制到另一 Channel，以便同音量比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=58"
    },
    {
     "name": "Master Level",
     "group": "Config · 抽头",
     "detail": "调节全部抽头输出电平，保持每个抽头的相对强弱。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=58"
    },
    {
     "name": "Delay Time",
     "group": "Config · 抽头",
     "detail": "决定最后一个抽头的位置。保持数量不变而延长总时间，回声之间会更疏。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=58",
     "range": "最长 4 秒"
    },
    {
     "name": "Number of Taps",
     "group": "Config · 抽头",
     "detail": "决定要把多少个回声分布到这段时间。少量时像离散拍点，大量时趋近混响。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=58",
     "range": "1–128"
    },
    {
     "name": "Predelay",
     "group": "Config · 抽头",
     "detail": "整体推迟整幅回声图案；适合让干声先有清晰起音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=58",
     "range": "最高 1 秒"
    },
    {
     "name": "Feedback",
     "group": "Config · 抽头",
     "detail": "把某一抽头送回输入，增加后整个图案会继续重复。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=58"
    },
    {
     "name": "Feedback Tap",
     "group": "Config · 抽头",
     "detail": "选择从第几抽头回送。取较早的抽头能在原图案尚未结束时叠出新一轮。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=58"
    },
    {
     "name": "Low Cut",
     "group": "湿声 EQ",
     "detail": "调高高通截止，让低音声部从尾音或调制声里退出来，保留干声低频支点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=58"
    },
    {
     "name": "High Cut",
     "group": "湿声 EQ",
     "detail": "调低低通截止，减少处理声中的拨弦噪声及尖锐泛音，使效果听起来更远。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=58"
    },
    {
     "name": "Time Shape",
     "group": "Tap Control · 分布曲线",
     "detail": "选择抽头间距沿时间怎样变化，可用 Exp/Log、Sigmoid、Cosine、Sine。不改总时长也能改变密度分布。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "Time Alpha",
     "group": "Tap Control · 分布曲线",
     "detail": "细调时间曲线；默认 Exp/Log 下 50% 等距，低于它越往后越密，高于它越往后越疏。 当 Time Shape 为 Sine 或 Cosine，Alpha 则控制曲线周期数（1–8）。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "Time Randomize",
     "group": "Tap Control · 分布曲线",
     "detail": "把各抽头从规则网格中随机挪开；少量可去掉机械感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "Amplitude Shape",
     "group": "Tap Control · 分布曲线",
     "detail": "选择随抽头序号而变化的音量包络，如渐强或渐弱。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "Amplitude Alpha",
     "group": "Tap Control · 分布曲线",
     "detail": "控制所选音量曲线的弯曲程度，改变强音集中在哪段。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "Amplitude Randomize",
     "group": "Tap Control · 分布曲线",
     "detail": "使相邻抽头的音量出现随机差别，适合做不规则反射。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "Pan Shape",
     "group": "Tap Control · 分布曲线",
     "detail": "选择抽头的声像轨迹；沿单侧、来回或保持位置会产生不同运动感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "Pan Alpha",
     "group": "Tap Control · 分布曲线",
     "detail": "改变上述轨迹的弯曲；Pan Shape 为 Constant 时直接控制固定声像。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "Stereo Spread",
     "group": "Tap Control · 分布曲线",
     "detail": "重新分布部分抽头的立体声位置。0% 完全使用 Pan 曲线，小幅偏离零也可能产生个别抵消。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "Diffusion Mix",
     "group": "Diffuser · 扩散",
     "detail": "选择输入或回声中扩散声的比例。增加后，单个回声边缘变软，更接近混响。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "Diffusion Time",
     "group": "Diffuser · 扩散",
     "detail": "调节扩散网络的时间尺度；短时更紧凑，延长后瞬态会被摊到更长的时间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "LFO Rate",
     "group": "Diffuser · 调制",
     "detail": "调节扩散器内部调制的周期，慢速可让反射缓缓游动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "LFO Depth",
     "group": "Diffuser · 调制",
     "detail": "增加扩散器的时间变化，尾部会有合唱般的漂移。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "Threshold",
     "group": "Envelope Follower · 输入包络",
     "detail": "输入超过这里的电平时包络开始打开。按琴的输出调整，让弱奏也能可靠触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "Attack Time",
     "group": "Envelope Follower · 输入包络",
     "detail": "包络打开的时间。延长可抹去拨弦起音，使进入处理器的声音像音量踏板渐强。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "Release Time",
     "group": "Envelope Follower · 输入包络",
     "detail": "演奏减弱时包络回落的时间。短值便于下一音重新起奏，长值会把相邻乐句连起来。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=59"
    },
    {
     "name": "Mix",
     "group": "Mix · 输入输出",
     "detail": "将原音与处理声混合。仅听湿声便于找反馈、失谐或尾音中的问题，调好后再带回原音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Level",
     "group": "Mix · 输入输出",
     "detail": "调节整个模块的输出电平。用同一乐句反复切换旁通，匹配效果开关时的感知响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Balance",
     "group": "Mix · 输入输出",
     "detail": "向一侧调节时衰减对侧的整体输出，干声和湿声都会跟随。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass",
     "group": "Mix · 输入输出",
     "detail": "切换模块的启用状态，可用 Modifier 或脚控开关触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix · 输入输出",
     "detail": "选择旁通时声音怎样通过。Thru 直通；在支持的时间类模块中，串联选 Mute FX In 可保留干声及残响，并联选 Mute In 可保留支路的尾音。具体选项随机型及模块。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Global Mix",
     "group": "Mix · 输入输出",
     "detail": "决定是否接受 Setup → Global 的 Effects Mix 偏移，方便在不同场地一起增加或减少所选效果量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Input Gain",
     "group": "Mix · 输入输出",
     "detail": "控制送入效果部分的电平；干声保持原电平。可用踏板控制进入尾音的新音符。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Kill Dry",
     "group": "Mix · 输入输出",
     "detail": "去除模块输出中的干声。接并联回路时可留下 Mix 作为效果返回量，避免两条干声叠加。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Input Select",
     "group": "Mix · 输入输出",
     "detail": "选左、右或 L+R 合并作为处理声源。输入已是宽立体声时，可比较合并与单侧取样。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    }
   ],
   "sources": [
    {
     "title": "Fractal Audio Blocks Guide · 2026.11 · 印刷页 57",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=58"
    },
    {
     "title": "Megatap 型号清单 · Fractal Audio Wiki",
     "url": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    }
   ],
   "works": [
    {
     "title": "Bounce 与 Bounce Reverb · 原厂声响对照",
     "detail": "选同一通道的两个副本，以一记闷弦对比离散弹跳与连续空间。型号索引可核对这两个起点。",
     "url": "https://wiki.fractalaudio.com/wiki/index.php?title=Megatap_Delay_block"
    }
   ]
  },
  {
   "id": "ten-tap",
   "name": "Ten-Tap Delay",
   "zh": "十抽头节奏延时",
   "category": "time",
   "intro": "要的是固定次数、固定重音的节奏回声时，直接安排抽头比猜 Feedback 容易。Rhythm Tap 还可用 Enter 键手敲完整的回声节奏。",
   "models": [
    {
     "name": "Ten-Tap Delay",
     "prototype": "Fractal 十抽头时序算法",
     "tone": "设定等距抽头，再以 Decay 和 Shuffle 调强弱、律动；敲一次可产生精确次数的回声。",
     "styles": "放克、节奏实验",
     "group": "节奏算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=104"
    },
    {
     "name": "Rhythm Tap Delay",
     "prototype": "Fractal 十抽头时序算法",
     "tone": "相邻抽头间距可各自编写或敲入，完整图案能继续反馈。",
     "styles": "数学摇滚、电子",
     "group": "节奏算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=104",
     "works": [
      {
       "title": "Rhythm Tap · 官方自定义节奏示例",
       "detail": "在 Learn 中用 Enter 敲入节奏，再将 Quantize 设为十六分音符，比较自由拍点和量化拍点。",
       "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105"
      }
     ]
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "型号",
     "detail": "切换模型并载入相应初值。更改前可把当前调法复制到另一 Channel，以便同音量比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=104"
    },
    {
     "name": "Mono/Stereo",
     "group": "Config · 共用",
     "detail": "选择单声道或立体声。单声道模式下每个抽头可用的最长时间加倍。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=104"
    },
    {
     "name": "Decay",
     "group": "Config · 共用",
     "detail": "控制各抽头依次衰减的速度；仍能用每一抽头的 Level 写入独立重音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=104"
    },
    {
     "name": "Spread",
     "group": "Config · 共用",
     "detail": "在立体声模式拉开左右两列回声的距离。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=104"
    },
    {
     "name": "Pan Shape",
     "group": "Config · 共用",
     "detail": "决定声像沿抽头如何移动，例如单向渐变、先升后降、正弦或固定。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=104"
    },
    {
     "name": "Pan Alpha",
     "group": "Config · 共用",
     "detail": "改变声像轨迹的变化速度；在 Constant 下直接指定位置，Sine 配高值可做左右交替。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=104"
    },
    {
     "name": "Low Cut",
     "group": "湿声 EQ",
     "detail": "调高高通截止，让低音声部从尾音或调制声里退出来，保留干声低频支点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105"
    },
    {
     "name": "High Cut",
     "group": "湿声 EQ",
     "detail": "调低低通截止，减少处理声中的拨弦噪声及尖锐泛音，使效果听起来更远。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105"
    },
    {
     "name": "Delay Time",
     "group": "Ten-Tap · 等距",
     "detail": "设相邻抽头间隔，以毫秒控制。设置 Delay Tempo 后由 BPM 接管。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=104",
     "condition": "Ten-Tap Delay",
     "appliesTo": [
      "Ten-Tap Delay"
     ]
    },
    {
     "name": "Delay Tempo",
     "group": "Ten-Tap · 等距",
     "detail": "按音符时值计算抽头间隔；None 恢复自由时间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=104",
     "condition": "Ten-Tap Delay",
     "appliesTo": [
      "Ten-Tap Delay"
     ]
    },
    {
     "name": "Number of Taps",
     "group": "Ten-Tap · 等距",
     "detail": "直接决定发声的次数，用于准确补足某段节奏的空位。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=104",
     "condition": "Ten-Tap Delay",
     "range": "1–10",
     "appliesTo": [
      "Ten-Tap Delay"
     ]
    },
    {
     "name": "Shuffle",
     "group": "Ten-Tap · 等距",
     "detail": "给奇数抽头增加时间偏移，使平均的重复变得有摇摆感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=104",
     "condition": "Ten-Tap Delay",
     "appliesTo": [
      "Ten-Tap Delay"
     ]
    },
    {
     "name": "Ratio",
     "group": "Ten-Tap · 等距",
     "detail": "在立体声模式设左侧时间相对右侧的比例，制造复合拍型。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=104",
     "condition": "Ten-Tap Delay",
     "appliesTo": [
      "Ten-Tap Delay"
     ]
    },
    {
     "name": "Tap 1 Level",
     "group": "Tap · 拍点音量",
     "detail": "第 1 个抽头的独立输出音量。下拉可留出休止，抬升能做重音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "range": "−80 至 +20 dB"
    },
    {
     "name": "Tap 2 Level",
     "group": "Tap · 拍点音量",
     "detail": "第 2 个抽头的独立输出音量。下拉可留出休止，抬升能做重音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "range": "−80 至 +20 dB"
    },
    {
     "name": "Tap 3 Level",
     "group": "Tap · 拍点音量",
     "detail": "第 3 个抽头的独立输出音量。下拉可留出休止，抬升能做重音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "range": "−80 至 +20 dB"
    },
    {
     "name": "Tap 4 Level",
     "group": "Tap · 拍点音量",
     "detail": "第 4 个抽头的独立输出音量。下拉可留出休止，抬升能做重音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "range": "−80 至 +20 dB"
    },
    {
     "name": "Tap 5 Level",
     "group": "Tap · 拍点音量",
     "detail": "第 5 个抽头的独立输出音量。下拉可留出休止，抬升能做重音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "range": "−80 至 +20 dB"
    },
    {
     "name": "Tap 6 Level",
     "group": "Tap · 拍点音量",
     "detail": "第 6 个抽头的独立输出音量。下拉可留出休止，抬升能做重音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "range": "−80 至 +20 dB"
    },
    {
     "name": "Tap 7 Level",
     "group": "Tap · 拍点音量",
     "detail": "第 7 个抽头的独立输出音量。下拉可留出休止，抬升能做重音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "range": "−80 至 +20 dB"
    },
    {
     "name": "Tap 8 Level",
     "group": "Tap · 拍点音量",
     "detail": "第 8 个抽头的独立输出音量。下拉可留出休止，抬升能做重音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "range": "−80 至 +20 dB"
    },
    {
     "name": "Tap 9 Level",
     "group": "Tap · 拍点音量",
     "detail": "第 9 个抽头的独立输出音量。下拉可留出休止，抬升能做重音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "range": "−80 至 +20 dB"
    },
    {
     "name": "Tap 10 Level",
     "group": "Tap · 拍点音量",
     "detail": "第 10 个抽头的独立输出音量。下拉可留出休止，抬升能做重音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "range": "−80 至 +20 dB"
    },
    {
     "name": "Feedback",
     "group": "Rhythm Tap · 自定义节奏",
     "detail": "把最后一个抽头送回输入；增加后会重复整条节奏图案。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "condition": "Rhythm Tap Delay",
     "appliesTo": [
      "Rhythm Tap Delay"
     ]
    },
    {
     "name": "Quantize",
     "group": "Rhythm Tap · 自定义节奏",
     "detail": "选择每个 div 的音符长度；选 None 使用毫秒。敲入节奏时可自动吸附到该网格。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "condition": "Rhythm Tap Delay",
     "appliesTo": [
      "Rhythm Tap Delay"
     ]
    },
    {
     "name": "Learn",
     "group": "Rhythm Tap · 自定义节奏",
     "detail": "设 Tap Enter 后用 Enter 敲入节奏，第一下代表干声起点；完成后设 Done，随后可逐点微调。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "condition": "Rhythm Tap Delay",
     "appliesTo": [
      "Rhythm Tap Delay"
     ]
    },
    {
     "name": "Tap 1 Time",
     "group": "Rhythm Tap · 拍点间隔",
     "detail": "设第 1 个抽头相对上一个事件的间隔；第一个从干声起算。单位跟随 Quantize。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "condition": "Rhythm Tap Delay",
     "range": "毫秒或 div",
     "appliesTo": [
      "Rhythm Tap Delay"
     ]
    },
    {
     "name": "Tap 2 Time",
     "group": "Rhythm Tap · 拍点间隔",
     "detail": "设第 2 个抽头相对上一个事件的间隔；第一个从干声起算。单位跟随 Quantize。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "condition": "Rhythm Tap Delay",
     "range": "毫秒或 div",
     "appliesTo": [
      "Rhythm Tap Delay"
     ]
    },
    {
     "name": "Tap 3 Time",
     "group": "Rhythm Tap · 拍点间隔",
     "detail": "设第 3 个抽头相对上一个事件的间隔；第一个从干声起算。单位跟随 Quantize。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "condition": "Rhythm Tap Delay",
     "range": "毫秒或 div",
     "appliesTo": [
      "Rhythm Tap Delay"
     ]
    },
    {
     "name": "Tap 4 Time",
     "group": "Rhythm Tap · 拍点间隔",
     "detail": "设第 4 个抽头相对上一个事件的间隔；第一个从干声起算。单位跟随 Quantize。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "condition": "Rhythm Tap Delay",
     "range": "毫秒或 div",
     "appliesTo": [
      "Rhythm Tap Delay"
     ]
    },
    {
     "name": "Tap 5 Time",
     "group": "Rhythm Tap · 拍点间隔",
     "detail": "设第 5 个抽头相对上一个事件的间隔；第一个从干声起算。单位跟随 Quantize。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "condition": "Rhythm Tap Delay",
     "range": "毫秒或 div",
     "appliesTo": [
      "Rhythm Tap Delay"
     ]
    },
    {
     "name": "Tap 6 Time",
     "group": "Rhythm Tap · 拍点间隔",
     "detail": "设第 6 个抽头相对上一个事件的间隔；第一个从干声起算。单位跟随 Quantize。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "condition": "Rhythm Tap Delay",
     "range": "毫秒或 div",
     "appliesTo": [
      "Rhythm Tap Delay"
     ]
    },
    {
     "name": "Tap 7 Time",
     "group": "Rhythm Tap · 拍点间隔",
     "detail": "设第 7 个抽头相对上一个事件的间隔；第一个从干声起算。单位跟随 Quantize。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "condition": "Rhythm Tap Delay",
     "range": "毫秒或 div",
     "appliesTo": [
      "Rhythm Tap Delay"
     ]
    },
    {
     "name": "Tap 8 Time",
     "group": "Rhythm Tap · 拍点间隔",
     "detail": "设第 8 个抽头相对上一个事件的间隔；第一个从干声起算。单位跟随 Quantize。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "condition": "Rhythm Tap Delay",
     "range": "毫秒或 div",
     "appliesTo": [
      "Rhythm Tap Delay"
     ]
    },
    {
     "name": "Tap 9 Time",
     "group": "Rhythm Tap · 拍点间隔",
     "detail": "设第 9 个抽头相对上一个事件的间隔；第一个从干声起算。单位跟随 Quantize。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "condition": "Rhythm Tap Delay",
     "range": "毫秒或 div",
     "appliesTo": [
      "Rhythm Tap Delay"
     ]
    },
    {
     "name": "Tap 10 Time",
     "group": "Rhythm Tap · 拍点间隔",
     "detail": "设第 10 个抽头相对上一个事件的间隔；第一个从干声起算。单位跟随 Quantize。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105",
     "condition": "Rhythm Tap Delay",
     "range": "毫秒或 div",
     "appliesTo": [
      "Rhythm Tap Delay"
     ]
    },
    {
     "name": "Mix",
     "group": "Mix · 输入输出",
     "detail": "将原音与处理声混合。仅听湿声便于找反馈、失谐或尾音中的问题，调好后再带回原音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Level",
     "group": "Mix · 输入输出",
     "detail": "调节整个模块的输出电平。用同一乐句反复切换旁通，匹配效果开关时的感知响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Balance",
     "group": "Mix · 输入输出",
     "detail": "向一侧调节时衰减对侧的整体输出，干声和湿声都会跟随。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass",
     "group": "Mix · 输入输出",
     "detail": "切换模块的启用状态，可用 Modifier 或脚控开关触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix · 输入输出",
     "detail": "选择旁通时声音怎样通过。Thru 直通；在支持的时间类模块中，串联选 Mute FX In 可保留干声及残响，并联选 Mute In 可保留支路的尾音。具体选项随机型及模块。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Global Mix",
     "group": "Mix · 输入输出",
     "detail": "决定是否接受 Setup → Global 的 Effects Mix 偏移，方便在不同场地一起增加或减少所选效果量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Input Gain",
     "group": "Mix · 输入输出",
     "detail": "控制送入效果部分的电平；干声保持原电平。可用踏板控制进入尾音的新音符。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    }
   ],
   "sources": [
    {
     "title": "Fractal Audio Blocks Guide · 2026.11 · 印刷页 103",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=104"
    }
   ],
   "works": [
    {
     "title": "Rhythm Tap · 官方自定义节奏示例",
     "detail": "在 Learn 中用 Enter 敲入节奏，再将 Quantize 设为十六分音符，比较自由拍点和量化拍点。",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=105"
    }
   ]
  },
  {
   "id": "multitap",
   "name": "Multitap Delay",
   "zh": "四抽头延时",
   "category": "time",
   "intro": "每个抽头都能独立设时间、电平和声像。先看 Algorithm，再判断反馈是回到自身、穿过下一级，还是进入四级串接的扩散器。",
   "models": [
    {
     "name": "Quad-Tap Delay",
     "prototype": "Fractal 四声部延时结构",
     "tone": "四个抽头各自出声，适合在同一个和弦之后排四个不同距离的拍点。",
     "styles": "流行、配乐",
     "group": "核心算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Quad Parallel Delay",
     "prototype": "Fractal 四声部延时结构",
     "tone": "各声部并行，可做环调、梳状滤波及交叉反馈。",
     "styles": "实验、电子",
     "group": "核心算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Quad Series Delay",
     "prototype": "Fractal 四声部延时结构",
     "tone": "各级时间顺次累加，并能把某级输出送回指定前级。",
     "styles": "数学摇滚、Dub",
     "group": "核心算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Quad Diffusor",
     "prototype": "Fractal 四声部延时结构",
     "tone": "四级串接扩散器把离散的反射堆成近似混响的背景。",
     "styles": "氛围、后摇",
     "group": "核心算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Quad Tape Delay",
     "prototype": "Fractal 四声部延时结构",
     "tone": "四个回放抽头模拟多磁头回声；移动带速时尾音会滑音。",
     "styles": "Dub、复古",
     "group": "核心算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Quad Tap Band Delay",
     "prototype": "Fractal 四声部延时结构",
     "tone": "带通在反馈回路之外，可着色各个抽头，避免每一次重复继续累加同样滤波。",
     "styles": "放克、电子",
     "group": "核心算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "1210",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "用短音检查左右声部的展开程度，适合尝试机架式空间增厚。",
     "styles": "机架流行",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "A.H. Clean Long",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "把清音和弦送入较长回声，让下一和弦进入前有足够留白。",
     "styles": "融合爵士",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "A.H. Clean Short",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "用较短的清音重叠加厚分解和弦，留住每颗音的轮廓。",
     "styles": "融合爵士",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "A.H. Lead Long",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "适合长音主奏结尾，回声向两侧展开时仍可听见中心音。",
     "styles": "融合爵士",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "A.H. Lead Short",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "短间隔适合速度较快的连奏，较低湿量能维持清晰度。",
     "styles": "融合爵士",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "A.H. Swell Long",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "让长起音进入延时，适合铺在旋律后面的持续和弦。",
     "styles": "氛围、融合",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "A.H. Swell Short",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "在较小空间里做渐强，适合句与句之间短暂的音量涌动。",
     "styles": "融合、氛围",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Aerosol",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "把每个短音拉出一层散开的回声；可比较关闭扩散前后的边缘。",
     "styles": "氛围",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Ambient Quad Tape",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "四磁头叠出的空间较丰富，慢和弦利于听出各头间距。",
     "styles": "氛围、Dub",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Ambient Tape Delay",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "磁带式回声铺成背景，尝试调低高切以避免与主音争位。",
     "styles": "氛围",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Aurora Delay",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "官方例子用于试听跨声部反馈；静音一条支路便容易辨认回声转移。",
     "styles": "电子、氛围",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63",
     "works": [
      {
       "title": "Aurora Delay · 官方交叉反馈示例",
       "detail": "手册指定用 Aurora Delay 听 Quad Parallel 的跨路反馈。只发一个短音并降低一条 Feedback 路径，可听出下一次重复的来源。",
       "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
      }
     ]
    },
    {
     "name": "Camera Obscura",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "可用单次闷弦探听其回声密度，再用 Master Time 压缩整个纹理。",
     "styles": "配乐",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Centaurus X-3",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "先听四路时间和声像的相互关系，再逐个抽头改变位置。",
     "styles": "电子、配乐",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Circular Delays",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "循环移动的拍点适合双声道回放，主音可留在中央。",
     "styles": "前卫、电子",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Comb Filter Delay",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "短延时反馈产生梳状共振；改变 Comb Time 可以移动音色。",
     "styles": "实验、电子",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Dub Echo",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "尝试用 Input Gain 把单个尾字送进回声，再把干音继续留在前面。",
     "styles": "Dub、雷鬼",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Filtered Mod Band Delay",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "各频段的回声带有调制，少量湿声也可改变节奏颗粒。",
     "styles": "电子、放克",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Kilimanjaro",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "适合把长音延展到背景，用 Master Level 比较不同湿量下的分层。",
     "styles": "配乐",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "L-C-R-C",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "依次试听左、中、右、中四处拍点，适合宽声场节奏。",
     "styles": "流行、前卫",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Matterhorn",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "从单声部逐点增加其他抽头，听清工厂设置的重复轮廓。",
     "styles": "配乐",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "MD Chorus",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "用短时间及调制把四抽头变为合唱声群。",
     "styles": "机架流行",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Mono Diffuser",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "在单声道内做密集扩散，适合需要兼顾单箱播放的铺底。",
     "styles": "氛围",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "PCM Circular",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "循环排列的机架风格回声；短句有助于判断回声何时绕回中心。",
     "styles": "八十年代流行",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "PCM Pan",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "在立体声中利用摇像留出中央，可使单音回声更有层次。",
     "styles": "八十年代流行",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Pealing Bells",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "用高音泛音试听铃声般反复回荡的纹理。",
     "styles": "配乐",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Quad Chorus",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "把四路短延时的调制叠在一起，适合丰满的清音和弦。",
     "styles": "流行、融合",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Rhythmic Bands",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "用不同频段标出节拍，断奏时更容易区分各拍点。",
     "styles": "电子、放克",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Shadows Taps",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "多磁头式的分组回声，适合单线条主旋律。",
     "styles": "器乐摇滚",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Space Tape",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "用多个磁头构成磁带回声，适合 Dub 的留白句尾。",
     "styles": "Dub、复古",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Stereo Shadows",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "双声道多拍点可散开放在旋律两侧。",
     "styles": "器乐摇滚",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Strange Things",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "较适合用短音尝试特殊纹理；可在 Master 页依次关小调制试听。",
     "styles": "实验、拟音",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Swing Ping",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "左右重复中加入摇摆感，最容易用切分的短乐句辨认。",
     "styles": "放克",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Ya-Ya Delay",
     "prototype": "Fractal Multitap 工厂参数组合",
     "tone": "用重复的频谱变化做类似口型的律动，适合节奏单音。",
     "styles": "放克、电子",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "型号",
     "detail": "切换模型并载入相应初值。更改前可把当前调法复制到另一 Channel，以便同音量比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "name": "Algorithm",
     "group": "Master · 架构",
     "detail": "决定底层路由及可见页面；Type 会预设此项。切换 Parallel、Series、Tape 或 Diffusor 会改变反馈位置和可用功能。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目"
    },
    {
     "name": "Master Time",
     "group": "Master · 架构",
     "detail": "按同一比例拉长或压缩四路时间，保留拍点相对位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目"
    },
    {
     "name": "Master Feedback",
     "group": "Master · 架构",
     "detail": "统一调整各反馈量；高值与尖锐带通叠加时可能使尾音越响。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目"
    },
    {
     "name": "Master Level",
     "group": "Master · 架构",
     "detail": "统一调节各抽头的输出，保留内部强弱。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目"
    },
    {
     "name": "Master Pan",
     "group": "Master · 架构",
     "detail": "缩放各抽头声像；负值可镜像它们的左右位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目"
    },
    {
     "name": "Master LFO Rate",
     "group": "Master · 架构",
     "detail": "按比例改变各调制速度，保留原先速度之间的关系。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目"
    },
    {
     "name": "Master LFO Depth",
     "group": "Master · 架构",
     "detail": "统一改变各路调制幅度，可迅速从静态拍点过渡到漂移效果。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目"
    },
    {
     "name": "Master Filter Frequency",
     "group": "Master · 架构",
     "detail": "共同平移各声部滤波中心，适合由表情踏板控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目"
    },
    {
     "name": "Master Filter Q",
     "group": "Master · 架构",
     "detail": "缩放各路带通共振；相关滤波器可在总 Q 最低处关闭。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目"
    },
    {
     "name": "Master Chorus Rate",
     "group": "Master · 架构",
     "detail": "一起调整各声部的合唱速度；适用于有独立合唱的算法。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目"
    },
    {
     "name": "Master Chorus Depth",
     "group": "Master · 架构",
     "detail": "一起缩放合唱摆幅；用与没有合唱的效果比较辨别音高漂移。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目"
    },
    {
     "name": "Master Comb Time",
     "group": "Master · 架构",
     "detail": "缩放各梳状滤波的延迟周期，改变频谱峰谷的位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Master Comb Depth",
     "group": "Master · 架构",
     "detail": "统一控制梳状反馈作用强度，默认 0 时无法听到局部调节。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Master Ring Mod Frequency",
     "group": "Master · 架构",
     "detail": "缩放各声部环形调制器载波频率。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Master Ring Mod Mix",
     "group": "Master · 架构",
     "detail": "环调共同的混合量；大于零时才能听见各声部的环调。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Motor Speed",
     "group": "Master · 架构",
     "detail": "改变虚拟磁带速度，正常为 1.000；移动过程中回声音高也会滑动。仅 Quad Tape。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目",
     "appliesTo": [
      "Quad Tape Delay"
     ]
    },
    {
     "name": "Drive",
     "group": "Master · 架构",
     "detail": "给回声添加饱和，较高时多次反馈能积累出粗糙的边缘。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65",
     "condition": "Master 页面随 Algorithm 显示相应项目"
    },
    {
     "name": "Diffusion Mix",
     "group": "Diffuser · 扩散",
     "detail": "选择输入或回声中扩散声的比例。增加后，单个回声边缘变软，更接近混响。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65"
    },
    {
     "name": "Diffusion Time",
     "group": "Diffuser · 扩散",
     "detail": "调节扩散网络的时间尺度；短时更紧凑，延长后瞬态会被摊到更长的时间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65"
    },
    {
     "name": "LFO Rate",
     "group": "Diffuser · 调制",
     "detail": "扩散器调制速度，决定尾部的起伏周期。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65"
    },
    {
     "name": "LFO Depth",
     "group": "Diffuser · 调制",
     "detail": "扩散器调制深度；增加后扩散尾音会摇晃。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65"
    },
    {
     "name": "Ducker Attenuation",
     "group": "Ducker · 演奏避让",
     "detail": "决定拨弦超过门限时，湿声让出多少电平；0 dB 关闭避让。增大后，尾音更集中在句子间隙。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65"
    },
    {
     "name": "Ducker Threshold",
     "group": "Ducker · 演奏避让",
     "detail": "输入超过此电平才开始衰减。可从低值向上调，直到轻弹保留效果、重弹才触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65"
    },
    {
     "name": "Ducker Release",
     "group": "Ducker · 演奏避让",
     "detail": "输入回落后恢复湿声的时间。短释放容易听清第一道回声，长释放更像渐渐浮起的背景。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=65"
    },
    {
     "name": "Threshold",
     "group": "Envelope Follower · 输入包络",
     "detail": "输入超过这里的电平时包络开始打开。按琴的输出调整，让弱奏也能可靠触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Attack Time",
     "group": "Envelope Follower · 输入包络",
     "detail": "包络打开的时间。延长可抹去拨弦起音，使进入处理器的声音像音量踏板渐强。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Release Time",
     "group": "Envelope Follower · 输入包络",
     "detail": "演奏减弱时包络回落的时间。短值便于下一音重新起奏，长值会把相邻乐句连起来。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Time 1",
     "group": "Delay · 四路独立",
     "detail": "第 1 个抽头或扩散级的延时。Tempo 为 None 时手动调毫秒。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66",
     "range": "1–2000 ms"
    },
    {
     "name": "Time 2",
     "group": "Delay · 四路独立",
     "detail": "第 2 个抽头或扩散级的延时。Tempo 为 None 时手动调毫秒。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66",
     "range": "1–2000 ms"
    },
    {
     "name": "Time 3",
     "group": "Delay · 四路独立",
     "detail": "第 3 个抽头或扩散级的延时。Tempo 为 None 时手动调毫秒。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66",
     "range": "1–2000 ms"
    },
    {
     "name": "Time 4",
     "group": "Delay · 四路独立",
     "detail": "第 4 个抽头或扩散级的延时。Tempo 为 None 时手动调毫秒。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66",
     "range": "1–2000 ms"
    },
    {
     "name": "Tempo 1",
     "group": "Delay · 四路独立",
     "detail": "使第 1 路时间对齐所选音符长度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Tempo 2",
     "group": "Delay · 四路独立",
     "detail": "使第 2 路时间对齐所选音符长度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Tempo 3",
     "group": "Delay · 四路独立",
     "detail": "使第 3 路时间对齐所选音符长度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Tempo 4",
     "group": "Delay · 四路独立",
     "detail": "使第 4 路时间对齐所选音符长度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Feedback 1",
     "group": "Delay · 四路独立",
     "detail": "决定第 1 路回送量，负值反相；Quad Series 采用单独的全局反馈路由。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Feedback 2",
     "group": "Delay · 四路独立",
     "detail": "决定第 2 路回送量，负值反相；Quad Series 采用单独的全局反馈路由。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Feedback 3",
     "group": "Delay · 四路独立",
     "detail": "决定第 3 路回送量，负值反相；Quad Series 采用单独的全局反馈路由。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Feedback 4",
     "group": "Delay · 四路独立",
     "detail": "决定第 4 路回送量，负值反相；Quad Series 采用单独的全局反馈路由。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Level 1",
     "group": "Delay · 四路独立",
     "detail": "设第 1 路相对电平，负值还会反相。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Level 2",
     "group": "Delay · 四路独立",
     "detail": "设第 2 路相对电平，负值还会反相。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Level 3",
     "group": "Delay · 四路独立",
     "detail": "设第 3 路相对电平，负值还会反相。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Level 4",
     "group": "Delay · 四路独立",
     "detail": "设第 4 路相对电平，负值还会反相。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Pan 1",
     "group": "Delay · 四路独立",
     "detail": "将第 1 个抽头放在指定声像。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Pan 2",
     "group": "Delay · 四路独立",
     "detail": "将第 2 个抽头放在指定声像。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Pan 3",
     "group": "Delay · 四路独立",
     "detail": "将第 3 个抽头放在指定声像。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Pan 4",
     "group": "Delay · 四路独立",
     "detail": "将第 4 个抽头放在指定声像。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Feedback 1→2",
     "group": "Parallel · 交叉反馈",
     "detail": "把第 1 路送回第 2 路。负值反相，正值保留极性。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66",
     "condition": "Quad Parallel",
     "appliesTo": [
      "Quad Parallel Delay",
      "Aurora Delay"
     ]
    },
    {
     "name": "Feedback 2→3",
     "group": "Parallel · 交叉反馈",
     "detail": "把第 2 路送回第 3 路。负值反相，正值保留极性。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66",
     "condition": "Quad Parallel",
     "appliesTo": [
      "Quad Parallel Delay",
      "Aurora Delay"
     ]
    },
    {
     "name": "Feedback 3→4",
     "group": "Parallel · 交叉反馈",
     "detail": "把第 3 路送回第 4 路。负值反相，正值保留极性。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66",
     "condition": "Quad Parallel",
     "appliesTo": [
      "Quad Parallel Delay",
      "Aurora Delay"
     ]
    },
    {
     "name": "Feedback 4→1",
     "group": "Parallel · 交叉反馈",
     "detail": "把第 4 路送回第 1 路。负值反相，正值保留极性。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66",
     "condition": "Quad Parallel",
     "appliesTo": [
      "Quad Parallel Delay",
      "Aurora Delay"
     ]
    },
    {
     "name": "Feedback",
     "group": "Series · 回路",
     "detail": "整个串联反馈回路的总量。改变 Send/Return 后应重新检查尾音是否持续增强。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66",
     "condition": "Quad Series",
     "appliesTo": [
      "Quad Series Delay"
     ]
    },
    {
     "name": "Feedback Send",
     "group": "Series · 回路",
     "detail": "从第 1–4 级中的哪一级输出取反馈。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66",
     "condition": "Quad Series",
     "appliesTo": [
      "Quad Series Delay"
     ]
    },
    {
     "name": "Feedback Return",
     "group": "Series · 回路",
     "detail": "把反馈送回第 1–4 级中哪一级的输入。与 Send 一起决定环路中含哪几段时间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66",
     "condition": "Quad Series",
     "appliesTo": [
      "Quad Series Delay"
     ]
    },
    {
     "name": "Type",
     "group": "湿声 EQ",
     "detail": "选择滤波响应形式，例如峰值、搁架或带通。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Frequency",
     "group": "湿声 EQ",
     "detail": "设置滤波中心或转折点，适合削去与干声争位的频段。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Q",
     "group": "湿声 EQ",
     "detail": "决定带宽或截止处的共振。Q 越高，调整集中在越窄的频段。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Gain",
     "group": "湿声 EQ",
     "detail": "对支持提升或衰减的滤波类型设置增益。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Low Cut",
     "group": "湿声 EQ",
     "detail": "调高高通截止，让低音声部从尾音或调制声里退出来，保留干声低频支点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "High Cut",
     "group": "湿声 EQ",
     "detail": "调低低通截止，减少处理声中的拨弦噪声及尖锐泛音，使效果听起来更远。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "Low Cut Slope",
     "group": "湿声 EQ",
     "detail": "决定低切截止以下每个倍频程的衰减速度。斜率越陡，低频边界越明确。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "High Cut Slope",
     "group": "湿声 EQ",
     "detail": "决定高切截止以上的衰减速度。浅斜率保留高频的渐变，陡斜率更容易做窄带音色。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    },
    {
     "name": "LFO 1 Type",
     "group": "Modulation · 时间 LFO 1",
     "detail": "选择波形。正弦的拐点圆滑，三角形以较均匀的速度往返，方波会在两端切换。 设备波形表含 Sine、Triangle、Square、Saw Up、Saw Down、Random、Log、Exponential、Trapezoid、Astable；可选项取决于当前算法。 调制延时时间时，瞬时音高变化取决于波形斜率；三角波会带来两档相反的音高偏移。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "LFO 1 Rate",
     "group": "Modulation · 时间 LFO 1",
     "detail": "控制调制重复速度；有 Tempo 时先选 None，才能手动改变速度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "LFO 1 Tempo",
     "group": "Modulation · 时间 LFO 1",
     "detail": "以音符时值同步到当前 BPM。选 None 可自由设定 Hz。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "LFO 1 Depth",
     "group": "Modulation · 时间 LFO 1",
     "detail": "设置目标参数围绕中心摆动的幅度。先把速度放慢，较容易听出两端的极值。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "LFO 1 Phase",
     "group": "Modulation · 时间 LFO 1",
     "detail": "设置各声部之间的调制相位差，同相较集中，错开后声场更活动。 Random 波形没有固定的相位对齐关系。 此值是抽头 2 的相位，抽头 3 比 1 晚 180°、抽头 4 比 2 晚 180°；设 90° 即 0/90/180/270°。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "LFO 2 Type",
     "group": "Modulation · 时间 LFO 2",
     "detail": "选择波形。正弦的拐点圆滑，三角形以较均匀的速度往返，方波会在两端切换。 设备波形表含 Sine、Triangle、Square、Saw Up、Saw Down、Random、Log、Exponential、Trapezoid、Astable；可选项取决于当前算法。 调制延时时间时，瞬时音高变化取决于波形斜率；三角波会带来两档相反的音高偏移。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "LFO 2 Rate",
     "group": "Modulation · 时间 LFO 2",
     "detail": "控制调制重复速度；有 Tempo 时先选 None，才能手动改变速度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "LFO 2 Tempo",
     "group": "Modulation · 时间 LFO 2",
     "detail": "以音符时值同步到当前 BPM。选 None 可自由设定 Hz。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "LFO 2 Depth",
     "group": "Modulation · 时间 LFO 2",
     "detail": "设置目标参数围绕中心摆动的幅度。先把速度放慢，较容易听出两端的极值。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "LFO 2 Phase",
     "group": "Modulation · 时间 LFO 2",
     "detail": "设置各声部之间的调制相位差，同相较集中，错开后声场更活动。 Random 波形没有固定的相位对齐关系。 此值是抽头 2 的相位，抽头 3 比 1 晚 180°、抽头 4 比 2 晚 180°；设 90° 即 0/90/180/270°。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "Filter LFO Type",
     "group": "Modulation · 带通滤波",
     "detail": "选择波形。正弦的拐点圆滑，三角形以较均匀的速度往返，方波会在两端切换。 设备波形表含 Sine、Triangle、Square、Saw Up、Saw Down、Random、Log、Exponential、Trapezoid、Astable；可选项取决于当前算法。 调制延时时间时，瞬时音高变化取决于波形斜率；三角波会带来两档相反的音高偏移。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "Filter LFO Rate",
     "group": "Modulation · 带通滤波",
     "detail": "控制调制重复速度；有 Tempo 时先选 None，才能手动改变速度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "Filter LFO Tempo",
     "group": "Modulation · 带通滤波",
     "detail": "以音符时值同步到当前 BPM。选 None 可自由设定 Hz。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "Filter LFO Depth",
     "group": "Modulation · 带通滤波",
     "detail": "设置目标参数围绕中心摆动的幅度。先把速度放慢，较容易听出两端的极值。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "Filter LFO Phase",
     "group": "Modulation · 带通滤波",
     "detail": "设置各声部之间的调制相位差，同相较集中，错开后声场更活动。 Random 波形没有固定的相位对齐关系。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "Frequency 1",
     "group": "Modulation · 每一声部",
     "detail": "第 1 路带通滤波中心，决定突出哪段泛音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "Frequency 2",
     "group": "Modulation · 每一声部",
     "detail": "第 2 路带通滤波中心，决定突出哪段泛音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "Frequency 3",
     "group": "Modulation · 每一声部",
     "detail": "第 3 路带通滤波中心，决定突出哪段泛音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "Frequency 4",
     "group": "Modulation · 每一声部",
     "detail": "第 4 路带通滤波中心，决定突出哪段泛音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "Q 1",
     "group": "Modulation · 每一声部",
     "detail": "第 1 路带通宽度；调高会加强峰值，反馈较大时要逐步调整。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "Q 2",
     "group": "Modulation · 每一声部",
     "detail": "第 2 路带通宽度；调高会加强峰值，反馈较大时要逐步调整。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "Q 3",
     "group": "Modulation · 每一声部",
     "detail": "第 3 路带通宽度；调高会加强峰值，反馈较大时要逐步调整。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "Q 4",
     "group": "Modulation · 每一声部",
     "detail": "第 4 路带通宽度；调高会加强峰值，反馈较大时要逐步调整。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67"
    },
    {
     "name": "Chorus LFO Rate 1",
     "group": "Modulation · 每一声部",
     "detail": "第 1 路合唱调制的速度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Tape 以外具备该部分的类型"
    },
    {
     "name": "Chorus LFO Rate 2",
     "group": "Modulation · 每一声部",
     "detail": "第 2 路合唱调制的速度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Tape 以外具备该部分的类型"
    },
    {
     "name": "Chorus LFO Rate 3",
     "group": "Modulation · 每一声部",
     "detail": "第 3 路合唱调制的速度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Tape 以外具备该部分的类型"
    },
    {
     "name": "Chorus LFO Rate 4",
     "group": "Modulation · 每一声部",
     "detail": "第 4 路合唱调制的速度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Tape 以外具备该部分的类型"
    },
    {
     "name": "Chorus LFO Depth 1",
     "group": "Modulation · 每一声部",
     "detail": "第 1 路独立合唱的幅度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Tape 以外具备该部分的类型"
    },
    {
     "name": "Chorus LFO Depth 2",
     "group": "Modulation · 每一声部",
     "detail": "第 2 路独立合唱的幅度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Tape 以外具备该部分的类型"
    },
    {
     "name": "Chorus LFO Depth 3",
     "group": "Modulation · 每一声部",
     "detail": "第 3 路独立合唱的幅度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Tape 以外具备该部分的类型"
    },
    {
     "name": "Chorus LFO Depth 4",
     "group": "Modulation · 每一声部",
     "detail": "第 4 路独立合唱的幅度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Tape 以外具备该部分的类型"
    },
    {
     "name": "Comb Filter Time 1",
     "group": "Modulation · 每一声部",
     "detail": "第 1 路梳状滤波周期，短周期对应更高的共振。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Comb Filter Time 2",
     "group": "Modulation · 每一声部",
     "detail": "第 2 路梳状滤波周期，短周期对应更高的共振。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Comb Filter Time 3",
     "group": "Modulation · 每一声部",
     "detail": "第 3 路梳状滤波周期，短周期对应更高的共振。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Comb Filter Time 4",
     "group": "Modulation · 每一声部",
     "detail": "第 4 路梳状滤波周期，短周期对应更高的共振。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Comb Filter Feedback 1",
     "group": "Modulation · 每一声部",
     "detail": "第 1 路梳状反馈量，配合 Master Comb Depth。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Comb Filter Feedback 2",
     "group": "Modulation · 每一声部",
     "detail": "第 2 路梳状反馈量，配合 Master Comb Depth。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Comb Filter Feedback 3",
     "group": "Modulation · 每一声部",
     "detail": "第 3 路梳状反馈量，配合 Master Comb Depth。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Comb Filter Feedback 4",
     "group": "Modulation · 每一声部",
     "detail": "第 4 路梳状反馈量，配合 Master Comb Depth。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Ring Mod Frequency 1",
     "group": "Modulation · 每一声部",
     "detail": "第 1 路环形调制载波，改变和频与差频的位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Ring Mod Frequency 2",
     "group": "Modulation · 每一声部",
     "detail": "第 2 路环形调制载波，改变和频与差频的位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Ring Mod Frequency 3",
     "group": "Modulation · 每一声部",
     "detail": "第 3 路环形调制载波，改变和频与差频的位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Ring Mod Frequency 4",
     "group": "Modulation · 每一声部",
     "detail": "第 4 路环形调制载波，改变和频与差频的位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Ring Mod Mix 1",
     "group": "Modulation · 每一声部",
     "detail": "第 1 路环调占比，Master Ring Mod Mix 必须打开。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Ring Mod Mix 2",
     "group": "Modulation · 每一声部",
     "detail": "第 2 路环调占比，Master Ring Mod Mix 必须打开。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Ring Mod Mix 3",
     "group": "Modulation · 每一声部",
     "detail": "第 3 路环调占比，Master Ring Mod Mix 必须打开。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Ring Mod Mix 4",
     "group": "Modulation · 每一声部",
     "detail": "第 4 路环调占比，Master Ring Mod Mix 必须打开。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Comb Filter Type",
     "group": "梳状滤波",
     "detail": "Feedback 形成有延音的金属共振；Feedforward 更像在频谱里挖一组等距凹槽。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=67",
     "condition": "Quad Parallel、Quad Series",
     "appliesTo": [
      "Quad Parallel Delay",
      "Quad Series Delay"
     ]
    },
    {
     "name": "Stereo Spread",
     "group": "Diffusor · 扩散矩阵",
     "detail": "展开或收拢四级扩散的输出，负值交换两侧。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=69",
     "condition": "Quad Diffusor",
     "appliesTo": [
      "Quad Diffusor"
     ]
    },
    {
     "name": "Frequency L",
     "group": "Diffusor · 扩散矩阵",
     "detail": "设左侧输出带通中心，可与右侧错开。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=69",
     "condition": "Quad Diffusor",
     "range": "100 Hz–10 kHz",
     "appliesTo": [
      "Quad Diffusor"
     ]
    },
    {
     "name": "Frequency R",
     "group": "Diffusor · 扩散矩阵",
     "detail": "设右侧带通中心，调不同频率时空间感更强。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=69",
     "condition": "Quad Diffusor",
     "range": "100 Hz–10 kHz",
     "appliesTo": [
      "Quad Diffusor"
     ]
    },
    {
     "name": "Q L",
     "group": "Diffusor · 扩散矩阵",
     "detail": "控制左带通的峰宽，窄峰容易突出某几个音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=69",
     "condition": "Quad Diffusor",
     "appliesTo": [
      "Quad Diffusor"
     ]
    },
    {
     "name": "Q R",
     "group": "Diffusor · 扩散矩阵",
     "detail": "独立控制右带通的峰宽，比较与左侧相同和不同的效果。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=69",
     "condition": "Quad Diffusor",
     "appliesTo": [
      "Quad Diffusor"
     ]
    },
    {
     "name": "LFO Type",
     "group": "Diffusor · 四级调制",
     "detail": "选择波形。正弦的拐点圆滑，三角形以较均匀的速度往返，方波会在两端切换。 设备波形表含 Sine、Triangle、Square、Saw Up、Saw Down、Random、Log、Exponential、Trapezoid、Astable；可选项取决于当前算法。 调制延时时间时，瞬时音高变化取决于波形斜率；三角波会带来两档相反的音高偏移。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=68",
     "appliesTo": [
      "Quad Diffusor"
     ]
    },
    {
     "name": "LFO Rate",
     "group": "Diffusor · 四级调制",
     "detail": "控制调制重复速度；有 Tempo 时先选 None，才能手动改变速度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=68",
     "appliesTo": [
      "Quad Diffusor"
     ]
    },
    {
     "name": "LFO Tempo",
     "group": "Diffusor · 四级调制",
     "detail": "以音符时值同步到当前 BPM。选 None 可自由设定 Hz。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=68",
     "appliesTo": [
      "Quad Diffusor"
     ]
    },
    {
     "name": "LFO Depth",
     "group": "Diffusor · 四级调制",
     "detail": "设置目标参数围绕中心摆动的幅度。先把速度放慢，较容易听出两端的极值。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=68",
     "appliesTo": [
      "Quad Diffusor"
     ]
    },
    {
     "name": "LFO Phase",
     "group": "Diffusor · 四级调制",
     "detail": "设置各声部之间的调制相位差，同相较集中，错开后声场更活动。 Random 波形没有固定的相位对齐关系。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=68",
     "appliesTo": [
      "Quad Diffusor"
     ]
    },
    {
     "name": "Mix",
     "group": "Mix · 输入输出",
     "detail": "将原音与处理声混合。仅听湿声便于找反馈、失谐或尾音中的问题，调好后再带回原音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Level",
     "group": "Mix · 输入输出",
     "detail": "调节整个模块的输出电平。用同一乐句反复切换旁通，匹配效果开关时的感知响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Balance",
     "group": "Mix · 输入输出",
     "detail": "向一侧调节时衰减对侧的整体输出，干声和湿声都会跟随。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass",
     "group": "Mix · 输入输出",
     "detail": "切换模块的启用状态，可用 Modifier 或脚控开关触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix · 输入输出",
     "detail": "选择旁通时声音怎样通过。Thru 直通；在支持的时间类模块中，串联选 Mute FX In 可保留干声及残响，并联选 Mute In 可保留支路的尾音。具体选项随机型及模块。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Global Mix",
     "group": "Mix · 输入输出",
     "detail": "决定是否接受 Setup → Global 的 Effects Mix 偏移，方便在不同场地一起增加或减少所选效果量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Input Gain",
     "group": "Mix · 输入输出",
     "detail": "控制送入效果部分的电平；干声保持原电平。可用踏板控制进入尾音的新音符。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Kill Dry",
     "group": "Mix · 输入输出",
     "detail": "去除模块输出中的干声。接并联回路时可留下 Mix 作为效果返回量，避免两条干声叠加。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Input Select",
     "group": "Mix · 输入输出",
     "detail": "选左、右或 L+R 合并作为处理声源。输入已是宽立体声时，可比较合并与单侧取样。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    }
   ],
   "sources": [
    {
     "title": "Fractal Audio Blocks Guide · 2026.11 · 印刷页 62",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=63"
    },
    {
     "title": "官方波形、占空比与相位对照 · 印刷页 111",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=112"
    }
   ],
   "works": [
    {
     "title": "Aurora Delay · 官方交叉反馈示例",
     "detail": "手册指定用 Aurora Delay 听 Quad Parallel 的跨路反馈。只发一个短音并降低一条 Feedback 路径，可听出下一次重复的来源。",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=66"
    }
   ]
  },
  {
   "id": "plex",
   "name": "Plex Delay",
   "zh": "矩阵延时",
   "category": "time",
   "intro": "最多八条延时线互相反馈，拍点可从稀疏回声积成残响。Detune 与 Shift 能让反馈中的音高持续演化，适合持续和弦、音量踏板渐强和配乐铺底。",
   "models": [
    {
     "name": "Plex Delay",
     "prototype": "Fractal 多路交叉反馈矩阵",
     "tone": "由多路时间与交叉反馈建立密度，适合从离散回声过渡到柔和尾音。",
     "styles": "氛围、后摇",
     "group": "核心算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Plex Detune",
     "prototype": "Fractal 多路交叉反馈矩阵",
     "tone": "各路可微移音高，少量就能在延音后方产生缓慢的拍频。",
     "styles": "梦幻流行、氛围",
     "group": "核心算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Plex Shift",
     "prototype": "Fractal 多路交叉反馈矩阵",
     "tone": "将不同声部移到五度或八度，循环可在和弦后升起新的音高层。",
     "styles": "配乐、氛围",
     "group": "核心算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Plex Verb",
     "prototype": "Fractal 多路交叉反馈矩阵",
     "tone": "用简化参数得到绵长的矩阵残响，适合托住音量渐强。",
     "styles": "氛围",
     "group": "核心算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Shimmer Verb",
     "prototype": "Fractal 多路交叉反馈矩阵",
     "tone": "残响中有上方八度亮光，可调强度与播放方向。",
     "styles": "后摇、配乐",
     "group": "核心算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Ambient Depths",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "试听音头如何沉入不断增密的反射，适合长音间留白。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Bronze Harps",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "用断奏泛音触发竖琴般的回声；比较与 Gold Harps 的高频色彩。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Cacophonizer",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "和弦叠加时可产生复杂音高团块，从少量发送量开始。",
     "styles": "实验、噪音",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Celestial Shimmer",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "上方泛音适合营造高悬的空间，低湿量可避免掩盖旋律。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Critters",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "试用短音触发细碎声响，适合拟音式点缀。",
     "styles": "配乐、实验",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Dancing Detune",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "微移调声部浮动，持续的三和弦能突出拍频。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Delay Swell",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "让尾声以渐强方式出现，用闷弦与连奏试听包络差别。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Demi-Semi Delay",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "先对齐曲目拍速，再以断奏核查细分回声的位置。",
     "styles": "电子、前卫",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Detuned Space",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "用失谐扩展和弦尾音，以低湿量获得宽度。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Detuned Space 2",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "第二种微失谐空间，用相同和弦比较声部间的拍频和延音。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Discrete Echoes",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "让耳朵能分开拍点，适合与连续的 Plex Verb 比较。",
     "styles": "流行、前卫",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Dissolving 16ths",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "十六分音符的质感逐渐融进背景，适合节奏与铺底的转换。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Echo Hall",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "结合可辨回声与厅堂般的包围感，适合旋律尾音。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Econo Shimmer",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "以简洁的 shimmer 为起点，可用音量渐强听高八度浮现。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Econo Shimmer 2",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "第二种简洁 shimmer 组合，可与前一类型比较尾音的亮度。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Ganymede",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "用于持续和弦的空间纹理；调低高切可收敛高音层。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Gnome Shifter",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "试听移调回声如何接续原始音高，单音更易辨认。",
     "styles": "实验、配乐",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Gold Harps",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "用高音分解和弦试奏琴弦般的重复，适合留有空拍的段落。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Golden Delay",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "在长音中辨认各路延时的相对位置，再用 Master Time 改变尺度。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Golden Detune",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "细听延时中微失谐引起的拍频，适合把单声部扩大。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Golden Shimmer",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "高音层逐渐积起，低发送量适合铺在旋律后面。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Granular Echoes",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "用短促拨弦辨别颗粒接缝，让回声带有明显质地。",
     "styles": "实验、电子",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Gritty Shimmer",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "保留移调颗粒的粗糙感；与平滑 shimmer 比较可听到尾部纹理。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Helium Shimmer",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "适合强调向上的音高感觉；降低湿量保留原音重心。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Intrigue",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "用稀疏和弦试听层层反馈，留够空间观察尾声发展的方向。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Lunar Detuner",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "适合较慢的微移调空间，可在高把位与低把位交替比较。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Melting Delays",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "让原本可数的重复逐渐连成一片，适合由旋律转入铺底。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Mod Wash",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "持续的调制与尾音连成背景；适合比较调制深度为零时的纹理。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Occult Verb 1",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "从低音持续音入手调空间，保留足够干声可增加距离对比。",
     "styles": "氛围、配乐",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Occult Verb 2",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "另一种空间组合，A/B 时固定输入与湿声电平比较衰减。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Ping-Pong Reverse",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "用左右运动与倒放颗粒做停顿后的应答。",
     "styles": "迷幻、电子",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Plex Tape Echoes",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "多路反馈呈现磁带回声式重叠；断奏有利于听清间距。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Reverse Oct 4",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "以单个长音辨认倒放颗粒及移调；和 Reverse Oct 8 比较密度。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Reverse Oct 8",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "在相同音高上对照 Reverse Oct 4，重点听各颗粒的重叠和声场。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Reverse Plex",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "反向尾音适合填入音量踏板或慢起音的乐句。",
     "styles": "迷幻、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Sample/Hold Delay",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "分辨跳变式纹理，适合在有短暂留白的节奏中使用。",
     "styles": "电子、实验",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Scintillation",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "以较亮的单音触发闪烁质地，调低发送可作高频点缀。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Sirocco",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "用缓慢扫弦推起持续的空间纹理。",
     "styles": "氛围、配乐",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Subtone Shimmer",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "适合比较低音层和明亮 shimmer 的差别，在低音丰富的编曲里控制湿量。",
     "styles": "氛围、后摇",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "The Cytherians",
     "prototype": "Fractal Plex 矩阵工厂设置",
     "tone": "适合听矩阵尾部的音高与空间演化，先从单根弦开始。",
     "styles": "配乐、实验",
     "group": "工厂变体",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "型号",
     "detail": "切换模型并载入相应初值。更改前可把当前调法复制到另一 Channel，以便同音量比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "name": "Number of Delays",
     "group": "Config · 矩阵",
     "detail": "选择工作的延时线数，更多声部会增加回声密度及 CPU 用量。界面可能仍列出八路。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "range": "最多 8 路"
    },
    {
     "name": "Decay Time",
     "group": "Config · 矩阵",
     "detail": "控制矩阵反馈衰减速度。延长会增加残留，极端值可能持续增长。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Diffusion",
     "group": "Config · 矩阵",
     "detail": "决定各延时线互相回送的程度，增加后个别回声难以分开。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Pre-Delay",
     "group": "Config · 矩阵",
     "detail": "推迟矩阵湿声开始时间，为原音保留清楚的前沿。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Stack/Hold",
     "group": "Config · 矩阵",
     "detail": "Hold 冻住现有尾音并切断新输入；Stack 保持尾音并允许继续叠录。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Master Time",
     "group": "Config · 矩阵",
     "detail": "按比例同时缩放八路时间，保持它们的相对节奏。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Master Level",
     "group": "Config · 矩阵",
     "detail": "缩放所有延时线的输出量，保留内部声部平衡。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Master Pan",
     "group": "Config · 矩阵",
     "detail": "缩放各路声像位置；负值可把原来的左右位置镜像。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Low Cut",
     "group": "矩阵内滤波",
     "detail": "调高高通截止，让低音声部从尾音或调制声里退出来，保留干声低频支点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "High Cut",
     "group": "矩阵内滤波",
     "detail": "调低低通截止，减少处理声中的拨弦噪声及尖锐泛音，使效果听起来更远。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Stereo Spread",
     "group": "立体声",
     "detail": "设置成品效果的声场宽度。0% 将两侧合到中央，100% 保留宽度；负值互换方向。超过 ±100% 会扩大表观宽度，可合并为单声道试听。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "range": "−200% 至 +200%"
    },
    {
     "name": "Delay Time 1",
     "group": "Config · 八条延时线",
     "detail": "第 1 条延时线的毫秒数；有同步拍值时改由 Tempo 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Time 2",
     "group": "Config · 八条延时线",
     "detail": "第 2 条延时线的毫秒数；有同步拍值时改由 Tempo 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Time 3",
     "group": "Config · 八条延时线",
     "detail": "第 3 条延时线的毫秒数；有同步拍值时改由 Tempo 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Time 4",
     "group": "Config · 八条延时线",
     "detail": "第 4 条延时线的毫秒数；有同步拍值时改由 Tempo 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Time 5",
     "group": "Config · 八条延时线",
     "detail": "第 5 条延时线的毫秒数；有同步拍值时改由 Tempo 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Time 6",
     "group": "Config · 八条延时线",
     "detail": "第 6 条延时线的毫秒数；有同步拍值时改由 Tempo 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Time 7",
     "group": "Config · 八条延时线",
     "detail": "第 7 条延时线的毫秒数；有同步拍值时改由 Tempo 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Time 8",
     "group": "Config · 八条延时线",
     "detail": "第 8 条延时线的毫秒数；有同步拍值时改由 Tempo 控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Tempo 1",
     "group": "Config · 八条延时线",
     "detail": "第 1 条线的节拍单位，选 None 恢复自由时间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Tempo 2",
     "group": "Config · 八条延时线",
     "detail": "第 2 条线的节拍单位，选 None 恢复自由时间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Tempo 3",
     "group": "Config · 八条延时线",
     "detail": "第 3 条线的节拍单位，选 None 恢复自由时间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Tempo 4",
     "group": "Config · 八条延时线",
     "detail": "第 4 条线的节拍单位，选 None 恢复自由时间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Tempo 5",
     "group": "Config · 八条延时线",
     "detail": "第 5 条线的节拍单位，选 None 恢复自由时间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Tempo 6",
     "group": "Config · 八条延时线",
     "detail": "第 6 条线的节拍单位，选 None 恢复自由时间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Tempo 7",
     "group": "Config · 八条延时线",
     "detail": "第 7 条线的节拍单位，选 None 恢复自由时间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Delay Tempo 8",
     "group": "Config · 八条延时线",
     "detail": "第 8 条线的节拍单位，选 None 恢复自由时间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Level 1",
     "group": "Config · 八条延时线",
     "detail": "第 1 路在矩阵输出中的电平。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Level 2",
     "group": "Config · 八条延时线",
     "detail": "第 2 路在矩阵输出中的电平。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Level 3",
     "group": "Config · 八条延时线",
     "detail": "第 3 路在矩阵输出中的电平。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Level 4",
     "group": "Config · 八条延时线",
     "detail": "第 4 路在矩阵输出中的电平。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Level 5",
     "group": "Config · 八条延时线",
     "detail": "第 5 路在矩阵输出中的电平。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Level 6",
     "group": "Config · 八条延时线",
     "detail": "第 6 路在矩阵输出中的电平。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Level 7",
     "group": "Config · 八条延时线",
     "detail": "第 7 路在矩阵输出中的电平。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Level 8",
     "group": "Config · 八条延时线",
     "detail": "第 8 路在矩阵输出中的电平。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Pan 1",
     "group": "Config · 八条延时线",
     "detail": "第 1 路在声音画面中的左右位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Pan 2",
     "group": "Config · 八条延时线",
     "detail": "第 2 路在声音画面中的左右位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Pan 3",
     "group": "Config · 八条延时线",
     "detail": "第 3 路在声音画面中的左右位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Pan 4",
     "group": "Config · 八条延时线",
     "detail": "第 4 路在声音画面中的左右位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Pan 5",
     "group": "Config · 八条延时线",
     "detail": "第 5 路在声音画面中的左右位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Pan 6",
     "group": "Config · 八条延时线",
     "detail": "第 6 路在声音画面中的左右位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Pan 7",
     "group": "Config · 八条延时线",
     "detail": "第 7 路在声音画面中的左右位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Pan 8",
     "group": "Config · 八条延时线",
     "detail": "第 8 路在声音画面中的左右位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89",
     "condition": "对应延时线已启用"
    },
    {
     "name": "Type",
     "group": "Filter · 湿声",
     "detail": "选择湿声滤波响应。带通可让尾声只占一个窄频段。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Frequency",
     "group": "Filter · 湿声",
     "detail": "指定静态滤波中心，也是内部 LFO 扫描的一个端点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Q",
     "group": "Filter · 湿声",
     "detail": "控制共振或带宽；高值更突出某个音域。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Gain",
     "group": "Filter · 湿声",
     "detail": "决定可提升或衰减类滤波器的增益。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "LFO Type",
     "group": "Filter · 湿声",
     "detail": "选择滤波调制的形状；正弦柔和，带尖角波形变化明显。 设备波形表含 Sine、Triangle、Square、Saw Up、Saw Down、Random、Log、Exponential、Trapezoid、Astable；可选项取决于当前算法。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "LFO Rate",
     "group": "Filter · 湿声",
     "detail": "设定滤波从一端扫到另一端再返回的频率。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Mod Frequency",
     "group": "Filter · 湿声",
     "detail": "滤波扫描的另一端点；与 Frequency 接近时变化轻微。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Threshold",
     "group": "Envelope Follower · 输入包络",
     "detail": "输入超过这里的电平时包络开始打开。按琴的输出调整，让弱奏也能可靠触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Attack Time",
     "group": "Envelope Follower · 输入包络",
     "detail": "包络打开的时间。延长可抹去拨弦起音，使进入处理器的声音像音量踏板渐强。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Release Time",
     "group": "Envelope Follower · 输入包络",
     "detail": "演奏减弱时包络回落的时间。短值便于下一音重新起奏，长值会把相邻乐句连起来。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=89"
    },
    {
     "name": "Granule Length",
     "group": "Detune / Shift · 移调",
     "detail": "在 Plex Detune 中决定微移调的取样长度。缩短使颗粒边界明显，延长使延音更连贯。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "设置随 Plex Detune、Plex Shift 或其变体出现",
     "appliesTo": [
      "Plex Detune"
     ]
    },
    {
     "name": "Master Detune",
     "group": "Detune / Shift · 移调",
     "detail": "按比例调节八路的音分偏移，保留每路微移的相对方向。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "设置随 Plex Detune、Plex Shift 或其变体出现",
     "appliesTo": [
      "Plex Detune",
      "Plex Shift"
     ]
    },
    {
     "name": "Master Pitch",
     "group": "Detune / Shift · 移调",
     "detail": "Plex Shift 中同时缩放各路以半音计的移调量；音分偏移由 Master Detune 独立控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "设置随 Plex Detune、Plex Shift 或其变体出现",
     "appliesTo": [
      "Plex Shift"
     ]
    },
    {
     "name": "Direction",
     "group": "Detune / Shift · 移调",
     "detail": "在支持的 Plex Shift、Shimmer Verb 中决定片段正放或倒放。倒放会改变起音包络。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "设置随 Plex Detune、Plex Shift 或其变体出现",
     "appliesTo": [
      "Plex Shift",
      "Shimmer Verb"
     ]
    },
    {
     "name": "Pitch Detune 1",
     "group": "Detune · 微移调",
     "detail": "第 1 路的微量音高偏差，小幅正负值错开可产生缓慢拍频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Detune、Plex Shift",
     "range": "±50 音分",
     "appliesTo": [
      "Plex Detune",
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Detune 2",
     "group": "Detune · 微移调",
     "detail": "第 2 路的微量音高偏差，小幅正负值错开可产生缓慢拍频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Detune、Plex Shift",
     "range": "±50 音分",
     "appliesTo": [
      "Plex Detune",
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Detune 3",
     "group": "Detune · 微移调",
     "detail": "第 3 路的微量音高偏差，小幅正负值错开可产生缓慢拍频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Detune、Plex Shift",
     "range": "±50 音分",
     "appliesTo": [
      "Plex Detune",
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Detune 4",
     "group": "Detune · 微移调",
     "detail": "第 4 路的微量音高偏差，小幅正负值错开可产生缓慢拍频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Detune、Plex Shift",
     "range": "±50 音分",
     "appliesTo": [
      "Plex Detune",
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Detune 5",
     "group": "Detune · 微移调",
     "detail": "第 5 路的微量音高偏差，小幅正负值错开可产生缓慢拍频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Detune、Plex Shift",
     "range": "±50 音分",
     "appliesTo": [
      "Plex Detune",
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Detune 6",
     "group": "Detune · 微移调",
     "detail": "第 6 路的微量音高偏差，小幅正负值错开可产生缓慢拍频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Detune、Plex Shift",
     "range": "±50 音分",
     "appliesTo": [
      "Plex Detune",
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Detune 7",
     "group": "Detune · 微移调",
     "detail": "第 7 路的微量音高偏差，小幅正负值错开可产生缓慢拍频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Detune、Plex Shift",
     "range": "±50 音分",
     "appliesTo": [
      "Plex Detune",
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Detune 8",
     "group": "Detune · 微移调",
     "detail": "第 8 路的微量音高偏差，小幅正负值错开可产生缓慢拍频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Detune、Plex Shift",
     "range": "±50 音分",
     "appliesTo": [
      "Plex Detune",
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Shift 1",
     "group": "Shift · 半音",
     "detail": "第 1 路按半音移调。+12 为高八度，+7 为纯五度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Shift",
     "range": "±24 半音",
     "appliesTo": [
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Shift 2",
     "group": "Shift · 半音",
     "detail": "第 2 路按半音移调。+12 为高八度，+7 为纯五度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Shift",
     "range": "±24 半音",
     "appliesTo": [
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Shift 3",
     "group": "Shift · 半音",
     "detail": "第 3 路按半音移调。+12 为高八度，+7 为纯五度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Shift",
     "range": "±24 半音",
     "appliesTo": [
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Shift 4",
     "group": "Shift · 半音",
     "detail": "第 4 路按半音移调。+12 为高八度，+7 为纯五度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Shift",
     "range": "±24 半音",
     "appliesTo": [
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Shift 5",
     "group": "Shift · 半音",
     "detail": "第 5 路按半音移调。+12 为高八度，+7 为纯五度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Shift",
     "range": "±24 半音",
     "appliesTo": [
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Shift 6",
     "group": "Shift · 半音",
     "detail": "第 6 路按半音移调。+12 为高八度，+7 为纯五度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Shift",
     "range": "±24 半音",
     "appliesTo": [
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Shift 7",
     "group": "Shift · 半音",
     "detail": "第 7 路按半音移调。+12 为高八度，+7 为纯五度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Shift",
     "range": "±24 半音",
     "appliesTo": [
      "Plex Shift"
     ]
    },
    {
     "name": "Pitch Shift 8",
     "group": "Shift · 半音",
     "detail": "第 8 路按半音移调。+12 为高八度，+7 为纯五度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Plex Shift",
     "range": "±24 半音",
     "appliesTo": [
      "Plex Shift"
     ]
    },
    {
     "name": "Reverb Size",
     "group": "Verb · 空间",
     "detail": "设定虚拟空间内反射往返尺度。较大值让空间显得开阔。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Reverb Size 见 Plex Verb；Shimmer Intensity 见 Shimmer Verb（0–10）",
     "appliesTo": [
      "Plex Verb",
      "Shimmer Verb"
     ]
    },
    {
     "name": "Shimmer Intensity",
     "group": "Verb · 空间",
     "detail": "决定高八度加入尾部的强度，从细微光泽到清楚的上方音层。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=90",
     "condition": "Reverb Size 见 Plex Verb；Shimmer Intensity 见 Shimmer Verb（0–10）",
     "appliesTo": [
      "Shimmer Verb"
     ]
    },
    {
     "name": "LFO Rate",
     "group": "Modulation · 矩阵运动",
     "detail": "控制矩阵合唱调制速度；用长音辨别缓慢拍频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=91"
    },
    {
     "name": "LFO Depth",
     "group": "Modulation · 矩阵运动",
     "detail": "设置调制深度，增大后尾音音准起伏明显。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=91"
    },
    {
     "name": "LFO Tempo",
     "group": "Modulation · 矩阵运动",
     "detail": "选择与 BPM 同步的调制周期；None 使用 Rate。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=91"
    },
    {
     "name": "Diffusion Mix",
     "group": "Diffuser · 扩散",
     "detail": "选择输入或回声中扩散声的比例。增加后，单个回声边缘变软，更接近混响。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=91"
    },
    {
     "name": "Diffusion Time",
     "group": "Diffuser · 扩散",
     "detail": "调节扩散网络的时间尺度；短时更紧凑，延长后瞬态会被摊到更长的时间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=91"
    },
    {
     "name": "Ducker Attenuation",
     "group": "Ducker · 演奏避让",
     "detail": "决定拨弦超过门限时，湿声让出多少电平；0 dB 关闭避让。增大后，尾音更集中在句子间隙。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=91"
    },
    {
     "name": "Ducker Threshold",
     "group": "Ducker · 演奏避让",
     "detail": "输入超过此电平才开始衰减。可从低值向上调，直到轻弹保留效果、重弹才触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=91"
    },
    {
     "name": "Ducker Release",
     "group": "Ducker · 演奏避让",
     "detail": "输入回落后恢复湿声的时间。短释放容易听清第一道回声，长释放更像渐渐浮起的背景。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=91"
    },
    {
     "name": "Mix",
     "group": "Mix · 输入输出",
     "detail": "将原音与处理声混合。仅听湿声便于找反馈、失谐或尾音中的问题，调好后再带回原音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Level",
     "group": "Mix · 输入输出",
     "detail": "调节整个模块的输出电平。用同一乐句反复切换旁通，匹配效果开关时的感知响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Balance",
     "group": "Mix · 输入输出",
     "detail": "向一侧调节时衰减对侧的整体输出，干声和湿声都会跟随。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass",
     "group": "Mix · 输入输出",
     "detail": "切换模块的启用状态，可用 Modifier 或脚控开关触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix · 输入输出",
     "detail": "选择旁通时声音怎样通过。Thru 直通；在支持的时间类模块中，串联选 Mute FX In 可保留干声及残响，并联选 Mute In 可保留支路的尾音。具体选项随机型及模块。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Global Mix",
     "group": "Mix · 输入输出",
     "detail": "决定是否接受 Setup → Global 的 Effects Mix 偏移，方便在不同场地一起增加或减少所选效果量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Input Gain",
     "group": "Mix · 输入输出",
     "detail": "控制送入效果部分的电平；干声保持原电平。可用踏板控制进入尾音的新音符。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Kill Dry",
     "group": "Mix · 输入输出",
     "detail": "去除模块输出中的干声。接并联回路时可留下 Mix 作为效果返回量，避免两条干声叠加。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Input Select",
     "group": "Mix · 输入输出",
     "detail": "选左、右或 L+R 合并作为处理声源。输入已是宽立体声时，可比较合并与单侧取样。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    }
   ],
   "sources": [
    {
     "title": "Fractal Audio Blocks Guide · 2026.11 · 印刷页 87",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=88"
    },
    {
     "title": "官方波形、占空比与相位对照 · 印刷页 111",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=112"
    }
   ],
   "works": [
    {
     "title": "Marco Fanton · MF FX Post",
     "detail": "Fractal 的 VP4 预设说明明确记录了这个后级组合使用 Chorus、Delay、Plex 和 Reverb，可作 Plex 与独立混响分工的跨设备参考。",
     "url": "https://www.fractalaudio.com/downloads/manuals/VP4/VP4-Owners-Manual.pdf#page=60"
    }
   ]
  },
  {
   "id": "chorus",
   "name": "Chorus",
   "zh": "合唱与颤音",
   "category": "mod",
   "intro": "短延时副本轻微变速，与原音相加形成多人齐奏的错觉。可从两声部的模拟踏板一路调到八声部宽合唱，也能把干声撤掉获得颤音。",
   "models": [
    {
     "name": "Digital Mono",
     "prototype": "Fractal 合唱参数组合",
     "tone": "单声道、音头利落；适合在单箱中保持稳定的相位感。",
     "styles": "流行、融合",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Digital Stereo",
     "prototype": "Fractal 合唱参数组合",
     "tone": "左右清音在不同相位中活动，便于展开分解和弦。",
     "styles": "流行、后摇",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Analog Mono",
     "prototype": "Fractal 合唱参数组合",
     "tone": "边缘柔软、干湿彼此粘合，适合单音和和弦交替。",
     "styles": "复古、独立",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Analog Stereo",
     "prototype": "Fractal 合唱参数组合",
     "tone": "把柔和模拟调制分到两侧，适合双箱的清音。",
     "styles": "独立、梦幻流行",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Japan CE-2",
     "prototype": "BOSS CE-2",
     "tone": "经典两旋钮式摆动，在低速清音和弦上辨识度高。",
     "styles": "新浪潮、摇滚",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Warm Stereo",
     "prototype": "Fractal 合唱参数组合",
     "tone": "收敛高频后，和弦铺底更容易让出主唱。",
     "styles": "抒情、流行",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "80’s Style",
     "prototype": "Fractal 合唱参数组合",
     "tone": "用明亮的拨弦和慢速移动模仿八十年代清音质地。",
     "styles": "机架流行",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Triangle Chorus",
     "prototype": "Fractal 合唱参数组合",
     "tone": "三角波导致较均匀的往返扫描；在长音上听转折。",
     "styles": "合成器流行",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "8-Voice Stereo",
     "prototype": "Fractal 合唱参数组合",
     "tone": "多个稍有差异的声部构成较厚的和声背景。",
     "styles": "氛围、流行",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Tape Chorus",
     "prototype": "Fractal 合唱参数组合",
     "tone": "像两段磁带产生轻微速度差，尾音带连续的飘动。",
     "styles": "迷幻、Lo-fi",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Dimension 1",
     "prototype": "Dimension 风格合唱",
     "tone": "立体声厚度多于显眼的音高抖动，适合较克制的清音。",
     "styles": "流行、放克",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Dimension 2",
     "prototype": "Dimension 风格合唱",
     "tone": "第二种 Dimension 参数组合，适合和第一种用同一和弦比较展开度。",
     "styles": "流行",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Dimension 3",
     "prototype": "Dimension 风格合唱",
     "tone": "第三种 Dimension 展宽起点，持续和弦容易分辨两侧变化。",
     "styles": "梦幻流行",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "4-Voice Analog",
     "prototype": "Fractal 合唱参数组合",
     "tone": "四声部使慢速和弦更饱满，又保留模拟式柔软边缘。",
     "styles": "融合、流行",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "8-Voice Analog",
     "prototype": "Fractal 合唱参数组合",
     "tone": "八声部形成致密音群，低湿量也可明显增加厚度。",
     "styles": "氛围、融合",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Stereo Tri-Chorus",
     "prototype": "机架三声部合唱架构",
     "tone": "左中右三声部各有摆幅，适合精细平衡的宽清音。",
     "styles": "洛杉矶录音室风格、融合",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Dual Chorus",
     "prototype": "Fractal 合唱参数组合",
     "tone": "左右有独立速度和深度，可做不完全同步的双层运动。",
     "styles": "氛围、前卫",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Tape Flanger",
     "prototype": "Fractal 合唱参数组合",
     "tone": "让调制更靠近磁带镶边的短延时质地，适合与 Tape Chorus 对照。",
     "styles": "迷幻",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Japan CE-1 Chorus",
     "prototype": "BOSS CE-1 的 Chorus 模式",
     "tone": "经典踏板的 chorus 位，温厚的拨弦与微微摇曳的层次。",
     "styles": "经典摇滚、流行",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Japan CE-1 Vibrato",
     "prototype": "BOSS CE-1 的 Vibrato 模式",
     "tone": "CE-1 的颤音档，单根长音可以听清音高起伏。",
     "styles": "迷幻、复古",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Japan CH-1",
     "prototype": "BOSS CH-1 Super Chorus",
     "tone": "可用单个音色控制改变调制声的亮度，适合清楚的分解。",
     "styles": "流行、摇滚",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "MX234",
     "prototype": "MXR M234 Analog Chorus",
     "tone": "用 Low/High 塑造 BBD 式合唱的温度与明亮度。",
     "styles": "独立、经典摇滚",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Small Copy",
     "prototype": "Electro-Harmonix Small Clone",
     "tone": "质感接近经典模拟厚合唱，用开放和弦比窄双音更易听出摇动。",
     "styles": "另类、Grunge",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "works": [
      {
       "title": "Kurt Cobain · EHX Small Clone",
       "detail": "EHX 将 Small Clone 列为 Cobain 喜爱的效果器。文章还逐曲辨明其 In Utero 中所用的另一款 Polychorus，两种原型可据此区分。",
       "url": "https://www.ehx.com/blog/ehx-tone-tips-the-sound-of-nirvana/",
       "scope": "实机原型"
      }
     ]
    },
    {
     "name": "Japan CE-2 Bass",
     "prototype": "BOSS CE-2B Bass Chorus",
     "tone": "适合保留低频支点，在低音持续音周围添加变化。",
     "styles": "贝斯、融合",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Vibrato",
     "prototype": "通用颤音算法",
     "tone": "把音高起伏放到前景，适合慢速抖音或快速颤动。",
     "styles": "独立、迷幻",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Rockguy",
     "prototype": "Rockman X-100 的合唱",
     "tone": "紧凑明亮的机架式合唱，可用在增益主奏与层叠节奏上。",
     "styles": "八十年代摇滚",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "MX134 Stereo",
     "prototype": "MXR M134 Stereo Chorus",
     "tone": "强调左右空间，用相同的三和弦比较单侧和立体声效果。",
     "styles": "流行、摇滚",
     "group": "合唱模型",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "型号",
     "detail": "切换模型并载入相应初值。更改前可把当前调法复制到另一 Channel，以便同音量比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Rate",
     "group": "速度",
     "detail": "决定一个调制周期的速度。较慢时容易听清整次起伏，较快时持续音会出现颤动；手动调速时将 Tempo 设为 None。 在可同步的类型中调至最左可跟随控制器 LFO1。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Tempo",
     "group": "速度",
     "detail": "用音符时值把周期锁定到系统 BPM。例如 120 BPM 的四分音符对应 2 Hz；选 None 恢复 Rate。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Number of Voices",
     "group": "Basic / Expert · 声部",
     "detail": "决定同时运行多少条延时线，声部越多越像合奏。超过两声部使用正弦波，改选其他波形会回到两声部；Tape Chorus 无此项。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26",
     "range": "最多 8"
    },
    {
     "name": "Depth",
     "group": "Basic / Expert · 声部",
     "detail": "设置延时调制幅度，增大后声部的音准偏差更明显；可关闭 Auto Depth 试听完整范围。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "name": "Minimum Delay / Delay Time",
     "group": "Basic / Expert · 声部",
     "detail": "选择最短延时，短时干湿更融合，较长时逐渐像短促的双录回声。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26",
     "range": "0.1–50 ms"
    },
    {
     "name": "Delay Range",
     "group": "Basic / Expert · 声部",
     "detail": "设置延时可扫过的时间跨度，与 Depth 共同影响音高起伏。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26",
     "range": "1–40 ms"
    },
    {
     "name": "Low",
     "group": "Basic / Expert · 声部",
     "detail": "控制湿声低频。适用于 Analog、Warm Stereo、80’s、Triangle、8-Voice Stereo、MX234 等提供音调的类型。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26",
     "appliesTo": [
      "Analog Mono",
      "Analog Stereo",
      "Warm Stereo",
      "80’s Style",
      "Triangle Chorus",
      "8-Voice Stereo",
      "MX234"
     ]
    },
    {
     "name": "High",
     "group": "Basic / Expert · 声部",
     "detail": "控制湿声高频。调低可使合唱更靠后出现；同 Low 一样随类型开放。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26",
     "appliesTo": [
      "Analog Mono",
      "Analog Stereo",
      "Warm Stereo",
      "80’s Style",
      "Triangle Chorus",
      "8-Voice Stereo",
      "MX234"
     ]
    },
    {
     "name": "Tone",
     "group": "Basic / Expert · 声部",
     "detail": "Japan CH-1 使用单个音色控制调节其合唱色彩。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26",
     "appliesTo": [
      "Japan CH-1"
     ]
    },
    {
     "name": "Left Depth",
     "group": "Basic · 独立声部",
     "detail": "左侧调制幅度，可让中央较稳或两侧各自运动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27",
     "condition": "Dual Chorus / Stereo Tri-Chorus",
     "appliesTo": [
      "Stereo Tri-Chorus",
      "Dual Chorus"
     ]
    },
    {
     "name": "Right Depth",
     "group": "Basic · 独立声部",
     "detail": "右侧调制幅度，可让中央较稳或两侧各自运动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27",
     "condition": "Dual Chorus / Stereo Tri-Chorus",
     "appliesTo": [
      "Stereo Tri-Chorus",
      "Dual Chorus"
     ]
    },
    {
     "name": "Center Depth",
     "group": "Basic · 独立声部",
     "detail": "中央声部的调制幅度，可让中央较稳或两侧各自运动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27",
     "condition": "Stereo Tri-Chorus",
     "appliesTo": [
      "Stereo Tri-Chorus"
     ]
    },
    {
     "name": "Master Depth",
     "group": "Basic · 独立声部",
     "detail": "同时缩放所设的声部深度，可让中央较稳或两侧各自运动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27",
     "condition": "多声部专用控制所在类型",
     "appliesTo": [
      "Stereo Tri-Chorus"
     ]
    },
    {
     "name": "Left Rate",
     "group": "Basic · 独立声部",
     "detail": "左侧的调制速度，可让中央较稳或两侧各自运动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27",
     "condition": "Dual Chorus",
     "appliesTo": [
      "Dual Chorus"
     ]
    },
    {
     "name": "Right Rate",
     "group": "Basic · 独立声部",
     "detail": "右侧的调制速度，可让中央较稳或两侧各自运动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27",
     "condition": "Dual Chorus",
     "appliesTo": [
      "Dual Chorus"
     ]
    },
    {
     "name": "Left Tempo",
     "group": "Basic · 独立声部",
     "detail": "左侧的节拍细分，可让中央较稳或两侧各自运动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27",
     "condition": "Dual Chorus",
     "appliesTo": [
      "Dual Chorus"
     ]
    },
    {
     "name": "Right Tempo",
     "group": "Basic · 独立声部",
     "detail": "右侧的节拍细分，可让中央较稳或两侧各自运动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27",
     "condition": "Dual Chorus",
     "appliesTo": [
      "Dual Chorus"
     ]
    },
    {
     "name": "Right Time Ratio",
     "group": "Basic · 独立声部",
     "detail": "右侧延时相对左侧的比例，可让中央较稳或两侧各自运动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27",
     "condition": "Dual Chorus",
     "appliesTo": [
      "Dual Chorus"
     ]
    },
    {
     "name": "Low Cut",
     "group": "湿声 EQ",
     "detail": "调高高通截止，让低音声部从尾音或调制声里退出来，保留干声低频支点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27"
    },
    {
     "name": "High Cut",
     "group": "湿声 EQ",
     "detail": "调低低通截止，减少处理声中的拨弦噪声及尖锐泛音，使效果听起来更远。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27"
    },
    {
     "name": "LFO Phase",
     "group": "Expert · 调制",
     "detail": "改变左右调制的起点差，两路不同步时声像更宽。 Random 波形没有固定的相位对齐关系。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27"
    },
    {
     "name": "LFO Type",
     "group": "Expert · 调制",
     "detail": "选调制波形。两声部时可试三角或其他波形，超过两声部采用正弦。 设备波形表含 Sine、Triangle、Square、Saw Up、Saw Down、Random、Log、Exponential、Trapezoid、Astable；可选项取决于当前算法。 调制延时时间时，瞬时音高变化取决于波形斜率；三角波会带来两档相反的音高偏移。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27"
    },
    {
     "name": "Auto Depth",
     "group": "Expert · 调制",
     "detail": "Low 或 High 随速度自动缩放深度；Off 可完全独立设置 Rate 和 Depth。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27"
    },
    {
     "name": "Phase Reverse",
     "group": "Expert · 调制",
     "detail": "左、右或两侧湿声反相，与干声混合可形成不同消长。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27"
    },
    {
     "name": "Drive",
     "group": "Expert · 调制",
     "detail": "增加类似模拟桶链芯片过载的柔和失真；0 保持清洁。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27"
    },
    {
     "name": "Width",
     "group": "Expert · 调制",
     "detail": "通过缩短右路延时制造左右差别。100% 时右路接近 1 ms，与最后输出的 Stereo Spread 不同。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27"
    },
    {
     "name": "LFO2 Rate",
     "group": "Expert · 调制",
     "detail": "次级 LFO 的速度，它会影响主 LFO 的运动，能减轻固定周期感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27"
    },
    {
     "name": "LFO2 Depth",
     "group": "Expert · 调制",
     "detail": "次级 LFO 对主调制施加的幅度，增大时主摆动更不规则。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27"
    },
    {
     "name": "Dimension Mode",
     "group": "Expert · 调制",
     "detail": "Off 关闭；Low 基本中性，Med 对应经典机架 1–3 档处理，High 对应第 4 档。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27"
    },
    {
     "name": "Stereo Spread",
     "group": "立体声",
     "detail": "设置成品效果的声场宽度。0% 将两侧合到中央，100% 保留宽度；负值互换方向。超过 ±100% 会扩大表观宽度，可合并为单声道试听。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=27",
     "range": "−200% 至 +200%"
    },
    {
     "name": "Mix",
     "group": "Mix · 输入输出",
     "detail": "将原音与处理声混合。仅听湿声便于找反馈、失谐或尾音中的问题，调好后再带回原音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Level",
     "group": "Mix · 输入输出",
     "detail": "调节整个模块的输出电平。用同一乐句反复切换旁通，匹配效果开关时的感知响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Balance",
     "group": "Mix · 输入输出",
     "detail": "向一侧调节时衰减对侧的整体输出，干声和湿声都会跟随。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass",
     "group": "Mix · 输入输出",
     "detail": "切换模块的启用状态，可用 Modifier 或脚控开关触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix · 输入输出",
     "detail": "选择旁通时声音怎样通过。Thru 直通；在支持的时间类模块中，串联选 Mute FX In 可保留干声及残响，并联选 Mute In 可保留支路的尾音。具体选项随机型及模块。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Global Mix",
     "group": "Mix · 输入输出",
     "detail": "决定是否接受 Setup → Global 的 Effects Mix 偏移，方便在不同场地一起增加或减少所选效果量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    }
   ],
   "sources": [
    {
     "title": "Fractal Audio Blocks Guide · 2026.11 · 印刷页 25",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=26"
    },
    {
     "title": "Fractal 固件 32.03 新增合唱原型（含在累计说明中）",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "title": "官方波形、占空比与相位对照 · 印刷页 111",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=112"
    }
   ],
   "works": [
    {
     "title": "Aaron Marshall · Gift of Tone",
     "detail": "Intervals 吉他手发布的 Axe-Fx III 八场景预设中有一档合唱主奏。可比较该场景与紧凑节奏场景，听合唱如何改变主奏宽度。",
     "url": "https://www.fractalaudio.com/gift-of-tone/"
    }
   ]
  },
  {
   "id": "flanger",
   "name": "Flanger",
   "zh": "镶边",
   "category": "mod",
   "intro": "极短的延时与原音相加，频谱出现一串可扫动的峰谷。把 Feedback 放低可得到近似合唱的宽度，加大则有喷气机式共振。Thru-Zero 还能让两路越过时间重合点。",
   "models": [
    {
     "name": "Analog Mono",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "在单声道里保留柔和的梳状运动，适合放在音箱之前。",
     "styles": "经典摇滚",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Analog Stereo",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "在左右间展开模拟式扫动，适合立体声清音。",
     "styles": "独立、迷幻",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "BBF-2",
     "prototype": "BOSS BF-2",
     "tone": "短延时与有棱角的反馈适合明显的喷射式扫频。",
     "styles": "后朋克、摇滚",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Binary Flange",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "用断奏试听两端间的节奏变化，加长音符更容易听出周期。",
     "styles": "电子、实验",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Cancel Flange",
     "prototype": "过零磁带镶边手法",
     "tone": "扫到等时点时干湿相消，乐句会骤然陷入低谷。",
     "styles": "迷幻",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Count of Flanging",
     "prototype": "Dream Theater《The Count of Tuscany》音色致意",
     "tone": "适合让密集失真节奏带上明显又有规律的扫动。",
     "styles": "前卫金属",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block",
     "works": [
      {
       "title": "Dream Theater《The Count of Tuscany》",
       "detail": "型号索引将 Count of Flanging 的设计与这首作品的镶边声联系起来。用相同的短句对照扫频周期，有助于把音色起伏放回节奏中。",
       "url": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block",
       "scope": "实机原型与技法"
      }
     ]
    },
    {
     "name": "Cuda Flange",
     "prototype": "Heart《Barracuda》音色致意",
     "tone": "以闷音节奏测试喷射式起伏，适合硬摇滚重复动机。",
     "styles": "硬摇滚",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block",
     "works": [
      {
       "title": "Heart《Barracuda》",
       "detail": "型号索引将 Cuda Flange 的设计与这首作品的镶边声联系起来。用相同的短句对照扫频周期，有助于把音色起伏放回节奏中。",
       "url": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block",
       "scope": "实机原型与技法"
      }
     ]
    },
    {
     "name": "D/AD 185",
     "prototype": "A/DA Flanger",
     "tone": "适合高反馈的强烈扫频，长和弦会充分暴露共振。",
     "styles": "摇滚、实验",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Deluxe Mystery",
     "prototype": "EHX Deluxe Electric Mistress",
     "tone": "调小反馈以获得接近合唱的流动感，保留清音的颗粒。",
     "styles": "新浪潮、经典摇滚",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Digital Mono",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "整齐的单声道梳状声，适合测试 Manual 位置。",
     "styles": "流行、电子",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Digital Stereo",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "数字式扫频在两侧展开，便于做精确同步的宽音色。",
     "styles": "电子、前卫",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Electric Mystery",
     "prototype": "EHX Electric Mistress",
     "tone": "适合缓慢而有流动感的清音或和弦；较低反馈避免过强的喷射感。",
     "styles": "新浪潮、经典摇滚",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "FAS Flanger",
     "prototype": "Fractal 原创",
     "tone": "Fractal 自有设计，可从这里调整时间边界和反馈得到个人版本。",
     "styles": "实验、融合",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Harmonoflange",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "以持续音试听梳状峰对各次泛音的强调。",
     "styles": "电子、前卫",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Hemisflange",
     "prototype": "Rush《Hemispheres》音色致意",
     "tone": "适合给宽和弦叠上镶边扫动。",
     "styles": "前卫摇滚",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block",
     "works": [
      {
       "title": "Rush《Hemispheres》",
       "detail": "型号索引将 Hemisflange 的设计与这首作品的镶边声联系起来。用相同的短句对照扫频周期，有助于把音色起伏放回节奏中。",
       "url": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block",
       "scope": "实机原型与技法"
      }
     ]
    },
    {
     "name": "Lofty Flange",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "用较高把位长音听共振的高端位置，适合空间式点缀。",
     "styles": "配乐",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Manual Thru-Zero Flanger",
     "prototype": "手控过零磁带镶边",
     "tone": "由手动或踏板推过等时位置，扫速取决于操作者。",
     "styles": "实验、迷幻",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Melodic Flange",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "以持续单音试听共振和乐句音高之间的关系。",
     "styles": "前卫",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "MXF-117",
     "prototype": "MXR M117 Flanger",
     "tone": "经典模拟镶边式的浓密喷射感，适合在失真前做标志性节奏。",
     "styles": "硬摇滚",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block",
     "works": [
      {
       "title": "Van Halen《And the Cradle Will Rock…》",
       "detail": "MXR/Dunlop 将这首录音和《Unchained》中的镶边归于其 MXR Flanger。可在强力和弦上对照短延时共振扫过泛音的速度。",
       "url": "https://www.jimdunlop.com/mxr-evh117-flanger/",
       "scope": "原型录音器材"
      }
     ]
    },
    {
     "name": "Pop Flanger",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "以低混合量给清音增加摆动，适合保持紧凑的节奏。",
     "styles": "流行",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Scion Stereo Flange",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "用两声道试听扫动错位，适合处理已有立体声的声音。",
     "styles": "融合、流行",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Spirit Flange",
     "prototype": "Rush《The Spirit of Radio》音色致意",
     "tone": "在明亮的分解和弦上试听扫过泛音的运动。",
     "styles": "前卫摇滚",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block",
     "works": [
      {
       "title": "Rush《The Spirit of Radio》",
       "detail": "型号索引将 Spirit Flange 的设计与这首作品的镶边声联系起来。用相同的短句对照扫频周期，有助于把音色起伏放回节奏中。",
       "url": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block",
       "scope": "实机原型与技法"
      }
     ]
    },
    {
     "name": "Starship Flanger",
     "prototype": "Yes《Starship Trooper》音色致意",
     "tone": "让延音在宽和弦后继续扫动，适合长段落铺陈。",
     "styles": "前卫摇滚",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block",
     "works": [
      {
       "title": "Yes《Starship Trooper》",
       "detail": "型号索引将 Starship Flanger 的设计与这首作品的镶边声联系起来。用相同的短句对照扫频周期，有助于把音色起伏放回节奏中。",
       "url": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block",
       "scope": "实机原型与技法"
      }
     ]
    },
    {
     "name": "Step Flanger",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "扫描分成离散台阶；适合按拍点出现的电子化节奏。",
     "styles": "电子、实验",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Stereo Jet",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "左右声场包围的喷射扫动，失真和弦能提供更多泛音。",
     "styles": "硬摇滚",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Thru-Zero",
     "prototype": "过零镶边手法",
     "tone": "扫过两路时间完全重合的位置，可得到明显的抽空感。",
     "styles": "迷幻",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Trippy Flanger",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "适合在连续长音上试听特殊运动轨迹。",
     "styles": "迷幻、实验",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Tubular",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "用较强的梳状共振给音色加上管状、带金属腔体的感觉。",
     "styles": "工业、实验",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Vowel Flanger",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "移动中的共振类似口型变化，适合有节奏的单音。",
     "styles": "放克、实验",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "Zero Flanger",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "用持续和弦检查接近等时点的频谱抵消。",
     "styles": "迷幻",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "name": "80’s Rack Flanger",
     "prototype": "Fractal 镶边工厂设置",
     "tone": "适合放在音箱后，用宽立体声重现机架年代的镶边层次。",
     "styles": "机架流行、融合",
     "group": "镶边类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "型号",
     "detail": "切换模型并载入相应初值。更改前可把当前调法复制到另一 Channel，以便同音量比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=49"
    },
    {
     "name": "Rate",
     "group": "速度",
     "detail": "决定一个调制周期的速度。较慢时容易听清整次起伏，较快时持续音会出现颤动；手动调速时将 Tempo 设为 None。 在可同步的类型中调至最左可跟随控制器 LFO1。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=49"
    },
    {
     "name": "Tempo",
     "group": "速度",
     "detail": "用音符时值把周期锁定到系统 BPM。例如 120 BPM 的四分音符对应 2 Hz；选 None 恢复 Rate。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=49"
    },
    {
     "name": "Depth",
     "group": "Basic · 梳状扫频",
     "detail": "决定 LFO 接管扫频的程度。最小时 Manual 独自控制，最大时完全由 LFO 扫动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "Feedback",
     "group": "Basic · 梳状扫频",
     "detail": "越接近任一端，共振越强。负反馈令音色偏空、有口型感，极值可能振荡。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50",
     "range": "−100 至 +100"
    },
    {
     "name": "Manual",
     "group": "Basic · 梳状扫频",
     "detail": "手动指定最低与最高延时之间的位置，最适合 Depth 归零后用踏板扫动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50",
     "range": "0–10"
    },
    {
     "name": "Bass Focus",
     "group": "Basic · 梳状扫频",
     "detail": "削弱湿路低音并补偿干路低频，使低音根基稳定，调制留在中高频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "Drive",
     "group": "Basic · 梳状扫频",
     "detail": "模拟桶链芯片被推热时的柔和削波；0 保持干净。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "Low Cut",
     "group": "湿声 EQ",
     "detail": "调高高通截止，让低音声部从尾音或调制声里退出来，保留干声低频支点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "High Cut",
     "group": "湿声 EQ",
     "detail": "调低低通截止，减少处理声中的拨弦噪声及尖锐泛音，使效果听起来更远。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "Low Cut Slope / Low Cut Order",
     "group": "Expert · 湿声滤波",
     "detail": "决定低切截止以下每个倍频程的衰减速度。斜率越陡，低频边界越明确。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "High Cut Slope / High Cut Order",
     "group": "Expert · 湿声滤波",
     "detail": "决定高切截止以上的衰减速度。浅斜率保留高频的渐变，陡斜率更容易做窄带音色。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "Minimum Time",
     "group": "Expert · 延时与相位",
     "detail": "规定可扫到的最短延时。缩短会把梳齿共振移向高处。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50",
     "range": "总扫动区间约 0.340–20 ms"
    },
    {
     "name": "Maximum Time",
     "group": "Expert · 延时与相位",
     "detail": "规定最长延时。和下限拉开会让扫频跨过更宽的频域。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "Thru-Zero",
     "group": "Expert · 延时与相位",
     "detail": "Off 是普通镶边。Auto 在等时点两侧来回扫；Manual 允许手动从零点推开。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "Dry Delay",
     "group": "Expert · 延时与相位",
     "detail": "在过零模式中移动干声的时间参考，改变最强相消发生在周期的哪一段。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "Phase Reverse",
     "group": "Expert · 延时与相位",
     "detail": "反相左、右或两侧湿路。两边都反相、反馈很低时，过零抵消尤其明显。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "LFO Type",
     "group": "Expert · 延时与相位",
     "detail": "选择扫频波形，正弦圆滑，随机或方波会明显跳变。 设备波形表含 Sine、Triangle、Square、Saw Up、Saw Down、Random、Log、Exponential、Trapezoid、Astable；可选项取决于当前算法。 调制延时时间时，瞬时音高变化取决于波形斜率；三角波会带来两档相反的音高偏移。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "LFO Phase",
     "group": "Expert · 延时与相位",
     "detail": "设置左右波形错位。0° 同步，180° 两边反向运动。 Random 波形没有固定的相位对齐关系。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "LFO Bypass Reset",
     "group": "Expert · 延时与相位",
     "detail": "启用时让每次打开效果都从固定扫频位置开始；Off 让振荡器持续运行。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "LFO High Cut",
     "group": "Expert · 延时与相位",
     "detail": "平滑 LFO 的尖角，降低可减少跳变产生的点击；调制速率变慢时可跟着下调。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50",
     "range": "最高 50 Hz"
    },
    {
     "name": "LFO Quantize",
     "group": "Expert · 延时与相位",
     "detail": "把连续扫动切成离散台阶，适合类似采样保持的纹理。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "Auto Depth",
     "group": "Expert · 延时与相位",
     "detail": "Off 独立调速与幅度；Low、Med、High 自动补偿随速度变化的深度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "VCO Response",
     "group": "Expert · 延时与相位",
     "detail": "选择时间随控制电压变化的曲线。Linear、Exponential 和 Square-Law 使扫描在不同频段停留不同。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "Exponent",
     "group": "Expert · 延时与相位",
     "detail": "Exponential 模式下控制曲线幂值；大于 1 时在短延时、高共振音高处停留更久。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=50"
    },
    {
     "name": "Stereo Spread",
     "group": "立体声",
     "detail": "设置成品效果的声场宽度。0% 将两侧合到中央，100% 保留宽度；负值互换方向。超过 ±100% 会扩大表观宽度，可合并为单声道试听。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=51",
     "range": "−200% 至 +200%"
    },
    {
     "name": "Mix",
     "group": "Mix · 输入输出",
     "detail": "将原音与处理声混合。仅听湿声便于找反馈、失谐或尾音中的问题，调好后再带回原音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Level",
     "group": "Mix · 输入输出",
     "detail": "调节整个模块的输出电平。用同一乐句反复切换旁通，匹配效果开关时的感知响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Balance",
     "group": "Mix · 输入输出",
     "detail": "向一侧调节时衰减对侧的整体输出，干声和湿声都会跟随。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass",
     "group": "Mix · 输入输出",
     "detail": "切换模块的启用状态，可用 Modifier 或脚控开关触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix · 输入输出",
     "detail": "选择旁通时声音怎样通过。Thru 直通；在支持的时间类模块中，串联选 Mute FX In 可保留干声及残响，并联选 Mute In 可保留支路的尾音。具体选项随机型及模块。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Global Mix",
     "group": "Mix · 输入输出",
     "detail": "决定是否接受 Setup → Global 的 Effects Mix 偏移，方便在不同场地一起增加或减少所选效果量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    }
   ],
   "sources": [
    {
     "title": "Fractal Audio Blocks Guide · 2026.11 · 印刷页 48",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=49"
    },
    {
     "title": "型号原型与作品索引 · Fractal Audio Wiki",
     "url": "https://wiki.fractalaudio.com/wiki/index.php?title=Flanger_block"
    },
    {
     "title": "官方波形、占空比与相位对照 · 印刷页 111",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=112"
    }
   ],
   "works": [
    {
     "title": "Heart《Barracuda》与 Van Halen《Unchained》",
     "detail": "官方指南列出的镶边听辨例。用短促闷音对照 Cuda Flange 与 MXF-117，听扫动在节奏中何时最明显。",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=49"
    }
   ]
  },
  {
   "id": "phaser",
   "name": "Phaser",
   "zh": "相移与 Uni-Vibe",
   "category": "mod",
   "intro": "串联全通滤波器改变相位，与原音混合后产生扫动的凹口。级数控制峰谷的复杂度，Vibe 模式还可调灯泡驱动及各级的电路特性。",
   "models": [
    {
     "name": "Digital Mono",
     "prototype": "Fractal 相移工厂设置",
     "tone": "单声道扫频聚焦，适合置于失真前聆听峰谷变化。",
     "styles": "摇滚",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Digital Stereo",
     "prototype": "Fractal 相移工厂设置",
     "tone": "左右相位错开可形成比单声道更宽的绕动感。",
     "styles": "流行、氛围",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Script 45",
     "prototype": "MXR Script Phase 45",
     "tone": "两级相移的痕迹较轻，适合用在细腻的清音节奏。",
     "styles": "复古、放克",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Script 90",
     "prototype": "早期 MXR Script Phase 90",
     "tone": "四级相移带来明显又顺滑的扫动，适合随拨弦轻微起伏。",
     "styles": "经典摇滚",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Block 90",
     "prototype": "后期 MXR Block Phase 90",
     "tone": "反馈令扫频比 Script 型更突出，适合有增益的节奏。",
     "styles": "硬摇滚",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Classic Vibe",
     "prototype": "Fulltone Deja-Vibe，源自 Shin-ei Uni-Vibe",
     "tone": "光控式不对称脉动，长音能听出一吸一推。",
     "styles": "迷幻、蓝调",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Stereo 8-Stage",
     "prototype": "Fractal 相移工厂设置",
     "tone": "八级串接使凹口更多，立体声展开后适合长和弦。",
     "styles": "前卫、电子",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Barber Pole",
     "prototype": "Shepard 音高错觉式相移",
     "tone": "让扫频产生似乎永远向同一方向移动的错觉。",
     "styles": "实验、配乐",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Stripe 90",
     "prototype": "MXR EVH Phase 90",
     "tone": "EVH 系列相移音色，适合有泛音的强力和弦。",
     "styles": "硬摇滚",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Naughty Rock",
     "prototype": "EHX Bad Stone",
     "tone": "六级结构的沟槽感，手动固定扫描可找出特别突出的频段。",
     "styles": "车库、迷幻",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "FAS Vibe",
     "prototype": "Fractal 原创 Uni-Vibe 变体",
     "tone": "Fractal 设计的光控式脉动，可用于延长尾音的空间层次。",
     "styles": "迷幻",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Treadle Phaser",
     "prototype": "Morley Pro PFA Phaser",
     "tone": "适合把 Manual 接表情踏板，按每句旋律决定扫频位置。",
     "styles": "放克、实验",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Virtuoso Phaser",
     "prototype": "Maestro MP-1",
     "tone": "六级电路式宽扫频，适合让失真单音在各凹口间穿过。",
     "styles": "经典摇滚",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Borg Phaser",
     "prototype": "Korg PHS-1",
     "tone": "用速度与强度建立明显的节奏性起伏。",
     "styles": "放克、电子",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Ultra-Super-Mega Phaser",
     "prototype": "Fractal 相移工厂设置",
     "tone": "作为强烈扫动的起点，可逐步收窄频段使主音更稳。",
     "styles": "实验、前卫",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Mutated Twin-Phaser",
     "prototype": "Mu-Tron Bi-Phase",
     "tone": "可做双通道互相错开的多级相移，适合宽立体声长音。",
     "styles": "融合、迷幻",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Modern Vibe",
     "prototype": "带现代缓冲与 LFO 的 Uni-Vibe 衍生设计",
     "tone": "现代输入缓冲与 LFO 的 Vibe 变体，可尝试在低速与快速间切换。",
     "styles": "蓝调、独立",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "Hoodoo Vibe",
     "prototype": "Fractal Vibe 系列",
     "tone": "用单音与分解和弦试听其光控式脉动；可在较低混合量下衬托拨弦。",
     "styles": "迷幻、蓝调",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "name": "RT Vibe",
     "prototype": "Fractal Vibe 系列",
     "tone": "适合以持续和弦对照不同 Vibe 设置的脉动周期及重音。",
     "styles": "复古、迷幻",
     "group": "相移类型",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "型号",
     "detail": "切换模型并载入相应初值。更改前可把当前调法复制到另一 Channel，以便同音量比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=74"
    },
    {
     "name": "Rate",
     "group": "速度",
     "detail": "决定一个调制周期的速度。较慢时容易听清整次起伏，较快时持续音会出现颤动；手动调速时将 Tempo 设为 None。 在可同步的类型中调至最左可跟随控制器 LFO1。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=74"
    },
    {
     "name": "Tempo",
     "group": "速度",
     "detail": "用音符时值把周期锁定到系统 BPM。例如 120 BPM 的四分音符对应 2 Hz；选 None 恢复 Rate。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=74"
    },
    {
     "name": "Depth",
     "group": "Basic · 相位网络",
     "detail": "决定自动扫描幅度，归零后由 Manual 手动扫描，调满后完全交给 LFO。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "Feedback",
     "group": "Basic · 相位网络",
     "detail": "回送相移后的信号，增加峰谷对比；负反馈和正反馈的音色不同。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "Manual",
     "group": "Basic · 相位网络",
     "detail": "指定静态扫描位置；配合 Depth=0 及表情踏板可做手控扫频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "Tone",
     "group": "Basic · 相位网络",
     "detail": "只调湿路整体明暗，保留原音的频谱。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "Order",
     "group": "Basic · 相位网络",
     "detail": "设全通相移级数；级数越多峰谷越密，强失真中尤其明显。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75",
     "range": "2 至 12 级，按 2 级递增"
    },
    {
     "name": "Feedback Point",
     "group": "Basic · 相位网络",
     "detail": "选择反馈注入相位链的哪一级；0 在整链之前，1 为第一级。改变位置可在相同反馈量下换质感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "Minimum Frequency",
     "group": "Basic · 相位网络",
     "detail": "确定扫频的低端，抬高后减轻低音的起伏。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "Maximum Frequency",
     "group": "Basic · 相位网络",
     "detail": "确定扫频高端；降低可把调制集中在中低频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "LFO Type",
     "group": "Expert · 控制及电路",
     "detail": "选择控制扫动的波形。可从正弦的平滑运动转为非对称或阶跃运动。 设备波形表含 Sine、Triangle、Square、Saw Up、Saw Down、Random、Log、Exponential、Trapezoid、Astable；可选项取决于当前算法。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "LFO Phase",
     "group": "Expert · 控制及电路",
     "detail": "指定左右调制相差，0° 同步，180° 两边反向扫动。 Random 波形没有固定的相位对齐关系。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "LFO Quantize",
     "group": "Expert · 控制及电路",
     "detail": "让平滑轨迹量化成台阶，短音中可形成合成器般节奏。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "LFO Shape",
     "group": "Expert · 控制及电路",
     "detail": "改变调制波形曲线；Astable 波形从较三角的斜坡到更接近方形的停留。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "LFO High Cut",
     "group": "Expert · 控制及电路",
     "detail": "平滑波形转角；上限 50 Hz 几乎不滤，降低可减少跳变噪音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "VCR Type",
     "group": "Expert · 控制及电路",
     "detail": "选择虚拟压控电阻响应，如 Linear、Exponential、JFET 或 Photocell，改变扫频随电压的运动方式。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "VCR Bias",
     "group": "Expert · 控制及电路",
     "detail": "移动虚拟电阻的偏置工作点，0 为理想偏置，负值可让一部分扫动进入截止。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "VCR Shape",
     "group": "Expert · 控制及电路",
     "detail": "Exponential 的曲线形状。较高值让扫动在高频处停留更久。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "Photocell Attack",
     "group": "Expert · 控制及电路",
     "detail": "光敏电阻变亮时的响应速度；加长可使扫动上行有惯性。仅 Photocell。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "Photocell Release",
     "group": "Expert · 控制及电路",
     "detail": "光敏电阻恢复的时间，缩短会使脉动变得更不平滑。仅 Photocell。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "LFO Reset on Bypass",
     "group": "Expert · 控制及电路",
     "detail": "Off 自由运行；0°、90°、180° 或 270° 使启用时从该相位开始。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "LFO Mode",
     "group": "Expert · 控制及电路",
     "detail": "Normal 的摆幅较独立；Univibe 让摆幅跟随速度增加，模仿光控电路。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75"
    },
    {
     "name": "Sweep Direction",
     "group": "Expert · 控制及电路",
     "detail": "选择听感持续往上或往下的扫动方向。仅 Barber Pole。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75",
     "appliesTo": [
      "Barber Pole"
     ]
    },
    {
     "name": "Filter Q",
     "group": "Expert · 控制及电路",
     "detail": "与 Feedback 一起决定连续扫频的突出程度。仅 Barber Pole。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75",
     "appliesTo": [
      "Barber Pole"
     ]
    },
    {
     "name": "Low Cut",
     "group": "湿声 EQ",
     "detail": "调高高通截止，让低音声部从尾音或调制声里退出来，保留干声低频支点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75",
     "range": "20–200 Hz"
    },
    {
     "name": "High Cut",
     "group": "湿声 EQ",
     "detail": "调低低通截止，减少处理声中的拨弦噪声及尖锐泛音，使效果听起来更远。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=75",
     "range": "2–20 kHz"
    },
    {
     "name": "Stage Res",
     "group": "Expert · Vibe 电路",
     "detail": "以 4.7 kΩ 为参考调节各级相移网络的相对电阻，改变各级凹口的分布；可用持续音比较相位峰谷变化。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Vibe 模式，固件 33.02 起",
     "appliesTo": [
      "Classic Vibe",
      "FAS Vibe",
      "Modern Vibe",
      "Hoodoo Vibe",
      "RT Vibe"
     ]
    },
    {
     "name": "Lamp Bias",
     "group": "Expert · Vibe 电路",
     "detail": "调节灯泡驱动器的静态直流电流，改变没有调制时的亮度工作点。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Vibe 模式，固件 33.02 起",
     "appliesTo": [
      "Classic Vibe",
      "FAS Vibe",
      "Modern Vibe",
      "Hoodoo Vibe",
      "RT Vibe"
     ]
    },
    {
     "name": "Lamp Drive Res",
     "group": "Expert · Vibe 电路",
     "detail": "调节驱动级发射极电阻及增益。电阻越小，驱动增益越高，光控扫动的响应随之变化。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "condition": "Vibe 模式，固件 33.02 起",
     "appliesTo": [
      "Classic Vibe",
      "FAS Vibe",
      "Modern Vibe",
      "Hoodoo Vibe",
      "RT Vibe"
     ]
    },
    {
     "name": "Mix",
     "group": "Mix · 输入输出",
     "detail": "将原音与处理声混合。仅听湿声便于找反馈、失谐或尾音中的问题，调好后再带回原音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Level",
     "group": "Mix · 输入输出",
     "detail": "调节整个模块的输出电平。用同一乐句反复切换旁通，匹配效果开关时的感知响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Balance",
     "group": "Mix · 输入输出",
     "detail": "向一侧调节时衰减对侧的整体输出，干声和湿声都会跟随。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass",
     "group": "Mix · 输入输出",
     "detail": "切换模块的启用状态，可用 Modifier 或脚控开关触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix · 输入输出",
     "detail": "选择旁通时声音怎样通过。Thru 直通；在支持的时间类模块中，串联选 Mute FX In 可保留干声及残响，并联选 Mute In 可保留支路的尾音。具体选项随机型及模块。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Global Mix",
     "group": "Mix · 输入输出",
     "detail": "决定是否接受 Setup → Global 的 Effects Mix 偏移，方便在不同场地一起增加或减少所选效果量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    }
   ],
   "sources": [
    {
     "title": "Fractal Audio Blocks Guide · 2026.11 · 印刷页 73",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=74"
    },
    {
     "title": "原型与设计者访谈摘录 · Fractal Audio Wiki",
     "url": "https://wiki.fractalaudio.com/wiki/index.php?title=Phaser_block"
    },
    {
     "title": "固件 33.02 · Vibe 新参数",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "title": "官方波形、占空比与相位对照 · 印刷页 111",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=112"
    }
   ],
   "works": [
    {
     "title": "Jimi Hendrix《Machine Gun》",
     "detail": "官方指南将此曲列作相移效果听辨例。持续音上可听出 Uni-Vibe 式脉动。尝试 Classic Vibe 的 Rate，再用 Mix 调出原音与扫动的合适比例。",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=74"
    }
   ]
  },
  {
   "id": "reverb",
   "name": "Reverb",
   "zh": "混响",
   "category": "time",
   "intro": "从短房间反射到弹簧、板式与移调残响都有独立起点。Time 决定尾音多久消失，Size 决定反射间距和空间印象。Plate、Spring 与房间类使用不同的编辑页。",
   "models": [
    {
     "name": "Chamber: Deep Chamber",
     "prototype": "Fractal 回声室算法",
     "tone": "较有纵深的室内反射，适合让近拾旋律向身后延伸。",
     "styles": "流行、录音室摇滚",
     "group": "Chamber",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Chamber: Large Chamber",
     "prototype": "Fractal 回声室算法",
     "tone": "大回声室；与较小的型号等湿量对照，听反射间距。",
     "styles": "流行、录音室摇滚",
     "group": "Chamber",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Chamber: Medium Chamber",
     "prototype": "Fractal 回声室算法",
     "tone": "清晰度与余韵折中，适合在节奏与主奏之间复用。",
     "styles": "流行、录音室摇滚",
     "group": "Chamber",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Chamber: Small Chamber",
     "prototype": "Fractal 回声室算法",
     "tone": "偏近的墙面反射配合短衰减，可给断奏添上紧凑空间。",
     "styles": "流行、录音室摇滚",
     "group": "Chamber",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Cloud: Cirrocumulus",
     "prototype": "Fractal Cloud 云状空间算法",
     "tone": "可用高音泛音测试细碎、轻盈的空间层，音量渐强有助于隐藏拨片起音。",
     "styles": "氛围、后摇、配乐",
     "group": "Cloud",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Cloud: Cumulonimbus",
     "prototype": "Fractal Cloud 云状空间算法",
     "tone": "适合作为大面积持续声床，长和弦时留意低频积累。",
     "styles": "氛围、后摇、配乐",
     "group": "Cloud",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Cloud: Nimbostratus",
     "prototype": "Fractal Cloud 云状空间算法",
     "tone": "适合将单音铺成连续背景；低切可为主音让出低中频。",
     "styles": "氛围、后摇、配乐",
     "group": "Cloud",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Cloud: Stratocumulus",
     "prototype": "Fractal Cloud 云状空间算法",
     "tone": "适合比较尾部纹理的起伏，拨弦后停顿等待空间展开。",
     "styles": "氛围、后摇、配乐",
     "group": "Cloud",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Echo: Echo Hall",
     "prototype": "Fractal 延时与混响组合",
     "tone": "可辨重复带入大厅尾音；用 Predelay Feedback 调整重复次数。",
     "styles": "流行、氛围、独奏",
     "group": "Echo",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Echo: Echo Pitch Plate",
     "prototype": "Fractal 延时与混响组合",
     "tone": "将拍点、音高层和板式光泽叠在一起，旋律留白处尤其明显。",
     "styles": "流行、氛围、独奏",
     "group": "Echo",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Echo: Echo Plate",
     "prototype": "Fractal 延时与混响组合",
     "tone": "在可辨延时后接平滑板式衰减，比普通 Plate 更容易听出重复节奏。",
     "styles": "流行、氛围、独奏",
     "group": "Echo",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Echo: Echo Room",
     "prototype": "Fractal 延时与混响组合",
     "tone": "短空间与延时可以同时使用，适合只想占一个模块的清音场景。",
     "styles": "流行、氛围、独奏",
     "group": "Echo",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Echo: Fields Of Pyrite",
     "prototype": "Fractal 延时与混响组合",
     "tone": "适合用长音比较离散重复与延展的残响，可调 Pre-Delay Mix 分离两者。",
     "styles": "流行、氛围、独奏",
     "group": "Echo",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Asylum",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "用单个短音测听反射的起伏，适合带戏剧性的建筑空间感。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Chorus Hall",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "尾音带调制，长和弦会比短闷音更容易听出柔软的晃动。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Colosseum",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "适合延展到乐句之后的大场景，降低 Early Level 能把声源进一步拉远。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Concert Hall",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "音乐厅式连贯尾音，适合为旋律增加空间又保留辨识度。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Large Deep Hall",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "同时强调尺度和纵深，先以 Pre-Delay 保留独奏起音再增加湿量。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Large Hall",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "大编制或长线条独奏可使用的通用大堂；频段拥挤时先缩 Low Freq Time。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Marble Hall",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "硬表面空间意象；用明亮断奏检查反射是否太抢耳。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Mechanic’s Hall",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "厅堂命名的空间设计，慢乐句可听清早期反射到长尾的交接。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Medium Hall",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "介于小厅与大片尾音之间，适合需要前后层次的常规编曲。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Music Hall",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "以自然乐厅感衬托木吉他或清音独奏，少量湿声即可听出后墙。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Nashville Church",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "教堂类长尾，适合延展和弦；切换和声时留意上一和弦的残留。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: North Church",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "教堂式空间，宜和 South Church 用相同干声比较起音与尾音分布。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Opera House",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "较大的演出空间意象；预延时能保留原音的位置感。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Small Hall",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "较紧凑的大厅反射，适合速度较快又需要有厅感的旋律。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: South Church",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "与 North Church 比较同一拨弦的早反射和扩散，选择更贴近所需距离的一款。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: St. Albans Cathedral",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "以大教堂为意象的空间，适合极慢的持续旋律或泛音。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: St. George’s Church",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "用舒缓和弦体会教堂式残响，低频衰减可控制和声层间的重叠。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Symphony Hall",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "适合把旋律放进大编制的厅堂背景；调 Late Level 可避免遮住前景。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Tunnel",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "狭长通道式空间，清脆短音更能听见回返的方向感。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: Wide Hall",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "横向展开的大堂，适合双箱或耳机；混成单声道可检查中央厚度。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Hall: York Minster Cathedral",
     "prototype": "Fractal 大厅／建筑声学算法，名称指向空间意象",
     "tone": "大教堂空间意象，建议先用单音等待尾声完全消散再决定 Time。",
     "styles": "独奏、器乐、电影配乐",
     "group": "Hall",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Huge: Cavern",
     "prototype": "Fractal 超大空间算法",
     "tone": "洞穴式尺度，长余韵适合稀疏音符，干湿距离对比强烈。",
     "styles": "氛围、电影配乐、实验",
     "group": "Huge",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Huge: Deep Space",
     "prototype": "Fractal 超大空间算法",
     "tone": "适合几乎无边界的声音背景；降低湿路高切可使它退得更远。",
     "styles": "氛围、电影配乐、实验",
     "group": "Huge",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Huge: Gymnasium",
     "prototype": "Fractal 超大空间算法",
     "tone": "体育馆意象的反射；用拍弦试出墙面反射是否足够明显。",
     "styles": "氛围、电影配乐、实验",
     "group": "Huge",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Huge: Ice Castle",
     "prototype": "Fractal 超大空间算法",
     "tone": "以明亮音源试听巨大空间中的高频留存，适合戏剧性点缀。",
     "styles": "氛围、电影配乐、实验",
     "group": "Huge",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Huge: Mausoleum",
     "prototype": "Fractal 超大空间算法",
     "tone": "厚重封闭空间意象；用低音和弦测试中低频是否需要削减。",
     "styles": "氛围、电影配乐、实验",
     "group": "Huge",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Huge: Stone Quarry",
     "prototype": "Fractal 超大空间算法",
     "tone": "大型石壁意象，重音与静默相间时更易分辨反射层次。",
     "styles": "氛围、电影配乐、实验",
     "group": "Huge",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Huge: Warehouse",
     "prototype": "Fractal 超大空间算法",
     "tone": "大仓库式空间，可给较干的节奏或打击音加上工业感。",
     "styles": "氛围、电影配乐、实验",
     "group": "Huge",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Plate: Gold Plate",
     "prototype": "虚拟金属板与拾音器",
     "tone": "有光泽的板式尾音，适合衬在人声式旋律后方。",
     "styles": "流行、录音室独奏、摇滚",
     "group": "Plate",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Plate: Large Plate",
     "prototype": "虚拟金属板与拾音器",
     "tone": "较大板面的延展感，适合慢速主奏，调 Dispersion 可改变起音的飞溅。",
     "styles": "流行、录音室独奏、摇滚",
     "group": "Plate",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Plate: London Plate",
     "prototype": "EMT 140 风格金属板混响",
     "tone": "录音室大板式的平滑光泽，可调拾音器间距试听宽度。",
     "styles": "流行、录音室独奏、摇滚",
     "group": "Plate",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Plate: Medium Plate",
     "prototype": "虚拟金属板与拾音器",
     "tone": "中等尺度的板声，容易与主奏融在一起，不需要模拟具体房间。",
     "styles": "流行、录音室独奏、摇滚",
     "group": "Plate",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Plate: Small Plate",
     "prototype": "虚拟金属板与拾音器",
     "tone": "紧凑而连续的板声，短句之间能较快腾出空间。",
     "styles": "流行、录音室独奏、摇滚",
     "group": "Plate",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Plate: Sun Plate",
     "prototype": "虚拟金属板与拾音器",
     "tone": "适合以较低湿量给复古独奏添加板式亮边。",
     "styles": "流行、录音室独奏、摇滚",
     "group": "Plate",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Plate: Vocal Plate",
     "prototype": "虚拟金属板与拾音器",
     "tone": "以唱句般的单音测试是否托住尾音，可调预延时保留咬字式起音。",
     "styles": "流行、录音室独奏、摇滚",
     "group": "Plate",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Room: Ambience",
     "prototype": "Fractal 房间反射算法",
     "tone": "很少湿声就能给近拾声音加一圈环境边缘，适合保持干净的混音。",
     "styles": "流行、清音、近距离录音",
     "group": "Room",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Room: Drum Room",
     "prototype": "Fractal 房间反射算法",
     "tone": "适合拍弦、闷音和打击性节奏，短音能清楚揭示早期反射。",
     "styles": "流行、清音、近距离录音",
     "group": "Room",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Room: Hallway",
     "prototype": "Fractal 房间反射算法",
     "tone": "走廊式纵向空间，与常规房间对照更易听清方向性反射。",
     "styles": "流行、清音、近距离录音",
     "group": "Room",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Room: Huge Room",
     "prototype": "Fractal 房间反射算法",
     "tone": "房间家族中尺度较大，保留早期反射时仍有明确墙面感。",
     "styles": "流行、清音、近距离录音",
     "group": "Room",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Room: Large Room",
     "prototype": "Fractal 房间反射算法",
     "tone": "适合让干燥独奏形成较大的近场空间，尾音比大堂更贴身。",
     "styles": "流行、清音、近距离录音",
     "group": "Room",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Room: Large Tiled Room",
     "prototype": "Fractal 房间反射算法",
     "tone": "硬质瓷砖房意象，宜用高频较多的断奏试听反射亮度。",
     "styles": "流行、清音、近距离录音",
     "group": "Room",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Room: Large Wooden Room",
     "prototype": "Fractal 房间反射算法",
     "tone": "木质房间意象，可比较与 Tiled Room 在高频衰减上的听感。",
     "styles": "流行、清音、近距离录音",
     "group": "Room",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Room: Medium Room",
     "prototype": "Fractal 房间反射算法",
     "tone": "通用的中型房间，可用来给多条干录轨统一空间。",
     "styles": "流行、清音、近距离录音",
     "group": "Room",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Room: Recording Studio A",
     "prototype": "Fractal 房间反射算法",
     "tone": "录音室空间 A，适合同一乐句与 Studio C 比较早反射位置。",
     "styles": "流行、清音、近距离录音",
     "group": "Room",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Room: Recording Studio C",
     "prototype": "Fractal 房间反射算法",
     "tone": "录音室空间 C，适合作近拾电吉他的空间底色。",
     "styles": "流行、清音、近距离录音",
     "group": "Room",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Room: Small Room",
     "prototype": "Fractal 房间反射算法",
     "tone": "短而贴近，适合希望音符仍然停得干净的紧凑节奏。",
     "styles": "流行、清音、近距离录音",
     "group": "Room",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Room: Studio",
     "prototype": "Fractal 房间反射算法",
     "tone": "录音室式空间起点，适合把中心干声轻轻放回房间。",
     "styles": "流行、清音、近距离录音",
     "group": "Room",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Sfx: Andromeda",
     "prototype": "Fractal 创意空间参数组合",
     "tone": "适合拉长单音作背景，注意尾音中是否出现额外音高或周期运动。",
     "styles": "实验、电子、配乐",
     "group": "Sfx",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Sfx: Aquarius",
     "prototype": "Fractal 创意空间参数组合",
     "tone": "用缓慢音量渐强揭示湿声质地，适合与干燥短句交替。",
     "styles": "实验、电子、配乐",
     "group": "Sfx",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Sfx: Capricorn",
     "prototype": "Fractal 创意空间参数组合",
     "tone": "从较低音域试听其创意尾音，以低切避免与贝斯争位。",
     "styles": "实验、电子、配乐",
     "group": "Sfx",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Sfx: Centaurus",
     "prototype": "Fractal 创意空间参数组合",
     "tone": "适合把持续旋律扩展为声场，先听全湿再确定混合量。",
     "styles": "实验、电子、配乐",
     "group": "Sfx",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Sfx: Gemini",
     "prototype": "Fractal 创意空间参数组合",
     "tone": "试用双音和弦观察两种音高在尾音中如何叠合。",
     "styles": "实验、电子、配乐",
     "group": "Sfx",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Sfx: Pegasus",
     "prototype": "Fractal 创意空间参数组合",
     "tone": "用高音泛音作开阔的配乐式点缀，高切可控制明亮程度。",
     "styles": "实验、电子、配乐",
     "group": "Sfx",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Sfx: Pleiades",
     "prototype": "Fractal 创意空间参数组合",
     "tone": "密集反射适合构成星点式背景，留白方便听清每段余音。",
     "styles": "实验、电子、配乐",
     "group": "Sfx",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Sfx: Sagittarius",
     "prototype": "Fractal 创意空间参数组合",
     "tone": "用清晰的断奏和长停顿辨认特殊尾音，再设定发送量。",
     "styles": "实验、电子、配乐",
     "group": "Sfx",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Sfx: Ursa Major",
     "prototype": "Fractal 创意空间参数组合",
     "tone": "适合做大块持续空间，分频衰减能保持低声部轮廓。",
     "styles": "实验、电子、配乐",
     "group": "Sfx",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Spring: British Spring",
     "prototype": "Fractal 弹簧箱电路与机械色散模型",
     "tone": "可搭配英式破音，短促闷弦能突出弹簧的回弹。",
     "styles": "冲浪、蓝调、复古摇滚",
     "group": "Spring",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Spring: Deluxe Spring",
     "prototype": "Fractal 弹簧箱电路与机械色散模型",
     "tone": "适合给美式清音加熟悉的弹簧尾巴，轻弹和重弹的起音对比明显。",
     "styles": "冲浪、蓝调、复古摇滚",
     "group": "Spring",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Spring: Large Spring",
     "prototype": "Fractal 弹簧箱电路与机械色散模型",
     "tone": "较长的弹簧质感，适合拖长旋律或冲浪式强音。",
     "styles": "冲浪、蓝调、复古摇滚",
     "group": "Spring",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Spring: Lush Spring",
     "prototype": "Fractal 弹簧箱电路与机械色散模型",
     "tone": "较丰满的弹簧背景，适合需要持续余音的和弦。",
     "styles": "冲浪、蓝调、复古摇滚",
     "group": "Spring",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Spring: Medium Spring",
     "prototype": "Fractal 弹簧箱电路与机械色散模型",
     "tone": "中等空间和弹簧触感，适合布鲁斯旋律不时留下的空拍。",
     "styles": "冲浪、蓝调、复古摇滚",
     "group": "Spring",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Spring: Small Spring",
     "prototype": "Fractal 弹簧箱电路与机械色散模型",
     "tone": "短小回弹能给近距离节奏加一点金属尾巴而不拖拍。",
     "styles": "冲浪、蓝调、复古摇滚",
     "group": "Spring",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Spring: Studio Spring",
     "prototype": "Fractal 设想的六条长弹簧并联机型",
     "tone": "多条长弹簧并联产生稠密的尾音，可用 Number of Springs 试听各层叠加。",
     "styles": "冲浪、蓝调、复古摇滚",
     "group": "Spring",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Spring: Tube Spring",
     "prototype": "Fender 6G15 Tube Reverb",
     "tone": "电子管弹簧单元式冲浪滴答感，先调 Dwell 再定湿量。",
     "styles": "冲浪、蓝调、复古摇滚",
     "group": "Spring",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Spring: Vibra-King",
     "prototype": "Fractal 弹簧箱电路与机械色散模型",
     "tone": "美式箱载弹簧类型，适合带明亮拨弦的复古清音。",
     "styles": "冲浪、蓝调、复古摇滚",
     "group": "Spring",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "name": "Spring: Vibra-King Custom",
     "prototype": "Fractal 弹簧箱电路与机械色散模型",
     "tone": "Custom 变体可用同一拨弦与 Vibra-King 对比驱动和衰减。",
     "styles": "冲浪、蓝调、复古摇滚",
     "group": "Spring",
     "source": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "型号",
     "detail": "切换模型并载入相应初值。更改前可把当前调法复制到另一 Channel，以便同音量比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=94"
    },
    {
     "name": "Time",
     "group": "Basic · 空间尺度",
     "detail": "混响能量衰减 60 dB 所需的标称时间。按曲目速度试听上一和弦何时退干净。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=94"
    },
    {
     "name": "Predelay",
     "group": "Basic · 空间尺度",
     "detail": "在可听到反射之前增加空隙，调大能在长尾音前保留清晰起音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=94",
     "range": "预延时最高 1 秒"
    },
    {
     "name": "Size",
     "group": "Basic · 空间尺度",
     "detail": "设虚拟空间或弹簧尺度；增大拉开反射并可能显得更暗、更有颗粒，极小时会呈金属感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=94"
    },
    {
     "name": "Crossover Frequency",
     "group": "Basic · 空间尺度",
     "detail": "设定频段衰减的分界，配合 Low/High Freq Time 让空间分频段消失。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=94"
    },
    {
     "name": "Low Freq Time",
     "group": "Basic · 空间尺度",
     "detail": "以基础 Time 为依据缩放低频衰减。低值让低音早退，适合频谱密的编曲。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=94"
    },
    {
     "name": "High Freq Time",
     "group": "Basic · 空间尺度",
     "detail": "缩放高频衰减。调低像有吸音表面的空间，调高让亮的尾音停留更久。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=94"
    },
    {
     "name": "Low Cut",
     "group": "湿声 EQ",
     "detail": "调高高通截止，让低音声部从尾音或调制声里退出来，保留干声低频支点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95"
    },
    {
     "name": "High Cut",
     "group": "湿声 EQ",
     "detail": "调低低通截止，减少处理声中的拨弦噪声及尖锐泛音，使效果听起来更远。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95"
    },
    {
     "name": "Low Cut Slope",
     "group": "EQ · 湿声截止",
     "detail": "决定低切截止以下每个倍频程的衰减速度。斜率越陡，低频边界越明确。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95"
    },
    {
     "name": "High Cut Slope",
     "group": "EQ · 湿声截止",
     "detail": "决定高切截止以上的衰减速度。浅斜率保留高频的渐变，陡斜率更容易做窄带音色。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95"
    },
    {
     "name": "Low Cut Q",
     "group": "EQ · 湿声截止",
     "detail": "在对应截止点塑造共振峰。斜率设为 12 dB/oct 才生效；调高时注意窄峰会更突出。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "对应 Slope 为 12 dB/oct"
    },
    {
     "name": "High Cut Q",
     "group": "EQ · 湿声截止",
     "detail": "在对应截止点塑造共振峰。斜率设为 12 dB/oct 才生效；调高时注意窄峰会更突出。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "对应 Slope 为 12 dB/oct"
    },
    {
     "name": "Low Mid Frequency",
     "group": "EQ · 双段参量",
     "detail": "选择这段钟形均衡的中心频率。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "range": "20 Hz–2 kHz"
    },
    {
     "name": "Low Mid Q",
     "group": "EQ · 双段参量",
     "detail": "决定峰宽；小 Q 适合宽幅修色，大 Q 用于定位窄共鸣。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95"
    },
    {
     "name": "Low Mid Gain",
     "group": "EQ · 双段参量",
     "detail": "决定这一区域在湿声中提升或衰减多少。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95"
    },
    {
     "name": "High Mid Frequency",
     "group": "EQ · 双段参量",
     "detail": "选择这段钟形均衡的中心频率。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "range": "100 Hz–10 kHz"
    },
    {
     "name": "High Mid Q",
     "group": "EQ · 双段参量",
     "detail": "决定峰宽；小 Q 适合宽幅修色，大 Q 用于定位窄共鸣。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95"
    },
    {
     "name": "High Mid Gain",
     "group": "EQ · 双段参量",
     "detail": "决定这一区域在湿声中提升或衰减多少。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95"
    },
    {
     "name": "Early Level",
     "group": "Advanced · 反射",
     "detail": "控制最先抵达听者的反射强度。提高更易辨别墙面与位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "有早反射网络的类型；Plate 无上述早反射控制",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Echo: Echo Hall",
      "Echo: Echo Room",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio"
     ]
    },
    {
     "name": "Late Level",
     "group": "Advanced · 反射",
     "detail": "控制随后长尾的相对电平，减小有助保持亲近感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "有早反射网络的类型；Plate 无上述早反射控制",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Echo: Echo Hall",
      "Echo: Echo Room",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio"
     ]
    },
    {
     "name": "Early Diffusion",
     "group": "Advanced · 反射",
     "detail": "提高会把先期反射打散，降低后能听到较分明的早期反弹。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "有早反射网络的类型；Plate 无上述早反射控制",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Echo: Echo Hall",
      "Echo: Echo Room",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio"
     ]
    },
    {
     "name": "Early Diffusion Time",
     "group": "Advanced · 反射",
     "detail": "改变先期扩散网络的时间尺度，影响短反射给人的房间大小。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "有早反射网络的类型；Plate 无上述早反射控制",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Echo: Echo Hall",
      "Echo: Echo Room",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio"
     ]
    },
    {
     "name": "Early Decay",
     "group": "Advanced · 反射",
     "detail": "控制早反射衰减速率，数值越高，早反射结束越快。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "有早反射网络的类型；Plate 无上述早反射控制",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Echo: Echo Hall",
      "Echo: Echo Room",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio"
     ]
    },
    {
     "name": "Late Input Mix",
     "group": "Advanced · 反射",
     "detail": "将早反射送入后段尾音发生器；增加会让早晚反射衔接更紧。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "有早反射网络的类型；Plate 无上述早反射控制",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Echo: Echo Hall",
      "Echo: Echo Room",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio"
     ]
    },
    {
     "name": "Mic Spacing",
     "group": "Advanced · 反射",
     "detail": "改变虚拟麦克风间距，控制早反射宽度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "有早反射网络的类型；Plate 无上述早反射控制",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Echo: Echo Hall",
      "Echo: Echo Room",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio"
     ]
    },
    {
     "name": "Pre-Delay Tempo",
     "group": "Advanced · 预延时与尾音",
     "detail": "按当前 BPM 的音符时值设置预延时，用于让第一下空间反射与节拍呼应。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "功能按具体算法显示"
    },
    {
     "name": "Pre-Delay Feedback",
     "group": "Advanced · 预延时与尾音",
     "detail": "使预延时本身回送，能在连续残响之外产生规则重复。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "功能按具体算法显示"
    },
    {
     "name": "Pre-Delay Mix",
     "group": "Advanced · 预延时与尾音",
     "detail": "控制绕开混响直接输出的预延时声，推至 100% 可只保留可辨延时。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "功能按具体算法显示"
    },
    {
     "name": "Pre-Delay Tap",
     "group": "Advanced · 预延时与尾音",
     "detail": "Output 从预延时输出驱动混响，Input 直接激发混响，令回声与立即开始的空间声并存。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "功能按具体算法显示"
    },
    {
     "name": "Echo Density",
     "group": "Advanced · 预延时与尾音",
     "detail": "增加令尾声更连续平滑；降低便于听清单个回弹，亦影响 CPU。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "功能按具体算法显示"
    },
    {
     "name": "Quality",
     "group": "Advanced · 预延时与尾音",
     "detail": "Economy、Normal、High、Ultra-High 改变运算量与尾音精细程度，选档后用同一输入比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "功能按具体算法显示"
    },
    {
     "name": "Stack/Hold",
     "group": "Advanced · 预延时与尾音",
     "detail": "Hold 保留当前尾音并切断新输入，Stack 同时持续接收新音符。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "功能按具体算法显示"
    },
    {
     "name": "Wall Diffusion",
     "group": "Advanced · 预延时与尾音",
     "detail": "决定尾声密度建立的速度；低值使各次反射保持可辨更久。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "功能按具体算法显示"
    },
    {
     "name": "Input Diffusion",
     "group": "Advanced · 预延时与尾音",
     "detail": "在混响前打散输入瞬态，增加后拨片起音进入空间时变柔。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "功能按具体算法显示"
    },
    {
     "name": "Input Diffusion Time",
     "group": "Advanced · 预延时与尾音",
     "detail": "调输入扩散器的时间跨度；延长后瞬态被拉得更开。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=95",
     "condition": "功能按具体算法显示"
    },
    {
     "name": "Plate Diffusion",
     "group": "Plate · 金属板",
     "detail": "决定金属板的反射密度多快长起来，降低可保留比较稀的早期质地。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=96",
     "condition": "Plate 算法",
     "appliesTo": [
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate"
     ]
    },
    {
     "name": "Dispersion",
     "group": "Plate · 金属板",
     "detail": "控制板材色散与起音的飞溅感，高值让金属起音更散。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=96",
     "condition": "Plate 算法",
     "appliesTo": [
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate"
     ]
    },
    {
     "name": "Pickup Spacing",
     "group": "Plate · 金属板",
     "detail": "拉开板上虚拟拾振器，扩展立体声拾取宽度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=96",
     "condition": "Plate 算法",
     "appliesTo": [
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate"
     ]
    },
    {
     "name": "Tank Type",
     "group": "Spring · 弹簧",
     "detail": "选 Parallel 或 Series-Parallel，改变各弹簧段的连接拓扑。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=96",
     "condition": "Spring 算法；无调制、移调页",
     "appliesTo": [
      "Spring: British Spring",
      "Spring: Deluxe Spring",
      "Spring: Large Spring",
      "Spring: Lush Spring",
      "Spring: Medium Spring",
      "Spring: Small Spring",
      "Spring: Studio Spring",
      "Spring: Tube Spring",
      "Spring: Vibra-King",
      "Spring: Vibra-King Custom"
     ]
    },
    {
     "name": "Scattering",
     "group": "Spring · 弹簧",
     "detail": "控制串并联结构接点处反射如何聚成尾声。只在 Series-Parallel 提供。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=96",
     "condition": "Spring 算法；无调制、移调页",
     "appliesTo": [
      "Spring: British Spring",
      "Spring: Deluxe Spring",
      "Spring: Large Spring",
      "Spring: Lush Spring",
      "Spring: Medium Spring",
      "Spring: Small Spring",
      "Spring: Studio Spring",
      "Spring: Tube Spring",
      "Spring: Vibra-King",
      "Spring: Vibra-King Custom"
     ]
    },
    {
     "name": "Diffusion",
     "group": "Spring · 弹簧",
     "detail": "弹簧输入扩散的混合深度。增大会抹软起音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=96",
     "condition": "Spring 算法；无调制、移调页",
     "appliesTo": [
      "Spring: British Spring",
      "Spring: Deluxe Spring",
      "Spring: Large Spring",
      "Spring: Lush Spring",
      "Spring: Medium Spring",
      "Spring: Small Spring",
      "Spring: Studio Spring",
      "Spring: Tube Spring",
      "Spring: Vibra-King",
      "Spring: Vibra-King Custom"
     ]
    },
    {
     "name": "Diffusion Time",
     "group": "Spring · 弹簧",
     "detail": "改变上述输入扩散的时长，浓淡与时间可分别控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=96",
     "condition": "Spring 算法；无调制、移调页",
     "appliesTo": [
      "Spring: British Spring",
      "Spring: Deluxe Spring",
      "Spring: Large Spring",
      "Spring: Lush Spring",
      "Spring: Medium Spring",
      "Spring: Small Spring",
      "Spring: Studio Spring",
      "Spring: Tube Spring",
      "Spring: Vibra-King",
      "Spring: Vibra-King Custom"
     ]
    },
    {
     "name": "Number of Springs",
     "group": "Spring · 弹簧",
     "detail": "决定同时参与的弹簧条数，增多令尾声更密。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=96",
     "condition": "Spring 算法；无调制、移调页",
     "appliesTo": [
      "Spring: British Spring",
      "Spring: Deluxe Spring",
      "Spring: Large Spring",
      "Spring: Lush Spring",
      "Spring: Medium Spring",
      "Spring: Small Spring",
      "Spring: Studio Spring",
      "Spring: Tube Spring",
      "Spring: Vibra-King",
      "Spring: Vibra-King Custom"
     ]
    },
    {
     "name": "Tone / Spring Tone",
     "group": "Spring · 弹簧",
     "detail": "调湿弹簧的整体明暗，较低值让回弹更暗。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=96",
     "condition": "Spring 算法；无调制、移调页",
     "appliesTo": [
      "Spring: British Spring",
      "Spring: Deluxe Spring",
      "Spring: Large Spring",
      "Spring: Lush Spring",
      "Spring: Medium Spring",
      "Spring: Small Spring",
      "Spring: Studio Spring",
      "Spring: Tube Spring",
      "Spring: Vibra-King",
      "Spring: Vibra-King Custom"
     ]
    },
    {
     "name": "Dwell / Spring Drive",
     "group": "Spring · 弹簧",
     "detail": "推动虚拟弹簧的驱动量，增大使起音更明显、更飞溅。现行固件会补偿电平，另用 Mix 调湿量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=96",
     "condition": "Spring 算法；无调制、移调页",
     "appliesTo": [
      "Spring: British Spring",
      "Spring: Deluxe Spring",
      "Spring: Large Spring",
      "Spring: Lush Spring",
      "Spring: Medium Spring",
      "Spring: Small Spring",
      "Spring: Studio Spring",
      "Spring: Tube Spring",
      "Spring: Vibra-King",
      "Spring: Vibra-King Custom"
     ]
    },
    {
     "name": "Drip",
     "group": "Spring · 弹簧",
     "detail": "改变冲浪音色特有的滴答、弹跳感，重拨低弦很容易辨认。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=96",
     "condition": "Spring 算法；无调制、移调页",
     "appliesTo": [
      "Spring: British Spring",
      "Spring: Deluxe Spring",
      "Spring: Large Spring",
      "Spring: Lush Spring",
      "Spring: Medium Spring",
      "Spring: Small Spring",
      "Spring: Studio Spring",
      "Spring: Tube Spring",
      "Spring: Vibra-King",
      "Spring: Vibra-King Custom"
     ]
    },
    {
     "name": "Mod Depth",
     "group": "Advanced · 调制",
     "detail": "提高后尾音出现合唱般轻微音准摆动；0 为静态空间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=96",
     "condition": "非 Spring",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Cloud: Cirrocumulus",
      "Cloud: Cumulonimbus",
      "Cloud: Nimbostratus",
      "Cloud: Stratocumulus",
      "Echo: Echo Hall",
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Echo: Echo Room",
      "Echo: Fields Of Pyrite",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio",
      "Sfx: Andromeda",
      "Sfx: Aquarius",
      "Sfx: Capricorn",
      "Sfx: Centaurus",
      "Sfx: Gemini",
      "Sfx: Pegasus",
      "Sfx: Pleiades",
      "Sfx: Sagittarius",
      "Sfx: Ursa Major"
     ]
    },
    {
     "name": "Mod Rate",
     "group": "Advanced · 调制",
     "detail": "决定上述尾音的晃动速度，与基础衰减时间分别控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=96",
     "condition": "非 Spring",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Cloud: Cirrocumulus",
      "Cloud: Cumulonimbus",
      "Cloud: Nimbostratus",
      "Cloud: Stratocumulus",
      "Echo: Echo Hall",
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Echo: Echo Room",
      "Echo: Fields Of Pyrite",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio",
      "Sfx: Andromeda",
      "Sfx: Aquarius",
      "Sfx: Capricorn",
      "Sfx: Centaurus",
      "Sfx: Gemini",
      "Sfx: Pegasus",
      "Sfx: Pleiades",
      "Sfx: Sagittarius",
      "Sfx: Ursa Major"
     ]
    },
    {
     "name": "LFO Phase",
     "group": "Advanced · 调制",
     "detail": "调整右侧尾音调制相对左侧的周期位置，改变立体声运动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=96",
     "condition": "非 Spring",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Cloud: Cirrocumulus",
      "Cloud: Cumulonimbus",
      "Cloud: Nimbostratus",
      "Cloud: Stratocumulus",
      "Echo: Echo Hall",
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Echo: Echo Room",
      "Echo: Fields Of Pyrite",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio",
      "Sfx: Andromeda",
      "Sfx: Aquarius",
      "Sfx: Capricorn",
      "Sfx: Centaurus",
      "Sfx: Gemini",
      "Sfx: Pegasus",
      "Sfx: Pleiades",
      "Sfx: Sagittarius",
      "Sfx: Ursa Major"
     ]
    },
    {
     "name": "Pitch Mix",
     "group": "Advanced · 移调尾音",
     "detail": "设混响内部移调信号占比，低值只留细微光泽。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=97",
     "condition": "非 Spring；Pitch Position 还取决于空间算法",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Cloud: Cirrocumulus",
      "Cloud: Cumulonimbus",
      "Cloud: Nimbostratus",
      "Cloud: Stratocumulus",
      "Echo: Echo Hall",
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Echo: Echo Room",
      "Echo: Fields Of Pyrite",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio",
      "Sfx: Andromeda",
      "Sfx: Aquarius",
      "Sfx: Capricorn",
      "Sfx: Centaurus",
      "Sfx: Gemini",
      "Sfx: Pegasus",
      "Sfx: Pleiades",
      "Sfx: Sagittarius",
      "Sfx: Ursa Major"
     ]
    },
    {
     "name": "Voice 1 Shift",
     "group": "Advanced · 移调尾音",
     "detail": "按半音设第一移调声部，例如 +12 产生高八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=97",
     "condition": "非 Spring；Pitch Position 还取决于空间算法",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Cloud: Cirrocumulus",
      "Cloud: Cumulonimbus",
      "Cloud: Nimbostratus",
      "Cloud: Stratocumulus",
      "Echo: Echo Hall",
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Echo: Echo Room",
      "Echo: Fields Of Pyrite",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio",
      "Sfx: Andromeda",
      "Sfx: Aquarius",
      "Sfx: Capricorn",
      "Sfx: Centaurus",
      "Sfx: Gemini",
      "Sfx: Pegasus",
      "Sfx: Pleiades",
      "Sfx: Sagittarius",
      "Sfx: Ursa Major"
     ]
    },
    {
     "name": "Voice 2 Shift",
     "group": "Advanced · 移调尾音",
     "detail": "独立设第二部音程，与第一部错开能形成新的和声。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=97",
     "condition": "非 Spring；Pitch Position 还取决于空间算法",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Cloud: Cirrocumulus",
      "Cloud: Cumulonimbus",
      "Cloud: Nimbostratus",
      "Cloud: Stratocumulus",
      "Echo: Echo Hall",
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Echo: Echo Room",
      "Echo: Fields Of Pyrite",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio",
      "Sfx: Andromeda",
      "Sfx: Aquarius",
      "Sfx: Capricorn",
      "Sfx: Centaurus",
      "Sfx: Gemini",
      "Sfx: Pegasus",
      "Sfx: Pleiades",
      "Sfx: Sagittarius",
      "Sfx: Ursa Major"
     ]
    },
    {
     "name": "Voice Balance",
     "group": "Advanced · 移调尾音",
     "detail": "调节两移调声部的相对响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=97",
     "condition": "非 Spring；Pitch Position 还取决于空间算法",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Cloud: Cirrocumulus",
      "Cloud: Cumulonimbus",
      "Cloud: Nimbostratus",
      "Cloud: Stratocumulus",
      "Echo: Echo Hall",
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Echo: Echo Room",
      "Echo: Fields Of Pyrite",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio",
      "Sfx: Andromeda",
      "Sfx: Aquarius",
      "Sfx: Capricorn",
      "Sfx: Centaurus",
      "Sfx: Gemini",
      "Sfx: Pegasus",
      "Sfx: Pleiades",
      "Sfx: Sagittarius",
      "Sfx: Ursa Major"
     ]
    },
    {
     "name": "Splice Time",
     "group": "Advanced · 移调尾音",
     "detail": "设置移调取样颗粒长度；短与长的颗粒会改变起音边界和连贯程度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=97",
     "condition": "非 Spring；Pitch Position 还取决于空间算法",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Cloud: Cirrocumulus",
      "Cloud: Cumulonimbus",
      "Cloud: Nimbostratus",
      "Cloud: Stratocumulus",
      "Echo: Echo Hall",
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Echo: Echo Room",
      "Echo: Fields Of Pyrite",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio",
      "Sfx: Andromeda",
      "Sfx: Aquarius",
      "Sfx: Capricorn",
      "Sfx: Centaurus",
      "Sfx: Gemini",
      "Sfx: Pegasus",
      "Sfx: Pleiades",
      "Sfx: Sagittarius",
      "Sfx: Ursa Major"
     ]
    },
    {
     "name": "Pitch Feedback",
     "group": "Advanced · 移调尾音",
     "detail": "将移调结果回送，增加可让泛音层层累积。在 Matrix 或 Feedback 位置应监听回路增长。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=97",
     "condition": "非 Spring；Pitch Position 还取决于空间算法",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Cloud: Cirrocumulus",
      "Cloud: Cumulonimbus",
      "Cloud: Nimbostratus",
      "Cloud: Stratocumulus",
      "Echo: Echo Hall",
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Echo: Echo Room",
      "Echo: Fields Of Pyrite",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio",
      "Sfx: Andromeda",
      "Sfx: Aquarius",
      "Sfx: Capricorn",
      "Sfx: Centaurus",
      "Sfx: Gemini",
      "Sfx: Pegasus",
      "Sfx: Pleiades",
      "Sfx: Sagittarius",
      "Sfx: Ursa Major"
     ]
    },
    {
     "name": "Pitch Direction",
     "group": "Advanced · 移调尾音",
     "detail": "选两声部正放、倒放或各一方向；每小段的起音包络会变化。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=97",
     "condition": "非 Spring；Pitch Position 还取决于空间算法",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Cloud: Cirrocumulus",
      "Cloud: Cumulonimbus",
      "Cloud: Nimbostratus",
      "Cloud: Stratocumulus",
      "Echo: Echo Hall",
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Echo: Echo Room",
      "Echo: Fields Of Pyrite",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio",
      "Sfx: Andromeda",
      "Sfx: Aquarius",
      "Sfx: Capricorn",
      "Sfx: Centaurus",
      "Sfx: Gemini",
      "Sfx: Pegasus",
      "Sfx: Pleiades",
      "Sfx: Sagittarius",
      "Sfx: Ursa Major"
     ]
    },
    {
     "name": "Pitch Position",
     "group": "Advanced · 移调尾音",
     "detail": "Input 在混响前移调，Matrix 在网络内，Feedback 在反馈环内。Plate 无此选项。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=97",
     "condition": "非 Spring；Pitch Position 还取决于空间算法",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Echo: Echo Hall",
      "Echo: Echo Room",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio"
     ]
    },
    {
     "name": "Pitch Modulation",
     "group": "Advanced · 移调尾音",
     "detail": "给移调声部加入运动，让 shimmer 有合唱般厚度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=97",
     "condition": "非 Spring；Pitch Position 还取决于空间算法",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Cloud: Cirrocumulus",
      "Cloud: Cumulonimbus",
      "Cloud: Nimbostratus",
      "Cloud: Stratocumulus",
      "Echo: Echo Hall",
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Echo: Echo Room",
      "Echo: Fields Of Pyrite",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio",
      "Sfx: Andromeda",
      "Sfx: Aquarius",
      "Sfx: Capricorn",
      "Sfx: Centaurus",
      "Sfx: Gemini",
      "Sfx: Pegasus",
      "Sfx: Pleiades",
      "Sfx: Sagittarius",
      "Sfx: Ursa Major"
     ]
    },
    {
     "name": "Pitch High Cut",
     "group": "Advanced · 移调尾音",
     "detail": "仅衰减移调声部的高频，能收住刺耳的上八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=97",
     "condition": "非 Spring；Pitch Position 还取决于空间算法",
     "range": "200 Hz–20 kHz",
     "appliesTo": [
      "Chamber: Deep Chamber",
      "Chamber: Large Chamber",
      "Chamber: Medium Chamber",
      "Chamber: Small Chamber",
      "Cloud: Cirrocumulus",
      "Cloud: Cumulonimbus",
      "Cloud: Nimbostratus",
      "Cloud: Stratocumulus",
      "Echo: Echo Hall",
      "Echo: Echo Pitch Plate",
      "Echo: Echo Plate",
      "Echo: Echo Room",
      "Echo: Fields Of Pyrite",
      "Hall: Asylum",
      "Hall: Chorus Hall",
      "Hall: Colosseum",
      "Hall: Concert Hall",
      "Hall: Large Deep Hall",
      "Hall: Large Hall",
      "Hall: Marble Hall",
      "Hall: Mechanic’s Hall",
      "Hall: Medium Hall",
      "Hall: Music Hall",
      "Hall: Nashville Church",
      "Hall: North Church",
      "Hall: Opera House",
      "Hall: Small Hall",
      "Hall: South Church",
      "Hall: St. Albans Cathedral",
      "Hall: St. George’s Church",
      "Hall: Symphony Hall",
      "Hall: Tunnel",
      "Hall: Wide Hall",
      "Hall: York Minster Cathedral",
      "Huge: Cavern",
      "Huge: Deep Space",
      "Huge: Gymnasium",
      "Huge: Ice Castle",
      "Huge: Mausoleum",
      "Huge: Stone Quarry",
      "Huge: Warehouse",
      "Plate: Gold Plate",
      "Plate: Large Plate",
      "Plate: London Plate",
      "Plate: Medium Plate",
      "Plate: Small Plate",
      "Plate: Sun Plate",
      "Plate: Vocal Plate",
      "Room: Ambience",
      "Room: Drum Room",
      "Room: Hallway",
      "Room: Huge Room",
      "Room: Large Room",
      "Room: Large Tiled Room",
      "Room: Large Wooden Room",
      "Room: Medium Room",
      "Room: Recording Studio A",
      "Room: Recording Studio C",
      "Room: Small Room",
      "Room: Studio",
      "Sfx: Andromeda",
      "Sfx: Aquarius",
      "Sfx: Capricorn",
      "Sfx: Centaurus",
      "Sfx: Gemini",
      "Sfx: Pegasus",
      "Sfx: Pleiades",
      "Sfx: Sagittarius",
      "Sfx: Ursa Major"
     ]
    },
    {
     "name": "Ducker Attenuation",
     "group": "Ducker · 演奏避让",
     "detail": "决定拨弦超过门限时，湿声让出多少电平；0 dB 关闭避让。增大后，尾音更集中在句子间隙。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=97"
    },
    {
     "name": "Ducker Threshold",
     "group": "Ducker · 演奏避让",
     "detail": "输入超过此电平才开始衰减。可从低值向上调，直到轻弹保留效果、重弹才触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=97"
    },
    {
     "name": "Ducker Release",
     "group": "Ducker · 演奏避让",
     "detail": "输入回落后恢复湿声的时间。短释放容易听清第一道回声，长释放更像渐渐浮起的背景。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=97"
    },
    {
     "name": "Stereo Spread",
     "group": "立体声",
     "detail": "设置成品效果的声场宽度。0% 将两侧合到中央，100% 保留宽度；负值互换方向。超过 ±100% 会扩大表观宽度，可合并为单声道试听。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=97",
     "range": "−200% 至 +200%"
    },
    {
     "name": "Mix",
     "group": "Mix · 输入输出",
     "detail": "将原音与处理声混合。仅听湿声便于找反馈、失谐或尾音中的问题，调好后再带回原音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Level",
     "group": "Mix · 输入输出",
     "detail": "调节整个模块的输出电平。用同一乐句反复切换旁通，匹配效果开关时的感知响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Balance",
     "group": "Mix · 输入输出",
     "detail": "向一侧调节时衰减对侧的整体输出，干声和湿声都会跟随。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass",
     "group": "Mix · 输入输出",
     "detail": "切换模块的启用状态，可用 Modifier 或脚控开关触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix · 输入输出",
     "detail": "选择旁通时声音怎样通过。Thru 直通；在支持的时间类模块中，串联选 Mute FX In 可保留干声及残响，并联选 Mute In 可保留支路的尾音。具体选项随机型及模块。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Global Mix",
     "group": "Mix · 输入输出",
     "detail": "决定是否接受 Setup → Global 的 Effects Mix 偏移，方便在不同场地一起增加或减少所选效果量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Input Gain",
     "group": "Mix · 输入输出",
     "detail": "控制送入效果部分的电平；干声保持原电平。可用踏板控制进入尾音的新音符。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Kill Dry",
     "group": "Mix · 输入输出",
     "detail": "去除模块输出中的干声。接并联回路时可留下 Mix 作为效果返回量，避免两条干声叠加。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Input Select",
     "group": "Mix · 输入输出",
     "detail": "选左、右或 L+R 合并作为处理声源。输入已是宽立体声时，可比较合并与单侧取样。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    }
   ],
   "sources": [
    {
     "title": "Fractal Audio Blocks Guide · 2026.11 · 印刷页 93",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=94"
    },
    {
     "title": "Axe-Edit · 79 种 Reverb 型号列表截图",
     "url": "https://wiki.fractalaudio.com/wiki/images/7/7e/Reverbtypes.png"
    },
    {
     "title": "Fractal 固件累计说明 · 弹簧与板式算法",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    }
   ],
   "works": [
    {
     "title": "Neal Schon · Gift of Tone 现场预设",
     "detail": "第二只表情踏板同时控制延时与混响的音量。可用官方文件比较整条尾声随踏板升高时，旋律前沿是否仍清楚。",
     "url": "https://www.fractalaudio.com/gift-of-tone/"
    }
   ]
  },
  {
   "id": "pitch",
   "name": "Pitch",
   "zh": "移调与和声",
   "category": "pitch",
   "intro": "固定半音、按调式生成和声、微失谐、踏板滑音与整琴变调共用此模块。先确定是弹单音还是和弦，再选检测模式。反馈在移调器之前时，每次循环的音程会继续累积。",
   "models": [
    {
     "name": "Dual Detune",
     "prototype": "Fractal 移调算法",
     "tone": "两声部微失谐，给立体声各放一侧便有近似双录的宽度；两路延时最长 250 ms。",
     "styles": "机架主奏、融合",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Quad Detune",
     "prototype": "Fractal 移调算法",
     "tone": "四声部可独立微移并反馈，能从厚合唱过渡到不断飘移的回声。",
     "styles": "氛围、融合",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Dual Detune Delay",
     "prototype": "Fractal 移调算法",
     "tone": "双微移调配可交叉反馈的延时；回送在移调后，重复保持原来的偏移。",
     "styles": "八十年代摇滚、流行",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Dual Chromatic",
     "prototype": "Fractal 移调算法",
     "tone": "两个固定音程声部，共享回送经过移调器，可把一串回声逐次升高或降低。",
     "styles": "前卫、电子",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Quad Chromatic",
     "prototype": "Fractal 移调算法",
     "tone": "四路平行固定音程，可用和弦或单音；本算法本身没有回声反馈。",
     "styles": "前卫金属、配乐",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Quad Chromatic Delay",
     "prototype": "Fractal 移调算法",
     "tone": "四路固定音程各自加延时，反馈在移调之后，尾音保持各声部原音程。",
     "styles": "前卫、氛围",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Dual Diatonic",
     "prototype": "Fractal 移调算法",
     "tone": "单音旋律按 Key 和 Scale 生成两条调内和声，三度的大小会随音阶自动变化。",
     "styles": "双吉他摇滚、民谣",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Quad Diatonic",
     "prototype": "Fractal 移调算法",
     "tone": "四条调内和声可设独立音级与声像，更适合整齐的单线条旋律。",
     "styles": "前卫金属、配乐",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Quad Diatonic Delay",
     "prototype": "Fractal 移调算法",
     "tone": "四路调内和声各自延时，移调后的反馈重复保持和声音高。",
     "styles": "前卫、配乐",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Custom Shifter",
     "prototype": "Fractal 移调算法",
     "tone": "两声部分别读取全局十二音映射，每个输入音都能有自己指定的输出音程。",
     "styles": "转调和声、实验",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Arpeggiator",
     "prototype": "Fractal 移调算法",
     "tone": "单个输入音触发最多十六步音级变化，可把长音变成随调性运动的短句。",
     "styles": "电子、前卫",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Classic Whammy",
     "prototype": "经典 DigiTech Whammy 式踏板移调",
     "tone": "用固定档位与表情踏板连续滑到高低八度，保留明显电子式滑音。",
     "styles": "另类金属、实验",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77",
     "works": [
      {
       "title": "Muse《Map of the Problematique》",
       "detail": "Fractal 指南用此曲说明踏板式音高也能被节奏控制。可给 Whammy Control 指派 Sequencer，按乐句听音程切换。",
       "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=84"
      }
     ]
    },
    {
     "name": "Advanced Whammy",
     "prototype": "可编程踏板式移调",
     "tone": "可自定踏板两端音高，除了八度还能做全音弯音、四度或五度反向滑移。",
     "styles": "前卫、乡村",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Octave Divider",
     "prototype": "模拟触发器式八度分频",
     "tone": "单音转换为方波后分频，产生降一和降两八度；放在失真前追踪更稳。",
     "styles": "放克、车库",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Crystal Echoes",
     "prototype": "Fractal 移调算法",
     "tone": "把片段切分、交叉淡化、倒放及移调后反馈，产生晶体般的级联音群。",
     "styles": "氛围、机架音效",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Virtual Capo",
     "prototype": "Fractal 移调算法",
     "tone": "多音整体移调，在 Amp 和失真之前用全湿可使整把琴整体变调。",
     "styles": "现场变调、金属",
     "group": "算法",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "型号",
     "detail": "切换模型并载入相应初值。更改前可把当前调法复制到另一 Channel，以便同音量比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    },
    {
     "name": "Input Mode",
     "group": "Config · 侦测与路由",
     "detail": "可选 Mono 合并输入，或在支持的 Detune/Chromatic 类型中按左右分配声部；二声部左右各一，四声部左 1/3、右 2/4。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分",
     "appliesTo": [
      "Dual Detune",
      "Quad Detune",
      "Dual Detune Delay",
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay"
     ]
    },
    {
     "name": "Detector Source",
     "group": "Config · 侦测与路由",
     "detail": "Block In 分析效果链到此的声音；也可指定 Input 1–4 取得未被前置效果污染的干净音高。Detune 与 Crystal 无须侦测。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分"
    },
    {
     "name": "Pitch Tracking",
     "group": "Config · 侦测与路由",
     "detail": "Chromatic 可选 Notes 或 Chords，按单音旋律或多音和弦优化。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分",
     "appliesTo": [
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay"
     ]
    },
    {
     "name": "Tracking",
     "group": "Config · 侦测与路由",
     "detail": "Whammy 与 Virtual Capo 可微调切片长度。大幅移调时，边弹低音边调来平衡稳定性和瞬态。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分",
     "appliesTo": [
      "Classic Whammy",
      "Advanced Whammy",
      "Virtual Capo"
     ]
    },
    {
     "name": "Temperament",
     "group": "Config · 侦测与路由",
     "detail": "Equal 使用十二平均律，Just 用泛音比例；与失真混合时可比较两种和声拍频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分"
    },
    {
     "name": "Formant Correction / Formant Correct",
     "group": "Config · 侦测与路由",
     "detail": "保护音色共振峰，减少大幅移调导致的尖细或浑厚感。见 Chromatic、Diatonic、Arpeggiator、Custom Shifter。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分",
     "appliesTo": [
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Custom Shifter",
      "Arpeggiator"
     ]
    },
    {
     "name": "Formant Shift",
     "group": "Config · 侦测与路由",
     "detail": "不改旋律音高而移动共振峰，让声源表观尺寸变化，配合 Formant Correction。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分",
     "range": "±12 半音",
     "appliesTo": [
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Custom Shifter",
      "Arpeggiator"
     ]
    },
    {
     "name": "Pitch Quantize",
     "group": "Config · 侦测与路由",
     "detail": "Diatonic 的 Smooth 追随推弦与揉弦，Stepped 则把和声吸附到最近音级。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Master Level",
     "group": "Config · 侦测与路由",
     "detail": "按同一比例改变所有移调声部电平，保留声部平衡。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分"
    },
    {
     "name": "Master Pan",
     "group": "Config · 侦测与路由",
     "detail": "收拢或展开各声部原有的声像。负值会交换左右。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分"
    },
    {
     "name": "Master Feedback",
     "group": "Config · 侦测与路由",
     "detail": "一起缩放支持反馈的各延时声部。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分"
    },
    {
     "name": "Master Pitch",
     "group": "Config · 侦测与路由",
     "detail": "一起缩放以半音或音级计的音程，微失谐音分不受影响。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分"
    },
    {
     "name": "Master Delay",
     "group": "Config · 侦测与路由",
     "detail": "一起缩放各声部延时，保持它们的相对间距。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分"
    },
    {
     "name": "LFO Rate",
     "group": "Config · 侦测与路由",
     "detail": "控制微失谐的起伏速度。只有具备 Detune LFO 的类型提供。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分",
     "appliesTo": [
      "Dual Detune",
      "Quad Detune",
      "Dual Detune Delay",
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "LFO Tempo",
     "group": "Config · 侦测与路由",
     "detail": "将微失谐起伏锁定到 BPM；设 None 手动决定速度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分",
     "appliesTo": [
      "Dual Detune",
      "Quad Detune",
      "Dual Detune Delay",
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "LFO Depth",
     "group": "Config · 侦测与路由",
     "detail": "增加每声部微移调变化量。多声部之间相位逐个错开 90°。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=78",
     "condition": "每种算法显示适用部分",
     "appliesTo": [
      "Dual Detune",
      "Quad Detune",
      "Dual Detune Delay",
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Detune 1",
     "group": "声部 · 独立控制",
     "detail": "叠加在第 1 路音程上的微调。可把两路设成反向微量偏差以产生拍频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "有微移调的类型；仅显示实际声部",
     "range": "±50 音分",
     "appliesTo": [
      "Dual Detune",
      "Quad Detune",
      "Dual Detune Delay",
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Custom Shifter",
      "Crystal Echoes"
     ]
    },
    {
     "name": "Detune 2",
     "group": "声部 · 独立控制",
     "detail": "叠加在第 2 路音程上的微调。可把两路设成反向微量偏差以产生拍频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "有微移调的类型；仅显示实际声部",
     "range": "±50 音分",
     "appliesTo": [
      "Dual Detune",
      "Quad Detune",
      "Dual Detune Delay",
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Custom Shifter",
      "Crystal Echoes"
     ]
    },
    {
     "name": "Detune 3",
     "group": "声部 · 独立控制",
     "detail": "叠加在第 3 路音程上的微调。可把两路设成反向微量偏差以产生拍频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "有微移调的类型；仅显示实际声部",
     "range": "±50 音分",
     "appliesTo": [
      "Quad Detune",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Detune 4",
     "group": "声部 · 独立控制",
     "detail": "叠加在第 4 路音程上的微调。可把两路设成反向微量偏差以产生拍频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "有微移调的类型；仅显示实际声部",
     "range": "±50 音分",
     "appliesTo": [
      "Quad Detune",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Shift 1",
     "group": "声部 · 独立控制",
     "detail": "决定第 1 路偏离原音的固定半音数，+7 是纯五度、−12 是低八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "Chromatic、Crystal 等有固定音程的类型",
     "range": "±24 半音",
     "appliesTo": [
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Crystal Echoes"
     ]
    },
    {
     "name": "Shift 2",
     "group": "声部 · 独立控制",
     "detail": "决定第 2 路偏离原音的固定半音数，+7 是纯五度、−12 是低八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "Chromatic、Crystal 等有固定音程的类型",
     "range": "±24 半音",
     "appliesTo": [
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Crystal Echoes"
     ]
    },
    {
     "name": "Shift 3",
     "group": "声部 · 独立控制",
     "detail": "决定第 3 路偏离原音的固定半音数，+7 是纯五度、−12 是低八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "Chromatic、Crystal 等有固定音程的类型",
     "range": "±24 半音",
     "appliesTo": [
      "Quad Chromatic",
      "Quad Chromatic Delay"
     ]
    },
    {
     "name": "Shift 4",
     "group": "声部 · 独立控制",
     "detail": "决定第 4 路偏离原音的固定半音数，+7 是纯五度、−12 是低八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "Chromatic、Crystal 等有固定音程的类型",
     "range": "±24 半音",
     "appliesTo": [
      "Quad Chromatic",
      "Quad Chromatic Delay"
     ]
    },
    {
     "name": "Delay Time 1",
     "group": "声部 · 独立控制",
     "detail": "决定第 1 路相对原音迟到多久。Dual Detune 最高 250 ms，其余所列带延时类型多为 2000 ms。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "有声部延时的类型",
     "appliesTo": [
      "Dual Detune",
      "Quad Detune",
      "Dual Detune Delay",
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Custom Shifter",
      "Crystal Echoes"
     ]
    },
    {
     "name": "Delay Time 2",
     "group": "声部 · 独立控制",
     "detail": "决定第 2 路相对原音迟到多久。Dual Detune 最高 250 ms，其余所列带延时类型多为 2000 ms。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "有声部延时的类型",
     "appliesTo": [
      "Dual Detune",
      "Quad Detune",
      "Dual Detune Delay",
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Custom Shifter",
      "Crystal Echoes"
     ]
    },
    {
     "name": "Delay Time 3",
     "group": "声部 · 独立控制",
     "detail": "决定第 3 路相对原音迟到多久。Dual Detune 最高 250 ms，其余所列带延时类型多为 2000 ms。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "有声部延时的类型",
     "appliesTo": [
      "Quad Detune",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Delay Time 4",
     "group": "声部 · 独立控制",
     "detail": "决定第 4 路相对原音迟到多久。Dual Detune 最高 250 ms，其余所列带延时类型多为 2000 ms。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "有声部延时的类型",
     "appliesTo": [
      "Quad Detune",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Delay Tempo 1",
     "group": "声部 · 独立控制",
     "detail": "第 1 路延时按音符细分同步，选 None 改毫秒；普通 Dual Detune 不提供各路同步。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "提供节拍同步的延时类型",
     "appliesTo": [
      "Quad Detune",
      "Dual Detune Delay",
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Delay Tempo 2",
     "group": "声部 · 独立控制",
     "detail": "第 2 路延时按音符细分同步，选 None 改毫秒；普通 Dual Detune 不提供各路同步。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "提供节拍同步的延时类型",
     "appliesTo": [
      "Quad Detune",
      "Dual Detune Delay",
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Delay Tempo 3",
     "group": "声部 · 独立控制",
     "detail": "第 3 路延时按音符细分同步，选 None 改毫秒；普通 Dual Detune 不提供各路同步。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "提供节拍同步的延时类型",
     "appliesTo": [
      "Quad Detune",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Delay Tempo 4",
     "group": "声部 · 独立控制",
     "detail": "第 4 路延时按音符细分同步，选 None 改毫秒；普通 Dual Detune 不提供各路同步。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "提供节拍同步的延时类型",
     "appliesTo": [
      "Quad Detune",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Level 1",
     "group": "声部 · 独立控制",
     "detail": "第 1 声部的独立输出音量。先逐路静音辨别音程，再分配响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "多声部类型",
     "appliesTo": [
      "Dual Detune",
      "Quad Detune",
      "Dual Detune Delay",
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Custom Shifter",
      "Octave Divider",
      "Crystal Echoes"
     ]
    },
    {
     "name": "Level 2",
     "group": "声部 · 独立控制",
     "detail": "第 2 声部的独立输出音量。先逐路静音辨别音程，再分配响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "多声部类型",
     "appliesTo": [
      "Dual Detune",
      "Quad Detune",
      "Dual Detune Delay",
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Custom Shifter",
      "Octave Divider",
      "Crystal Echoes"
     ]
    },
    {
     "name": "Level 3",
     "group": "声部 · 独立控制",
     "detail": "第 3 声部的独立输出音量。先逐路静音辨别音程，再分配响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "多声部类型",
     "appliesTo": [
      "Quad Detune",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Level 4",
     "group": "声部 · 独立控制",
     "detail": "第 4 声部的独立输出音量。先逐路静音辨别音程，再分配响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "多声部类型",
     "appliesTo": [
      "Quad Detune",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Pan 1",
     "group": "声部 · 独立控制",
     "detail": "把第 1 个声部放到选定的左右位置，相反方向拉开可减少和声拥挤。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "多声部类型",
     "appliesTo": [
      "Dual Detune",
      "Quad Detune",
      "Dual Detune Delay",
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Custom Shifter",
      "Octave Divider",
      "Crystal Echoes"
     ]
    },
    {
     "name": "Pan 2",
     "group": "声部 · 独立控制",
     "detail": "把第 2 个声部放到选定的左右位置，相反方向拉开可减少和声拥挤。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "多声部类型",
     "appliesTo": [
      "Dual Detune",
      "Quad Detune",
      "Dual Detune Delay",
      "Dual Chromatic",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Custom Shifter",
      "Octave Divider",
      "Crystal Echoes"
     ]
    },
    {
     "name": "Pan 3",
     "group": "声部 · 独立控制",
     "detail": "把第 3 个声部放到选定的左右位置，相反方向拉开可减少和声拥挤。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "多声部类型",
     "appliesTo": [
      "Quad Detune",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Pan 4",
     "group": "声部 · 独立控制",
     "detail": "把第 4 个声部放到选定的左右位置，相反方向拉开可减少和声拥挤。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "多声部类型",
     "appliesTo": [
      "Quad Detune",
      "Quad Chromatic",
      "Quad Chromatic Delay",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Feedback 1",
     "group": "声部 · 独立控制",
     "detail": "第 1 路反馈。Quad Detune、Dual Chromatic 的音高会继续变化；Quad Chromatic Delay 与 Quad Diatonic Delay 的反馈音高保持。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "出现独立反馈的类型；普通 Quad Chromatic、Dual/Quad Diatonic 无此控制",
     "appliesTo": [
      "Quad Detune",
      "Dual Chromatic",
      "Quad Chromatic Delay",
      "Quad Diatonic Delay",
      "Crystal Echoes"
     ]
    },
    {
     "name": "Feedback 2",
     "group": "声部 · 独立控制",
     "detail": "第 2 路反馈。Quad Detune、Dual Chromatic 的音高会继续变化；Quad Chromatic Delay 与 Quad Diatonic Delay 的反馈音高保持。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "出现独立反馈的类型；普通 Quad Chromatic、Dual/Quad Diatonic 无此控制",
     "appliesTo": [
      "Quad Detune",
      "Dual Chromatic",
      "Quad Chromatic Delay",
      "Quad Diatonic Delay",
      "Crystal Echoes"
     ]
    },
    {
     "name": "Feedback 3",
     "group": "声部 · 独立控制",
     "detail": "第 3 路反馈。Quad Detune、Dual Chromatic 的音高会继续变化；Quad Chromatic Delay 与 Quad Diatonic Delay 的反馈音高保持。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "出现独立反馈的类型；普通 Quad Chromatic、Dual/Quad Diatonic 无此控制",
     "appliesTo": [
      "Quad Detune",
      "Quad Chromatic Delay",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Feedback 4",
     "group": "声部 · 独立控制",
     "detail": "第 4 路反馈。Quad Detune、Dual Chromatic 的音高会继续变化；Quad Chromatic Delay 与 Quad Diatonic Delay 的反馈音高保持。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=80",
     "condition": "出现独立反馈的类型；普通 Quad Chromatic、Dual/Quad Diatonic 无此控制",
     "appliesTo": [
      "Quad Detune",
      "Quad Chromatic Delay",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Feedback Mode",
     "group": "Detune · 回送",
     "detail": "Quad Detune 可选 Individual 各自循环，或 Summed 将四路相加送回每一路；切换前先降低反馈。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=79",
     "condition": "Quad Detune",
     "appliesTo": [
      "Quad Detune"
     ]
    },
    {
     "name": "Feedback 1→1",
     "group": "Detune · 反馈矩阵",
     "detail": "把第 1 路回声送入第 1 路延时。同侧继续重复。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=79",
     "condition": "Dual Detune Delay",
     "appliesTo": [
      "Dual Detune Delay"
     ]
    },
    {
     "name": "Feedback 2→2",
     "group": "Detune · 反馈矩阵",
     "detail": "把第 2 路回声送入第 2 路延时。同侧继续重复。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=79",
     "condition": "Dual Detune Delay",
     "appliesTo": [
      "Dual Detune Delay"
     ]
    },
    {
     "name": "Feedback 1→2",
     "group": "Detune · 反馈矩阵",
     "detail": "把第 1 路回声送入第 2 路延时。交叉回送可做左右交替。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=79",
     "condition": "Dual Detune Delay",
     "appliesTo": [
      "Dual Detune Delay"
     ]
    },
    {
     "name": "Feedback 2→1",
     "group": "Detune · 反馈矩阵",
     "detail": "把第 2 路回声送入第 1 路延时。交叉回送可做左右交替。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=79",
     "condition": "Dual Detune Delay",
     "appliesTo": [
      "Dual Detune Delay"
     ]
    },
    {
     "name": "Key",
     "group": "Diatonic · 调内和声",
     "detail": "选择当前乐句的调性主音。歌曲转调后跟着换 Key 才能继续生成正确调内和声。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Diatonic／相关的调内算法；后两项须选择 Custom",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Arpeggiator"
     ]
    },
    {
     "name": "Scale",
     "group": "Diatonic · 调内和声",
     "detail": "选择 Ionian、Dorian、Phrygian、Lydian、Mixolydian、Aeolian、Locrian，以及旋律/和声小调、全半减、半全减、全音、变化音阶、大小五声、布鲁斯、半音或自定义。和声按所选音阶的音级计算。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Diatonic／相关的调内算法；后两项须选择 Custom",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Arpeggiator"
     ]
    },
    {
     "name": "Learn",
     "group": "Diatonic · 调内和声",
     "detail": "打开时弹一个单音即可把该音设为 Key。设定完主音后关闭，避免下一音改变调性。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Diatonic／相关的调内算法；后两项须选择 Custom",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Arpeggiator"
     ]
    },
    {
     "name": "Glide Time",
     "group": "Diatonic · 调内和声",
     "detail": "控制和声从旧音滑向新音所用时间，延长可消除跳变并获得滑奏。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Diatonic／相关的调内算法；后两项须选择 Custom",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Arpeggiator"
     ]
    },
    {
     "name": "Number of Notes",
     "group": "Diatonic · 调内和声",
     "detail": "为 Custom 音阶设音级总数。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Diatonic／相关的调内算法；后两项须选择 Custom",
     "range": "4–8",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Arpeggiator"
     ]
    },
    {
     "name": "Tonic",
     "group": "Diatonic · 调内和声",
     "detail": "仅改变自定义音阶编辑器举例显示的主音，便于按熟悉调名查看音程；实际和声仍由 Key 决定。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Diatonic／相关的调内算法；后两项须选择 Custom",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Arpeggiator"
     ]
    },
    {
     "name": "Harmony 1",
     "group": "Diatonic · 和声音级",
     "detail": "第 1 声部相对演奏音的音阶级数。1 同度，3 调内三度，5 调内五度，取值以音级计。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Diatonic；按实际二或四声部",
     "range": "至 ±25 个音级（见算法表）",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Harmony 2",
     "group": "Diatonic · 和声音级",
     "detail": "第 2 声部相对演奏音的音阶级数。1 同度，3 调内三度，5 调内五度，取值以音级计。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Diatonic；按实际二或四声部",
     "range": "至 ±25 个音级（见算法表）",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Harmony 3",
     "group": "Diatonic · 和声音级",
     "detail": "第 3 声部相对演奏音的音阶级数。1 同度，3 调内三度，5 调内五度，取值以音级计。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Diatonic；按实际二或四声部",
     "range": "至 ±25 个音级（见算法表）",
     "appliesTo": [
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Harmony 4",
     "group": "Diatonic · 和声音级",
     "detail": "第 4 声部相对演奏音的音阶级数。1 同度，3 调内三度，5 调内五度，取值以音级计。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Diatonic；按实际二或四声部",
     "range": "至 ±25 个音级（见算法表）",
     "appliesTo": [
      "Quad Diatonic",
      "Quad Diatonic Delay"
     ]
    },
    {
     "name": "Note 1",
     "group": "Diatonic · 自选音阶",
     "detail": "自定义音阶第 1 个音，以显示的 Tonic 为参照。后一音至少比前一音高半音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Scale=Custom，按 Number of Notes 显示",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Arpeggiator"
     ]
    },
    {
     "name": "Note 2",
     "group": "Diatonic · 自选音阶",
     "detail": "自定义音阶第 2 个音，以显示的 Tonic 为参照。后一音至少比前一音高半音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Scale=Custom，按 Number of Notes 显示",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Arpeggiator"
     ]
    },
    {
     "name": "Note 3",
     "group": "Diatonic · 自选音阶",
     "detail": "自定义音阶第 3 个音，以显示的 Tonic 为参照。后一音至少比前一音高半音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Scale=Custom，按 Number of Notes 显示",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Arpeggiator"
     ]
    },
    {
     "name": "Note 4",
     "group": "Diatonic · 自选音阶",
     "detail": "自定义音阶第 4 个音，以显示的 Tonic 为参照。后一音至少比前一音高半音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Scale=Custom，按 Number of Notes 显示",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Arpeggiator"
     ]
    },
    {
     "name": "Note 5",
     "group": "Diatonic · 自选音阶",
     "detail": "自定义音阶第 5 个音，以显示的 Tonic 为参照。后一音至少比前一音高半音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Scale=Custom，按 Number of Notes 显示",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Arpeggiator"
     ]
    },
    {
     "name": "Note 6",
     "group": "Diatonic · 自选音阶",
     "detail": "自定义音阶第 6 个音，以显示的 Tonic 为参照。后一音至少比前一音高半音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Scale=Custom，按 Number of Notes 显示",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Arpeggiator"
     ]
    },
    {
     "name": "Note 7",
     "group": "Diatonic · 自选音阶",
     "detail": "自定义音阶第 7 个音，以显示的 Tonic 为参照。后一音至少比前一音高半音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Scale=Custom，按 Number of Notes 显示",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Arpeggiator"
     ]
    },
    {
     "name": "Note 8",
     "group": "Diatonic · 自选音阶",
     "detail": "自定义音阶第 8 个音，以显示的 Tonic 为参照。后一音至少比前一音高半音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=81",
     "condition": "Scale=Custom，按 Number of Notes 显示",
     "appliesTo": [
      "Dual Diatonic",
      "Quad Diatonic",
      "Quad Diatonic Delay",
      "Arpeggiator"
     ]
    },
    {
     "name": "Arpeggiator Run",
     "group": "Arpeggiator · 琶音",
     "detail": "开启运行，关闭停止并复位到第一步；也可让输入门限触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Trigger Thresh",
     "group": "Arpeggiator · 琶音",
     "detail": "超过阈值时自动从第一步起奏，停奏后复位。设最低或 Off 时使用 Run。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Arpeggiator Steps",
     "group": "Arpeggiator · 琶音",
     "detail": "设定实际运行的步数，选择短循环或整段十六步。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator",
     "range": "1–16",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Arpeggiator Repeats",
     "group": "Arpeggiator · 琶音",
     "detail": "一次触发后重复多少轮，Infinite 将持续循环。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Arpeggiator Tempo",
     "group": "Arpeggiator · 琶音",
     "detail": "设每步相对系统 BPM 的时值。较短时值使固定音列更快。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Amplitude Shape",
     "group": "Arpeggiator · 琶音",
     "detail": "选择琶音各步的音量变化方向或轮廓。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Amplitude Alpha",
     "group": "Arpeggiator · 琶音",
     "detail": "控制音量曲线随步数变化的幅度，从保持稳定到强烈渐变。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Pan Shape",
     "group": "Arpeggiator · 琶音",
     "detail": "选择各步的立体声移动方式，避免手动为每步设声像。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Pan Alpha",
     "group": "Arpeggiator · 琶音",
     "detail": "控制声像变化曲线的强弱，较大值使左右运动更显著。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 1 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 1 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 2 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 2 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 3 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 3 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 4 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 4 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 5 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 5 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 6 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 6 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 7 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 7 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 8 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 8 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 9 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 9 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 10 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 10 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 11 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 11 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 12 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 12 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 13 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 13 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 14 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 14 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 15 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 15 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Step 16 Shift",
     "group": "Arpeggiator · 逐步音高",
     "detail": "第 16 步相对输入音的音级偏移。0 是原音，七声音阶中 +2 得到三度、+7 得到八度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=82",
     "condition": "Arpeggiator；受 Steps 限制",
     "appliesTo": [
      "Arpeggiator"
     ]
    },
    {
     "name": "Whammy Mode",
     "group": "Whammy · 踏板滑音",
     "detail": "Classic 有六种固定踏板范围，包括单向升降一、两八度，以及两端分别升降八度的模式。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=84",
     "condition": "Classic / Advanced Whammy，按具体模式",
     "appliesTo": [
      "Classic Whammy"
     ]
    },
    {
     "name": "Start Shift",
     "group": "Whammy · 踏板滑音",
     "detail": "Advanced 在踏板起点的半音偏移，可与终点互换形成反向踏板。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=84",
     "condition": "Classic / Advanced Whammy，按具体模式",
     "range": "±24 半音",
     "appliesTo": [
      "Advanced Whammy"
     ]
    },
    {
     "name": "Stop Shift",
     "group": "Whammy · 踏板滑音",
     "detail": "Advanced 在踏板末端的半音偏移；设 +2 可从原音连续滑到大二度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=84",
     "condition": "Classic / Advanced Whammy，按具体模式",
     "range": "±24 半音",
     "appliesTo": [
      "Advanced Whammy"
     ]
    },
    {
     "name": "Whammy Control",
     "group": "Whammy · 踏板滑音",
     "detail": "连续扫过起点与终点，可挂接表情踏板、外部开关或序列器。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=84",
     "condition": "Classic / Advanced Whammy，按具体模式",
     "appliesTo": [
      "Classic Whammy",
      "Advanced Whammy"
     ]
    },
    {
     "name": "Tracking Mode",
     "group": "Whammy · 踏板滑音",
     "detail": "按 Notes 或 Chords 优化追踪；只弹单音或要做整和弦滑音时分别选择。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=84",
     "condition": "Classic / Advanced Whammy，按具体模式",
     "appliesTo": [
      "Classic Whammy",
      "Advanced Whammy"
     ]
    },
    {
     "name": "Feedback Type",
     "group": "Crystal · 颗粒",
     "detail": "Dual 让两声部回到各自延时，Both 混合后都回送，Ping-Pong 交叉回到另一边。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=85",
     "condition": "Crystal Echoes",
     "appliesTo": [
      "Crystal Echoes"
     ]
    },
    {
     "name": "Splice 1 Time",
     "group": "Crystal · 颗粒",
     "detail": "第一路颗粒长度。缩短颗粒会让重复更加细碎。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=85",
     "condition": "Crystal Echoes",
     "appliesTo": [
      "Crystal Echoes"
     ]
    },
    {
     "name": "Splice 2 Time",
     "group": "Crystal · 颗粒",
     "detail": "第二路颗粒长度，可与第一路错开以获得双层纹理。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=85",
     "condition": "Crystal Echoes",
     "appliesTo": [
      "Crystal Echoes"
     ]
    },
    {
     "name": "Splice 1 Tempo",
     "group": "Crystal · 颗粒",
     "detail": "第一路切片按音符时值同步，方便与节奏吻合。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=85",
     "condition": "Crystal Echoes",
     "appliesTo": [
      "Crystal Echoes"
     ]
    },
    {
     "name": "Splice 2 Tempo",
     "group": "Crystal · 颗粒",
     "detail": "独立设第二路切片时值，与第一路可形成复合周期。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=85",
     "condition": "Crystal Echoes",
     "appliesTo": [
      "Crystal Echoes"
     ]
    },
    {
     "name": "Direction",
     "group": "Crystal · 颗粒",
     "detail": "决定每小段音频正放或倒放；设置倒放时仍按原来的片段次序接续。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=85",
     "condition": "Crystal Echoes",
     "appliesTo": [
      "Crystal Echoes"
     ]
    },
    {
     "name": "Diffusion",
     "group": "Crystal · 颗粒",
     "detail": "将独立晶体回声抹开。低值有清楚的颗粒边缘，高值融合成一团。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=85",
     "condition": "Crystal Echoes",
     "appliesTo": [
      "Crystal Echoes"
     ]
    },
    {
     "name": "Diffusion Time",
     "group": "Crystal · 颗粒",
     "detail": "设置扩散过程的时间尺度，决定颗粒被拉长的程度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=85",
     "condition": "Crystal Echoes",
     "appliesTo": [
      "Crystal Echoes"
     ]
    },
    {
     "name": "Crossfade Time",
     "group": "Crystal · 颗粒",
     "detail": "延长切片边缘重叠可平滑接缝，短值更碎、更有节奏感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=85",
     "condition": "Crystal Echoes",
     "appliesTo": [
      "Crystal Echoes"
     ]
    },
    {
     "name": "Scale 1",
     "group": "Custom Shifter · 全局映射",
     "detail": "为第一声部选择 Setup → Global Settings → Scales 中的映射。每套含十二个输入音各自的移调量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=86",
     "condition": "Custom Shifter；32 套全局映射，每音可设 ±24 半音",
     "appliesTo": [
      "Custom Shifter"
     ]
    },
    {
     "name": "Scale 2",
     "group": "Custom Shifter · 全局映射",
     "detail": "可为第二声部选不同的全局映射，设计与第一部不平行的和声走向。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=86",
     "condition": "Custom Shifter；32 套全局映射，每音可设 ±24 半音",
     "appliesTo": [
      "Custom Shifter"
     ]
    },
    {
     "name": "Key (Custom)",
     "group": "Custom Shifter · 全局映射",
     "detail": "将两张以 A 为根的映射表整体移调。选 G 相当于将映射向下移一个全音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=86",
     "condition": "Custom Shifter；32 套全局映射，每音可设 ±24 半音",
     "appliesTo": [
      "Custom Shifter"
     ]
    },
    {
     "name": "Shift",
     "group": "Virtual Capo · 整琴变调",
     "detail": "按半音把整把琴一起移调。−1 可把标准 E 变为 E♭，弦与弦之间的相对关系保持。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=87",
     "condition": "Virtual Capo；默认 Mix 为 100%",
     "range": "±24 半音",
     "appliesTo": [
      "Virtual Capo"
     ]
    },
    {
     "name": "Detune",
     "group": "Virtual Capo · 整琴变调",
     "detail": "在整体移调上再作以音分计的微调，适合微偏标准音的录音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=87",
     "condition": "Virtual Capo；默认 Mix 为 100%",
     "range": "±50 音分",
     "appliesTo": [
      "Virtual Capo"
     ]
    },
    {
     "name": "Low Cut",
     "group": "Mix · 湿声 6 dB/oct",
     "detail": "调高高通截止，让低音声部从尾音或调制声里退出来，保留干声低频支点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=87"
    },
    {
     "name": "High Cut",
     "group": "Mix · 湿声 6 dB/oct",
     "detail": "调低低通截止，减少处理声中的拨弦噪声及尖锐泛音，使效果听起来更远。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=87"
    },
    {
     "name": "Mix",
     "group": "Mix · 输入输出",
     "detail": "将原音与处理声混合。仅听湿声便于找反馈、失谐或尾音中的问题，调好后再带回原音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Level",
     "group": "Mix · 输入输出",
     "detail": "调节整个模块的输出电平。用同一乐句反复切换旁通，匹配效果开关时的感知响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Balance",
     "group": "Mix · 输入输出",
     "detail": "向一侧调节时衰减对侧的整体输出，干声和湿声都会跟随。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass",
     "group": "Mix · 输入输出",
     "detail": "切换模块的启用状态，可用 Modifier 或脚控开关触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix · 输入输出",
     "detail": "选择旁通时声音怎样通过。Thru 直通；在支持的时间类模块中，串联选 Mute FX In 可保留干声及残响，并联选 Mute In 可保留支路的尾音。具体选项随机型及模块。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Global Mix",
     "group": "Mix · 输入输出",
     "detail": "决定是否接受 Setup → Global 的 Effects Mix 偏移，方便在不同场地一起增加或减少所选效果量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Input Gain",
     "group": "Mix · 输入输出",
     "detail": "控制送入效果部分的电平；干声保持原电平。可用踏板控制进入尾音的新音符。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Kill Dry",
     "group": "Mix · 输入输出",
     "detail": "去除模块输出中的干声。接并联回路时可留下 Mix 作为效果返回量，避免两条干声叠加。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    }
   ],
   "sources": [
    {
     "title": "Fractal Audio Blocks Guide · 2026.11 · 印刷页 76",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=77"
    }
   ],
   "works": [
    {
     "title": "Muse《Map of the Problematique》",
     "detail": "Fractal 指南用此曲说明踏板式音高也能被节奏控制。可给 Whammy Control 指派 Sequencer，按乐句听音程切换。",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=84"
    },
    {
     "title": "Justin Derrico · Gift of Tone",
     "detail": "艺人现场预设的官方说明确认包含 Whammy 和 Wah，可直接查看真实演奏配置中的脚控用途。",
     "url": "https://www.fractalaudio.com/gift-of-tone/"
    }
   ]
  },
  {
   "id": "rotary",
   "name": "Rotary",
   "zh": "旋转音箱",
   "category": "mod",
   "intro": "分频后由低音转鼓和高频旋转号角分别处理，改变速度时两部分可以有不同惯性。Rotary 通过参数塑造转箱结构，无独立的 Type 列表。",
   "models": [
    {
     "name": "Rotary",
     "prototype": "Leslie 式旋转号角与开槽低音鼓",
     "tone": "旋转产生音量、音高与方向变化。把 Hi Depth 拧到底可试听只有鼓运动的声音，调 Mic Spacing 则能由单麦转为立体声拾取。",
     "styles": "蓝调、灵魂乐、管风琴、迷幻",
     "group": "旋转音箱结构",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99",
     "works": [
      {
       "title": "Stevie Ray Vaughan《Cold Shot》",
       "detail": "Fractal 将此曲列为仅转鼓型旋转音箱的听感例子。关小 Hi Depth，再用 Low Rate Multi 和 Low Depth 对照低部的摆动。",
       "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
      }
     ]
    }
   ],
   "params": [
    {
     "name": "Rate",
     "group": "速度",
     "detail": "决定一个调制周期的速度。较慢时容易听清整次起伏，较快时持续音会出现颤动；手动调速时将 Tempo 设为 None。 设为 0 可把转子停住。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
    },
    {
     "name": "Tempo",
     "group": "速度",
     "detail": "用音符时值把周期锁定到系统 BPM。例如 120 BPM 的四分音符对应 2 Hz；选 None 恢复 Rate。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
    },
    {
     "name": "Drive",
     "group": "Rotary · 转鼓与号角",
     "detail": "驱动旋转音箱前级，使强拨音附上颗粒和压缩感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
    },
    {
     "name": "Hi Depth",
     "group": "Rotary · 转鼓与号角",
     "detail": "设置高音号角调制深度，降到最低可仅保留低鼓的空间运动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
    },
    {
     "name": "High Level",
     "group": "Rotary · 转鼓与号角",
     "detail": "平衡号角相对低音鼓的电平，改变转动声中亮部的存在感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
    },
    {
     "name": "Low Depth",
     "group": "Rotary · 转鼓与号角",
     "detail": "控制低鼓脉动深度，调高更能听到低频的周期性推拉。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
    },
    {
     "name": "Rotor Length",
     "group": "Rotary · 转鼓与号角",
     "detail": "增大虚拟号角长度会加大多普勒音高变化，使声音更像合唱。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
    },
    {
     "name": "Low Rate Multi",
     "group": "Rotary · 转鼓与号角",
     "detail": "低音鼓相对于号角的转速倍数；小于一可使低部运动更慢。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
    },
    {
     "name": "Low Time Constant",
     "group": "Rotary · 转鼓与号角",
     "detail": "低鼓改变转速所需时间。增大后快慢档切换有较重的惯性。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
    },
    {
     "name": "Hi Time Constant",
     "group": "Rotary · 转鼓与号角",
     "detail": "独立设置号角加减速时间，和低鼓不同的惯性能产生过渡层次。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
    },
    {
     "name": "Mic Spacing",
     "group": "Rotary · 转鼓与号角",
     "detail": "决定两支虚拟麦之间的间距；0 可模拟一支单声道话筒。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
    },
    {
     "name": "Mic Distance",
     "group": "Rotary · 转鼓与号角",
     "detail": "改变麦克风离号角的距离，试听近拾明显的掠过感与较远位置的融合。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
    },
    {
     "name": "Stereo Spread",
     "group": "立体声",
     "detail": "设置成品效果的声场宽度。0% 将两侧合到中央，100% 保留宽度；负值互换方向。超过 ±100% 会扩大表观宽度，可合并为单声道试听。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99",
     "range": "−200% 至 +200%"
    },
    {
     "name": "Mix",
     "group": "Mix · 输入输出",
     "detail": "将原音与处理声混合。仅听湿声便于找反馈、失谐或尾音中的问题，调好后再带回原音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Level",
     "group": "Mix · 输入输出",
     "detail": "调节整个模块的输出电平。用同一乐句反复切换旁通，匹配效果开关时的感知响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Balance",
     "group": "Mix · 输入输出",
     "detail": "向一侧调节时衰减对侧的整体输出，干声和湿声都会跟随。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass",
     "group": "Mix · 输入输出",
     "detail": "切换模块的启用状态，可用 Modifier 或脚控开关触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix · 输入输出",
     "detail": "选择旁通时声音怎样通过。Thru 直通；在支持的时间类模块中，串联选 Mute FX In 可保留干声及残响，并联选 Mute In 可保留支路的尾音。具体选项随机型及模块。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Input Select",
     "group": "Mix · 输入输出",
     "detail": "选左、右或 L+R 合并作为处理声源。输入已是宽立体声时，可比较合并与单侧取样。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    }
   ],
   "sources": [
    {
     "title": "Fractal Audio Blocks Guide · 2026.11 · 印刷页 98",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
    }
   ],
   "works": [
    {
     "title": "Stevie Ray Vaughan《Cold Shot》",
     "detail": "Fractal 将此曲列为仅转鼓型旋转音箱的听感例子。关小 Hi Depth，再用 Low Rate Multi 和 Low Depth 对照低部的摆动。",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=99"
    }
   ]
  },
  {
   "id": "tremolo",
   "name": "Tremolo/Panner",
   "zh": "颤幅与自动摇像",
   "category": "mod",
   "intro": "颤幅反复改变响度，Panner 则在左右声道间移动声音。Harmonic Trem 把高低频分开反向调制，听感会接近脉动的滤波。",
   "models": [
    {
     "name": "VCA Trem",
     "prototype": "压控放大器式颤幅（手册亦写 Tremolo）",
     "tone": "起伏规整，适合与速度同步或做接近切片的音量门。",
     "styles": "独立、电子",
     "group": "颤幅 / 摇像",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Bias Trem",
     "prototype": "电子管偏置颤幅电路",
     "tone": "随电路工作点改变而有较柔软的起伏，重拨时可出现一点破音。",
     "styles": "蓝调、复古",
     "group": "颤幅 / 摇像",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Harmonic Trem",
     "prototype": "早期 Fender 褐色面板时代谐波颤幅电路",
     "tone": "分开的高低频轮番起伏，比简单音量变化多一层摆动色彩。",
     "styles": "迷幻、冲浪",
     "group": "颤幅 / 摇像",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Optical Trem 1",
     "prototype": "深度控制 LED 驱动强度的光电颤幅踏板",
     "tone": "光耦控制的起伏较均匀，适合柔和摇曳的和弦。",
     "styles": "乡村、复古",
     "group": "颤幅 / 摇像",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Optical Trem 2",
     "prototype": "深度控制干湿混合的光电颤幅踏板",
     "tone": "相对更有切断感与脉冲感，适合明确分拍的和弦。",
     "styles": "独立、车库",
     "group": "颤幅 / 摇像",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Neon Trem",
     "prototype": "Fender Blackface 霓虹灯光耦颤幅",
     "tone": "霓虹灯及光敏电阻形成经典箱载颤幅曲线。",
     "styles": "冲浪、经典摇滚",
     "group": "颤幅 / 摇像",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Panner",
     "prototype": "立体声自动摇像",
     "tone": "声像在左右之间运动，双侧错相后即使原音静止也有位置变化。",
     "styles": "电子、迷幻",
     "group": "颤幅 / 摇像",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "works": [
      {
       "title": "Led Zeppelin《Whole Lotta Love》",
       "detail": "官方指南以中段为立体声移动的听辨例。戴耳机比较普通颤幅的音量变化和 Panner 的左右位置变化。",
       "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=107"
      }
     ]
    }
   ],
   "params": [
    {
     "name": "Type",
     "group": "型号",
     "detail": "切换模型并载入相应初值。更改前可把当前调法复制到另一 Channel，以便同音量比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=107"
    },
    {
     "name": "Rate",
     "group": "速度",
     "detail": "决定一个调制周期的速度。较慢时容易听清整次起伏，较快时持续音会出现颤动；手动调速时将 Tempo 设为 None。 在可同步的类型中调至最左可跟随控制器 LFO1。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=107"
    },
    {
     "name": "Tempo",
     "group": "速度",
     "detail": "用音符时值把周期锁定到系统 BPM。例如 120 BPM 的四分音符对应 2 Hz；选 None 恢复 Rate。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=107"
    },
    {
     "name": "Depth / Width",
     "group": "调制 · 波形与触发",
     "detail": "Tremolo 的深度决定音量谷底有多低，Panner 的 Width 决定左右移动范围，超过 100% 可获得额外的表观宽度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=108"
    },
    {
     "name": "LFO Type",
     "group": "调制 · 波形与触发",
     "detail": "选择幅度包络的波形；正弦适合柔和脉动，方形近似开关。Neon 的可用行为按模型设置。 设备波形表含 Sine、Triangle、Square、Saw Up、Saw Down、Random、Log、Exponential、Trapezoid、Astable；可选项取决于当前算法。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=108"
    },
    {
     "name": "LFO Duty Cycle",
     "group": "调制 · 波形与触发",
     "detail": "调整一个周期内强段与弱段的占比，可把均匀脉冲压成短促断奏。 指南示图中 Triangle、Square 和 Trapezoid 可以改变对称性；Sine、Saw Up/Down、Random、Log、Exp 不使用此控制，Astable 用自己的形状控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=108"
    },
    {
     "name": "LFO Shape",
     "group": "调制 · 波形与触发",
     "detail": "细调选定波形轮廓，令音量进入或离开谷底的速度变化。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=108"
    },
    {
     "name": "LFO Phase",
     "group": "调制 · 波形与触发",
     "detail": "两声道调制的相位差。0° 同步涨落，180° 左右反向、形成明显摇像。 Random 波形没有固定的相位对齐关系。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=108"
    },
    {
     "name": "Start Phase",
     "group": "调制 · 波形与触发",
     "detail": "Tremolo 启用或触发时的起始相位；先把一把琴的重拍对准峰值，再尝试从谷底起奏。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=108"
    },
    {
     "name": "Trigger Threshold",
     "group": "调制 · 波形与触发",
     "detail": "超过门限时重新开始调制周期。调到弱奏附近可跟随乐句启动，Off 为自由运行。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=108"
    },
    {
     "name": "Crossover Slope",
     "group": "调制 · 波形与触发",
     "detail": "Harmonic Trem 的分频陡度，改变高低两个被调制频段的重叠范围。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=108",
     "appliesTo": [
      "Harmonic Trem"
     ]
    },
    {
     "name": "Crossover Frequency",
     "group": "调制 · 波形与触发",
     "detail": "Harmonic Trem 的分频点，决定哪些音落在低部调制、哪些在高部。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=108",
     "appliesTo": [
      "Harmonic Trem"
     ]
    },
    {
     "name": "Pan Center",
     "group": "调制 · 波形与触发",
     "detail": "Panner 的运动中心，偏向一侧可为另一侧的乐器保留空间。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=108",
     "appliesTo": [
      "Panner"
     ]
    },
    {
     "name": "Ducking",
     "group": "调制 · 波形与触发",
     "detail": "强拨时减小起伏，余音衰减后再恢复。0 关闭。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=108"
    },
    {
     "name": "Level",
     "group": "Mix · 输入输出",
     "detail": "调节整个模块的输出电平。用同一乐句反复切换旁通，匹配效果开关时的感知响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Balance",
     "group": "Mix · 输入输出",
     "detail": "向一侧调节时衰减对侧的整体输出，干声和湿声都会跟随。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass",
     "group": "Mix · 输入输出",
     "detail": "切换模块的启用状态，可用 Modifier 或脚控开关触发。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    },
    {
     "name": "Bypass Mode",
     "group": "Mix · 输入输出",
     "detail": "选择旁通时声音怎样通过。Thru 直通；在支持的时间类模块中，串联选 Mute FX In 可保留干声及残响，并联选 Mute In 可保留支路的尾音。具体选项随机型及模块。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=5"
    }
   ],
   "sources": [
    {
     "title": "Fractal Audio Blocks Guide · 2026.11 · 印刷页 106",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=107"
    },
    {
     "title": "Fractal 固件累计说明 · VCA 与光电设计",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "title": "官方波形、占空比与相位对照 · 印刷页 111",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=112"
    }
   ],
   "works": [
    {
     "title": "Green Day《Boulevard of Broken Dreams》",
     "detail": "官方指南列作颤幅听辨例。用短和弦跟着开头的周期起伏，先匹配 Rate，再决定波形是柔和还是接近切断。",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=107"
    },
    {
     "title": "Led Zeppelin《Whole Lotta Love》",
     "detail": "官方指南以中段为立体声移动的听辨例。戴耳机比较普通颤幅的音量变化和 Panner 的左右位置变化。",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=107"
    }
   ]
  }
 ]
});
