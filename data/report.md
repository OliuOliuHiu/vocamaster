# Báo cáo dữ liệu VocaMaster

_Tạo lúc 2026-11-02T15:54:53.415Z_

## Tổng quan

| Bộ | Số mục | Đã làm giàu | Bị đánh dấu | Câu Tatoeba | Câu AI |
|---|---:|---:|---:|---:|---:|
| EN A2 | 1411 | 1386 | 83 | 1655 | 1117 |
| EN B1 | 2445 | 2445 | 23 | 1710 | 3180 |
| EN B2 | 2778 | 2728 | 17 | 1011 | 4445 |
| EN C1 | 1064 | 1064 | 3 | 111 | 2017 |
| ZH HSK1 | 508 | 483 | 69 | 834 | 130 |
| ZH HSK2 | 752 | 752 | 159 | 1260 | 242 |
| ZH HSK3 | 955 | 955 | 231 | 1447 | 461 |
| ZH HSK4 | 977 | 954 | 230 | 1296 | 610 |
| ZH HSK 2.0 ngoài HSK 3.0 cấp 1–4 | 112 | 112 | 4 | 198 | 25 |

## Mục bị đánh dấu theo loại

| Loại | Số mục |
|---|---:|
| Thiếu trường bắt buộc (`missing-field`) | 16 |
| Câu ví dụ không chứa từ khóa (`keyword-missing`) | 59 |
| Câu ví dụ quá dài (`too-long`) | 0 |
| Câu ví dụ dùng từ vượt cấp quá 1 bậc (`above-level`) | 719 |
| Pinyin của từ trong câu khác pinyin nguồn (`pinyin-mismatch`) | 45 |
| Có ký tự lạ (`odd-chars`) | 16 |
| Hai câu ví dụ trùng nhau (`duplicate-example`) | 0 |
| Câu ví dụ thiếu bản dịch tiếng Việt (`missing-translation`) | 0 |
| Số âm Hán Việt khác số chữ Hán (`hanviet-mismatch`) | 1 |

### Thiếu trường bắt buộc (16)

- `zh-爸爸` 爸爸: radicals có 1 chữ, từ có 2 chữ
- `zh-纷纷` 纷纷: radicals có 1 chữ, từ có 2 chữ
- `zh-复习` 复习: chỉ có 1 câu ví dụ
- `zh-刚刚` 刚刚: radicals có 1 chữ, từ có 2 chữ
- `zh-渐渐` 渐渐: radicals có 1 chữ, từ có 2 chữ · 破灭 trong "他的希望渐渐破灭了。"
- `zh-仅仅` 仅仅: radicals có 1 chữ, từ có 2 chữ
- `zh-路` 路: chỉ có 0 câu ví dụ
- `zh-美丽` 美丽: chỉ có 0 câu ví dụ
- `zh-妹妹` 妹妹: radicals có 1 chữ, từ có 2 chữ
- `zh-默默` 默默: radicals có 1 chữ, từ có 2 chữ
- `zh-奶奶` 奶奶: radicals có 1 chữ, từ có 2 chữ
- `zh-亲爱` 亲爱: chỉ có 0 câu ví dụ
- `zh-扔` 扔: chỉ có 1 câu ví dụ
- `zh-爷爷` 爷爷: radicals có 1 chữ, từ có 2 chữ
- `zh-整整` 整整: radicals có 1 chữ, từ có 2 chữ
- `zh-只能` 只能: chỉ có 1 câu ví dụ

### Câu ví dụ không chứa từ khóa (59)

