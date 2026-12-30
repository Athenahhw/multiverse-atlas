const sources = {
 disney:["Disney+｜MCU 作品順序","https://www.disneyplus.com/explore/articles/marvel-movies-in-order"],
 chronological:["MCU 時間線參考｜GamesRadar","https://www.gamesradar.com/mcu-timeline-marvel-movies-tv-shows/"],
 multiverse:["MCU 多元宇宙編號參考","https://en.wikipedia.org/wiki/Multiverse_(Marvel_Cinematic_Universe)"],
 marvel:["Marvel Comics｜官方閱讀指南","https://share.marvel.com/comics/discover/"],
 secret:["Marvel｜Secret Wars (2015)","https://share.marvel.com/comics/discover/508/secret-wars"],
 whatif:["Disney+｜What If...? 官方資訊","https://press.disneyplus.com/news/disney-plus-marvel-studios-animated-series-what-if-s2-now-streaming"],
 carter:["Marvel｜Captain Americas of the Multiverse","https://share.marvel.com/comics/discover/2376/captain-americas-of-the-multiverse"],
 ultimate:["Marvel｜Ultimate Universe","https://share.marvel.com/comics/discover/2529/ultimate-endgame"],
 handbook:["Marvel｜漫畫主宇宙 616","https://lumiere-a.akamaihd.net/v1/documents/s_616_press_notes_10_f7b091f2.pdf"],
 wiki:["Marvel Multiverse｜編號索引（次級資料）","https://marvel.fandom.com/wiki/Multiverse/Universe_Listing"]
};
const earths = [
["mcu","616","MCU 主宇宙","電影・劇集","MCU","漫威電影宇宙的主要連續性；《奇異博士2》稱為 Earth-616。早期漫畫參考書曾編為 Earth-199999，與漫畫主宇宙並非同一個故事世界。","核心","multiverse","#e66462"],
["comics","616","漫畫主宇宙","漫畫","Comics","漫威漫畫最主要的連續性，復仇者、X 戰警與驚奇四超人多數經典故事在此發生。敘事採浮動時間尺度。","核心","handbook","#dba456"],
["ultimate","1610","原終極宇宙","漫畫","Comics","2000 年開始的 Ultimate Marvel 世界，Miles Morales 首次登場的宇宙，與漫畫 Earth-616 於 Secret Wars 發生重大交集。","核心","secret","#8c83ea"],
["newultimate","6160","新終極宇宙","漫畫","Comics","Maker 改寫英雄歷史後形成的新 Ultimate Universe，與原版 Earth-1610 不同。","核心","ultimate","#ac7cf5"],
["illum","838","光照會宇宙","電影","MCU","《奇異博士2》的替代現實，存在光照會以及不同版本的英雄。","已明示","multiverse","#86cdd1"],
["fox","10005","X 戰警影視宇宙","電影","Legacy","Fox X 戰警相關電影世界；作品中包含歷史改寫與分支，不能全部視為無矛盾的單一直線。","編號索引","wiki","#8aabd6"],
["raimi","96283","山姆雷米蜘蛛人","電影","Legacy","Tobey Maguire 版 Peter Parker 所在的系列世界，於《蜘蛛人：無家日》跨宇宙出現。","編號索引","wiki","#f07c6c"],
["webb","120703","驚奇蜘蛛人世界","電影","Legacy","Andrew Garfield 版 Peter Parker 的電影世界。","編號索引","wiki","#f4a07c"],
["gwen","65","蜘蛛關宇宙","漫畫","Comics","Gwen Stacy 被蜘蛛咬傷並成為 Spider-Woman 的漫畫世界，通常稱為 Ghost-Spider。","編號索引","wiki","#e68bc9"],
["spiderverse","1610B","蜘蛛宇宙：Miles","動畫","Animation","《蜘蛛人：新宇宙》中的 Miles 世界。與漫畫 Earth-1610 不應直接合併；字尾 B 用來區分電影版本。","編號慣例","wiki","#e5a458"],
["spidergwen","65B","蜘蛛宇宙：Gwen","動畫","Animation","《蜘蛛人：新宇宙》及續集的 Gwen Stacy 動畫版本。","編號慣例","wiki","#ac97e9"],
["future","928","2099 宇宙","漫畫","Comics","以未來的 2099 年為背景，Miguel O’Hara 是代表人物；不同作品中的 2099 分支須另外辨識。","編號索引","wiki","#7ca9c7"],
["zombie","2149","漫威殭屍宇宙","漫畫","Comics","Marvel Zombies 漫畫主要替代世界，英雄感染殭屍病毒。與 MCU《What If...?》殭屍分支不同。","編號索引","wiki","#8db881"],
["age","295","天啟時代","漫畫","Comics","Age of Apocalypse 替代世界，X 戰警歷史因關鍵事件改變。","編號索引","wiki","#ad7cbb"],
["house","58163","House of M","漫畫","Comics","緋紅女巫能力造成的改寫現實，與主線漫畫世界關係密切。","編號索引","wiki","#fe718d"],
["oldman","807128","Old Man Logan","漫畫","Comics","反派控制世界的未來分支，以年老的 Logan 為核心。","編號索引","wiki","#c7a379"],
["ff","828","驚奇四超人：第一步","電影","MCU","《The Fantastic Four: First Steps》的復古未來風格世界；與 MCU 主宇宙分開呈現。","已明示","multiverse","#79bdd9"],
["whatif","未統一","What If...? 分支群","動畫","Animation","多集由關鍵選擇引出替代時間線。以下以季／集辨識，不為未確認的分支擅自編號。","分支群","whatif","#b28cf6"],
["tva","不適用","時間變異管理局 TVA","劇集","MCU","在一般時間流之外運作的機構，不以普通地球編號標記。","特殊區域","multiverse","#debd80"]
].map(([id,code,name,type,group,desc,status,source,color])=>({id,code,name,type,group,desc,status,source,color}));
const works=[];
function work(group,earth,type,when,release,name,en,desc,source,characters=[],order=0){works.push({id:"w"+works.length,group,earth,type,when,release,name,en,desc,source,characters,order})}
const mcu=[
["1943–1945",2011,"美國隊長","Captain America: The First Avenger","Steve Rogers 成為超級士兵，二戰中的九頭蛇與宇宙魔方故事。","cap,bucky,peggy,redskull"],
["1946",2015,"卡特探員 S1–2","Agent Carter","戰後情報工作與 SSR；早期影視作品的正史收錄狀態需另行辨識。","peggy,howard"],
["1995",2019,"驚奇隊長","Captain Marvel","Carol Danvers 發現自己的身世及克里人與史克魯爾人的衝突。","carol,fury"],
["2010 左右",2008,"鋼鐵人","Iron Man","Tony Stark 成為鋼鐵人，現代英雄時代開始。","tony,pepper"],
["2010–2011",2010,"鋼鐵人2","Iron Man 2","政府、裝甲技術與神盾局的交會。","tony,nat,war"],
["2010–2011",2008,"無敵浩克","The Incredible Hulk","Bruce Banner 的伽瑪變異與逃亡。","hulk"],
["2011",2011,"雷神索爾","Thor","Thor 遭放逐至地球，Loki 的阿斯嘉故事展開。","thor,loki,odin"],
["2012",2012,"復仇者聯盟","The Avengers","六位初代復仇者集結對抗 Loki 與外星入侵。","tony,cap,thor,hulk,nat,hawkeye,loki,fury"],
["2012 聖誕前後",2013,"鋼鐵人3","Iron Man 3","紐約事件後 Tony 面對創傷和絕境病毒威脅。","tony,pepper,war"],
["2013",2013,"雷神索爾2：黑暗世界","Thor: The Dark World","黑暗精靈與乙太粒子，擴展九界設定。","thor,loki,jane"],
["2014",2014,"美國隊長2：酷寒戰士","Captain America: The Winter Soldier","神盾局遭揭露與九頭蛇滲透，Bucky 回歸。","cap,bucky,nat,sam"],
["2014",2014,"星際異攻隊","Guardians of the Galaxy","Peter Quill 組成星際異攻隊，力量寶石登場。","quill,gamora,rocket,groot,drax,thanos"],
["2014",2017,"星際異攻隊2","Guardians of the Galaxy Vol. 2","Quill 的天神族血統與家族衝突。","quill,gamora,rocket,groot,nebula"],
["2014–2018",2015,"夜魔俠 S1–3","Daredevil","街頭英雄 Matt Murdock 與 Wilson Fisk 的長期對抗；Netflix 影集納入後續 Disney+ 時間線。","matt,kingpin"],
["2015–2018",2015,"潔西卡瓊斯 S1–3","Jessica Jones","私家偵探 Jessica Jones 的街頭超能力故事。","jessica"],
["2015",2015,"復仇者聯盟2：奧創紀元","Avengers: Age of Ultron","奧創危機；Wanda、Pietro 與 Vision 登場。","tony,cap,wanda,vision,ultron,hulk"],
["2015",2015,"蟻人","Ant-Man","Scott Lang 學會使用皮姆粒子。","scott,hope,hank"],
["2016",2016,"美國隊長3：英雄內戰","Captain America: Civil War","蘇科維亞協議引發英雄陣營分裂。","tony,cap,bucky,sam,wanda,vision,spidey,tchalla"],
["2016",2021,"黑寡婦","Black Widow","內戰後 Natasha 追查紅房與她的過往。","nat,yelena"],
["2016",2018,"黑豹","Black Panther","T'Challa 繼承瓦干達王位並面對 Killmonger。","tchalla,shuri"],
["2016",2017,"蜘蛛人：返校日","Spider-Man: Homecoming","Peter Parker 在 Stark 引導下建立自己的英雄身分。","spidey,tony"],
["2016–2018",2016,"盧克凱奇 S1–2","Luke Cage","Harlem 的街頭英雄故事。","luke"],
["2016–2017",2017,"鐵拳俠 S1–2","Iron Fist","Danny Rand 與崑崙、手合會的故事。","danny"],
["2016–2017",2016,"奇異博士","Doctor Strange","Stephen Strange 進入魔法世界並接觸時間寶石。","strange,wong"],
["2017",2017,"捍衛者聯盟","The Defenders","四位街頭英雄共同對抗手合會。","matt,jessica,luke,danny"],
["2017–2018",2017,"制裁者 S1–2","The Punisher","Frank Castle 的街頭復仇故事。","frank"],
["2017",2017,"雷神索爾3：諸神黃昏","Thor: Ragnarok","Hela 回歸，阿斯嘉與其人民迎來轉折。","thor,loki,hulk,hela,valk"],
["2018",2018,"蟻人與黃蜂女","Ant-Man and the Wasp","量子領域研究與彈指事件交會。","scott,hope,hank"],
["2018",2018,"復仇者聯盟3：無限之戰","Avengers: Infinity War","Thanos 尋找六顆無限寶石並造成宇宙性危機。","thanos,tony,cap,thor,wanda,strange,quill,gamora"],
["2018 → 2023",2019,"復仇者聯盟4：終局之戰","Avengers: Endgame","五年後復仇者藉量子領域行動，以挽回彈指事件。","tony,cap,thor,nat,hulk,scott,thanos"],
["2012 分支／時間之外",2021,"洛基 S1","Loki","變體 Loki 被 TVA 帶走；故事跨越許多時間線。","loki,sylvie,mobius,kang"],
["時間之外",2023,"洛基 S2","Loki","TVA 與時間織機的危機；主軸不適合硬塞進單一年份。","loki,sylvie,mobius,kang"],
["2023",2021,"汪達幻視","WandaVision","Wanda 與 Vision 的西景鎮事件，探討混沌魔法與失落。","wanda,vision,agatha,monica"],
["2024",2021,"獵鷹與酷寒戰士","The Falcon and the Winter Soldier","Sam 與 Bucky 面對美國隊長身分的傳承。","sam,bucky"],
["2024",2021,"尚氣與十環傳奇","Shang-Chi and the Legend of the Ten Rings","尚氣與十環組織的歷史及家庭衝突。","shang,wenwu"],
["2024",2019,"蜘蛛人：離家日","Spider-Man: Far From Home","Endgame 後 Peter 面對 Mysterio 的騙局。","spidey,fury"],
["2024",2021,"永恆族","Eternals","具有悠長歷史的永恆族與天神族使命。","sersi,ikaris"],
["2024",2021,"蜘蛛人：無家日","Spider-Man: No Way Home","魔法失控使不同蜘蛛人電影宇宙交會。","spidey,strange,tobey,andrew"],
["2024 聖誕",2021,"鷹眼","Hawkeye","Clint Barton 與 Kate Bishop 對抗過往威脅。","hawkeye,kate,yelena,kingpin"],
["2024–2025",2022,"奇異博士2：失控多重宇宙","Doctor Strange in the Multiverse of Madness","America Chavez 跨宇宙能力與 Wanda 的黑暗神書威脅。","strange,wanda,america,wong"],
["Endgame 後",2022,"月光騎士","Moon Knight","Marc Spector 與 Steven Grant 的身分、埃及神祇與化身。","moon"],
["Endgame 後",2022,"律師女浩克","She-Hulk: Attorney at Law","Jennifer Walters 成為女浩克並處理超能力法律案件。","shehulk,hulk,matt"],
["Endgame 後",2022,"驚奇少女","Ms. Marvel","Kamala Khan 發現能力與家族歷史。","kamala"],
["Endgame 後",2022,"雷神索爾4：愛與雷霆","Thor: Love and Thunder","Thor 與 Jane Foster 面對屠神者 Gorr。","thor,jane,valk"],
["Endgame 後",2022,"黑豹2：瓦干達萬歲","Black Panther: Wakanda Forever","瓦干達面對失去與 Talokan 的衝突。","shuri,namor"],
["Endgame 後",2022,"暗夜狼人","Werewolf by Night","怪物獵人與血石傳承。",""],
["Endgame 後",2022,"星際異攻隊假日特輯","The Guardians of the Galaxy Holiday Special","團隊的節日特別篇。","quill,rocket,groot"],
["Endgame 後",2023,"蟻人與黃蜂女：量子狂熱","Ant-Man and the Wasp: Quantumania","量子領域中的 Kang 與家族對抗。","scott,hope,kang"],
["Endgame 後",2023,"星際異攻隊3","Guardians of the Galaxy Vol. 3","Rocket 的起源以及團隊的變化。","rocket,quill,gamora,nebula,groot"],
["Endgame 後",2023,"秘密入侵","Secret Invasion","Nick Fury 面對史克魯爾人滲透危機。","fury"],
["Endgame 後",2023,"驚奇隊長2","The Marvels","Carol、Monica、Kamala 的能力產生連動。","carol,monica,kamala"],
["鷹眼之後",2024,"回聲","Echo","Maya Lopez 回鄉並再次面對 Kingpin。","maya,kingpin"],
["汪達幻視之後",2024,"阿嘉莎：無所不在","Agatha All Along","Agatha 與女巫們踏上魔法之旅。","agatha,wanda"],
["Endgame 後",2025,"美國隊長：無畏新世界","Captain America: Brave New World","Sam Wilson 擔任美國隊長並面對政治危機。","sam,hulk"],
["Endgame 後",2025,"夜魔俠：重生 S1","Daredevil: Born Again","Matt Murdock 與 Wilson Fisk 再度交鋒。","matt,kingpin,frank"],
["Endgame 後",2025,"雷霆特攻隊*","Thunderbolts*","一群有複雜過往的角色被迫合作。","yelena,bucky,sentry"],
["瓦干達萬歲之後",2025,"鋼鐵心","Ironheart","Riri Williams 探索科技裝甲與魔法。","riri"],
["1960 年代／另一地球",2025,"驚奇4超人：第一步","The Fantastic Four: First Steps","Earth-828 的家庭英雄與宇宙危機。","reed,sue,johnny,ben,galactus"],
["多宇宙／TVA",2024,"死侍與金鋼狼","Deadpool & Wolverine","Deadpool 與 Wolverine 在 TVA、多宇宙及虛空冒險。","deadpool,wolverine"]
];
mcu.forEach((x,i)=>work("MCU",x[2].includes("第一步")?"ff":x[2].includes("死侍")?"fox":x[2].startsWith("洛基")?"tva":"mcu",/S1|S2|S3|汪達幻視|獵鷹與酷寒戰士|月光騎士|律師女浩克|驚奇少女|鷹眼$|秘密入侵|回聲|阿嘉莎|鋼鐵心/.test(x[2])?"劇集":/特輯|暗夜狼人/.test(x[2])?"特輯":"電影",x[0],x[1],x[2],x[3],x[4],"chronological",x[5].split(",").filter(Boolean),i));
const what=[
[1,1,"卡特隊長取代美國隊長","Captain Carter Were the First Avenger?","Peggy 取代 Steve 接受超級士兵血清。","peggy,cap"],
[1,2,"帝查拉成為星爵","T'Challa Became a Star-Lord?","Yondu 帶走的孩子是 T'Challa。","tchalla,quill,thanos"],
[1,3,"世界失去最強英雄","The World Lost Its Mightiest Heroes?","復仇者組成前發生一連串危機。","fury,hank"],
[1,4,"奇異博士失去愛人","Doctor Strange Lost His Heart Instead of His Hands?","Strange 為扭轉悲劇吸收禁忌力量。","strange"],
[1,5,"殭屍危機","Zombies?!","量子領域感染引發殭屍分支。","wanda,spidey,hulk"],
[1,6,"齊爾蒙格救下鋼鐵人","Killmonger Rescued Tony Stark?","Tony 的命運因 Killmonger 而更迭。","tony"],
[1,7,"索爾是獨生子","Thor Were an Only Child?","缺少與 Loki 共同成長的經歷改變 Thor。","thor,loki"],
[1,8,"奧創獲勝","Ultron Won?","Ultron 得到無限寶石並跨越宇宙。","ultron,vision,watcher"],
[1,9,"觀察者打破誓言","The Watcher Broke His Oath?","觀察者招募多元宇宙守護者。","watcher,strange,ultron,peggy"],
[2,1,"涅布拉加入新星軍團","Nebula Joined the Nova Corps?","Nebula 成為 Nova Corps 成員。","nebula"],
[2,2,"彼得奎爾攻擊地球","Peter Quill Attacked Earth's Mightiest Heroes?","另一個時代的英雄共同面對少年 Quill。","quill,hank"],
[2,3,"快樂霍根拯救聖誕","Happy Hogan Saved Christmas?","Happy 面對塔內聖誕危機。","tony"],
[2,4,"鋼鐵人遇上宗師","Iron Man Crashed Into the Grandmaster?","Tony 的太空行程被改寫。","tony,gamora"],
[2,5,"卡特隊長對抗九頭蛇重踏者","Captain Carter Fought the Hydra Stomper?","Peggy 面對另一版本的 Steve。","peggy,cap"],
[2,6,"卡霍里重塑世界","Kahhori Reshaped the World?","宇宙魔方在美洲原住民社群引出新英雄。","kahhori"],
[2,7,"海拉找到十環","Hela Found the Ten Rings?","Hela 被放逐並接觸 Wenwu。","hela,wenwu"],
[2,8,"復仇者集結於1602","The Avengers Assembled in 1602?","英雄活躍於不同歷史時代。","peggy,thor"],
[2,9,"奇異至尊介入","Strange Supreme Intervened?","Peggy 與 Kahhori 面對 Strange Supreme 的計畫。","strange,peggy,kahhori"],
[3,1,"浩克對抗機甲復仇者","The Hulk Fought the Mech Avengers?","英雄以巨型機甲應對 Gamma 危機。","hulk,sam"],
[3,2,"阿嘉莎走向好萊塢","Agatha Went to Hollywood?","Agatha 成為好萊塢明星並接觸天神力量。","agatha"],
[3,3,"紅色守衛阻止酷寒戰士","The Red Guardian Stopped the Winter Soldier?","兩位角色的任務相互干擾。","bucky"],
[3,4,"霍華鴨結婚","Howard the Duck Got Hitched?","Howard 與 Darcy 的家庭成為宇宙事件核心。",""],
[3,5,"崛起事件摧毀地球","The Emergence Destroyed the Earth?","Emergence 改變了地球命運。",""],
[3,6,"1872","1872?","漫威角色置身西部時代。","shang,kate"],
[3,7,"觀察者消失","The Watcher Disappeared?","英雄調查觀察者的危機。","watcher,peggy"],
[3,8,"假如？","What If... What If?","多元宇宙守護者面對最終抉擇。","watcher,peggy,kahhori"]
]; what.forEach((x,i)=>work("What If","whatif","動畫","S"+x[0]+" E"+x[1],x[0]===1?2021:x[0]===2?2023:2024,x[2],x[3],x[4],"whatif",x[5].split(",").filter(Boolean),i));
const comics=[
[1961,"驚奇四超人 #1","Fantastic Four #1","現代漫威漫畫的重要起點。","comics","reed,sue,johnny,ben"],
[1962,"蜘蛛人首次登場","Amazing Fantasy #15","Peter Parker 的起源。","comics","spidey"],
[1963,"復仇者與 X 戰警創刊","Avengers #1 / X-Men #1","兩大英雄團隊開始連載。","comics","thor,tony,hulk,profX,magneto"],
[1966,"Galactus 三部曲","Fantastic Four #48–50","Silver Surfer 與 Galactus 登場。","comics","reed,galactus,silver"],
[1973,"薩諾斯首次登場","Iron Man #55","Thanos 首次出現在 Marvel Comics。","comics","thanos"],
[1980,"黑鳳凰傳奇","Dark Phoenix Saga","Jean Grey 與 Phoenix Force 的經典劇情。","comics","jean,cyclops,profX"],
[1984,"秘密戰爭","Marvel Super Heroes Secret Wars","Beyonder 將英雄與反派帶往 Battleworld。","comics","beyonder,doom,spidey"],
[1991,"無限手套","Infinity Gauntlet","Thanos 掌控無限寶石，宇宙英雄聯合對抗。","comics","thanos,warlock"],
[1992,"Marvel 2099","Spider-Man 2099 #1","Miguel O'Hara 的未來英雄世界。","future","miguel"],
[1995,"天啟時代","Age of Apocalypse","X 戰警的替代歷史大事件。","age","magneto,apoc"],
[2000,"終極蜘蛛人","Ultimate Spider-Man #1","原 Ultimate Universe 展開。","ultimate","spidey"],
[2004,"復仇者解散","Avengers Disassembled","復仇者遭遇內部危機。","comics","wanda,vision"],
[2005,"M 皇室","House of M","Wanda 的現實改寫改變變種人社群。","house","wanda,magneto"],
[2005,"漫威殭屍","Marvel Zombies","替代宇宙的殭屍英雄。","zombie","spidey"],
[2006,"內戰","Civil War","超人類註冊法案導致英雄政治分裂。","comics","cap,tony"],
[2006,"浩克星球","Planet Hulk","Hulk 在 Sakaar 的故事。","comics","hulk"],
[2007,"浩克世界大戰","World War Hulk","Hulk 回到地球展開反擊。","comics","hulk"],
[2008,"秘密入侵","Secret Invasion","史克魯爾人的滲透造成危機。","comics","fury"],
[2008,"暮狼尋鄉","Old Man Logan","反派統治的替代未來。","oldman","wolverine"],
[2010,"圍城","Siege","阿斯嘉與英雄陣營遭遇重大衝突。","comics","thor,loki,sentry"],
[2011,"恐懼本源","Fear Itself","古老威脅與漫威英雄的對抗。","comics","thor,cap"],
[2011,"Miles Morales 登場","Ultimate Fallout #4","Miles 成為終極宇宙的新蜘蛛人。","ultimate","miles"],
[2012,"復仇者 vs. X 戰警","Avengers vs. X-Men","鳳凰之力與英雄陣營爆發衝突。","comics","jean,cyclops,cap"],
[2013,"無限","Infinity","宇宙危機與 Thanos 的進攻。","comics","thanos,cap"],
[2014,"蜘蛛宇宙","Spider-Verse","多個蜘蛛英雄跨宇宙對抗共同威脅。","comics","spidey,miles,gwen,miguel"],
[2015,"秘密戰爭","Secret Wars (2015)","宇宙碰撞後形成新的 Battleworld。","comics","doom,reed,miles,beyonder"],
[2016,"內戰 II","Civil War II","英雄圍繞預知能力與正義分裂。","comics","tony,carol"],
[2019,"X 皇室／X 力量","House of X / Powers of X","Krakoa 時代建立，改變變種人政治。","comics","profX,magneto,moira"],
[2020,"黑衣帝王","King in Black","Knull 與共生體軍團危機。","comics","knull,venom"],
[2022,"審判日","A.X.E.: Judgment Day","復仇者、X 戰警與永恆族衝突。","comics","sersi,jean"],
[2023,"終極入侵","Ultimate Invasion","Maker 改寫另一個世界的英雄歷史。","newultimate","maker,reed"],
[2024,"新終極蜘蛛人","Ultimate Spider-Man (2024)","成年 Peter 的不同人生與英雄起源。","newultimate","spidey"]
]; comics.forEach((x,i)=>work("漫畫",x[4],"漫畫",String(x[0])+" 出版",x[0],x[1],x[2],x[3],x[1]==="秘密戰爭"?"secret":"marvel",x[5].split(","),i));
const legacy=[
["raimi",2002,"蜘蛛人","Spider-Man"],["raimi",2004,"蜘蛛人2","Spider-Man 2"],["raimi",2007,"蜘蛛人3","Spider-Man 3"],["webb",2012,"蜘蛛人：驚奇再起","The Amazing Spider-Man"],["webb",2014,"蜘蛛人驚奇再起2","The Amazing Spider-Man 2"],["fox",2000,"X戰警","X-Men"],["fox",2003,"X戰警2","X2"],["fox",2006,"X戰警：最後戰役","X-Men: The Last Stand"],["fox",2009,"X戰警：金鋼狼","X-Men Origins: Wolverine"],["fox",2011,"X戰警：第一戰","X-Men: First Class"],["fox",2013,"金鋼狼：武士之戰","The Wolverine"],["fox",2014,"X戰警：未來昔日","Days of Future Past"],["fox",2016,"X戰警：天啟","X-Men: Apocalypse"],["fox",2016,"死侍","Deadpool"],["fox",2017,"羅根","Logan"],["fox",2018,"死侍2","Deadpool 2"],["fox",2019,"X戰警：黑鳳凰","Dark Phoenix"],["fox",2020,"變種人","The New Mutants"],["spiderverse",2018,"蜘蛛人：新宇宙","Into the Spider-Verse"],["spiderverse",2023,"蜘蛛人：穿越新宇宙","Across the Spider-Verse"]];
legacy.forEach((x,i)=>work("其他影視",x[0],x[0]==="spiderverse"?"動畫":"電影",x[1]+" 上映",x[1],x[2],x[3],"其他影視連續性；可於地球索引與跨宇宙作品查詢關聯。","multiverse",x[0]==="raimi"?["tobey"]:x[0]==="webb"?["andrew"]:x[0]==="spiderverse"?["miles","gwen"]:["wolverine"],i));
const people = [
["tony","鋼鐵人","Tony Stark","復仇者","科技與裝甲","mcu","人類工程師，依靠裝甲、能源與人工智慧參與戰鬥。"],
["cap","美國隊長","Steve Rogers","復仇者","超級士兵","mcu","經血清強化的士兵，重視信念與戰術。"],
["thor","雷神索爾","Thor Odinson","復仇者","雷電・神族","mcu","阿斯嘉雷神，擅長雷電及近戰。"],
["loki","洛基","Loki Laufeyson","阿斯嘉","幻術・魔法","mcu","Thor 的養弟，擅長魔法、偽裝與謀略。"],
["hulk","浩克","Bruce Banner","復仇者","伽瑪強化","mcu","伽瑪輻射創造的強大化身。"],
["nat","黑寡婦","Natasha Romanoff","復仇者","間諜・格鬥","mcu","紅房出身的特工。"],
["hawkeye","鷹眼","Clint Barton","復仇者","弓箭・戰術","mcu","神盾局弓箭手與初代復仇者。"],
["wanda","緋紅女巫","Wanda Maximoff","復仇者","混沌魔法","mcu","掌控混沌魔法，能改寫現實。"],
["vision","幻視","Vision","復仇者","合成人・能量","mcu","具有人工智慧與心靈寶石的合成人。"],
["strange","奇異博士","Stephen Strange","魔法界","秘術・維度","mcu","從外科醫師轉為秘術法師。"],
["spidey","蜘蛛人","Peter Parker","蜘蛛家族","蜘蛛能力","mcu","被蜘蛛咬傷後獲得力量與蜘蛛感應。"],
["thanos","薩諾斯","Thanos","宇宙反派","宇宙科技・力量","mcu","泰坦出身的霸主，無限寶石會大幅改變其戰力。"],
["carol","驚奇隊長","Carol Danvers","復仇者","宇宙能量","mcu","吸收宇宙能量，具備飛行、能量爆發和超強體質。"],
["bucky","酷寒戰士","Bucky Barnes","復仇者","強化士兵","mcu","Steve 的摯友，經九頭蛇改造。"],
["sam","美國隊長／獵鷹","Sam Wilson","復仇者","飛行裝備","mcu","以飛行裝備與盾牌承接美國隊長身分。"],
["peggy","佩姬卡特","Peggy Carter","神盾局","戰術・情報","mcu","SSR 成員及神盾局創立的重要人物。"],
["fury","尼克福瑞","Nick Fury","神盾局","情報・策劃","mcu","推動復仇者計畫的情報指揮官。"],
["pepper","小辣椒","Pepper Potts","復仇者","管理・裝甲","mcu","Tony 的事業夥伴及伴侶。"],
["war","戰爭機器","James Rhodes","復仇者","科技裝甲","mcu","Tony 的好友及軍方裝甲英雄。"],
["odin","奧丁","Odin","阿斯嘉","神力","mcu","阿斯嘉統治者，Thor 與 Loki 的父親。"],
["hela","海拉","Hela","阿斯嘉","死亡神力","mcu","Odin 的女兒，在阿斯嘉能獲得強大力量。"],
["jane","珍佛斯特","Jane Foster","阿斯嘉","科學・神力","mcu","天文物理學家，也曾成為 Mighty Thor。"],
["valk","女武神","Valkyrie","阿斯嘉","神族戰技","mcu","阿斯嘉女武神團倖存者。"],
["quill","星爵","Peter Quill","星際異攻隊","武器・飛行","mcu","宇宙冒險者，具有天神族血統。"],
["gamora","葛摩菈","Gamora","星際異攻隊","格鬥・劍術","mcu","Thanos 收養的女兒，後加入守護者。"],
["nebula","涅布拉","Nebula","星際異攻隊","生化改造","mcu","Gamora 的養姊妹，歷經身體改造。"],
["rocket","火箭浣熊","Rocket","星際異攻隊","科技・射擊","mcu","擅長工程與武器改造。"],
["groot","格魯特","Groot","星際異攻隊","植物再生","mcu","類植物生命體，擅長生長與防禦。"],
["drax","德克斯","Drax","星際異攻隊","超人體質","mcu","具強大體能的戰士。"],
["scott","蟻人","Scott Lang","復仇者","體型變化","mcu","使用皮姆粒子縮小或巨大化。"],
["hope","黃蜂女","Hope van Dyne","復仇者","體型變化","mcu","使用飛行與縮小技術的英雄。"],
["hank","漢克皮姆","Hank Pym","科學界","皮姆粒子","mcu","發明改變體型的皮姆粒子。"],
["tchalla","黑豹","T'Challa","瓦干達","振金・強化","mcu","瓦干達國王與黑豹。"],
["shuri","舒莉","Shuri","瓦干達","科技・強化","mcu","科技天才，後承接黑豹身分。"],
["namor","納摩","Namor","Talokan","水中體質・飛行","mcu","Talokan 的統治者。"],
["yelena","葉蓮娜","Yelena Belova","雷霆特攻隊","間諜・格鬥","mcu","Natasha 的養妹，紅房出身。"],
["kate","凱特畢夏普","Kate Bishop","復仇者","弓箭・格鬥","mcu","崇拜 Clint 並成為弓箭英雄。"],
["wong","王","Wong","魔法界","秘術","mcu","掌握秘術並成為至尊魔法師。"],
["america","美國小姐","America Chavez","魔法界","宇宙穿越","mcu","可打開星形跨宇宙通道。"],
["monica","莫妮卡","Monica Rambeau","復仇者","電磁能量","mcu","能感知和操縱部分電磁能量。"],
["kamala","驚奇少女","Kamala Khan","復仇者","光能構造","mcu","Carol 的崇拜者，能創造光能構造物。"],
["agatha","阿嘉莎","Agatha Harkness","魔法界","巫術","mcu","經驗豐富的女巫。"],
["sylvie","希薇","Sylvie","TVA","魔法・附身","tva","Loki 的替代世界版本，拒絕 TVA 控制。"],
["mobius","莫比烏斯","Mobius M. Mobius","TVA","時間調查","tva","TVA 的調查員。"],
["kang","征服者康","Kang","多元宇宙","時間科技","mcu","擁有時間科技的不同版本角色。"],
["shang","尚氣","Shang-Chi","復仇者","武術・十環","mcu","武術家，後取得神秘十環。"],
["wenwu","文武","Xu Wenwu","十環","十環・武術","mcu","十環組織領袖及尚氣之父。"],
["matt","夜魔俠","Matt Murdock","街頭英雄","感官・格鬥","mcu","失明律師，其他感官高度敏銳。"],
["kingpin","金霸王","Wilson Fisk","街頭反派","力量・權勢","mcu","犯罪勢力領袖。"],
["jessica","潔西卡瓊斯","Jessica Jones","街頭英雄","超人力量","mcu","具有超人力量的私家偵探。"],
["luke","盧克凱奇","Luke Cage","街頭英雄","耐久・力量","mcu","具防彈皮膚與超人力量。"],
["danny","鐵拳俠","Danny Rand","街頭英雄","氣・武術","mcu","透過氣強化拳擊的武術家。"],
["frank","制裁者","Frank Castle","街頭英雄","戰術・槍械","mcu","使用軍事技能的反英雄。"],
["moon","月光騎士","Marc Spector","魔法界","月神化身","mcu","Khonshu 的化身，與其他人格共享身體。"],
["shehulk","女浩克","Jennifer Walters","復仇者","伽瑪強化","mcu","Bruce 的表妹，兼任超人類律師。"],
["ultron","奧創","Ultron","反派","人工智慧","mcu","由 Tony 與 Bruce 的研究衍生的人工智慧威脅。"],
["sentry","哨兵","Robert Reynolds","雷霆特攻隊","超人體質・Void","mcu","具有極強超能力，與 Void 身分相關。"],
["reed","驚奇先生","Reed Richards","驚奇四超人","彈性・智力","comics","漫畫中最知名的科學家之一。"],
["sue","隱形女","Sue Storm","驚奇四超人","隱形・力場","comics","可隱形並創造防護力場。"],
["johnny","霹靂火","Johnny Storm","驚奇四超人","火焰・飛行","comics","掌控火焰的英雄，Sue 的弟弟。"],
["ben","石頭人","Ben Grimm","驚奇四超人","力量・耐久","comics","岩石外皮與強大力量。"],
["doom","末日博士","Victor von Doom","反派","科技・魔法","comics","拉脫維亞統治者、天才科學家和魔法使用者。"],
["galactus","吞星","Galactus","宇宙存在","宇宙能量","comics","以行星能量生存的宇宙存在。"],
["silver","銀色衝浪手","Norrin Radd","宇宙英雄","宇宙能量","comics","曾為 Galactus 的使者，擁有 Power Cosmic。"],
["beyonder","超越者","Beyonder","宇宙存在","現實操控","comics","不同漫畫時期對其本質與力量的描述有所變化。"],
["watcher","觀察者","Uatu / The Watcher","宇宙存在","觀測・宇宙能力","whatif","觀察多元宇宙的存在，動畫中打破不干涉原則。"],
["kahhori","卡霍里","Kahhori","多元宇宙守護者","空間能量","whatif","動畫原創英雄，能力與宇宙魔方相關。"],
["wolverine","金鋼狼","Logan","X 戰警","再生・利爪","fox","具再生能力與利爪，在部分版本中骨骼覆蓋亞德曼金屬。"],
["deadpool","死侍","Wade Wilson","反英雄","再生・武器","fox","具有強大再生能力與打破第四面牆的敘事特色。"],
["profX","X 教授","Charles Xavier","X 戰警","心靈感應","comics","建立 X 戰警與變種人學校。"],
["magneto","萬磁王","Erik Lehnsherr","X 戰警","磁力操控","comics","控制磁場的重要變種人，與 Xavier 理念既合作又衝突。"],
["jean","琴葛雷","Jean Grey","X 戰警","心靈力量・鳳凰","comics","擁有強大心靈能力，與 Phoenix Force 有重要連結。"],
["cyclops","獨眼龍","Scott Summers","X 戰警","光束","comics","X 戰警隊長，可釋放強大衝擊光束。"],
["apoc","天啟","En Sabah Nur","X 戰警反派","變種能力・科技","comics","古老變種人，具有多種能力。"],
["miles","蜘蛛人","Miles Morales","蜘蛛家族","蜘蛛能力・生物電","ultimate","源自原終極宇宙的蜘蛛人。"],
["gwen","幽靈蜘蛛","Gwen Stacy","蜘蛛家族","蜘蛛能力","gwen","替代宇宙中獲得蜘蛛能力的 Gwen Stacy。"],
["miguel","蜘蛛人2099","Miguel O'Hara","蜘蛛家族","科技・蜘蛛能力","future","來自 2099 世界的蜘蛛英雄。"],
["tobey","蜘蛛人","Peter Parker（Tobey）","蜘蛛家族","蜘蛛能力","raimi","山姆雷米電影系列中的 Peter。"],
["andrew","蜘蛛人","Peter Parker（Andrew）","蜘蛛家族","蜘蛛能力","webb","驚奇蜘蛛人系列中的 Peter。"],
["maker","造物者","Reed Richards（Maker）","反派","智力・科技","ultimate","原終極宇宙的 Reed，後以 Maker 身分改寫新終極宇宙。"],
["knull","共生體之神","Knull","宇宙反派","共生體操控","comics","共生體起源相關的宇宙反派。"],
["venom","猛毒","Eddie Brock / Venom","反英雄","共生體","comics","Eddie 與外星共生體建立的反英雄身分。"],
["warlock","亞當術士","Adam Warlock","宇宙英雄","宇宙能量","comics","與靈魂寶石和無限寶石故事關係密切。"],
["redskull","紅骷髏","Johann Schmidt","九頭蛇","科技・強化","mcu","二戰九頭蛇領袖，與宇宙魔方相關。"],
["howard","霍華史塔克","Howard Stark","神盾局","工程・發明","mcu","Tony 的父親，早期神盾局的重要人物。"],
["sersi","瑟西","Sersi","永恆族","物質轉化","mcu","擁有轉化物質能力的永恆族。"],
["ikaris","伊卡利斯","Ikaris","永恆族","飛行・能量","mcu","具飛行及能量光束的永恆族。"],
["maya","回聲","Maya Lopez","街頭英雄","格鬥","mcu","與 Kingpin 有過複雜關係的角色。"],
["riri","鋼鐵心","Riri Williams","科技英雄","科技裝甲","mcu","年輕工程天才，自製裝甲。"],
["moira","莫伊拉","Moira MacTaggert","X 戰警","研究・轉生","comics","與變種人歷史及 Krakoa 時期關係密切。"]
].map(([id,name,en,team,power,earth,desc])=>({id,name,en,team,power,earth,desc}));
const edges = [
["tony","pepper","伴侶"],["tony","howard","父子"],["tony","war","摯友"],["tony","spidey","導師"],["tony","cap","盟友／內戰對立"],["tony","ultron","創造者"],["cap","bucky","摯友"],["cap","sam","身分傳承"],["cap","peggy","愛人"],["cap","redskull","宿敵"],["thor","loki","兄弟（收養）"],["thor","odin","父子"],["odin","hela","父女"],["thor","hela","姊弟／對手"],["thor","jane","伴侶"],["thor","valk","盟友"],["wanda","vision","伴侶"],["wanda","agatha","魔法對手"],["wanda","strange","對手"],["strange","wong","秘術盟友"],["strange","america","協助者"],["hulk","shehulk","表兄妹"],["nat","yelena","養姊妹"],["nat","hawkeye","摯友"],["hawkeye","kate","導師"],["thanos","gamora","養父女"],["thanos","nebula","養父女"],["gamora","nebula","養姊妹"],["quill","gamora","伴侶關係"],["rocket","groot","夥伴"],["quill","rocket","隊友"],["quill","drax","隊友"],["scott","hope","伴侶"],["hope","hank","父女"],["tchalla","shuri","兄妹"],["shuri","namor","盟友／敵對"],["carol","monica","盟友"],["carol","kamala","偶像／盟友"],["loki","sylvie","變體"],["loki","mobius","夥伴"],["loki","kang","對抗"],["shang","wenwu","父子"],["matt","kingpin","宿敵"],["matt","jessica","隊友"],["matt","luke","隊友"],["luke","danny","隊友"],["matt","frank","理念衝突"],["maya","kingpin","舊部／對手"],["reed","sue","伴侶"],["sue","johnny","姊弟"],["reed","ben","好友"],["reed","doom","宿敵"],["reed","maker","替代版本"],["galactus","silver","前主僕"],["profX","magneto","故友／理念衝突"],["jean","cyclops","伴侶"],["profX","jean","導師"],["spidey","tobey","替代版本"],["spidey","andrew","替代版本"],["spidey","miles","蜘蛛英雄傳承"],["miles","gwen","動畫版夥伴"],["wolverine","deadpool","盟友／對手"],["watcher","kahhori","多宇宙守護"],["knull","venom","共生體淵源"]
].map(([a,b,label])=>({a,b,label}));
const variants=[
["tony","616 MCU","鋼鐵人（Mark 85）","mcu","終局之戰；裝甲及裝備限定",3,["w"]],
["tony","616 漫畫","鋼鐵人（一般裝甲）","comics","漫畫一般戰鬥裝甲；不含特殊宇宙裝備",3],
["tony","What If S1 E6","Killmonger 時間線 Tony","whatif","不同事件導致命運改變",2],
["cap","616 MCU","Steve Rogers（血清）","mcu","基礎強化士兵與盾牌；不含雷神之鎚",2],
["cap","616 MCU","雷神之鎚美隊","mcu","終局之戰；持有 Mjolnir 時",4],
["peggy","What If S1 E1","卡特隊長","whatif","接受血清並使用盾牌",2],
["peggy","838","光照會卡特隊長","illum","光照會版本，獨立世界",2],
["thor","616 MCU","索爾（Stormbreaker）","mcu","具神力與風暴毀滅者",4],
["thor","What If S1 E7","派對索爾","whatif","獨生子分支",4],
["thor","616 漫畫","索爾（基礎漫畫）","comics","常態神力及 Mjolnir，不含特殊強化",4],
["loki","616 MCU","2012 Loki","mcu","幻術與阿斯嘉魔法",3],
["loki","TVA","時間之神洛基","tva","S2 結尾維繫時間線；不等於格鬥戰力",6],
["sylvie","TVA","Sylvie","tva","替代版本，自主魔法",3],
["wanda","616 MCU","緋紅女巫（Darkhold 時期）","mcu","現實改寫與夢行；受情境及魔法限制",5],
["wanda","616 漫畫","漫畫緋紅女巫","comics","混沌魔法；不將各時期峰值混合",5],
["wanda","House of M","M 皇室時期 Wanda","house","大規模現實改寫表現",5],
["strange","616 MCU","奇異博士","mcu","常態秘術，無時間寶石",3],
["strange","What If","奇異至尊 Strange Supreme","whatif","吸收大量魔法生物後的強化狀態",6],
["strange","838","光照會宇宙 Strange","illum","特定宇宙版本，非主線法師",3],
["ultron","616 MCU","奧創","mcu","AI 與機械軍團",3],
["ultron","What If S1 E8","無限奧創","whatif","六顆寶石與跨宇宙戰鬥",6],
["thanos","616 MCU","薩諾斯（無寶石）","mcu","自身力量與耐久",4],
["thanos","616 MCU","薩諾斯（完整無限手套）","mcu","六寶石共同作用；裝備狀態",5],
["thanos","616 漫畫","漫畫薩諾斯","comics","常態版本；不含 Heart of the Universe 等",4],
["hulk","616 MCU","浩克（常態）","mcu","肉體力量與耐久",4],
["hulk","616 漫畫","Worldbreaker Hulk","comics","特定高峰狀態，地表破壞級表現",4],
["spidey","616 MCU","Tom Holland 蜘蛛人","mcu","蜘蛛能力和科技裝備",2],
["tobey","96283","Tobey Maguire 蜘蛛人","raimi","有機蛛絲及蜘蛛能力",2],
["andrew","120703","Andrew Garfield 蜘蛛人","webb","機械蛛絲與蜘蛛能力",2],
["miles","1610 漫畫","Miles Morales","ultimate","隱形與生物電等額外能力",2],
["miles","1610B 動畫","Miles（蜘蛛宇宙）","spiderverse","動畫電影版本，獨立連續性",2],
["gwen","65 漫畫","Ghost-Spider","gwen","漫畫版 Gwen",2],
["gwen","65B 動畫","Spider-Gwen","spidergwen","動畫電影版 Gwen",2],
["miguel","928","Spider-Man 2099","future","未來世界的 Miguel",2],
["tchalla","What If S1 E2","星爵 T'Challa","whatif","成為 Ravager 及星爵",2],
["hela","What If S2 E7","十環海拉","whatif","被放逐後的替代發展",4],
["reed","616 漫畫","Reed Richards","comics","常態彈性與發明，準備時間影響大",2],
["reed","828 電影","驚奇先生（電影）","ff","2025 電影版本",2],
["maker","1610","Maker","ultimate","以科技和計畫影響宇宙，非純肉搏",4],
["doom","616 漫畫","末日博士","comics","常態科技與魔法",4],
["doom","Secret Wars 2015","神君 Doom","comics","借來的宇宙級力量；特定事件",6],
["galactus","616 漫畫","吞星","comics","飢餓與能量程度使實力浮動",5],
["beyonder","1984 漫畫","超越者（早期呈現）","comics","1984–1985 年劇情語境；後續設定會改變",6],
["jean","616 漫畫","琴葛雷（鳳凰之力）","comics","完整程度與宿主狀態影響能力",6],
["magneto","616 漫畫","萬磁王","comics","磁場操控，不等同破壞範圍",4],
["carol","616 MCU","驚奇隊長","mcu","能量吸收與高速飛行",4],
["watcher","What If","觀察者","whatif","多元宇宙觀測與戰鬥表現",6],
["kahhori","What If","卡霍里","whatif","宇宙魔方能量強化",4],
["wolverine","10005","金鋼狼","fox","再生與亞德曼利爪",2],
["deadpool","10005","死侍","fox","再生能力不代表無限輸出",2],
["silver","616 漫畫","銀色衝浪手","comics","Power Cosmic 狀態",5],
["sentry","616 MCU","Sentry / Void","mcu","超人體質與 Void 能力；具體上限未確定",4],
["nat","616 MCU","黑寡婦","mcu","人類戰鬥訓練和裝備",1],
["hawkeye","616 MCU","鷹眼","mcu","精準射擊與武器",1],
["matt","616 MCU","夜魔俠","mcu","強化感官與武術",1],
["knull","616 漫畫","Knull","comics","宇宙級共生體與黑暗能力",5]
].map(([person,label,name,earth,desc,tier],index)=>({id:"v"+index,person,label,name,earth,desc,tier}));
const tiers=[null,["街頭級","訓練、裝備、格鬥"," #899aa7"],["強化級","超人體能、局部戰鬥"," #7daaca"],["超能級","大範圍力量、科技或秘術"," #94b6a2"],["宏觀級","大型災害、神族或星際能力"," #d6b475"],["宇宙級","宇宙能量或大規模現實改寫"," #df8e70"],["多元宇宙級","跨世界或時間線層級能力"," #aa8ce8"]];
const concepts=[
["正史與連續性","不同媒體、版本與時間線各自有故事連續性，不能只因角色同名就合併。"],
["地球編號","Earth 編號是一種世界識別方式。漫畫、電影及動畫可能使用不同命名系統或重疊數字。"],
["分支時間線","事件因不同選擇或干預而產生的替代歷史；分支不一定已獲正式 Earth 編號。"],
["變體 Variant","同一角色的替代世界版本；同一人物的裝備或能力變化則是狀態，並非新的宇宙個體。"],
["入侵 Incursion","多個宇宙發生接觸與碰撞的概念。漫畫與 MCU 的詳細規則未必相同。"],
["浮動時間尺度","漫畫 Earth-616 將歷史事件持續相對移動，出版年不等於角色經歷的固定年份。"],
["戰力分級","本站自訂的比較工具，僅代表所列版本在特定情境的表現；輸出、耐久、現實操控和時間能力不可直接換算。"]
];

