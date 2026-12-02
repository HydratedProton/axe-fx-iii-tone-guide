// Front views drawn from the linked equipment photographs. The same chassis serves all of its channel models.
(() => {
  const gallery = "https://archive.axefx.fr/AxeFX%20III/Docs/FAS_Amps%20Models%20Axe%20III%20Ares12.05.pdf#page=";
  const byName = new Map();
  function register(symbol, label, source, kind, names) {
    const art = Object.freeze({ file: 'amps', symbol, label, source, kind });
    for (const name of names) byName.set(name, art);
  }

  register("marshall-1959", "Marshall 1959 系列四输入箱头", gallery + 4, "系列外观", [
    "1959SLP Jumped", "1959SLP Normal", "1959SLP Treble", "Plexi 100W 1970",
    "Plexi 100W High", "Plexi 100W Jumped", "Plexi 100W Normal"
  ]);
  register("marshall-1987", "Marshall 50 W Plexi 系列四输入箱头", gallery + 4, "系列外观", [
    "1987X Jumped", "1987X Normal", "1987X Treble", "Plexi 50W 6550",
    "Plexi 50W 6CA7", "Plexi 50W 6CA7 Jumped", "Plexi 50W High 1", "Plexi 50W High 2",
    "Plexi 50W Jumped", "Plexi 50W Normal"
  ]);
  register("marshall-jmp2204", "Marshall JMP 2204 主音量箱头", gallery + 22, "原型外观", [
    "Plexi 2204"
  ]);
  register("marshall-studiovintage", "Marshall Studio Vintage SV20H 小箱头", "https://www.marshall.com/sm/en/product/studio-vintage-head", "原型外观", [
    "Plexi Studio 20"
  ]);
  register("marshall-jtm45", "Marshall JTM45 系列早期箱头", gallery + 8, "系列外观", [
    "Brit JM45", "Brit JM45 Jumped"
  ]);
  register("marshall-jcm800", "Marshall JCM800 系列双输入长面板箱头", gallery + 7, "系列外观", [
    "Brit 800 #34", "Brit 800 2203 High", "Brit 800 2203 Low", "Brit 800 2204 High",
    "Brit 800 2204 Low", "Brit 800 Mod", "Brit 800 Studio 20"
  ]);
  register("marshall-afd", "Marshall AFD100 系列箱头", gallery + 9, "系列外观", [
    "Brit AFS100 1", "Brit AFS100 2", "Brit Super"
  ]);
  register("marshall-jvm", "Marshall JVM410H 双排控制箱头", gallery + 8, "原型外观", [
    "Brit JVM Crunch Green", "Brit JVM Crunch Orange", "Brit JVM Crunch Red", "Brit JVM OD1 Green",
    "Brit JVM OD1 Orange", "Brit JVM OD1 Red", "Brit JVM OD2 Green", "Brit JVM OD2 Orange",
    "Brit JVM OD2 Red"
  ]);
  register("marshall-js", "Marshall JVM410HJS 签名箱头", gallery + 19, "原型外观", [
    "JS410 Crunch Orange", "JS410 Crunch Red", "JS410 Lead Green", "JS410 Lead Orange",
    "JS410 Lead Red"
  ]);
  register("marshall-jubilee", "Marshall Silver Jubilee 银色面板箱头", gallery + 8, "原型外观", [
    "Brit Silver"
  ]);
  register("marshall-jmp1", "Marshall JMP-1 单层机架前级", gallery + 19, "原型外观", [
    "Brit Pre", "JMPre-1 Clean1", "JMPre-1 Clean1 Bass Shift", "JMPre-1 Clean2",
    "JMPre-1 Clean2 Bass Shift", "JMPre-1 OD1", "JMPre-1 OD1 Bass Shift", "JMPre-1 OD2",
    "JMPre-1 OD2 Bass Shift"
  ]);
  register("fender-tweedbassman", "Fender Tweed Bassman 4×10 窄边组合箱", gallery + 4, "系列外观", [
    "59 Bassguy Bright", "59 Bassguy Jumped", "59 Bassguy Normal", "59 Bassguy RI Jumped"
  ]);
  register("fender-tweedchamp", "Fender 5F1 Champ 小型窄边组合箱", gallery + 4, "原型外观", [
    "5F1 Tweed"
  ]);
  register("fender-ecchamp", "Fender EC Vibro-Champ 琴箱", gallery + 5, "原型外观", [
    "5F1 Tweed EC"
  ]);
  register("fender-tweedtwin", "Fender 高功率 Tweed Twin 双扬声器组合箱", gallery + 5, "系列外观", [
    "5F8 Tweed Bright", "5F8 Tweed Jumped", "5F8 Tweed Normal"
  ]);
  register("fender-tweeddeluxe", "Fender Tweed Deluxe 5E3 窄边琴箱", gallery + 13, "原型外观", [
    "Deluxe Tweed Bright", "Deluxe Tweed Jumped", "Deluxe Tweed Normal"
  ]);
  register("fender-tweedprinceton", "Fender Tweed Princeton 宽木边组合箱", gallery + 22, "原型外观", [
    "Princetone 5F2"
  ]);
  register("fender-bassman65", "Fender 黑面 Bassman 独立箱头", gallery + 5, "系列外观", [
    "65 Bassguy Bass", "65 Bassguy Normal", "Dweezil's Bassguy"
  ]);
  register("fender-bandmaster", "Fender Bandmaster 分体箱头", gallery + 6, "原型外观", [
    "Band-Commander"
  ]);
  register("fender-tremolux", "Fender Tremolux 分体箱头", gallery + 26, "原型外观", [
    "Tremolo Lux"
  ]);
  register("fender-concert", "Fender 棕面 Concert 4×10 组合箱", gallery + 5, "原型外观", [
    "6G12 Concert"
  ]);
  register("fender-superbrown", "Fender 棕面 Super 组合箱", gallery + 5, "原型外观", [
    "6G4 Super"
  ]);
  register("fender-deluxebrown", "Fender 棕面 Deluxe 系列组合箱", "https://www.retrofret.com/product.asp?ProductID=10414", "原型外观", [
    "Deluxe 6G3"
  ]);
  register("fender-deluxeverb", "Fender Deluxe Reverb 双通道组合箱", "https://www.fender.com/products/65-deluxe-reverb/", "系列外观", [
    "Deluxe Verb Normal", "Deluxe Verb Vibrato"
  ]);
  register("fender-twin", "Fender Twin Reverb 双扬声器宽体组合箱", gallery + 15, "系列外观", [
    "Double Verb Normal", "Double Verb Vibrato"
  ]);
  register("fender-silvertwin", "Fender 银面 Twin Reverb 金属边框组合箱", gallery + 14, "原型外观", [
    "Double Verb Silverface"
  ]);
  register("fender-superverb", "Fender 黑面 Super Reverb 高身组合箱", gallery + 25, "原型外观", [
    "Super Verb Normal", "Super Verb Vibrato"
  ]);
  register("fender-princeton", "Fender Princeton 系列紧凑组合箱", gallery + 22, "系列外观", [
    "Princetone AA964", "Princetone Reverb"
  ]);
  register("fender-vibroking", "Fender Vibro-King 高身组合箱", gallery + 28, "原型外观", [
    "Vibra-King", "Vibra-King Fat"
  ]);
  register("fender-vibrolux", "Fender Vibrolux 系列组合箱", gallery + 28, "系列外观", [
    "Vibrato Lux"
  ]);
  register("fender-vibroverbbrown", "Fender 早期棕面 Vibroverb 组合箱", gallery + 28, "系列外观", [
    "Vibrato Verb"
  ]);
  register("fender-vibroverbblack", "Fender 黑面 Vibroverb 系列组合箱", gallery + 29, "系列外观", [
    "Vibrato Verb AA", "Vibrato Verb AB", "Vibrato Verb Custom"
  ]);
  register("fender-bluesjr", "Fender Blues Junior 系列上置控制琴箱", gallery + 19, "系列外观", [
    "JR Blues", "JR Blues Fat"
  ]);
  register("evh-100", "EVH 5150III 100 W 条纹格栅箱头", "https://www.evhgear.com/gear/amplifiers/head/5150iii-100w-head/2251000000", "原型外观", [
    "5153 100W Blue", "5153 100W Green", "5153 100W Red"
  ]);
  register("evh-stealth", "EVH 5150III 100S Stealth 箱头", "https://assets.ctfassets.net/ndgngxxjmy1u/3wmVEIgmoidhguWn8SdOfW/ea6775d79559537d62ab95dd394a921f/2020-EVH-Full-Line-Catalog-Final-SM.pdf#page=19", "原型外观", [
    "5153 100W Stealth Blue", "5153 100W Stealth Green", "5153 100W Stealth Red"
  ]);
  register("evh-50", "EVH 5150III 50 W 短机身箱头", gallery + 4, "原型外观", [
    "5153 50W Blue"
  ]);
  register("engl-savage", "ENGL Savage 120 横杠格栅箱头", gallery + 6, "原型外观", [
    "Angle Severe 1", "Angle Severe 2"
  ]);
  register("engl-powerball", "ENGL Powerball 网孔格栅箱头", gallery + 15, "原型外观", [
    "Energyball"
  ]);
  register("diezel-vh4", "Diezel VH4 四通道多排面板箱头", gallery + 14, "系列外观", [
    "Das Metall", "Dizzy V4 Blue 2", "Dizzy V4 Blue 3", "Dizzy V4 Blue 4",
    "Dizzy V4 Silver 2", "Dizzy V4 Silver 3", "Dizzy V4 Silver 4"
  ]);
  register("diezel-herbert", "Diezel Herbert 系列箱头", gallery + 18, "系列外观", [
    "Herbie CH2+", "Herbie CH2-", "Herbie CH3", "Herbie MK3"
  ]);
  register("peavey-5150", "Peavey 5150 Block Letter 网面箱头", gallery + 23, "原型外观", [
    "PVH 6160 Block Clean", "PVH 6160 Block Crunch", "PVH 6160 Block Lead"
  ]);
  register("peavey-plus", "Peavey 6505+ 系列箱头", gallery + 23, "系列外观", [
    "PVH 6160+ Clean", "PVH 6160+ Clean Bright", "PVH 6160+ Crunch", "PVH 6160+ Crunch Bright",
    "PVH 6160+ Lead"
  ]);
  register("mesa-recto1", "MESA 双通道 Dual Rectifier 花纹钢板箱头", gallery + 23, "原型外观", [
    "Recto1 Orange Modern", "Recto1 Orange Normal", "Recto1 Red"
  ]);
  register("mesa-recto2", "MESA 三通道 Dual Rectifier 花纹钢板箱头", gallery + 23, "原型外观", [
    "Recto2 Orange Modern", "Recto2 Orange Vintage", "Recto2 Red Modern", "Recto2 Red Vintage"
  ]);
  register("mesa-mark2", "MESA/Boogie Mark IIC+ 木壳藤网组合箱", gallery + 27, "原型外观", [
    "USA MK IIC+", "USA MK IIC+ Bright", "USA MK IIC+ Deep", "USA MK IIC+ Deep Bright"
  ]);
  register("mesa-mark2plus", "MESA/Boogie Mark IIC+ 系列木壳箱头", gallery + 27, "系列外观", [
    "USA MK IIC++"
  ]);
  register("mesa-mark4", "MESA/Boogie Mark IV 图示均衡箱头", gallery + 27, "原型外观", [
    "USA MK IV Lead", "USA MK IV Lead Bright", "USA MK IV Lead Mid", "USA MK IV Lead Mid Bright",
    "USA MK IV Rhythm 1", "USA MK IV Rhythm 2"
  ]);
  register("mesa-jp2c", "MESA/Boogie JP-2C 双五段均衡箱头", gallery + 27, "原型外观", [
    "USA JP IIC+ Green", "USA JP IIC+ Red", "USA JP IIC+ Red Shred", "USA JP IIC+ Yellow",
    "USA JP IIC+ Yellow Shred"
  ]);
  register("mesa-mark5", "MESA/Boogie Mark V 三通道控制箱头", "https://mesa-boogie.imgix.net/media/User%20Manuals/070425-MkV_160928.pdf#page=5", "原型外观", [
    "USA MK V Green", "USA MK V Red IIC+", "USA MK V Red IIC+ Bright", "USA MK V Red MKIV",
    "USA MK V Red MKIV Bright", "USA MK V Red XT", "USA MK V Red XT Bright"
  ]);
  register("mesa-triaxis", "MESA/Boogie TriAxis 数字显示机架前级", gallery + 27, "原型外观", [
    "USA Pre Clean", "USA Pre LD1 Red", "USA Pre LD2 Green", "USA Pre LD2 Red",
    "USA Pre LD2 Yellow"
  ]);
  register("mesa-lonestar", "MESA Lone Star 双排伸入式面板箱头", gallery + 26, "原型外观", [
    "Texas Star Clean", "Texas Star Lead"
  ]);
  register("mesa-tc100", "MESA Triple Crown TC-100 下置三通道控制箱头", gallery + 26, "原型外观", [
    "Triple Crest 2", "Triple Crest 3"
  ]);
  register("mesa-metro", "MESA Subway Blues 小型组合箱", gallery + 28, "原型外观", [
    "USA Metro Blues"
  ]);
  register("mesa-bass400", "MESA Bass 400 系列大机架箱头", gallery + 26, "系列外观", [
    "USA Bass 400 1", "USA Bass 400 2"
  ]);
  register("morgan-ac20", "Morgan AC20 Deluxe 左侧方牌紧凑箱头", gallery + 5, "原型外观", [
    "AC-20 12AX7 Bass", "AC-20 12AX7 Treble", "AC-20 EF86 Bass", "AC-20 EF86 Treble"
  ]);
  register("prs-archon", "PRS Archon 100 枫木饰板箱头", "https://prsguitars.com/news/story/introducing_the_prs_archon_amplifier", "原型外观", [
    "Archean", "Archean Bright", "Archean Clean"
  ]);
  register("cameron-atomica", "Cameron Atomica 箱头", gallery + 6, "原型外观", [
    "Atomica High", "Atomica Low"
  ]);
  register("cameron-ccv", "Cameron CCV-100 箱头", gallery + 9, "原型外观", [
    "Cameron CCV 1A", "Cameron CCV 1B", "Cameron CCV 2A", "Cameron CCV 2B",
    "Cameron CCV 2C", "Cameron CCV 2D"
  ]);
  register("blankenship", "Blankenship Leeds 21 双层面罩箱头", gallery + 6, "原型外观", [
    "Blankenship Leeds"
  ]);
  register("bludotone", "Bludotone Ojai 上置控制面板箱头", gallery + 6, "原型外观", [
    "Bludojai Clean", "Bludojai Lead", "Bludojai Lead PAB"
  ]);
  register("bogner-fish", "Bogner Fish 双层多通道机架前级", gallery + 6, "原型外观", [
    "Bogfish Brown", "Bogfish Strato"
  ]);
  register("bogner-ecstasy", "Bogner Ecstasy 双层织面箱头", gallery + 15, "原型外观", [
    "Euro Blue", "Euro Blue Modern", "Euro Red", "Euro Red Modern"
  ]);
  register("bogner-uber", "Bogner Überschall 敞格式金属箱头", gallery + 15, "原型外观", [
    "Euro Uber"
  ]);
  register("bogner-shiva", "Bogner Shiva 分层织面箱头", gallery + 24, "原型外观", [
    "Shiver Clean", "Shiver Lead"
  ]);
  register("budda", "Budda Twinmaster 系列紧凑箱头", gallery + 9, "系列外观", [
    "Buddah DuoMaster"
  ]);
  register("caa3", "Custom Audio 3+ SE 三排控制机架前级", gallery + 9, "原型外观", [
    "CA3+ Clean", "CA3+ Lead", "CA3+ Rhythm"
  ]);
  register("hook", "Hook Captain 34 织网箱头", gallery + 10, "原型外观", [
    "Capt Hook 1A", "Capt Hook 1B", "Capt Hook 2A", "Capt Hook 2B",
    "Capt Hook 3A", "Capt Hook 3B"
  ]);
  register("carr", "Carr Rambler 凹入式正面格栅组合箱", gallery + 10, "原型外观", [
    "Car Ambler"
  ]);
  register("carol-od", "Carol-Ann OD-2 织网箱头", gallery + 10, "原型外观", [
    "Carol-Ann OD-2"
  ]);
  register("carol-triptik", "Carol-Ann Triptik 三通道箱头", gallery + 10, "原型外观", [
    "Carol-Ann Triptik Classic", "Carol-Ann Triptik Clean", "Carol-Ann Triptik Modern"
  ]);
  register("carol-tucana", "Carol-Ann Tucana 系列织网箱头", gallery + 10, "系列外观", [
    "Carol-Ann Tucana Clean", "Carol-Ann Tucana Lead"
  ]);
  register("orange-ad30", "Orange AD30 双通道图符面板箱头", gallery + 11, "原型外观", [
    "Citrus A30 Clean", "Citrus A30 Dirty"
  ]);
  register("orange-ad200", "Orange AD200 贝斯箱头", gallery + 11, "原型外观", [
    "Citrus Bass 200"
  ]);
  register("orange-rv50", "Orange Rockerverb 50 双通道箱头", gallery + 11, "原型外观", [
    "Citrus RV50"
  ]);
  register("orange-tiny", "Orange Tiny Terror 钢壳便携箱头", gallery + 11, "原型外观", [
    "Citrus Terrier"
  ]);
  register("vox-ac15", "Vox AC15 菱格布组合箱", gallery + 12, "原型外观", [
    "Class-A 15W TB"
  ]);
  register("vox-ac30", "Vox AC30 系列双扬声器组合箱", gallery + 12, "系列外观", [
    "Class-A 30W", "Class-A 30W Bright", "Class-A 30W Brilliant", "Class-A 30W Hot",
    "Class-A 30W TB"
  ]);
  register("komet-60", "Komet 60 大型 V 形面板箱头", gallery + 12, "原型外观", [
    "Comet 60"
  ]);
  register("komet-concorde", "Komet Concorde 三角铭牌箱头", gallery + 12, "原型外观", [
    "Comet Concourse"
  ]);
  register("cornford", "Cornford MK50 II 网面及可见管屏箱头", gallery + 13, "原型外观", [
    "Cornfed M50"
  ]);
  register("diamond", "Diamond Del Fuego 紧凑开放式箱头", "https://www.soundunlimited.co.uk/products/diamond-del-fuego-head-and-cab-red-snake-skin", "原型外观", [
    "Diamante Fire"
  ]);
  register("friedman-be", "Friedman BE-100 系列左上方牌箱头", gallery + 17, "系列外观", [
    "Friedman BE 2010", "Friedman BE C45", "Friedman BE V1", "Friedman BE V1 Fat",
    "Friedman BE V2", "Friedman BE V3", "Friedman HBE 2010", "Friedman HBE C45",
    "Friedman HBE V1", "Friedman HBE V1 Fat", "Friedman HBE V2", "Friedman HBE V3"
  ]);
  register("friedman-ds", "Friedman Dirty Shirley 织面箱头", gallery + 13, "系列外观", [
    "Dirty Shirley 1", "Dirty Shirley 2"
  ]);
  register("friedman-smallbox", "Friedman Small Box 箱头", gallery + 18, "原型外观", [
    "Friedman Small Box"
  ]);
  register("divided-cj", "Divided by 13 CJ 11 三角顶饰组合箱", gallery + 14, "原型外观", [
    "Div/13 CJ", "Div/13 CJ Boost"
  ]);
  register("divided-ft", "Divided by 13 FTR 37 三角徽章箱头", gallery + 14, "原型外观", [
    "Div/13 FT37 High", "Div/13 FT37 Low"
  ]);
  register("fuchs", "Fuchs Overdrive Supreme 上面板箱头", gallery + 17, "原型外观", [
    "Fox ODS", "Fox ODS Mid"
  ]);
  register("fryette", "Fryette Deliverance 60 箱头", gallery + 18, "原型外观", [
    "Fryette D60 Less", "Fryette D60 More"
  ]);
  register("gibson", "Gibson Scout 短控制面板组合箱", gallery + 18, "原型外观", [
    "Gibtone Scout"
  ]);
  register("hiwatt", "Hiwatt DR103 四输入独立箱头", gallery + 18, "原型外观", [
    "Hipower Brilliant", "Hipower Jumped", "Hipower Normal"
  ]);
  register("badcat", "Bad Cat Hot Cat 30 上置控制箱头", gallery + 19, "原型外观", [
    "Hot Kitty"
  ]);
  register("roland-jc", "Roland JC-120 双银帽扬声器组合箱", "https://www.roland.com/ca/products/jc-120/", "原型外观", [
    "Jazz 120"
  ]);
  register("carvin-legacy", "Carvin Legacy VL100 网面箱头", gallery + 19, "原型外观", [
    "Legend 100"
  ]);
  register("matchless-chief", "Matchless Chieftain 上面板箱头", gallery + 7, "系列外观", [
    "Matchbox Chiefman 1", "Matchbox Chiefman 2"
  ]);
  register("matchless-dc30", "Matchless DC-30 凹入式面板组合箱", gallery + 20, "原型外观", [
    "Matchbox D-30", "Matchbox D-30 EF86"
  ]);
  register("drz-route", "Dr. Z Route 66 三主控箱头", gallery + 20, "原型外观", [
    "Mr Z Highway 66"
  ]);
  register("drz-maz", "Dr. Z MAZ 系列箱头", gallery + 20, "系列外观", [
    "Mr Z MZ-38", "Mr Z MZ-8"
  ]);
  register("swart", "Swart Atomic Space Tone 椭圆窗琴箱", gallery + 20, "原型外观", [
    "Nuclear-Tone"
  ]);
  register("dumble", "Dumble Overdrive Special 系列独立箱头", gallery + 21, "系列外观", [
    "ODS-100 Clean", "ODS-100 Ford", "ODS-100 Ford PAB", "ODS-100 Ford PAB Mid",
    "ODS-100 HRM", "ODS-100 HRM Mid"
  ]);
  register("ampeg-porta", "Ampeg Portaflex 翻转式裸底盘箱头", gallery + 22, "系列外观", [
    "Porta-Bass"
  ]);
  register("ampeg-svt", "Ampeg SVT 系列上控制板大功率箱头", gallery + 25, "系列外观", [
    "SV Bass 1", "SV Bass 2"
  ]);
  register("revv-gen", "Revv Generator 120 MkIII 发光铭牌箱头", "https://revvamplification.com/products/generator120", "系列外观", [
    "Revv Gen Green 1", "Revv Gen Green 2", "Revv Gen Green 3", "Revv Gen Purple 1",
    "Revv Gen Purple 2", "Revv Gen Purple 3", "Revv Gen Red 1", "Revv Gen Red 2",
    "Revv Gen Red 3"
  ]);
  register("ruby", "Paul Ruby Rocket 木壳箱头", gallery + 23, "原型外观", [
    "Ruby Rocket", "Ruby Rocket Bright"
  ]);
  register("soldano-slo", "Soldano SLO-100 网孔箱头", gallery + 24, "原型外观", [
    "Solo 100 Clean", "Solo 100 Lead", "Solo 100 Rhythm"
  ]);
  register("soldano-x88", "Soldano X88R 三排旋钮机架前级", gallery + 24, "原型外观", [
    "Solo 88 Clean", "Solo 88 Lead", "Solo 88 Rhythm"
  ]);
  register("soldano-x99", "Soldano/Caswell X99 电动控制机架前级", gallery + 24, "原型外观", [
    "Solo 99 Clean", "Solo 99 Lead", "Solo 99 Lead Bright"
  ]);
  register("splawn-nitro", "Splawn Nitro 嵌入式狭长面窗箱头", gallery + 24, "原型外观", [
    "Spawn Nitrous 1", "Spawn Nitrous 2"
  ]);
  register("splawn-qrod", "Splawn Quick Rod 系列分色饰面箱头", gallery + 24, "系列外观", [
    "Spawn Q-Rod OD1-1", "Spawn Q-Rod OD1-2", "Spawn Q-Rod OD1-3", "Spawn Q-Rod OD2-1",
    "Spawn Q-Rod OD2-2", "Spawn Q-Rod OD2-3"
  ]);
  register("suhr-badger", "Suhr Badger 系列椭圆铭牌箱头", gallery + 25, "系列外观", [
    "Suhr Badger 18", "Suhr Badger 30"
  ]);
  register("supro-trem", "Supro Trem 系列全布面组合箱", gallery + 25, "系列外观", [
    "Supremo Trem"
  ]);
  register("supro-black", "Supro Black Magick 1695T 黑色包边组合箱", "https://www.suprousa.com/amplifiers/black-magick/black-magik-combo/", "原型外观", [
    "Supro Black Magick"
  ]);
  register("tworock", "Two-Rock Jet 35 上控制板小箱头", gallery + 26, "原型外观", [
    "Two Stone J35", "Two Stone J35 PAB"
  ]);
  register("trainwreck", "Trainwreck Express、Liverpool 与 Rocket 木壳箱头", gallery + 29, "系列外观", [
    "Wrecker Express", "Wrecker Express Bright", "Wrecker Liverpool", "Wrecker Liverpool Bright",
    "Wrecker Rocket"
  ]);
  register("fas-custom", "Fractal 原创或改型音箱的虚拟放大级", "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=10", "功能示意", [
    "Big Hair", "Brit Brown", "FAS Brown", "FAS Buttery",
    "FAS Class-A", "FAS Crunch", "FAS Express", "FAS Hot Rod",
    "FAS Lead 1", "FAS Lead 2", "FAS Rhythm", "FAS Wreck",
    "Supertweed"
  ]);
  register("fas-highgain", "Fractal 高增益算法的多级放大路径", "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=10", "功能示意", [
    "FAS 6160", "FAS Brootalz", "FAS Modern", "FAS Modern II",
    "FAS Modern III", "FAS Skull Crusher", "FAS Stealth Blue"
  ]);
  register("fas-bass", "Fractal 原创贝斯放大器的低频放大路径", "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=10", "功能示意", [
    "FAS Bass"
  ]);
  register("fas-tube", "通用电子管前级的输入与输出", "https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf#page=10", "功能示意", [
    "Tube Pre"
  ]);
  register("fas-thordendal", "Thordendal 早期 Rectifier 建模版本的虚拟增益级", gallery + 26, "功能示意", [
    "Thordendal Modern", "Thordendal Vintage"
  ]);
  register("carvin-legacy3", "Carvin Legacy 3 VL300 紧凑金属箱头", "https://carvinaudio.com/pages/archive-steve-vai-legacy3-mini-stack-vl3212b", "原型外观", [
    "Legend 100 II"
  ]);

  window.ATLAS_AMP_ART = (item) => byName.get(item?.name) ?? null;
})();