- `en-acceptance-n` acceptance: "Self-acceptance takes time."
- `en-axis-n` axis: "Put the dates on the x-axis."
- `en-commerce-n` commerce: "My sister works in e-commerce."
- `en-defense-n` defense: "She took a class in self-defense."
- `en-dozen-det` dozen: "I've told you dozens of times already!"
- `en-equip-v` equip: "The kitchen is equipped with a new oven."
- `en-foresee-v` foresee: "Nobody could have foreseen this problem."
- `en-grandchild-n` grandchild: "My grandmother has five grandchildren."
- `en-hearted-adj` hearted: "My grandmother is a very kind-hearted person." · "He seems cold-hearted, but he's actually shy."
- `en-literal-adj` literal: "Don't take it literally; he was joking."
- `en-misunderstand-v` misunderstand: "I think I misunderstood the question."
- `en-outdo-v` outdo: "Mom really outdid herself with dinner tonight."
- `en-outgrow-v` outgrow: "My son has outgrown all his shoes already." · "She outgrew her fear of dogs."
- `en-out-of-date-adj` out-of-date: "This map is out of date." · "My phone is out of date, so I need a new one."
- `en-outshine-v` outshine: "He outshone the other players today."
- `en-overhear-v` overhear: "I overheard them talking about the party."
- `en-overthrow-v` overthrow: "The government was overthrown in 1975."
- `en-schoolchild-n` schoolchild: "The schoolchildren are waiting for the bus."
- `en-stricken-adj` stricken: "She was grief-stricken after the news." · "We sent food to the drought-stricken area."
- `en-stride-v` stride: "He strode into the office and sat down." · "She strode across the street to catch the bus."
- `en-undreamed-adj` undreamed: "The internet gave us undreamed-of opportunities." · "She achieved undreamed-of success."
- `en-up-to-date-adj` up-to-date: "Is your phone software up to date?"
- `en-repellant-adj` repellant: "This jacket is water-repellant."
- `en-quip-v` quip: ""I'm not lazy, I'm saving energy," she quipped." · "He quipped that the coffee was stronger than his boss."
- `en-tastebud-n` tastebud: "This spicy dish will wake up your taste buds." · "Kids have more taste buds than adults."
- `zh-帮忙` 帮忙: "你能帮我一个忙吗？"
- `zh-打` 打: "我晚上给你打电话。"
- `zh-地` 地: "书掉在地上了。" · "这个地方很安静。"
- `zh-得` 得: "你得了第一名吗？" · 得了 trong "你得了第一名吗？"
- `zh-底` 底: "这个月底我要搬家。"
- `zh-东` 东: "太阳从东边出来。"
- `zh-度` 度: "我们打算去海边度假。" · 度假 trong "我们打算去海边度假。"
- `zh-古` 古: "我喜欢古典音乐。" · 古典 trong "我喜欢古典音乐。"
- `zh-环` 环: "这对耳环是我妈妈送的。" · 耳环 trong "这对耳环是我妈妈送的。"
- `zh-极` 极: 潜力 trong "他有极大的潜力。" · "这个主意好极了！"
- `zh-加` 加: "我今晚要加班。" · 加班 trong "我今晚要加班。"
- `zh-奖` 奖: "我昨天抽奖中了一个手机！"
- `zh-交朋友` 交朋友: "到新学校后，他很快就交到了朋友。"
- `zh-角` 角: "这个本子五块三角。" · 三角 trong "这个本子五块三角。"
- `zh-教` 教: "这个房间是教室。"
- `zh-解开` 解开: 谜 trong "你解开谜团了吗？" · "这个结我解不开。"
- `zh-科` 科: "我在儿科工作。" · 儿科 trong "我在儿科工作。"
- `zh-流传` 流传: "这个传说在我们这儿很流行。"
- `zh-米` 米: "我想买一袋大米。" · 大米 trong "我想买一袋大米。"
- `zh-南` 南: "我想去南方玩。"
- `zh-牌` 牌: "周末我们在家打牌吧。" · 打牌 trong "周末我们在家打牌吧。"
- `zh-跑` 跑: "我每天早上去公园跑步。" · 跑步 trong "我每天早上去公园跑步。"
- `zh-起` 起: "我每天六点起床。" · "对不起，我来晚了。"
- `zh-请假` 请假: "我明天想请一天假。" · 感冒 trong "他感冒了，今天请假了。"
- `zh-上` 上: "我八点上班。"
- `zh-数` 数: "这个数字不对，你再看看。"
- `zh-为-wei2` 为: "我以为你已经走了。"
- `zh-西` 西: "超市在学校的西边。"
- `zh-牙` 牙: "我每天早晚都刷牙。" · 早晚 trong "我每天早晚都刷牙。"
- `zh-再` 再: "请再说一遍，好吗？" · 再说 trong "请再说一遍，好吗？"
- `zh-照相` 照相: "请你给我们照张相。"
- `zh-阵` 阵: "刚才吹来一阵风，好凉快。" · 一阵 trong "刚才吹来一阵风，好凉快。"
- `zh-中奖` 中奖: "听说他买彩票中了大奖。"
- `zh-重-chong2` 重: 预定 trong "服务器重启预定在今晚9点。" · "我想重新写一遍。"