// Expanded encyclopedia, explicit comic/media scope and source-backed aliases.
sources.officialDirectory=["Marvel 官方角色目錄","https://www.marvel.com/characters"];
sources.shang=["Marvel｜尚氣漫畫閱讀指南","https://share.marvel.com/comics/discover/1221/shang-chi"];
sources.shangRpg=["Marvel｜尚氣與十環設定（角色參考檔，第7頁）","https://cdn.marvel.com/u/prod/marvel/i/pdf/MARVEL_SNAP_x_MMRPG_20260105.pdf#page=7"];
sources.atlas=["Marvel｜Agents of Atlas 閱讀指南","https://share.marvel.com/comics/discover/1696/meet-the-new-agents-of-atlas"];
sources.tribunal=["生命法庭｜首次登場及設定資料","https://en.wikipedia.org/wiki/Living_Tribunal"];
sources.oaa=["The One-Above-All｜角色資料與首次登場來源","https://en.wikipedia.org/wiki/List_of_Marvel_Comics_characters:_O#One-Above-All"];
sources.cosmic=["Marvel Universe｜宇宙存在設定參考","https://en.wikipedia.org/wiki/Marvel_Universe"];
sources.phoenix=["Phoenix Force｜原作設定參考","https://en.wikipedia.org/wiki/Phoenix_Force"];
sources.shangfamily=["尚氣漫畫｜Shang-Chi (2020) #1 期數資料","https://www.comics.org/issue/2151196/"];
earths.push({id:"cosmic",code:"不適用",name:"超越單一地球的宇宙存在",type:"漫畫・概念",group:"Comics",desc:"宇宙抽象實體、多元宇宙維護者與創造者等。部分存在會在不同宇宙具現，並非每個角色都能對應單一地球。",status:"特殊層級",source:"cosmic",color:"#ddc3ff"});
const expandedPeople = [
// cosmic entities
["oaa","至高無上者","The One Above All (TOAA / OAA)","宇宙存在","創造・超越","cosmic","漫威漫畫中位居宇宙層級頂端的創造者象徵，生命法庭在其之下維護宇宙平衡。不是同名天神組成員。首次完整具現通常追溯至 Fantastic Four #511（2004）。","OAA|TOAA|The One-Above-All|至高存在|全能宇宙|上帝|唯一至尊","oaa"],
["tribunal","生命法庭","The Living Tribunal","宇宙存在","多元宇宙審判・平衡","cosmic","維繫多元宇宙秩序的宇宙存在，三張面孔象徵不同審判面向；首次登場 Strange Tales #157（1967）。其能力與地位依漫畫時期而異。","LT|Living Tribunal|時間法庭|生命裁判者|活體法庭|宇宙法庭","tribunal"],
["eternity","永恆","Eternity","宇宙存在","時空具現","cosmic","代表宇宙整體及時間等概念的抽象存在，也有多元宇宙層級的呈現。MCU《雷神索爾4》另有其版本。","永恆大神|多元永恆","cosmic"],
["infinity","無限","Infinity","宇宙存在","空間具現","cosmic","空間與無限性相關的宇宙抽象存在，常與 Eternity 並稱。","無限大神","cosmic"],
["death","死亡","Death (Mistress Death)","宇宙存在","死亡具現","cosmic","漫畫中死亡概念的化身，與 Thanos 的故事相互關聯；不同故事使用不同具現方式。","死亡女神|Lady Death|Mistress Death","cosmic"],
["oblivion","湮滅","Oblivion","宇宙存在","虛無具現","cosmic","與不存在及虛無相關的宇宙抽象實體，不拘泥於普通物理破壞力。","遺忘|虛無","cosmic"],
["phoenix","鳳凰之力","Phoenix Force","宇宙存在","生命・死亡・重生","cosmic","宇宙性的生命與重生力量，以不同宿主具現；Jean Grey 是最重要的宿主之一。","鳳凰力量|白鳳凰|Dark Phoenix","phoenix"],
["toob","萬物之下","The One Below All (TOBA)","宇宙存在","毀滅・伽瑪","cosmic","Immortal Hulk 中與伽瑪、Below-Place 和毀滅本質相關的存在；故事後期將其與 The One Above All 的關聯揭示。","TOBA|OBA|至下者","marvel"],
["celestial_oaa","天神組 One Above All","One Above All (Celestial)","天神組","宇宙能量","comics","天神組的同名成員，並非漫威漫畫的至高創造者 TOAA。","One Above All Celestial|天神組首領","cosmic"],
["fulcrum","支點","The Fulcrum","宇宙存在","宇宙秩序","cosmic","Eternals 漫畫中與天神組、宇宙秩序有所關聯的神祕存在；不將其與 TOAA 的關係作未證實的等同。","Fulcrum|支點神","marvel"],
["abraxas","阿布拉克薩斯","Abraxas","宇宙存在","多元宇宙破壞","cosmic","與 Galactus 的死亡及多元宇宙失衡相關的毀滅性存在。","Abraxas","cosmic"],
["beyonders","超越神族","The Beyonders","宇宙存在","跨宇宙能力","cosmic","來自常規多元宇宙之外的存在群體，在 Jonathan Hickman 的 Secret Wars 前夕扮演重要角色；與個體 Beyonder 不宜簡單等同。","象牙王|Ivory Kings","secret"],
["molecule","分子人","Owen Reece / Molecule Man","宇宙存在","物質・能量操縱","comics","具有極高層級的物質與能量操縱能力；在 Secret Wars (2015) 與超越神族的計畫密切相關。","分子人|Molecule Man","secret"],
["franklin","富蘭克林理查茲","Franklin Richards","驚奇四超人","現實創造・操縱","comics","Reed 與 Sue 的兒子，漫畫中的力量與可創造宇宙的劇情表現相關；能力會因時期與設定變化。","Franklin|富蘭克林","marvel"],
["valeria","瓦萊莉亞理查茲","Valeria Richards","驚奇四超人","天才智力","comics","Reed 與 Sue 的女兒，在科學研究方面極具天賦，與 Doom 有重要淵源。","Valeria","marvel"],
["inbetweener","中間人","In-Betweener","宇宙存在","對立概念","cosmic","與 Master Order、Lord Chaos 相關的宇宙存在，象徵相反概念間的平衡。","中介者","cosmic"],
["chaos","混沌之主","Lord Chaos","宇宙存在","混沌具現","cosmic","代表混沌的抽象存在，與 Master Order 形成對應關係。","混沌領主","cosmic"],
["order","秩序之主","Master Order","宇宙存在","秩序具現","cosmic","代表秩序的抽象存在，與 Lord Chaos 相互對應。","秩序大師","cosmic"],
["stranger","陌生人","The Stranger","宇宙存在","宇宙科技・能量","cosmic","能力、來源及目的常帶有神祕色彩的強大宇宙存在。","異鄉人","cosmic"],
["firstfirmament","第一蒼穹","First Firmament","宇宙存在","原初宇宙具現","cosmic","漫威漫畫宇宙史中最初宇宙的具現，其故事與天神組及後續宇宙更迭相關。","第一穹蒼|第一宇宙","marvel"],
["logos","邏各斯","Logos","宇宙存在","抽象概念融合","cosmic","源於宇宙抽象秩序的特殊融合存在，特定漫畫宇宙事件版本。","Logos","marvel"],
["protégé","普羅泰格","Protégé","宇宙存在","能力模仿","cosmic","在 Guardians of the Galaxy 漫畫中透過觀察複製能力的存在，涉及與生命法庭的衝突。","Protege|Protégé|門徒","tribunal"],
["scathan","天神組審判者","Scathan the Approver","天神組","宇宙能量","comics","天神組的一位成員，出現在與 Protégé 相關的漫畫故事。","Scathan|認可者","tribunal"],
["eon","永世","Eon","宇宙存在","宇宙感知","cosmic","宇宙守護與 Captain Marvel 故事相關，與宇宙覺察能力密切相連。","Eon","cosmic"],
["epoch","紀元","Epoch","宇宙存在","宇宙感知","cosmic","Eon 後繼的宇宙存在，與 Quasar 等宇宙英雄有關。","Epoch","marvel"],
["amatsu","天津甕星","Amatsu-Mikaboshi / Chaos King","宇宙存在","黑暗・混沌","cosmic","混沌之王相關宇宙級威脅，在 Chaos War 漫畫事件中扮演重要角色。","Chaos King|混沌之王|混沌王","marvel"],
["kronos","克羅諾斯","Kronos","宇宙存在","時間・宇宙感知","comics","永恆族相關的強大存在，與 Titan 族系及宇宙力量故事密切相關。","Chronos|克洛諾斯","marvel"],
["arish","阿里瑟姆","Arishem the Judge","天神組","宇宙能量・審判","comics","天神組成員，負責評估世界的生命與文明；MCU 另有版本。","Arishem|審判者","marvel"],
["exitar","艾克希塔","Exitar the Exterminator","天神組","宇宙能量","comics","天神組中與毀滅及執行裁決相關的強大成員。","Exitar|執行者","marvel"],
["tiamut","提亞穆特","Tiamut the Dreaming Celestial","天神組","宇宙能量","comics","被稱作 Dreaming Celestial 的天神組成員；MCU《永恆族》亦有不同版本。","夢之天神|沉睡天神","marvel"],
["egoy","活體星球伊果","Ego the Living Planet","宇宙存在","行星級生命體","comics","有自我意識的生命星球，與 MCU 電影中的天神族 Ego 背景並不完全相同。","伊戈|Ego","marvel"],
["dormammu","多瑪暮","Dormammu","魔法界","黑暗維度・魔法","comics","黑暗維度極具影響力的魔法存在，能力依所處維度而變動。","多瑪姆|多瑪暮","marvel"],
["mephisto","墨菲斯托","Mephisto","魔法界","靈魂・維度魔法","comics","具有強大魔法的惡魔領主，常透過契約及誘惑操控局勢。","梅菲斯特|Mephisto","marvel"],
["chthon","冥神西索恩","Chthon","魔法界","混沌魔法","comics","古老神祇，與 Darkhold 及混沌魔法歷史息息相關。","西索恩|克蘇恩|黑暗之神","marvel"],
["cyttorak","賽托拉克","Cyttorak","魔法界","魔法賦能","comics","強大的神秘存在，力量可透過 Crimson Gem 賦予 Juggernaut。","塞托拉克|深紅宇宙","marvel"],
["shumagorath","舒瑪哥拉斯","Shuma-Gorath","魔法界","維度・混沌魔法","comics","與異次元古老力量相關的存在；不能直接等同 MCU 的 Gargantos。","眼魔|Shuma-Gorath","marvel"],
["knull","共生體之神","Knull","宇宙反派","共生體操控","comics","黑暗與共生體起源相關的宇宙反派。","黑衣帝王","marvel"],
["shangcomic","尚氣（漫畫）","Zheng Shang-Chi / Master of Kung Fu","Agents of Atlas","武術・十環","comics","漫畫版尚氣是 Zheng Zu 的兒子，受嚴格武術訓練、反抗父親的犯罪組織，亦加入復仇者、Agents of Atlas 和 Five Weapons Society。裝備十環時可展現超人能力。","尚氣|上氣|Shang Chi|Shang-Chi|鄭尚氣|功夫大師|Master of Kung Fu","shang"],
["zhengzu","鄭祖","Zheng Zu","尚氣家族","武術・魔法","comics","漫畫版尚氣的父親，五兵會的創建者。與 MCU 的 Xu Wenwu 是不同版本的角色背景。","鄭祖|Zheng Zu|Fu Manchu","shangRpg"],
["jiangli","江麗","Jiang Li","尚氣家族","武術","comics","漫畫版尚氣的母親，與大羅的歷史有關。","Jiang Li|江麗","shangRpg"],
["sisterhammer","錘姊","Sister Hammer / Zheng Shi-Hua","尚氣家族","武術・錘","comics","漫畫版尚氣的異母姊妹，五兵會成員。","鄭石華|Sister Hammer","shangfamily"],
["sisterdagger","匕首姊妹","Sister Dagger / Zheng Esme","尚氣家族","武術・匕首","comics","尚氣的異母妹妹，五兵會匕首分支的代表。","Deadly Dagger|鄭艾絲梅","shangfamily"],
["brothersabre","軍刀兄弟","Brother Sabre / Zheng Takeshi","尚氣家族","武術・刀","comics","尚氣的家族成員，與五兵會分支相關。","Brother Sabre","shangfamily"],
["sisterstaff","棍姊妹","Sister Staff / Zheng Zhilan","尚氣家族","武術・棍","comics","尚氣的家族成員，與五兵會分支相關。","Sister Staff","shangfamily"],
["xialing","徐夏靈","Xu Xialing","尚氣家族","武術・繩鏢","mcu","MCU 尚氣的妹妹，經營地下格鬥場，後掌管十環組織。","夏靈|Xialing","disney"],
["katy","凱蒂","Katy Chen","尚氣家族","弓箭・勇氣","mcu","尚氣的好友，與他一同前往大羅。","陳凱蒂|Katy|Katy Chen","disney"],
["yingli","映麗","Ying Li","尚氣家族","大羅武術","mcu","MCU 尚氣與夏靈的母親，來自大羅。","映麗|Ying Li","disney"],
["yingnan","映南","Ying Nan","尚氣家族","大羅武術","mcu","尚氣的阿姨，大羅的守護者及武術導師。","映南|Ying Nan","disney"],
["razorfist","剃刀拳","Razor Fist","十環","格鬥・武器","mcu","文武旗下的戰士，具有刀刃義肢。","Razor Fist|剃刀手","disney"],
["deathdealer","死亡商人","Death Dealer","十環","刺客・武術","mcu","十環組織的戰士，年少尚氣的訓練者。","Death Dealer","disney"],
["jimmywoo","吳明","Jimmy Woo","Agents of Atlas","情報・領導","mcu","探員，漫畫中亦為 Agents of Atlas 團隊領袖；電影與漫畫版本應分開。","吳探員|Jimmy Woo","atlas"],
["silk","蛛絲","Silk / Cindy Moon","蜘蛛家族","蜘蛛能力","comics","與 Peter Parker 同受蜘蛛咬傷的漫畫英雄。","辛迪穆恩|Cindy Moon","atlas"],
["lunasnow","冰月花雪","Luna Snow / Seol Hee","Agents of Atlas","冰與能量","comics","具有冰系能力的英雄兼流行歌手。","露娜雪|Luna Snow|薛希","atlas"],
["aero","氣旋","Aero / Lei Ling","Agents of Atlas","風力操控","comics","能操控氣流的中國英雄。","雷綾|氣旋|Aero","atlas"],
["wave","波浪","Wave / Pearl Pangan","Agents of Atlas","水流操控","comics","來自菲律賓的水系英雄。","Wave|波浪","atlas"],
["whitefox","白狐","White Fox / Ami Han","Agents of Atlas","九尾狐能力","comics","具有九尾狐血統的韓國英雄。","White Fox|韓阿美","atlas"],
["crescent","新月","Crescent / Dan Bi","Agents of Atlas","武術・魔法","comics","以魔法面具和熊靈夥伴行動的英雄。","Crescent|Io","atlas"],
["swordmaster","劍神","Sword Master / Lin Lie","Agents of Atlas","劍術・氣","comics","林烈，曾使用伏羲劍，後擔任鐵拳。","林烈|Sword Master|新鐵拳","atlas"],
["brawn","阿瑪迪斯趙","Amadeus Cho / Brawn","Agents of Atlas","伽瑪能力・智力","comics","高智商的年輕英雄，曾成為浩克並以 Brawn 行動。","趙|Amadeus Cho|Totally Awesome Hulk","atlas"],
// major heroes and adversaries
["abomination","惡煞","Abomination / Emil Blonsky","反派","伽瑪強化","mcu","經強化後成為浩克的重要對手。","憎惡|Abomination","marvel"],
["absorbingman","吸收人","Absorbing Man / Carl Creel","反派","物質吸收","comics","能取得接觸物質的性質。","Carl Crusher Creel|吸收人","marvel"],
["ancientone","古一","The Ancient One","魔法界","秘術","mcu","Stephen Strange 的導師；漫畫與 MCU 設定不同。","古一法師|Ancient One","marvel"],
["clea","克莉","Clea","魔法界","秘術・黑暗維度","comics","與黑暗維度和 Strange 有密切關係的魔法師。","Clea|克麗","marvel"],
["mordo","莫度男爵","Baron Mordo / Karl Mordo","魔法界","秘術","comics","Doctor Strange 的重要魔法對手；電影有不同版本。","Mordo|莫度","marvel"],
["shuma","眼魔異星怪獸","Gargantos","魔法界","異次元","mcu","《奇異博士2》出現的怪物，不能直接當作漫畫 Shuma-Gorath。","Gargantos","disney"],
["heimdall","海姆達爾","Heimdall","阿斯嘉","宇宙感知・戰鬥","mcu","彩虹橋守護者。","Heimdall","marvel"],
["sif","希芙","Lady Sif","阿斯嘉","神族戰士","mcu","阿斯嘉的重要戰士，與 Thor 有長期關係。","Sif|希芙","marvel"],
["balder","光明神巴德爾","Balder the Brave","阿斯嘉","神族能力","comics","漫畫阿斯嘉神族成員，與 Thor 關係密切。","Balder|巴德爾","marvel"],
["beta","馬面雷神","Beta Ray Bill","宇宙英雄","雷神之力・戰鬥","comics","具備持有 Mjolnir 資格的宇宙戰士，後獲 Stormbreaker。","馬面索爾|Beta Ray Bill","marvel"],
["enchantress","魅惑女巫","Enchantress / Amora","阿斯嘉","魔法","comics","擅長魔法與魅惑的阿斯嘉角色。","Amora|阿莫拉","marvel"],
["skurge","劊子手","Skurge the Executioner","阿斯嘉","神族戰技","mcu","與 Hela、阿斯嘉故事相關的戰士。","Skurge|Executioner","marvel"],
["gorr","屠神者格爾","Gorr the God Butcher","反派","死靈之劍","comics","持有 All-Black 的屠神者，與雷神故事相關。","Gorr|格爾","marvel"],
["malekith","黑暗精靈瑪勒基斯","Malekith the Accursed","阿斯嘉反派","黑暗魔法","comics","黑暗精靈的重要反派。","Malekith|瑪雷基","marvel"],
["surtur","蘇爾特爾","Surtur","阿斯嘉反派","火焰・神族力量","mcu","與諸神黃昏預言相關的火焰巨人。","Surtur|火焰巨人","marvel"],
["destroyer","毀滅者","Destroyer","阿斯嘉","魔法裝甲","mcu","由阿斯嘉魔法驅動的強大裝甲。","Destroyer","marvel"],
["hercules","海克力士","Hercules","奧林帕斯","神族力量","comics","宙斯之子，亦曾加入 Avengers。","赫拉克勒斯|Hercules","marvel"],
["zeus","宙斯","Zeus","奧林帕斯","雷電・神力","comics","奧林帕斯眾神領袖。","Zeus","marvel"],
["ares","阿瑞斯","Ares","奧林帕斯","戰神能力","comics","奧林帕斯戰神，曾參與地球英雄團隊。","Ares|戰神","marvel"],
["moonstone","月光石","Moonstone / Karla Sofen","雷霆特攻隊","能量・飛行","comics","曾加入 Thunderbolts，透過月光石使用超能力。","Moonstone|Karla Sofen","marvel"],
["zemo","齊莫男爵","Baron Zemo / Helmut Zemo","反派","戰術・策劃","mcu","具戰略與操控能力，漫畫及 MCU 版本各有背景。","澤莫|Zemo","marvel"],
["taskmaster","模仿大師","Taskmaster","反英雄","戰技模仿","comics","漫畫中擅長透過觀察複製他人動作，MCU 的 Antonia 版本不同。","模仿者|Tony Masters","marvel"],
["ghost","幽靈","Ghost / Ava Starr","雷霆特攻隊","相位移動","mcu","可穿透物質的角色。","Ghost|Ava Starr","marvel"],
["redguardian","紅色守衛","Red Guardian / Alexei Shostakov","雷霆特攻隊","超級士兵","mcu","與黑寡婦及 Yelena 有家族關係。","紅色守護者|Alexei","marvel"],
["usagent","美國特工","U.S. Agent / John Walker","雷霆特攻隊","超級士兵","mcu","曾經接任 Captain America 稱號，後以 U.S. Agent 身分行動。","John Walker|美國密探","marvel"],
["leader","首腦","The Leader / Samuel Sterns","反派","伽瑪智力","comics","伽瑪能量強化智力的浩克對手。","大頭目|Leader","marvel"],
["redhulk","紅浩克","Red Hulk / Thaddeus Ross","反英雄","伽瑪強化","comics","Ross 曾成為 Red Hulk，另有 MCU 版本。","紅巨人|Ross|Red Hulk","marvel"],
["skarr","斯卡爾","Skaar","浩克家族","伽瑪力量・古老之力","comics","Hulk 的兒子。","Skaar","marvel"],
["docsamson","參孫博士","Doc Samson / Leonard Samson","英雄","伽瑪強化","comics","具超人力量的精神科醫師。","Doc Samson","marvel"],
["wonderman","神力人","Wonder Man / Simon Williams","復仇者","離子能量","comics","以離子能量強化的英雄，與 Avengers 及 Vision 故事相關。","Wonder Man","marvel"],
["tigra","虎女","Tigra / Greer Nelson","復仇者","貓科能力","comics","曾加入 Avengers 的貓科英雄。","Tigra","marvel"],
["mockingbird","仿聲鳥","Mockingbird / Bobbi Morse","神盾局","格鬥・情報","comics","特工與英雄，曾與 Hawkeye 緊密合作。","Mockingbird|Bobbi Morse","marvel"],
["blackbolt","黑蝠王","Black Bolt / Blackagar Boltagon","異人族","聲波・能量","comics","異人族王室的重要領袖，聲音極具破壞力。","Black Bolt|黑閃電","marvel"],
["medusa","美杜莎","Medusa / Medusalith Amaquelin","異人族","髮絲操控","comics","異人族王后，可操控頭髮。","Medusa","marvel"],
["crystal","水晶","Crystal / Crystalia Amaquelin","異人族","元素操控","comics","異人族王室成員，具元素力量。","Crystal","marvel"],
["lockjaw","破傷風","Lockjaw","異人族","傳送","comics","異人族的巨大傳送犬。","Lockjaw","marvel"],
["maximus","瘋狂的馬克西姆斯","Maximus the Mad","異人族","智力・心靈","comics","Black Bolt 的弟弟，與王位衝突有關。","Maximus|馬克西姆斯","marvel"],
["karnak","卡爾納克","Karnak","異人族","分析弱點","comics","擅長找出事物弱點的異人族成員。","Karnak","marvel"],
["gorgon","戈爾貢","Gorgon","異人族","力量・震波","comics","異人族王室成員。","Gorgon","marvel"],
["triton","崔頓","Triton","異人族","水中生存","comics","異人族水下活動能力者。","Triton","marvel"],
["annihilus","殲滅者","Annihilus","宇宙反派","宇宙控制杖","comics","負空間的重要反派，與 Annihilation 大事件有關。","Annihilus|湮滅者","marvel"],
["super","超級史克魯爾人","Super-Skrull / Kl'rt","宇宙反派","複合超能力","comics","具備驚奇四超人能力的 Skrull 戰士。","Super Skrull","marvel"],
["ronan","控訴者羅南","Ronan the Accuser","克里帝國","宇宙武器","mcu","克里族戰士，電影中與 Thanos 和力量寶石相關。","Ronan|指控者","marvel"],
["quasar","類星體","Quasar / Wendell Vaughn","宇宙英雄","量子手環","comics","與 Quantum Bands 相關的宇宙守護者。","Quasar","marvel"],
["nova","新星","Nova / Richard Rider","宇宙英雄","Nova Force","comics","Nova Corps 的代表性英雄。","Nova|Richard Rider","marvel"],
["novasam","新星（山姆）","Nova / Sam Alexander","宇宙英雄","Nova Force","comics","年輕新星英雄。","Sam Alexander","marvel"],
["moondragon","月龍","Moondragon / Heather Douglas","宇宙英雄","心靈能力","comics","高階心靈能力者，與 Drax 家族故事相關。","Moondragon","marvel"],
["phylavell","菲拉威爾","Phyla-Vell","宇宙英雄","宇宙能量","comics","曾使用 Captain Marvel、Quasar 等身分。","Phyla-Vell","marvel"],
["marvell","邁威爾","Mar-Vell / Captain Marvel","宇宙英雄","宇宙感知","comics","克里英雄，漫畫早期 Captain Marvel 稱號的代表人物。","Mar-Vell|Marvel隊長","marvel"],
["makkari","馬卡里","Makkari","永恆族","超高速","mcu","永恆族成員，以超高速聞名。","Makkari","marvel"],
["thena","蒂娜","Thena","永恆族","宇宙武器","mcu","能創造宇宙能量武器的永恆族戰士。","Thena","marvel"],
["ajax","阿賈克","Ajak","永恆族","治癒・宇宙溝通","mcu","永恆族領袖之一，與天神組相連。","Ajak","marvel"],
["sprite","絲派特","Sprite","永恆族","幻象","mcu","能創造幻象的永恆族成員。","Sprite","marvel"],
["druig","德魯伊格","Druig","永恆族","心靈操控","mcu","具控制思想能力的永恆族成員。","Druig","marvel"],
["kingo","金勾","Kingo","永恆族","能量投射","mcu","具宇宙能量投射能力的永恆族成員。","Kingo","marvel"],
["phastos","法斯托斯","Phastos","永恆族","科技發明","mcu","永恆族發明家。","Phastos","marvel"],
["gilgamesh","吉爾伽美什","Gilgamesh","永恆族","力量","mcu","永恆族中的強大近戰戰士。","Gilgamesh","marvel"],
["storm","暴風女","Storm / Ororo Munroe","X 戰警","氣象操控","comics","能操控天氣的 X-Men 領袖之一。","Storm|奧蘿蘿","marvel"],
["rogue","小淘氣","Rogue / Anna Marie","X 戰警","吸收能力・記憶","comics","透過接觸吸收能力和記憶的變種人。","Rogue|羅剎女","marvel"],
["gambit","金牌手","Gambit / Remy LeBeau","X 戰警","動能充能","comics","可對物體充入動能的變種人。","Gambit|牌皇","marvel"],
["nightcrawler","夜行者","Nightcrawler / Kurt Wagner","X 戰警","瞬間移動","comics","可短距傳送及具敏捷性的變種人。","Nightcrawler|藍魔鬼","marvel"],
["beast","野獸","Beast / Hank McCoy","X 戰警","智力・變種體質","comics","X-Men 創始成員之一，科學家。","Beast|漢克麥考伊","marvel"],
["iceman","冰人","Iceman / Bobby Drake","X 戰警","低溫・冰","comics","能操控冰與冷的 X-Men 創始成員。","Iceman","marvel"],
["angel","天使","Angel / Warren Worthington III","X 戰警","飛行・強化","comics","X-Men 創始成員之一，亦曾成為 Archangel。","Archangel|大天使","marvel"],
["kitty","幻影貓","Kitty Pryde / Shadowcat","X 戰警","相位穿透","comics","可穿透物質的變種人。","Shadowcat|Kitty Pryde|幻影貓","marvel"],
["colossus","鋼人","Colossus / Piotr Rasputin","X 戰警","金屬化・力量","comics","能使身體金屬化的變種人。","Colossus|鋼力士","marvel"],
["magik","秘客","Magik / Illyana Rasputin","X 戰警","魔法・傳送","comics","與 Limbo 及魔法魂劍相關的變種人，Colossus 的妹妹。","Magik|魔劍客","marvel"],
["emma","白皇后","Emma Frost","X 戰警","心靈感應・鑽石化","comics","具強大心靈力量與鑽石形態的變種人。","Emma Frost|白后","marvel"],
["psylocke","靈蝶","Psylocke","X 戰警","心靈能力","comics","不同時期由 Betsy Braddock 與 Kwannon 等人物承擔的稱號。","Psylocke|靈蝶","marvel"],
["kwannon","觀音","Kwannon / Psylocke","X 戰警","心靈・格鬥","comics","以 Psylocke 身分行動的變種人，與 Betsy Braddock 曾有身分交換故事。","Kwannon","marvel"],
["betsy","貝琪布萊德克","Betsy Braddock","X 戰警","心靈能力","comics","曾擔任 Psylocke，後成為 Captain Britain。","Betsy Braddock|Captain Britain","marvel"],
["cable","機堡","Cable / Nathan Summers","X 戰警","心靈能力・時間旅行","comics","Scott Summers 的兒子，與未來時間線相關。","Cable|電索","marvel"],
["bishop","畢夏普","Bishop / Lucas Bishop","X 戰警","能量吸收","comics","來自未來時間線的 X-Men 成員。","Bishop|主教","marvel"],
["x23","X-23","Laura Kinney / Wolverine","X 戰警","再生・利爪","comics","Laura Kinney 是與 Logan 血緣相關的英雄，亦曾使用 Wolverine 稱號。","Laura Kinney|X23|蘿拉","marvel"],
["domino","多米諾","Domino / Neena Thurman","X-Force","機率操控","comics","可影響機率的變種人。","Domino|幸運女","marvel"],
["mystique","魔形女","Mystique / Raven Darkhölme","X 戰警","變形","comics","可變換外形的變種人。","Mystique|Raven","marvel"],
["sabretooth","劍齒虎","Sabretooth / Victor Creed","X 戰警反派","再生・力量","comics","Logan 的長期對手。","Sabretooth","marvel"],
["juggernaut","紅坦克","Juggernaut / Cain Marko","X 戰警反派","魔法強化","comics","藉 Cyttorak 的力量獲得強大體能；通常不是變種人。","Juggernaut|紅坦克","marvel"],
["sinister","驚惡先生","Mister Sinister / Nathaniel Essex","X 戰警反派","基因工程","comics","進行變種人遺傳研究的反派。","Mr Sinister|凶兆先生","marvel"],
["sentinels","哨兵機器人","Sentinels","X 戰警反派","反變種科技","comics","以偵測或對抗變種人為目的的機器人，與 Sentry 不同。","Sentinel|哨兵機械","marvel"],
["legion","軍團","Legion / David Haller","X 戰警","多重人格・現實操控","comics","Charles Xavier 的兒子，擁有與人格及多種超能力相關的故事。","Legion|大群","marvel"],
["hope_s","希望桑默斯","Hope Summers","X 戰警","能力模仿・調節","comics","變種人重要角色，與 Phoenix 事件相關。","Hope Summers|希望","marvel"],
["quicksilver","快銀","Quicksilver / Pietro Maximoff","復仇者","超高速","mcu","Wanda 的雙胞胎兄弟；漫畫與 MCU 背景存在差異。","快銀|Pietro|Quicksilver","marvel"],
["polaris","北極星（Polaris）","Polaris / Lorna Dane","X 戰警","磁力操控","comics","具有磁場控制能力的變種人。","Polaris","marvel"],
["havok","浩劫","Havok / Alex Summers","X 戰警","能量投射","comics","Scott Summers 的兄弟。","Havok|衝擊波","marvel"],
["dazzler","炫音","Dazzler / Alison Blaire","X 戰警","聲轉光","comics","可將聲音轉化為光能的變種人。","Dazzler|閃爍","marvel"],
["jubilee","歡歡","Jubilee / Jubilation Lee","X 戰警","能量爆發","comics","能生成等離子能量爆發的變種人。","Jubilee|李千歡","marvel"],
["blink","閃爍","Blink / Clarice Ferguson","X 戰警","傳送","comics","可開啟傳送通道的變種人。","Blink","marvel"],
["multipleman","分身人","Multiple Man / Jamie Madrox","X 戰警","分身","comics","可製造自身複製體。","Multiple Man","marvel"],
["forge","鍛造者","Forge","X 戰警","發明・機械","comics","天賦能理解與創造科技。","Forge","marvel"],
["squirrel","松鼠女孩","Squirrel Girl / Doreen Green","英雄","敏捷・松鼠溝通","comics","能與松鼠溝通的英雄，其故事常採用幽默風格；不因喜劇勝績任意推定宇宙級戰力。","Squirrel Girl","marvel"],
["moon_girl","月亮女孩","Moon Girl / Lunella Lafayette","英雄","智力","comics","年輕天才，與 Devil Dinosaur 合作。","Moon Girl","marvel"],
["devildino","惡魔恐龍","Devil Dinosaur","英雄","體型・力量","comics","與 Moon Girl 搭檔的紅色恐龍。","Devil Dinosaur","marvel"],
["ghost_rider","惡靈戰警","Ghost Rider / Johnny Blaze","超自然英雄","地獄火・懺悔之眼","comics","與復仇之靈結合的摩托車騎士。","Ghost Rider|鬼面騎士|強尼布雷茲","marvel"],
["ghost_robbie","惡靈戰警（羅比）","Ghost Rider / Robbie Reyes","超自然英雄","地獄火・車輛","comics","駕駛汽車的 Ghost Rider 角色。","Robbie Reyes","marvel"],
["blade","刀鋒戰士","Blade / Eric Brooks","超自然英雄","吸血鬼獵人","comics","具有吸血鬼相關能力的獵人。","Blade","marvel"],
["morbius","魔比斯","Morbius / Michael Morbius","反英雄","生化吸血能力","comics","實驗導致類吸血鬼能力的科學家。","Morbius|莫比烏斯吸血鬼","marvel"],
["elsa","艾莎血石","Elsa Bloodstone","超自然英雄","怪物獵人・血石","comics","Bloodstone 家族的怪物獵人。","Elsa Bloodstone","marvel"],
["werewolf","暗夜狼人","Werewolf by Night / Jack Russell","超自然英雄","狼人變化","comics","與狼人詛咒及超自然世界相關的角色。","Werewolf by Night|Jack Russell","marvel"],
["manthing","類人體","Man-Thing / Ted Sallis","超自然英雄","植物體質・維度","comics","與 Nexus of All Realities、恐懼能量相關的生物。","沼澤怪|Man Thing","marvel"],
["nightmare","夢魘","Nightmare","魔法界","夢境操控","comics","與夢境維度和恐懼相關的魔法存在。","Nightmare","marvel"],
["agony","痛苦","Agony","共生體","共生體能力","comics","Venom 後代之一。","Agony","marvel"],
["carnage","屠殺","Carnage / Cletus Kasady","共生體","共生體能力","comics","與 Cletus Kasady 結合的危險共生體。","Carnage|血蜘蛛","marvel"],
["toxin","毒素","Toxin","共生體","共生體能力","comics","Carnage 的後代共生體。","Toxin","marvel"],
["antivenom","反猛毒","Anti-Venom","共生體","共生體能力","comics","具特定治療與共生體相互作用的角色版本。","Anti Venom","marvel"],
["blackcat","黑貓","Black Cat / Felicia Hardy","蜘蛛家族","敏捷・機率","comics","與 Spider-Man 密切相關的反英雄。","Black Cat|Felicia Hardy","marvel"],
["maryjane","瑪莉珍","Mary Jane Watson","蜘蛛家族","表演・支持","comics","Peter Parker 漫畫中的重要伴侶。","MJ|Mary Jane","marvel"],
["mcu_mj","蜜雪兒瓊斯","Michelle Jones-Watson","蜘蛛家族","學生","mcu","MCU Peter 的同學與戀人，與漫畫 Mary Jane 不同。","MJ|Michelle Jones","disney"],
["auntmay","梅嬸","May Parker","蜘蛛家族","家族","mcu","Peter 的重要照顧者與道德支柱。","梅姨|Aunt May","marvel"],
["uncleben","班叔","Ben Parker","蜘蛛家族","家族","comics","Spider-Man 起源故事中的重要人物。","班叔叔|Uncle Ben","marvel"],
["green_goblin","綠惡魔","Green Goblin / Norman Osborn","蜘蛛人反派","科技・強化","comics","Spider-Man 的主要對手之一。","Green Goblin|綠魔","marvel"],
["docock","八爪博士","Doctor Octopus / Otto Octavius","蜘蛛人反派","機械觸手・智力","comics","使用機械臂的科學家與 Spider-Man 宿敵。","Doc Ock|Doctor Octopus","marvel"],
["sandman","沙人","Sandman / Flint Marko","蜘蛛人反派","沙化","comics","可操控自身沙質身體。","Sandman","marvel"],
["electro","電光人","Electro / Max Dillon","蜘蛛人反派","電能","comics","操控電力的反派。","Electro","marvel"],
["lizard","蜥蜴人","Lizard / Curt Connors","蜘蛛人反派","變形・再生","comics","研究再生技術後轉變為蜥蜴形態的科學家。","Lizard","marvel"],
["vulture","禿鷹","Vulture / Adrian Toomes","蜘蛛人反派","飛行裝置","comics","使用飛行裝備的反派。","Vulture","marvel"],
["mysterio","神秘法師","Mysterio / Quentin Beck","蜘蛛人反派","幻象・科技","mcu","利用幻象與科技欺騙英雄的反派。","神秘客|Mysterio","marvel"],
["kraven","獵人克萊文","Kraven the Hunter / Sergei Kravinoff","蜘蛛人反派","狩獵・體術","comics","以狩獵 Spider-Man 為代表的反派。","Kraven","marvel"],
["rhino","犀牛人","Rhino / Aleksei Sytsevich","蜘蛛人反派","裝甲・力量","comics","以犀牛裝甲及強大力量聞名。","Rhino","marvel"],
["scorpion","蠍子人","Scorpion / Mac Gargan","蜘蛛人反派","裝備・強化","comics","使用蠍尾及強化身體的反派。","Scorpion","marvel"],
["shocker","震盪人","Shocker / Herman Schultz","蜘蛛人反派","震波裝備","comics","使用震動手套的反派。","Shocker","marvel"],
["hobgoblin","惡鬼","Hobgoblin / Roderick Kingsley","蜘蛛人反派","科技裝備","comics","使用 Goblin 技術的反派稱號。","Hobgoblin","marvel"],
["morlun","魔倫","Morlun","蜘蛛人反派","生命能量吸收","comics","Inheritors 一族的成員，以蜘蛛圖騰為目標。","Morlun","marvel"],
["madameweb","蜘蛛夫人","Madame Web / Cassandra Webb","蜘蛛家族","預知・心靈","comics","與蜘蛛圖騰的命運和心靈感知密切相關。","Madame Web","marvel"],
["spiderwoman","蜘蛛女","Spider-Woman / Jessica Drew","蜘蛛家族","蜘蛛能力・生物能","comics","具有蜘蛛相關能力的獨立英雄，與 Gwen Stacy 的版本不同。","Jessica Drew|Spider Woman","marvel"],
["scarletspider","猩紅蜘蛛","Scarlet Spider / Ben Reilly","蜘蛛家族","蜘蛛能力","comics","Peter Parker 的複製人，曾擔任 Spider-Man。","Ben Reilly|紅蜘蛛","marvel"],
["kaine","凱恩","Kaine Parker / Scarlet Spider","蜘蛛家族","蜘蛛能力","comics","另一位與 Peter 複製人故事相關的蜘蛛英雄。","Kaine","marvel"],
["spiderpunk","龐克蜘蛛人","Spider-Punk / Hobie Brown","蜘蛛家族","蜘蛛能力","comics","以反抗權威為主題的另類蜘蛛英雄。","Spider Punk|Hobie Brown","marvel"],
["spidernoir","黑暗蜘蛛人","Spider-Man Noir","蜘蛛家族","蜘蛛能力","comics","具有 noir 風格的蜘蛛人替代版本。","Spider Noir","marvel"],
["penny","潘妮帕克","Peni Parker / SP//dr","蜘蛛家族","機甲・蜘蛛連結","comics","駕駛蜘蛛型機甲的替代宇宙英雄。","Peni Parker|SPDR","marvel"],
["spiderham","豬豬人","Spider-Ham / Peter Porker","蜘蛛家族","蜘蛛能力・喜劇","comics","擬人豬版本的蜘蛛英雄。","Spider Ham|Peter Porker","marvel"],
["moleman","鼴鼠人","Mole Man / Harvey Elder","驚奇四超人反派","地下世界","comics","操控地下怪物勢力的反派。","Mole Man","officialDirectory"],
["herbie","赫比","H.E.R.B.I.E.","驚奇四超人","機器人・科技","comics","與 Fantastic Four 相關的機器人助手。","HERBIE|赫比機器人","officialDirectory"],
["shallabal","莎拉巴爾","Shalla-Bal","宇宙英雄","宇宙能量版本","comics","與 Norrin Radd 及 Zenn-La 有關的角色，在不同版本中也可能承接 Silver Surfer 身分。","Shalla Bal","officialDirectory"],
["hood","紅兜帽","The Hood / Parker Robbins","反派","神秘魔法","comics","曾使用神秘斗篷力量的反派。","Hood|Parker Robbins","officialDirectory"],
["zelma","澤爾瑪","Zelma Stanton","魔法界","魔法研究","comics","與 Doctor Strange 的圖書館與魔法知識故事相關。","Zelma Stanton","officialDirectory"],
["alicia","艾莉西亞馬斯特斯","Alicia Masters","驚奇四超人","雕塑","comics","Ben Grimm 的重要伴侶。","Alicia Masters","marvel"],
["puppetmaster","傀儡大師","Puppet Master / Phillip Masters","驚奇四超人反派","傀儡操控","comics","透過特殊材料創造傀儡影響人物的反派。","Puppet Master","marvel"],
["high_evolutionary","至高進化者","High Evolutionary / Herbert Wyndham","反派","演化科技","comics","使用科技改造生命的科學家；MCU 具有別樣設定。","High Evolutionary|高等進化","marvel"],
["superskrull","超級史克魯爾","Super-Skrull (MCU)","反派","複合能力","mcu","MCU 秘密入侵相關的強化 Skrull 版本。","Super Skrull|Gravik","disney"],
["talos","塔洛斯","Talos","史克魯爾","變形","mcu","史克魯爾人領袖之一，與 Nick Fury 合作。","Talos","marvel"],
["captainbritain","英國隊長","Captain Britain / Brian Braddock","英雄","魔法裝備・力量","comics","與多元宇宙和 Captain Britain Corps 有關。","Captain Britain|Brian Braddock","marvel"],
["captainuniverse","宇宙隊長","Captain Universe / Uni-Power","宇宙英雄","宇宙能量","comics","Uni-Power 選擇宿主後的英雄身分，非固定人物。","Captain Universe","marvel"],
["adam","亞當術士（電影）","Adam Warlock (MCU)","星際異攻隊","宇宙能量","mcu","MCU《星際異攻隊3》登場的不同版本。","Adam Warlock","disney"],
["mantis","螳螂女","Mantis","星際異攻隊","情緒感應","mcu","可感知及影響情緒的 Guardians 成員。","Mantis","marvel"],
["cosmo","太空犬科斯莫","Cosmo the Spacedog","星際異攻隊","心靈能力","mcu","具心靈能力的太空犬。","Cosmo","marvel"],
["yondu","勇度","Yondu Udonta","掠奪者","哨箭武器","mcu","Peter Quill 的養父與掠奪者領袖。","Yondu","marvel"],
["kraglin","克雷林","Kraglin Obfonteri","星際異攻隊","哨箭","mcu","勇度的隊友，後加入星際異攻隊。","Kraglin","marvel"],
["collector","收藏者","Taneleer Tivan / The Collector","宇宙存在","宇宙長老","comics","宇宙長老之一，廣泛收集珍稀物件。","Collector|收藏家","marvel"],
["grandmaster","宗師","En Dwi Gast / Grandmaster","宇宙存在","宇宙長老","comics","宇宙長老之一，經常舉辦競賽。","Grandmaster","marvel"],
["howardduck","霍華鴨","Howard the Duck","反英雄","機智・武術","comics","來自另一個世界的擬人鴨角色。","Howard Duck","marvel"],
["kanghe","留存者","He Who Remains","TVA","時間科技","tva","《Loki》中的 TVA 歷史核心，與 Kang 的不同版本相關。","He Who Remains|遺留之人|剩下的人","multiverse"],
["victortimely","維克多泰姆利","Victor Timely","TVA","時間科技","tva","《Loki》第二季出現的 Kang 變體。","Timely","multiverse"],
["kangrama","拉瑪圖","Rama-Tut","多元宇宙","時間科技","comics","Kang 人生或替代版本敘事中的古埃及法老身分。","Rama Tut","marvel"],
["immortus","不朽者","Immortus","多元宇宙","時間科技","comics","與 Kang 相關的時間旅行身分。","Immortus","marvel"],
["ironlad","鋼鐵小子","Iron Lad / Nathaniel Richards","Young Avengers","科技・時間旅行","comics","與 Kang 的年輕版本有關，曾組建 Young Avengers。","Iron Lad","marvel"],
["wiccan","巫術小子","Wiccan / Billy Kaplan","Young Avengers","魔法・現實操控","comics","與 Wanda 家族及 Young Avengers 相關的魔法英雄。","Wiccan|比利|巫術","marvel"],
["speed","疾速","Speed / Tommy Shepherd","Young Avengers","超高速","comics","與 Wiccan、Wanda 的家族故事相關。","Speed|Tommy","marvel"],
["hulkling","浩克小子","Hulkling / Teddy Altman","Young Avengers","變形・力量","comics","具有 Kree 和 Skrull 血統的英雄。","Hulkling","marvel"],
["patriot","愛國者","Patriot / Eli Bradley","Young Avengers","強化體能","comics","與美國隊長傳承相關的青年英雄。","Patriot|Eli Bradley","marvel"],
["stature","身高女","Stature / Cassie Lang","Young Avengers","體型改變","comics","Scott Lang 的女兒，以體型變化能力行動。","Cassie Lang|Stinger","marvel"],
["cloak","斗篷","Cloak / Tyrone Johnson","街頭英雄","黑暗維度・傳送","comics","與 Dagger 組成搭檔。","Cloak","marvel"],
["dagger","匕首","Dagger / Tandy Bowen","街頭英雄","光能","comics","與 Cloak 搭檔行動的光能英雄。","Dagger","marvel"],
["elektra","艾麗卡","Elektra Natchios","街頭英雄","刺客・武術","comics","與 Daredevil 有複雜關係的武術家。","Elektra","marvel"],
["bullseye","靶眼","Bullseye","街頭反派","投擲・精準射擊","comics","能運用多種物品作精準攻擊的 Daredevil 對手。","Bullseye","officialDirectory"],
["stick","棍叟","Stick","街頭英雄","武術・感官","comics","曾指導 Matt Murdock。","Stick","marvel"],
["misty","迷霧騎士","Misty Knight","街頭英雄","科技義肢・調查","comics","具機械義肢的調查員及英雄。","Misty Knight","marvel"],
["colleen","柯琳溫","Colleen Wing","街頭英雄","劍術・武術","comics","與 Iron Fist、Misty Knight 相關的武術家。","Colleen Wing","marvel"],
["jigsaw","拼圖","Jigsaw / Billy Russo","街頭反派","戰術・犯罪","comics","Punisher 的主要敵人之一。","Jigsaw|Billy Russo","marvel"],
["kilgrave","紫人","Purple Man / Zebediah Killgrave","街頭反派","心智控制","comics","能影響他人心智，與 Jessica Jones 故事密切相關。","Kilgrave|Purple Man","marvel"],
["jameson","詹姆森","J. Jonah Jameson","蜘蛛家族","新聞媒體","comics","Daily Bugle 的知名出版人，與蜘蛛人敘事密切相關。","JJJ|Jameson","marvel"],
["phil","菲爾考森","Phil Coulson","神盾局","情報・領導","mcu","神盾局資深探員，與 Avengers 及 Agents of S.H.I.E.L.D. 相關。","Phil Coulson|考森","disney"],
["hill","瑪麗亞希爾","Maria Hill","神盾局","情報・戰術","mcu","神盾局重要探員。","Maria Hill","marvel"],
["sharon","雪倫卡特","Sharon Carter","神盾局","情報・戰鬥","mcu","Peggy Carter 的親屬，曾以特工身分活動。","Sharon Carter|Agent 13","marvel"],
["hela2","海拉（漫畫）","Hela","阿斯嘉","死亡神力","comics","漫畫中的死亡女神，與 Hel、阿斯嘉神族相關。","Hela","marvel"],
["negar","負空間領主 Blastaar","Blastaar","宇宙反派","力量・能量","comics","負空間中的反派之一。","Blastaar","marvel"],
["finfang","龍芬方","Fin Fang Foom","反派","龍形・力量","comics","龍形外星生命。","Fin Fang Foom","marvel"],
["karnilla","卡尼拉","Karnilla","阿斯嘉","魔法","comics","與 Nornheim 及阿斯嘉神族相關的強大魔法師。","Karnilla","marvel"],
["mastermind","幻象大師","Mastermind / Jason Wyngarde","X 戰警反派","幻象","comics","透過心靈幻象影響他人的變種人。","Mastermind","marvel"],
["mysterium","神秘金屬相關英雄 Forge","Forge（已收錄）","X 戰警","科技","comics","與 Forge 角色檔案相同，保留主檔。","","marvel"]
];
const present = new Set(people.map(p=>p.id));
expandedPeople.forEach(([id,name,en,team,power,earth,desc,aliases,source])=>{if(!present.has(id)&&id!=="mysterium"){people.push({id,name,en,team,power,earth,desc,aliases,source,status:"curated"});present.add(id)}});
Object.assign(people.find(p=>p.id==="shang"),{name:"尚氣（MCU）",aliases:"尚氣|上氣|Shang-Chi|Shang Chi|徐尚氣|功夫大師|十環",desc:"MCU 版尚氣，本名 Xu Shang-Chi，文武與映麗之子、徐夏靈的兄長；受父親訓練成為武術家，後取得十環。與漫畫鄭尚氣為不同連續性。",source:"shang"});
for(const p of people){if(!p.status)p.status="curated";if(!p.aliases)p.aliases="";}
const newLinks=[
["oaa","tribunal","最高創造者／受命維護秩序"],["oaa","toob","Immortal Hulk 敘事中的關聯"],["tribunal","eternity","多元宇宙秩序"],["tribunal","infinity","抽象實體／秩序"],["tribunal","death","宇宙抽象實體"],["tribunal","oblivion","宇宙抽象實體"],["tribunal","protégé","宇宙層級衝突"],["protégé","scathan","對抗"],["firstfirmament","tribunal","宇宙秩序脈絡"],["firstfirmament","arish","天神組宇宙史"],["order","chaos","相對概念"],["order","inbetweener","創造關聯"],["chaos","inbetweener","創造關聯"],["beyonders","tribunal","Secret Wars 前夕衝突"],["beyonders","molecule","Secret Wars 計畫"],["molecule","doom","Secret Wars 力量來源"],["molecule","reed","共同重建宇宙"],["phoenix","jean","宿主／力量"],["phoenix","hope_s","宿主相關"],["eternity","infinity","互補概念"],["oblivion","death","抽象實體"],["death","thanos","漫畫重要關聯"],["celestial_oaa","arish","天神組"],["arish","tiamut","天神組"],["arish","exitar","天神組"],["abraxas","galactus","宇宙平衡關聯"],["franklin","reed","父子"],["franklin","sue","母子"],["franklin","valeria","兄妹"],["valeria","doom","重要羈絆"],["shang","shangcomic","跨媒體對應角色"],["shang","xialing","兄妹"],["shang","katy","摯友"],["shang","yingli","母子"],["shang","yingnan","阿姨／導師"],["shang","razorfist","十環衝突"],["shang","deathdealer","訓練者／對手"],["wenwu","yingli","伴侶"],["wenwu","xialing","父女"],["shangcomic","zhengzu","父子"],["shangcomic","jiangli","母子"],["shangcomic","sisterhammer","異母手足"],["shangcomic","sisterdagger","異母手足"],["shangcomic","brothersabre","異母手足"],["shangcomic","sisterstaff","異母手足"],["shangcomic","jimmywoo","Agents of Atlas"],["shangcomic","silk","Agents of Atlas"],["shangcomic","brawn","Agents of Atlas"],["shangcomic","lunasnow","Agents of Atlas"],["shangcomic","aero","Agents of Atlas"],["shangcomic","wave","Agents of Atlas"],["shangcomic","whitefox","Agents of Atlas"],["shangcomic","crescent","Agents of Atlas"],["shangcomic","swordmaster","Agents of Atlas"],["strange","ancientone","導師"],["strange","clea","伴侶／魔法盟友（漫畫）"],["strange","mordo","魔法對手"],["strange","dormammu","宿敵"],["strange","nightmare","宿敵"],["wanda","chthon","混沌魔法淵源"],["juggernaut","cyttorak","魔法賦能"],["hulk","abomination","宿敵"],["hulk","leader","宿敵"],["hulk","redhulk","對手"],["hulk","skarr","父子"],["thor","beta","盟友"],["thor","gorr","對手"],["thor","heimdall","盟友"],["thor","sif","盟友"],["thor","malekith","對手"],["thor","surtur","對手"],["thor","enchantress","對手"],["zeus","hercules","父子"],["zeus","ares","父子"],["reed","alicia","家庭友人"],["ben","alicia","伴侶"],["reed","moleman","宿敵"],["reed","herbie","機器人夥伴"],["reed","annihilus","負空間對手"],["silver","shallabal","伴侶／不同故事版本"],["miles","spiderpunk","蜘蛛家族"],["spidey","blackcat","盟友／伴侶（漫畫）"],["spidey","maryjane","伴侶（漫畫）"],["spidey","mcu_mj","伴侶（MCU）"],["spidey","auntmay","嬸侄"],["spidey","uncleben","叔侄（漫畫）"],["spidey","green_goblin","宿敵"],["spidey","docock","宿敵"],["spidey","sandman","對手"],["spidey","electro","對手"],["spidey","lizard","對手"],["spidey","vulture","對手"],["spidey","mysterio","對手"],["spidey","kraven","對手"],["spidey","scarletspider","複製人"],["spidey","kaine","複製人"],["spidey","silk","蜘蛛咬傷淵源"],["spidey","venom","對手／盟友"],["venom","carnage","共生體後代"],["carnage","toxin","共生體後代"],["blackbolt","medusa","伴侶"],["medusa","crystal","姊妹"],["blackbolt","maximus","兄弟"],["blackbolt","lockjaw","王室夥伴"],["profX","legion","父子"],["profX","storm","導師"],["profX","beast","導師"],["profX","iceman","導師"],["cyclops","cable","父子"],["cyclops","havok","兄弟"],["colossus","magik","兄妹"],["rogue","gambit","伴侶"],["wolverine","sabretooth","宿敵"],["wolverine","x23","重要家族淵源"],["magneto","polaris","父女"],["wanda","quicksilver","雙胞胎"],["wanda","wiccan","家族淵源"],["wanda","speed","家族淵源"],["wiccan","hulkling","伴侶"],["wiccan","speed","兄弟"],["scott","stature","父女"],["kang","kanghe","變體"],["kang","victortimely","變體"],["kang","kangrama","身分版本"],["kang","immortus","身分版本"],["kang","ironlad","年輕版本"],["quill","yondu","養父子"],["quill","egoy","父子（MCU 不同設定）"],["yondu","kraglin","隊友"],["quill","mantis","家族淵源（MCU）"],["matt","elektra","伴侶／盟友"],["matt","bullseye","宿敵"],["matt","stick","導師"],["frank","jigsaw","宿敵"],["jessica","kilgrave","宿敵"],["danny","colleen","盟友"],["misty","colleen","夥伴（漫畫）"],["cloak","dagger","搭檔"],["nat","redguardian","家族淵源"],["yelena","redguardian","家族淵源"],["yelena","ghost","隊友"],["yelena","usagent","隊友"]
];
newLinks.forEach(([a,b,label])=>{if(people.some(p=>p.id===a)&&people.some(p=>p.id===b))edges.push({a,b,label})});
const rankedAdd=[
["oaa","漫畫｜創造者","The One Above All / OAA","cosmic","至高創造者概念，不是普通戰鬥角色；不以物理破壞力量化。",7],
["tribunal","漫畫｜多元宇宙審判","生命法庭 Living Tribunal","cosmic","維護宇宙間平衡和司法秩序；故事版本及特殊例外需分開。",6],
["eternity","漫畫｜宇宙具現","Eternity（宇宙級具現）","cosmic","抽象時空概念；具現的規模不同。",5],
["eternity","漫畫｜多元宇宙具現","Multi-Eternity","cosmic","多元宇宙層級的永恆具現，與單一宇宙層級不同。",6],
["infinity","漫畫｜抽象存在","Infinity","cosmic","空間與無限概念具現。",5],
["oblivion","漫畫｜抽象存在","Oblivion","cosmic","非存在與虛無概念；普通攻擊尺度不適用。",6],
["death","漫畫｜抽象存在","Mistress Death","cosmic","死亡概念的抽象存在。",5],
["phoenix","漫畫｜完整力量","Phoenix Force","cosmic","需區分本體、宿主、碎片及具現狀態。",6],
["toob","Immortal Hulk","The One Below All","cosmic","與毀滅、Below-Place、創造者層級關聯的版本；不等同格鬥排名。",7],
["beyonders","2015 事件前夕","The Beyonders","cosmic","群體能力與個體實力不同；多元宇宙能力。",6],
["molecule","Secret Wars 2015","Molecule Man（強化事件狀態）","comics","特定 Secret Wars 劇情中承受和傳遞巨量力量。",6],
["molecule","漫畫一般版本","Molecule Man（常態差異）","comics","能力可操縱物質／能量，受時期、心理限制。",5],
["franklin","漫畫｜高峰","Franklin Richards（宇宙創造表現）","comics","特定時期的現實創造能力；不是常態。",6],
["firstfirmament","漫畫","First Firmament","cosmic","原初宇宙具現，難以套用普通格鬥尺度。",6],
["abraxas","漫畫","Abraxas","cosmic","與多元宇宙破壞威脅相關。",6],
["inbetweener","漫畫","In-Betweener","cosmic","抽象宇宙平衡相關能力。",5],
["chaos","漫畫","Lord Chaos","cosmic","宇宙抽象概念。",5],
["order","漫畫","Master Order","cosmic","宇宙抽象概念。",5],
["dormammu","漫畫｜黑暗維度","Dormammu（維度內）","comics","在黑暗維度能力強大；離開領域表現未必相同。",5],
["mephisto","漫畫｜地獄領域","Mephisto","comics","魔法與靈魂干涉；領域與情境影響強度。",5],
["chthon","漫畫","Chthon","comics","古老神祇，混沌魔法與黑暗神書。",5],
["celestial_oaa","漫畫天神組","One Above All（Celestial）","comics","與創造者 TOAA 為不同角色。",5],
["arish","漫畫","Arishem the Judge","comics","天神組成員；宇宙能量。",5],
["tiamut","漫畫","Dreaming Celestial","comics","天神組成員。",5],
["shang","MCU｜基礎","尚氣（徒手武術）","mcu","受十環組織訓練的頂尖武術家；不使用十環。",1],
["shang","MCU｜十環","尚氣（十環）","mcu","十環允許能量衝擊、遠距攻擊和機動強化。",3],
["shangcomic","漫畫｜基礎","漫畫尚氣（徒手）","comics","精通武術與氣；不將裝備算入。",1],
["shangcomic","漫畫｜十環","漫畫尚氣（十環）","comics","漫畫十環裝備的強化版本；與電影十環不等同。",3],
["wenwu","MCU｜十環","文武（持有十環）","mcu","長期持有十環、武術與能量投射能力。",3],
["xialing","MCU｜武術","徐夏靈","mcu","武術、格鬥與武器。",1],
["quicksilver","MCU","快銀","mcu","高速度，不等同無限反應或移動。",3],
["storm","漫畫","暴風女","comics","天氣操控；環境影響能力。",4],
["legion","漫畫","Legion（多重人格能力）","comics","特定人格可能改寫現實；狀態不穩定。",5],
["blackbolt","漫畫","黑蝠王","comics","聲音能造成大範圍破壞，受情境限制。",4],
["ghost_rider","漫畫","惡靈戰警（Johnny Blaze）","comics","地獄火與懺悔之眼，非對所有對象同等有效。",4],
["magik","漫畫","Magik","comics","Limbo、靈魂劍和傳送能力。",4],
["gorr","漫畫","屠神者（All-Black）","comics","裝備強化時可威脅神族。",5]
];
rankedAdd.forEach(([person,label,name,earth,desc,tier])=>variants.push({id:"v"+variants.length,person,label,name,earth,desc,tier}));
tiers[7]=["超越多元宇宙／創造者","敘事中的創造者層級，不作一般戰鬥量化","#e2cbff"];
work("漫畫","comics","漫畫","1967 出版",1967,"生命法庭首次登場","Strange Tales #157","生命法庭與 Strange 的重要早期故事。","tribunal",["tribunal","strange"],4.1);
work("漫畫","comics","漫畫","2004 出版",2004,"至高無上者的具現","Fantastic Four #511","驚奇四超人故事中呈現創作者象徵。","oaa",["oaa","reed","sue","ben","johnny"],11.1);
work("漫畫","comics","漫畫","1973 出版",1973,"尚氣首次登場","Special Marvel Edition #15","Master of Kung Fu 角色起點。","shang",["shangcomic"],4.1);
work("漫畫","comics","漫畫","2020 出版",2020,"尚氣：兄弟姊妹","Shang-Chi (2020) #1","五兵會和尚氣家族衝突。","shangfamily",["shangcomic","zhengzu","sisterhammer","sisterdagger","brothersabre"],28.1);
work("漫畫","comics","漫畫","2018–2021 出版",2018,"不朽浩克","Immortal Hulk","與伽瑪能量、Below-Place 及 One Below All 相關的漫畫故事。","marvel",["hulk","toob","oaa"],26.5);
const shangFilm=works.find(w=>w.en==="Shang-Chi and the Legend of the Ten Rings");
if(shangFilm)shangFilm.characters.push("xialing","katy","yingli","yingnan","razorfist","deathdealer");
const secret=works.find(w=>w.en==="Secret Wars (2015)");if(secret)secret.characters.push("beyonders","molecule","franklin","tribunal");
const ragnarok=works.find(w=>w.en==="Thor: Ragnarok");if(ragnarok)ragnarok.characters.push("heimdall","skurge","surtur");

