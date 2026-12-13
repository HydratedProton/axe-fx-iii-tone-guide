// DynaCab comparisons use the display names from the atlas. Proposed listening
// tests keep the microphone and amplifier fixed unless a second pass is noted.
(() => {
  'use strict';
  const cab = window.ATLAS_PARTS.flatMap(p => p.blocks || []).find(b => b.id === 'cab');
  if (!cab) return;
  const byName = new Map(cab.models.map(m => [m.name, m]));
  const wiki = 'https://wiki.fractalaudio.com/wiki/index.php?title=Cab_models';
  const guide = 'https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=22';
  const notes = cab.sources?.find(s => s.url?.endsWith('.zip'))?.url;
  const friedman = 'https://friedmanamplification.com/shop/cabs/friedman-412/';

  function compare(group, entries) {
    for (const [name, difference, source] of entries) {
      const m = byName.get(name);
      if (!m) continue;
      m.compareGroup = group;
      m.difference = difference;
      m.compareSource = source || (m.source === notes ? guide : wiki);
    }
  }

  cab.compareHint = '只听箱体时，先关 Amp 的 Auto DynaCab Impedance，固定阻抗曲线。用同一段录音、同一支话筒和相同的 Position、Distance，逐个独听，用 Cab 的 Mix 页总 Level 配平响度。单路 IR 的 Level 无效，多路时它调混合比例。最后再开自动阻抗，听整套搭配。';

  compare('Friedman 4×12 混装箱', [
    ['4x12 Friedman GB', '同一只 Friedman 混装箱里，这一路拾取 Greenback，另一条拾取 V30，两者共用箱体阻抗曲线。先独听同一个开放和弦，比较三、四弦的厚度和高音弦的毛边。', wiki],
    ['4x12 Friedman V30', '同一只箱装有两只 Greenback 和两只 V30，这一路对准 V30。先与 GB 等响听拨片起音，再开启 Auto Align，把 V30 从低电平慢慢混入 GB，听主音何时能穿过伴奏。', friedman]
  ]);

  compare('MESA Rectifier 直面与斜面', [
    ['4x12 Recto Straight', 'Straight 是直面箱。用同一条低弦闷音对照 Slant，注意根音的厚度和停弦后的低频拖尾，再把两边话筒拉远相同距离复听。'],
    ['4x12 Recto Slant', 'Slant 指原箱的斜面结构，话筒位置仍由 Position 独立控制。和 Straight 用同样的近距离设置弹双音，听拨片亮边是否更突出，再把两支话筒等量移向纸盆外缘。']
  ]);

  compare('Marshall 1960 箱型与单元', [
    ['4x12 1960TV', '高身斜面箱配 Greenback，和 1960B T1221 对照时箱型也变了。弹持续低音上叠加的高音和弦，听低频共鸣与中频重心一起怎样变化。'],
    ['4x12 1960B T1221 Pre-Rola', '三款 1960B 都标为直面箱，这一款指定早期 T1221。先用中等增益对照 Creamback，听和弦中间几根弦的纹理，再切 T75 听低音闷弦。'],
    ['4x12 1960B T75', 'T75 对应 G12T-75 系列。与 T1221 配平后，用低弦短促闷音接高把位推弦，分别比较低音冲击和高音边缘。', 'https://celestion.com/blog/celestion-g12t-75-impulse-response-available-now/'],
    ['4x12 1960B Creamback', '同为 1960B，这版标注 Creamback，固件清单未细分具体瓦数。和 T75 用相同的失真量扫和弦，听中频厚度能否保住内声部。']
  ]);

  compare('Matchbox 双单元与 Chiefman', [
    ['2x12 Matchbox D-30 25W', 'D-30 的 25W 与 30W 标出同一只双喇叭箱内不同的单元。先独听 25W，用轻破音和弦比较高音弦的钟鸣感与低音根音的比例。', guide],
    ['2x12 Matchbox D-30 30W', '30W 是 D-30 另一只单元的标识，切换时保持 Amp 增益不变。先和 25W 比较重拨时的中频，再打开 Auto Align 等量混合，检查是否更容易听清每根弦。', guide],
    ['2x12 Chiefman', 'Chieftain 组合音箱配定制 G12H75，与 D-30 两路的箱体和单元都有区别。先用同一支动圈话筒弹清音，再加轻过载，听和弦最上方的音何时变得突出。']
  ]);

  compare('Class-A 与 Alnico 英式箱体', [
    ['1x12 Class-A 15W Blue', '单只 Blue 和双 12 英寸 Class-A 30W 的单元与箱体都不同。固定音箱增益，弹低音空弦上方的分解和弦，比较基音与明亮泛音的平衡。'],
    ['2x12 Class-A 30W', '无后缀版对应 1963 年 AC30 的 Alnico Silver Bell。先和同为双 12 英寸的 Pre-Rola 版对照，听一、二弦齐响时的高频泛音。'],
    ['2x12 Class-A 30W Pre-Rola', '这版以 Pre-Rola 标识早期单元，保留双 12 英寸规格。和 Silver Bell 版等响弹开放和弦，先听中频密度，再把 Position 同时向外移，观察亮度差是否还在。'],
    ['1x12 AC20', 'Morgan AC20 Deluxe 配 Alnico Blue，适合与同为单 12 英寸 Blue 的 Class-A 15W 对照。用清音拨空弦和十二品泛音，听低音厚度与高音延续感。'],
    ['1x12 Brit JM T652', '这一款用 T652 编号区分单元。与 Class-A 15W Blue 在同一话筒位置弹轻破音双音，听中高频的颗粒和最亮的泛音是否落在同一处。']
  ]);

  compare('Citrus 箱体尺寸与年代', [
    ['1x12 Citrus CV30', '与 Citrus JR 一样带 CV30 标识，这款为单 12 英寸。保持近距离拾音，弹低音和高音交替的节奏，听根音能否托住高音弦。'],
    ['2x12 Citrus JR CV30', 'JR 是双 12 英寸的 CV30 版本。先与单 12 比较低弦共鸣，再切到 4x12 Citrus，听快节奏里每个停顿是否清楚。'],
    ['4x12 Citrus', '常规版对应装有 V30 的 Orange 四单元箱。与同尺寸 1970s 版保持一致的拾音条件，弹失真和弦，听三弦旋律从厚重低音里露出多少。'],
    ['4x12 Citrus 1970s', '1970s 标出七十年代箱体，固件名称没有给出单元型号。用同一段慢速低音和弦对照常规 Citrus，比较低中频共鸣和尾音里的毛边。']
  ]);

  compare('EVH 5153 箱体', [
    ['4x12 5153', '常规 5153 是四只 Celestion 的参照，现有资料未细分单元型号。先与同尺寸 Stealth 比较高速闷音，听每次落弦的边缘能否分开。'],
    ['4x12 5153 Stealth', '四单元 Stealth 标注 G12 EVH 20W，与双单元版的 G12H 不同。先和普通 5153 配平，比较高增益下中音弦的咬字，再切双单元版听低频。'],
    ['2x12 5153 Stealth', '双单元 Stealth 用 G12H，和四单元版比较时喇叭与箱体尺寸同时变化。让低音持续，再加一段高音旋律，听两层声音会不会互相遮盖。']
  ]);

  compare('Rumble 四单元 EV 扬声器', [
    ['4x12 Rumble EV12L', '同为 Dumble 4×12，这一路标为 EV-12L。先用清音交替拨低音空弦和八度音，与 EV12S 比较低频的重心。'],
    ['4x12 Rumble EV12S', 'S 后缀区分 EV-12S 单元。与 L 版用同一段微破音推弦，听拨片刚触弦的亮边和随后持续中频之间的比例。']
  ]);

  compare('Black Shadow 与 MESA 箱体', [
    ['1x10 Metro Blues', 'Subway Blues 配单只 10 英寸 Eminence Black Shadow。与 Texas Star 的 12 英寸 Celestion 版本比较时，留意低弦厚度和单音中频，两个厂牌都用了 Black Shadow 名称。'],
    ['2x12 Texas Star', 'Lone Star 双 12 英寸与 USA Mc90 都标有 Celestion C90 系单元。先用同一段饱和主音比较低中频，再切低音和弦，听伴奏空间留出多少。'],
    ['4x12 USA Mc90', '这是八十年代金属网罩 MESA 四单元箱，配 C90 系 Black Shadow。和 Texas Star 等响弹低弦断奏，听低音共鸣的持续长度是否妨碍下一拍。']
  ]);

  compare('大箱节奏与主音', [
    ['2x12 Lead 80', 'Classic Lead 80 标明扬声器型号，箱体品牌仍待确认。将它与 Solo 100 放在同一条主音后面轮换，比较持续音的中频和拨片声。'],
    ['4x12 Lerxst', 'Lerxst 的资料只确认 Celestion，具体单元待核。与 Solo 100 保持相同增益弹开放和弦，听低音持续时内声部能否单独辨认。'],
    ['4x12 Solo 100', '这是 Soldano SLO-100 的四单元箱。固定 Amp 后与 Lerxst 对照高把位长音，听哪一款能把滑弦细节留在饱和音色里。']
  ]);

  compare('小口径 Tweed 与 Princeton', [
    ['1x8 5F1 Tweed', '5F1 Champ 与 5F2 Princeton 都用单只 8 英寸扬声器。先固定同一个 Amp 弹布鲁斯双音，比较两只小箱的中频重心。'],
    ['1x8 Princetone', '这一款来自 Tweed Princeton，固件说明明确记载了 8 英寸 Jupiter 单元。和 5F1 轮换弹低音空弦，再切到 10 英寸 Princeton，比较低音在和弦里占多少空间。', notes],
    ['1x10 BF Princetone', 'BF 取自黑面板 Princeton Reverb，SF 取自银面板 Princeton。两边都关掉额外混响，用清音扫弦听高音亮边，箱体名称里的 Reverb 不会给 Cab 加混响。'],
    ['1x10 SF Princetone', '银面板和黑面板版都是单 10 英寸，适合先固定拾音位置比较。弹一段高低弦交替的切分，再把 Position 往纸盆外缘移，听哪一款仍有清楚的拨弦声。']
  ]);

  compare('Tweed 与复古单 12 英寸', [
    ['1x12 Deluxe Tweed', '5E3 Tweed Deluxe 配 Celestion Alnico Blue。和同属 Tweed 设计的 Victoria 20112 比较开放和弦，听高音弦的泛音能否从厚实的中频里冒出来。'],
    ['1x12 Tweed 20112', 'Victoria 20112 配 Eminence，Deluxe Tweed 用 Alnico Blue。用同一段轻破音低弦节奏对照，听低音延续时中频有没有盖住下一颗音。'],
    ['1x12 Black Magik', 'Supro 取样用的是 Jensen P12Q。与 Nuclear Tone 轮流播放短促双音，比较起音的粗糙边缘和停弦前的低中频。', notes],
    ['1x12 Nuclear Tone', 'Swart Atomic Space Tone 配 Mojotone BV-25m。和 Jensen P12Q 的 Black Magik 等响弹滑音，听音高上升时哪一段中频特别突出。'],
    ['1x12 Div13 CJ11', 'CJ11 配 Celestion G12M，适合与 Deluxe Tweed 的 Alnico Blue 对照。先听强力和弦的中频纹理，再同时把话筒移向中心，比较两款的高频毛边。']
  ]);

  compare('美式单 12 英寸清音', [
    ['1x12 Deluxe Verb', '黑面板 Deluxe Reverb 这一路明确标注 Jensen C12K。与棕面板 Vibrato Lux 同时关掉调制和混响，弹开放弦琶音，听低音基底和高频亮度。'],
    ['1x12 Vibrato Lux', '这款棕面板 Vibrolux 使用单 12 英寸，和 Super 6G4 的双 10 英寸配置不同。先与 Deluxe Verb 对照单线圈颈拾音器，听和弦中间几根弦的厚度。'],
    ['1x12 Jr Blues', 'Blues Junior 这条记录未确定是 Eminence 还是 Jensen。用 Deluxe Verb 的 C12K 作参照，等响比较切分节奏的清晰度，具体单元仍需另证。'],
    ['1x12 Car Ambler', 'Carr Rambler 的取样单元尚未确认。和 Jr Blues 轮流播放同一段指弹，从较靠中心的位置慢慢往外移，听高音变柔时低音是否仍清楚。']
  ]);

  compare('单 12 英寸过载与主音', [
    ['1x12 Blankenship V30', '这款单 12 英寸直接标注 V30。与 Hot Kitty 的定制 V30 比较时，先听高把位推弦的中频穿透力，再听低弦短音是否拖尾。'],
    ['1x12 Hot Kitty', 'Bad Cat Hot Cat 30 用定制 Celestion V30。与 Blankenship 配平后弹双音，比较高音一侧的亮边，再将 Position 等量向外移复听。'],
    ['1x12 G12T-100', '定制单 12 英寸箱内是 G12T-100。和 Blankenship V30 用相同高增益节奏对照，听低音停顿与高音弦齿感，保持 Amp 功率设置不变。'],
    ['1x12 Scholz', 'MojoTone West Coast 箱搭配 Scholz SugarCone Classic。和 G12T-100 在同一支话筒下听高音长句，比较延音的中频厚度以及拨片尖声。', notes],
    ['1x12 Suhr ACE50', '固件清单仅标注单 12 英寸 Suhr ACE50。与 Scholz 用相同的位置和距离弹分解和弦，听清脆起音和圆润余音的比例。']
  ]);

  compare('美式清音箱的口径与数量', [
    ['2x10 Super 6G4', '棕面板 Super 用两只 10 英寸扬声器。与四只 10 英寸的 Bassguy RI 用相同话筒比较切分和弦，听每次停弦后还剩多少低频。'],
    ['4x10 Bassguy RI', '再版 Bassman 配四只 Jensen P10，与 65 Bassguy 的双 12 英寸配置不同。固定音箱后弹一段低弦行进低音，听每一级音高是否同样清楚。'],
    ['2x12 65 Bassguy', '黑面板 Bassman 对应双 12 英寸原装单元。先和同尺寸 Double Verb 比较中低频，再和四只 10 英寸的 Bassguy RI 比较根音轮廓。'],
    ['2x12 Double Verb', 'Twin Reverb 的双 12 英寸与 65 Bassguy 尺寸相同。把两路声像都居中，弹低音加高把位和弦，听高音是否会被低音遮住。'],
    ['1x15 Vibroverb', '取自 Fender 吉他组合音箱，单只 15 英寸区别于同组双 12 和多只 10 英寸。固件 28.07 更换扬声器后重新采集，比较低音空弦时请使用同一版箱体库。', notes]
  ]);

  compare('贝斯箱体与低音单元', [
    ['1x15 Heart Key', 'Hartke 单只 15 英寸 HyDrive 可直接对照同厂双 10 英寸。以指弹轮换最低音和高八度，听低频分量与指尖摩擦声的比例。'],
    ['2x10 Heart Key', '同属 Hartke HyDrive，这款是两只 10 英寸纸铝混合振膜单元。与单 15 英寸版比较一段快速击弦，听重拍后的小音符能否分开。'],
    ['1x15 Portabass', 'Ampeg Portaflex 配 15 英寸 Eminence。先与同口径 Heart Key 比较指弹的圆润度，再切到同厂 SV Bass，听低音在伴奏里的位置。'],
    ['8x10 SV Bass', 'SV Bass 取自 Ampeg SVT 八只 10 英寸的箱体，Portabass 则是单 15 英寸。先用相同类型的话筒配平，听拨片连续八分音符的中低频颗粒。', notes]
  ]);
})();
