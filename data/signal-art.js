// Curve drawings show an example setting. Device drawings carry their own visual references.
const filterDrawings = {
  'Null': ['flat', '平坦的幅频响应'], 'All-Pass': ['allpass', '幅度平坦，虚线表示相位变化'],
  'Low-Pass': ['lowpass', '低通响应'], 'High-Pass': ['highpass', '高通响应'],
  'Band-Pass': ['bandpass', '带通响应'], 'Notch': ['notch', '窄带陷波'],
  'High-Shelf': ['highshelf', '高架提升示例'], 'High-Shelf 2': ['highshelf2', '高架过渡形状示例'],
  'Low-Shelf': ['lowshelf', '低架提升示例'], 'Low-Shelf 2': ['lowshelf2', '低架过渡形状示例'],
  'Peaking': ['peak', '钟形提升示例'], 'Peaking 2': ['peak2', '宽钟形提升示例'],
  'Tilt EQ': ['tilt', '高低频绕中心反向倾斜'], 'Ladder Filter': ['ladder', '带谐振峰的低通响应'],
  'Feedback Comb': ['combback', '反馈产生的周期性共振峰'], 'Feedforward Comb': ['combforward', '直达与延时叠加形成梳状凹口'],
  'Auto-Wah': ['sweep', '随时间移动的滤波峰'], 'Envelope Filter': ['envelope', '包络随拨弦变化'],
  'Touch-Ladder': ['ladder', '力度控制的梯形滤波'], 'Touch-Wah': ['envelope', '力度与滤波包络']
};
const reverbDrawings = {
  Chamber: ['chamber','回声室反射路径'], Room: ['room','小空间内的早期反射'],
  Hall: ['hall','大厅空间'], Spring: ['spring','弹簧中的机械振动'], Plate: ['plate','悬置钢板与激振点'],
  Huge: ['huge','大尺度空间'], Cloud: ['cloud','云状扩散尾音'], Echo: ['echo','可辨的回声脉冲'], Sfx: ['sfx','创意空间算法']
};
const ge7Reference='https://www.boss.info/CA/products/ge-7/';
function signalIllustration(block, model) {
  const name=model.name, source=block.sources[0]?.url;
  let draw;
  if(block.id==='filter') draw=filterDrawings[name];
  if(block.id==='peq') draw=filterDrawings[name]||({
    Shelving: ['highshelf','架式提升示例'], 'Shelving 2': ['highshelf2','架式过渡曲线示例'],
    Blocking: ['blocking','边缘频带高通与低通示意']
  })[name];
  if(block.id==='reverb') draw=reverbDrawings[model.group];
  if(block.id==='ir') draw=name==='Parallel'?['parallel','双路并联卷积']:['series','双路串联卷积'];
  if(block.id==='nam') {
    const icon=({'Amp Head':'amp','Amp+Cab':'cab','Full-Rig':'nam',Pedal:'drive',Other:'nam'})[name];
    if(icon)return {file:'blocks',symbol:icon,kind:'配置示意',label:model.prototype,source};
  }
  if(block.id==='geq') {
    if(name==='7 Band Pedal'||name==='7 Band Bass Pedal') return {file:'signals',symbol:'ge7',kind:name==='7 Band Pedal'?'原型外观':'系列外观',label:name==='7 Band Pedal'?'BOSS GE-7 · 七段推子与独立电平推子':'BOSS 七段 EQ 系列 · 以 GE-7 面板为例',source:ge7Reference};
    if(name==='4 Band JMPre-1') return {file:'signals',symbol:'jmp1',kind:'原型外观',label:'Marshall JMP-1 · 单层机架前级面板',source:'https://www.drtube.com/marshall-jmp1/'};
    if(name==='5 Band Mark') return {file:'signals',symbol:'sliders-5',kind:'配置示意',label:'MESA/Boogie Mark 系列 · 五段图示均衡区',source:'https://legacy.mesaboogie.com/amplifiers/electric/mark-series/mark-five/head.html'};
    const bands=parseInt(name,10);
    if([3,4,5,7,8,10].includes(bands))draw=['sliders-'+bands,bands+' 个可调频段示意'];
  }
  if(block.id==='pitch' && name==='Classic Whammy') return {file:'signals',symbol:'whammy',kind:'系列外观',label:'DigiTech Whammy · 以第五代的踏板与选择器布局为例',source:'https://digitech.com/dp/whammy/'};
  if(!draw && ['delay','megatap','multitap','plex','chorus','pitch','flanger'].includes(block.id)) {
    const family=modelFamily(block,model,modelAxis(block));
    if(/磁带/.test(family)&&/tape/i.test(name)) draw=['reels','磁带与磁头路径示意'];
    else if(/BBD/i.test(name)) draw=['bbd','桶链式延时的逐级传递'];
    else if(/倒吸包络|渐强/.test(family)) draw=['swell','音量包络与尾音'];
    else if(/立体声与摇像|移动声像/.test(family)) draw=['stereo','声音在双通道间的分布'];
    else if(/扩散与混响|扩散与氛围/.test(family)) draw=['diffuse','离散回声渐密为尾音'];
    else if(/微移调|微失谐/.test(family)) draw=['detune','音高略有偏移的声部'];
    else if(name==='Arpeggiator') draw=['stairs','随时间阶梯式改变音高'];
    else if(name==='Octave Divider') draw=['octaves','分频前后的周期关系'];
  }
  return draw ? {file:'signals',symbol:draw[0],label:draw[1],kind:'功能示意',source} : null;
}