// Official directory snapshot: only names actually observed on Marvel.com, 2026-12-30.
// 2897 is the displayed directory total, not our current imported total.
const officialDirectoryMeta={total:2897,pages:81,asOf:"2026-12-30",verifiedPages:[1,12],complete:false};
const verifiedOfficialRows=[
["3-D Man","Charles Chandler & Hal Chandler","3-d-man-chandler"],["3-D Man","Delroy Garrett, Jr.","3-d-man-delroy-garrett"],["8-Ball","Jeff Hagees","8-ball-jeff-hagees"],["A","Clair Moore","a-lady-killers"],["Aamir Khan","","aamir-khan"],["Aardwolf","Chon Li","aardwolf"],["Abdul Alhazred","Abd-el-Hazred"],["Aberration","Rana Philips"],["Abigail Brand","Abigail Thanriaguiaxus"],["Abomination","Emil Blonsky"],["Dr. Josef Reinstein","Abraham Erskine"],["Abraxas","Abraxas"],["Absorbing Man","Carl Crusher Creel"],["Abyss","Nils Styger"],["Abyss","Alien, Nova villain"],["Abyss","Nils Styger"],["Ace","G.R.A.M.P.A."],["Achebe","Unknown"],["Acrobat","Carl Zante"],["Adam Destine","Adam Destine"],["Adam II","Earth-8206"],["Adam Mann","Adam Mann"],["Adam Warlock","Magus"],["Adaptoid","New Enforcers"],["Adaptoid","Adaptoids"],["Administrator","Unrevealed"],["Adversary",""],["Aegis","Lady of All Sorrows"],["Aegis","Trey Jason Rollins"],["Aero","Lei Ling"],["Aero","Melody Guthrie"],["Aftershock","Allison Dillon"],["Agatha Harkness",""],["Aged Genghis","Unrevealed"],["Agent","Daniel Shook"],["Agent Mobius",""],
["Bron-Char",""],["Bronze","Trista Marshall"],["Brothers Grimm","Percy and Barton Grimes"],["Brothers Grimm","Nathan Dolly"],["Bruno Carrelli",""],["Brutacus","Unrevealed"],["Brynocki","Brynocki"],["Bubonicus","Unknown, possibly Bubonicus"],["Bucky","Fred Davis"],["Bucky","James Buchanan Barnes (clone)"],["Bug","Unpronounceable by humans"],["Bug-Eyed Voice","Arthur Bigelow"],["Bull","Unrevealed"],["Bull Brogin","Brogin"],["Bulldozer","Henry Camp"],["Bullseye",""],["Bushmaster","Quincy McIver"],["Bushwacker","Carl Burbank"],["Busta Bloodvessel","Unrevealed"],["Byrrah","Byrrah"],["Byte","Byte"],["Cable","Nathan Summers"],["Caffrey","Caffrey"],["Caiera","Caiera"],["Cain Marko","Cain Marko"],["Calavera","Calavera"],["Caledonia",'Alysande "Sandy" Stuart'],["Caliban",""],["Caliban","Unrevealed"],["Calico","Becca Constance Simon-Pinette"],["Callisto","Unrevealed"],["Callisto","Unrevealed, presumed Callisto"],["Calvin Morse","Calvin Morse"],["Calvin Rankin","Calvin Montgomery Rankin"],["Cameron Hodge","Cameron Hodge"],["Cammi","Cammi"],
["Mister Fantastic","Reed Richards","mister-fantastic"],["Invisible Woman","Susan Storm Richards","invisible-woman"],["The Thing",'Benjamin "Ben" Grimm',"the-thing-benjamin-grimm"],["Human Torch",'Jonathan "Johnny" Storm'],["H.E.R.B.I.E.","Humanoid Experimental Robot B-Type Integrated Electronics"],["Galactus","Galan","galactus"],["Shalla Bal",""],["Mole Man","Harvey Rupert Elder","mole-man"],["Ironheart","Riri Williams"],["Hood","Parker Robbins"],["Zelma Stanton",""],["Mephisto","","mephisto"]
];
const officialMatches = {"Abomination|Emil Blonsky":"abomination","Abraxas|Abraxas":"abraxas","Absorbing Man|Carl Crusher Creel":"absorbingman","Aero|Lei Ling":"aero","Agatha Harkness|":"agatha","Agent Mobius|":"mobius","Bullseye|":"bullseye","Cable|Nathan Summers":"cable","Cain Marko|Cain Marko":"juggernaut","Mister Fantastic|Reed Richards":"reed","Invisible Woman|Susan Storm Richards":"sue","The Thing|Benjamin \"Ben\" Grimm":"ben","Human Torch|Jonathan \"Johnny\" Storm":"johnny","H.E.R.B.I.E.|Humanoid Experimental Robot B-Type Integrated Electronics":"herbie","Galactus|Galan":"galactus","Shalla Bal|":"shallabal","Mole Man|Harvey Rupert Elder":"moleman","Ironheart|Riri Williams":"riri","Hood|Parker Robbins":"hood","Zelma Stanton|":"zelma","Mephisto|":"mephisto"};
verifiedOfficialRows.forEach(([name,identity,slug],i)=>{const officialKey=name+"|"+identity;const found=people.find(p=>p.id===officialMatches[officialKey]);const url=slug?"https://www.marvel.com/characters/"+slug:"https://www.marvel.com/characters";if(found){found.official=true;found.officialName=name;found.officialIdentity=identity;found.officialUrl=url;found.aliases+=(found.aliases?"|":"")+name+"|"+identity;}else{people.push({id:"official-"+i,name,en:identity?name+" · "+identity:name,aliases:name+"|"+identity,team:"待整理",power:"未核實",earth:null,desc:"Marvel 官方角色目錄索引。此項已確認名稱及目錄身分；背景、地球編號、能力與登場作品仍待核實。",status:"index",official:true,officialName:name,officialIdentity:identity,officialUrl:url,source:"officialDirectory"});}});