### Câu ví dụ dùng từ vượt cấp quá 1 bậc (719)

- `en-ability-n` ability: overestimated trong "He overestimated his ability."
- `en-adorn-v` adorn: ornate trong "The loaf of bread was adorned with ornate tiny squirrels."
- `en-advantage-n` advantage: procedure trong "This procedure has advantages and disadvantages."
- `en-advertising-n` advertising: campaign trong "The advertising campaign generated a lot of business for the company."
- `en-affair-n` affair: interfere trong "Why did you interfere in an affair that did not concern you at all?"
- `en-ancient-adj` ancient: monastery trong "I want to be a monk in an ancient monastery." · god trong "Some ancient peoples thought of the sun as their god."
- `en-balloon-n` balloon: popped trong "The balloon popped."
- `en-base-n` base: fundamental trong "The family is the fundamental base of society."
- `en-basic-adj` basic: division trong "Division is one of the basic arithmetic operations."
- `en-bite-n` bite: malaria trong "Mosquito's bite can cause malaria."
- `en-blessing-n` blessing: intellect trong "Health and intellect are the two blessings of life."
- `en-boiled-adj` boiled: chips trong "Would you prefer chips or boiled potatoes?"
- `en-boom-n` boom: housing trong "The city is enjoying a housing boom."
- `en-brake-n` brake: pedal trong "He pressed the brake pedal."
- `en-budget-n` budget: reviewed trong "I reviewed the budget, and decided to cut costs."
- `en-bureau-n` bureau: meteorological trong "The meteorological bureau has issued a red rainstorm alert."
- `en-bury-v` bury: nuts trong "Squirrels bury nuts."
- `en-chairman-n` chairman: elected trong "We elected Jack chairman."
- `en-chemical-adj` chemical: acid, reaction trong "When acid touches metal, a chemical reaction happens."
- `en-coin-n` coin: flip trong "Let's flip the coin."
- `en-crisp-n` crisp: packet trong "Can I have a packet of crisps?"
- `en-crop-n` crop: harvested trong "The rice crop was harvested."
- `en-cycle-n` cycle: vicious trong "I'm stuck in a vicious cycle of stress and bad sleep."
- `en-dancer-n` dancer: ballet trong "My sister is a ballet dancer."
- `en-defeat-n` defeat: lament trong "While we lament our team's defeat, the opposing fans dance and laugh."
- `en-disadvantage-n` disadvantage: procedure trong "This procedure has advantages and disadvantages."
- `en-double-adj` double: salary trong "He earns double my salary."
- `en-drawer-n` drawer: cables trong "Tom has a drawer full of USB cables."
- `en-dressed-adj` dressed: nicely trong "Tom is dressed very nicely."
- `en-east-adj` east: province trong "Zhejiang is a coastal province in East China."
- `en-endangered-adj` endangered: species trong "We must protect endangered species."
- `en-essay-n` essay: environment trong "Yanni wrote an essay about the environment."
- `en-euro-n` euro: conversion trong "Do you know the conversion rate between dollars and euros?"
- `en-evidence-n` evidence: evolution trong "Evolution has no evidence."
- `en-fairly-adv` fairly: spacious trong "The room was fairly spacious."
- `en-fiction-n` fiction: devotees trong "Devotees of science fiction will enjoy this new film."
- `en-fisherman-n` fisherman: skilled trong "My father is a skilled fisherman."
- `en-float-n` float: parade trong "Our school made a float for the parade."
- `en-forbid-v` forbid: clients trong "Company policy forbids us from dating clients."
- `en-force-n` force: territory trong "The armed forces occupied the entire territory."
- `en-fortune-n` fortune: stock trong "He lost a fortune in the stock market."
- `en-gas-n` gas: motorbike trong "My motorbike uses up a lot of gas."
- `en-gender-n` gender: regardless trong "Everyone should get the same chance, regardless of gender."
- `en-guard-n` guard: disguised trong "He entered the bank disguised as a guard."
- `en-harm-v` harm: oath trong "Doctors take an oath not to harm anyone."
- `en-highly-adv` highly: versatile trong "The programming language Java is highly versatile."
- `en-horn-n` horn: honking trong "Stop honking your horn, please!"
- `en-hunter-n` hunter: quiver trong "The hunter lost his quiver."
- `en-illegal-adj` illegal: fined trong "He was fined for illegal parking."
- `en-importance-n` importance: punctuality trong "Punctuality is of great importance in your new job."
- `en-it-n` IT: laptop trong "Call IT if your laptop won't start."
- `en-killer-n` killer: identified trong "The killer was identified thanks to footprints left at the scene."
- `en-labor-n` labor: manual trong "He does manual labor on a farm."
- `en-liter-n` liter: tub trong "How many liters does it take to fill a hot tub?"
- `en-load-n` load: laundry trong "I need to do a load of laundry."
- `en-loudly-adv` loudly: snored trong "He snored loudly during his sleep."
- `en-low-adj` low: ceilings trong "In Japan the ceilings are quite low for foreigners."
- `en-mass-adj` mass: transit trong "Mass transit is cheaper than driving."
- `en-military-adj` military: parade trong "What a nice military parade!"
- `en-moderate-adj` moderate: circulation trong "Moderate exercise stimulates the circulation of blood."
- … và 659 mục khác

