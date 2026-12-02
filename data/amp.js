window.ATLAS_PARTS.push({
 "blocks": [
  {
   "id": "amp",
   "name": "Amp",
   "zh": "音箱放大器",
   "category": "amp",
   "intro": "从拾音器进入前级，到倒相级、功率管、输出变压器与扬声器阻抗，Amp 负责整条放大电路。Axe-Fx III 提供两个 Amp 实例，每块有 A–D 四个独立通道。下列 336 个 Type 名称已逐项核对 33.02 正式固件。Authentic 视图依原型显示旋钮，Ideal 另提供扩展音调控制。听感与风格为选型建议；预设示例提供具体槽位和通道，方便在同一把琴上比较。 型号页的 Tone 控件依据较早 Axe-Edit 的逐款观察和当前固件说明整理。330 款有按型号名匹配的编辑器记录，另外 6 款列原型上可对照的旋钮；完整高级与共享参数见本块参数表。",
   "models": [
    {
     "name": "1959SLP Jumped",
     "prototype": "100W Marshall Super Lead Plexi 1959 reissue",
     "tone": "100 W 英式大功率箱头，响亮和弦有结实的低频和上中频咬劲。让 Master 参与，再用前面两路的音量决定亮暗。普通与明亮输入跳线，两路音量可分别混合。",
     "styles": "经典摇滚、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "params": [
      {
       "name": "Treble Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "1959SLP Normal",
     "prototype": "100W Marshall Super Lead Plexi 1959 reissue",
     "tone": "100 W 英式大功率箱头，响亮和弦有结实的低频和上中频咬劲。让 Master 参与，再用前面两路的音量决定亮暗。普通通道保留较厚的基音。",
     "styles": "经典摇滚、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "1959SLP Treble",
     "prototype": "100W Marshall Super Lead Plexi 1959 reissue",
     "tone": "100 W 英式大功率箱头，响亮和弦有结实的低频和上中频咬劲。让 Master 参与，再用前面两路的音量决定亮暗。高音通道优先保留拨片边缘。",
     "styles": "经典摇滚、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 039 · The Brown Sound",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 120 · Still Blue",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 149 · Simeon's Plexi 100w",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "1987X Jumped",
     "prototype": "50W Marshall 1987X reissue",
     "tone": "50 W Plexi 再版，推开后的中频毛边既密又能保留右手动态。先用吉他音量回收再加重音。普通与明亮输入跳线，两路音量可分别混合。",
     "styles": "布鲁斯摇滚、经典摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "params": [
      {
       "name": "Treble Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "1987X Normal",
     "prototype": "50W Marshall 1987X reissue",
     "tone": "50 W Plexi 再版，推开后的中频毛边既密又能保留右手动态。先用吉他音量回收再加重音。普通通道保留较厚的基音。",
     "styles": "布鲁斯摇滚、经典摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "1987X Treble",
     "prototype": "50W Marshall 1987X reissue",
     "tone": "50 W Plexi 再版，推开后的中频毛边既密又能保留右手动态。先用吉他音量回收再加重音。高音通道优先保留拨片边缘。",
     "styles": "布鲁斯摇滚、经典摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 323 · 1987 Clean",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 008 · Plexi 50W",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "5153 100W Blue",
     "prototype": "EVH 5150-III",
     "tone": "连续的前级增益级让速弹保持延音；以 Master 和 Presence 调整沙粒感，过多 Bass 会遮住低音弦的停顿。蓝通道介于清音和高增益之间，适合紧实节奏。",
     "styles": "硬摇滚、现代金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "EVH",
     "works": [
      {
       "title": "演示 · Chris Stanton / EVH 5150III",
       "detail": "EVH 收录了三个通道的现场试奏，适合对照同一原型从清音到高增益的变化。",
       "url": "https://blog.evhgear.com/2015/01/crazy-daves-music-demos-evh-gear/"
      },
      {
       "title": "厂库 103 · Leon's Djent Bass 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 027 · 5153 +Stealth",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "5153 100W Green",
     "prototype": "EVH 5150-III",
     "tone": "连续的前级增益级让速弹保持延音；以 Master 和 Presence 调整沙粒感，过多 Bass 会遮住低音弦的停顿。绿通道保留最多清音余量。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "EVH",
     "works": [
      {
       "title": "演示 · Chris Stanton / EVH 5150III",
       "detail": "EVH 收录了三个通道的现场试奏，适合对照同一原型从清音到高增益的变化。",
       "url": "https://blog.evhgear.com/2015/01/crazy-daves-music-demos-evh-gear/"
      },
      {
       "title": "厂库 027 · 5153 +Stealth",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 344 · Synchrostep Flanger",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "5153 100W Red",
     "prototype": "EVH 5150-III",
     "tone": "连续的前级增益级让速弹保持延音；以 Master 和 Presence 调整沙粒感，过多 Bass 会遮住低音弦的停顿。红通道为强饱和，适合长延音和较重的节奏。",
     "styles": "硬摇滚、现代金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "EVH",
     "works": [
      {
       "title": "演示 · Chris Stanton / EVH 5150III",
       "detail": "EVH 收录了三个通道的现场试奏，适合对照同一原型从清音到高增益的变化。",
       "url": "https://blog.evhgear.com/2015/01/crazy-daves-music-demos-evh-gear/"
      },
      {
       "title": "厂库 056 · Ma the Meatloaf...",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 027 · 5153 +Stealth",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "5153 100W Stealth Blue",
     "prototype": "EVH 5150III 100S 100W",
     "tone": "连续的前级增益级让速弹保持延音；以 Master 和 Presence 调整沙粒感，过多 Bass 会遮住低音弦的停顿。蓝通道介于清音和高增益之间，适合紧实节奏。这是 100S Stealth 的对应电路。",
     "styles": "硬摇滚、现代金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "EVH",
     "works": [
      {
       "title": "Van Halen · 2012–13 巡演",
       "detail": "Eddie 在采访中说明该巡演使用改装 5150III，限量 5150III S 源于这次改装。可用 Stealth 模型对照这套原型家族；采访未指定每一首曲目的通道。",
       "url": "https://blog.evhgear.com/2014/02/eddie-van-halen-featured-on-cover-of-guitar-aficionado/"
      },
      {
       "title": "厂库 027 · 5153 +Stealth",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "5153 100W Stealth Green",
     "prototype": "EVH 5150III 100S 100W",
     "tone": "连续的前级增益级让速弹保持延音；以 Master 和 Presence 调整沙粒感，过多 Bass 会遮住低音弦的停顿。绿通道保留最多清音余量。这是 100S Stealth 的对应电路。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "EVH",
     "works": [
      {
       "title": "Van Halen · 2012–13 巡演",
       "detail": "Eddie 在采访中说明该巡演使用改装 5150III，限量 5150III S 源于这次改装。可用 Stealth 模型对照这套原型家族；采访未指定每一首曲目的通道。",
       "url": "https://blog.evhgear.com/2014/02/eddie-van-halen-featured-on-cover-of-guitar-aficionado/"
      },
      {
       "title": "厂库 027 · 5153 +Stealth",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "5153 100W Stealth Red",
     "prototype": "EVH 5150III 100S 100W",
     "tone": "连续的前级增益级让速弹保持延音；以 Master 和 Presence 调整沙粒感，过多 Bass 会遮住低音弦的停顿。红通道为强饱和，适合长延音和较重的节奏。这是 100S Stealth 的对应电路。",
     "styles": "硬摇滚、现代金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "EVH",
     "works": [
      {
       "title": "Van Halen · 2012–13 巡演",
       "detail": "Eddie 在采访中说明该巡演使用改装 5150III，限量 5150III S 源于这次改装。可用 Stealth 模型对照这套原型家族；采访未指定每一首曲目的通道。",
       "url": "https://blog.evhgear.com/2014/02/eddie-van-halen-featured-on-cover-of-guitar-aficionado/"
      },
      {
       "title": "厂库 027 · 5153 +Stealth",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "5153 50W Blue",
     "prototype": "EVH 5150III 50W，Blue 通道",
     "tone": "连续的前级增益级让速弹保持延音；以 Master 和 Presence 调整沙粒感，过多 Bass 会遮住低音弦的停顿。50 W 版蓝通道的输入电路令其增益高于常规 100 W 蓝通道。",
     "styles": "硬摇滚、现代金属",
     "source": "https://blog.evhgear.com/2011/08/evh-introduces-new-50-watt-5150iii%E2%84%A2-head-and-compact-cabinets/",
     "group": "EVH",
     "works": [
      {
       "title": "厂库 156 · Fremen's 5153 All-in-One",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 027 · 5153 +Stealth",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 027 · 5153 +Stealth",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "59 Bassguy Bright",
     "prototype": "1959 narrow-panel Fender Tweed Bassman, 5F6-A",
     "tone": "5F6-A 系列从有弹性的清音渐变为粗颗粒破音，保留较多中低频。轻弹和重弹的反差比单纯加失真更好听。采用较亮的发声，高弦和轻拨更易突出。",
     "styles": "美式根源摇滚、电声布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 000 · 59 Bassguy",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Bright Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "59 Bassguy Jumped",
     "prototype": "1959 narrow-panel Fender Tweed Bassman, 5F6-A",
     "tone": "5F6-A 系列从有弹性的清音渐变为粗颗粒破音，保留较多中低频。轻弹和重弹的反差比单纯加失真更好听。普通与明亮输入跳线，两路音量可分别混合。",
     "styles": "美式根源摇滚、电声布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 118 · Jim & Leo 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 000 · 59 Bassguy",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Bright Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "59 Bassguy Normal",
     "prototype": "1959 narrow-panel Fender Tweed Bassman, 5F6-A",
     "tone": "5F6-A 系列从有弹性的清音渐变为粗颗粒破音，保留较多中低频。轻弹和重弹的反差比单纯加失真更好听。普通通道保留较厚的基音。",
     "styles": "美式根源摇滚、电声布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 000 · 59 Bassguy",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Bright Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "59 Bassguy RI Jumped",
     "prototype": "Fender 59 Bassman LTD Vintage Reissue",
     "tone": "5F6-A 系列从有弹性的清音渐变为粗颗粒破音，保留较多中低频。轻弹和重弹的反差比单纯加失真更好听。普通与明亮输入跳线，两路音量可分别混合。这是 Bassman LTD 再版的跳线设置。",
     "styles": "美式根源摇滚、电声布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "params": [
      {
       "name": "Bright Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pink Floyd《Shine On You Crazy Diamond》",
       "detail": "编者选曲。听开头标志性的四音吉他动机。保持拨片起音和长音之间的余量，再少量补空间。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.pinkfloyd.com/albums/wish-you-were-here/"
      }
     ]
    },
    {
     "name": "5F1 Tweed",
     "prototype": "Fender narrow-panel Champ，5F1",
     "tone": "小功率单端电路在不高的余量下就产生集中的中频和自然压缩。用琴上音量寻找刚有毛边的位置。五瓦单端 Champ 的单音会很快进入压缩。",
     "styles": "车库摇滚、复古蓝调",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 025 · Champlifier",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 334 · Solar Eclipses",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "5F1 Tweed EC",
     "prototype": "2011 Fender Eric Clapton Vibro-Champ",
     "tone": "小功率单端电路在不高的余量下就产生集中的中频和自然压缩。用琴上音量寻找刚有毛边的位置。EC 版的旁路电容使其比旧 Champ 更易产生浓密过载。",
     "styles": "车库摇滚、复古蓝调",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 025 · Champlifier",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "5F8 Tweed Bright",
     "prototype": "Keith Urban 的 1959 Fender high-power Tweed Twin，5F8",
     "tone": "大功率 Tweed Twin 有更坚实的低弦和强烈的拨片起音。高音弦能突出于厚和弦之上。采用较亮的发声，高弦和轻拨更易突出。",
     "styles": "乡村摇滚、德州布鲁斯",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 057 · 5F8 Tweed",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 322 · W@rped Vinyl 4.0",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Bright Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "5F8 Tweed Jumped",
     "prototype": "Keith Urban's 1959 narrow-panel high-power Fender Tweed Twin, 5F8",
     "tone": "大功率 Tweed Twin 有更坚实的低弦和强烈的拨片起音。高音弦能突出于厚和弦之上。普通与明亮输入跳线，两路音量可分别混合。",
     "styles": "乡村摇滚、德州布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 057 · 5F8 Tweed",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Bright Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "5F8 Tweed Normal",
     "prototype": "Keith Urban's 1959 narrow-panel high-power Fender Tweed Twin, 5F8",
     "tone": "大功率 Tweed Twin 有更坚实的低弦和强烈的拨片起音。高音弦能突出于厚和弦之上。普通通道保留较厚的基音。",
     "styles": "乡村摇滚、德州布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 057 · 5F8 Tweed",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Bright Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "65 Bassguy Bass",
     "prototype": "1965 blackface Fender Bassman head, AB165",
     "tone": "AB165 箱头重拨时迅速出现有棱角的失真，音量回收后低频仍扎实。",
     "styles": "布鲁斯摇滚、复古流行",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 001 · 65 Bassguy",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "65 Bassguy Normal",
     "prototype": "1965 blackface Fender Bassman head, AB165",
     "tone": "AB165 箱头重拨时迅速出现有棱角的失真，音量回收后低频仍扎实。普通通道保留较厚的基音。",
     "styles": "布鲁斯摇滚、复古流行",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 001 · 65 Bassguy",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 071 · Bassman About 2 Explode",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 249 · Purple Flanger",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "6G12 Concert",
     "prototype": "1960 brownface Fender Concert, 6G12",
     "tone": "早期棕面板电路的中频比典型黑面板更靠前；保留破音边缘，扫弦节奏会有弹性。",
     "styles": "冲浪、根源摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 028 · Concert 6G12",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 290 · M@-o-spheres",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "6G4 Super",
     "prototype": "1960 brownface Fender Super, 6G4",
     "tone": "棕面板 Super 的拨片边缘圆润，稍推便能从清亮和弦转入粗糙单音。",
     "styles": "乡村布鲁斯、早期摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pink Floyd《Shine On You Crazy Diamond》",
       "detail": "编者选曲。听开头标志性的四音吉他动机。保持拨片起音和长音之间的余量，再少量补空间。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.pinkfloyd.com/albums/wish-you-were-here/"
      }
     ]
    },
    {
     "name": "AC-20 12AX7 Bass",
     "prototype": "Morgan AC20 Deluxe",
     "tone": "Morgan 的 EL84 后级有细密的高次泛音；前级管型和 Bass／Treble 模式是这组条目的区别。前级在 12AX7 双三极管 档，Bass 档给低弦保留厚度。",
     "styles": "英式流行、独立摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Morgan",
     "works": [
      {
       "title": "厂库 335 · Polychromatic Shifter",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 017 · AC-20 Deluxe",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "AC-20 12AX7 Treble",
     "prototype": "Morgan AC20 Deluxe",
     "tone": "Morgan 的 EL84 后级有细密的高次泛音；前级管型和 Bass／Treble 模式是这组条目的区别。前级在 12AX7 双三极管 档，Treble 档使上中频更显眼。",
     "styles": "英式流行、独立摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Morgan",
     "works": [
      {
       "title": "厂库 129 · Brett's AC-20",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 336 · Stacked Delays",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 336 · Stacked Delays",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "AC-20 EF86 Bass",
     "prototype": "Morgan AC20 Deluxe",
     "tone": "Morgan 的 EL84 后级有细密的高次泛音；前级管型和 Bass／Treble 模式是这组条目的区别。前级在 EF86 五极管 档，Bass 档给低弦保留厚度。",
     "styles": "英式流行、独立摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Morgan",
     "works": [
      {
       "title": "厂库 017 · AC-20 Deluxe",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 267 · Scintilations",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 328 · 80s Pop Prog",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "AC-20 EF86 Treble",
     "prototype": "Morgan AC20 Deluxe",
     "tone": "Morgan 的 EL84 后级有细密的高次泛音；前级管型和 Bass／Treble 模式是这组条目的区别。前级在 EF86 五极管 档，Treble 档使上中频更显眼。",
     "styles": "英式流行、独立摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Morgan",
     "works": [
      {
       "title": "厂库 197 · Band Delay Grooves",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 017 · AC-20 Deluxe",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Angle Severe 1",
     "prototype": "Engl Savage 120",
     "tone": "Savage 的 Rough 通道适合颗粒清楚的快速闷音，两个型号对应 Contour 开关。Contour 关闭，较低的中频有厚度。",
     "styles": "技术金属、强力金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "ENGL",
     "works": [
      {
       "title": "厂库 031 · Angle Severe",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 261 · By Your Command",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 034 · FAS Lead 1+2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Angle Severe 2",
     "prototype": "Engl Savage 120",
     "tone": "Savage 的 Rough 通道适合颗粒清楚的快速闷音，两个型号对应 Contour 开关。Contour 接通，低中频让位给较高的中频，节奏更清楚。",
     "styles": "技术金属、强力金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "ENGL",
     "works": [
      {
       "title": "厂库 031 · Angle Severe",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Archean",
     "prototype": "100W PRS Archon",
     "tone": "Archon 的低音弦有重量，空间留给上方的单音线条。用输入 Low Cut 可调低音的松紧。",
     "styles": "现代摇滚、金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "PRS",
     "works": [
      {
       "title": "厂库 064 · Archean",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Archean Bright",
     "prototype": "100W PRS Archon",
     "tone": "Archon 的低音弦有重量，空间留给上方的单音线条。用输入 Low Cut 可调低音的松紧。采用较亮的发声，高弦和轻拨更易突出。",
     "styles": "现代摇滚、金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "PRS",
     "works": [
      {
       "title": "厂库 064 · Archean",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Archean Clean",
     "prototype": "100W PRS Archon",
     "tone": "Archon 的低音弦有重量，空间留给上方的单音线条。用输入 Low Cut 可调低音的松紧。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "PRS",
     "works": [
      {
       "title": "厂库 064 · Archean",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Atomica High",
     "prototype": "Cameron Atomica",
     "tone": "从改装英式 Super Lead 的路径获得厚中频和长音，搭配桥拾音器时颗粒有明显边缘。高增益设定，延音更长。",
     "styles": "硬摇滚、八十年代金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Cameron",
     "works": [
      {
       "title": "Steve Stevens · Stevens Playboys",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      },
      {
       "title": "Steve Stevens · Stevens Rebel Yell",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      },
      {
       "title": "厂库 377 · Stevens Rebel Yell",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Atomica Low",
     "prototype": "Cameron Atomica",
     "tone": "从改装英式 Super Lead 的路径获得厚中频和长音，搭配桥拾音器时颗粒有明显边缘。低增益设定，和弦分离更显著。",
     "styles": "硬摇滚、八十年代金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Cameron",
     "works": [
      {
       "title": "厂库 058 · Atomica",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Band-Commander",
     "prototype": "1968 silverface/blackface Fender Bandmaster head, AB763",
     "tone": "中等功率的黑面板前级有开阔的高频与较退后的中频；推动时比大功率 Twin 更快出现松动感。",
     "styles": "乡村、冲浪、清音流行",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 072 · Band Commander",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 139 · Dual Detune Delay",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 168 · Crystal Echoes",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Big Hair",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "定制的八十年代式中频失真容易做成宽幅双轨。先配短延迟或微量双音高，留住干琴的中心。",
     "styles": "华丽金属、体育场摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Blankenship Leeds",
     "prototype": "Dweezil Zappa's Blankenship Leeds 21",
     "tone": "小功率英式组合箱风格，EL84 推动后的中频强且有颗粒；用琴上音量可在清与脏间过渡。",
     "styles": "蓝调摇滚、车库摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Blankenship",
     "works": [
      {
       "title": "厂库 045 · Blanknship Leeds",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Tone",
       "group": "Tone · 已记录的型号控件",
       "detail": "单旋钮音色电路使用的名称。以琴上同一段和弦试听两端，亮端适合补暗拾音器，暗端可抑制毛刺。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Bludojai Clean",
     "prototype": "Bludotone Ojai",
     "tone": "Ojai 的拨弦起音清晰，弹长音时中频慢慢聚拢。PAB 会改变音调网络负载及驱动量。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Bludotone",
     "works": [
      {
       "title": "厂库 090 · Bludojai",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Bludojai Lead",
     "prototype": "Bludotone Ojai",
     "tone": "Ojai 的拨弦起音清晰，弹长音时中频慢慢聚拢。PAB 会改变音调网络负载及驱动量。主音设定增加持续感，适合单音连奏。",
     "styles": "融合、布鲁斯主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Bludotone",
     "works": [
      {
       "title": "厂库 090 · Bludojai",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "控制过载级的输出音量，与 Overdrive 的失真量可分开调。在带亮音电容的主音量前提高 Master，再用此项收低电平，可改变亮度而不过度推动功放。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Bludojai Lead PAB",
     "prototype": "Bludotone Ojai",
     "tone": "Ojai 的拨弦起音清晰，弹长音时中频慢慢聚拢。PAB 会改变音调网络负载及驱动量。前级增益提升绕开部分音调网络，使中频更突出。主音设定增加持续感，适合单音连奏。",
     "styles": "融合、布鲁斯主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Bludotone",
     "works": [
      {
       "title": "厂库 090 · Bludojai",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "控制过载级的输出音量，与 Overdrive 的失真量可分开调。在带亮音电容的主音量前提高 Master，再用此项收低电平，可改变亮度而不过度推动功放。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Bogfish Brown",
     "prototype": "Bogner Fish preamp",
     "tone": "九十年代机架前级的多级失真保留明显的中频轮廓。后接完整后级及 Cab，可从近讲的干声做起。Brown 通道的增益高，低中频厚。",
     "styles": "另类金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Bogner",
     "works": [
      {
       "title": "厂库 107 · Bogfish",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 369 · Marco Fanton GoT",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Bogfish Strato",
     "prototype": "Bogner Fish preamp",
     "tone": "九十年代机架前级的多级失真保留明显的中频轮廓。后接完整后级及 Cab，可从近讲的干声做起。Strato 通道更紧，适合硬朗切分。",
     "styles": "另类金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Bogner",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete CCV Metal》",
       "detail": "编者选曲。在同一把琴上比较官方预设的持续感和重拨后的清晰度，再调本型号的输入增益及后级余量。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Brit 800 #34",
     "prototype": "改装 Marshall JCM800 2203，#34 电路",
     "tone": "以偏硬的上中频和清楚的低弦著称；提高 Master、稍回收前级 Gain，可让强力和弦伸展开来。#34 修改了前级发声，主音突出。",
     "styles": "朋克、硬摇滚、传统金属",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 115 · Destructive Appetites",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 182 · DynamoFlanger",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 272 · Night Creatures",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit 800 2203 High",
     "prototype": "100W Marshall JCM 800 2203 JMP",
     "tone": "以偏硬的上中频和清楚的低弦著称；提高 Master、稍回收前级 Gain，可让强力和弦伸展开来。100 W 2203 的高灵敏度输入，较早推入过载。",
     "styles": "朋克、硬摇滚、传统金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 010 · Brit 800s",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit 800 2203 Low",
     "prototype": "100W Marshall JCM 800 2203 JMP",
     "tone": "以偏硬的上中频和清楚的低弦著称；提高 Master、稍回收前级 Gain，可让强力和弦伸展开来。100 W 2203 的低灵敏度输入，余量较大。",
     "styles": "朋克、硬摇滚、传统金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 010 · Brit 800s",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit 800 2204 High",
     "prototype": "50W Marshall JCM 800 2204",
     "tone": "以偏硬的上中频和清楚的低弦著称；提高 Master、稍回收前级 Gain，可让强力和弦伸展开来。50 W 2204 的高灵敏度输入，较早推入过载。",
     "styles": "朋克、硬摇滚、传统金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 125 · Money for Something",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 230 · Bostonian",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 230 · Bostonian",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit 800 2204 Low",
     "prototype": "50W Marshall JCM 800 2204",
     "tone": "以偏硬的上中频和清楚的低弦著称；提高 Master、稍回收前级 Gain，可让强力和弦伸展开来。50 W 2204 的低灵敏度输入，余量较大。",
     "styles": "朋克、硬摇滚、传统金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 010 · Brit 800s",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit 800 Mod",
     "prototype": "50W Marshall JCM 800 with modifications",
     "tone": "以偏硬的上中频和清楚的低弦著称；提高 Master、稍回收前级 Gain，可让强力和弦伸展开来。移去高频增益补偿后上中频较收敛，重音更厚。",
     "styles": "朋克、硬摇滚、传统金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 010 · Brit 800s",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit 800 Studio 20",
     "prototype": "Marshall Studio Classic SC20H",
     "tone": "以偏硬的上中频和清楚的低弦著称；提高 Master、稍回收前级 Gain，可让强力和弦伸展开来。SC20H 的较低功率使后级更容易参与。",
     "styles": "朋克、硬摇滚、传统金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 010 · Brit 800s",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 039 · The Brown Sound",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit AFS100 1",
     "prototype": "Marshall AFD100SCE",
     "tone": "Slash 签名 AFD 系列，以厚中频和带穿透力的高音单线见长；两档分别代表不同改装路径。采用 #34 模式。",
     "styles": "硬摇滚、主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 069 · Brit AFS100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 364 · Javier Reyes GoT",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit AFS100 2",
     "prototype": "Marshall AFD100SCE",
     "tone": "Slash 签名 AFD 系列，以厚中频和带穿透力的高音单线见长；两档分别代表不同改装路径。采用 AFD 模式。",
     "styles": "硬摇滚、主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 069 · Brit AFS100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit Brown",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "从经典英式箱头出发的定制 Brown Sound，重拍有弹性、饱和后仍能分辨拨片。",
     "styles": "八十年代硬摇滚、点弦",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "works": [
      {
       "title": "厂库 039 · The Brown Sound",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 132 · Eruption",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit JM45",
     "prototype": "Marshall JTM 45",
     "tone": "早期英式电路低音较宽，音量开大后形成温暖、拖着毛边的破音。双线圈可从较低 Bass 起调。",
     "styles": "英式布鲁斯、复古摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 049 · JM45",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 091 · JM45 Blues",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 118 · Jim & Leo 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit JM45 Jumped",
     "prototype": "Marshall JTM 45",
     "tone": "早期英式电路低音较宽，音量开大后形成温暖、拖着毛边的破音。双线圈可从较低 Bass 起调。普通与明亮输入跳线，两路音量可分别混合。",
     "styles": "英式布鲁斯、复古摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 123 · Message on the Moon",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 049 · JM45",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Treble Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit JVM Crunch Green",
     "prototype": "Marshall JVM410H",
     "tone": "JVM 多级前级覆盖脆响至浓厚过载，模式颜色改变增益结构。固定同一箱体对比能听清低弦的分离度变化。绿档保留明显重拨动态，适合半破音节奏。",
     "styles": "硬摇滚、现代金属",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "group": "Marshall",
     "condition": "FW 32.06 加入。",
     "params": [
      {
       "name": "Gain",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Bass",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Mid",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Treble",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Channel Volume",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Presence",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Resonance",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Brit JVM Crunch Orange",
     "prototype": "Marshall JVM410H",
     "tone": "JVM 多级前级覆盖脆响至浓厚过载，模式颜色改变增益结构。固定同一箱体对比能听清低弦的分离度变化。橙档让强力和弦带更集中的英式过载。",
     "styles": "硬摇滚、现代金属",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "group": "Marshall",
     "condition": "FW 32.06 加入。",
     "params": [
      {
       "name": "Gain",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Bass",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Mid",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Treble",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Channel Volume",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Presence",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Resonance",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Brit JVM Crunch Red",
     "prototype": "Marshall JVM410H",
     "tone": "JVM 多级前级覆盖脆响至浓厚过载，模式颜色改变增益结构。固定同一箱体对比能听清低弦的分离度变化。红档增益更深，可直接过渡到主音。",
     "styles": "硬摇滚、现代金属",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "group": "Marshall",
     "condition": "FW 32.06 加入。",
     "params": [
      {
       "name": "Gain",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Bass",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Mid",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Treble",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Channel Volume",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Presence",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      },
      {
       "name": "Resonance",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://www.marshallamps.jp/products/amplifiers/jvm/jvm410h/"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Brit JVM OD1 Green",
     "prototype": "Marshall JVM410H",
     "tone": "JVM 多级前级覆盖脆响至浓厚过载，模式颜色改变增益结构。固定同一箱体对比能听清低弦的分离度变化。OD1 通道的绿色较低增益档，重音仍能明显改变破音。",
     "styles": "硬摇滚、现代金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 043 · Brit JVM OD1+2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 153 · Lonely Heart",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 371 · Neal Schon GoT",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit JVM OD1 Orange",
     "prototype": "Marshall JVM410H",
     "tone": "JVM 多级前级覆盖脆响至浓厚过载，模式颜色改变增益结构。固定同一箱体对比能听清低弦的分离度变化。OD1 通道的橙色中间档，适合开放和弦与主音切换。",
     "styles": "硬摇滚、现代金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 043 · Brit JVM OD1+2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit JVM OD1 Red",
     "prototype": "Marshall JVM410H",
     "tone": "JVM 多级前级覆盖脆响至浓厚过载，模式颜色改变增益结构。固定同一箱体对比能听清低弦的分离度变化。OD1 通道的红色高增益档，饱和和延音更明显。",
     "styles": "硬摇滚、现代金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 177 · Satan's Hollow",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 260 · One-Note Synthestra",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 043 · Brit JVM OD1+2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit JVM OD2 Green",
     "prototype": "Marshall JVM410H",
     "tone": "JVM 多级前级覆盖脆响至浓厚过载，模式颜色改变增益结构。固定同一箱体对比能听清低弦的分离度变化。OD2 通道的绿色较低增益档，重音仍能明显改变破音。",
     "styles": "硬摇滚、现代金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 043 · Brit JVM OD1+2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit JVM OD2 Orange",
     "prototype": "Marshall JVM410H",
     "tone": "JVM 多级前级覆盖脆响至浓厚过载，模式颜色改变增益结构。固定同一箱体对比能听清低弦的分离度变化。OD2 通道的橙色中间档，适合开放和弦与主音切换。",
     "styles": "硬摇滚、现代金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 357 · Fluff GoT",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 043 · Brit JVM OD1+2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 B、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit JVM OD2 Red",
     "prototype": "Marshall JVM410H",
     "tone": "JVM 多级前级覆盖脆响至浓厚过载，模式颜色改变增益结构。固定同一箱体对比能听清低弦的分离度变化。OD2 通道的红色高增益档，饱和和延音更明显。",
     "styles": "硬摇滚、现代金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 043 · Brit JVM OD1+2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit Pre",
     "prototype": "Marshall JMP-1 preamp",
     "tone": "以 JMP-1 机架前级为线索的老型号，过载的中频紧凑。适合在后方串联立体声空间效果。",
     "styles": "九十年代摇滚、机架主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "Pete Thorn · Pete Synth",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      },
      {
       "title": "厂库 314 · A Kind of Dream",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 096 · Who's Next?",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit Silver",
     "prototype": "Marshall Silver Jubilee",
     "tone": "Jubilee 系列兼有压缩感和略带沙粒的中高频，适合厚实的主音；用 Treble 调亮度、Presence 收拨片边缘。",
     "styles": "硬摇滚、旋律主音",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 053 · Brit Silver",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 252 · Panner Pedal",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 292 · Fly By Night",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Brit Super",
     "prototype": "Marshall AFD100 电路图",
     "tone": "循 AFD100 电路资料制作的英式高增益版本，突出单音咬劲与持续音。",
     "styles": "硬摇滚、布鲁斯摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Buddah DuoMaster",
     "prototype": "Budda Twinmaster",
     "tone": "双 EL84 小功率设计，音量向上时破音会随力度迅速加厚。从接近清音的较低增益开始。",
     "styles": "根源摇滚、布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Budda",
     "works": [
      {
       "title": "厂库 040 · Buddah Duomaster",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "CA3+ Clean",
     "prototype": "Custom Audio Amplifiers 3+ SE preamp",
     "tone": "机架前级有清楚的分层，中高频轮廓适合在复杂编曲里留下吉他的位置。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Custom Audio Amplifiers",
     "works": [
      {
       "title": "Pete Thorn · Pete Filtered Octave",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      },
      {
       "title": "厂库 033 · CA3+",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 194 · Water Colors",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "CA3+ Lead",
     "prototype": "Custom Audio Amplifiers 3+ SE preamp",
     "tone": "机架前级有清楚的分层，中高频轮廓适合在复杂编曲里留下吉他的位置。主音设定增加持续感，适合单音连奏。",
     "styles": "录音棚流行、硬摇滚、融合",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Custom Audio Amplifiers",
     "works": [
      {
       "title": "厂库 033 · CA3+",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "CA3+ Rhythm",
     "prototype": "Custom Audio Amplifiers 3+ SE preamp",
     "tone": "机架前级有清楚的分层，中高频轮廓适合在复杂编曲里留下吉他的位置。节奏通道采用介于清音与主音之间的驱动。",
     "styles": "录音棚流行、硬摇滚、融合",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Custom Audio Amplifiers",
     "works": [
      {
       "title": "厂库 033 · CA3+",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Cameron CCV 1A",
     "prototype": "Cameron CCV-100",
     "tone": "改装英式电路，中低频饱满。不同字母组合代表原机不同开关组合，可用同一段闷音试听亮度与压缩。第一通道 A 设置，适合用轻拨和弦比较清音边缘。",
     "styles": "硬摇滚、改装英式主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Cameron",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete CCV Metal》",
       "detail": "编者选曲。在同一把琴上比较官方预设的持续感和重拨后的清晰度，再调本型号的输入增益及后级余量。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Cameron CCV 1B",
     "prototype": "Cameron CCV-100",
     "tone": "改装英式电路，中低频饱满。不同字母组合代表原机不同开关组合，可用同一段闷音试听亮度与压缩。第一通道 B 设置，可与 1A 等响比较输入发声。",
     "styles": "硬摇滚、改装英式主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Cameron",
     "works": [
      {
       "title": "厂库 086 · Cameron CCV",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Cameron CCV 2A",
     "prototype": "Cameron CCV-100",
     "tone": "改装英式电路，中低频饱满。不同字母组合代表原机不同开关组合，可用同一段闷音试听亮度与压缩。第二通道，Bright 1、Bright 2 与 Gain Style 均取左档。",
     "styles": "硬摇滚、改装英式主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Cameron",
     "works": [
      {
       "title": "厂库 086 · Cameron CCV",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Cameron CCV 2B",
     "prototype": "Cameron CCV-100",
     "tone": "改装英式电路，中低频饱满。不同字母组合代表原机不同开关组合，可用同一段闷音试听亮度与压缩。第二通道，Bright 2 取右档，Gain Style 取左档。",
     "styles": "硬摇滚、改装英式主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Cameron",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete CCV Metal》",
       "detail": "编者选曲。在同一把琴上比较官方预设的持续感和重拨后的清晰度，再调本型号的输入增益及后级余量。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Cameron CCV 2C",
     "prototype": "Cameron CCV-100",
     "tone": "改装英式电路，中低频饱满。不同字母组合代表原机不同开关组合，可用同一段闷音试听亮度与压缩。第二通道，Gain Style 取右档、Bright 2 取左档。",
     "styles": "硬摇滚、改装英式主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Cameron",
     "works": [
      {
       "title": "Pete Thorn · Pete CCV Metal",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      },
      {
       "title": "厂库 109 · Glass Leads",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 086 · Cameron CCV",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Cameron CCV 2D",
     "prototype": "Cameron CCV-100",
     "tone": "改装英式电路，中低频饱满。不同字母组合代表原机不同开关组合，可用同一段闷音试听亮度与压缩。第二通道，Gain Style 与 Bright 2 皆取右档。",
     "styles": "硬摇滚、改装英式主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Cameron",
     "works": [
      {
       "title": "厂库 086 · Cameron CCV",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Capt Hook 1A",
     "prototype": "Hook Captain 34",
     "tone": "手工三通道 EL34 箱头，低增益能保留和弦触弦，高驱动则偏向英式中频。第一通道，标准清音设定。",
     "styles": "摇滚、融合、录音棚节奏",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Hook",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete CCV Metal》",
       "detail": "编者选曲。在同一把琴上比较官方预设的持续感和重拨后的清晰度，再调本型号的输入增益及后级余量。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Capt Hook 1B",
     "prototype": "Hook Captain 34",
     "tone": "手工三通道 EL34 箱头，低增益能保留和弦触弦，高驱动则偏向英式中频。第一通道的 EQ Bypass 与 Boost 组合，原机音调网退出。",
     "styles": "摇滚、融合、录音棚节奏",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Hook",
     "works": [
      {
       "title": "厂库 087 · Capt Hook",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 019 · Vibrato-King",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 036 · FAS Modern",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Capt Hook 2A",
     "prototype": "Hook Captain 34",
     "tone": "手工三通道 EL34 箱头，低增益能保留和弦触弦，高驱动则偏向英式中频。第二节奏通道，Edge 开关关闭，比较自然的中频边缘。",
     "styles": "摇滚、融合、录音棚节奏",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Hook",
     "works": [
      {
       "title": "厂库 087 · Capt Hook",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Capt Hook 2B",
     "prototype": "Hook Captain 34",
     "tone": "手工三通道 EL34 箱头，低增益能保留和弦触弦，高驱动则偏向英式中频。第二节奏通道，Edge 开关开启，拨片轮廓突出。",
     "styles": "摇滚、融合、录音棚节奏",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Hook",
     "works": [
      {
       "title": "厂库 019 · Vibrato-King",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 021 · Solo 100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 022 · Super Verb",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Capt Hook 3A",
     "prototype": "Hook Captain 34",
     "tone": "手工三通道 EL34 箱头，低增益能保留和弦触弦，高驱动则偏向英式中频。第三主音通道，Edge 开关关闭，比较自然的中频边缘。",
     "styles": "摇滚、融合、录音棚节奏",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Hook",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete CCV Metal》",
       "detail": "编者选曲。在同一把琴上比较官方预设的持续感和重拨后的清晰度，再调本型号的输入增益及后级余量。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Capt Hook 3B",
     "prototype": "Hook Captain 34",
     "tone": "手工三通道 EL34 箱头，低增益能保留和弦触弦，高驱动则偏向英式中频。第三主音通道，Edge 开关开启，拨片轮廓突出。",
     "styles": "摇滚、融合、录音棚节奏",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Hook",
     "works": [
      {
       "title": "厂库 081 · Hell's Glockenspiels",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 087 · Capt Hook",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 097 · Thick and Chunky",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Car Ambler",
     "prototype": "Carr Rambler",
     "tone": "美式清亮前级配阴极偏压后级，音头清晰，推大时回弹柔和。",
     "styles": "乡村、根源摇滚、布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Carr",
     "works": [
      {
       "title": "厂库 359 · FSM GoT",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Carol-Ann OD-2",
     "prototype": "Carol-Ann OD-2",
     "tone": "过载通道把细密延音与英式中频咬劲结合，适合单音连奏，亦能保留和弦的立体感。",
     "styles": "融合、布鲁斯摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Carol-Ann",
     "works": [
      {
       "title": "厂库 048 · Carol Ann OD-2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 192 · FilteRING Funk",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 276 · Seq and LFO Wahs",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Carol-Ann Triptik Classic",
     "prototype": "Carol-Ann Triptik",
     "tone": "三通道中的独立发声设置，轻重拨间有明显动态。为重叠的节奏轨留出中频位置尤其重要。",
     "styles": "摇滚、融合",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Carol-Ann",
     "works": [
      {
       "title": "厂库 093 · Triptik",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Carol-Ann Triptik Clean",
     "prototype": "Carol-Ann Triptik",
     "tone": "三通道中的独立发声设置，轻重拨间有明显动态。为重叠的节奏轨留出中频位置尤其重要。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Carol-Ann",
     "works": [
      {
       "title": "厂库 093 · Triptik",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 379 · Tosin Abasi GoT",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Carol-Ann Triptik Modern",
     "prototype": "Carol-Ann Triptik",
     "tone": "三通道中的独立发声设置，轻重拨间有明显动态。为重叠的节奏轨留出中频位置尤其重要。Modern 发声突出攻击感。",
     "styles": "摇滚、融合",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Carol-Ann",
     "works": [
      {
       "title": "厂库 093 · Triptik",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Carol-Ann Tucana Clean",
     "prototype": "Carol-Ann Tucana 3",
     "tone": "Tucana 3 系列有饱满而清楚的低频与连续的长音，调小前级 Gain 可让音符更有起伏。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Carol-Ann",
     "works": [
      {
       "title": "厂库 035 · Tucana",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Carol-Ann Tucana Lead",
     "prototype": "Carol-Ann Tucana 3",
     "tone": "Tucana 3 系列有饱满而清楚的低频与连续的长音，调小前级 Gain 可让音符更有起伏。主音设定增加持续感，适合单音连奏。",
     "styles": "融合、旋律摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Carol-Ann",
     "works": [
      {
       "title": "厂库 035 · Tucana",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Citrus A30 Clean",
     "prototype": "Orange AD30HTC",
     "tone": "AD30 的英式中低频厚，强拨时压缩与颗粒逐渐增强，适合录制粗粝但连贯的扫弦。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Orange",
     "works": [
      {
       "title": "厂库 104 · Citrus A30",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Citrus A30 Dirty",
     "prototype": "Orange AD30HTC",
     "tone": "AD30 的英式中低频厚，强拨时压缩与颗粒逐渐增强，适合录制粗粝但连贯的扫弦。Dirty 通道的前级更容易形成稠密的过载。",
     "styles": "车库、英式摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Orange",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Citrus Bass 200",
     "prototype": "Orange AD200B bass amp",
     "tone": "大功率电子管贝斯后级使低音有厚度；推动可在基音上叠出粗糙中频，帮助贝斯在混音中穿出。",
     "styles": "摇滚贝斯、重型贝斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Orange",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · CHIC《Le Freak》",
       "detail": "编者选曲。跟随贝斯短句比较音头、基音与句尾的收放；在不增加超低频的前提下提高低中频可令指弹更清楚。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.rhino.com/aod/cest-chic-chic-1"
      }
     ]
    },
    {
     "name": "Citrus RV50",
     "prototype": "Orange Rockerverb 50 MK II",
     "tone": "Rockerverb 脏通道的中低频厚，细密的失真能托住长音。降低前级低音有助于密集和弦。",
     "styles": "另类摇滚、厄运金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Orange",
     "works": [
      {
       "title": "厂库 047 · Citrus RV50",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Citrus Terrier",
     "prototype": "Orange Tiny Terror",
     "tone": "小功率 Tiny Terror 以粗糙英式中频见长，从动态轻破音到压缩强烈的和弦过载转换很快。",
     "styles": "车库、朋克",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Orange",
     "works": [
      {
       "title": "厂库 117 · Citrus Terrier",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Class-A 15W TB",
     "prototype": "Vox AC15 Top Boost",
     "tone": "EL84 家族的上中频会在清音边缘闪动。用 Cut 微调刺感，比大幅削全频 Treble 更便于保留和弦细节。15 W Top Boost 组合较容易出现后级压缩。",
     "styles": "英式流行、独立摇滚、乡村",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Vox",
     "works": [
      {
       "title": "厂库 005 · A-Class 15",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 226 · Class-A 30+15",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 238 · Up/Dn Polypitch",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Class-A 30W",
     "prototype": "Vox AC30",
     "tone": "EL84 家族的上中频会在清音边缘闪动。用 Cut 微调刺感，比大幅削全频 Treble 更便于保留和弦细节。采用不带 Top Boost 的输入路径。",
     "styles": "英式流行、独立摇滚、乡村",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Vox",
     "works": [
      {
       "title": "厂库 151 · The Infield",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Class-A 30W Bright",
     "prototype": "Vox AC30",
     "tone": "EL84 家族的上中频会在清音边缘闪动。用 Cut 微调刺感，比大幅削全频 Treble 更便于保留和弦细节。亮通道给高弦额外轮廓。",
     "styles": "英式流行、独立摇滚、乡村",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Vox",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Tone",
       "group": "Tone · 已记录的型号控件",
       "detail": "单旋钮音色电路使用的名称。以琴上同一段和弦试听两端，亮端适合补暗拾音器，暗端可抑制毛刺。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Class-A 30W Brilliant",
     "prototype": "Vox AC30",
     "tone": "EL84 家族的上中频会在清音边缘闪动。用 Cut 微调刺感，比大幅削全频 Treble 更便于保留和弦细节。Brilliant 通道强调高频拨片与和弦闪光。",
     "styles": "英式流行、独立摇滚、乡村",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Vox",
     "works": [
      {
       "title": "厂库 006 · Class-A 30",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 126 · Plexis+ACs",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 134 · Celestial Reverbs",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Class-A 30W Hot",
     "prototype": "Vox AC30",
     "tone": "EL84 家族的上中频会在清音边缘闪动。用 Cut 微调刺感，比大幅削全频 Treble 更便于保留和弦细节。Hot 模式略过部分音调网络，驱动更直接。",
     "styles": "英式流行、独立摇滚、乡村",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Vox",
     "works": [
      {
       "title": "厂库 006 · Class-A 30",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Class-A 30W TB",
     "prototype": "Vox AC30",
     "tone": "EL84 家族的上中频会在清音边缘闪动。用 Cut 微调刺感，比大幅削全频 Treble 更便于保留和弦细节。Top Boost 的音调网使高频细节特别明显。",
     "styles": "英式流行、独立摇滚、乡村",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Vox",
     "works": [
      {
       "title": "Steve Stevens · Plexi-AC SS",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 2 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      },
      {
       "title": "厂库 164 · Brian Might",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 170 · Dual Amp Dual Delay",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Comet 60",
     "prototype": "Komet 60",
     "tone": "Komet 60 对吉他音量与右手力度较敏感，强拨会显出明亮、开放的破音边缘。",
     "styles": "布鲁斯摇滚、器乐摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Komet",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete Blues Solo》",
       "detail": "编者选曲。可下载其艺术家预设，将自己的破音边缘和单音回弹与原预设作 A/B。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Comet Concourse",
     "prototype": "Komet Concorde",
     "tone": "Concorde 的高增益边缘敏感，摇动吉他音量便可听到从清音到持续过载的变化。",
     "styles": "布鲁斯摇滚、主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Komet",
     "works": [
      {
       "title": "厂库 084 · Comet Concourse",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Cornfed M50",
     "prototype": "Cornford MK50 II",
     "tone": "MK50 II 的英式过载中频实在、起音干脆；较少前级失真适合层叠双轨。",
     "styles": "硬摇滚、融合",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Cornford",
     "works": [
      {
       "title": "厂库 089 · Corncob",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Das Metall",
     "prototype": "Diezel VH4 电路图",
     "tone": "依 VH4 电路图构建的早期型号，失真厚且集中，适合削低音后获得规整的重型节奏。",
     "styles": "工业金属、现代摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Diezel",
     "works": [
      {
       "title": "厂库 037 · Das Metall",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Deluxe 6G3",
     "prototype": "brownface Fender Deluxe, 6G3",
     "tone": "棕面板 Deluxe 的 Bright 通道介于软糯 Tweed 与更清脆的黑面板之间，轻拨露出干净音头，重拨出现摩擦。",
     "styles": "根源摇滚、布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Tone",
       "group": "Tone · 已记录的型号控件",
       "detail": "单旋钮音色电路使用的名称。以琴上同一段和弦试听两端，亮端适合补暗拾音器，暗端可抑制毛刺。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pink Floyd《Shine On You Crazy Diamond》",
       "detail": "编者选曲。听开头标志性的四音吉他动机。保持拨片起音和长音之间的余量，再少量补空间。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.pinkfloyd.com/albums/wish-you-were-here/"
      }
     ]
    },
    {
     "name": "Deluxe Tweed Bright",
     "prototype": "1957 narrow-panel Fender Tweed Deluxe, 5E3",
     "tone": "5E3 的两个音量会相互作用。低频容易推着小功率后级压缩，适合粗颗粒和弦及粘连的双音。采用较亮的发声，高弦和轻拨更易突出。",
     "styles": "车库、乡村摇滚、复古布鲁斯",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 193 · I'm Nationwide",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 273 · Bad by Edo",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 285 · '63 Tube Spring Verb",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "condition": "32.05 起显示此名；此前名为 Deluxe Tweed。",
     "params": [
      {
       "name": "Bright Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Tone",
       "group": "Tone · 已记录的型号控件",
       "detail": "单旋钮音色电路使用的名称。以琴上同一段和弦试听两端，亮端适合补暗拾音器，暗端可抑制毛刺。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Deluxe Tweed Jumped",
     "prototype": "1957 narrow-panel Fender Tweed Deluxe, 5E3",
     "tone": "5E3 的两个音量会相互作用。低频容易推着小功率后级压缩，适合粗颗粒和弦及粘连的双音。普通与明亮输入跳线，两路音量可分别混合。",
     "styles": "车库、乡村摇滚、复古布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 059 · Deluxe Tweed",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 080 · Fuzz Tweed",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 154 · Bl@de Runner",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Bright Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Tone",
       "group": "Tone · 已记录的型号控件",
       "detail": "单旋钮音色电路使用的名称。以琴上同一段和弦试听两端，亮端适合补暗拾音器，暗端可抑制毛刺。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Deluxe Tweed Normal",
     "prototype": "Fender 5E3 Tweed Deluxe",
     "tone": "5E3 的两个音量会相互作用。低频容易推着小功率后级压缩，适合粗颗粒和弦及粘连的双音。普通通道保留较厚的基音。",
     "styles": "车库、乡村摇滚、复古布鲁斯",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "group": "Fender",
     "condition": "FW 32.05 加入。",
     "params": [
      {
       "name": "Normal Gain",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://intl.fender.com/products/57-custom-deluxe"
      },
      {
       "name": "Bright Gain",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://intl.fender.com/products/57-custom-deluxe"
      },
      {
       "name": "Tone",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "单旋钮音色电路使用的名称。以琴上同一段和弦试听两端，亮端适合补暗拾音器，暗端可抑制毛刺。",
       "source": "https://intl.fender.com/products/57-custom-deluxe"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete Blues Solo》",
       "detail": "编者选曲。可下载其艺术家预设，将自己的破音边缘和单音回弹与原预设作 A/B。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Deluxe Verb Normal",
     "prototype": "1965 blackface Fender Deluxe Reverb, AB763",
     "tone": "较小功率黑面板组合箱可兼有中频凹陷的清音和灵敏的破音边缘。混响和颤音可另由效果块加入。普通通道保留较厚的基音。",
     "styles": "乡村、冲浪、灵魂乐",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 210 · Detuned Wahs",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 003 · Deluxe Verb",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Deluxe Verb Vibrato",
     "prototype": "1965 blackface Fender Deluxe Reverb, AB763",
     "tone": "较小功率黑面板组合箱可兼有中频凹陷的清音和灵敏的破音边缘。混响和颤音可另由效果块加入。",
     "styles": "乡村、冲浪、灵魂乐",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "Pete Thorn · Pete Blues Solo",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      },
      {
       "title": "厂库 003 · Deluxe Verb",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 114 · Deluxe Tapes 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Diamante Fire",
     "prototype": "22W Diamond Del Fuego",
     "tone": "Del Fuego 的小功率设计能带出鲜明而有弹性的粗糙过载。回收琴上音量可恢复分明的和弦。",
     "styles": "蓝调摇滚、根源摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Diamond",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Tone",
       "group": "Tone · 已记录的型号控件",
       "detail": "单旋钮音色电路使用的名称。以琴上同一段和弦试听两端，亮端适合补暗拾音器，暗端可抑制毛刺。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete Blues Solo》",
       "detail": "编者选曲。可下载其艺术家预设，将自己的破音边缘和单音回弹与原预设作 A/B。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Dirty Shirley 1",
     "prototype": "40W Friedman Dirty Shirley",
     "tone": "较厚、温暖的英式过载保留明显低中频；降低 Bass 可为双音节奏腾出空间。常规 Dirty Shirley 发声较甜厚。",
     "styles": "经典摇滚、布鲁斯摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 060 · Dirty Shirley",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 189 · Quad Diatonic",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Dirty Shirley 2",
     "prototype": "40W Friedman Dirty Shirley",
     "tone": "较厚、温暖的英式过载保留明显低中频；降低 Bass 可为双音节奏腾出空间。较早的元件取值，起音更有攻击性。",
     "styles": "经典摇滚、布鲁斯摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 060 · Dirty Shirley",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Div/13 CJ",
     "prototype": "Divided By 13 CJ 11",
     "tone": "小功率 CJ11 低中频丰厚，配单线圈很容易从清音推到饱和。",
     "styles": "美式根源、布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Divided by 13",
     "works": [
      {
       "title": "厂库 044 · Div 13 CJ",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 176 · Divided by Burgs",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Div/13 CJ Boost",
     "prototype": "Divided By 13 CJ 11",
     "tone": "小功率 CJ11 低中频丰厚，配单线圈很容易从清音推到饱和。启用原机 Boost，会更早进入过载。",
     "styles": "美式根源、布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Divided by 13",
     "works": [
      {
       "title": "厂库 044 · Div 13 CJ",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Div/13 FT37 High",
     "prototype": "Divided By 13 FTR 37",
     "tone": "FTR 37 的 6V6 后级带来宽阔的美式清音。推入过载前先听低音弦与重音的余量。前级 Gain Boost 开启。",
     "styles": "乡村、布鲁斯、流行",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Divided by 13",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete Blues Solo》",
       "detail": "编者选曲。可下载其艺术家预设，将自己的破音边缘和单音回弹与原预设作 A/B。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Div/13 FT37 Low",
     "prototype": "Divided By 13 FTR 37",
     "tone": "FTR 37 的 6V6 后级带来宽阔的美式清音。推入过载前先听低音弦与重音的余量。前级 Gain Boost 关闭。",
     "styles": "乡村、布鲁斯、流行",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Divided by 13",
     "works": [
      {
       "title": "厂库 363 · James Valentine Live",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Volume",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://dividedby13.com/amps/ftr-37/"
      },
      {
       "name": "Bass",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://dividedby13.com/amps/ftr-37/"
      },
      {
       "name": "Treble",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://dividedby13.com/amps/ftr-37/"
      }
     ]
    },
    {
     "name": "Dizzy V4 Blue 2",
     "prototype": "Diezel VH4",
     "tone": "VH4 多通道的低弦紧密、音符边界清楚；同一通道可比较早期蓝色和后期银色面板的发声。早期 Blue 版通常较暗。第二通道偏节奏破音。",
     "styles": "前卫金属、另类金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Diezel",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Dizzy V4 Blue 3",
     "prototype": "Diezel VH4",
     "tone": "VH4 多通道的低弦紧密、音符边界清楚；同一通道可比较早期蓝色和后期银色面板的发声。早期 Blue 版通常较暗。第三通道适合兼具动态和饱和的重节奏。",
     "styles": "前卫金属、另类金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Diezel",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Dizzy V4 Blue 4",
     "prototype": "Diezel VH4",
     "tone": "VH4 多通道的低弦紧密、音符边界清楚；同一通道可比较早期蓝色和后期银色面板的发声。早期 Blue 版通常较暗。第四通道增加持续感，适合独奏。",
     "styles": "前卫金属、另类金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Diezel",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Dizzy V4 Silver 2",
     "prototype": "Diezel VH4",
     "tone": "VH4 多通道的低弦紧密、音符边界清楚；同一通道可比较早期蓝色和后期银色面板的发声。银面板版本，可与 Blue 对照比较高频。第二通道偏节奏破音。",
     "styles": "前卫金属、另类金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Diezel",
     "works": [
      {
       "title": "厂库 070 · Dizzy VH4",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Dizzy V4 Silver 3",
     "prototype": "Diezel VH4",
     "tone": "VH4 多通道的低弦紧密、音符边界清楚；同一通道可比较早期蓝色和后期银色面板的发声。银面板版本，可与 Blue 对照比较高频。第三通道适合兼具动态和饱和的重节奏。",
     "styles": "前卫金属、另类金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Diezel",
     "works": [
      {
       "title": "厂库 070 · Dizzy VH4",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Dizzy V4 Silver 4",
     "prototype": "Diezel VH4",
     "tone": "VH4 多通道的低弦紧密、音符边界清楚；同一通道可比较早期蓝色和后期银色面板的发声。银面板版本，可与 Blue 对照比较高频。第四通道增加持续感，适合独奏。",
     "styles": "前卫金属、另类金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Diezel",
     "works": [
      {
       "title": "厂库 070 · Dizzy VH4",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Double Verb Normal",
     "prototype": "1966 blackface Fender Twin Reverb",
     "tone": "Twin 系列留有较高清音余量，中段宽阔，适合承接踏板。需要声音更响时可优先用输出 Level。普通通道保留较厚的基音。",
     "styles": "乡村、冲浪、爵士清音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "Pete Thorn · Pete Ambient Outro",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      },
      {
       "title": "厂库 145 · Emerald Oceans",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 266 · Home World",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Double Verb Silverface",
     "prototype": "1971 silverface Fender Twin Reverb",
     "tone": "Twin 系列留有较高清音余量，中段宽阔，适合承接踏板。需要声音更响时可优先用输出 Level。依据银面板时期的 Twin。",
     "styles": "乡村、冲浪、爵士清音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "Steve Stevens · Stevens Flesh",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      },
      {
       "title": "厂库 167 · How Now is Soon?",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 206 · Rockabilly HotRod",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Double Verb Vibrato",
     "prototype": "Fender Twin Reverb，黑面板 Vibrato 通道",
     "tone": "Twin 系列留有较高清音余量，中段宽阔，适合承接踏板。需要声音更响时可优先用输出 Level。采用黑面板 Vibrato 通道的放大电路。",
     "styles": "乡村、冲浪、爵士清音",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 004 · Double Verb",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 123 · Message on the Moon",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 128 · Galaxy Formation",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Dweezil's Bassguy",
     "prototype": "Dweezil Zappa's 1965 blackface Fender Bassman, AB165",
     "tone": "与 Dweezil Zappa 的 Bassman 有关的个人版本，低弦结实、推大时有明显颗粒。先比较普通 65 Bassguy。可用同一只 Cab 和 65 Bassguy 轮流比较拨片边缘。",
     "styles": "布鲁斯摇滚、经典摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 055 · Dweezil's Bassguy",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 305 · Shoegaze Fuzz",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Negative Feedback",
       "group": "Tone · 已记录的型号控件",
       "detail": "增加负反馈会使功放响应较平、低频较紧、过载转折较陡；减少会让音箱负载的共振更突出并较早出现柔软的后级破音。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Energyball",
     "prototype": "Engl Powerball",
     "tone": "Powerball 的高增益反应紧，密集节奏仍有明晰头部；适量削掉前级低音可改善低调弦分离度。",
     "styles": "现代金属、技术金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "ENGL",
     "works": [
      {
       "title": "厂库 283 · Uber Chuggas",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 303 · Blitz III",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Euro Blue",
     "prototype": "Bogner Ecstasy 20th Anniversary",
     "tone": "Ecstasy 的蓝通道以清楚的中频、渐进式过载见长，保留和弦内各音。",
     "styles": "硬摇滚、布鲁斯摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Bogner",
     "works": [
      {
       "title": "厂库 016 · Euro",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 348 · AustinBuddy's XTC 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Euro Blue Modern",
     "prototype": "Bogner Ecstasy 20th Anniversary",
     "tone": "Ecstasy 的蓝通道以清楚的中频、渐进式过载见长，保留和弦内各音。Modern 发声突出攻击感。",
     "styles": "硬摇滚、布鲁斯摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Bogner",
     "works": [
      {
       "title": "厂库 016 · Euro",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Euro Red",
     "prototype": "Bogner Ecstasy 20th Anniversary",
     "tone": "Ecstasy 的红通道饱和度高，单音有持续性和较厚中频。配短延迟可保持旋律靠前。",
     "styles": "硬摇滚、主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Bogner",
     "works": [
      {
       "title": "厂库 147 · Crawling in the Dark",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 332 · Men In The Box",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 016 · Euro",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Euro Red Modern",
     "prototype": "Bogner Ecstasy 20th Anniversary",
     "tone": "Ecstasy 的红通道饱和度高，单音有持续性和较厚中频。配短延迟可保持旋律靠前。Modern 发声突出攻击感。",
     "styles": "硬摇滚、主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Bogner",
     "works": [
      {
       "title": "厂库 016 · Euro",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Euro Uber",
     "prototype": "Bogner Uberschall",
     "tone": "Überschall 的重型失真宽厚，低中频包围感强，先减 Bass 再逐步增加 Depth。",
     "styles": "另类金属、降调节奏",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Bogner",
     "works": [
      {
       "title": "厂库 020 · Euro Uber",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "FAS 6160",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。采用 Fractal 对 5150 式过载的定制处理，适合连续低弦节奏。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "FAS Bass",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。主动音调网络适合塑造贝斯的拨弦起音和低音支撑。",
     "styles": "摇滚贝斯、录音棚贝斯",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · CHIC《Le Freak》",
       "detail": "编者选曲。跟随贝斯短句比较音头、基音与句尾的收放；在不增加超低频的前提下提高低中频可令指弹更清楚。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.rhino.com/aod/cest-chic-chic-1"
      }
     ]
    },
    {
     "name": "FAS Brootalz",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。高增益混合设计兼顾 Savage 式节奏咬劲与主音延续。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "FAS Brown",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。保留早期 Axe-Fx 的 Brown 模型，音色较亮且有弹性。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "FAS Buttery",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。长音的圆滑边缘适合连奏，可用与 FAS Crunch 相同的拨弦作对照。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Amp_models",
     "group": "Fractal Audio",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete CCV Metal》",
       "detail": "编者选曲。在同一把琴上比较官方预设的持续感和重拨后的清晰度，再调本型号的输入增益及后级余量。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "FAS Class-A",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。黑面板式前级接阴极偏压 6L6 后级，无负反馈。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete CCV Metal》",
       "detail": "编者选曲。在同一把琴上比较官方预设的持续感和重拨后的清晰度，再调本型号的输入增益及后级余量。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "FAS Crunch",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。Plexi 取向而有更多增益，力度与和弦起音仍明显。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "FAS Express",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。设想改装的 Trainwreck Express 路径，加入 Master 以控制后级驱动。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "works": [
      {
       "title": "厂库 094 · FAS Originals",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "FAS Hot Rod",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。从热改 Marshall 发声出发，集中中频和受控的低音。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "works": [
      {
       "title": "厂库 094 · FAS Originals",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "FAS Lead 1",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。相对中性的高增益主音，紧实的中频让快句清晰。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "works": [
      {
       "title": "厂库 034 · FAS Lead 1+2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 137 · Diatonic Triads",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 222 · Fat Solo Lead 2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "FAS Lead 2",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。以英式热改发声配不同音调网络，主音更有咬劲。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "works": [
      {
       "title": "厂库 242 · Dual Amp Diatonic",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 247 · 5-Octave Lead",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 034 · FAS Lead 1+2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "FAS Modern",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。在现代节奏的低频与主音延音间取平衡。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "works": [
      {
       "title": "厂库 036 · FAS Modern",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 102 · Djentlemanly",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 136 · TZF Flanger",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "FAS Modern II",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。更紧的 Modern 变体，音调网络采用 5150 式低频提升。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "FAS Modern III",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。接近 Rectifier 的轮廓，低音更紧，使用阴极偏压后级。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "FAS Rhythm",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。融合英美两类节奏破音，和弦颗粒清楚。节奏通道采用介于清音与主音之间的驱动。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "works": [
      {
       "title": "厂库 094 · FAS Originals",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "FAS Skull Crusher",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。超高增益定制款，可从低 Gain 起调，避免闷音糊成一片。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "FAS Stealth Blue",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。保存了 5153 Stealth Blue 在早期固件中的建模发声。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://wiki.fractalaudio.com/wiki/index.php?title=Amp_models",
     "group": "Fractal Audio",
     "works": [
      {
       "title": "厂库 367 · Leon's Live 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "FAS Wreck",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "Fractal 定制电路。用相同的箱体和均衡对比它的动态、低频紧实度与过载颗粒。继承早期 Axe-Fx Ultra 上 Wrecker 1 的发声。",
     "styles": "器乐摇滚、现代摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "works": [
      {
       "title": "厂库 094 · FAS Originals",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Fox ODS",
     "prototype": "Fuchs Overdrive Supreme 50",
     "tone": "Overdrive Supreme 的主音饱和细密、拨片轮廓圆滑。通过后级电平匹配来比较中频变化。",
     "styles": "布鲁斯、融合主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fuchs",
     "works": [
      {
       "title": "厂库 061 · Fox ODS",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "控制过载级的输出音量，与 Overdrive 的失真量可分开调。在带亮音电容的主音量前提高 Master，再用此项收低电平，可改变亮度而不过度推动功放。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Fox ODS Mid",
     "prototype": "Fuchs Overdrive Supreme 50",
     "tone": "Overdrive Supreme 的主音饱和细密、拨片轮廓圆滑。通过后级电平匹配来比较中频变化。启用该版本的中频设定，适合单线圈突出旋律。",
     "styles": "布鲁斯、融合主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fuchs",
     "works": [
      {
       "title": "厂库 061 · Fox ODS",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "控制过载级的输出音量，与 Overdrive 的失真量可分开调。在带亮音电容的主音量前提高 Master，再用此项收低电平，可改变亮度而不过度推动功放。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Friedman BE 2010",
     "prototype": "Friedman BE",
     "tone": "英式热改 BE 通道，强力和弦富有中频纹理、增益回收后仍有清楚边缘。对应早期 2010 版本，可与后来的 BE-100 发声对照。",
     "styles": "硬摇滚、布鲁斯摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 023 · Friedman BE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Negative Feedback",
       "group": "Tone · 已记录的型号控件",
       "detail": "增加负反馈会使功放响应较平、低频较紧、过载转折较陡；减少会让音箱负载的共振更突出并较早出现柔软的后级破音。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Friedman BE C45",
     "prototype": "Friedman BE",
     "tone": "英式热改 BE 通道，强力和弦富有中频纹理、增益回收后仍有清楚边缘。C45 开关改变前级的高频推动范围。",
     "styles": "硬摇滚、布鲁斯摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 023 · Friedman BE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Negative Feedback",
       "group": "Tone · 已记录的型号控件",
       "detail": "增加负反馈会使功放响应较平、低频较紧、过载转折较陡；减少会让音箱负载的共振更突出并较早出现柔软的后级破音。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Friedman BE V1",
     "prototype": "Friedman BE",
     "tone": "英式热改 BE 通道，强力和弦富有中频纹理、增益回收后仍有清楚边缘。Voice 开关的 V1 位置，高低两端较明显。",
     "styles": "硬摇滚、布鲁斯摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 023 · Friedman BE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Negative Feedback",
       "group": "Tone · 已记录的型号控件",
       "detail": "增加负反馈会使功放响应较平、低频较紧、过载转折较陡；减少会让音箱负载的共振更突出并较早出现柔软的后级破音。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Friedman BE V1 Fat",
     "prototype": "Friedman BE",
     "tone": "英式热改 BE 通道，强力和弦富有中频纹理、增益回收后仍有清楚边缘。Fat 设置给中低频增加厚度。",
     "styles": "硬摇滚、布鲁斯摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 023 · Friedman BE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Negative Feedback",
       "group": "Tone · 已记录的型号控件",
       "detail": "增加负反馈会使功放响应较平、低频较紧、过载转折较陡；减少会让音箱负载的共振更突出并较早出现柔软的后级破音。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Friedman BE V2",
     "prototype": "Friedman BE",
     "tone": "英式热改 BE 通道，强力和弦富有中频纹理、增益回收后仍有清楚边缘。Voice 开关的 V2 位置，较暗且中频集中。",
     "styles": "硬摇滚、布鲁斯摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 375 · Pete-a-Palooza",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 023 · Friedman BE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 023 · Friedman BE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Negative Feedback",
       "group": "Tone · 已记录的型号控件",
       "detail": "增加负反馈会使功放响应较平、低频较紧、过载转折较陡；减少会让音箱负载的共振更突出并较早出现柔软的后级破音。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Friedman BE V3",
     "prototype": "Friedman BE",
     "tone": "英式热改 BE 通道，强力和弦富有中频纹理、增益回收后仍有清楚边缘。Voice 的第三种发声位置，与 V1/V2 对照听中频。",
     "styles": "硬摇滚、布鲁斯摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 023 · Friedman BE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 023 · Friedman BE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Negative Feedback",
       "group": "Tone · 已记录的型号控件",
       "detail": "增加负反馈会使功放响应较平、低频较紧、过载转折较陡；减少会让音箱负载的共振更突出并较早出现柔软的后级破音。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Friedman HBE 2010",
     "prototype": "Friedman BE",
     "tone": "HBE 提供更深过载和更长延音，速弹饱满；较低的 Gain 仍能保持重音轮廓。对应早期 2010 版本，可与后来的 BE-100 发声对照。",
     "styles": "硬摇滚、器乐主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 024 · Friedman HBE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Negative Feedback",
       "group": "Tone · 已记录的型号控件",
       "detail": "增加负反馈会使功放响应较平、低频较紧、过载转折较陡；减少会让音箱负载的共振更突出并较早出现柔软的后级破音。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Friedman HBE C45",
     "prototype": "Friedman BE",
     "tone": "HBE 提供更深过载和更长延音，速弹饱满；较低的 Gain 仍能保持重音轮廓。C45 开关改变前级的高频推动范围。",
     "styles": "硬摇滚、器乐主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 024 · Friedman HBE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Negative Feedback",
       "group": "Tone · 已记录的型号控件",
       "detail": "增加负反馈会使功放响应较平、低频较紧、过载转折较陡；减少会让音箱负载的共振更突出并较早出现柔软的后级破音。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Friedman HBE V1",
     "prototype": "Friedman BE",
     "tone": "HBE 提供更深过载和更长延音，速弹饱满；较低的 Gain 仍能保持重音轮廓。Voice 开关的 V1 位置，高低两端较明显。",
     "styles": "硬摇滚、器乐主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 024 · Friedman HBE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 361 · Guthrie Govan GoT",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Negative Feedback",
       "group": "Tone · 已记录的型号控件",
       "detail": "增加负反馈会使功放响应较平、低频较紧、过载转折较陡；减少会让音箱负载的共振更突出并较早出现柔软的后级破音。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Friedman HBE V1 Fat",
     "prototype": "Friedman BE",
     "tone": "HBE 提供更深过载和更长延音，速弹饱满；较低的 Gain 仍能保持重音轮廓。Fat 设置给中低频增加厚度。",
     "styles": "硬摇滚、器乐主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 024 · Friedman HBE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Negative Feedback",
       "group": "Tone · 已记录的型号控件",
       "detail": "增加负反馈会使功放响应较平、低频较紧、过载转折较陡；减少会让音箱负载的共振更突出并较早出现柔软的后级破音。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Friedman HBE V2",
     "prototype": "Friedman BE",
     "tone": "HBE 提供更深过载和更长延音，速弹饱满；较低的 Gain 仍能保持重音轮廓。Voice 开关的 V2 位置，较暗且中频集中。",
     "styles": "硬摇滚、器乐主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 024 · Friedman HBE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 024 · Friedman HBE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Negative Feedback",
       "group": "Tone · 已记录的型号控件",
       "detail": "增加负反馈会使功放响应较平、低频较紧、过载转折较陡；减少会让音箱负载的共振更突出并较早出现柔软的后级破音。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Friedman HBE V3",
     "prototype": "Friedman BE",
     "tone": "HBE 提供更深过载和更长延音，速弹饱满；较低的 Gain 仍能保持重音轮廓。Voice 的第三种发声位置，与 V1/V2 对照听中频。",
     "styles": "硬摇滚、器乐主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 024 · Friedman HBE-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Negative Feedback",
       "group": "Tone · 已记录的型号控件",
       "detail": "增加负反馈会使功放响应较平、低频较紧、过载转折较陡；减少会让音箱负载的共振更突出并较早出现柔软的后级破音。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Friedman Small Box",
     "prototype": "Friedman Smallbox",
     "tone": "Small Box 第二通道将英式过载集中在可用的中频，能从强力节奏转到流畅单音。采用第二通道。",
     "styles": "经典摇滚、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Friedman",
     "works": [
      {
       "title": "厂库 122 · Small Box",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Fryette D60 Less",
     "prototype": "Fryette Deliverance 60，Less 模式",
     "tone": "Deliverance 的低频直接、拨弦响应快，失真不会轻易吞掉右手细节。Less 档保留更多拨弦动态。",
     "styles": "技术金属、硬摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fryette",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Fryette D60 More",
     "prototype": "Fryette Deliverance 60，More 模式",
     "tone": "Deliverance 的低频直接、拨弦响应快，失真不会轻易吞掉右手细节。More 档增加前级驱动，颗粒更密。",
     "styles": "技术金属、硬摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fryette",
     "works": [
      {
       "title": "厂库 312 · Ned Beatty",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Gibtone Scout",
     "prototype": "Gibson GA17RVT Scout",
     "tone": "小型复古组合箱，电路简单，触弦的力度变化比复杂均衡更直接。",
     "styles": "复古蓝调、车库、独立流行",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Gibson",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete CCV Metal》",
       "detail": "编者选曲。在同一把琴上比较官方预设的持续感和重拨后的清晰度，再调本型号的输入增益及后级余量。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Herbie CH2+",
     "prototype": "Diezel Herbert",
     "tone": "Herbert 的大功率驱动能提供饱满低频，单音仍有辨识度。先用中等低频检查快速停顿。第二通道加号模式，谐波密度较高。",
     "styles": "现代金属、重型摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Diezel",
     "works": [
      {
       "title": "厂库 308 · Chugnuts",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 054 · Herbie",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Herbie CH2-",
     "prototype": "Diezel Herbert",
     "tone": "Herbert 的大功率驱动能提供饱满低频，单音仍有辨识度。先用中等低频检查快速停顿。第二通道减号模式，增益较低。",
     "styles": "现代金属、重型摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Diezel",
     "works": [
      {
       "title": "厂库 054 · Herbie",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Herbie CH3",
     "prototype": "Diezel Herbert",
     "tone": "Herbert 的大功率驱动能提供饱满低频，单音仍有辨识度。先用中等低频检查快速停顿。第三通道用于高增益独奏或重型节奏。",
     "styles": "现代金属、重型摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Diezel",
     "works": [
      {
       "title": "Devin Townsend · DEVIN TOWNSEND",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A、D 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/DevinTownsendFractalAudioPresets.zip"
      },
      {
       "title": "厂库 362 · Hevy Devy",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 054 · Herbie",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Herbie MK3",
     "prototype": "Diezel Herbert MKIII",
     "tone": "Herbert 的大功率驱动能提供饱满低频，单音仍有辨识度。先用中等低频检查快速停顿。取自 Herbert 第三代。",
     "styles": "现代金属、重型摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Diezel",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Hipower Brilliant",
     "prototype": "Hiwatt DR103",
     "tone": "DR103 一类大功率英式电路有硬朗起音、宽余量与坚实低音，适合在前方串 fuzz 或 boost。",
     "styles": "前卫摇滚、英式摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Hiwatt",
     "works": [
      {
       "title": "Pete Thorn · Run Like Pete",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      },
      {
       "title": "厂库 108 · Limelight M@",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 211 · No Quarter 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Hipower Jumped",
     "prototype": "Hiwatt DR103",
     "tone": "DR103 一类大功率英式电路有硬朗起音、宽余量与坚实低音，适合在前方串 fuzz 或 boost。普通与明亮输入跳线，两路音量可分别混合。",
     "styles": "前卫摇滚、英式摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Hiwatt",
     "works": [
      {
       "title": "厂库 096 · Who's Next?",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 159 · Barracuda",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 297 · Mr.Gilmour Lead",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Treble Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Hipower Normal",
     "prototype": "Hiwatt DR103",
     "tone": "DR103 一类大功率英式电路有硬朗起音、宽余量与坚实低音，适合在前方串 fuzz 或 boost。普通通道保留较厚的基音。",
     "styles": "前卫摇滚、英式摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Hiwatt",
     "works": [
      {
       "title": "厂库 011 · Hipower",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 268 · Proggy Plex Filter",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 331 · Mr.Floyd",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Hot Kitty",
     "prototype": "Bad Cat Hot Cat 30",
     "tone": "Hot Cat 的过载通道结合明亮 EL84 泛音和较高前级增益，能在厚和弦上露出高音弦。",
     "styles": "英式流行、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Bad Cat",
     "works": [
      {
       "title": "厂库 050 · Hot Kitty",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Jazz 120",
     "prototype": "Roland Jazz Chorus 120",
     "tone": "晶体管 JC-120 的清音起音直接、低频整齐，适合分解和弦；在 Cab 后另加 Chorus 可搭成立体声合唱。",
     "styles": "爵士清音、后朋克、八十年代流行",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Roland",
     "works": [
      {
       "title": "厂库 098 · Jazz 120",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 150 · Smokey Jazz",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 163 · Organics",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "JMPre-1 Clean1",
     "prototype": "Marshall JMP-1 机架前级",
     "tone": "JMP-1 机架前级有紧凑的瞬态，适合加入立体声延时，Bass Shift 模式可独立对比低频音色。Clean 1 的清音较温暖。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 067 · Brit Pre",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Preamp Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "机架前级自身的临场感。调它会先改变进入虚拟后级的声音，与 P.A. Presence 分别作用在两个位置。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "P.A. Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "JMPre-1 Clean1 Bass Shift",
     "prototype": "Marshall JMP-1 机架前级",
     "tone": "JMP-1 机架前级有紧凑的瞬态，适合加入立体声延时，Bass Shift 模式可独立对比低频音色。Clean 1 的清音较温暖。同时开启 Bass Shift，可比较低频重心变化。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 067 · Brit Pre",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Preamp Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "机架前级自身的临场感。调它会先改变进入虚拟后级的声音，与 P.A. Presence 分别作用在两个位置。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "P.A. Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "JMPre-1 Clean2",
     "prototype": "Marshall JMP-1 机架前级",
     "tone": "JMP-1 机架前级有紧凑的瞬态，适合加入立体声延时，Bass Shift 模式可独立对比低频音色。Clean 2 明亮、利于和弦分层。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Marshall",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Preamp Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "机架前级自身的临场感。调它会先改变进入虚拟后级的声音，与 P.A. Presence 分别作用在两个位置。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "P.A. Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pink Floyd《Shine On You Crazy Diamond》",
       "detail": "编者选曲。听开头标志性的四音吉他动机。保持拨片起音和长音之间的余量，再少量补空间。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.pinkfloyd.com/albums/wish-you-were-here/"
      }
     ]
    },
    {
     "name": "JMPre-1 Clean2 Bass Shift",
     "prototype": "Marshall JMP-1 机架前级",
     "tone": "JMP-1 机架前级有紧凑的瞬态，适合加入立体声延时，Bass Shift 模式可独立对比低频音色。Clean 2 明亮、利于和弦分层。同时开启 Bass Shift，可比较低频重心变化。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Marshall",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Preamp Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "机架前级自身的临场感。调它会先改变进入虚拟后级的声音，与 P.A. Presence 分别作用在两个位置。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "P.A. Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pink Floyd《Shine On You Crazy Diamond》",
       "detail": "编者选曲。听开头标志性的四音吉他动机。保持拨片起音和长音之间的余量，再少量补空间。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.pinkfloyd.com/albums/wish-you-were-here/"
      }
     ]
    },
    {
     "name": "JMPre-1 OD1",
     "prototype": "Marshall JMP-1 preamp",
     "tone": "JMP-1 机架前级有紧凑的瞬态，适合加入立体声延时，Bass Shift 模式可独立对比低频音色。OD1 偏复古、过载边缘较柔。",
     "styles": "录音棚摇滚、九十年代流行",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 067 · Brit Pre",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 376 · Phil Collen GoT",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 376 · Phil Collen GoT",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Preamp Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "机架前级自身的临场感。调它会先改变进入虚拟后级的声音，与 P.A. Presence 分别作用在两个位置。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "P.A. Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "JMPre-1 OD1 Bass Shift",
     "prototype": "Marshall JMP-1 preamp",
     "tone": "JMP-1 机架前级有紧凑的瞬态，适合加入立体声延时，Bass Shift 模式可独立对比低频音色。OD1 偏复古、过载边缘较柔。同时开启 Bass Shift，可比较低频重心变化。",
     "styles": "录音棚摇滚、九十年代流行",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 067 · Brit Pre",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Preamp Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "机架前级自身的临场感。调它会先改变进入虚拟后级的声音，与 P.A. Presence 分别作用在两个位置。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "P.A. Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "JMPre-1 OD2",
     "prototype": "Marshall JMP-1 preamp",
     "tone": "JMP-1 机架前级有紧凑的瞬态，适合加入立体声延时，Bass Shift 模式可独立对比低频音色。OD2 加强现代增益和低频重量。",
     "styles": "录音棚摇滚、九十年代流行",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 067 · Brit Pre",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Preamp Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "机架前级自身的临场感。调它会先改变进入虚拟后级的声音，与 P.A. Presence 分别作用在两个位置。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "P.A. Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "JMPre-1 OD2 Bass Shift",
     "prototype": "Marshall JMP-1 preamp",
     "tone": "JMP-1 机架前级有紧凑的瞬态，适合加入立体声延时，Bass Shift 模式可独立对比低频音色。OD2 加强现代增益和低频重量。同时开启 Bass Shift，可比较低频重心变化。",
     "styles": "录音棚摇滚、九十年代流行",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 067 · Brit Pre",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Preamp Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "机架前级自身的临场感。调它会先改变进入虚拟后级的声音，与 P.A. Presence 分别作用在两个位置。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "P.A. Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "JR Blues",
     "prototype": "Fender Blues Junior",
     "tone": "小功率 Blues Junior 的中频比大型黑面板更集中，低 Gain 可作踏板平台，提高后适合边缘破音。",
     "styles": "布鲁斯、乡村、独立流行",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 092 · JR Blues",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 254 · Ham & Cheez",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "JR Blues Fat",
     "prototype": "Fender Blues Junior",
     "tone": "小功率 Blues Junior 的中频比大型黑面板更集中，低 Gain 可作踏板平台，提高后适合边缘破音。Fat 设置给中低频增加厚度。",
     "styles": "布鲁斯、乡村、独立流行",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 172 · EkkoPlek Juniors",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 172 · EkkoPlek Juniors",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 092 · JR Blues",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "JS410 Crunch Orange",
     "prototype": "Joe Satriani's Marshall JVM410HJS",
     "tone": "Satriani 签名 JVM 的增益结构突出连贯的旋律和清楚的节奏，通道及颜色代表不同过载档。Crunch 通道的橙色中间档，适合开放和弦与主音切换。",
     "styles": "器乐摇滚、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "Pete Thorn · Pete Surfer",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      },
      {
       "title": "厂库 088 · JS410",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Channel MV",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Global MV",
       "group": "Tone · 已记录的型号控件",
       "detail": "原型的第二个总音量，和 Channel MV 串联影响后级余量。调低可以保留前级增益，同时减轻后级压缩。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "JS410 Crunch Red",
     "prototype": "Joe Satriani's Marshall JVM410HJS",
     "tone": "Satriani 签名 JVM 的增益结构突出连贯的旋律和清楚的节奏，通道及颜色代表不同过载档。Crunch 通道的红色高增益档，饱和和延音更明显。",
     "styles": "器乐摇滚、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 088 · JS410",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Channel MV",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Global MV",
       "group": "Tone · 已记录的型号控件",
       "detail": "原型的第二个总音量，和 Channel MV 串联影响后级余量。调低可以保留前级增益，同时减轻后级压缩。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "JS410 Lead Green",
     "prototype": "Joe Satriani's Marshall JVM410HJS",
     "tone": "Satriani 签名 JVM 的增益结构突出连贯的旋律和清楚的节奏，通道及颜色代表不同过载档。Lead 通道的绿色较低增益档，重音仍能明显改变破音。",
     "styles": "器乐摇滚、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Channel MV",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Global MV",
       "group": "Tone · 已记录的型号控件",
       "detail": "原型的第二个总音量，和 Channel MV 串联影响后级余量。调低可以保留前级增益，同时减轻后级压缩。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "JS410 Lead Orange",
     "prototype": "Joe Satriani's Marshall JVM410HJS",
     "tone": "Satriani 签名 JVM 的增益结构突出连贯的旋律和清楚的节奏，通道及颜色代表不同过载档。Lead 通道的橙色中间档，适合开放和弦与主音切换。",
     "styles": "器乐摇滚、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 088 · JS410",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Channel MV",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Global MV",
       "group": "Tone · 已记录的型号控件",
       "detail": "原型的第二个总音量，和 Channel MV 串联影响后级余量。调低可以保留前级增益，同时减轻后级压缩。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "JS410 Lead Red",
     "prototype": "Joe Satriani's Marshall JVM410HJS",
     "tone": "Satriani 签名 JVM 的增益结构突出连贯的旋律和清楚的节奏，通道及颜色代表不同过载档。Lead 通道的红色高增益档，饱和和延音更明显。",
     "styles": "器乐摇滚、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 088 · JS410",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Channel MV",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Global MV",
       "group": "Tone · 已记录的型号控件",
       "detail": "原型的第二个总音量，和 Channel MV 串联影响后级余量。调低可以保留前级增益，同时减轻后级压缩。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Legend 100",
     "prototype": "Carvin Legacy VL100，Steve Vai 签名款",
     "tone": "Carvin Legacy 签名系列的主音中频集中，延音平滑。将 Treble 和 Gain 少量回收，可让演奏强弱更明显。取自第一代 VL100。",
     "styles": "器乐摇滚、融合",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Carvin",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete CCV Metal》",
       "detail": "编者选曲。在同一把琴上比较官方预设的持续感和重拨后的清晰度，再调本型号的输入增益及后级余量。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Legend 100 II",
     "prototype": "Carvin Legacy III VL300",
     "tone": "Carvin Legacy 签名系列的主音中频集中，延音平滑。将 Treble 和 Gain 少量回收，可让演奏强弱更明显。VL300 版本可与早期 VL100 等响比较前级手感。",
     "styles": "器乐摇滚、融合",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Carvin",
     "works": [
      {
       "title": "厂库 380 · Vai FX GoT",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Matchbox Chiefman 1",
     "prototype": "Matchless Chieftain",
     "tone": "Chieftain 的双 EL34 让中频厚而清脆，后级在强拨时添入粗颗粒。基础发声，试听开放和弦由清转脏的起点。",
     "styles": "独立摇滚、布鲁斯摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Matchless",
     "works": [
      {
       "title": "厂库 041 · Matchbox Chiefman",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 140 · Enumerating Ravens",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 179 · Vertigo!",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Matchbox Chiefman 2",
     "prototype": "Matchless Chieftain",
     "tone": "Chieftain 的双 EL34 让中频厚而清脆，后级在强拨时添入粗颗粒。额外的推动使高频和增益更突出。",
     "styles": "独立摇滚、布鲁斯摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Matchless",
     "works": [
      {
       "title": "厂库 041 · Matchbox Chiefman",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Matchbox D-30",
     "prototype": "Matchless DC-30",
     "tone": "DC-30 的过载边缘有醒目的高音泛音，中频能保持开阔。分解和弦和宽扫弦都适合比较。选取 12AX7 通道。",
     "styles": "英式流行、现代敬拜",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Matchless",
     "works": [
      {
       "title": "厂库 078 · Dee Cee 30",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 173 · Gated Verbs",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Matchbox D-30 EF86",
     "prototype": "Matchless DC-30",
     "tone": "DC-30 的过载边缘有醒目的高音泛音，中频能保持开阔。分解和弦和宽扫弦都适合比较。EF86 通道的五极管带来不同的增益与高音织体。",
     "styles": "英式流行、现代敬拜",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Matchless",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Tone",
       "group": "Tone · 已记录的型号控件",
       "detail": "单旋钮音色电路使用的名称。以琴上同一段和弦试听两端，亮端适合补暗拾音器，暗端可抑制毛刺。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Mr Z Highway 66",
     "prototype": "Dr. Z Route 66",
     "tone": "Route 66 的 EF86 与 KT66 组合让低中频饱满、强拨时有粗粝的冲击感。",
     "styles": "布鲁斯、乡村摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Dr. Z",
     "works": [
      {
       "title": "厂库 111 · Get Your Kicks",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Mr Z MZ-38",
     "prototype": "Dr. Z Maz 38 SR",
     "tone": "MAZ 系列有明亮、轮廓清楚的上中频；随着后级推动，重拨和弦的边缘变软。38 W 的余量适合强力扫弦时保持音头完整。",
     "styles": "乡村、根源摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Dr. Z",
     "works": [
      {
       "title": "厂库 029 · Mr. Z 38",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 269 · Traffic Jam",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 278 · New Country",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Mr Z MZ-8",
     "prototype": "Dr. Z Maz 8",
     "tone": "MAZ 系列有明亮、轮廓清楚的上中频；随着后级推动，重拨和弦的边缘变软。小功率版本较易到达后级过载区。",
     "styles": "乡村、根源摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Dr. Z",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Nuclear-Tone",
     "prototype": "Swart Atomic Space Tone",
     "tone": "Atomic Space Tone 小功率后级带来较柔和的颗粒和压缩，适合与偏压颤音配合。",
     "styles": "复古灵魂乐、布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Swart",
     "works": [
      {
       "title": "厂库 062 · Nuclear Tone",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 180 · Springs in Caves",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 236 · Sci-Fi Echoes",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Tone",
       "group": "Tone · 已记录的型号控件",
       "detail": "单旋钮音色电路使用的名称。以琴上同一段和弦试听两端，亮端适合补暗拾音器，暗端可抑制毛刺。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "ODS-100 Clean",
     "prototype": "Dumble Overdrive Special",
     "tone": "Dumble ODS 的过载以平滑延音和饱满中频见长，轻拨与长音收尾有明显层次。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Dumble",
     "works": [
      {
       "title": "厂库 038 · ODS-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 133 · Mutro Funk",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 152 · Velvet Suns",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "ODS-100 Ford",
     "prototype": "Dumble Overdrive Special",
     "tone": "Dumble ODS 的过载以平滑延音和饱满中频见长，轻拨与长音收尾有明显层次。Ford 方向的非 HRM 过载。",
     "styles": "融合、布鲁斯主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Dumble",
     "works": [
      {
       "title": "厂库 038 · ODS-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "控制过载级的输出音量，与 Overdrive 的失真量可分开调。在带亮音电容的主音量前提高 Master，再用此项收低电平，可改变亮度而不过度推动功放。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "ODS-100 Ford PAB",
     "prototype": "Dumble Overdrive Special",
     "tone": "Dumble ODS 的过载以平滑延音和饱满中频见长，轻拨与长音收尾有明显层次。前级增益提升绕开部分音调网络，使中频更突出。",
     "styles": "融合、布鲁斯主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Dumble",
     "works": [
      {
       "title": "厂库 119 · Cork Sniffers",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 219 · Boutique Battle",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 038 · ODS-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "控制过载级的输出音量，与 Overdrive 的失真量可分开调。在带亮音电容的主音量前提高 Master，再用此项收低电平，可改变亮度而不过度推动功放。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "ODS-100 Ford PAB Mid",
     "prototype": "Dumble Overdrive Special",
     "tone": "Dumble ODS 的过载以平滑延音和饱满中频见长，轻拨与长音收尾有明显层次。前级增益提升绕开部分音调网络，使中频更突出。同时打开 Mid 发声，和 PAB 版本比较中频负载。",
     "styles": "融合、布鲁斯主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Dumble",
     "works": [
      {
       "title": "厂库 038 · ODS-100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "控制过载级的输出音量，与 Overdrive 的失真量可分开调。在带亮音电容的主音量前提高 Master，再用此项收低电平，可改变亮度而不过度推动功放。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "ODS-100 HRM",
     "prototype": "Dumble Overdrive Special",
     "tone": "Dumble ODS 的过载以平滑延音和饱满中频见长，轻拨与长音收尾有明显层次。HRM 路径附加一组后置音调网络。",
     "styles": "融合、布鲁斯主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Dumble",
     "works": [
      {
       "title": "厂库 073 · ODS-100 HRM",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 116 · So Many Roads",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "控制过载级的输出音量，与 Overdrive 的失真量可分开调。在带亮音电容的主音量前提高 Master，再用此项收低电平，可改变亮度而不过度推动功放。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "ODS-100 HRM Mid",
     "prototype": "Dumble Overdrive Special",
     "tone": "Dumble ODS 的过载以平滑延音和饱满中频见长，轻拨与长音收尾有明显层次。HRM 线路配 Mid 开关，中心频段更突出。",
     "styles": "融合、布鲁斯主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Dumble",
     "works": [
      {
       "title": "厂库 073 · ODS-100 HRM",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "控制过载级的输出音量，与 Overdrive 的失真量可分开调。在带亮音电容的主音量前提高 Master，再用此项收低电平，可改变亮度而不过度推动功放。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Plexi 100W 1970",
     "prototype": "1970 100W Marshall Plexi",
     "tone": "非主音量英式电路主要靠前后级一起推动；加后级驱动可听到和弦粗粝的中频和重拨压缩。1970 样本的高频相对平滑。",
     "styles": "经典摇滚、英式布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 009 · Plexi 100W",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Treble Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Plexi 100W High",
     "prototype": "1969 100W Marshall Plexi",
     "tone": "非主音量英式电路主要靠前后级一起推动；加后级驱动可听到和弦粗粝的中频和重拨压缩。100 W 高音通道的咬劲和低频余量兼具。",
     "styles": "经典摇滚、英式布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 009 · Plexi 100W",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 116 · So Many Roads",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 130 · Cliffs of Dover",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Plexi 100W Jumped",
     "prototype": "1969 100W Marshall Plexi",
     "tone": "非主音量英式电路主要靠前后级一起推动；加后级驱动可听到和弦粗粝的中频和重拨压缩。普通与明亮输入跳线，两路音量可分别混合。此处选 100 W 电路。",
     "styles": "经典摇滚、英式布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 319 · Heavy Harmonies",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 009 · Plexi 100W",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 039 · The Brown Sound",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Treble Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Plexi 100W Normal",
     "prototype": "1969 100W Marshall Plexi",
     "tone": "非主音量英式电路主要靠前后级一起推动；加后级驱动可听到和弦粗粝的中频和重拨压缩。普通通道保留较厚的基音。100 W 普通通道余量较宽。",
     "styles": "经典摇滚、英式布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Plexi 2204",
     "prototype": "1981 50W Marshall JMP 2204",
     "tone": "非主音量英式电路主要靠前后级一起推动；加后级驱动可听到和弦粗粝的中频和重拨压缩。JMP 2204 具有主音量，失真也可来自前级。",
     "styles": "经典摇滚、英式布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Plexi 50W 6550",
     "prototype": "1972 50W Marshall Plexi",
     "tone": "非主音量英式电路主要靠前后级一起推动；加后级驱动可听到和弦粗粝的中频和重拨压缩。采用 6550 功率管。",
     "styles": "经典摇滚、英式布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 008 · Plexi 50W",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 174 · MultiComp Plexis",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 175 · Bi-Amp Plexis",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Plexi 50W 6CA7",
     "prototype": "50W Marshall Plexi",
     "tone": "非主音量英式电路主要靠前后级一起推动；加后级驱动可听到和弦粗粝的中频和重拨压缩。采用 6CA7 功率管。",
     "styles": "经典摇滚、英式布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 039 · The Brown Sound",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Plexi 50W 6CA7 Jumped",
     "prototype": "50W Marshall Plexi",
     "tone": "非主音量英式电路主要靠前后级一起推动；加后级驱动可听到和弦粗粝的中频和重拨压缩。普通与明亮输入跳线，两路音量可分别混合。跳线并采用 6CA7 后级。",
     "styles": "经典摇滚、英式布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "params": [
      {
       "name": "Treble Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Plexi 50W High 1",
     "prototype": "Marshall 50W Plexi，High Treble 通道",
     "tone": "非主音量英式电路主要靠前后级一起推动；加后级驱动可听到和弦粗粝的中频和重拨压缩。50 W 的第一种 High Treble 配置。",
     "styles": "经典摇滚、英式布鲁斯",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 081 · Hell's Glockenspiels",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 321 · Stone in Love",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 008 · Plexi 50W",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Plexi 50W High 2",
     "prototype": "Marshall 50W Plexi，High Treble 通道",
     "tone": "非主音量英式电路主要靠前后级一起推动；加后级驱动可听到和弦粗粝的中频和重拨压缩。与 High 1 比，第二级三极管的旁路电容使发声明亮一些。",
     "styles": "经典摇滚、英式布鲁斯",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 008 · Plexi 50W",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Plexi 50W Jumped",
     "prototype": "1967 50W Marshall Plexi",
     "tone": "非主音量英式电路主要靠前后级一起推动；加后级驱动可听到和弦粗粝的中频和重拨压缩。普通与明亮输入跳线，两路音量可分别混合。",
     "styles": "经典摇滚、英式布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "Steve Stevens · Plexi-AC SS",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      },
      {
       "title": "厂库 076 · Jumped Plexi",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 106 · Machine Gun",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Treble Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Plexi 50W Normal",
     "prototype": "1967 50W Marshall Plexi",
     "tone": "非主音量英式电路主要靠前后级一起推动；加后级驱动可听到和弦粗粝的中频和重拨压缩。普通通道保留较厚的基音。",
     "styles": "经典摇滚、英式布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 159 · Barracuda",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 224 · Crunchy Even in Milk",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 235 · Pitchmod Pulse",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Plexi Studio 20",
     "prototype": "Marshall SV20H",
     "tone": "非主音量英式电路主要靠前后级一起推动；加后级驱动可听到和弦粗粝的中频和重拨压缩。SV20H 将 Plexi 路径缩小到较低功率。",
     "styles": "经典摇滚、英式布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Marshall",
     "works": [
      {
       "title": "厂库 229 · Plexi Studio 20",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Treble Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Normal Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Porta-Bass",
     "prototype": "Ampeg Portaflex bass amp",
     "tone": "Portaflex 贝斯箱的温暖低中频比超低频更醒目，用手指轻重弹可得到有起伏的音头。",
     "styles": "灵魂乐贝斯、复古流行",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Ampeg",
     "works": [
      {
       "title": "厂库 184 · Mystic Arps",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Princetone 5F2",
     "prototype": "Fender Tweed Princeton, 5F2-A",
     "tone": "小型美式组合箱的余量有限，清音与轻破音之间过渡自然，适合让独奏与和弦保持亲近感。Tweed 的中频温暖，推大容易出现粗糙单端破音。",
     "styles": "乡村、爵士小编制、布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 007 · Prince Tone",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Tone",
       "group": "Tone · 已记录的型号控件",
       "detail": "单旋钮音色电路使用的名称。以琴上同一段和弦试听两端，亮端适合补暗拾音器，暗端可抑制毛刺。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Princetone AA964",
     "prototype": "silverface Fender Princeton without reverb, AA964",
     "tone": "小型美式组合箱的余量有限，清音与轻破音之间过渡自然，适合让独奏与和弦保持亲近感。无混响的 AA964 电路留有较干净的音头。",
     "styles": "乡村、爵士小编制、布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 007 · Prince Tone",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Princetone Reverb",
     "prototype": "1966 Fender Princeton Reverb（黑面板）",
     "tone": "小型美式组合箱的余量有限，清音与轻破音之间过渡自然，适合让独奏与和弦保持亲近感。采用带混响型号的放大电路；空间效果另接 Reverb。",
     "styles": "乡村、爵士小编制、布鲁斯",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 350 · Brett's Party Pack 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 007 · Prince Tone",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "PVH 6160 Block Clean",
     "prototype": "Peavey 5150 Block Letter",
     "tone": "Peavey 家族的多级过载在低音弦上形成连续、密实的颗粒。减少输入低频，可让闷音收放更整齐。清音通道保留重拨余量，可在边缘加入轻度破音。Block Letter 早期电路的节奏清音模式。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip",
     "group": "Peavey",
     "condition": "FW 32.05 加入。",
     "params": [
      {
       "name": "Pre Gain",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://assets.peavey.com/literature/manuals/80302108.pdf#page=2"
      },
      {
       "name": "Bass",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://assets.peavey.com/literature/manuals/80302108.pdf#page=2"
      },
      {
       "name": "Mid",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://assets.peavey.com/literature/manuals/80302108.pdf#page=2"
      },
      {
       "name": "Treble",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://assets.peavey.com/literature/manuals/80302108.pdf#page=2"
      },
      {
       "name": "Post Gain",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://assets.peavey.com/literature/manuals/80302108.pdf#page=2"
      },
      {
       "name": "Presence",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://assets.peavey.com/literature/manuals/80302108.pdf#page=2"
      },
      {
       "name": "Resonance",
       "group": "原型面板对应 · Fractal 界面依固件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://assets.peavey.com/literature/manuals/80302108.pdf#page=2"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pink Floyd《Shine On You Crazy Diamond》",
       "detail": "编者选曲。听开头标志性的四音吉他动机。保持拨片起音和长音之间的余量，再少量补空间。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.pinkfloyd.com/albums/wish-you-were-here/"
      }
     ]
    },
    {
     "name": "PVH 6160 Block Crunch",
     "prototype": "Peavey \"Block Letter\" EVH 5150",
     "tone": "Peavey 家族的多级过载在低音弦上形成连续、密实的颗粒。减少输入低频，可让闷音收放更整齐。取第一代 Block Letter 的 Crunch 配置。",
     "styles": "金属核、现代金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Peavey",
     "works": [
      {
       "title": "厂库 063 · 6160s",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "PVH 6160 Block Lead",
     "prototype": "Peavey \"Block Letter\" EVH 5150",
     "tone": "Peavey 家族的多级过载在低音弦上形成连续、密实的颗粒。减少输入低频，可让闷音收放更整齐。主音设定增加持续感，适合单音连奏。第一代 5150 的 Lead 路径。",
     "styles": "金属核、现代金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Peavey",
     "works": [
      {
       "title": "厂库 295 · Later Eddie",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 372 · Periphery Jake GoT",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 373 · Periphery Mark GoT",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "PVH 6160+ Clean",
     "prototype": "Peavey 6505+ / EVH 5150-II",
     "tone": "Peavey 家族的多级过载在低音弦上形成连续、密实的颗粒。减少输入低频，可让闷音收放更整齐。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Peavey",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pink Floyd《Shine On You Crazy Diamond》",
       "detail": "编者选曲。听开头标志性的四音吉他动机。保持拨片起音和长音之间的余量，再少量补空间。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.pinkfloyd.com/albums/wish-you-were-here/"
      }
     ]
    },
    {
     "name": "PVH 6160+ Clean Bright",
     "prototype": "Peavey 6505+ / EVH 5150-II",
     "tone": "Peavey 家族的多级过载在低音弦上形成连续、密实的颗粒。减少输入低频，可让闷音收放更整齐。采用较亮的发声，高弦和轻拨更易突出。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Peavey",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pink Floyd《Shine On You Crazy Diamond》",
       "detail": "编者选曲。听开头标志性的四音吉他动机。保持拨片起音和长音之间的余量，再少量补空间。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.pinkfloyd.com/albums/wish-you-were-here/"
      }
     ]
    },
    {
     "name": "PVH 6160+ Crunch",
     "prototype": "Peavey 6505+ / EVH 5150-II",
     "tone": "Peavey 家族的多级过载在低音弦上形成连续、密实的颗粒。减少输入低频，可让闷音收放更整齐。",
     "styles": "金属核、现代金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Peavey",
     "works": [
      {
       "title": "厂库 063 · 6160s",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "PVH 6160+ Crunch Bright",
     "prototype": "Peavey 6505+ / EVH 5150-II",
     "tone": "Peavey 家族的多级过载在低音弦上形成连续、密实的颗粒。减少输入低频，可让闷音收放更整齐。采用较亮的发声，高弦和轻拨更易突出。",
     "styles": "金属核、现代金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Peavey",
     "works": [
      {
       "title": "厂库 063 · 6160s",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "PVH 6160+ Lead",
     "prototype": "Peavey 6505+ / EVH 5150-II",
     "tone": "Peavey 家族的多级过载在低音弦上形成连续、密实的颗粒。减少输入低频，可让闷音收放更整齐。主音设定增加持续感，适合单音连奏。依据 5150 II／6505+ 的后续版本。",
     "styles": "金属核、现代金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Peavey",
     "works": [
      {
       "title": "厂库 063 · 6160s",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Recto1 Orange Modern",
     "prototype": "MESA Dual Rectifier, 2 channels",
     "tone": "Rectifier 的低频大、失真纹理粗。用较小低音和较多中频起调，加入乐队后再决定两端需要多少。Modern 发声突出攻击感。早期双通道机型。当前是橙通道。",
     "styles": "另类金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 014 · Recto 1",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Recto1 Orange Normal",
     "prototype": "MESA Dual Rectifier, 2 channels",
     "tone": "Rectifier 的低频大、失真纹理粗。用较小低音和较多中频起调，加入乐队后再决定两端需要多少。普通通道保留较厚的基音。早期双通道机型。当前是橙通道。",
     "styles": "另类金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 014 · Recto 1",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Recto1 Red",
     "prototype": "MESA Dual Rectifier, 2 channels",
     "tone": "Rectifier 的低频大、失真纹理粗。用较小低音和较多中频起调，加入乐队后再决定两端需要多少。早期双通道机型。当前是红通道。",
     "styles": "另类金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 370 · Mark's Day's Recto 27",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 014 · Recto 1",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Recto2 Orange Modern",
     "prototype": "MESA Dual Rectifier, 3 channels",
     "tone": "Rectifier 的低频大、失真纹理粗。用较小低音和较多中频起调，加入乐队后再决定两端需要多少。Modern 发声突出攻击感。三通道机型。当前是橙通道。",
     "styles": "另类金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 015 · Recto 2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Recto2 Orange Vintage",
     "prototype": "MESA Dual Rectifier, 3 channels",
     "tone": "Rectifier 的低频大、失真纹理粗。用较小低音和较多中频起调，加入乐队后再决定两端需要多少。Vintage 发声的过渡更圆润。三通道机型。当前是橙通道。",
     "styles": "另类金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 015 · Recto 2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 135 · Jet Flangers",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Recto2 Red Modern",
     "prototype": "MESA Dual Rectifier, 3 channels",
     "tone": "Rectifier 的低频大、失真纹理粗。用较小低音和较多中频起调，加入乐队后再决定两端需要多少。Modern 发声突出攻击感。三通道机型。当前是红通道。",
     "styles": "另类金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 280 · Virtual Capo",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 283 · Uber Chuggas",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 015 · Recto 2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Recto2 Red Vintage",
     "prototype": "MESA Dual Rectifier, 3 channels",
     "tone": "Rectifier 的低频大、失真纹理粗。用较小低音和较多中频起调，加入乐队后再决定两端需要多少。Vintage 发声的过渡更圆润。三通道机型。当前是红通道。",
     "styles": "另类金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 097 · Thick and Chunky",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 015 · Recto 2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Revv Gen Green 1",
     "prototype": "REVV GENERATOR 120 MKIII",
     "tone": "Generator 的多通道设计能从脆响覆盖到紧密前级失真。每通道三个档位可比较起音与压缩的变化。绿色通道偏节奏过载。原机第 1 档，固定 Gain 与其余两档比较触弦压缩。",
     "styles": "现代摇滚、前卫金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Revv",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Revv Gen Green 2",
     "prototype": "REVV GENERATOR 120 MKIII",
     "tone": "Generator 的多通道设计能从脆响覆盖到紧密前级失真。每通道三个档位可比较起音与压缩的变化。绿色通道偏节奏过载。原机第 2 档，固定 Gain 与其余两档比较触弦压缩。",
     "styles": "现代摇滚、前卫金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Revv",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Revv Gen Green 3",
     "prototype": "REVV GENERATOR 120 MKIII",
     "tone": "Generator 的多通道设计能从脆响覆盖到紧密前级失真。每通道三个档位可比较起音与压缩的变化。绿色通道偏节奏过载。原机第 3 档，固定 Gain 与其余两档比较触弦压缩。",
     "styles": "现代摇滚、前卫金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Revv",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Revv Gen Purple 1",
     "prototype": "REVV GENERATOR 120 MKIII",
     "tone": "Generator 的多通道设计能从脆响覆盖到紧密前级失真。每通道三个档位可比较起音与压缩的变化。紫色通道以紧实高增益见长。原机第 1 档，固定 Gain 与其余两档比较触弦压缩。",
     "styles": "现代摇滚、前卫金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Revv",
     "works": [
      {
       "title": "厂库 110 · Revv Gen Purple",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Revv Gen Purple 2",
     "prototype": "REVV GENERATOR 120 MKIII",
     "tone": "Generator 的多通道设计能从脆响覆盖到紧密前级失真。每通道三个档位可比较起音与压缩的变化。紫色通道以紧实高增益见长。原机第 2 档，固定 Gain 与其余两档比较触弦压缩。",
     "styles": "现代摇滚、前卫金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Revv",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Revv Gen Purple 3",
     "prototype": "REVV GENERATOR 120 MKIII",
     "tone": "Generator 的多通道设计能从脆响覆盖到紧密前级失真。每通道三个档位可比较起音与压缩的变化。紫色通道以紧实高增益见长。原机第 3 档，固定 Gain 与其余两档比较触弦压缩。",
     "styles": "现代摇滚、前卫金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Revv",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Revv Gen Red 1",
     "prototype": "REVV GENERATOR 120 MKIII",
     "tone": "Generator 的多通道设计能从脆响覆盖到紧密前级失真。每通道三个档位可比较起音与压缩的变化。红色通道提供较厚重的高增益。原机第 1 档，固定 Gain 与其余两档比较触弦压缩。",
     "styles": "现代摇滚、前卫金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Revv",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Revv Gen Red 2",
     "prototype": "REVV GENERATOR 120 MKIII",
     "tone": "Generator 的多通道设计能从脆响覆盖到紧密前级失真。每通道三个档位可比较起音与压缩的变化。红色通道提供较厚重的高增益。原机第 2 档，固定 Gain 与其余两档比较触弦压缩。",
     "styles": "现代摇滚、前卫金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Revv",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Revv Gen Red 3",
     "prototype": "REVV GENERATOR 120 MKIII",
     "tone": "Generator 的多通道设计能从脆响覆盖到紧密前级失真。每通道三个档位可比较起音与压缩的变化。红色通道提供较厚重的高增益。原机第 3 档，固定 Gain 与其余两档比较触弦压缩。",
     "styles": "现代摇滚、前卫金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Revv",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Ruby Rocket",
     "prototype": "Paul Ruby Rocket",
     "tone": "Paul Ruby 的 Rocket 衍生设计保留明亮上中频与类似铃声的延音，推开后和弦仍有层次。",
     "styles": "独立摇滚、乡村",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Paul Ruby",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Steve Stevens《Stevens Plexi-AC》",
       "detail": "编者选曲。艺术家文件内存有英式双放大器示例；以相同 Cab 或相近响度比较和弦中频如何穿出。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Ruby Rocket Bright",
     "prototype": "Paul Ruby Rocket",
     "tone": "Paul Ruby 的 Rocket 衍生设计保留明亮上中频与类似铃声的延音，推开后和弦仍有层次。采用较亮的发声，高弦和轻拨更易突出。",
     "styles": "独立摇滚、乡村",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Paul Ruby",
     "works": [
      {
       "title": "厂库 105 · Ruby Rocket",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Shiver Clean",
     "prototype": "Bogner Shiva 20th Anniversary",
     "tone": "Shiva 的低中频温厚，音头后带平滑的延音；前级增益稍低时和弦和旋律可以共用一个场景。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Bogner",
     "works": [
      {
       "title": "厂库 018 · Shiver",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 121 · MF Euro",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 274 · 8-Voice Chorus",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Shiver Lead",
     "prototype": "Bogner Shiva 20th Anniversary",
     "tone": "Shiva 的低中频温厚，音头后带平滑的延音；前级增益稍低时和弦和旋律可以共用一个场景。主音设定增加持续感，适合单音连奏。",
     "styles": "旋律摇滚、融合",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Bogner",
     "works": [
      {
       "title": "厂库 018 · Shiver",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Solo 100 Clean",
     "prototype": "Soldano SLO-100",
     "tone": "SLO 箱头的高频颗粒与中频厚度搭配突出；将前级 Gain 与 Master 分开调，可令长音更厚且不糊。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Soldano",
     "works": [
      {
       "title": "厂库 021 · Solo 100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Solo 100 Lead",
     "prototype": "Soldano SLO-100",
     "tone": "SLO 箱头的高频颗粒与中频厚度搭配突出；将前级 Gain 与 Master 分开调，可令长音更厚且不糊。主音设定增加持续感，适合单音连奏。",
     "styles": "硬摇滚、八十年代主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Soldano",
     "works": [
      {
       "title": "厂库 021 · Solo 100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Solo 100 Rhythm",
     "prototype": "Soldano SLO-100",
     "tone": "SLO 箱头的高频颗粒与中频厚度搭配突出；将前级 Gain 与 Master 分开调，可令长音更厚且不糊。节奏通道采用介于清音与主音之间的驱动。",
     "styles": "硬摇滚、八十年代主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Soldano",
     "works": [
      {
       "title": "厂库 162 · Poltergeist Pig",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 220 · Frogtones Irie",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 021 · Solo 100",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Solo 88 Clean",
     "prototype": "Soldano X88R preamp",
     "tone": "X88R 机架前级起音清楚，后接虚拟功放的余量决定立体声效果前的密度。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Soldano",
     "works": [
      {
       "title": "厂库 083 · Solo 88",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Solo 88 Lead",
     "prototype": "Soldano X88R preamp",
     "tone": "X88R 机架前级起音清楚，后接虚拟功放的余量决定立体声效果前的密度。主音设定增加持续感，适合单音连奏。",
     "styles": "录音棚摇滚、旋律主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Soldano",
     "works": [
      {
       "title": "厂库 083 · Solo 88",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Solo 88 Rhythm",
     "prototype": "Soldano X88R preamp",
     "tone": "X88R 机架前级起音清楚，后接虚拟功放的余量决定立体声效果前的密度。节奏通道采用介于清音与主音之间的驱动。",
     "styles": "录音棚摇滚、旋律主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Soldano",
     "works": [
      {
       "title": "厂库 083 · Solo 88",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Solo 99 Clean",
     "prototype": "Soldano/Caswell X99 preamp",
     "tone": "X99 机架前级的中频突出，适合用延迟延长音尾；降低 Gain 能让双音分离得更好。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Soldano",
     "works": [
      {
       "title": "厂库 100 · Solo 99",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Solo 99 Lead",
     "prototype": "Soldano/Caswell X99 preamp",
     "tone": "X99 机架前级的中频突出，适合用延迟延长音尾；降低 Gain 能让双音分离得更好。主音设定增加持续感，适合单音连奏。",
     "styles": "融合、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Soldano",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete CCV Metal》",
       "detail": "编者选曲。在同一把琴上比较官方预设的持续感和重拨后的清晰度，再调本型号的输入增益及后级余量。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Solo 99 Lead Bright",
     "prototype": "Soldano/Caswell X99 preamp",
     "tone": "X99 机架前级的中频突出，适合用延迟延长音尾；降低 Gain 能让双音分离得更好。采用较亮的发声，高弦和轻拨更易突出。主音设定增加持续感，适合单音连奏。",
     "styles": "融合、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Soldano",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete CCV Metal》",
       "detail": "编者选曲。在同一把琴上比较官方预设的持续感和重拨后的清晰度，再调本型号的输入增益及后级余量。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "Spawn Nitrous 1",
     "prototype": "Splawn Nitro",
     "tone": "Nitro 的低频比许多英式热改箱头更庞大，中低频厚，拨片起音集中。OD1 的低频厚、过载相对开放。",
     "styles": "现代金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Splawn",
     "works": [
      {
       "title": "厂库 052 · Spawn Nitrous",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Spawn Nitrous 2",
     "prototype": "Splawn Nitro",
     "tone": "Nitro 的低频比许多英式热改箱头更庞大，中低频厚，拨片起音集中。OD2 进一步推高过载密度。",
     "styles": "现代金属、硬摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Splawn",
     "works": [
      {
       "title": "厂库 052 · Spawn Nitrous",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Spawn Q-Rod OD1-1",
     "prototype": "Splawn Quickrod",
     "tone": "Quick Rod 的中频与拨片咬劲强，模式数字对应三个 Gear 档。OD1 为较低驱动设置。一档偏热改 Plexi。",
     "styles": "八十年代硬摇滚、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Splawn",
     "works": [
      {
       "title": "厂库 032 · Spawn Q-Rod OD-1",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Spawn Q-Rod OD1-2",
     "prototype": "Splawn Quickrod",
     "tone": "Quick Rod 的中频与拨片咬劲强，模式数字对应三个 Gear 档。OD1 为较低驱动设置。二档偏热改 JCM800。",
     "styles": "八十年代硬摇滚、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Splawn",
     "works": [
      {
       "title": "厂库 032 · Spawn Q-Rod OD-1",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Spawn Q-Rod OD1-3",
     "prototype": "Splawn Quickrod",
     "tone": "Quick Rod 的中频与拨片咬劲强，模式数字对应三个 Gear 档。OD1 为较低驱动设置。三档进一步加强饱和。",
     "styles": "八十年代硬摇滚、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Splawn",
     "works": [
      {
       "title": "厂库 032 · Spawn Q-Rod OD-1",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Spawn Q-Rod OD2-1",
     "prototype": "Splawn Quickrod",
     "tone": "Quick Rod 的中频与拨片咬劲强，模式数字对应三个 Gear 档。OD2 增加一级的增益。一档偏热改 Plexi。",
     "styles": "八十年代硬摇滚、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Splawn",
     "works": [
      {
       "title": "厂库 065 · Spawn Q-Rod OD-2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Spawn Q-Rod OD2-2",
     "prototype": "Splawn Quickrod",
     "tone": "Quick Rod 的中频与拨片咬劲强，模式数字对应三个 Gear 档。OD2 增加一级的增益。二档偏热改 JCM800。",
     "styles": "八十年代硬摇滚、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Splawn",
     "works": [
      {
       "title": "厂库 065 · Spawn Q-Rod OD-2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Spawn Q-Rod OD2-3",
     "prototype": "Splawn Quickrod",
     "tone": "Quick Rod 的中频与拨片咬劲强，模式数字对应三个 Gear 档。OD2 增加一级的增益。三档进一步加强饱和。",
     "styles": "八十年代硬摇滚、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Splawn",
     "works": [
      {
       "title": "厂库 065 · Spawn Q-Rod OD-2",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Suhr Badger 18",
     "prototype": "Suhr Badger 18",
     "tone": "Badger 对 Master 很敏感，大开可产生明显后级压缩，低频充足，双线圈可从较少 Bass 起调。18 W 版本为管整流。",
     "styles": "布鲁斯摇滚、根源摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Suhr",
     "works": [
      {
       "title": "厂库 068 · Badger 18",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Suhr Badger 30",
     "prototype": "Suhr Badger 30",
     "tone": "Badger 对 Master 很敏感，大开可产生明显后级压缩，低频充足，双线圈可从较少 Bass 起调。30 W 版使用固态整流，重音的反应更直接。",
     "styles": "布鲁斯摇滚、根源摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Suhr",
     "works": [
      {
       "title": "厂库 337 · Circular Delay",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Super Verb Normal",
     "prototype": "1964 Fender Super Reverb, AB763",
     "tone": "Super Reverb 的美式清音带有松动的低频与明亮音头；4×10 箱体可作为对照起点。普通通道保留较厚的基音。",
     "styles": "德州布鲁斯、乡村、灵魂乐",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 243 · Fremen's Super Verb clean",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 022 · Super Verb",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Super Verb Vibrato",
     "prototype": "1964 Fender Super Reverb, AB763",
     "tone": "Super Reverb 的美式清音带有松动的低频与明亮音头；4×10 箱体可作为对照起点。",
     "styles": "德州布鲁斯、乡村、灵魂乐",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 022 · Super Verb",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 287 · Rhythm Tap",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 360 · Gary Cain Live",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Supertweed",
     "prototype": "Fractal Audio 原创／改型电路",
     "tone": "FAS 早期定制 Tweed 取向模型，保留温暖低中频并加入更深破音，适合饱满、粗糙的双音。",
     "styles": "车库、根源摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "works": [
      {
       "title": "厂库 042 · Supertweed",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Supremo Trem",
     "prototype": "Supro 1624T Dual-Tone",
     "tone": "复古 Supro 风格中频略带鼻音，推大后有松散、带毛边的攻击感。",
     "styles": "车库、布鲁斯",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Supro",
     "works": [
      {
       "title": "厂库 046 · Supremo Trem",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 079 · Whole Lotta",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 188 · Funkdown",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Tone",
       "group": "Tone · 已记录的型号控件",
       "detail": "单旋钮音色电路使用的名称。以琴上同一段和弦试听两端，亮端适合补暗拾音器，暗端可抑制毛刺。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Supro Black Magick",
     "prototype": "Supro 1695T Black Magick",
     "tone": "中频饱满、动态破音有强烈纹理，小幅改变琴上音量便能在扫弦和独奏之间切换。",
     "styles": "经典摇滚、蓝调摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Supro",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Tone",
       "group": "Tone · 已记录的型号控件",
       "detail": "单旋钮音色电路使用的名称。以琴上同一段和弦试听两端，亮端适合补暗拾音器，暗端可抑制毛刺。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete CCV Metal》",
       "detail": "编者选曲。在同一把琴上比较官方预设的持续感和重拨后的清晰度，再调本型号的输入增益及后级余量。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "SV Bass 1",
     "prototype": "Ampeg SVT bass amp",
     "tone": "SVT 系列以有形的中低频和强劲起音支持编曲，推动后在低弦上叠出有辨识度的粗糙谐波。采用早期系列中 SVT 的建模发声。",
     "styles": "摇滚贝斯、朋克贝斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Ampeg",
     "works": [
      {
       "title": "厂库 158 · Dr Bonkers Rock Bass",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "SV Bass 2",
     "prototype": "Ampeg SVT bass amp",
     "tone": "SVT 系列以有形的中低频和强劲起音支持编曲，推动后在低弦上叠出有辨识度的粗糙谐波。1970 年 SVT 原型，中频选择在第 3 档。",
     "styles": "摇滚贝斯、朋克贝斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Ampeg",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · CHIC《Le Freak》",
       "detail": "编者选曲。跟随贝斯短句比较音头、基音与句尾的收放；在不增加超低频的前提下提高低中频可令指弹更清楚。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.rhino.com/aod/cest-chic-chic-1"
      }
     ]
    },
    {
     "name": "Texas Star Clean",
     "prototype": "MESA Lone Star Classic",
     "tone": "Lone Star 的清音和过载都保留丰满的低中频。低频较强的拾音器可先减少 Bass，避免重拍发闷。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 075 · Texas Star",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 158 · Dr Bonkers Rock Bass",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 251 · Great Plains",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Channel MV",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Global MV",
       "group": "Tone · 已记录的型号控件",
       "detail": "原型的第二个总音量，和 Channel MV 串联影响后级余量。调低可以保留前级增益，同时减轻后级压缩。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Texas Star Lead",
     "prototype": "MESA Lone Star Classic",
     "tone": "Lone Star 的清音和过载都保留丰满的低中频。低频较强的拾音器可先减少 Bass，避免重拍发闷。主音设定增加持续感，适合单音连奏。",
     "styles": "布鲁斯、融合、南方摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 075 · Texas Star",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Channel MV",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Global MV",
       "group": "Tone · 已记录的型号控件",
       "detail": "原型的第二个总音量，和 Channel MV 串联影响后级余量。调低可以保留前级增益，同时减轻后级压缩。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Thordendal Modern",
     "prototype": "Fractal 定制改型，参考 MESA Dual Rectifier",
     "tone": "受 Fredrik Thordendal 启发的定制 Rectifier 取向电路，适合把降调切分的音头从长低音中分开。现代模式的重音反应更直接。",
     "styles": "前卫金属、切分节奏",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Thordendal Vintage",
     "prototype": "Fractal 定制改型，参考 MESA Dual Rectifier",
     "tone": "受 Fredrik Thordendal 启发的定制 Rectifier 取向电路，适合把降调切分的音头从长低音中分开。Vintage 设置的中频和过载边缘相对圆润。",
     "styles": "前卫金属、切分节奏",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Depth",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "Tremolo Lux",
     "prototype": "blackface Fender Tremolux, AA763",
     "tone": "美式箱头的清音有弹性，推大后出现轻微的中频摩擦。想要摆动感可加偏压或独立 Tremolo。",
     "styles": "冲浪、乡村摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 026 · Tremolo Lux",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Triple Crest 2",
     "prototype": "MESA Triple Crown TC-100",
     "tone": "TC-100 兼有较紧的底盘与粗糙的上中频。要接近真机 Tight 的推动效果，可试内部 Boost 或外部 Drive。第二通道用于较低增益的粗糙节奏。",
     "styles": "硬摇滚、另类金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 103 · Leon's Djent Bass 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Triple Crest 3",
     "prototype": "MESA Triple Crown TC-100",
     "tone": "TC-100 兼有较紧的底盘与粗糙的上中频。要接近真机 Tight 的推动效果，可试内部 Boost 或外部 Drive。第三通道增加饱和与延音。",
     "styles": "硬摇滚、另类金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 148 · Andy's Woodshed Lead",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Tube Pre",
     "prototype": "Fractal Audio 通用电子管前级",
     "tone": "通用电子管前级可给声源少量谐波。用于原声乐器、贝斯或录音线路时，可先保持较低输入驱动。",
     "styles": "录音棚染色、原声与贝斯",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fractal Audio",
     "works": [
      {
       "title": "厂库 096 · Who's Next?",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Two Stone J35",
     "prototype": "Two-Rock Jet 35",
     "tone": "Two-Rock 的细致高频与平滑延音适合单线圈的触弦变化。保持琴上音量可比较 PAB 带来的前级增益。",
     "styles": "现代布鲁斯、融合",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Two-Rock",
     "works": [
      {
       "title": "厂库 051 · Two-Stone J35",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "控制过载级的输出音量，与 Overdrive 的失真量可分开调。在带亮音电容的主音量前提高 Master，再用此项收低电平，可改变亮度而不过度推动功放。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Two Stone J35 PAB",
     "prototype": "Two-Rock Jet 35",
     "tone": "Two-Rock 的细致高频与平滑延音适合单线圈的触弦变化。保持琴上音量可比较 PAB 带来的前级增益。前级增益提升绕开部分音调网络，使中频更突出。",
     "styles": "现代布鲁斯、融合",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Two-Rock",
     "works": [
      {
       "title": "厂库 051 · Two-Stone J35",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "控制过载级的输出音量，与 Overdrive 的失真量可分开调。在带亮音电容的主音量前提高 Master，再用此项收低电平，可改变亮度而不过度推动功放。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA Bass 400 1",
     "prototype": "MESA Bass 400 bass amp",
     "tone": "Bass 400 把大功率管后级的压缩和厚中频带入贝斯，适合同时需要低频支撑和清楚指弹起音的声部。用第一种原机输入配置比较低频余量。",
     "styles": "摇滚贝斯、融合贝斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · CHIC《Le Freak》",
       "detail": "编者选曲。跟随贝斯短句比较音头、基音与句尾的收放；在不增加超低频的前提下提高低中频可令指弹更清楚。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.rhino.com/aod/cest-chic-chic-1"
      }
     ]
    },
    {
     "name": "USA Bass 400 2",
     "prototype": "MESA Bass 400 bass amp",
     "tone": "Bass 400 把大功率管后级的压缩和厚中频带入贝斯，适合同时需要低频支撑和清楚指弹起音的声部。切换第二种原机输入配置，比较弹拨强度与破音起点。",
     "styles": "摇滚贝斯、融合贝斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · CHIC《Le Freak》",
       "detail": "编者选曲。跟随贝斯短句比较音头、基音与句尾的收放；在不增加超低频的前提下提高低中频可令指弹更清楚。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.rhino.com/aod/cest-chic-chic-1"
      }
     ]
    },
    {
     "name": "USA JP IIC+ Green",
     "prototype": "MESA/Boogie JP-2C",
     "tone": "John Petrucci 签名 JP-2C 的不同通道，用失真前 Bass 保持紧实、再用输出五段 EQ 补低频。绿色清音通道，保留更大的动态空间。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "Pete Thorn · Pete CyThornians",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      },
      {
       "title": "厂库 082 · Petrucci Rig 2025",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 143 · Meet the Cytherians",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA JP IIC+ Red",
     "prototype": "MESA/Boogie JP-2C",
     "tone": "John Petrucci 签名 JP-2C 的不同通道，用失真前 Bass 保持紧实、再用输出五段 EQ 补低频。红色主音通道，饱和感明显。",
     "styles": "前卫金属、器乐摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 082 · Petrucci Rig 2025",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Pres. Shift",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通原型的 Lead Presence 拉钮等效电路，在不同高频区域之间选择；先固定 Presence，再切换比较高音弦。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA JP IIC+ Red Shred",
     "prototype": "MESA/Boogie JP-2C",
     "tone": "John Petrucci 签名 JP-2C 的不同通道，用失真前 Bass 保持紧实、再用输出五段 EQ 补低频。红色主音通道，饱和感明显。Shred 模式加强明亮的攻击感。",
     "styles": "前卫金属、器乐摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 082 · Petrucci Rig 2025",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Pres. Shift",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通原型的 Lead Presence 拉钮等效电路，在不同高频区域之间选择；先固定 Presence，再切换比较高音弦。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA JP IIC+ Yellow",
     "prototype": "MESA/Boogie JP-2C",
     "tone": "John Petrucci 签名 JP-2C 的不同通道，用失真前 Bass 保持紧实、再用输出五段 EQ 补低频。黄色节奏通道，起音集中。",
     "styles": "前卫金属、器乐摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 082 · Petrucci Rig 2025",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Pres. Shift",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通原型的 Lead Presence 拉钮等效电路，在不同高频区域之间选择；先固定 Presence，再切换比较高音弦。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA JP IIC+ Yellow Shred",
     "prototype": "MESA/Boogie JP-2C",
     "tone": "John Petrucci 签名 JP-2C 的不同通道，用失真前 Bass 保持紧实、再用输出五段 EQ 补低频。黄色节奏通道，起音集中。Shred 模式加强明亮的攻击感。",
     "styles": "前卫金属、器乐摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Pres. Shift",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通原型的 Lead Presence 拉钮等效电路，在不同高频区域之间选择；先固定 Presence，再切换比较高音弦。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete CCV Metal》",
       "detail": "编者选曲。在同一把琴上比较官方预设的持续感和重拨后的清晰度，再调本型号的输入增益及后级余量。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "USA Metro Blues",
     "prototype": "MESA Subway Blues",
     "tone": "Subway Blues 小型组合箱的高频明快、破音自然，适合把布鲁斯乐句从和弦中拉出来。",
     "styles": "布鲁斯、乡村摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 112 · Metro Blues",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA MK IIC+",
     "prototype": "MESA/Boogie Mark IIC+",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble Shift",
       "group": "Tone · 已记录的型号控件",
       "detail": "移动音调网络的特征频率以突出中频。USA IIC+ 的 Treble Shift 是同一控制的面板别名。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "USA MK IIC+ Bright",
     "prototype": "MESA/Boogie Mark IIC+",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。采用较亮的发声，高弦和轻拨更易突出。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 013 · USA IIC+",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble Shift",
       "group": "Tone · 已记录的型号控件",
       "detail": "移动音调网络的特征频率以突出中频。USA IIC+ 的 Treble Shift 是同一控制的面板别名。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA MK IIC+ Deep",
     "prototype": "MESA/Boogie Mark IIC+",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。Deep 设置改变低频支撑。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble Shift",
       "group": "Tone · 已记录的型号控件",
       "detail": "移动音调网络的特征频率以突出中频。USA IIC+ 的 Treble Shift 是同一控制的面板别名。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "USA MK IIC+ Deep Bright",
     "prototype": "MESA/Boogie Mark IIC+",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。采用较亮的发声，高弦和轻拨更易突出。Deep 设置改变低频支撑。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 338 · Gnome Man Lands 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 013 · USA IIC+",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble Shift",
       "group": "Tone · 已记录的型号控件",
       "detail": "移动音调网络的特征频率以突出中频。USA IIC+ 的 Treble Shift 是同一控制的面板别名。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA MK IIC++",
     "prototype": "Fractal 定制改型，参考 MESA/Boogie IIC+",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。在 IIC+ 基础上提高前级增益的 ++ 改型。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 339 · Fremen's Drones of Arrakis",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 013 · USA IIC+",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble Shift",
       "group": "Tone · 已记录的型号控件",
       "detail": "移动音调网络的特征频率以突出中频。USA IIC+ 的 Treble Shift 是同一控制的面板别名。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA MK IV Lead",
     "prototype": "MESA/Boogie Mark IV",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。主音设定增加持续感，适合单音连奏。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Fat",
       "group": "Tone · 已记录的型号控件",
       "detail": "移动音调网络的特征频率以突出中频。USA IIC+ 的 Treble Shift 是同一控制的面板别名。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Pres. Shift",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通原型的 Lead Presence 拉钮等效电路，在不同高频区域之间选择；先固定 Presence，再切换比较高音弦。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "USA MK IV Lead Bright",
     "prototype": "MESA/Boogie Mark IV",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。采用较亮的发声，高弦和轻拨更易突出。主音设定增加持续感，适合单音连奏。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 012 · USA Mk IV",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Fat",
       "group": "Tone · 已记录的型号控件",
       "detail": "移动音调网络的特征频率以突出中频。USA IIC+ 的 Treble Shift 是同一控制的面板别名。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Pres. Shift",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通原型的 Lead Presence 拉钮等效电路，在不同高频区域之间选择；先固定 Presence，再切换比较高音弦。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA MK IV Lead Mid",
     "prototype": "MESA/Boogie Mark IV",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。主音设定增加持续感，适合单音连奏。Mid Gain 打开，主音的驱动轮廓更突出。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 343 · Pitch Follower",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 012 · USA Mk IV",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Fat",
       "group": "Tone · 已记录的型号控件",
       "detail": "移动音调网络的特征频率以突出中频。USA IIC+ 的 Treble Shift 是同一控制的面板别名。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Pres. Shift",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通原型的 Lead Presence 拉钮等效电路，在不同高频区域之间选择；先固定 Presence，再切换比较高音弦。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA MK IV Lead Mid Bright",
     "prototype": "Mesa/Boogie Mark IV，Lead 通道",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。采用较亮的发声，高弦和轻拨更易突出。主音设定增加持续感，适合单音连奏。Mid Gain 与 Bright 两项均接通。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 077 · Studio Leads",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Fat",
       "group": "Tone · 已记录的型号控件",
       "detail": "移动音调网络的特征频率以突出中频。USA IIC+ 的 Treble Shift 是同一控制的面板别名。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Pres. Shift",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通原型的 Lead Presence 拉钮等效电路，在不同高频区域之间选择；先固定 Presence，再切换比较高音弦。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA MK IV Rhythm 1",
     "prototype": "MESA/Boogie Mark IV",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。R1 通道主打清音余量。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 012 · USA Mk IV",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 101 · Triple Crest",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 108 · Limelight M@",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA MK IV Rhythm 2",
     "prototype": "MESA/Boogie Mark IV",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。R2 通道偏向浓密的节奏破音。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 212 · Flanging Flankers",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 224 · Crunchy Even in Milk",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 225 · Arpeggiator M@ness (B Min)",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Fat",
       "group": "Tone · 已记录的型号控件",
       "detail": "移动音调网络的特征频率以突出中频。USA IIC+ 的 Treble Shift 是同一控制的面板别名。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Pres. Shift",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通原型的 Lead Presence 拉钮等效电路，在不同高频区域之间选择；先固定 Presence，再切换比较高音弦。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA MK V Green",
     "prototype": "MESA/Boogie Mark V",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。采用 Mark V 的绿色通道。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 113 · USA Mk V",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA MK V Red IIC+",
     "prototype": "MESA/Boogie Mark V",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。红通道 Mark IIC+ 模式。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "USA MK V Red IIC+ Bright",
     "prototype": "MESA/Boogie Mark V",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。红通道 Mark IIC+ 模式。Bright 启用。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "USA MK V Red MKIV",
     "prototype": "MESA/Boogie Mark V",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。红通道 Mark IV 模式。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "USA MK V Red MKIV Bright",
     "prototype": "MESA/Boogie Mark V",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。红通道 Mark IV 模式。Bright 启用。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "USA MK V Red XT",
     "prototype": "MESA/Boogie Mark V",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。红通道 Extreme 模式，响应强烈。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "USA MK V Red XT Bright",
     "prototype": "MESA/Boogie Mark V",
     "tone": "Mark 系列的前置音调网络会直接改变进入失真级的低频。先把 Bass 控制得较低，再用五段图示 EQ 调总体轮廓。红通道 Extreme 模式，响应强烈。Bright 启用。",
     "styles": "融合、前卫金属、技术主音",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Metallica《Master of Puppets》",
       "detail": "编者选曲。听开头低弦连续下拨：衰减必须短，重音仍有重量；配合 Gain、前置低切及后置均衡寻找平衡。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.metallica.com/songs/master-of-puppets.html"
      }
     ]
    },
    {
     "name": "USA Pre Clean",
     "prototype": "MESA TriAxis preamp",
     "tone": "TriAxis 机架前级不同模式覆盖清音至高增益；中频集中，适合和延迟、合唱等机架效果连用。清音通道保留重拨余量，可在边缘加入轻度破音。",
     "styles": "清音流行、爵士和弦、踏板平台",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "Pete Thorn · Pete Studio Clean",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      },
      {
       "title": "厂库 085 · Try Axes 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 099 · Studio Cleans",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Preamp Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "机架前级自身的临场感。调它会先改变进入虚拟后级的声音，与 P.A. Presence 分别作用在两个位置。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "P.A. Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA Pre LD1 Red",
     "prototype": "MESA TriAxis preamp",
     "tone": "TriAxis 机架前级不同模式覆盖清音至高增益；中频集中，适合和延迟、合唱等机架效果连用。Lead 1 Red，对应带 TX-4 板的发声。",
     "styles": "融合、前卫金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ],
     "works": [
      {
       "title": "听感对照 · Pete Thorn《Pete CCV Metal》",
       "detail": "编者选曲。在同一把琴上比较官方预设的持续感和重拨后的清晰度，再调本型号的输入增益及后级余量。 链接收录作品资料；具体数字型号的使用情况未见该出处记载。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      }
     ]
    },
    {
     "name": "USA Pre LD2 Green",
     "prototype": "MESA TriAxis preamp",
     "tone": "TriAxis 机架前级不同模式覆盖清音至高增益；中频集中，适合和延迟、合唱等机架效果连用。Lead 2 Green，方向接近 Mark IV 中增益主音。",
     "styles": "融合、前卫金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 085 · Try Axes 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Preamp Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "机架前级自身的临场感。调它会先改变进入虚拟后级的声音，与 P.A. Presence 分别作用在两个位置。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "P.A. Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA Pre LD2 Red",
     "prototype": "MESA TriAxis preamp",
     "tone": "TriAxis 机架前级不同模式覆盖清音至高增益；中频集中，适合和延迟、合唱等机架效果连用。Lead 2 Red 面向高增益独奏。",
     "styles": "融合、前卫金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 232 · Touch Phase IV",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 085 · Try Axes 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Preamp Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "机架前级自身的临场感。调它会先改变进入虚拟后级的声音，与 P.A. Presence 分别作用在两个位置。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "P.A. Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "USA Pre LD2 Yellow",
     "prototype": "MESA TriAxis preamp",
     "tone": "TriAxis 机架前级不同模式覆盖清音至高增益；中频集中，适合和延迟、合唱等机架效果连用。Lead 2 Yellow 对应经典 Mark IIC+ 风格。",
     "styles": "融合、前卫金属",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Mesa/Boogie",
     "works": [
      {
       "title": "厂库 127 · Dual Rack Pres 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 127 · Dual Rack Pres 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 085 · Try Axes 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Preamp Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "机架前级自身的临场感。调它会先改变进入虚拟后级的声音，与 P.A. Presence 分别作用在两个位置。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Master Volume",
       "group": "Tone · 已记录的型号控件",
       "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Overdrive",
       "group": "Tone · 已记录的型号控件",
       "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "P.A. Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Vibra-King",
     "prototype": "custom Fender Vibro-King",
     "tone": "大功率 Vibro-King 有清脆高频与坚实低弦，猛烈拨弦后能转成厚实的美式破音。",
     "styles": "德州布鲁斯、乡村摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 019 · Vibrato-King",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Vibra-King Fat",
     "prototype": "custom Fender Vibro-King",
     "tone": "大功率 Vibro-King 有清脆高频与坚实低弦，猛烈拨弦后能转成厚实的美式破音。Fat 设置给中低频增加厚度。",
     "styles": "德州布鲁斯、乡村摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 019 · Vibrato-King",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Vibrato Lux",
     "prototype": "1962/1963 brownface Fender Vibrolux, 6G11",
     "tone": "棕面板 Vibrolux 的低中频温暖，轻微过载时仍保留拨弦的木质感。",
     "styles": "根源摇滚、早期电声布鲁斯",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 002 · Vibrato Lux",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 124 · Sultans",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 131 · Vibrato Pedals",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Vibrato Verb",
     "prototype": "Fender Vibroverb, 早期模型",
     "tone": "Vibroverb 家族有较宽的清音与强拨后的粗糙边缘，搭配大口径扬声器可听低弦延展。源自早期 Axe 系列的 Vibroverb 模型。",
     "styles": "德州布鲁斯、冲浪、根源摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 095 · EJ Clean",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 138 · Black Holes",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 161 · Touch LFO Filter",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Vibrato Verb AA",
     "prototype": "1964 blackface Fender Vibroverb, AA763",
     "tone": "Vibroverb 家族有较宽的清音与强拨后的粗糙边缘，搭配大口径扬声器可听低弦延展。采用 AA763 的电路取值。",
     "styles": "德州布鲁斯、冲浪、根源摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "Pete Thorn · Pete Plexi",
       "detail": "艺术家公开的 Axe-Fx III 预设，文件中 Amp 1 的 A 通道存有此型号。供复现该预设时对照；录音室原轨器材需另证。",
       "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
      },
      {
       "title": "厂库 074 · Vibrato Verb",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 157 · Octoplex' Garden",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Vibrato Verb AB",
     "prototype": "Fender Vibroverb, AB763",
     "tone": "Vibroverb 家族有较宽的清音与强拨后的粗糙边缘，搭配大口径扬声器可听低弦延展。采用 AB763 的电路取值。",
     "styles": "德州布鲁斯、冲浪、根源摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 245 · Wide E-plex 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 340 · Compurhythm",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 074 · Vibrato Verb",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Vibrato Verb Custom",
     "prototype": "Fender Vibroverb Custom Reissue，Mod 开关",
     "tone": "Vibroverb 家族有较宽的清音与强拨后的粗糙边缘，搭配大口径扬声器可听低弦延展。Custom 再版打开了 Mod。",
     "styles": "德州布鲁斯、冲浪、根源摇滚",
     "source": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf",
     "group": "Fender",
     "works": [
      {
       "title": "厂库 203 · Undulations 28",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 205 · Haunting Echoes",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 074 · Vibrato Verb",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Wrecker Express",
     "prototype": "Trainwreck Express",
     "tone": "Express 强调吉他音量和触弦动态，强力拨弦会迅速从清到脏。",
     "styles": "布鲁斯摇滚、器乐摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Trainwreck",
     "works": [
      {
       "title": "厂库 066 · Wrecked Express",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、C、D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Wrecker Express Bright",
     "prototype": "Trainwreck Express",
     "tone": "Express 强调吉他音量和触弦动态，强力拨弦会迅速从清到脏。采用较亮的发声，高弦和轻拨更易突出。",
     "styles": "布鲁斯摇滚、器乐摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Trainwreck",
     "works": [
      {
       "title": "厂库 066 · Wrecked Express",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Wrecker Liverpool",
     "prototype": "Trainwreck Liverpool",
     "tone": "Express 取向的前级与 EL84 后级结合，明亮泛音之下有迅速起伏的动态过载。",
     "styles": "根源摇滚、旋律摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Trainwreck",
     "works": [
      {
       "title": "厂库 030 · Wreckers",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 C 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Wrecker Liverpool Bright",
     "prototype": "Trainwreck Liverpool",
     "tone": "Express 取向的前级与 EL84 后级结合，明亮泛音之下有迅速起伏的动态过载。采用较亮的发声，高弦和轻拨更易突出。",
     "styles": "根源摇滚、旋律摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Trainwreck",
     "works": [
      {
       "title": "厂库 030 · Wreckers",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 D 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Mid",
       "group": "Tone · 已记录的型号控件",
       "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Presence",
       "group": "Tone · 已记录的型号控件",
       "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bright",
       "group": "Tone · 已记录的型号控件",
       "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    },
    {
     "name": "Wrecker Rocket",
     "prototype": "Trainwreck Rocket",
     "tone": "Rocket 的 EL84 与 Top Boost 取向让分解和弦有铃声般的高频，推大后粗而开阔。与 Liverpool 相比，声音更靠近 AC30 的 Top Boost 路径。",
     "styles": "英式流行、独立摇滚",
     "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/device_relationships.json",
     "group": "Trainwreck",
     "works": [
      {
       "title": "厂库 030 · Wreckers",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A、B 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 219 · Boutique Battle",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 2 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      },
      {
       "title": "厂库 349 · Brad Whitford GoT",
       "detail": "Fractal 28.06 出厂预设，按从 000 开始的槽位显示。文件中 Amp 1 的 A 通道保存了这个型号，可在 Axe-Edit 选中该通道试听。",
       "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
      }
     ],
     "params": [
      {
       "name": "Gain",
       "group": "Tone · 已记录的型号控件",
       "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Bass",
       "group": "Tone · 已记录的型号控件",
       "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Treble",
       "group": "Tone · 已记录的型号控件",
       "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "High Cut",
       "group": "Tone · 已记录的型号控件",
       "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      },
      {
       "name": "Level",
       "group": "Tone · 已记录的型号控件",
       "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
       "source": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
      }
     ]
    }
   ],
   "params": [
    {
     "name": "Amp Type",
     "group": "型号",
     "detail": "选择 Amp 通道的电路。换 Type 会载入相应的管型、音调网络、反馈和供电默认值；把同一段干琴重放、固定 Cab 再比较，才容易听到放大器本身的差别。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=10"
    },
    {
     "name": "Gain / Input Drive",
     "group": "Tone · 前面板",
     "detail": "前级增益。提高后先出现拨片重音破音，再进入压缩与持续失真。增益电位器与亮音电容会交互，降低 Gain 也可能改变明暗。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11"
    },
    {
     "name": "Normal Drive / Gain",
     "group": "Tone · 前面板",
     "detail": "普通输入的增益或音量。跳线模型中，可用它给亮通道补低中频和厚度；某些 Tweed 模型的两个音量电路即使没有跳线也会相互负载。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11",
     "condition": "双输入或跳线型号；显示名称随电路变化。"
    },
    {
     "name": "Treble Drive / Bright Drive",
     "group": "Tone · 前面板",
     "detail": "亮输入的增益或音量。将它混入 Normal 通道可增强高音弦和拨片边缘；在低增益处亮电容的影响尤其明显。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11",
     "condition": "带独立亮通道控制的型号。"
    },
    {
     "name": "Overdrive",
     "group": "Tone · 前面板",
     "detail": "调节模型独立的过载级。固定第一段 Gain 后改变 Overdrive，可改变后几级的剪切和延音，输入手感也会随之变化。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11",
     "condition": "具有独立过载级或第二增益的型号。"
    },
    {
     "name": "Bass",
     "group": "Tone · 前面板",
     "detail": "低频音调。音调网络在失真前时，加低音会加重低弦压缩；在失真后时，变化更多体现在已经成形的失真厚度上。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11"
    },
    {
     "name": "Mid",
     "group": "Tone · 前面板",
     "detail": "中频音调。提高可让单音在乐队里更靠前；被动音调网络内与 Bass、Treble 互相影响，三者相同刻度也可能有明显中凹。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11"
    },
    {
     "name": "Treble",
     "group": "Tone · 前面板",
     "detail": "高频音调。增大能让拨片摩擦和泛音更突出；在早期音调网络中也能改变进入后级放大的频谱和失真量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11"
    },
    {
     "name": "Tone",
     "group": "Tone · 前面板",
     "detail": "单旋钮音色电路使用的名称。以琴上同一段和弦试听两端，亮端适合补暗拾音器，暗端可抑制毛刺。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11",
     "condition": "原型只有一个音色旋钮时按机型显示。"
    },
    {
     "name": "Bright Switch",
     "group": "Tone · 前面板",
     "detail": "接通增益旋钮的高频旁路；低到中等 Gain 时通常最容易听到差别，增益接近全开时两端逐渐接近。配合 Bright Cap 决定受影响的频带。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11"
    },
    {
     "name": "Input Trim",
     "group": "Tone · 前面板",
     "detail": "进入模型的电平倍率。保持 Gain 位置，用它调拾音器推入电路的力度；0.5 相当于约 −6 dB，可近似双输入音箱的低灵敏度插孔。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11"
    },
    {
     "name": "Presence / P.A. Presence",
     "group": "Tone · 前面板",
     "detail": "改变虚拟后级反馈回路对高频的约束。提高时声音向前、拨片轮廓更明显；需与 Treble 分开试听，尤其在后级开始失真时。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11"
    },
    {
     "name": "Preamp Presence",
     "group": "Tone · 前面板",
     "detail": "机架前级自身的临场感。调它会先改变进入虚拟后级的声音，与 P.A. Presence 分别作用在两个位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11",
     "condition": "原型带临场感的部分机架前级。"
    },
    {
     "name": "Presence Shift",
     "group": "Tone · 前面板",
     "detail": "接通原型的 Lead Presence 拉钮等效电路，在不同高频区域之间选择；先固定 Presence，再切换比较高音弦。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11",
     "condition": "部分 USA 等型号。"
    },
    {
     "name": "High Cut / P.A. High Cut",
     "group": "Tone · 前面板",
     "detail": "在支持 Cut 的后级抑制高频。将 Cut 加深会使高频较柔和，适合给明亮的 Top Boost 或桥拾音器收边。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11",
     "condition": "例如部分 Class-A；与 Input EQ 的 High Cut 分属两处。"
    },
    {
     "name": "Depth",
     "group": "Tone · 前面板",
     "detail": "改变虚拟后级反馈网络的低频。增加会加强箱体般的冲击感；用闷音检查低弦是否已经拖尾。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11"
    },
    {
     "name": "Master Volume / Channel MV",
     "group": "Tone · 前面板",
     "detail": "决定送入后级的强度。推高可让后级压缩和破音；现代高增益音色通常可回收 Master，再用 Level 补响度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11"
    },
    {
     "name": "Global MV",
     "group": "Tone · 前面板",
     "detail": "原型的第二个总音量，和 Channel MV 串联影响后级余量。调低可以保留前级增益，同时减轻后级压缩。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=11",
     "condition": "原型带双主音量时；属于 Amp 模型。"
    },
    {
     "name": "Input Boost",
     "group": "Preamp · 前级",
     "detail": "启用模块内的推动器。开启后可让同一 Amp 增加一级推力，适合用控制器在节奏与主音之间切换。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Boost Type",
     "group": "Preamp · 前级",
     "detail": "选推动器的频率特性。在相同 Level 下，平坦型号保留低频，偏中频型号会先收紧低弦并强调起音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12",
     "range": "Neutral、T808、T808 Mod、Super OD、Full OD、AC Boost、Shimmer、FAS Boost、Grinder、Treble Boost、Mid Boost、CC Boost、Shred Boost、RCB Boost、JP IIC+ Shred"
    },
    {
     "name": "Boost Level",
     "group": "Preamp · 前级",
     "detail": "决定推动器送入前级的电平。增大主要使前级提前破音，想单纯提高整体音量可用末级 Level。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12",
     "condition": "Input Boost 开启。"
    },
    {
     "name": "Saturation Switch",
     "group": "Preamp · 前级",
     "detail": "在前级与音调网络之间接入附加削波电路。On 与 On (Ideal) 的区别主要在输出电平，等响比较能听清削波质感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Saturation Drive",
     "group": "Preamp · 前级",
     "detail": "控制额外削波级受到的驱动。提高可增加压缩、颗粒与延音；降低可露出和弦各音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12",
     "condition": "Saturation 开启。"
    },
    {
     "name": "Fat Switch / Treble Shift",
     "group": "Preamp · 前级",
     "detail": "移动音调网络的特征频率以突出中频。USA IIC+ 的 Treble Shift 是同一控制的面板别名。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12",
     "condition": "依模型的音调电路；主动 EQ 上的行为可能不同。"
    },
    {
     "name": "Cut Switch",
     "group": "Preamp · 前级",
     "detail": "在失真前衰减低频。启用后低把位和弦通常更紧，单音可能变薄；可再用后级 Depth 补回冲击感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Preamp Tube Type",
     "group": "Preamp · 前级",
     "detail": "改变前级管种和相应的增益、弯折特性。以相同 Gain 重放由轻到重的拨弦，留意破音起点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12",
     "range": "12AX7A Syl、ECC83、7025、12AX7A JJ、ECC803S、EF86、12AX7A RCA、12AX7A、12AX7B"
    },
    {
     "name": "Bright Cap",
     "group": "Preamp · 前级",
     "detail": "增益电位器亮音电容。提高电容会让旁路延伸到更低的频率；可先把 Gain 置于中段试听。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12",
     "condition": "与 Bright 电路和 Gain 位置相关。"
    },
    {
     "name": "High Treble",
     "group": "Preamp · 前级",
     "detail": "独立的超高频音色控制；适量提高可让闷暗的音色露出拨片，降低可收敛毛刺。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Input EQ Type",
     "group": "Input EQ · 失真前均衡",
     "detail": "选择低架、高架、峰值或倾斜曲线。想削一处共振可用 Peaking，想把整段输入变亮或变暗可用 Tilt。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12",
     "range": "Low Shelf、Peaking、High Shelf、Tilt EQ"
    },
    {
     "name": "Input EQ Frequency",
     "group": "Input EQ · 失真前均衡",
     "detail": "设定峰值的中心、架式转折点或倾斜的支点。移到低中频并轻削，可减少这些频率挤占前级余量。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Input EQ Q",
     "group": "Input EQ · 失真前均衡",
     "detail": "设置校正带宽。峰值模式下，提高 Q 使范围更窄；低 Q 适合宽幅塑形。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12",
     "condition": "形状取决于 Input EQ Type。"
    },
    {
     "name": "Input EQ Gain",
     "group": "Input EQ · 失真前均衡",
     "detail": "决定所选频带提升或衰减多少。提升某频带会使该段更早进入失真；与末端 EQ 的等量提升听感不同。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Low Cut / Low Cut Freq",
     "group": "Input EQ · 失真前均衡",
     "detail": "升高高通截止频率可在失真前消减低频，减少闷音的松散感。升得过高会使低音弦变薄。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Input EQ High Cut",
     "group": "Input EQ · 失真前均衡",
     "detail": "降低低通截止频率，先消去输入尖锐成分，失真级仍会产生新的谐波。FW33 已弃用的 Preamp Hi Cut Freq 属于另一个旧控制。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Definition",
     "group": "Input EQ · 失真前均衡",
     "detail": "失真前的倾斜均衡。一端增加高频并削低频，让和弦更紧、更清晰；另一端使声音更厚、更圆。与单独的高通、低通可同时使用。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "EQ Type",
     "group": "Output EQ · 图示均衡",
     "detail": "选择频点、频带数与 Q 规律。Mark 五段适合重现经典 V 形；Constant Q 相邻频段的影响范围较恒定，Variable Q 会随增减幅度而变化。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12",
     "range": "3-Band Console、3-Band Passive、4-Band JMPre-1、4-Band Passive、5-Band (Mark)、5-Band Constant Q、5-Band Passive、7-Band Constant Q／Variable Q、8-Band Constant Q／Variable Q"
    },
    {
     "name": "EQ Location",
     "group": "Output EQ · 图示均衡",
     "detail": "选择 INPUT、PRE P.A. 或 OUTPUT。分别在前级前、前后级之间、后级后处理，决定均衡会不会进一步推动前级或后级失真。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "EQ Off/On",
     "group": "Output EQ · 图示均衡",
     "detail": "旁通或启用这组图示均衡，保留各段设置。可接 modifier 作等响对照，或在不同段落切换预先画好的曲线。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Mark GEQ · 6.6 kHz",
     "group": "Output EQ · 图示均衡",
     "detail": "这个推子控制上端谐波与毛刺。可在保持前级低频紧实的情况下，用后置图示均衡塑造整体轮廓；轻微提升与深削的结果差异很大。",
     "condition": "EQ Type = 5-Band (Mark)。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "Mark GEQ · 2.2 kHz",
     "group": "Output EQ · 图示均衡",
     "detail": "这个推子控制拨片咬劲与清晰度。可在保持前级低频紧实的情况下，用后置图示均衡塑造整体轮廓；轻微提升与深削的结果差异很大。",
     "condition": "EQ Type = 5-Band (Mark)。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "Mark GEQ · 750 Hz",
     "group": "Output EQ · 图示均衡",
     "detail": "这个推子控制典型 Mark 中频凹口。可在保持前级低频紧实的情况下，用后置图示均衡塑造整体轮廓；轻微提升与深削的结果差异很大。",
     "condition": "EQ Type = 5-Band (Mark)。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "Mark GEQ · 240 Hz",
     "group": "Output EQ · 图示均衡",
     "detail": "这个推子控制低中频厚度。可在保持前级低频紧实的情况下，用后置图示均衡塑造整体轮廓；轻微提升与深削的结果差异很大。",
     "condition": "EQ Type = 5-Band (Mark)。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "Mark GEQ · 80 Hz",
     "group": "Output EQ · 图示均衡",
     "detail": "这个推子控制低频重量。可在保持前级低频紧实的情况下，用后置图示均衡塑造整体轮廓；轻微提升与深削的结果差异很大。",
     "condition": "EQ Type = 5-Band (Mark)。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=54"
    },
    {
     "name": "Output EQ · 62 Hz",
     "group": "Output EQ · 图示均衡",
     "detail": "低音弦基音以下及附近的分量，过多会占用后级或全频音箱的余量。 以相邻推子做小幅过渡可避免孤立的尖峰。",
     "condition": "八段类型的频带。其他类型的频点取决于所选网络。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Output EQ · 125 Hz",
     "group": "Output EQ · 图示均衡",
     "detail": "低音弦的厚度与掌根闷音的重量，少量削减常能减少轰鸣。 以相邻推子做小幅过渡可避免孤立的尖峰。",
     "condition": "八段类型的频带。其他类型的频点取决于所选网络。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Output EQ · 250 Hz",
     "group": "Output EQ · 图示均衡",
     "detail": "低中频琴体感，提高能增厚，削减会给贝斯与鼓腾出空间。 以相邻推子做小幅过渡可避免孤立的尖峰。",
     "condition": "八段类型的频带。其他类型的频点取决于所选网络。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Output EQ · 500 Hz",
     "group": "Output EQ · 图示均衡",
     "detail": "中低频木质与箱鸣，适当提升可补薄，过多可能发闷。 以相邻推子做小幅过渡可避免孤立的尖峰。",
     "condition": "八段类型的频带。其他类型的频点取决于所选网络。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Output EQ · 1 kHz",
     "group": "Output EQ · 图示均衡",
     "detail": "音符中心和口鼻感，轻推可使独奏更靠前。 以相邻推子做小幅过渡可避免孤立的尖峰。",
     "condition": "八段类型的频带。其他类型的频点取决于所选网络。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Output EQ · 2 kHz",
     "group": "Output EQ · 图示均衡",
     "detail": "拨弦咬劲和语言般的清晰度，双线圈发闷时可少量提升。 以相邻推子做小幅过渡可避免孤立的尖峰。",
     "condition": "八段类型的频带。其他类型的频点取决于所选网络。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Output EQ · 4 kHz",
     "group": "Output EQ · 图示均衡",
     "detail": "拨片存在感与失真棱角，刺耳时可微削。 以相邻推子做小幅过渡可避免孤立的尖峰。",
     "condition": "八段类型的频带。其他类型的频点取决于所选网络。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Output EQ · 8 kHz",
     "group": "Output EQ · 图示均衡",
     "detail": "最上端沙粒和空气感，配全频监听可检查高频是否过硬。 以相邻推子做小幅过渡可避免孤立的尖峰。",
     "condition": "八段类型的频带。其他类型的频点取决于所选网络。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=12"
    },
    {
     "name": "Power Amp Modeling",
     "group": "Power Amp · 后级",
     "detail": "对当前 Amp 通道开关功放部分。可给接真实功放的支路只保留前级，同时让送调音台的另一路继续使用完整建模。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=13",
     "range": "Off / On"
    },
    {
     "name": "Power Tube Type",
     "group": "Power Amp · 后级",
     "detail": "选择功率管或晶体管后级特性。先固定 Master 再换类型，对比重拨时的压缩、泛音与低频回弹；Jazz 120 的当前默认是 Transistor。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=13",
     "range": "5881、6L6GB、EL34 MULL、EL84/6BQ5、6L6GC GE、6V6GT GE、KT66 GEN、KT88 GEN、6550 SVET、6973、6AQ5、300B、KT77 JJ、6CA7 JJ、6L6GC JJ、EL34 JJ、EL84 JJ、KT66 JJ、KT88 JJ、6CA7 AMP、EL34 SVET、6L6GC SVET、6V6GT TUNG、EL84 MULL、6550 TUNG、TRANSISTOR"
    },
    {
     "name": "Power Tube Grid Bias",
     "group": "Power Amp · 后级",
     "detail": "调整固定偏压后级的静态工作点。低值靠近 B 类，正负半周衔接的失真更明显；高值向 A 类方向移动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=13",
     "condition": "阴极自偏压型通常改为显示 Cathode Resistance。"
    },
    {
     "name": "Negative Feedback",
     "group": "Power Amp · 后级",
     "detail": "增加负反馈会使功放响应较平、低频较紧、过载转折较陡；减少会让音箱负载的共振更突出并较早出现柔软的后级破音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=13"
    },
    {
     "name": "Power Tube Hardness",
     "group": "Power Amp · 负载与偏压颤音",
     "detail": "控制功率管从线性到削波的弯折。提高会更突然地削顶，降低可令重音边缘更软；推高 Master 后最易听出。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=14"
    },
    {
     "name": "Transformer Matching / XFormer Matching",
     "group": "Power Amp · 负载与偏压颤音",
     "detail": "调整输出变压器的等效初级阻抗。1.0 为标称值；降低倾向于开阔且颗粒更硬，提高会增加压缩、让削波圆滑。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=14",
     "range": "1.0 = 标称阻抗"
    },
    {
     "name": "Speaker Impedance",
     "group": "Power Amp · 负载与偏压颤音",
     "detail": "表示扬声器标称阻抗与功放输出档的比值。0.5 可模拟 4 Ω 箱体接 8 Ω 输出，2.0 可模拟 16 Ω 接 8 Ω；是虚拟负载设置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=14"
    },
    {
     "name": "Bias Trem Frequency",
     "group": "Power Amp · 负载与偏压颤音",
     "detail": "偏压颤音每秒摆动速度。先提高 Depth，再根据乐句节拍调快慢；重拨时调制强度会自然减轻。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=14"
    },
    {
     "name": "Bias Trem Depth",
     "group": "Power Amp · 负载与偏压颤音",
     "detail": "偏压随 LFO 摆动的幅度。高值时尾音会明显起伏，某些管型还会出现交越失真；设为零可关闭这种颤音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=14"
    },
    {
     "name": "Supply Sag",
     "group": "Power Supply · 供电",
     "detail": "改变电源内阻造成的供电下垂。推大 Master 后，提高 Sag 可让重音被压住、随后回弹；低值通常更直接。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=14"
    },
    {
     "name": "B+ Time Constant",
     "group": "Power Supply · 供电",
     "detail": "决定高压电源响应负载变化的速度。较短时拨片起音后电压较快下垂；极端设置会使电源纹波和伴随音更明显。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=14"
    },
    {
     "name": "Supply Type / Power Type",
     "group": "Power Supply · 供电",
     "detail": "选择 AC 或 DC 模拟供电。AC 会加入整流纹波的影响，DC 可用于听清电源下垂而避开交流纹波。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=14"
    },
    {
     "name": "AC Line Frequency",
     "group": "Power Supply · 供电",
     "detail": "选择 50 或 60 Hz 市电。影响交流电源纹波及其伴随音的频率，不改变弹奏音高。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=14",
     "condition": "AC 电源模式。"
    },
    {
     "name": "Variac",
     "group": "Power Supply · 供电",
     "detail": "改变虚拟输入电压相对标称市电的比例。调低可改变余量与功放的破音反应；模型会补偿部分响度变化。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=14"
    },
    {
     "name": "Screen Frequency",
     "group": "Power Supply · 供电",
     "detail": "设置功率管帘栅供电滤波器的共振频率，使供电响应集中于不同频率。与 Screen Q 配合，用持续双音比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=14"
    },
    {
     "name": "Screen Q",
     "group": "Power Supply · 供电",
     "detail": "决定帘栅滤波共振的尖锐程度。提高会使 Screen Frequency 附近的作用更集中；低 Q 更宽缓。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=14"
    },
    {
     "name": "LF Resonance Frequency",
     "group": "Speaker · 扬声器与变压器",
     "detail": "移动扬声器阻抗曲线的低频峰。把峰移过常弹的低音区，可找出箱体最有冲击力或最容易隆起的位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=15"
    },
    {
     "name": "LF Resonance Q",
     "group": "Speaker · 扬声器与变压器",
     "detail": "调整低频阻抗峰的宽窄。高 Q 让少数音高更明显；低 Q 将同一作用分布到较宽低频。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=15"
    },
    {
     "name": "LF Resonance",
     "group": "Speaker · 扬声器与变压器",
     "detail": "改变低频峰的高度，从而改变后级输出在共振处的起伏。负反馈较少时影响通常更突出。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=15"
    },
    {
     "name": "HF Resonance Frequency",
     "group": "Speaker · 扬声器与变压器",
     "detail": "移动高频阻抗上升的特征频率。调整后比较高把位音与拨片音的亮度，同时保持 Cab 麦克风不动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=15"
    },
    {
     "name": "HF Resonance",
     "group": "Speaker · 扬声器与变压器",
     "detail": "改变高频负载的起伏。后级与虚拟扬声器的相互作用越强，变动越易听见。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=15"
    },
    {
     "name": "HF Slope",
     "group": "Speaker · 扬声器与变压器",
     "detail": "改变音圈电感影响阻抗曲线的坡度。小值偏重中频，大值可能使中频相对后退、高频变亮；可从约 3.7 开始听。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=15"
    },
    {
     "name": "Cabinet Resonance",
     "group": "Speaker · 扬声器与变压器",
     "detail": "缩放选定的扬声器阻抗曲线对共振的影响。要保留峰的位置、只收敛或放大其效果时先用它。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=15"
    },
    {
     "name": "Speaker Drive",
     "group": "Speaker · 扬声器与变压器",
     "detail": "模拟扬声器大行程下的失真和轻微压缩。推高后重音开始带毛边；与 Master、Speaker Breakup 联动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=15"
    },
    {
     "name": "Speaker Thump",
     "group": "Speaker · 扬声器与变压器",
     "detail": "模拟大动态拨弦时的低频冲击。小值偏保守，5.0 约对应功放与扬声器额定功率相当的情况。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=15"
    },
    {
     "name": "Speaker Compression",
     "group": "Speaker · 扬声器与变压器",
     "detail": "模拟喇叭音圈功率压缩与后级的相互作用。大的连续和弦会比轻弹更易被压平；手册建议真实管后级加琴箱时设为零。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=15"
    },
    {
     "name": "Speaker Compliance",
     "group": "Speaker · 扬声器与变压器",
     "detail": "改变悬边／悬架的非线性弹性。用相同的强弱拨弦比较回弹与低频失真；50% 是常见扬声器的参考值。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=15"
    },
    {
     "name": "Transformer LF / XFormer Low Freq",
     "group": "Speaker · 扬声器与变压器",
     "detail": "改变输出变压器低端带宽。提高低端截止点会让次低频更早滚降，调整后比较闷音的紧实程度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=15"
    },
    {
     "name": "Transformer HF / XFormer Hi Freq",
     "group": "Speaker · 扬声器与变压器",
     "detail": "改变输出变压器高端带宽。降低上限可使后级更暗、更平滑；提高上限保留更多高次谐波。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=15"
    },
    {
     "name": "Transformer Drive / XFormer Drive",
     "group": "Speaker · 扬声器与变压器",
     "detail": "改变虚拟铁芯饱和程度。提高近似较容易饱和的小变压器，重音会出现更明显的粗糙谐波；33.02 更新了此建模算法。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=15"
    },
    {
     "name": "Input Dynamics",
     "group": "Dynamics · 动态",
     "detail": "负值压缩输入，弱音靠近强音；正值扩展输入，手感更跳、强弱分界更明显。零点适合还原原来的动态反应。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=16"
    },
    {
     "name": "Output Compression",
     "group": "Dynamics · 动态",
     "detail": "改变输出压缩比。提高可使延音较稳，压得过深会削弱重音；结合增益衰减表与 Threshold 判断。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=16"
    },
    {
     "name": "Compressor Type",
     "group": "Dynamics · 动态",
     "detail": "Output 直接压输出；Feedback 还调节输入驱动量；Gain Enhancer 模拟大声播放时放大器与吉他间的声学增强。三者的轻重拨反应不同。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=16"
    },
    {
     "name": "Compressor Threshold",
     "group": "Dynamics · 动态",
     "detail": "阈值越低，较轻的音也会触发输出压缩；提高后主要压强音。用重拨与尾音轮流测试。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=16"
    },
    {
     "name": "Compressor Clarity",
     "group": "Dynamics · 动态",
     "detail": "改变输出压缩器对低频的处理。调高时可听低音是否变清晰；应在压缩实际产生增益衰减时比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=16"
    },
    {
     "name": "Speaker Time Constant",
     "group": "Dynamics · 动态",
     "detail": "扬声器音圈加热与散热的时间常数。缩短使功率压缩更快介入和恢复；延长会随连续弹奏逐渐累积。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=16",
     "condition": "Speaker Compression 大于零时最明显。"
    },
    {
     "name": "Master Bias Excursion",
     "group": "Dynamics · 动态",
     "detail": "整体缩放本模型内各级偏压漂移。100% 保留各级自己的设定；降低可使重拨后的偏压变化更小，部分原型默认即为零。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=16"
    },
    {
     "name": "Input Select",
     "group": "Advanced · 路由与音调网络",
     "detail": "决定单声道 Amp 如何接收立体声输入。Left、Right 各取单侧，Sum L+R 合并；双轨左右已不同的时候，先选正确的一侧。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=17"
    },
    {
     "name": "Output Mode",
     "group": "Advanced · 路由与音调网络",
     "detail": "FRFR 用于全频监听或录音；SS Pwr Amp + Cab 对应电压驱动的晶体管后级和真实吉他箱体，改变扬声器压缩建模的处理方法。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=17"
    },
    {
     "name": "Tonestack Type",
     "group": "Advanced · 路由与音调网络",
     "detail": "换用其他被动音调网络会改变三段之间的交互。Active 模式的三个频带独立，可各提升或衰减 12 dB；换网后再检查 Tonestack Freq。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=17",
     "range": "Active、Default、Brownface、Blackface、Bassguy、Top Boost、Plexi、Boutique、Hi Power、USA Normal、USA Fat、Recto1 Org、Recto1 Red、Skyline、German、Jr Blues、Wrecker 1、Neutral、CA3+SE、Freyer D60、Mr Z 38 Sr、Euro Uber、PVH 6160、Solo 100、Corncob、XTC、Carolann、Citrus、Brit JM45、USA Rhy、Recto2 Org、Recto2 Red Vntg、Shiver Cln、Cameron、Brit JVM 0D1、Brit JVM 0D2、5153 Green、5153 Blue、5153 Red、Brit Super、Div13 CJ、Badger 18、Atomica、Spawn Rod、Badger 30、Brit Silver、Super Verb、Hot Kitty、Vibrato-King"
    },
    {
     "name": "Tonestack Freq",
     "group": "Advanced · 路由与音调网络",
     "detail": "移动音调网络的中心频率。降低或提高，会让原先 Mid 与相邻频段操作的区域一起移动；适合微调原型中频落点。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=17"
    },
    {
     "name": "Tonestack Location",
     "group": "Advanced · 路由与音调网络",
     "detail": "Pre 在前级前，Pre-Mid 在早期三极管后，Mid 在最后两级之间，Post 在前后级之间，End 在功放后。越靠前，均衡越能改变过载成分。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=17"
    },
    {
     "name": "Preamp Sag",
     "group": "Advanced · 路由与音调网络",
     "detail": "开启模拟一体式箱头共享电源造成的前级供电下垂；关闭接近独立前级和后级。推动后级时比较前级是否也跟着变软。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=17"
    },
    {
     "name": "Preamp Tube Hardness",
     "group": "Advanced · 路由与音调网络",
     "detail": "低值使前级三极管较缓地进入饱和；高值带来较多高次泛音，拨片感更明显。可和 Preamp Bias 一起调。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=17"
    },
    {
     "name": "Triode 1 Plate Freq",
     "group": "Advanced · 前级、阴极跟随器",
     "detail": "设置最后两级中第一级的阳极低通转折点。降低会在下一失真级之前先磨掉高频，因此会改变后来产生的谐波。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Triode 2 Plate Freq",
     "group": "Advanced · 前级、阴极跟随器",
     "detail": "设置末级前级三极管的阳极低通转折点。降低使离开这级的毛刺变柔；与前一级分别微调可改变削波层次。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Preamp Bias",
     "group": "Advanced · 前级、阴极跟随器",
     "detail": "改变末级前级管的静态偏压。接近零通常偏奇次谐波，偏离后偶次成分增加；用刚好破音的单音最容易辨别。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Preamp Bias Excursion",
     "group": "Advanced · 前级、阴极跟随器",
     "detail": "决定前级末级在过载时偏压会偏移多少。提高后起音与衰减阶段的谐波比例差异更明显。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Cathode Follower Compression",
     "group": "Advanced · 前级、阴极跟随器",
     "detail": "模拟阴极跟随器在被推过头时产生的压缩。提高后重拨更容易被收住；应在有该级的原型上用较高 Gain 比较。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Cathode Follower Harmonics",
     "group": "Advanced · 前级、阴极跟随器",
     "detail": "改变相邻管级通过阴极跟随器相互作用的强度。提高会使失真边缘更软，并改变谐波的层次感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Master Vol Trim",
     "group": "Advanced · 后级电路",
     "detail": "缩放 Master Volume 的增益范围。1.0 为原设计；提高可让相同主音量刻度下后级更早开始压缩。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Master Vol Cap",
     "group": "Advanced · 后级电路",
     "detail": "改变跨接在 Master 电位器上的亮音电容。主音量没有开满时最容易比较；电容值影响有多少高频能绕过电位器。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Master Vol Location",
     "group": "Advanced · 后级电路",
     "detail": "Pre-PI 在倒相级前，Post-PI 在后，Pre-Triode 在更早的管级。会改变保留多少倒相级过载；HiPower 类通常用 Pre-Triode。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Presence Frequency",
     "group": "Advanced · 后级电路",
     "detail": "调整后级 Presence 调节所作用的高频范围。先保持 Presence 相同，再找出拨片尖峰最舒服的位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Depth Frequency",
     "group": "Advanced · 后级电路",
     "detail": "移动后级 Depth 的作用区域，用它区分要加强的是低音弦基音还是稍高的箱体冲击感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Power Tube Mismatch",
     "group": "Advanced · 后级电路",
     "detail": "让推挽后级两侧的增益出现差异。零为匹配；提高可使剪切不对称，听单音泛音与尾音纹理。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Cathode Resistance",
     "group": "Advanced · 后级电路",
     "detail": "阴极自偏压电阻的阻值。提高会令偏压更负、趋向 B 类，交越失真增加。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18",
     "condition": "阴极自偏压设计，例如若干 Class-A 与 Tweed。"
    },
    {
     "name": "Cathode Time Const",
     "group": "Advanced · 后级电路",
     "detail": "阴极偏压 RC 网络对动态变化的时间尺度。短时随拨弦更快移动，长时偏压恢复较慢。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18",
     "condition": "阴极自偏压型号。"
    },
    {
     "name": "PI Bias Excursion",
     "group": "Advanced · 后级电路",
     "detail": "改变倒相级过驱后的偏压漂移幅度。提高后，强起音过后的质感变化更明显；应让后级实际受到驱动。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Pwr Tube Bias Excursion",
     "group": "Advanced · 后级电路",
     "detail": "改变功率管栅极受过驱时的动态偏压漂移。增大可加强重音后短暂的压缩和恢复感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Plate Suppressor Diodes",
     "group": "Advanced · 后级电路",
     "detail": "开关功率管阳极吸收二极管，用于限制电感反冲产生的尖峰。开启可减少高阶谐波的沙粒感。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=18"
    },
    {
     "name": "Speaker Impedance Curve",
     "group": "Advanced · 扬声器设置与输出",
     "detail": "选择功放所见的频率相关负载。可选阻性负载及不同箱体曲线；与 Cab 中录制的声学 IR 可独立搭配。选曲线后再用 Cabinet Resonance 调强度。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=19",
     "range": "当前固件中核对的选项：1x10 BF Princetone、1x10 Metro Blues、1x10 Princetone NR、1x10 SF Princetone、1x12 AC-20 DLX、1x12 AST BV25、1x12 Black Magick、1x12 Blankenship V30、1x12 Brit G12H55、1x12 Brit G12H75、1x12 Brit G12T、1x12 Brit JM T652 Pre-Rola、1x12 Car Ambler、1x12 Citrus CV30、1x12 Class-A 15W、1x12 Class-A 15W Blue、1x12 Deluxe Oxford、1x12 Deluxe Tweed、1x12 Deluxe Verb、1x12 Deluxe Verb RI、1x12 Dirty Shirley EV12L、1x12 Div13 CJ11、1x12 Friedman、1x12 G12T-75、1x12 Hot Kitty、1x12 JR Blues、1x12 Scholz、1x12 Suhr ACE50、1x12 Tweed Alnico Blue、1x12 Tweed C12Q、1x12 Tweed Emmi、1x12 USA Ext EV12L、1x12 V30、1x12 Vibrato Lux、1x15 Heart Key、1x15 Portabass、1x15 Vibrato Verb、1x8 5F1 Tweed、1x8 Princetone、2x10 Heart Key、2x10 Super、2x10 Vibrato Lux、2x12 5153 Stealth、2x12 Band Commander SRO、2x12 Bassbuster、2x12 Bassguy、2x12 Citrus JR CV30、2x12 Class-A 30W、2x12 Class-A 30W Pre-Rola、2x12 Class-A 30W Silver、2x12 Class-A Greenback、2x12 Dizzy RV、2x12 Double Verb、2x12 Double Verb SF、2x12 Godzilla、2x12 Guy Tron Alnico Blue、2x12 Jazz 120、2x12 Lead 80、2x12 Match Chief、2x12 Matchbox DC-30、2x12 Recto、2x12 Two Stone 1265、2x12 TX Star、2x12 USA C90 Open Back、4x10 Bassguy、4x10 Bassguy RI、4x10 Brit JM45、4x10 Super Verb、4x10 SV Bass、4x12 1960B Creamback、4x12 1960BV、4x12 5153、4x12 5153 Stealth、4x12 Basketweave、4x12 Brit 1960B T1221、4x12 Brit 1960B T75、4x12 Brit 800、4x12 Brit AX、4x12 Brit Greenback、4x12 Brit TV、4x12 Citrus、4x12 Citrus 70s、4x12 Euro、4x12 Friedman、4x12 Hipower、4x12 Hipower Lindsey B、4x12 Hipower Pete T、4x12 Lerxst Omega、4x12 London Town Tall、4x12 PVH 6160、4x12 Recto Large、4x12 Recto Slant、4x12 Recto Small、4x12 Recto Straight、4x12 Rumble、4x12 Solo 100、4x12 USA MC90、4x12 USA Semi-Open、8x10 SV Bass、Double Notes Loadbox、Load Box LB-2 UK、Load Box LB-2 US、Oxbow Loadbox、Resistive Load、Suhr Reactive Load"
    },
    {
     "name": "Auto DynaCab Impedance",
     "group": "Advanced · 扬声器设置与输出",
     "detail": "自动让 Amp 使用对应 Cab 的首槽 DynaCab 阻抗曲线。两个 Amp 配两个 Cab 时按序对应；只有 Cab 1 时两个 Amp 都跟随它。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=19"
    },
    {
     "name": "Speaker Breakup",
     "group": "Advanced · 扬声器设置与输出",
     "detail": "Soft 较圆，Medium 居中，Hard 的破音较粗粝。保持扬声器驱动量相同，比较失真纹理。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=19",
     "condition": "Speaker Drive 大于零才有作用。",
     "range": "Soft / Medium / Hard"
    },
    {
     "name": "NFB Compensation",
     "group": "Advanced · 扬声器设置与输出",
     "detail": "补偿调整负反馈时伴随的音量变化，便于做等响比较。关闭后会听到反馈量对原始输出电平的影响。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=19"
    },
    {
     "name": "Level",
     "group": "Advanced · 扬声器设置与输出",
     "detail": "设置整块的最终电平，匹配清音与主音场景的响度。它位于放大器建模之后，适合在 Gain 与 Master 确定后再调整。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=19",
     "range": "−80 至 +20 dB"
    },
    {
     "name": "Balance",
     "group": "Advanced · 扬声器设置与输出",
     "detail": "将 Amp 输出在左右声道间分配，居中适合单路主音；双 Amp 并联时可各自放到不同声像位置。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=19"
    },
    {
     "name": "Bypass",
     "group": "Advanced · 扬声器设置与输出",
     "detail": "决定当前场景中 Amp 模块是否工作。切换前检查 Bypass Mode，以便判断旁通后是传递干信号还是静音。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=19"
    },
    {
     "name": "Bypass Mode",
     "group": "Advanced · 扬声器设置与输出",
     "detail": "Thru 让原输入穿过旁通的 Amp；Mute 将该支路关闭。并联两路做 A/B 时常用 Mute，以免另一支路漏出干琴。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=19"
    },
    {
     "name": "Overdrive Volume / Ratio / Lead Master",
     "group": "Tone · 前面板",
     "detail": "控制过载级的输出音量，与 Overdrive 的失真量可分开调。在带亮音电容的主音量前提高 Master，再用此项收低电平，可改变亮度而不过度推动功放。",
     "condition": "部分 Dumble 型号，例如 ODS-100、Two Stone、Fox ODS 和 Bludojai 的部分设置。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "Channel A / B / C / D",
     "group": "通道与场景",
     "detail": "同一 Amp 实例可保存四套独立的 Type、音调、功放和高级设置。用场景调用不同通道可切换整套放大器，或让同一机型在不同主音量工作。",
     "source": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=10"
    },
    {
     "name": "Scene Ignore",
     "group": "通道与场景",
     "detail": "打开后场景切换不再重设这个块的当前通道和旁通状态；适合用独立脚踏来切换放大器并跨场景保持当时的选择。",
     "range": "Off / On",
     "source": "https://www.fractalaudio.com/downloads/manuals/axe-fx-3/Axe-Fx-III-Owners-Manual.pdf"
    },
    {
     "name": "七段 GEQ · 100 Hz",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责低音底部和厚度。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "七段 GEQ · 200 Hz",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责低中频的厚度与闷胀。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "七段 GEQ · 400 Hz",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责低中频的厚度与闷胀。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "七段 GEQ · 800 Hz",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责中频轮廓与和弦清晰度。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "七段 GEQ · 1.6 kHz",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责中频轮廓与和弦清晰度。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "七段 GEQ · 3.2 kHz",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责高音弦的咬劲和齿感。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "七段 GEQ · 6.4 kHz",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责高频延伸和拨片细节。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "五段 Passive GEQ · Low",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责低音底部和厚度。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "五段 Passive GEQ · Lo-Mid",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责低中频的厚度与闷胀。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "五段 Passive GEQ · Mid",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责中频轮廓与和弦清晰度。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "五段 Passive GEQ · Hi-Mid",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责高音弦的咬劲和齿感。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "五段 Passive GEQ · High",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责高频延伸和拨片细节。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "四段 JMPre-1 GEQ · Bass",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责低音底部和厚度。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "四段 JMPre-1 GEQ · Mid",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责低中频的厚度与闷胀。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "四段 JMPre-1 GEQ · Treble",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责中频轮廓与和弦清晰度。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "四段 JMPre-1 GEQ · Presence",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责高频延伸和拨片细节。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "四段 Passive GEQ · Low",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责低音底部和厚度。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "四段 Passive GEQ · Lo-Mid",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责低中频的厚度与闷胀。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "四段 Passive GEQ · Hi-Mid",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责中频轮廓与和弦清晰度。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "四段 Passive GEQ · High",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责高频延伸和拨片细节。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "三段 GEQ · Low",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责低音底部和厚度。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "三段 GEQ · Mid",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责中频轮廓与和弦清晰度。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "name": "三段 GEQ · High",
     "group": "Output EQ · 图示均衡",
     "detail": "选择该图示均衡类型后，这个推子负责高频延伸和拨片细节。在 OUTPUT 位置可直接调整成品音色；放在输入前会改变进入失真电路的频谱。",
     "condition": "只在对应的 Output EQ Type 下显示。",
     "source": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    }
   ],
   "sources": [
    {
     "title": "Fractal · Blocks Guide 2026 年 11 月版，Amp 章（印刷页 9–18）",
     "url": "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=10"
    },
    {
     "title": "Fractal · Axe-Fx III 33.02 固件和 Release Notes（型号名与后续变更）",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/33p0/axefxiii_dsp_rel_33p02.zip"
    },
    {
     "title": "Big Saurus · Axe-Fx III 映射（CC BY 4.0，型号与原型资料经校正并附中文说明）",
     "url": "https://github.com/BigSaurus/axefx-sysex-maps"
    },
    {
     "title": "Big Saurus · Axe-Edit Tone 页面逐型号观察（2026-07-03，CC BY 4.0；中文整理）",
     "url": "https://github.com/BigSaurus/axefx-sysex-maps/blob/main/maps/display_label_index.json"
    },
    {
     "title": "Creative Commons Attribution 4.0 许可",
     "url": "https://creativecommons.org/licenses/by/4.0/"
    },
    {
     "title": "Fractal Audio Wiki · 放大器原型索引（社区维护）",
     "url": "https://wiki.fractalaudio.com/wiki/index.php?title=Amp_models"
    },
    {
     "title": "Ares 12.05 型号档案（用于旧电路／通道对照）",
     "url": "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf"
    },
    {
     "title": "Fractal · 艺术家预设",
     "url": "https://www.fractalaudio.com/artist-preset-series/"
    },
    {
     "title": "Fractal · 28.06 厂库预设",
     "url": "https://www.fractalaudio.com/downloads/firmware-presets/axe-fx-3/28p0/Axe-Fx-III-Factory-Preset-Banks-28p06.zip"
    }
   ],
   "works": [
    {
     "title": "Billy Idol《Rebel Yell》· Steve Stevens 艺术家预设",
     "detail": "原演奏者的官方分享包含 Stevens Rebel Yell，说明书列出 Scene 2 的 Raygun 控制。打开 Amp 1 的 A 通道可见 Atomica High；这里的证据是艺术家重现作品的数字预设。",
     "url": "https://www.fractalaudio.com/downloads/misc/SteveStevensFractalAudioPresets.zip"
    },
    {
     "title": "Pete Thorn · Pete CCV Metal",
     "detail": "在此官方预设中，Amp 1 的 A 通道是 Cameron CCV 2C；可用它试听该开关组合的重型节奏包络。",
     "url": "https://www.fractalaudio.com/downloads/misc/PeteThornFractalAudioPresets.zip"
    },
    {
     "title": "Devin Townsend · DEVIN TOWNSEND",
     "detail": "在其公开预设中，Amp 1 的 A/D 保存 Herbie CH3，B 为 Deluxe Verb Normal，C 为 ODS-100 Ford PAB Mid。可对照三种前级在同一个预设中的处理。",
     "url": "https://www.fractalaudio.com/downloads/misc/DevinTownsendFractalAudioPresets.zip"
    }
   ]
  }
 ]
});