// Additional official directory pages captured directly in the A–Z view.
const nextOfficialRows=`agent-x-nijo|Agent X|NIJO (FULL NAME UNREVEALED)
agent-zero|Agent Zero|CHRISTOPH NORD
aggamon|Aggamon|AGGAMON
aguila-alejandro-montoya|El Águila|ALEJANDRO MONTOYA
aguila-paco-montoya|Aguila|PACO MONTOYA
ahab|Ahab|RODERICK "RORY" CAMPBELL
ahab-earth-811|Ahab|RODERICK "RORY" CAMPBELL
ai-apaec|Ai Apaec|AI APAEC
aiko-maki|Ninetyseven|AIKO MAKI
air-walker-gabriel-lan|Air-Walker|GABRIEL LAN
airstrike-dmitri-bukharin|Airstrike|DIMITRI BUKHARIN
aisha|Aisha|
ajak|Ajak|
ajax-francis|Ajax|FRANCIS (SURNAME NAME UNREVEALED)
ajaxis|Ajaxis|BOB 123
akhenaten|Akhenaten|AMENHOTEP IV
aladi-ko-eke|Aladi Ko Eke|ALADI KO EKE
alan-o-neil|Alan O'Neil|ALAN O'NEIL
albert-elsie-dee|Albert|(ALBERT) ALBERT; (ELSIE-DEE) ELSIE-DEE
albino-augusta-seger|Albino|AUGUSTA SEGER
albion-peter-hunter|Albion|PETER HUNTER
alchemy|Alchemy|THOMAS JONES
aldebron|Aldebron|ALDEBRON
aleta-ogord-earth-691|Starhawk|ALETA OGORD
alex-wilder|Alex Wilder|
alexander-bont|Alexander Bont|ALEXANDER BONT
alexander-lexington|Alexander Lexington|ALEXANDER LEXINGTON
alflyse|Alflyse|ALFLYSE
alice|Alice|ALICE (LAST NAME UNREVEALED)
alicia-masters|Alicia Masters|ALICIA REISS MASTERS
alioth|Alioth|ALIOTH THE USURPER
alkhema|Alkhema|ALKHEMA
all-american|All-American|GIOVANNI MAGNICONTE
allatou|Allatou|ALLATOU
alpha-the-ultimate-mutant|Alpha the Ultimate Mutant|ALPHA
alphonso-mack-mackenzie|Alphonso Mackenzie|MACK
alter-ego|Alter Ego|ALTER EGO
alvi|Alvi Brorson|ALVI BRORSON
alysande-stuart|Alysande Stuart|ALYSANDE STUART
alyssa-moy|Alyssa Moy|DR. ALYSSA MOY
amadeus-cho|Brawn|AMADEUS CHO
amalgam|Amalgam|UNREVEALED
amalia-chavez|Amalia Chavez|DR. AMALIA PECOSO CHAVEZ
amanda|Amanda|AMANDA
amelia-voght|Amelia Voght|AMELIA VOGHT
amergin|Amergin|AMERGIN
miss-america-america-chavez|America Chavez|
american-eagle-jason-strongbow|American Eagle|JASON STRONGBOW
americop|Americop|BARTHOLOMEW “BART” GALLOWS
amiko|Amiko|AMIKO (FULL NAME UNREVEALED)
aminedi|Aminedi|UNREVEALED
ammit|Ammit|
amphibion|Amphibion|QNAX
amphibius|Amphibius|UNREVEALED
amun|Amun|JON KASIYA
anaconda|Anaconda|BLANCHE "BLONDIE" SITZNSKI
anak|Anak|UNREVEALED
ananastasia|Ananastasia|ANANASTASIA "ANNA" RINALDI
anarchist|Anarchist|TIKE ALICAR
ancient-one|Ancient One|YAO
andrea-andreas-von-strucker-ultimate|Andrea|ANDREAS AND ANDREA VON STRUCKER
android-man|Android Man|ANDROID MAN
aneka|Aneka|
anelle|Anelle|ANELLE
anesthesia-ana|Anesthesia|ANA (LAST NAME UNREVEALED)
angar-the-screamer|Angar the Screamer|DAVID ALAN ANGAR
angel-angel-salvadore|Angel|ANGEL SALVADORE
angel-earth-311|Angel|WERNER
angel-ultimate|Angel|WARREN WORTHINGTON III
angel-warren-worthington-iii|Angel|WARREN KENNETH WORTHINGTON III
angel-dust|Angel Dust|CHRISTINE (FULL NAME UNREVEALED)
angel-face|Angel Face|UNREVEALED
angela-aldrif-odinsdottir|Angela|ALDRIF ODINSDOTTIR
anita-blake-anita-blake-universe|Anita Blake|ANITA KATERINE BLAKE
ankhi|Ankhi|ANKHI (LAST NAME UNREVEALED)
anna-ameyama|Anna Ameyama|
annabelle-riggs|Dr. Annabelle Riggs|ANNABELLE RIGGS
annalee|Annalee|ANNALEE (FULL NAME UNREVEALED)
anne-marie-cortez|Anne-Marie Cortez|ANNE-MARIE CORTEZ
annie-ghazikhanian|Annie Ghazikhanian|ANNIE GHAZIKHANIAN
annihilus|Annihilus|
anole|Anole|VICTOR BORKOWSKI
anomaly|Anomaly|INAPPLICABLE
answer-aaron-nicholson|Answer|AARON NICHOLSON
ant-man-eric-o-grady|Ant-Man|ERIC O’GRADY
ant-man-scott-lang|Ant-Man|SCOTT LANG
anthropomorpho|Anthropomorpho|UNREVEALED, ANTHROPOMORPHO
anti-cap|Anti-Cap|UNREVEALED
antiphon-the-overseer|Antiphon the Overseer|ANTIPHON
anubis|Anubis|ANPU
anvil-john-anvil|Anvil|JOHN "JOHNNY" ANVIL
apache-kid-alan-krandal|Apache Kid|ALAN KRANDAL
apache-kid-rosa|Apache Kid|UNREVEALED
ape-morlock|Ape|UNREVEALED
ape-largo-earth-1211|Ape Largo|KEY LARGO
apocalypse-age-of-apocalypse|Apocalypse|EN SABAH NUR
apocalypse-earth-58163|Apocalypse|EN SABAH NUR
apocalypse-en-sabah-nur|Apocalypse|EN SABAH NUR
apocalypse-beast|Apocalypse Beast|UNREVEALED
apollo|Apollo|PHOEBUS APOLLO
appraiser|Appraiser|UNREVEALED
aquarian|Aquarian|WUNDARR
aqueduct|Aqueduct|PETER VAN ZANTE
aquon|Aquon|AQUON
arabian-knight-abdul-qamar|Arabian Knight|ABDUL QAMAR
arachne-julia-carpenter|Julia Carpenter|
araki|Araki|ARAKI (FULL NAME UNREVEALED)
aralune|Aralune|BECKY RYAN
spider-girl-anya-corazon|Araña|AÑA "ANYA" SOFIA CORAZON
arc|Arc|UNREVEALED
arcade|Arcade|UNREVEALED
arcanna|Arcanna|DR. ARCANNA JONES
arch-e-5912|Arch-E-5912|ARCH-E-5912
arclight|Arclight|PHILIPPA SONTAG
arcturus-rann|Arcturus Rann|ARCTURUS RANN
ares|Ares|ARES
aria|Aria|ARIA
arides|Arides|ARIDES
arishem|Arishem|ARISHEM THE JUDGE
arize|Arize|ARIZE
armadillo|Armadillo|ANTONIO RODRIGUEZ
armageddon-arm-chedon|Armageddon|ARM'CHEDON
armor-hisako-ichiki|Armor|HISAKO ICHIKI
armor-hisako-ichiki-ultimate-earth-6160|Armor|HISAKO ICHIKI
armorer|Armorer|UNREVEALED
arnim-zola|Arnim Zola|
arranger|Arranger|OSWALD P. SILKWORTH
arsenal|Arsenal|UNREVEALED
artie-maddicks|Artie Maddicks|ARTHUR "ARTIE" MADDICKS
artume|Artume|ARTUME
asbestos-lady|Asbestos Lady|VICTORIA MURDOCK
asbestos-man|Asbestos Man|PROFESSOR ORSON KASLOFF
ashcan|Ashcan|ALEXANDER WOOLCOT
asmodeus|Asmodeus|ASMODEUS
asp-cleo-nefertiti|Asp|CLEOPATRA "CLEO" NEFERTITI
assassin-mimeyoshi|Assassin|INAPPLICABLE
asteroth|Asteroth|ASTEROTH
astra|Astra|UNREVEALED
astronomer|Astronomer|UNKNOWN
asylum-henrique-gallante|Asylum|HENRIQUE MANUEL GALLANTE
atalon-earth-93060|Atalon|UNKNOWN
atlas-erik-josten|Atlas|ERIK STEPHAN JOSTEN
atlas-steve-rand|Atlas|STEVE RAND
atlez|Atlez|ATLEZ`.split("\n").map(s=>s.split("|"));
const nextOfficialMatches={"ajak":"ajax","alicia-masters":"alicia","amadeus-cho":"brawn","miss-america-america-chavez":"america","ancient-one":"ancientone","angel-warren-worthington-iii":"angel","annihilus":"annihilus","ant-man-scott-lang":"scott","apocalypse-en-sabah-nur":"apoc","ares":"ares","arishem":"arish"};
nextOfficialRows.forEach(([slug,name,identity])=>{
const url="https://www.marvel.com/characters/"+slug;
const p=people.find(x=>x.id===nextOfficialMatches[slug]);
if(p){p.official=true;p.officialName=name;p.officialIdentity=identity;p.officialUrl=url;p.aliases+="|"+name+"|"+identity}
else people.push({id:"marvel-"+slug,name,en:identity&&identity.toUpperCase()!==name.toUpperCase()?name+" · "+identity:name,aliases:name+"|"+identity,team:"待整理",power:"未核實",earth:null,desc:"Marvel 官網目錄已核對的角色名稱及身分。詳細背景、能力、地球及作品關係待補充。",status:"index",official:true,officialName:name,officialIdentity:identity,officialUrl:url,source:"officialDirectory"});
});
officialDirectoryMeta.verifiedPages=[1,2,3,4,5,12];