### Pinyin của từ trong câu khác pinyin nguồn (45)

- `zh-变为` 变为: biàn wéi ≠ biàn wèi trong "天气由晴变为阴。" · biàn wéi ≠ biàn wèi trong "他的梦想终于变为现实。"
- `zh-不一会儿` 不一会儿: bù yīhuǐr5 ≠ bù yī huì er trong "不一会儿，雨就停了。" · 完了 trong "他不一会儿就做完了作业。"
- `zh-调-diao4` 调: 以 trong "她以轻柔的语调说话。" · diào ≠ tiáo trong "他被调到北京的分公司了。"
- `zh-干活儿` 干活儿: gàn huó r ≠ gàn huó ér trong "我爸爸每天都在地里干活儿。" · gàn huó r ≠ gàn huó ér trong "大家快去干活儿吧！"
- `zh-好处` 好处: hǎo chǔ ≠ hǎo chù trong "多喝水对身体有好处。" · hǎo chǔ ≠ hǎo chù trong "早睡早起有很多好处。"
- `zh-好玩儿` 好玩儿: 游戏 trong "这个游戏太好玩儿了！" · hǎo wán r ≠ hǎo wán ér trong "这个游戏太好玩儿了！"
- `zh-画儿` 画儿: huà r ≠ huà ér trong "墙上挂着一幅画儿。" · huà r ≠ huà ér trong "这张画儿是我女儿画的。"
- `zh-空儿` 空儿: kòng r ≠ kòng er trong "你明天有空儿吗？" · 再说 trong "我现在没空儿，一会儿再说。"
- `zh-快点儿` 快点儿: 迟到 trong "快点儿，要迟到了！" · kuài diǎn r ≠ kuài diǎn ér trong "快点儿，要迟到了！"
- `zh-老头儿` 老头儿: 下棋 trong "那个老头儿每天都在公园下棋。" · lǎo tóu r ≠ lǎo tóu er trong "那个老头儿每天都在公园下棋。"
- `zh-类似` 类似: 于 trong "你的问题类似于我的。" · lèi sì ≠ lèi shì trong "我也遇到过类似的事。"
- `zh-理发` 理发: lǐ fà ≠ lǐ fā trong "我下午要去理发。" · lǐ fà ≠ lǐ fā trong "你的头发太长了，该理发了。"
- `zh-列为` 列为: liè wéi ≠ liè wèi trong "这件事被列为第一位。" · 必修 trong "学校把这门课列为必修课。"
- `zh-率先` 率先: shuài xiān ≠ lǜ xiān trong "他率先举手回答了问题。" · shuài xiān ≠ lǜ xiān trong "我们公司率先用了新系统。"
- `zh-没法儿` 没法儿: méifǎr5 ≠ méi fǎ ér trong "这事儿我真没法儿帮你。" · méifǎr5 ≠ méi fǎ ér trong "堵车了，没法儿准时到。"
- `zh-没事儿` 没事儿: méi shì r ≠ méi shì ér trong "没事儿，我自己来就行。" · 摔 trong "你摔疼了吧？没事儿吧？"
- `zh-面条儿` 面条儿: 面条 trong "中午我想吃面条儿。" · miàn tiáo r ≠ miàn tiáo ér trong "中午我想吃面条儿。"
- `zh-名牌儿` 名牌儿: míngpáir5 ≠ míng pái ér trong "她就爱买名牌儿。" · míngpáir5 ≠ míng pái ér trong "名牌儿太贵了，我买不起。"
- `zh-模特儿` 模特儿: mó tè r ≠ mó tè ér trong "她以前是个模特儿。" · mó tè r ≠ mó tè ér trong "我姐姐想当模特儿。"
- `zh-哪儿` 哪儿: nǎ r ≠ nǎ ér trong "你现在在哪儿？" · nǎ r ≠ nǎ ér trong "我哪儿有时间啊？"
- `zh-那儿` 那儿: nà r ≠ nà ér trong "我明天去那儿。" · nà r ≠ nà ér trong "你的手机在那儿。"
- `zh-那会儿` 那会儿: nà huì r ≠ nà huì er trong "那会儿我还在上学。" · nà huì r ≠ nà huì er trong "那会儿没有手机。"
- `zh-男孩儿` 男孩儿: nán hái r ≠ nán hái ér trong "那个男孩儿是我弟弟。" · nán hái r ≠ nán hái ér trong "她生了一个男孩儿。"
- `zh-女孩儿` 女孩儿: nǚ hái r ≠ nǚ hái ér trong "那个女孩儿是我妹妹。" · nǚ hái r ≠ nǚ hái ér trong "她是个很可爱的女孩儿。"
- `zh-实际上` 实际上: shí jì shàng ≠ shí jì shang trong "实际上，我也不太清楚。" · 凶 trong "他看起来很凶，实际上人很好。"
- `zh-谁` 谁: shéi ≠ shuí trong "你是谁？" · 咖啡 trong "谁想喝咖啡？"
- `zh-玩儿` 玩儿: wán r ≠ wán ér trong "周末你想去哪儿玩儿？" · wán r ≠ wán ér trong "孩子们在外边玩儿呢。"
- `zh-味儿` 味儿: wèi r ≠ wèi ér trong "这个汤的味儿真不错。" · wèi r ≠ wèi ér trong "屋子里有一股怪味儿。"
- `zh-下载` 下载: chữ Latin trong câu tiếng Trung "你先下载这个APP吧。" · xià zǎi ≠ xià zài trong "你先下载这个APP吧。"
- `zh-相片` 相片: xiàng piàn ≠ xiāng piàn trong "这张相片是在哪儿拍的？" · xiàng piàn ≠ xiāng piàn trong "我给你看看我家人的相片。"
- `zh-小孩儿` 小孩儿: xiǎo hái r ≠ xiǎo hái ér trong "那个小孩儿在哭。" · xiǎo hái r ≠ xiǎo hái ér trong "公园里有很多小孩儿。"
- `zh-笑话儿` 笑话儿: xiàohuar5 ≠ xiào huà ér trong "他很会讲笑话儿。" · xiàohuar5 ≠ xiào huà ér trong "你再讲一个笑话儿吧。"
- `zh-眼里` 眼里: yǎnli ≠ yǎn lǐ trong "在妈妈眼里，我永远是孩子。" · yǎnli ≠ yǎn lǐ trong "他眼里全是泪水。"
- `zh-一点儿` 一点儿: yī diǎn r ≠ yī diǎn ér trong "你说慢一点儿，好吗？" · yī diǎn r ≠ yī diǎn ér trong "我一点儿也不饿。"
- `zh-一会儿` 一会儿: yī huì r ≠ yī huì er trong "你等我一会儿，好吗？" · yī huì r ≠ yī huì er trong "我一会儿就回来。"
- `zh-一块儿` 一块儿: yī kuài r ≠ yī kuài ér trong "明天咱们一块儿去吧。" · yī kuài r ≠ yī kuài ér trong "中午一块儿吃饭吧？"
- `zh-一下儿` 一下儿: yī xià r ≠ yī xià ér trong "你等一下儿,我马上来。" · yī xià r ≠ yī xià ér trong "请帮我看一下儿。"
- `zh-有点儿` 有点儿: yǒu diǎn r ≠ yǒu diǎn er trong "今天有点儿冷。" · yǒu diǎn r ≠ yǒu diǎn er trong "我有点儿累，想休息一下。"
- `zh-有劲儿` 有劲儿: "hữu kính" cho 有劲儿 · yǒujìnr5 ≠ yǒu jìn ér trong "他今天看起来很有劲儿。"
- `zh-有空儿` 有空儿: yǒukòngr5 ≠ yǒu kòng er trong "你明天有空儿吗？" · yǒukòngr5 ≠ yǒu kòng er trong "我现在有空儿，你说吧。"
- `zh-有一点儿` 有一点儿: yǒu yī diǎn r ≠ yǒu yī diǎn ér trong "这件衣服有一点儿贵。" · yǒu yī diǎn r ≠ yǒu yī diǎn ér trong "我今天有一点儿累。"
- `zh-这儿` 这儿: zhè r ≠ zhè ér trong "你在这儿等我吧。" · zhè r ≠ zhè ér trong "这儿有人吗？"
- `zh-中医` 中医: Zhōng yī ≠ zhòng yī trong "我奶奶喜欢看中医。"
- `zh-种植` 种植: 乡下 trong "我爷爷在乡下种植蔬菜。" · zhòng zhí ≠ zhǒng zhí trong "我爷爷在乡下种植蔬菜。"
- `zh-重` 重: 行李箱 trong "您的行李箱有多重?" · zhòng ≠ chóng trong "您的行李箱有多重?"