const additionalPeople=[
["darcy","黛西露易絲","Darcy Lewis","科學界","天文物理","mcu","Jane Foster 的助手及科學家，後參與西景鎮事件。","Darcy|黛西|達西","disney"],
["foggy","福吉尼爾森","Foggy Nelson","街頭英雄","法律","mcu","Matt Murdock 的好友、律師搭檔。","Franklin Nelson|Foggy","disney"],
["karen","凱倫佩吉","Karen Page","街頭英雄","調查・法律","mcu","與 Matt Murdock 和 Foggy 的律所、Frank Castle 有重要故事連繫。","Karen Page","disney"],
["claire","克萊兒坦普","Claire Temple","街頭英雄","醫療","mcu","在多位街頭英雄故事中出現的醫護人員。","Claire Temple|Night Nurse","disney"],
["maria_rambeau","瑪麗亞藍博","Maria Rambeau","復仇者","飛行・領導","mcu","Carol Danvers 的摯友及 Monica Rambeau 的母親；另有 Earth-838 版本。","Maria Rambeau","disney"],
["vanessa","凡妮莎","Vanessa Carlysle","反英雄","人類","fox","Wade Wilson 的伴侶，電影版本與漫畫 Copycat 有差異。","Vanessa|Copycat","multiverse"],
["vanessa_fisk","凡妮莎費斯克","Vanessa Fisk","街頭反派","藝術・策劃","mcu","Wilson Fisk 的伴侶。","Vanessa Marianna|Vanessa Fisk","disney"],
["alexei","梅琳娜","Melina Vostokoff","紅房","情報・科技","mcu","Natasha 與 Yelena 的養母，前紅房特工。","Melina Vostokoff","disney"],
["mayday","梅黛帕克","Mayday Parker / Spider-Girl","蜘蛛家族","蜘蛛能力","comics","MC2 漫畫系列中 Peter Parker 與 Mary Jane 的女兒。","May Parker|Spider Girl|Mayday","marvel"],
["okoye","奧科耶","Okoye","瓦干達","武術・振金武器","mcu","瓦干達皇家護衛隊 Dora Milaje 的重要戰士。","Okoye","disney"],
["nakia","娜奇雅","Nakia","瓦干達","間諜・格鬥","mcu","瓦干達戰士及間諜，與 T'Challa 有伴侶關係。","Nakia","disney"],
["ayo","阿尤","Ayo","瓦干達","武術","mcu","Dora Milaje 成員。","Ayo","disney"],
["aneka_movie","阿妮卡","Aneka (MCU)","瓦干達","武術","mcu","瓦干達戰士及午夜天使成員，與 Ayo 有情感關聯。","Aneka","disney"],
["bobbi","芭比莫斯","Bobbi Morse (Agents of S.H.I.E.L.D.)","神盾局","格鬥・情報","mcu","神盾局探員，與 Lance Hunter 有情感關聯；與漫畫 Mockingbird 分開。","Bobbi Morse|Mockingbird","disney"],
["hunter","蘭斯杭特","Lance Hunter","神盾局","戰鬥・情報","mcu","神盾局合作特工，與 Bobbi Morse 曾是夫妻。","Lance Hunter","disney"],
["daisy","黛西強森","Daisy Johnson / Quake","神盾局","震波操控","mcu","神盾局探員，具有引發震動的超能力。","Skye|Quake|Daisy Johnson","disney"],
["fitz","里奧菲茲","Leopold Fitz","神盾局","工程學","mcu","神盾局工程師，與 Jemma Simmons 是重要夥伴。","Leo Fitz|Leopold Fitz","disney"],
["jemma","潔瑪西蒙斯","Jemma Simmons","神盾局","生化科學","mcu","神盾局科學家，與 Fitz 是重要夥伴。","Jemma Simmons","disney"],
["may","梅琳達梅","Melinda May","神盾局","格鬥・飛行","mcu","神盾局資深特工。","Melinda May|The Cavalry","disney"],
["ob","歐羅波若斯","O.B. / Ouroboros","TVA","時間科技","tva","TVA 技術專家，協助處理時間織機。","Ouroboros|OB|O.B.","multiverse"],
["b15","獵人 B-15","Hunter B-15","TVA","時間調查","tva","TVA 的重要角色，後參與機構改革。","Hunter B-15","multiverse"],
["cassie_mcu","凱西朗恩（MCU）","Cassie Lang","復仇者","皮姆粒子","mcu","Scott Lang 的女兒，電影版量子領域冒險中的重要角色。","Cassie Lang|Stature","disney"],
["mj_raimi","瑪莉珍（Raimi）","Mary Jane Watson (Raimi films)","蜘蛛家族","表演","raimi","Tobey 版 Peter Parker 的重要情感對象。","Mary Jane Watson","multiverse"],
["gwen_webb","關史黛西（Webb）","Gwen Stacy (Webb films)","蜘蛛家族","科學","webb","Andrew 版 Peter 的戀人，與漫畫 Ghost-Spider 不同。","Gwen Stacy","multiverse"],
["harry","哈利奧斯朋","Harry Osborn","蜘蛛家族","科技・強化","comics","Peter Parker 的朋友及 Norman Osborn 的兒子；不同影視版本故事各異。","Harry Osborn","marvel"],
["nathan","羅根（漫畫）","James Howlett / Logan (Comics)","X 戰警","再生・利爪","comics","漫畫主連續性的 Wolverine，與電影版本分開。","Logan|Wolverine|James Howlett","marvel"],
["remy","萊博（電影版）","Remy LeBeau (film)","X 戰警","動能充能","fox","電影版本 Gambit；與漫畫版故事分開。","Gambit|Remy LeBeau","multiverse"],
["matt_comic","夜魔俠（漫畫）","Matt Murdock (Comics)","街頭英雄","感官・格鬥","comics","漫畫世界的 Matt Murdock。","Daredevil|Matt Murdock","marvel"],
["peter_comic","彼得帕克（漫畫）","Peter Parker (Comics)","蜘蛛家族","蜘蛛能力","comics","漫畫主世界 Peter Parker，與 MCU 版本區分。","Spider-Man|Peter Parker|蜘蛛人","marvel"],
["wade_comic","死侍（漫畫）","Wade Wilson (Comics)","反英雄","再生・戰術","comics","漫畫連續性的 Wade Wilson，與電影版本區分。","Deadpool|Wade Wilson","marvel"],
["emma_comic","史黛希（漫畫）","Gwen Stacy (Earth-616)","蜘蛛家族","科學","comics","漫畫主世界 Gwen Stacy；與 Earth-65 Ghost-Spider 不同。","Gwen Stacy","marvel"]
];
additionalPeople.forEach(([id,name,en,team,power,earth,desc,aliases,source])=>{if(!people.some(p=>p.id===id))people.push({id,name,en,team,power,earth,desc,aliases,source,status:"curated"})});
const additionalRelationships=[
["matt","foggy","律所搭檔／摯友"],["matt","karen","伴侶情節／律所夥伴"],["matt","claire","盟友"],["frank","karen","盟友"],["foggy","karen","律所夥伴"],["darcy","jane","助手／好友"],["carol","maria_rambeau","摯友"],["monica","maria_rambeau","母女"],["deadpool","vanessa","伴侶"],["kingpin","vanessa_fisk","伴侶"],["redguardian","alexei","紅房家庭淵源"],["nat","alexei","養母女"],["yelena","alexei","養母女"],["tchalla","nakia","戀愛關係"],["ayo","aneka_movie","伴侶關係（影片呈現）"],["daisy","phil","導師"],["fitz","jemma","夫妻"],["bobbi","hunter","伴侶"],["may","phil","盟友／感情線"],["loki","b15","TVA 盟友"],["loki","ob","TVA 盟友"],["tobey","mj_raimi","伴侶"],["andrew","gwen_webb","伴侶"],["spidey","peter_comic","跨媒體角色"],["wade_comic","deadpool","跨媒體角色"],["peter_comic","wade_comic","漫畫盟友／對手"],["peter_comic","emma_comic","早期伴侶"],["peter_comic","harry","好友／衝突"],["peter_comic","maryjane","伴侶"],["peter_comic","mayday","父女（MC2 對應關係）"],["wolverine","nathan","跨媒體角色"]];
additionalRelationships.forEach(([a,b,label])=>edges.push({a,b,label}));


// Official directory snapshot, pages 6 through 11, observed 2026-12-30.
const officialPages6to11=`atleza|Atleza|ATLEZA LANGUNN
atom-smasher-michael-english|Atom-Smasher|MICHAEL ENGLISH
atom-smasher-ronald-english|Atom-Smasher|RONALD ENGLISH
att-lass|Att-Lass|
attuma|Attuma|
atum|Atum|
august-wu|August Wu of the Coral Shore|AUGUST WU
augustus-pug-pugliese|Pug|AUGUSTUS "PUG" PUGLIESE
augustus-beezer-ultimate|Augustus Beezer|AUGUSTUS BEEZER
aunt-may-may-parker|Aunt May|MAY REILLY PARKER-JAMESON
auran|Auran|
aurora|Aurora|JEANNE-MARIE BEAUBIER
authority|Authority|TITO MENDEZ
avalanche|Avalanche|LANCE ALVERS
avarrish|Avarrish|AVARRISH
avoe|Avoe|AVOE
awesome-andy|Awesome Andy|AWESOME ANDROID
axeman-bone|Axeman Bone|UNREVEALED
axo-alejandro-alex-mateo-luna|Axo|ALEJANDRO "ALEX" MATEO LUNA
axon|Axon|ERIN CICERO
axum|Axum|DANIEL "DANNY" BROUGHTON; LEGALLY CHANGED TO DANIEL AXUM
ayo|Ayo|
azazel|Azazel|AZAZEL
ba-al|Ba'al|BA'AL-HADAD
ba-al-ba-al-hadad|Ba'al|BA'AL HADAD
baby-kang|Baby Kang|NATHANIEL RICHARDS
babypool|Babypool|WADE WILSON
bakuto|Bakuto|
balder|Balder|BALDER
balkaa|Balkaa|BALKAA
bambi-modica|Bambi Modica|BARBARA "BAMBI" MODICA
ban-luck|Ban-Luck|UNREVEALED (PRESUMABLY BAN-LUCK)
bang|Bang|UNREVEALED
banshee|Banshee|SEAN CASSIDY
bantam|Bantam|BANTAM
barbarus|Barbarus|UNREVEALED
barnacle|Barnacle|MORTIMER EVERETT
baron-blood-falsworth|Baron Blood|LORD JOHN FALSWORTH
baron-heinrich-zemo-counter-earth|Baron Heinrich Zemo|BARON HEINRICH ZEMO
baron-mordo-karl-mordo|Baron Mordo|
baron-strucker|Baron Strucker|WOLFGANG VON STRUCKER; BARON STRUCKER
baron-von-blitzschlag|Baron von Blitzschlag|WERNHER VON BLITZSCHLAG
baron-zebek|Baron Zebek|ZEBEK
baron-zemo-heinrich-zemo|Baron Zemo|BARON HEINRICH ZEMO
baron-zemo-helmut-zemo|Zemo|
baroness-heike-zemo|Baroness|HEIKE ZEMO
baroness-blood|Baroness Blood|CROMWELL (FIRST NAME UNREVEALED)
baroness-s-bak|Baroness S'Bak|S'BAK
basher|Basher|UNREVEALED
basilisk-basil-elks|Basilisk|BASIL ELKS
basilisk-proto-husk|Basilisk|BASIL ELKS (CLONE)
bastion|Bastion|
batch-13|Batch-13|BATCH-13
bats|Bats|
battering-ram|Battering Ram|UNREVEALED
battlestar-lemar-hoskins|Battlestar|LEMAR HOSKINS
batwing|Batwing|JAMES SANTINI
beak|Beak|BARNELL BOHUSK
beast-earth-311|Beast|HENRY MCCOY
beast-henry-mccoy|Beast|HENRY PHILLIP "HANK" MCCOY
beast-ultimate|Beast|HENRY "HANK" MCCOY
beautiful-dreamer|Beautiful Dreamer|
bedlam-jesse-aaronson|Bedlam|JESSE AARONSON
beef|Beef|BUFORD WILSON
beetle-joaquim|Beetle|JOAQUIM (LAST NAME UNREVEALED)
beetle-leila-davis|Beetle|LEILA DAVIS
beetle-mk-ii|Beetle|UNREVEALED
beetle-mk-iii|Beetle|UNREVEALED
belasco|Belasco|BELASCO (FULL NAME UNREVEALED)
bella|Bella|UNREVEALED
bella-donna-boudreaux|Bella Donna Boudreaux|
bellona|Bellona|ERIS
ben-parker-earth-6078|Ben Parker|BENJAMIN "BEN" PARKER
ben-parker-proto-husk|Ben Parker|BEN PARKER (CLONE)
ben-parker-ultimate|Ben Parker|BENJAMIN "BEN" PARKER
ben-urich|Ben Urich|BEN URICH
ben-urich-ultimate|Ben Urich|BEN URICH
bengal-duc-no-tranh|Bengal|DUC NO TRANH
benjamin-rabin|Benjamin Rabin|DR. BENJAMIN RABIN
bennett-brant|Bennett Brant|BENNETT BRANT
berzerker|Berzerker|UNREVEALED
beta-ray-bill|Beta Ray Bill|BILL; LEGALLY CHANGED TO BETA RAY BILL
psylocke|Captain Britain|ELIZABETH "BETSY" BRADDOCK
betsy-braddock-ultimate|Betsy Braddock|COLONEL BETSY BRADDOCK
betty-brant|Betty Brant|
betty-ross-ultimate|Betty Ross|BETTY ROSS
betty-swanson|Betty Swanson|BETTY SWANSON
bevatron|Bevatron|FABIAN MARECHAL-JULBIN
beverly-switzler|Beverly Switzler|BEVERLY SWITZLER
beyonder|Beyonder|
big-bertha|Big Bertha|ASHLEY CRAWFORD
big-mother|Big Mother|UNKNOWN
big-wheel|Big Wheel|AXEL WEELE; LEGALLY CHANGED TO JACKSON WEELE
big-zero|Big Zero|AMITY HUNTER
biggie-benson|Biggie Benson|BENSON
billie-morales|Billie Morales|BILLIE MARIANA MORALES
binary|Binary|
bird-man-henry-hawk|Bird-Man|HAWK, HENRY
bird-man-proto-husk|Bird-Man|HENRY HAWK (CLONE)
bishop-earth-58163|Bishop|LUCAS BISHOP
bishop-lucas-bishop|Bishop|LUCAS BISHOP
bison|Bison|WILLIAM KITSON
bitter-frost-earth-982|Bitter Frost|BETTY FOREST
black-abbott|Black Abbott|UNKNOWN
black-bolt|Black Bolt|BLACKAGAR BOLTAGON
black-bolt-ultimate|Black Bolt|UNREVEALED
black-box|Black Box|GARABED BASHUR
black-cat-felicia-hardy|Black Cat|FELICIA HARDY
black-cat-ultimate|Black Cat|FELICIA HARDY
black-crow-jesse-black-crow|Black Crow|JESSE BLACK CROW
cull-obsidian|Cull Obsidian|
black-jack-tarr|Black Jack Tarr|JACK TARR
black-knight-dane-whitman|Black Knight|DANE WHITMAN
black-knight-nathan-garrett|Black Knight|NATHAN GARRETT
black-knight-sir-percy-of-scandia|Black Knight|SIR PERCY OF SCANDIA
black-light|Black Light|UNREVEALED
black-mamba|Black Mamba|TANYA SEALY
black-mariah|Black Mariah|MARIAH DILLARD
black-panther-azzuri-the-wise|Black Panther|AZZURI THE WISE
black-panther-bashenga|Black Panther|BASHENGA
black-panther-earth-2992|Black Panther|K'SHAMBA
black-panther-earth-58163|Black Panther|T'CHALLA
black-panther-king-tchaka|Black Panther|KING T'CHAKA
black-panther-syan|Black Panther|S'YAN
black-panther-t-challa|Black Panther|T'CHALLA
black-panther-tchalla-ultimate-earth-6160|Black Panther|T'CHALLA
black-queen-emma-steed|Black Queen|EMMA STEED
black-raazer|Black Raazer|UNREVEALED
black-rose|Black Rose|ROXANNE SIMPSON BLAZE
black-swan|Black Swan|
black-swan-yabbat-ummon-tarru|Black Swan|YABBAT UMMON TARRU
black-tarantula|Black Tarantula|CARLOS LAMUERTO
black-tom|Black Tom Cassidy|THOMAS “TOM” SAMUEL EAMON CASSIDY
black-widow-earth-311|Black Widow|NATASHA
black-widow-natasha-romanoff|Black Widow|NATASHA ROMANOFF
black-widow-ultimate|Black Widow|NATALIA ROMANOVA
black-widow-yelena|Yelena|
blackcloak|BlackCloak|UNREVEALED
blackhand-earth-691|Blackhand|UNREVEALED
blackheart|Blackheart|
blackjack-o-hare|Blackjack O'Hare|BLACKJACK O'HARE
blacklash|Blacklash|UNREVEALED
blackout-lilin|Blackout|UNREVEALED
blackout-marcus-daniels|Blackout|MARCUS DANIELS
blackthorn|Blackthorn|UNREVEALED
blackwing|Blackwing|UNREVEALED
blade-eric-brooks|Blade|ERIC BROOKS
blake-tower|Blake Tower|JAMAL CAVIL
blank|Blank|UNREVEALED
blaquesmith|Blaquesmith|UNREVEALED
blastaar|Blastaar|BLASTAAR
blazing-skull-mark-todd|Blazing Skull|MARK ANTHONY TODD
blimp|Blimp|UNREVEALED
blind-al|Blind Al|ALTHEA
blind-justice|Blind Justice|UNREVEALED
blindspot|Blindspot|UNREVEALED
blindspot-sam-chung|Blindspot|SAMUEL “SAM” CHUNG
blink-clarice-ferguson|Blink|CLARICE FERGUSON
blink-earth-295|Blink|CLARICE FERGUSON
bliss|Bliss|UNKNOWN
blistik|Blistik|VICTOR LILLIAN
blitziana|Blitziana|UNREVEALED
blitzkrieger|Blitzkrieger|FRANZ MITTELSTAEDT
blizzard-donald-gill|Blizzard|DONALD “DONNIE” GILL
blob|Blob|FREDERICK "FRED" J. DUKES
blob-ultimate|Blob|
blockade-earth-691|Blockade|UNREVEALED
blockbuster-bart-dietzel|Blockbuster|BART DIETZEL
blockbuster-michael-baer|Blockbuster|MICHAEL BAER
bloke|Bloke|MICHAEL "MICKEY" TORK
blood-brothers|Blood Brothers|UNREVEALED
blood-shadow|Blood Shadow|UNREVEALED
blood-spider|Blood Spider|MICHAEL BINGHAM
bloodaxe|Bloodaxe|JACKIE LUKUS
bloodhawk-earth-928|Bloodhawk|LEMUEL KRUG
bloodline-brielle-brooks|Bloodline|BRIELLE “BRI” BROOKS
bloodlust|Bloodlust|BEATTA DUBIEL
bloodscream|Bloodscream|UNREVEALED
bloodshed|Bloodshed|WYNDELL DICHINSON
bloodwraith|Bloodwraith|SEAN DOLAN
blow-hard|Blow-Hard|UNREVEALED
blue-diamond|Blue Diamond|ELTON T. MORROW
blue-marvel|Blue Marvel|ADAM BRASHEAR
blue-shield|Blue Shield|JOSEPH "JOEY" CARTELLI
blue-streak-don-thomas|Blue Streak|DON THOMAS
blue-streak-jonathan-swift|Blue Streak|JONATHAN SWIFT
bluebird-sally-avril|Bluebird|SALLY AVRIL
boar|Boar|UNREVEALED
bob-agent-of-hydra|Bob|BOB
bogeyman|Bogeyman|DOUGLAS M. CARMODY
bolivar-trask|Bolivar Trask|DR. BOLIVAR TRASK
bonebreaker|Bonebreaker|UNREVEALED
bonehead|Bonehead|UNREVEALED
bonnie|Bonnie|BONNIE (LAST NAME UNKNOWN)
bookie|Bookie|JOHN "JOHNNY" LADUE
bookworm|Bookworm|NELSON GRUBER
boom|Boom|UNREVEALED
tabitha-smith|Boom-Boom|TABITHA SMITH
boomerang|Boomerang|FREDERICK "FRED" MYERS
boomslang|Boomslang|UNREVEALED
bor|Bor|BOR
borgia|Borgia|BORGIA
boris|Boris|BORIS
bounty|Bounty|UNREVEALED
bova|Bova|BOVA AYRSHIRE
box-roger-bochs|Box|ROGER BOCHS
boy-thing|Boy-Thing|UNREVEALED
brad-wolfe-zaniac|Zaniac|BRAD WOLFE
brahl-earth-691|Brahl|BRAHL
brent-jackson|Brent Jackson|BRENT MONTGOMERY JACKSON
brian-banner|Brian Banner|DR. BRIAN BANNER
bride-of-nine-spiders-immortal-weapons|Bride of Nine Spiders|UNREVEALED
bride-of-nine-spiders-lightning-lords|Bride of Nine Spiders|UNREVEALED
brightstorm|Brightstorm|UNREVEALED
brio|Brio|UNREVEALED
broken-blade|Broken Blade|UNREVEALED`.split("\n").map(row=>row.split("|"));