### Có ký tự lạ (16)

- `en-layabout-n` layabout: ký tự lạ trong "kẻ lười biếng; người游手好闲"
- `en-piety-n` piety: ký tự lạ trong "lòng sùng đạo; sự虔 thành"
- `zh-表明` 表明: 迹象 trong "所有迹象表明她好起来了。" · 无辜 trong "DNA检测表明，他是无辜的。"
- `zh-大姐` 大姐: chữ Latin trong câu tiếng Trung "Nancy很像我的大姐。"
- `zh-登录` 登录: chữ Latin trong câu tiếng Trung "我每周登录 tatoeba 一次。"
- `zh-分别` 分别: chữ Latin trong câu tiếng Trung "Fred来不来聚会对我来说没分别。"
- `zh-妹` 妹: chữ Latin trong câu tiếng Trung "Luke，我是你的表妹。"
- `zh-人工` 人工: chữ Latin trong câu tiếng Trung "AI是人工智能的略称。"
- `zh-提到` 提到: chữ Latin trong câu tiếng Trung "这就是昨天Linda提到的那个车。"
- `zh-西红柿` 西红柿: chữ Latin trong câu tiếng Trung "Tom喜不喜欢吃西红柿？"
- `zh-下载` 下载: chữ Latin trong câu tiếng Trung "你先下载这个APP吧。" · xià zǎi ≠ xià zài trong "你先下载这个APP吧。"
- `zh-应用` 应用: 删除 trong "我删除了这个应用。" · chữ Latin trong câu tiếng Trung "你最喜欢的iPad应用是什么?"
- `zh-用途` 用途: chữ Latin trong câu tiếng Trung "编程语言JAVA非常多用途的。"
- `zh-月底` 月底: chữ Latin trong câu tiếng Trung "Ken七月底要去美国了。"
- `zh-智能` 智能: chữ Latin trong câu tiếng Trung "AI 代表人工智能。"
- `zh-子女` 子女: 独 trong "Tom和Mary都是独生子女。" · chữ Latin trong câu tiếng Trung "Tom和Mary都是独生子女。"

### Số âm Hán Việt khác số chữ Hán (1)

- `zh-有劲儿` 有劲儿: "hữu kính" cho 有劲儿 · yǒujìnr5 ≠ yǒu jìn ér trong "他今天看起来很有劲儿。"

## Mục trùng lặp (0)


## Từ tiếng Trung đa âm được tách thành mục riêng (11)

- 薄: báo + bó
- 称: chēng + chèn
- 处: chù + chǔ
- 调: tiáo + diào
- 卷: juàn + juǎn
- 乐: lè + yuè
- 量: liáng + liàng
- 为: wèi + wéi
- 应: yīng + yìng
- 重: zhòng + chóng
- 子: zǐ + zi