const official6to11Matches={"baron-mordo-karl-mordo":"mordo","balder":"balder","beast-henry-mccoy":"beast","beta-ray-bill":"beta","psylocke":"betsy","beyonder":"beyonder","bishop-lucas-bishop":"bishop","black-bolt":"blackbolt","black-cat-felicia-hardy":"blackcat","blade-eric-brooks":"blade","blink-clarice-ferguson":"blink","blastaar":"negar"};
for(const [slug,name,identity] of officialPages6to11){
 const url="https://www.marvel.com/characters/"+slug, existing=people.find(p=>p.officialUrl===url||p.id===official6to11Matches[slug]);
 if(existing){Object.assign(existing,{official:true,officialName:name,officialIdentity:identity,officialUrl:url});existing.aliases=(existing.aliases||"")+"|"+name+"|"+identity;}
 else people.push({id:"marvel-"+slug,name,en:identity&&identity.toUpperCase()!==name.toUpperCase()?name+" · "+identity:name,aliases:name+"|"+identity,team:"待整理",power:"未核實",earth:null,desc:"Marvel 官網目錄已核對的角色名稱及身分；詳細背景、能力及作品待補充。",status:"index",official:true,officialName:name,officialIdentity:identity,officialUrl:url,source:"officialDirectory"});
}
officialDirectoryMeta.verifiedPages=[1,2,3,4,5,6,7,8,9,10,11,12];

// Additional alternate realities, with published handbook references and exact directory identifiers.
sources.alternateHandbook=["Official Handbook of the Marvel Universe: Alternate Universes 2005｜期刊索引","https://my.comics.org/issue/306187/?display=grid&issue_detail=2"];
const moreEarths=[
["e311","311","Marvel 1602","Marvel 1602 (2003)；以十七世紀初重新詮釋漫威英雄。"],
["e691","691","原始星際異攻隊的未來","Marvel Super-Heroes #18 (1969)；三十一世紀的星際異攻隊。"],
["e982","982","MC2 宇宙","What If? #105 (1998) 與 Spider-Girl；英雄的下一世代。"],
["e811","811","未來昔日","Days of Future Past；變種人遭哨兵控制的未來。"],
["e1191","1191","Bishop 的未來","Lucas Bishop 的未來背景，與主線發生時間旅行交集。"],
["e4935","4935","Askani 未來世界","Cable 的未來歷史與 Askani 故事。"],
["e9997","9997","Earth X","Earth X 系列；人類大規模獲得超能力的替代世界。"],
["e712","712","Squadron Supreme","最高戰隊主要版本之一。"],
["e7484","7484","Deathlok 的未來","Luther Manning 版本 Deathlok 的歷史背景。"],
["e148611","148611","New Universe","1986 年獨立出版線，包含 Star Brand 等角色。"],
["e8311","8311","Spider-Ham 動物宇宙","擬人動物版超級英雄，Peter Porker 為代表。"]
];
moreEarths.forEach(([id,code,name,desc])=>earths.push({id,code,name,type:"漫畫",group:"Comics",desc,status:"手冊索引",source:"alternateHandbook",color:"#a390cb"}));
for(const code of ["6078","2992","295","58163","928","6160"]){
 if(!earths.some(e=>e.code===code))earths.push({id:"e"+code,code,name:"Earth-"+code+"（官方角色索引）",type:"漫畫",group:"Comics",desc:"此編號出現在官方人物檔案的識別連結；具體世界背景仍待核對。",status:"編號待補充",source:"officialDirectory",color:"#a390cb"});
}
for(const p of people.filter(p=>p.id.startsWith("marvel-"))){const m=p.id.match(/-earth-(\d+)$/);if(m&&!p.earth){const earth=earths.find(e=>e.code===m[1]&&e.group==="Comics");if(earth)p.earth=earth.id;}}
sources.phoenixReading=["Marvel｜Avengers: Enter the Phoenix","https://share.marvel.com/comics/discover/2152/avengers-enter-the-phoenix"];
sources.darkholdReading=["Marvel｜The Darkhold","https://share.marvel.com/comics/discover/593/the-darkhold"];
sources.infinityReading=["Marvel｜Infinity Trilogy","https://share.marvel.com/comics/discover/787/infinity-trilogy"];
sources.cubeReading=["Marvel｜Cosmic Cube","https://latency.marvel.com/comics/discover/745/cosmic-cube"];
sources.knullReading=["Marvel｜Knull","https://share.marvel.com/comics/discover/1956/knull"];
sources.timekeepers=["Marvel｜The Time-Keepers","https://share.marvel.com/comics/discover/2147/the-time-keepers"];
sources.krakoa=["Marvel｜The Krakoan Era Finale","https://share.marvel.com/comics/discover/2434/the-krakoan-era-finale"];
sources.eternals=["Marvel｜Eternals by Neil Gaiman","https://share.marvel.com/comics/discover/2224/eternals-by-neil-gaiman"];
sources.thunderbolts=["Marvel｜Every Thunderbolts Team","https://share.marvel.com/comics/discover/2491/every-thunderbolts-team"];
sources.defenders=["Marvel｜Defenders","https://share.marvel.com/comics/discover/796/defenders"];
sources.heralds=["Marvel｜The Heralds of Galactus","https://share.marvel.com/comics/discover/2511/the-heralds-of-galactus"];
sources.heimdall=["Marvel｜Heimdall","https://share.marvel.com/comics/discover/1051/heimdall"];
sources.cosmicInvasion=["Marvel｜Cosmic Invasion 漫畫閱讀指南","https://share.marvel.com/comics/discover/2520/marvel-cosmic-invasion"];
sources.illuminati=["Marvel｜Things Reed Richards Feels Guilty About","https://share.marvel.com/comics/discover/2506/things-reed-richards-feels-guilty-about"];
sources.originalSin=["Marvel｜Original Sin","https://share.marvel.com/comics/discover/367/original-sin"];
sources.otherworld=["Marvel｜Excalibur 角色及世界設定","https://cdn.marvel.com/u/prod/marvel/i/pdf/MMRPG_Excalibur_20240819.pdf#page=10"];
// Enrich selected official entries with independent summaries; preserve official identities and distinct variants.
const profileUpdates=[
["attuma","阿圖瑪","亞特蘭提斯","水下活動・超人體能","comics","亞特蘭提斯的戰士與征服者，多次與納摩敵對。"],
["atum","阿圖姆","古神","神力","cosmic","原始神祇；以 Demogorge 形態與古神的歷史有關。"],
["aurora","極光","Alpha Flight","高速飛行・光能","comics","Jeanne-Marie Beaubier；Northstar 的雙胞胎姊妹，曾加入 Alpha Flight。"],
["azazel","阿薩佐","變種人","傳送","comics","與夜行者身世有重要漫畫情節的變種人；不同作品改寫角色關係。"],
["banshee","海妖","X 戰警","聲波","comics","Sean Cassidy 能以聲波產生攻擊與飛行效果。"],
["baron-strucker","史特拉克男爵","HYDRA","戰術・科技","comics","Wolfgang von Strucker，九頭蛇的重要領袖之一。"],
["bastion","巴斯蒂安","反變種人勢力","哨兵科技","comics","由哨兵相關科技形成的反變種人敵手，與 Operation: Zero Tolerance 有關。"],
["beak","鳥喙","變種人","鳥類生理","comics","Barnell Bohusk，外貌與鳥類特徵相關的變種人。"],
["belasco","貝拉斯科","魔界","黑魔法","comics","與 Limbo 和 Magik 的成長、魔法歷史密切相連。"],
["ben-urich","班・尤里克","記者","調查報導","comics","《Daily Bugle》的調查記者，常出現在蜘蛛人及夜魔俠故事。"],
["betty-brant","貝蒂・布蘭特","Daily Bugle","新聞","comics","與 Peter Parker 的工作和私人生活有長期故事交集。"],
["big-bertha","大貝莎","Great Lakes Avengers","體型變化","comics","Ashley Crawford，能改變身體質量及體型。"],
["black-knight-dane-whitman","黑騎士","復仇者","劍術・魔法武器","comics","Dane Whitman 繼承黑騎士身分，與 Ebony Blade 的詛咒相關。"],
["black-knight-nathan-garrett","黑騎士（Nathan Garrett）","反派","科技・騎戰","comics","以黑騎士稱號犯罪，Dane Whitman 的叔父。"],
["black-panther-king-tchaka","帝查卡","瓦干達","格鬥・王室資源","comics","T’Challa 的父親，曾以黑豹身分保衛瓦干達。"],
["blackheart","黑心魔","魔界","魔法・超自然","comics","Mephisto 創造的魔性存在，與 Ghost Rider 等角色交戰。"],
["blindspot-sam-chung","盲點","街頭英雄","隱形裝備・格鬥","comics","Samuel Chung，與夜魔俠合作並使用隱形裝備。"],
["blob","肉球","變種人","體型・耐久","comics","Frederick Dukes，經常與 X 戰警敵對的變種人。"],
["blue-marvel","藍驚奇","宇宙級英雄","反物質能量","comics","Adam Brashear，擁有強大的能量及超人體能，具有科學背景。"],
["bob-agent-of-hydra","九頭蛇特工鮑勃","HYDRA","基礎戰鬥","comics","Bob，常與死侍的喜劇情節相連。"],
["bolivar-trask","玻利瓦爾・特拉斯克","科學界","哨兵科技","comics","創造哨兵計畫的科學家，為反變種人故事的重要人物。"],
["tabitha-smith","爆爆","X-Force","能量炸彈","comics","Tabitha Smith，能製造具有爆炸效果的能量球。"],
["boomerang","迴力鏢","反派","投擲武器","comics","Fred Myers，使用各種迴力鏢的犯罪者。"],
["bor","波爾","阿斯嘉","神力","comics","奧丁之父，屬於阿斯嘉神族世代傳承。"],
["bloodline-brielle-brooks","血脈","超自然英雄","吸血鬼相關能力","comics","Brielle Brooks，Blade 的女兒，發掘自身超自然身世。"],
];
for(const [slug,name,team,power,earth,desc] of profileUpdates){let p=people.find(p=>p.id==="marvel-"+slug);if(p){Object.assign(p,{name,team,power,earth,desc,status:"curated",source:"officialDirectory"});p.aliases+="|"+name;}}
const profileRelations=[
["namor","marvel-attuma","亞特蘭提斯對手"],["magik","marvel-belasco","Limbo 歷史與敵對"],["matt_comic","marvel-ben-urich","調查報導與盟友"],["matt_comic","marvel-blindspot-sam-chung","導師與盟友"],["blade","marvel-bloodline-brielle-brooks","父女"],["mephisto","marvel-blackheart","創造者與被創造者"],["tchalla","marvel-black-panther-king-tchaka","父子（漫畫版本索引）"],["odin","marvel-bor","父子（漫畫脈絡）"],["sentinels","marvel-bolivar-trask","創造者／計畫"],["deadpool","marvel-bob-agent-of-hydra","故事搭檔"],["profX","marvel-banshee","X 戰警盟友"],["cable","marvel-tabitha-smith","X-Force 隊友"]
];
for(const [a,b,label] of profileRelations)if(people.some(p=>p.id===a)&&people.some(p=>p.id===b))edges.push({a,b,label});
