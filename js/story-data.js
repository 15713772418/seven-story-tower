/* ==========================================================================
 * 心塔七重 (The Seven-Story Tower) — 心理学叙事与剧本数据（对话体 · 七层家园版）
 * 纯本地离线脚本：不使用 ES Module（无 import/export），file:// 直接可用。
 * 挂载至 window.TowerGame.STORY_DATA
 *
 * 设定：整座游戏发生在七层心塔之内，每一层都是“我”在对应人生阶段的家：
 *   1F 童年老家 / 2F 少年教室 / 3F 第一间出租屋 / 4F 婚后新家 /
 *   5F 中年书房 / 6F 晚秋茶室 / 7F 星穹阁楼
 *   现在的我走进每一层，与那时的我对话，一起完成一件小事；
 *   完成的作品会作为实体物件摆进家里（桌子 table / 书桌 desk / 墙 wall / 架子 shelf）。
 *
 * 数据字段：
 *   floors: 含 roomType, roomName, pastSelfName, wallStyle{primary,secondary,pattern}
 *   events[1..7]: 每层 3 个事件，含 dialogues(3~4 句交替对话), taskPrompt, placement,
 *                 choices[] 含 replyLine, pastReaction 以及原有 effects/outcome/keepsake
 *   floatingRoomEvents: 悬空心室跨时空对话事件，含 dialogues 与 replyLine/pastReaction
 *   endings: 7 个结局，criteria 全为数字（未限制的一侧用饱和边界 0 / 100 / 6）
 * ========================================================================== */
window.TowerGame = window.TowerGame || {};
window.TowerGame.STORY_DATA = {
  "meta": {
    "title": "心塔七重",
    "titleEn": "The Seven-Story Tower",
    "version": "1.0.0",
    "tagline": "肉体丈量岁月，精神决定回响。",
    "description": "一座七层的心之塔，从童年走到暮年。每一次选择，都在肉体与精神之间拉出一条心弦；走进中央悬空心室，倾听落后的那个自己，让身心重新相逢。",
    "statNames": {
      "happiness": "幸福感",
      "vitality": "生命力",
      "insight": "觉察力"
    },
    "spiritNote": "精神楼层由选择累积，正常范围为 1..当前肉体楼层；lag = 肉体楼层 - 精神楼层，范围 0..6。"
  },
  "floors": [
    {
      "floor": 1,
      "id": "f1",
      "name": "童年·启蒙之庭",
      "stage": "童年",
      "subtitle": "第一级台阶，是第一次看见世界",
      "roomType": "childhood_home",
      "roomName": "童年老家",
      "pastSelfName": "小时候的我",
      "wallStyle": {
        "primary": "#f6e7cb",
        "secondary": "#e9c89b",
        "pattern": "wallpaper"
      },
      "psychologyTheme": "安全感与好奇心 · 在无条件的爱里学会信任",
      "palette": {
        "wall": "#FFF4DF",
        "accent": "#F2A03D",
        "glow": "#FFE29A"
      },
      "description": "推开童年的老家，墙上贴着泛黄的碎花墙纸和一张张歪歪扭扭的奖状，旧木桌、窗台和小木架都还在原来的位置。小时候的我从抽屉里探出头来，等你陪他把没做完的小事一件件补完。"
    },
    {
      "floor": 2,
      "id": "f2",
      "name": "少年·破茧回廊",
      "stage": "少年",
      "subtitle": "走廊很长，回声里有别人的目光",
      "roomType": "school_classroom",
      "roomName": "少年教室",
      "pastSelfName": "少年时的我",
      "wallStyle": {
        "primary": "#e3efe4",
        "secondary": "#2f5d49",
        "pattern": "chalkboard"
      },
      "psychologyTheme": "自我同一性 vs 角色混乱 · 在同伴与期待之间认出自己",
      "palette": {
        "wall": "#FDEAE4",
        "accent": "#E4685B",
        "glow": "#FFC9BB"
      },
      "description": "第二层是一间采光很好的少年教室：墨绿黑板留着半截粉笔字，课桌一角刻着走神时的涂鸦，教室后墙贴着黑板报。少年时的我坐在靠窗的位置，等你和他一起收拾课本，也收拾那些没说出口的心事。"
    },
    {
      "floor": 3,
      "id": "f3",
      "name": "青年·逐风露台",
      "stage": "青年",
      "subtitle": "风很大，远方第一次近在眼前",
      "roomType": "rental_room",
      "roomName": "第一间出租屋",
      "pastSelfName": "出租屋里的我",
      "wallStyle": {
        "primary": "#e8e4dc",
        "secondary": "#c7b8a3",
        "pattern": "poster_plaster"
      },
      "psychologyTheme": "亲密与孤独 · 在理想与现实的碰撞中确认自己的方向",
      "palette": {
        "wall": "#E6F4FB",
        "accent": "#4A9FD4",
        "glow": "#C4EBFF"
      },
      "description": "第三层是第一间出租屋：墙面刷着旧漆，起皮处贴着租房时留下的海报和照片，门后挂着一块软木板。出租屋里的我挤在折叠桌旁，泡面味和雨声混在一起，等你一起把小小的日子过出光来。"
    },
    {
      "floor": 4,
      "id": "f4",
      "name": "壮年·承重之殿",
      "stage": "壮年",
      "subtitle": "梁柱最粗的地方，放着他人的重量",
      "roomType": "newlywed_home",
      "roomName": "婚后新家",
      "pastSelfName": "刚成家的我",
      "wallStyle": {
        "primary": "#f4ebe1",
        "secondary": "#d9a78b",
        "pattern": "warm_panel"
      },
      "psychologyTheme": "责任与边界 · 在承重中不弄丢自己",
      "palette": {
        "wall": "#F0E9DA",
        "accent": "#8B6B45",
        "glow": "#FFD99C"
      },
      "description": "第四层是婚后新家：暖色木饰面上挂着全家福，玄关摆着钥匙盘，餐边架上码着体检档案和相册。刚成家的我正忙着把责任一件件扛稳，等你提醒他：把爱和健康也放进日程。"
    },
    {
      "floor": 5,
      "id": "f5",
      "name": "中年·迷雾观台",
      "stage": "中年",
      "subtitle": "雾起时，才看清哪些光值得追",
      "roomType": "midlife_study",
      "roomName": "中年书房",
      "pastSelfName": "迷雾中的我",
      "wallStyle": {
        "primary": "#cfd8e3",
        "secondary": "#556982",
        "pattern": "wood_wainscot"
      },
      "psychologyTheme": "价值重估与哀悼 · 承认失去，重新选择什么最珍贵",
      "palette": {
        "wall": "#E9EBF1",
        "accent": "#7B84A6",
        "glow": "#C8D3EF"
      },
      "description": "第五层是中年书房：半墙木护墙板，书桌靠窗，书架上摆着一面小圆镜，窗边挂着旧风铃。迷雾中的我常常在书桌前坐到夜深，等你一起拨开雾，看看哪些光还值得追。"
    },
    {
      "floor": 6,
      "id": "f6",
      "name": "晚秋·鎏金书房",
      "stage": "晚秋",
      "subtitle": "金黄的树影落满书页，故事开始沉淀",
      "roomType": "autumn_tearoom",
      "roomName": "晚秋茶室",
      "pastSelfName": "晚秋时的我",
      "wallStyle": {
        "primary": "#efe0c9",
        "secondary": "#b07b4f",
        "pattern": "bamboo_lattice"
      },
      "psychologyTheme": "自我整合与传承 · 接纳不完美的一生，把光递给后来的人",
      "palette": {
        "wall": "#F7E8CD",
        "accent": "#C58A36",
        "glow": "#FFE7AE"
      },
      "description": "第六层是晚秋茶室：竹格窗滤进金色的光，茶桌上落满银杏叶，书架上还留着一格空位。晚秋时的我坐在茶烟里整理旧信与手稿，等你陪他把散落的岁月装订成册。"
    },
    {
      "floor": 7,
      "id": "f7",
      "name": "暮年·星穹之顶",
      "stage": "暮年",
      "subtitle": "离星星最近的房间，用来安放一生",
      "roomType": "starlight_attic",
      "roomName": "星穹阁楼",
      "pastSelfName": "星穹下的我",
      "wallStyle": {
        "primary": "#263459",
        "secondary": "#6c7db5",
        "pattern": "starry_dome"
      },
      "psychologyTheme": "自我超越与圆满 · 与自己和世界温柔和解",
      "palette": {
        "wall": "#232946",
        "accent": "#F0C46A",
        "glow": "#9FC4FF"
      },
      "description": "第七层是星穹阁楼：整面墙绘着缓缓流动的星穹，旧藤椅、木桌和书架都浸在星光里。星穹下的我抱着旧相册与一盏旧灯，等你一起把这一生轻轻安放，也把光留给后来的人。"
    }
  ],
  "floatingRoom": {
    "name": "中央悬空心室",
    "subtitle": "塔心有一间不随层数升高的房间",
    "description": "它悬在塔的正中央，不在任何一层，却离每一层都最近。当肉体走得太快、精神还留在原地，心弦就会被绷成一道细亮的光。推门进来，呼吸放慢，听落后的那个自己把话说完——不必追赶完美，只需重新并肩。",
    "ambientQuotes": [
      "慢一点也没关系，精神的路从来不按楼层计算。",
      "你不需要追上任何人，只需要回到自己身边。",
      "那些没被好好接住的情绪，今天可以在这里重新被抱一抱。",
      "肉体会记得岁月，精神只记得被真诚对待的瞬间。",
      "过去的你已经在当时尽了力，不必用现在的眼光去责怪他。",
      "心弦绷得太紧时，不是要更用力，而是要学会松一分。",
      "允许自己残缺，圆满才有地方落座。",
      "每一层楼都留下了一盏灯，回头时，它们都还亮着。"
    ]
  },
  "events": {
    "1": [
      {
        "id": "f1_e1",
        "floor": 1,
        "title": "被遗忘的蜡笔盒",
        "scene": "童年老家的午后，阳光斜斜落在旧木桌上。小时候的我从抽屉深处捧出半盒蜡笔，纸页上还留着没画完的太阳和歪歪扭扭的小房子。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "小时候的我",
            "text": "现在的我，你看，这是我藏起来的蜡笔盒……我画到一半就不敢画了，妈妈说该去写作业了。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "我看见了，太阳只差最后一圈光呢。没关系，我陪你把它画完，作业可以晚一点再说。"
          },
          {
            "speaker": "past",
            "name": "小时候的我",
            "text": "可是画得不像圆，老师会不会笑我？而且蜡笔都断了，好丑。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "不像圆也没关系呀，那是你眼里的太阳。来，挑一截你最喜欢的颜色，我们接着画。"
          }
        ],
        "innerVoice": "那时候的涂鸦不值钱，可它是我第一次对世界发声。",
        "taskPrompt": {
          "speaker": "past",
          "name": "小时候的我",
          "text": "那我们一起把太阳画完吧！画好以后，你帮我把它贴在老家的墙上，这样每天进门都能看见。"
        },
        "placement": {
          "propType": "crayon_sun_picture",
          "propLabel": "没画完的太阳画",
          "defaultSpot": "wall",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "把太阳画完，管它像不像圆",
            "hint": "顺从内心 / 保护创造力",
            "replyLine": "来，用这截橙色蜡笔，把最后一圈光补上。不像圆也没关系，这是你画的太阳。",
            "pastReaction": "我画好啦！虽然有点歪……可是它在发光耶！",
            "effects": {
              "happiness": 3,
              "vitality": 2,
              "insight": 6,
              "spiritDelta": 1
            },
            "outcome": "我补齐了最后一圈光芒，纸上的太阳笨拙却亮得认真。原来热爱不需要被批准，它只需要被允许存在。",
            "keepsake": {
              "id": "k_f1_crayon",
              "name": "半截彩虹蜡笔",
              "icon": "🖍️",
              "floor": 1,
              "desc": "一截被认真握过的蜡笔，提醒你：创造力和年纪无关。"
            }
          },
          {
            "id": "b",
            "text": "把蜡笔一根根收进盒子，摆得整整齐齐",
            "hint": "顺应规则 / 学会照顾环境",
            "replyLine": "我们先按颜色把蜡笔排好队，收进盒子里，桌面干净了，下次画起来也方便。",
            "pastReaction": "排好啦，红色和橙色挨在一起，像一小排彩虹。那……太阳我们下次再画吗？",
            "effects": {
              "happiness": 2,
              "vitality": 4,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "我把童年收得妥妥帖帖，桌面干净了，心里却有一小块地方没来得及落笔。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "嫌它们幼稚，把盒子塞进柜子最深处",
            "hint": "急着长大 / 否定过去",
            "replyLine": "都多大了还玩蜡笔，收进柜子最里面吧，别总拿出来。",
            "pastReaction": "好吧……那我把没画完的太阳也一起藏起来。",
            "effects": {
              "happiness": -3,
              "vitality": -1,
              "insight": 1,
              "spiritDelta": -1
            },
            "outcome": "盒子被推进黑暗里，我告诉自己“小孩子的东西而已”。可那个没画完的太阳，在很多年后还会偶尔照进梦里。",
            "keepsake": null
          }
        ]
      },
      {
        "id": "f1_e2",
        "floor": 1,
        "title": "雨天窗台上的纸船",
        "scene": "老家的窗台被雨点敲得叮咚响，小时候的我趴在玻璃前，手里攥着一张撕下来的作业纸，桌上摊着刚折到一半的纸船。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "小时候的我",
            "text": "下雨了，出不去玩。我想折一只纸船放到窗台上，假装它能出海，可以吗？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "当然可以。你看，这里折一下，再翻过来，船底就稳稳的了。"
          },
          {
            "speaker": "past",
            "name": "小时候的我",
            "text": "可是妈妈说要写作业……我是不是又在贪玩了？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "先折完这一只吧，折好我们一起把它放到窗台边的小桌上。等雨停了，再写作业也不迟。"
          }
        ],
        "innerVoice": "我不是不想听话，我只是想知道，世界能不能大一点。",
        "taskPrompt": {
          "speaker": "past",
          "name": "小时候的我",
          "text": "我们给纸船画一面海盗旗好不好？折好了就摆在窗台的小桌上，让它替我们去远航！"
        },
        "placement": {
          "propType": "paper_boat",
          "propLabel": "窗台边的纸船",
          "defaultSpot": "table",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "给纸船画一面傻乎乎的海盗旗，让它启航",
            "hint": "拥抱好奇心 / 允许失败的游戏",
            "replyLine": "来，给它画一面歪歪的海盗旗，再写上“勇者号”。让它从窗台出发！",
            "pastReaction": "哈哈哈，它沉啦！不过它刚才真的出过海了对不对？",
            "effects": {
              "happiness": 3,
              "vitality": 2,
              "insight": 7,
              "spiritDelta": 1
            },
            "outcome": "纸船顶着雨点“出海”了，虽然三秒后就湿透沉没，可我笑得前仰后合。那是我第一次觉得，失败也可以这么好玩。",
            "keepsake": {
              "id": "k_f1_rainwindow",
              "name": "雨窗标本",
              "icon": "🪟",
              "floor": 1,
              "desc": "玻璃上的一小片雨痕，封存着对世界最早的好奇。"
            }
          },
          {
            "id": "b",
            "text": "把纸船摆在窗边，然后乖乖去写作业",
            "hint": "延迟满足 / 完成任务",
            "replyLine": "纸船先停在窗台边休息，我们把作业写完，再来看它有没有漂走。",
            "pastReaction": "好！那它当乘客，我当船长，写完作业再来接它。",
            "effects": {
              "happiness": 1,
              "vitality": 5,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "作业按时写完，纸船安静地飘在窗台。我学会了克制，也在悄悄打量：如果当时让它“出海”，会怎样呢？",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "嫌自己贪玩，把纸船揉成一团扔进垃圾桶",
            "hint": "过度自责 / 压抑天性",
            "replyLine": "别玩了，一张草稿纸而已，揉掉吧，写作业要紧。",
            "pastReaction": "哦……那我把海盗旗也揉掉了。",
            "effects": {
              "happiness": -4,
              "vitality": -2,
              "insight": 0,
              "spiritDelta": -1
            },
            "outcome": "纸团精准地落进桶里，我拍拍手上的纸屑，像拍掉一个不该有的念头。可好奇心的火苗，被我自己盖住了一半。",
            "keepsake": null
          }
        ]
      },
      {
        "id": "f1_e3",
        "floor": 1,
        "title": "摔破膝盖的放学路",
        "scene": "傍晚的童年老家门口，小时候的我坐在小板凳上，裤腿卷到膝盖，膝盖蹭破了一块皮，抿着嘴不肯让眼泪掉下来。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "小时候的我",
            "text": "我没事，就是摔了一跤，一点都不疼……你、你别告诉妈妈。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "可你的眼眶都红了呀。在我面前，不用装作不疼。"
          },
          {
            "speaker": "past",
            "name": "小时候的我",
            "text": "真的可以哭吗？哭了是不是就不勇敢了？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "当然可以，我陪你去屋里，先消毒贴创可贴，再把剩下的收进小铁盒放到架子上。"
          }
        ],
        "innerVoice": "我可以哭吗？哭完是不是就没事了？",
        "taskPrompt": {
          "speaker": "past",
          "name": "小时候的我",
          "text": "你帮我用棉签轻轻擦一擦，再挑一张最漂亮的星星创可贴贴上，剩下的都收进小铁盒里，放到架子上好不好？"
        },
        "placement": {
          "propType": "bandaid_tin",
          "propLabel": "星星创可贴铁盒",
          "defaultSpot": "shelf",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "走到妈妈面前，张开手说“我有点疼”",
            "hint": "表达脆弱 / 信任被照顾",
            "replyLine": "走，我们一起进屋告诉妈妈：“我有点疼。”她会帮你的，也会夸你诚实。",
            "pastReaction": "妈妈吹了吹我的膝盖，还给我贴了一颗星星！原来哭完真的就不疼了。",
            "effects": {
              "happiness": 3,
              "vitality": 3,
              "insight": 6,
              "spiritDelta": 1
            },
            "outcome": "妈妈蹲下来吹了吹我的膝盖，贴上创可贴，又笑着说“勇敢是疼了也还能走”。那晚我睡得很沉，因为知道示弱并不会让我失去爱。",
            "keepsake": {
              "id": "k_f1_bandaid",
              "name": "星星创可贴",
              "icon": "🩹",
              "floor": 1,
              "desc": "上面画着一颗小星星，纪念第一次坦然说“我疼”。"
            }
          },
          {
            "id": "b",
            "text": "拍拍裤子说“我没事”，自己走回家",
            "hint": "强撑独立 / 早点长大",
            "replyLine": "先把眼泪擦干，我们试着自己走回家，你能做到的。",
            "pastReaction": "嗯，我自己能走！……就是到家里坐下以后，膝盖好像更疼了一点。",
            "effects": {
              "happiness": 2,
              "vitality": 4,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "我一路走得很稳，向所有人都证明了自己不娇气。只是到了家，膝盖的疼和心里的委屈一起慢慢泛了上来。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "怪自己走路不看路，忍着眼泪不告诉任何人",
            "hint": "压抑情绪 / 自我责备",
            "replyLine": "谁让你走路不看路的？忍着吧，别说出来，不然大家又要担心了。",
            "pastReaction": "我记住了……以后摔倒也不出声，这样就不会麻烦别人。",
            "effects": {
              "happiness": -5,
              "vitality": -3,
              "insight": 1,
              "spiritDelta": -1
            },
            "outcome": "我把眼泪憋了回去，也把“需要人陪”的念头锁了起来。那股疼没消失，只是沉到了更深的地方。",
            "keepsake": null
          }
        ]
      }
    ],
    "2": [
      {
        "id": "f2_e1",
        "floor": 2,
        "title": "被涂改的兴趣班报名表",
        "scene": "少年教室的午后，黑板还留着半行粉笔字，少年时的我坐在靠窗的课桌前，捏着被橡皮擦得发毛的报名表。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "少年时的我",
            "text": "我在报名表上写了“漫画社”，同桌笑我，老师说这个不稳定……你说，我是不是真的不该报？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "你画的小人我看见了，线条里有光。先别急着擦掉，你自己怎么想？"
          },
          {
            "speaker": "past",
            "name": "少年时的我",
            "text": "我喜欢漫画，可是爸爸说奥数才有用。我怕选错，也怕他失望。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "怕很正常。但喜欢不是错，我们一起把这张被涂改的表格整理好，重新写一张真正的志愿卡，贴到教室后面的墙上。"
          }
        ],
        "innerVoice": "我还没试过，怎么就知道自己不可以呢？",
        "taskPrompt": {
          "speaker": "past",
          "name": "少年时的我",
          "text": "我们重新做一张志愿卡吧！你帮我把想去的“漫画社”画上去，做好以后，就贴在教室后面的墙上，好不好？"
        },
        "placement": {
          "propType": "dream_card",
          "propLabel": "梦想志愿卡",
          "defaultSpot": "wall",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "交上写着漫画社的报名表，回家认真和爸爸谈一次",
            "hint": "自我主张 / 温和而坚定",
            "replyLine": "就写漫画社。回家我会陪你一起和爸爸说清楚，把你的喜欢一条条讲给他听。",
            "pastReaction": "好！我要告诉爸爸，我不是一时贪玩，我想画很久很久。",
            "effects": {
              "happiness": 3,
              "vitality": -1,
              "insight": 8,
              "spiritDelta": 1
            },
            "outcome": "爸爸皱着眉听完我的理由，最后说“期末成绩别掉就行”。我得到了想要的开始，也第一次明白：坚持自己，可以不靠争吵。",
            "keepsake": {
              "id": "k_f2_kite",
              "name": "断线的风筝",
              "icon": "🪁",
              "floor": 2,
              "desc": "飞得歪歪斜斜却不肯落下，像少年第一次说“我想试试”。"
            }
          },
          {
            "id": "b",
            "text": "同时报两个班，漫画社和奥数轮着去",
            "hint": "平衡期待 / 把选择往后拖",
            "replyLine": "要不先两个都报着？辛苦一点，至少谁都不用马上失望。",
            "pastReaction": "嗯……两边都去的话，是不是就没有时间画自己想画的东西了？",
            "effects": {
              "happiness": 3,
              "vitality": 4,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "我奔波在两个教室之间，哪边都没落下太多，哪边也都没玩尽兴。我学会了折中，却还不太会说“我就要这个”。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "把漫画社划掉，改成爸爸期待的名字",
            "hint": "顺从权威 / 隐藏热爱",
            "replyLine": "听爸爸的吧，把漫画社划掉，填奥数，省得以后后悔。",
            "pastReaction": "……好，我划掉了。可我把那张小人的草稿偷偷夹在课本里了。",
            "effects": {
              "happiness": -5,
              "vitality": 1,
              "insight": 1,
              "spiritDelta": -1
            },
            "outcome": "交表的时候我低着头，像把什么亮亮的东西交了出去。爸爸很满意，可我每次路过漫画社的招贴，脚步都会慢半拍。",
            "keepsake": null
          }
        ]
      },
      {
        "id": "f2_e2",
        "floor": 2,
        "title": "更衣室里的起哄",
        "scene": "少年教室旁的走廊，下课铃刚响，少年时的我攥着毛巾停在门口，里面传来几个男孩对着一个瘦小同学起哄的笑声。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "少年时的我",
            "text": "他们在笑小宇动作慢……我想进去帮他，可我又怕他们连我一起笑。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "那个被笑的同学，现在一定很难受吧？如果什么都不做，你心里会好受吗？"
          },
          {
            "speaker": "past",
            "name": "少年时的我",
            "text": "肯定不好受。可是我说了，会不会显得我很奇怪、很不合群？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "合群不是跟着笑。走，我们进去，你只要递条毛巾、说一句“别催了”，剩下的我陪你。"
          }
        ],
        "innerVoice": "如果现在不说话，我会不会变成和他们一样的人？",
        "taskPrompt": {
          "speaker": "past",
          "name": "少年时的我",
          "text": "我们回头一起在教室后墙贴一张班级公约吧，把“不拿别人的窘迫开玩笑”写上去，你愿意和我一起写吗？"
        },
        "placement": {
          "propType": "class_pledge",
          "propLabel": "互相照应的班级公约",
          "defaultSpot": "wall",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "走过去递上毛巾，说“别催了，快点就好了”",
            "hint": "为他人发声 / 道德勇气",
            "replyLine": "小宇，别急，慢慢来。毛巾给你，我们先出去等你。",
            "pastReaction": "我递给他了！起哄的人愣了一下，后来就散了。我心跳得好快，但一点都不后悔。",
            "effects": {
              "happiness": 3,
              "vitality": -2,
              "insight": 7,
              "spiritDelta": 1
            },
            "outcome": "起哄声小了一点，那个男生抬头看我，眼神里有一点被接住的惊讶。我心里也怦怦跳，但比沉默时轻松多了。",
            "keepsake": null
          },
          {
            "id": "b",
            "text": "装作没听见，迅速收拾东西离开",
            "hint": "回避冲突 / 自保",
            "replyLine": "我们还是先走吧，别惹事，反正也不关我们的事。",
            "pastReaction": "嗯……我们走得很快。可那笑声跟了我一路，心里像硌了颗小石子。",
            "effects": {
              "happiness": 1,
              "vitality": 4,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "我推门走进走廊，把喧闹关在身后。没人责怪我，可那声起哄像颗小石子，在良心上轻轻硌了一下。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "为了不被孤立，也跟着笑了两声",
            "hint": "同伴压力 / 违心从众",
            "replyLine": "要不然……我们也跟着笑一下吧，不然他们该笑我们了。",
            "pastReaction": "我笑了，可我自己都听出那笑声很假。小宇看都没看我一眼。",
            "effects": {
              "happiness": -4,
              "vitality": 1,
              "insight": 1,
              "spiritDelta": -1
            },
            "outcome": "我笑完就低下头系鞋带。融入人群只要两秒钟，可那两秒钟里，我离自己远了一点。",
            "keepsake": null
          }
        ]
      },
      {
        "id": "f2_e3",
        "floor": 2,
        "title": "凌晨一点的收音机",
        "scene": "夜里的少年教室，值日生忘了关的灯还亮着，少年时的我伏在课桌上，把旧收音机的音量拧得很小，练习册摊开在一旁。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "少年时的我",
            "text": "这道题我写不下去……主持人念的信里，有人说“没人懂我”，我听着听着就有点想哭。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "那就先停一停。练习册不会跑，心事憋太久才难受。"
          },
          {
            "speaker": "past",
            "name": "少年时的我",
            "text": "可是明天要交作业，如果我不写，是不是就落后了？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "我们听完这一小段，把心事写在纸背面，再把收音机擦干净放回课桌上。作业写不完的部分，明天我陪你补。"
          }
        ],
        "innerVoice": "原来那些说不出口的心事，不止我一个人有。",
        "taskPrompt": {
          "speaker": "past",
          "name": "少年时的我",
          "text": "你帮我把收音机调到那个深夜频道，再一起写一页只给自己看的手记，压在课桌玻璃板下面，好吗？"
        },
        "placement": {
          "propType": "old_radio",
          "propLabel": "旧收音机",
          "defaultSpot": "desk",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "合上练习册，认真听完这期节目，写下自己的问题",
            "hint": "自我觉察 / 给情绪一个出口",
            "replyLine": "先不写了。我们把这些烦心事一条条写下来，写完再听主持人怎么回答。",
            "pastReaction": "写出来以后，心里好像真的松了一点……原来我不是唯一一个这样的人。",
            "effects": {
              "happiness": 2,
              "vitality": -1,
              "insight": 9,
              "spiritDelta": 1
            },
            "outcome": "我把心事写在草稿纸背面，字迹很乱，心却慢慢安静下来。我第一次发现，把感受说出来，它就不会在身体里横冲直撞。",
            "keepsake": {
              "id": "k_f2_radio",
              "name": "深夜的收音机",
              "icon": "🎧",
              "floor": 2,
              "desc": "凌晨一点的电波，陪很多少男少女熬过无人可说的夜。"
            }
          },
          {
            "id": "b",
            "text": "听两首歌放松，然后硬撑着写完作业",
            "hint": "先完成任务 / 自我调节",
            "replyLine": "听两首歌就继续写吧，今晚把作业撑完，别让明天更难。",
            "pastReaction": "好，我把歌听完。写完的时候手都是冷的，不过确实交得上作业了。",
            "effects": {
              "happiness": 3,
              "vitality": 3,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "歌很温柔，作业也写完了，我早晨顶着黑眼圈去上学。疲惫里有一点点满足，但心里的闷，还是没来得及拆开看看。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "骂自己浪费时间，关掉收音机埋头刷题",
            "hint": "苛责自己 / 拒绝放松",
            "replyLine": "听这些有什么用？关掉吧，别浪费时间，题还没写完呢。",
            "pastReaction": "我关了……也把草稿纸上那半句心事划掉了。教室里好安静。",
            "effects": {
              "happiness": -5,
              "vitality": -3,
              "insight": 1,
              "spiritDelta": -1
            },
            "outcome": "题目做完了，夜也很深了。我并没有变得更强，只是又教会了自己一件事：难过的时候，应该先完成任务，再装作没有情绪。",
            "keepsake": null
          }
        ]
      }
    ],
    "3": [
      {
        "id": "f3_e1",
        "floor": 3,
        "title": "月台上的两张车票",
        "scene": "第一间出租屋的门口，纸箱还堆在墙边，出租屋里的我把行李箱摊在地上，两张车票夹在日记本里。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "出租屋里的我",
            "text": "车票买好了。可妈妈刚发消息说家里给我留了工作……我到底该上车吗？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "你当初为什么想买这张票？"
          },
          {
            "speaker": "past",
            "name": "出租屋里的我",
            "text": "我想去看看海，想试一次没人替我安排的生活。可我怕混不好，也怕他们失望。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "那我们把行李理好，把想带的东西留下。至于这张车票，我们把它贴在门后的软木板上，提醒自己：选择是为自己做的。"
          }
        ],
        "innerVoice": "我害怕漂泊，可更怕一辈子都在想象另一种生活。",
        "taskPrompt": {
          "speaker": "past",
          "name": "出租屋里的我",
          "text": "我们一起把行李箱收拾好吧！你帮我把这张车票贴在门后的软木板上，再在旁边写一句出发的理由，好不好？"
        },
        "placement": {
          "propType": "ticket_frame",
          "propLabel": "站台票根相框",
          "defaultSpot": "wall",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "检票进站，去那座只在地图上见过的海边城市",
            "hint": "奔赴理想 / 用行动回应好奇",
            "replyLine": "去。行李只带最需要的，剩下的到那边再慢慢添，我陪你上车。",
            "pastReaction": "好啊！车门关上的那一刻我手都在抖，可车窗外面的天好宽。",
            "effects": {
              "happiness": 4,
              "vitality": -2,
              "insight": 7,
              "spiritDelta": 1
            },
            "outcome": "火车开动时，窗外的田野一格一格向后退。我有些心慌，也有种从未有过的清醒：这一次，是我自己为自己出发。",
            "keepsake": {
              "id": "k_f3_ticket",
              "name": "站台票根",
              "icon": "🎫",
              "floor": 3,
              "desc": "检票口撕下的半张票根，背面写着“去看看”。"
            }
          },
          {
            "id": "b",
            "text": "先回家工作两年，攒点经验和钱再出发",
            "hint": "务实的延迟 / 保留选择",
            "replyLine": "要不先回家两年？攒点钱和经验，也不亏，车票就夹在日记本里。",
            "pastReaction": "嗯，先这样吧。我把车票放进日记本最里面，告诉自己以后还会用上的。",
            "effects": {
              "happiness": 2,
              "vitality": 5,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "我没有走成，但也不算放弃。两年里我学会了存钱、报销和应付饭局，也把那张去远方的车票，小心夹进了笔记本。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "退掉车票，按家人的安排去上班",
            "hint": "顺从安排 / 压抑渴望",
            "replyLine": "退了吧，听家里的安排最稳妥，别让他们操心。",
            "pastReaction": "……我在长椅上坐了一会儿才去退票。风从站台那头吹过来，有点凉。",
            "effects": {
              "happiness": -5,
              "vitality": 3,
              "insight": 1,
              "spiritDelta": -1
            },
            "outcome": "我退完票，在站台长椅上坐了一会儿。风从隧道口吹过来，带着远方的味道。我把那份向往按下去，告诉自己“安稳就是幸福”。",
            "keepsake": null
          }
        ]
      },
      {
        "id": "f3_e2",
        "floor": 3,
        "title": "第一封拒信",
        "scene": "出租屋的小书桌上，台灯压着一封打印出来的拒信，咖啡已经凉透，出租屋里的我盯着屏幕发呆。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "出租屋里的我",
            "text": "准备了三个通宵，还是被拒了……是不是我根本不适合做这个？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "被拒绝的是这一次面试，还是你整个人？"
          },
          {
            "speaker": "past",
            "name": "出租屋里的我",
            "text": "我知道不该这么想……可看到那句“期待再合作”，我就觉得自己特别没用。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "难过就说出来，不丢人。信留着也没关系，我们把它叠起来收好，放在书桌上，提醒自己曾经认真争取过。"
          }
        ],
        "innerVoice": "被拒绝的是这次尝试，还是整个我？",
        "taskPrompt": {
          "speaker": "past",
          "name": "出租屋里的我",
          "text": "我们一起把这封拒信折成一架纸飞机吧？折好放进窗边的玻璃罐里，摆在书桌上，当作一次勇敢尝试的纪念。"
        },
        "placement": {
          "propType": "paper_plane_jar",
          "propLabel": "纸飞机玻璃罐",
          "defaultSpot": "desk",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "把拒信打印出来，叠成一架纸飞机从露台放飞",
            "hint": "情绪转化 / 不把失败等同自我",
            "replyLine": "来，一起折成纸飞机。它不是判决书，只是一次没赶上的车。",
            "pastReaction": "飞出去了！掉在楼下的花坛里。我看着它笑了笑，心里空出来一块地方。",
            "effects": {
              "happiness": 3,
              "vitality": 2,
              "insight": 8,
              "spiritDelta": 1
            },
            "outcome": "纸飞机在空中划了一道歪歪扭扭的弧线，落在楼下花坛里。我看着它笑了一下，回屋打开了下一个页面：这次，我想做得更像我一点。",
            "keepsake": {
              "id": "k_f3_reject",
              "name": "折成纸飞机的拒信",
              "icon": "📨",
              "floor": 3,
              "desc": "被折叠过的失望，边缘还留着重新飞翔的折痕。"
            }
          },
          {
            "id": "b",
            "text": "把拒信收好，复盘自己的不足，继续投下一家",
            "hint": "建设性复盘 / 越挫越勇",
            "replyLine": "收好，我们看看哪里能做得更好，然后把简历投给下一家。",
            "pastReaction": "好，我列了几条要改的，写完心里踏实了点。就是有点累。",
            "effects": {
              "happiness": 2,
              "vitality": 4,
              "insight": 2,
              "spiritDelta": 0
            },
            "outcome": "我列了满满一页复盘笔记，第二天就又投出了五份简历。我越来越坚韧，只是偶尔会忘记，跌倒后也需要给自己贴一张创可贴。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "盯着拒信反复看，觉得自己什么都做不好",
            "hint": "过度反刍 / 自我否定",
            "replyLine": "你看这措辞，多客气……是不是说明你本来就没戏？",
            "pastReaction": "我又读了一遍，越读越觉得自己糟透了。那晚我很久都没睡着。",
            "effects": {
              "happiness": -5,
              "vitality": -4,
              "insight": 2,
              "spiritDelta": -1
            },
            "outcome": "那句客套的“期待再合作”被我读出了很多层否定。那一夜我翻来覆去，心里的那个青年，悄悄留在了失败发生的那天。",
            "keepsake": null
          }
        ]
      },
      {
        "id": "f3_e3",
        "floor": 3,
        "title": "雨夜合租屋的泡面",
        "scene": "出租屋的雨夜，窗玻璃被雨点敲得噼啪响，出租屋里的我端着刚泡好的面站在客厅，室友的房门缝里透出微光，传来压低的抽泣。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "出租屋里的我",
            "text": "室友好像在里面哭……我该去敲门吗？我们平时也不怎么熟。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "你端着面站在这儿，心里其实已经在担心他了吧？"
          },
          {
            "speaker": "past",
            "name": "出租屋里的我",
            "text": "嗯……可我嘴笨，不知道怎么安慰人，万一人家不想被打扰呢？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "那就先敲门问一句，不勉强。我们把这碗面分两半，多摆一双筷子在小折叠桌上，热汤总比空话管用。"
          }
        ],
        "innerVoice": "我们都假装很坚强，又都在夜里偷偷想被问一句“你还好吗”。",
        "taskPrompt": {
          "speaker": "past",
          "name": "出租屋里的我",
          "text": "我们再煮一碗面吧，加个蛋！你把多出来的那副碗筷摆在折叠桌上，等室友愿意出来的时候，就有热汤喝了。"
        },
        "placement": {
          "propType": "double_bowl_set",
          "propLabel": "雨夜的双人泡面碗",
          "defaultSpot": "table",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "敲敲门，把面分成两碗，问一句“要不要一起吃点”",
            "hint": "主动靠近 / 建立连接",
            "replyLine": "我煮多了，要不要一起吃点？不想说也没关系，先喝口热汤。",
            "pastReaction": "他红着眼睛开门了。后来我们坐在阳台边吃面，聊到雨都停了。",
            "effects": {
              "happiness": 3,
              "vitality": -1,
              "insight": 6,
              "spiritDelta": 1
            },
            "outcome": "室友红着眼睛开门，后来我们坐在阳台边吃面边聊到凌晨。原来陪伴不需要多会安慰人，一碗热汤和一句“我在”，就够撑过下雨的夜晚。",
            "keepsake": null
          },
          {
            "id": "b",
            "text": "把面端进自己房间，装作没听见",
            "hint": "尊重边界 / 回避亲密",
            "replyLine": "别打扰人家了，我们回房间吃自己的面吧。",
            "pastReaction": "我关上门，面吃得很安静。雨声闷闷的，我老觉得那碗面不够热。",
            "effects": {
              "happiness": 1,
              "vitality": 3,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "我关上门，安静地吃完了自己的晚餐。雨声隔着门板闷闷的，我告诉自己“别多管闲事”，却隐约觉得那晚的面不太香。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "在客厅刷手机，把耳机音量开到最大",
            "hint": "用喧闹隔离情绪",
            "replyLine": "戴上耳机吧，什么都听不见就没事了。",
            "pastReaction": "我把歌开得很大声，可那句压抑的哭声还是钻进来了一点。",
            "effects": {
              "happiness": -3,
              "vitality": -1,
              "insight": 0,
              "spiritDelta": -1
            },
            "outcome": "世界被音乐填满了，我也不用去面对那阵哭声。只是有些夜晚，越热闹的耳机，越衬得人孤单。",
            "keepsake": null
          }
        ]
      }
    ],
    "4": [
      {
        "id": "f4_e1",
        "floor": 4,
        "title": "凌晨两点的办公桌",
        "scene": "婚后新家的客厅，灯只开了一盏，刚成家的我坐在餐桌旁对着电脑，手机屏幕亮着家里人的消息，餐桌上还罩着留给我的饭菜。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "刚成家的我",
            "text": "方案改到第七版了，家里问我还回不回去……我要是现在走，明天老板会不会觉得我不上心？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "你多久没好好吃一顿家里的饭了？肩膀都僵成这样了。"
          },
          {
            "speaker": "past",
            "name": "刚成家的我",
            "text": "我也知道累，可房贷、孩子、爸妈……我怕一停下来就扛不住。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "担子重不代表要把自己熬干。把电脑合上，我们把键帽收进托盘，家门钥匙放进玄关的小盘子，再热一热桌上的汤。"
          }
        ],
        "innerVoice": "我的努力很重要，可我的身体和家人，是不是也在被需要着？",
        "taskPrompt": {
          "speaker": "past",
          "name": "刚成家的我",
          "text": "我们一起把加班的东西收一收吧！你把家门钥匙放进玄关的小盘子里，再帮我盛一碗热汤放到餐桌上，好不好？"
        },
        "placement": {
          "propType": "home_key_plate",
          "propLabel": "回家的钥匙盘",
          "defaultSpot": "table",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "保存文件，关掉电脑，回家吃那碗留着的汤",
            "hint": "设立边界 / 照顾自己",
            "replyLine": "保存，关机。方案明天一早还能改，这碗汤凉了就真的凉了。",
            "pastReaction": "我到家的时候，汤还温着。第二天早上脑子特别清楚，两小时就改完了。",
            "effects": {
              "happiness": 4,
              "vitality": 6,
              "insight": 6,
              "spiritDelta": 1
            },
            "outcome": "我推开家门时，汤还温着。爱人没多说什么，只是把拖鞋摆过来。第二天我思路反而更清楚，早上的两小时就改完了剩下的方案。",
            "keepsake": {
              "id": "k_f4_key",
              "name": "回家的钥匙",
              "icon": "🗝️",
              "floor": 4,
              "desc": "普通的一把钥匙，却曾帮你把疲惫和门外的世界隔开。"
            }
          },
          {
            "id": "b",
            "text": "再改一版，把方案做漂亮再走",
            "hint": "责任感 / 追求卓越",
            "replyLine": "再改一版吧，做完再走，至少对得起这份工作。",
            "pastReaction": "改完已经凌晨四点了。方案得了表扬，我也挺骄傲，就是进门时有点怕开灯。",
            "effects": {
              "happiness": 1,
              "vitality": -3,
              "insight": 2,
              "spiritDelta": 0
            },
            "outcome": "方案终于漂亮了，我凌晨四点到家，蹑手蹑脚地洗漱。项目拿到了表扬，我也确实感到骄傲，只是头顶的灯一亮起，就有点发怵。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "心里委屈却不敢说，一边熬一边抱怨自己命苦",
            "hint": "压抑不满 / 被动承受",
            "replyLine": "算了，谁让我是家里顶梁柱呢？熬吧，别说出来招人烦。",
            "pastReaction": "我盯着屏幕，越敲越委屈，又觉得为这点事哭太矫情。身体在扛，心里却有点想逃。",
            "effects": {
              "happiness": -6,
              "vitality": -5,
              "insight": 1,
              "spiritDelta": -1
            },
            "outcome": "我把手指敲得噼啪响，眼眶有点热，又觉得为这点事哭太矫情。身体在扛，心里却在悄悄退场——精神留在了那盏灯下。",
            "keepsake": null
          }
        ]
      },
      {
        "id": "f4_e2",
        "floor": 4,
        "title": "体检单上的箭头",
        "scene": "婚后新家的餐边架前，刚成家的我展开父母的体检报告，纸上有两个浅浅的箭头，手机免提里传来父母笑呵呵的“小毛病，不用管”。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "刚成家的我",
            "text": "他们说不用管，可我在网上查了，这两个箭头可大可小……我要不要请假带他们复查？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "你听到他们笑的时候，声音里有没有一点紧张？"
          },
          {
            "speaker": "past",
            "name": "刚成家的我",
            "text": "有。他们越说没事，我越害怕。可我最近项目正忙，请假又怕耽误……"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "那就先把报告按日期理好，夹进档案夹放到架子上，再给他们约复查，告诉他们：不是他们麻烦，是我想陪着。"
          }
        ],
        "innerVoice": "我能替他们扛住疾病吗？还是只能替他们扛住害怕？",
        "taskPrompt": {
          "speaker": "past",
          "name": "刚成家的我",
          "text": "我们一起把这些体检单分类整理好吧！你帮我夹进这个档案夹放到架子上，再把复查日期圈在墙上的日历上。"
        },
        "placement": {
          "propType": "health_folder",
          "propLabel": "全家体检档案夹",
          "defaultSpot": "shelf",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "请半天假，陪他们去医院复查，全程站在旁边听医生讲",
            "hint": "陪伴与在场 / 把时间给重要的人",
            "replyLine": "假我请好了，明天我陪你们去。医生说什么，我们一起听清楚。",
            "pastReaction": "候诊时爸爸嘴上嫌麻烦，却在我递水的时候安静下来。回家路上，他们讲了好多以前没说过的事。",
            "effects": {
              "happiness": 3,
              "vitality": -2,
              "insight": 7,
              "spiritDelta": 1
            },
            "outcome": "候诊时父亲有些不耐烦，却在我递上温水时安静下来。回家路上，他们开始跟我聊以前从没提过的年轻往事，那一刻，我们之间像多了点什么。",
            "keepsake": null
          },
          {
            "id": "b",
            "text": "出钱把检查约到最好的医院，再请个护工",
            "hint": "用资源解决 / 用承担替代陪伴",
            "replyLine": "就去最好的医院，检查做全套，护工我也请好，你们别操心钱。",
            "pastReaction": "流程安排得很妥当，他们夸我周到，可“有点怕”那句话没来得及说出口。",
            "effects": {
              "happiness": 2,
              "vitality": 4,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "流程安排得很妥当，父母在电话里夸我想得周到。可他们真正想说的那句“有点怕”，在专业又周到的照料里没找到落脚的地方。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "催他们赶紧去检查，之后就不敢再多问",
            "hint": "焦虑回避 / 假装没事",
            "replyLine": "你们赶紧去查一下啊，我这边忙，查完再说吧。",
            "pastReaction": "我挂了电话，心里一直悬着。后来不敢多问，好像不问就不会有坏消息。",
            "effects": {
              "happiness": -4,
              "vitality": -1,
              "insight": 1,
              "spiritDelta": -1
            },
            "outcome": "我挂掉电话，用工作把担心糊了起来。我不是不爱他们，只是太怕面对失去的可能，于是把关心停在了一通匆匆的电话里。",
            "keepsake": null
          }
        ]
      },
      {
        "id": "f4_e3",
        "floor": 4,
        "title": "孩子等了一周的亲子活动",
        "scene": "婚后新家的客厅墙上，贴着孩子画到一半的画：三个手拉手的小人，最高的那个还没画上表情。刚成家的我看着手机里老师发来的活动提醒，又看了看开会通知。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "刚成家的我",
            "text": "孩子念叨了一周，说别的小朋友爸爸都会去……可我下午偏偏要开季度会。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "你看见那张画了吗？最高的那个小人，还空着脸呢。"
          },
          {
            "speaker": "past",
            "name": "刚成家的我",
            "text": "看见了。我要是去，会就得找人替；不去，孩子会不会觉得我不爱他？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "爱不是靠嘴说，是排进日程里。走，我们先帮孩子把那个小人画上笑脸，再贴到客厅墙上，然后一起去活动。"
          }
        ],
        "innerVoice": "我在为谁活得如此用力？那个等我出现的孩子，也在等我看见他。",
        "taskPrompt": {
          "speaker": "past",
          "name": "刚成家的我",
          "text": "我们一起把这张画补完吧！你帮孩子把空着脸的小人画上大大的笑，画好就端端正正贴到客厅墙上，好不好？"
        },
        "placement": {
          "propType": "family_drawing",
          "propLabel": "三人手拉手全家福",
          "defaultSpot": "wall",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "和同事换班去参加活动，晚上再补总结",
            "hint": "把爱放进日程 / 优先级排序",
            "replyLine": "会我找人替一下，活动我答应孩子了。总结晚上我陪你一起补。",
            "pastReaction": "我赶到的时候，孩子正在门口张望，看见我就跳起来。回家后，画上那个小人被画了最大的笑。",
            "effects": {
              "happiness": 4,
              "vitality": -1,
              "insight": 7,
              "spiritDelta": 1
            },
            "outcome": "我赶到时，孩子正好在门口张望，看见我那一刻眼睛一下子亮了。回家后他把那张画塞给我，最高的那个小人脸上，被郑重地画了一个大大的笑。",
            "keepsake": {
              "id": "k_f4_photo",
              "name": "拍糊的全家福",
              "icon": "📷",
              "floor": 4,
              "desc": "相片有点糊，三个人的笑却清清楚楚。"
            }
          },
          {
            "id": "b",
            "text": "把活动交给爱人，自己专心开会",
            "hint": "分工合作 / 承担角色",
            "replyLine": "活动你去吧，我留下来把会开完，分工合作也一样。",
            "pastReaction": "会开得很顺利，照片里孩子也笑得开心。只是晚上他问我明天能不能去时，我没答上来。",
            "effects": {
              "happiness": 1,
              "vitality": 4,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "会议开得很顺利，爱人发来活动照片，孩子笑得也开心。我松了口气，只是晚上孩子问“爸爸明天能不能来”时，我一时不知道怎么回答。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "答应孩子一定会去，却又被工作拖到活动结束",
            "hint": "失信 / 回避冲突",
            "replyLine": "跟孩子说我会去，先把会开完，来得及就赶过去。",
            "pastReaction": "我回家的时候，画已经被收进书包了。孩子说没关系，可那两个字说得太乖了。",
            "effects": {
              "happiness": -6,
              "vitality": -3,
              "insight": 1,
              "spiritDelta": -1
            },
            "outcome": "我回到家时，画已经被收进了书包。孩子说“没关系”，可那两个字说得太乖了。我抱着他，心里那根属于“父亲”的弦，轻轻松了一格。",
            "keepsake": null
          }
        ]
      }
    ],
    "5": [
      {
        "id": "f5_e1",
        "floor": 5,
        "title": "写着“定期复查”的报告",
        "scene": "中年书房的木护墙板前，书桌上摊着体检报告，“定期复查”四个字格外显眼。迷雾中的我端着凉掉的茶，坐在书桌前很久没动。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "迷雾中的我",
            "text": "我照顾了所有人，怎么偏偏把自己落到要“复查”的地步了？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "你坐在这里很久了。是害怕结果，还是有点委屈？"
          },
          {
            "speaker": "past",
            "name": "迷雾中的我",
            "text": "都有吧。我一直觉得身体很听话，原来它也会累……可我现在去管自己，会不会太自私？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "不自私。我们先把茶续上，把复查日期记进台历，把“今晚早睡半小时”写进便签，放在书桌最显眼的地方。"
          }
        ],
        "innerVoice": "我一直照顾着所有人，什么时候能把“我自己”也排进日程？",
        "taskPrompt": {
          "speaker": "past",
          "name": "迷雾中的我",
          "text": "我们一起泡一壶温茶吧！你帮我把复查日期写进台历，再把“今晚早睡半小时”的便签贴在书桌前，好不好？"
        },
        "placement": {
          "propType": "tea_and_note",
          "propLabel": "慢下来的茶与便签",
          "defaultSpot": "desk",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "从今天起早睡半小时，把复查认真记进日历",
            "hint": "自我关怀 / 与身体合作",
            "replyLine": "从今晚开始，早睡半小时。复查日期我已经记进日历了，我们按时去。",
            "pastReaction": "我给自己泡了茶，晚上真的早睡了。后来复查没大碍，我却像重新认识了自己的身体。",
            "effects": {
              "happiness": 3,
              "vitality": 8,
              "insight": 6,
              "spiritDelta": 1
            },
            "outcome": "我开始每天散步二十分钟，推掉了一些可去可不去的饭局。复查结果没大碍，我却像重新认识了自己的身体：原来好好活着，是可以被具体安排的。",
            "keepsake": {
              "id": "k_f5_tea",
              "name": "慢下来的茶",
              "icon": "🍵",
              "floor": 5,
              "desc": "一杯等得起的茶，提醒你把“我”也写进日程表。"
            }
          },
          {
            "id": "b",
            "text": "把报告收起来，继续忙手头的事",
            "hint": "否认风险 / 用忙碌掩盖",
            "replyLine": "先收起来吧，手头事情这么多，等忙完这一阵再说。",
            "pastReaction": "我把报告塞进抽屉最下层，用会议把它压住了。可它好像一直在那儿，安静地等着。",
            "effects": {
              "happiness": 1,
              "vitality": -2,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "我把报告塞进抽屉最下层，用连轴转的会议盖过了那点不安。身体没有立刻抗议，只是那个被我忽略的信号，还在安静地等着。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "整夜搜索各种最坏的可能，越看越怕",
            "hint": "灾难化思维 / 焦虑反刍",
            "replyLine": "会不会很严重？我得多查几个网页确认一下，不能大意。",
            "pastReaction": "我查到凌晨三点，越看越怕。第二天顶着黑眼圈，反而更不敢去医院了。",
            "effects": {
              "happiness": -5,
              "vitality": -3,
              "insight": 2,
              "spiritDelta": -1
            },
            "outcome": "凌晨三点，屏幕的光照着我发白的脸。我被自己吓了一整夜，第二天却因害怕而更不敢去复查。精神困在恐惧里，离身体越来越远。",
            "keepsake": null
          }
        ]
      },
      {
        "id": "f5_e2",
        "floor": 5,
        "title": "老友迟到的道歉",
        "scene": "中年书房的窗边，旧风铃落了一层灰，茶盘上两只茶杯冒着热气。迷雾中的我摩挲着老友刚发来的消息：“能见一面吗？想跟你说声对不起。”",
        "dialogues": [
          {
            "speaker": "past",
            "name": "迷雾中的我",
            "text": "这么多年没联系了，他现在突然道歉……我该去吗？我怕一见面又想起当年那些话。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "那件事你记了这么多年，说明它一直没真正过去。你想听他把话说完吗？"
          },
          {
            "speaker": "past",
            "name": "迷雾中的我",
            "text": "想，又不想。我怕自己一开口就控制不住情绪，也怕自己其实早就原谅不了。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "没关系，不必逼自己大度。我们先把这串风铃擦干净挂到窗边，把心里的话写在字条上，见面时一句一句说清楚。"
          }
        ],
        "innerVoice": "原谅不是把过去抹掉，而是不再让它替我过日子。",
        "taskPrompt": {
          "speaker": "past",
          "name": "迷雾中的我",
          "text": "我们一起把落灰的旧风铃擦干净吧！你把它挂到书房窗前，再陪我给老友回一张短短的字条，好不好？"
        },
        "placement": {
          "propType": "old_wind_chime",
          "propLabel": "旧风铃",
          "defaultSpot": "wall",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "听完他的解释，也说出自己当年的委屈，然后点一壶新茶",
            "hint": "诚实对话 / 修复关系",
            "replyLine": "我去。不过我也有话想说——当年那句话，确实让我难过了很久。",
            "pastReaction": "我们坐在老茶馆里，说着说着都笑了，又都沉默了一会儿。那壶茶续了三次水，心里的结轻轻解开了。",
            "effects": {
              "happiness": 3,
              "vitality": 2,
              "insight": 8,
              "spiritDelta": 1
            },
            "outcome": "我们说着说着都笑了，又都沉默了一会儿。那壶茶续了三次水，临走时他拍拍我的肩：多年过去，我们都学会了好好说话。心里的一个结，轻轻解开了。",
            "keepsake": {
              "id": "k_f5_windchime",
              "name": "旧风铃",
              "icon": "🎐",
              "floor": 5,
              "desc": "风吹过时叮当作响，像某些迟到却仍算数的“对不起”。"
            }
          },
          {
            "id": "b",
            "text": "接受道歉，客气寒暄，不再深谈当年的事",
            "hint": "维持体面 / 有限和解",
            "replyLine": "见一面吧，差不多就过去的事，没必要再翻旧账，客气一点就好。",
            "pastReaction": "我们聊了工作、孩子、房价，直到茶凉。走出茶馆时客客气气地说常联系，心里知道有些路回不去了。",
            "effects": {
              "happiness": 3,
              "vitality": 4,
              "insight": 2,
              "spiritDelta": 0
            },
            "outcome": "我们聊了工作、孩子和房价，直到茶凉。走出茶馆时彼此都客气地说“常联系”，心里知道，有些路回不去了，但也不必再带刺。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "嘴上说“都过去了”，心里却认定绝不可能原谅",
            "hint": "表面放下 / 内在执念",
            "replyLine": "见就见吧，嘴上说都过去了，反正我心里是不会原谅他的。",
            "pastReaction": "我笑着和他告别，转身却把那句道歉反复推敲。嘴上放下的话，心里还没放下。",
            "effects": {
              "happiness": -4,
              "vitality": -1,
              "insight": 2,
              "spiritDelta": -1
            },
            "outcome": "我笑着和他告别，转身后却把那句道歉在心里反复推敲。放下的话说了，放下的动作没做，那个执念就留在观台上，继续占着位置。",
            "keepsake": null
          }
        ]
      },
      {
        "id": "f5_e3",
        "floor": 5,
        "title": "镜子里第一根白发",
        "scene": "中年书房的清早，书架上那面小圆镜映出鬓角新冒的一小撮白发，迷雾中的我凑近镜子，愣愣地看着里面有些陌生的人。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "迷雾中的我",
            "text": "我什么时候也有白头发了？镜子里的这个人，怎么看着有点不像我……"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "他哪里不像你？"
          },
          {
            "speaker": "past",
            "name": "迷雾中的我",
            "text": "他看起来好累，也好普通。我以前以为自己会活成很厉害的大人，结果好像什么都没做成。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "没有“什么都没做成”这回事。来，先把镜子擦亮，再对里面的人说一句：辛苦了，你走得比想象中远。"
          }
        ],
        "innerVoice": "老去的是皮囊，还是我也在弄丢那个曾经热血的人？",
        "taskPrompt": {
          "speaker": "past",
          "name": "迷雾中的我",
          "text": "我们一起把这面小圆镜擦亮吧！你把它摆回书架上，再在镜边贴一句今天想对自己说的话，好不好？"
        },
        "placement": {
          "propType": "clean_mirror",
          "propLabel": "擦亮的小圆镜",
          "defaultSpot": "shelf",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "对镜子里的自己说：辛苦了，你走得比想象中远",
            "hint": "自我接纳 / 自我慈悲",
            "replyLine": "辛苦了。你没有变成别人，你走了好远的路，才站在这里。",
            "pastReaction": "镜子里的人愣了一下，然后笑了。我没把白发拔掉，只是轻轻别到耳后。",
            "effects": {
              "happiness": 4,
              "vitality": 3,
              "insight": 8,
              "spiritDelta": 1
            },
            "outcome": "镜子里的人愣了一下，然后笑了。我没有把白发拔掉，也没有染黑，只是轻轻把它别到耳后：它记录的不是衰老，是走过的风。",
            "keepsake": {
              "id": "k_f5_mirror",
              "name": "镜中的白发",
              "icon": "🪞",
              "floor": 5,
              "desc": "镜中那一点银白，映着一个终于不再与时间较劲的人。"
            }
          },
          {
            "id": "b",
            "text": "买了染发剂，把白发仔细盖住",
            "hint": "维持外在状态 / 照顾形象",
            "replyLine": "去买染发剂吧，盖住就看不出来了，见客户也精神些。",
            "pastReaction": "染过之后镜子里的人年轻了几分。只是我心里清楚，盖住的是颜色，不是这些年。",
            "effects": {
              "happiness": 2,
              "vitality": 3,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "镜子里的人又年轻了几分，我满意地出门。染发剂的味道很淡，只是我心里清楚，盖住的是颜色，不是这些年的故事。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "对着镜子数落自己一事无成，越过越沮丧",
            "hint": "年龄焦虑 / 严厉自我评判",
            "replyLine": "看看你，头发白了，事也没做成几件，这些年到底在忙什么？",
            "pastReaction": "我对着镜子皱眉，越看越不顺眼。那一整天都提不起劲，好像镜子里的人在提醒我“你输了”。",
            "effects": {
              "happiness": -5,
              "vitality": -2,
              "insight": 2,
              "spiritDelta": -1
            },
            "outcome": "我对着镜子皱起眉头，越看越不顺眼。那一整天我都提不起劲，仿佛镜子里的人是来提醒我“我输了”的。其实，他只是累了。",
            "keepsake": null
          }
        ]
      }
    ],
    "6": [
      {
        "id": "f6_e1",
        "floor": 6,
        "title": "未寄出的信",
        "scene": "晚秋茶室的竹格窗边，茶桌上落着一片银杏叶，晚秋时的我从抽屉里取出一封泛黄的旧信，钢笔还躺在旁边，墨水半干。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "晚秋时的我",
            "text": "这封信我写了一半就写不下去了……你说，我现在把它写完，还有意义吗？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "收信的人也许已经联系不上了，可写这封信的你，还在这里。"
          },
          {
            "speaker": "past",
            "name": "晚秋时的我",
            "text": "我当年太倔了，说了很重的话。现在想来有点后悔，可又觉得再做什么都太迟。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "不迟。我们不一定要寄出去。把它写完、装进信封，放在书桌的镇纸下面，让这件事有个结尾就好。"
          }
        ],
        "innerVoice": "有些话不说出来，会跟着人走很远；可说出来，又该寄给谁呢？",
        "taskPrompt": {
          "speaker": "past",
          "name": "晚秋时的我",
          "text": "我们一起在茶室坐下把这封信写完吧！你帮我把信装进信封，压在书桌的镇纸下面，好不好？"
        },
        "placement": {
          "propType": "written_letter",
          "propLabel": "写好的旧信",
          "defaultSpot": "desk",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "坐下来把信写完，哪怕只是放进自己的纪念盒，也认真告别",
            "hint": "完成未竟情绪 / 与自己和解",
            "replyLine": "写吧，从当年没说完的那句开始。写完之后，我们一起把它收好。",
            "pastReaction": "我写到最后一页，看见当年那个又委屈又倔的自己。合上信纸时，胸口像空出一间打扫干净的房间。",
            "effects": {
              "happiness": 3,
              "vitality": 2,
              "insight": 9,
              "spiritDelta": 1
            },
            "outcome": "我写到了最后一页，看见了当年那个委屈又倔强的自己。合上信纸时，胸口像空出一间打扫干净的房间。信寄给谁不重要了，重要的是它终于被写完了。",
            "keepsake": {
              "id": "k_f6_letter",
              "name": "未寄出的信",
              "icon": "✉️",
              "floor": 6,
              "desc": "字迹曾被眼泪晕开一角，却比任何回执都更诚实。"
            }
          },
          {
            "id": "b",
            "text": "把信重新收好，等一个“合适的时候”再说",
            "hint": "暂缓面对 / 把未完成留给未来",
            "replyLine": "要不先收起来吧，等哪天准备好了再写，也不迟。",
            "pastReaction": "我把信放回抽屉，顺手关上了柜门。心想等合适的时候再说吧，可那一天会不会来，我也不知道。",
            "effects": {
              "happiness": 2,
              "vitality": 3,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "信又被放回抽屉，和它的边角一起安静地继续等。我顺手关上了柜门，心想：等哪天准备好了再写吧。至于那一天会不会来，我没有答案。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "把信撕碎扔掉，骂自己当年太傻",
            "hint": "否认感受 / 用攻击切断联结",
            "replyLine": "都多少年前的事了，还留着干什么？撕了吧，省得看了心烦。",
            "pastReaction": "纸屑落进废纸篓，像一场小小的雪。可那天晚上，信里的每一句话我都记得清清楚楚。",
            "effects": {
              "happiness": -4,
              "vitality": -1,
              "insight": 2,
              "spiritDelta": -1
            },
            "outcome": "纸屑落进废纸篓，像一场小小的雪。我以为撕掉就没事了，可那天晚上，那封信里的每一句话，我竟然都记得清清楚楚。",
            "keepsake": null
          }
        ]
      },
      {
        "id": "f6_e2",
        "floor": 6,
        "title": "书架上的空位",
        "scene": "晚秋茶室的书架前，午后的金光落在空着的一格上，晚秋时的我脚边堆着旧笔记、照片和零散手稿。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "晚秋时的我",
            "text": "这格书架空了这么多年，我一直不知道该放什么。这些旧笔记和照片，好像也没什么了不起的。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "里面不是有失败的记录、小城的黄昏，还有孩子写给你的第一张卡片吗？"
          },
          {
            "speaker": "past",
            "name": "晚秋时的我",
            "text": "是啊……可这些加起来，真的够成为一本册子吗？我这一生，有值得被留下的东西吗？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "当然够。我们把这些按年份理好，装订成一本册子，题名叫《我的来路》，正好放进书架上那个空位。"
          }
        ],
        "innerVoice": "我这一生，有值得被留下的东西吗？",
        "taskPrompt": {
          "speaker": "past",
          "name": "晚秋时的我",
          "text": "我们一起动手把旧笔记和照片装订成册吧！你帮我把它放进书架空着的那一格，让这个位置终于不再空着，好不好？"
        },
        "placement": {
          "propType": "life_album",
          "propLabel": "《我的来路》手作册",
          "defaultSpot": "shelf",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "把这些整理成一本册子，题名叫《我的来路》",
            "hint": "自我整合 / 肯定自身经历",
            "replyLine": "就按年份排。失败的记录也放进去，它们也是来路的一部分。",
            "pastReaction": "我一页页编排过去，做完才发现：价值不在于有没有被印成书，而在于有没有被自己郑重地读过。",
            "effects": {
              "happiness": 3,
              "vitality": 2,
              "insight": 9,
              "spiritDelta": 1
            },
            "outcome": "我一页页编排过去，把失败也放进去了。做完时才明白：人生的价值不在有没有被印成书，而在有没有被自己郑重地读过。那一格书架，终于不再空着。",
            "keepsake": null
          },
          {
            "id": "b",
            "text": "挑几张喜欢的照片收好，册子的事以后再说",
            "hint": "保留美好 / 不强求总结",
            "replyLine": "先挑几张喜欢的照片收着吧，做册子太费神了，以后有空再说。",
            "pastReaction": "我把照片夹进新相册，剩下的手稿还是压在箱底。偶尔经过那格空书架，总觉得还欠自己一次回望。",
            "effects": {
              "happiness": 3,
              "vitality": 3,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "照片被夹进新相册，剩下的手稿依旧压在箱底。这样也挺好，只是偶尔经过那格空书架，我会觉得，好像还欠自己一次完整的回望。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "把它们全当废纸卖掉，觉得不值一提",
            "hint": "贬低过去 / 回避审视",
            "replyLine": "一堆旧纸占地方，不如叫人来收走，换几个零钱。",
            "pastReaction": "收废品的人拎走了那袋纸。我握着零钱站在空书架前，突然有点想不起自己是怎么走到这里的。",
            "effects": {
              "happiness": -4,
              "vitality": 1,
              "insight": 1,
              "spiritDelta": -1
            },
            "outcome": "收废品的人拎走了那袋纸，换回十二块钱。我握着零钱站在空荡荡的书架前，突然有点想不起来，自己是怎么一步步走到这里的。",
            "keepsake": null
          }
        ]
      },
      {
        "id": "f6_e3",
        "floor": 6,
        "title": "年轻同事的请教",
        "scene": "晚秋茶室的茶桌旁，茶壶刚沸，晚秋时的我翻着一张空白的银杏书签，门口仿佛还站着那个局促的年轻同事：“前辈，我是不是不太适合这一行？”",
        "dialogues": [
          {
            "speaker": "past",
            "name": "晚秋时的我",
            "text": "那个年轻人问我的时候，眼睛红红的，像极了当年的我。我该跟他说点什么呢？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "你当年最想听别人对你说的，是什么？"
          },
          {
            "speaker": "past",
            "name": "晚秋时的我",
            "text": "我最想听有人说：慢一点没关系，谁都是这么跌跌撞撞过来的。可我怕说多了显得矫情。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "那就说真话。我们泡两杯茶，把银杏叶压成书签，写一句“慢一点也可以”，摆在茶桌上等他来。"
          }
        ],
        "innerVoice": "如果我把自己走过的弯路说给他听，是不是也算把光递了出去？",
        "taskPrompt": {
          "speaker": "past",
          "name": "晚秋时的我",
          "text": "我们一起把这枚银杏书签做好吧！你帮我把晒干的银杏叶压进去，写上“慢一点也可以”，摆在茶桌上，好不好？"
        },
        "placement": {
          "propType": "ginkgo_bookmark",
          "propLabel": "银杏书签与茶盏",
          "defaultSpot": "table",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "泡两杯茶，把自己年轻时的失败和窘迫也讲给他听",
            "hint": "传承与慷慨 / 真诚分享",
            "replyLine": "坐，喝杯茶。我像你这么大的时候，也差点觉得自己撑不下去了。跟你说说我的糗事吧。",
            "pastReaction": "我说起那些差点放弃的夜晚，年轻人的眼睛慢慢亮起来。他走后在窗边留下书签，背面写着“谢谢您让我知道，慢一点也可以”。",
            "effects": {
              "happiness": 3,
              "vitality": -1,
              "insight": 7,
              "spiritDelta": 1
            },
            "outcome": "我说起那些差点放弃的夜晚，年轻人的眼睛慢慢亮起来。他走后，我在窗边发现一枚书签，是他悄悄留下的，背面写着：“谢谢您让我知道，慢一点也可以。”",
            "keepsake": {
              "id": "k_f6_bookmark",
              "name": "银杏书签",
              "icon": "🔖",
              "floor": 6,
              "desc": "金黄叶片封在透明薄膜里，背面写着“慢一点也可以”。"
            }
          },
          {
            "id": "b",
            "text": "耐心讲了几个工作方法，鼓励他多练习",
            "hint": "务实指导 / 保持前辈姿态",
            "replyLine": "方法我教你几个，按这个练，熟能生巧，慢慢就会好起来的。",
            "pastReaction": "他认真地记下要点，道谢离开。我帮到了他，只是那句“我也曾害怕过”没说出口，散在茶的热气里。",
            "effects": {
              "happiness": 4,
              "vitality": 4,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "年轻人认真地记下要点，道谢离开。我帮到了他，也维持了得体。只是没来得及说出口的那句“我也曾害怕过”，在茶杯的热气里轻轻散掉了。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "淡淡说一句“熬过去就好了”，转身继续忙自己的",
            "hint": "情感隔离 / 轻描淡写",
            "replyLine": "这行都这样，熬过去就好了，大家都这么过来的。",
            "pastReaction": "他点点头走了，背影有点发紧。我埋头继续手上的事，心里闪过一秒当年的自己，又被我按了回去。",
            "effects": {
              "happiness": -3,
              "vitality": 2,
              "insight": 1,
              "spiritDelta": -1
            },
            "outcome": "年轻人点点头走了，背影有点发紧。我埋头继续手头的工作，心里闪过一秒当年无人可问的自己，又被我按了回去。",
            "keepsake": null
          }
        ]
      }
    ],
    "7": [
      {
        "id": "f7_e1",
        "floor": 7,
        "title": "旧相册的最后一页",
        "scene": "星穹阁楼的木桌前，星穹缓缓转动，星穹下的我膝上摊着旧相册，最后一页还空着，桌角放着那张拍糊的全家福和旧票根。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "星穹下的我",
            "text": "相册翻到最后一页了……你说，这一生要是重看一遍，我最该记得哪几帧？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "先不急着回答。你看这张拍糊的全家福，还有这半张票根。"
          },
          {
            "speaker": "past",
            "name": "星穹下的我",
            "text": "照片糊得连脸都看不清，票根也旧得发黄了。可我看着它们，心里竟然暖暖的。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "那就把它们贴上去，在下面写一行字。最后一页不用多漂亮，只要是你自己写的就好。"
          }
        ],
        "innerVoice": "如果这一生是一部电影，我愿意重看哪几帧？",
        "taskPrompt": {
          "speaker": "past",
          "name": "星穹下的我",
          "text": "我们一起把相册最后一页填满吧！你帮我把全家福和旧票根贴好，再写下一行想说的话，摆在木桌上，好不好？"
        },
        "placement": {
          "propType": "ended_album",
          "propLabel": "贴满回忆的旧相册",
          "defaultSpot": "table",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "把那张拍糊的全家福和旧票根贴上，再写下一行字",
            "hint": "整合记忆 / 拥抱全部来路",
            "replyLine": "贴这张全家福，再贴半张票根。下面写：“跌跌撞撞，但都算数。”",
            "pastReaction": "我贴完退远看，那些发皱的边角、模糊的笑脸，拼成了完整的一生。空着的最后一页终于有了重量。",
            "effects": {
              "happiness": 4,
              "vitality": 1,
              "insight": 9,
              "spiritDelta": 1
            },
            "outcome": "我写下：“跌跌撞撞，但都算数。”贴完后退远看，那些发皱的边角、模糊的笑脸，拼成了完整的一生。空着的最后一页，终于有了重量。",
            "keepsake": {
              "id": "k_f7_lamp",
              "name": "长明灯",
              "icon": "🏮",
              "floor": 7,
              "desc": "灯芯不大，却把一整塔的夜都暖过。"
            }
          },
          {
            "id": "b",
            "text": "仔细看完，把相册合上放回膝头",
            "hint": "静静回望 / 不急于总结",
            "replyLine": "先不贴吧。我们就这样一页一页好好看完，再把它合上。",
            "pastReaction": "我合上相册，轻轻叹了口气，又笑了。有些答案不用急着写上去，能安静看完这一路，也很好。",
            "effects": {
              "happiness": 4,
              "vitality": 3,
              "insight": 2,
              "spiritDelta": 0
            },
            "outcome": "星光照在封面磨白的字上，我合上相册，轻轻叹了口气，又淡淡笑了。有些答案不必急着写上去，能安静看完这一路，已经很好。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "翻到一半就合上，觉得很多照片会让人难过",
            "hint": "回避遗憾 / 怕触碰失去",
            "replyLine": "别翻了，看多了心里难受，合上吧。",
            "pastReaction": "我把相册推远了一点，转去看窗外的星。可那些来不及告别的人，依然在书页里等我回头。",
            "effects": {
              "happiness": -4,
              "vitality": -1,
              "insight": 2,
              "spiritDelta": -1
            },
            "outcome": "我把相册推远了一点，转去看窗外的星。可那些来不及好好告别的人、没说出口的话，依然在书页里静静站着，等一个回眸。",
            "keepsake": null
          }
        ]
      },
      {
        "id": "f7_e2",
        "floor": 7,
        "title": "塔顶的风与那只风筝",
        "scene": "星穹阁楼的露台边，夜风穿过栏杆，一只褪色的旧风筝卡在星云里，线还系在阁楼栏杆上，星穹下的我仰头看了很久。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "星穹下的我",
            "text": "那不是我小时候放丢的风筝吗？它怎么飘到这儿来了……线还系着呢。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "你想把它收回来，还是放开它？"
          },
          {
            "speaker": "past",
            "name": "星穹下的我",
            "text": "我不知道。收回来它能留下，可它就不飞了；放开它，好像连最后一点念想也没了。"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "我们先给风筝擦擦灰、补好破口。至于线，你想好怎么处置，我都陪你。"
          }
        ],
        "innerVoice": "我接下来的人生，还剩下多少次“算了吧”和“再试试”？",
        "taskPrompt": {
          "speaker": "past",
          "name": "星穹下的我",
          "text": "我们一起把这只旧风筝修补好吧！你帮它换上新的骨线和尾巴，再挂到阁楼的墙上，让它替我们继续飞，好不好？"
        },
        "placement": {
          "propType": "mended_kite",
          "propLabel": "修补好的旧风筝",
          "defaultSpot": "wall",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "伸手把线解开，轻轻说一句“去吧，替我再飞一次”",
            "hint": "放下控制 / 信任生命",
            "replyLine": "线我来解。去吧，风筝，替我再飞一次。",
            "pastReaction": "褪色的风筝被风托起来，越过栏杆，慢慢融进星河。我心里一直攥紧的那个拳头，第一次松开了。",
            "effects": {
              "happiness": 3,
              "vitality": 2,
              "insight": 9,
              "spiritDelta": 1
            },
            "outcome": "我没把风筝收回来，而是放开了它。褪色的风筝被风托起，越过栏杆，慢慢融进星河。我心里某个一直攥紧的拳头，第一次松开了。",
            "keepsake": null
          },
          {
            "id": "b",
            "text": "小心把风筝收回来，挂到书房墙上做纪念",
            "hint": "珍藏回忆 / 保留安全感",
            "replyLine": "轻轻拉回来吧，别弄坏它。我们把它挂到墙上，想它的时候就看看。",
            "pastReaction": "我把风筝擦干净挂回墙上，它安静地停着，不算飞翔，却也没有消失。只是窗外的星空，少了一个飞起来的影子。",
            "effects": {
              "happiness": 4,
              "vitality": 4,
              "insight": 2,
              "spiritDelta": 0
            },
            "outcome": "我把风筝擦拭干净，挂回墙上。它安静地停在那儿，算不上飞翔，却也没有消失。过去的都带回来了，只是窗外那片星空，少了一个飞起来的影子。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "嫌它碍眼，一把扯断线让风把它卷走",
            "hint": "抛弃过去 / 仓促告别",
            "replyLine": "旧东西留着碍眼，扯断线吧，让风把它带走算了。",
            "pastReaction": "线断得很干脆，风筝一下子没了踪影。我拍拍手站直，却有一丝说不清的空落。",
            "effects": {
              "happiness": -4,
              "vitality": 1,
              "insight": 2,
              "spiritDelta": -1
            },
            "outcome": "线断得干脆，风筝瞬间没了踪影。我拍拍手站直，却有一丝说不清的空落——原来匆忙的告别，并不能真的带来轻松。",
            "keepsake": null
          }
        ]
      },
      {
        "id": "f7_e3",
        "floor": 7,
        "title": "留给后来人的灯",
        "scene": "星穹阁楼的书架前，夜深得只剩星光和呼吸，星穹下的我捧着一盏旧灯，灯罩上还留着上一位住客写的小字，灯芯却是空的。",
        "dialogues": [
          {
            "speaker": "past",
            "name": "星穹下的我",
            "text": "每一层都留了一盏灯……现在轮到我了。可我能在这盏灯上写点什么呢？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "你想对很多年后、走到这里的人说什么？"
          },
          {
            "speaker": "past",
            "name": "星穹下的我",
            "text": "我想说别怕，别急。可这话太普通了，会不会不够分量？"
          },
          {
            "speaker": "present",
            "name": "现在的我",
            "text": "普通的话最暖。我们把灯点亮，在灯罩上写“路上慢一点，没关系”，再把它摆到书架上留给后来人。"
          }
        ],
        "innerVoice": "我这一生带走什么，又能留下什么？",
        "taskPrompt": {
          "speaker": "past",
          "name": "星穹下的我",
          "text": "我们一起把这盏旧灯擦亮、点上吧！你帮我在灯罩上写下想留给后来人的话，再端端正正摆到书架上，好不好？"
        },
        "placement": {
          "propType": "starlight_lamp",
          "propLabel": "留给后来人的星灯",
          "defaultSpot": "shelf",
          "spotOptions": [
            "table",
            "desk",
            "wall",
            "shelf"
          ]
        },
        "choices": [
          {
            "id": "a",
            "text": "点亮一盏最普通的灯，在灯罩上写：“路上慢一点，没关系。”",
            "hint": "留下善意 / 利他与传承",
            "replyLine": "就写：“路上慢一点，没关系。”灯我来点，你扶着灯罩。",
            "pastReaction": "灯亮起来很温柔，不刺眼，却能照亮脚下一小圈台阶。我好像看见很多年后有个疲惫的年轻人，看着这句话松了口气。",
            "effects": {
              "happiness": 5,
              "vitality": 1,
              "insight": 8,
              "spiritDelta": 1
            },
            "outcome": "灯亮起来的时候很温柔，不刺眼，却能照亮脚下的一小圈台阶。我想象着很多年后，有个疲惫的年轻人看见这句话，会松一口气，忽然觉得这一生没白走。",
            "keepsake": {
              "id": "k_f7_stardust",
              "name": "星尘玻璃珠",
              "icon": "🌌",
              "floor": 7,
              "desc": "灯油燃尽后凝成的一颗小珠，里面像盛着一小片星空。"
            }
          },
          {
            "id": "b",
            "text": "把灯留在手边，安静地陪自己坐到天明",
            "hint": "自我安顿 / 享受当下",
            "replyLine": "先不写给谁了，今晚就让它陪着我们，坐到天亮吧。",
            "pastReaction": "我抱着灯看星穹慢慢转亮，晨光爬上来时，心里很平静。这一夜属于自己，也足够了。",
            "effects": {
              "happiness": 5,
              "vitality": 4,
              "insight": 1,
              "spiritDelta": 0
            },
            "outcome": "我没有写下什么，只是把灯抱在怀里，看星穹慢慢转亮。晨光爬上来时，我觉得很平静：这一夜属于自己，也足够了。",
            "keepsake": null
          },
          {
            "id": "c",
            "text": "吹熄灯，觉得这一生的事没什么可留给后人",
            "hint": "虚无与倦怠 / 提前放弃",
            "replyLine": "我这一生也没什么好留给别人的，吹灭吧。",
            "pastReaction": "灯芯冒出一缕细烟，星空还是很大，我的影子却显得很小。不是什么都留不下，只是那一刻我太累了。",
            "effects": {
              "happiness": -6,
              "vitality": -2,
              "insight": 2,
              "spiritDelta": -1
            },
            "outcome": "灯芯冒出最后一丝烟。星空依旧很大，我的影子却显得很小。不是真的什么都留不下，只是那一刻，我太累了，忘了自己也曾经被一点微光照亮过。",
            "keepsake": null
          }
        ]
      }
    ]
  },
  "floatingRoomEvents": [
    {
      "id": "fr_e1",
      "title": "第一次呼吸",
      "minLag": 0,
      "scene": "我推开悬空心室的门，没有地板，只有一圈柔软的光托着我。中央一张旧蒲团，窗外是缓缓转动的塔身，像一根被拨动的巨大琴弦。",
      "dialogues": [
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "现在的我……你终于推门进来了。这里没有楼层，也没有人催你，先坐一会儿吧。"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "原来你一直在这里等我。我是该先赶路，还是先好好喘口气？"
        },
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "先喘口气吧。你把肩膀放下来，我才能靠得近一点。"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "好，我们一起数呼吸。不用急，这里的时间很慢。"
        }
      ],
      "innerVoice": "在这里，不用赶路，也不用向谁解释。",
      "choices": [
        {
          "id": "a",
          "text": "盘腿坐下，跟着呼吸数到十，把今天的疲惫一口口呼出去",
          "hint": "正念呼吸 / 安定身心",
          "replyLine": "来，跟我一起吸气……一、二、三……再慢慢呼出去。",
          "pastReaction": "我看你肩膀落下来了。刚才那口气，你憋了好久吧。",
          "effects": {
            "happiness": 5,
            "vitality": 5,
            "insight": 5,
            "spiritDelta": 2
          },
          "outcome": "吸进来的是微光，呼出去的是攒了很久的紧绷。数到十的时候，肩膀自己落了下来，我和自己的身体重新打了个招呼。",
          "keepsake": null
        },
        {
          "id": "b",
          "text": "走近窗边，静静看一会儿每层亮着的灯",
          "hint": "观察而非评判 / 允许不同的亮度",
          "replyLine": "我们先到窗边看看灯吧，一层一层，都在这儿呢。",
          "pastReaction": "你看，有的灯亮有的灯暗，可它们都好好地亮着。我们也是。",
          "effects": {
            "happiness": 4,
            "vitality": 2,
            "insight": 4,
            "spiritDelta": 1
          },
          "outcome": "一层一层看过去，有的灯明亮，有的灯微弱，都好好地亮着。我忽然觉得，自己的心也像这座塔，不必每盏灯同时最亮。",
          "keepsake": null
        },
        {
          "id": "c",
          "text": "把心里乱糟糟的事写在便签上，贴在墙上",
          "hint": "情绪外化 / 梳理思绪",
          "replyLine": "我把心里乱糟糟的事写下来贴墙上吧，写出来就没那么堵了。",
          "pastReaction": "贴上以后，它们变成一行行能看见的字了。看着看着，好像小了一半。",
          "effects": {
            "happiness": 3,
            "vitality": 2,
            "insight": 6,
            "spiritDelta": 1
          },
          "outcome": "便签贴了一小排，那些原本堵在胸口的东西，变成了一行行可以被看见的字。看见之后，它们就小了一半。",
          "keepsake": null
        }
      ]
    },
    {
      "id": "fr_e2",
      "title": "给童年的自己倒杯热茶",
      "minLag": 1,
      "scene": "蒲团旁不知何时多了一个小小的人影，穿着旧校服，攥着半截蜡笔，正怯生生地仰头看我。茶壶咕嘟咕嘟地响，热气温暖。",
      "dialogues": [
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "现在的我，你回来啦……我攥着这支蜡笔等了你好久，茶都凉了。"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "对不起，让你等了这么久。来，我给你重新倒杯热茶。"
        },
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "你不怪我吗？那时候我那么胆小，好多事都不敢说。"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "不怪你。你已经尽力了，那些年辛苦你了。"
        }
      ],
      "innerVoice": "他一直在等你回来，想听你说一句“不是你的错”。",
      "choices": [
        {
          "id": "a",
          "text": "蹲下来，把手里的热茶递给他，认真说：“那些年，辛苦你了。”",
          "hint": "内在小孩疗愈 / 温柔回望",
          "replyLine": "喝口热茶吧。那些年，真的辛苦你了。",
          "pastReaction": "我捧着茶，眼睛一下红了……原来有人记得我有多不容易。",
          "effects": {
            "happiness": 6,
            "vitality": 3,
            "insight": 7,
            "spiritDelta": 2
          },
          "outcome": "小人影捧着茶，眼睛一下子红了。我轻轻抱住他，像抱住终于被允许停下来的自己。再松开手时，他脚下的灯亮了一层。",
          "keepsake": null
        },
        {
          "id": "b",
          "text": "问他这些年都躲在哪里、害怕什么",
          "hint": "倾听内在 / 理解滞留的自己",
          "replyLine": "这些年你都躲在哪儿？最怕什么？说给我听听。",
          "pastReaction": "我怕不被喜欢，怕做错题，怕自己不够好……你都听见了吗？",
          "effects": {
            "happiness": 4,
            "vitality": 2,
            "insight": 8,
            "spiritDelta": 2
          },
          "outcome": "他小声说了很多：怕不被喜欢，怕做错题，怕自己不够好。我听着，没有打断，也没有催促。被听见之后，他的影子慢慢清晰起来。",
          "keepsake": null
        },
        {
          "id": "c",
          "text": "什么都不说，只是坐在他旁边，陪他一起看窗外",
          "hint": "无声陪伴 / 重建安全感",
          "replyLine": "不用说话。我就坐在这儿，陪你一起看看窗外。",
          "pastReaction": "嗯……你在旁边，我好像就没那么怕了。",
          "effects": {
            "happiness": 5,
            "vitality": 4,
            "insight": 4,
            "spiritDelta": 1
          },
          "outcome": "我们并排坐着，谁也没说话。窗外的灯影轻轻晃动，他悄悄把背靠了过来。有些疗愈不需要道理，只需要不离开。",
          "keepsake": null
        }
      ]
    },
    {
      "id": "fr_e3",
      "title": "留在旧站台的人",
      "minLag": 1,
      "scene": "心室一角出现了一座小小的旧站台，长椅上坐着一个背影，像极了我生命里某位没来得及好好告别的人。风把一张车票吹到我脚边。",
      "dialogues": [
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "这趟车开走好多年了，我一直坐在这儿，忘了跟你说再见。"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "我知道。那天我没来得及好好道别，也一直记着。"
        },
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "你怨过我吗？怨我当时没留下来，还是怨我没说清楚？"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "怨过，也很想。今天我把话都说出来，我们好好告个别。"
        }
      ],
      "innerVoice": "有些告别没有发生，并不代表它不该发生。",
      "choices": [
        {
          "id": "a",
          "text": "坐到长椅上，把当年没说出口的想念与责怪都说出来",
          "hint": "完成未竟告别 / 情绪表达",
          "replyLine": "我坐到这儿了。有句话我憋了很多年，现在都告诉你。",
          "pastReaction": "你说吧，我听着……说完了，风好像也没那么冷了。",
          "effects": {
            "happiness": 6,
            "vitality": 2,
            "insight": 7,
            "spiritDelta": 2
          },
          "outcome": "我说得很慢，声音有几次发抖，但都说完了。背影转过头，对我笑了一下，然后像晨雾一样慢慢散开。站台上的风，忽然变暖了。",
          "keepsake": null
        },
        {
          "id": "b",
          "text": "在心里为他点一盏小灯，祝他此后安好",
          "hint": "祝福与放手 / 不带执念的记得",
          "replyLine": "我不强求什么了，就在心里给你点盏灯吧。",
          "pastReaction": "灯亮着就好……你把它放在心里，我走到哪儿都能看见。",
          "effects": {
            "happiness": 5,
            "vitality": 3,
            "insight": 5,
            "spiritDelta": 1
          },
          "outcome": "一盏小小的灯亮在长椅旁。我没有强求他回头，只是安静地把祝福放进了风里。有些人不一定要再遇见，也可以被好好放在心里。",
          "keepsake": null
        },
        {
          "id": "c",
          "text": "捡起车票，为他写下一句“再见”",
          "hint": "象征性告别 / 建立边界",
          "replyLine": "我捡起这张票根，在背面写一句“再见”。",
          "pastReaction": "写了再见，就真的可以再见了吧？你把信投进信箱的时候，我心里“咔哒”响了一声。",
          "effects": {
            "happiness": 4,
            "vitality": 3,
            "insight": 6,
            "spiritDelta": 1
          },
          "outcome": "我把“再见”写在票根背面，投进站台尽头的信箱。咔哒一声轻响，像心里某道门终于不再漏风。",
          "keepsake": null
        }
      ]
    },
    {
      "id": "fr_e4",
      "title": "绷紧的心弦",
      "minLag": 2,
      "scene": "我听见头顶传来细微的嗡鸣——那是连接肉体与精神的“心弦”。因为落差太久，它绷得又直又亮，每动一下都带着疼。心室里浮出那具走了很远、却把心留在后面的影子。",
      "dialogues": [
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "现在的我……你走了好远，我追不上，心弦勒得生疼。"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "对不起，是我走得太快了。我现在回来接你，我们一起走。"
        },
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "我还能跟得上吗？我好像把力气都用在原地打转了。"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "不用一下子追上。我先回到你这一层，牵住你的手，一步一步来。"
        }
      ],
      "innerVoice": "肉体已经走远，精神还停在原地。现在，可以一起走了。",
      "choices": [
        {
          "id": "a",
          "text": "顺着心弦往上走，回到落后的那一层，对那个自己说“我带你一起”",
          "hint": "主动追赶 / 整合落后自我",
          "replyLine": "我回来了。别怕，从现在起我带你一起走。",
          "pastReaction": "我伸出手，你握得很紧。那根绷着的心弦，好像第一次不疼了。",
          "effects": {
            "happiness": 7,
            "vitality": 4,
            "insight": 8,
            "spiritDelta": 2
          },
          "outcome": "我逆着光一步步走上台阶，找到了那个被困在原地的自己。他犹豫着伸出手，我牢牢握住。心弦发出一声悠长的泛音，我们的脚步第一次对上了。",
          "keepsake": null
        },
        {
          "id": "b",
          "text": "闭上眼睛，把呼吸放进心弦的颤振里，慢慢放松它",
          "hint": "身心调节 / 缓慢松解",
          "replyLine": "先闭上眼睛，把呼吸放进弦里，我们一起慢慢松开它。",
          "pastReaction": "嗡鸣变成好听的泛音了……原来不是要更用力，是要松一点。",
          "effects": {
            "happiness": 6,
            "vitality": 5,
            "insight": 6,
            "spiritDelta": 2
          },
          "outcome": "我数着呼吸，一松，再一松。嗡鸣渐渐化成了柔和的和声，那根紧绷的线不再勒人，像一条被轻轻拨响的琴弦。",
          "keepsake": null
        },
        {
          "id": "c",
          "text": "把落后的自己抱进怀里，允许他哭一会儿",
          "hint": "承接情绪 / 接纳停滞",
          "replyLine": "过来，不用逞强了。想哭就哭一会儿，我陪着你。",
          "pastReaction": "我哭了一下……你别笑我。哭完好像愿意往前挪一步了。",
          "effects": {
            "happiness": 6,
            "vitality": 3,
            "insight": 7,
            "spiritDelta": 2
          },
          "outcome": "我什么大道理都没讲，只是抱着那个发抖的、不肯长大的自己。眼泪把心弦打湿了一小段，却在风里慢慢折射出光。他愿意往前挪一步了。",
          "keepsake": null
        }
      ]
    },
    {
      "id": "fr_e5",
      "title": "和“落后的自己”对话",
      "minLag": 2,
      "scene": "蒲团对面坐着一个和我长得一样、却明显疲惫的人。他穿着我某一年最不想记起的衣服，低声说：“你们都在往上走，只有我，还留在那天。”",
      "dialogues": [
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "你们都在往上走，只有我还留在那一天。我是不是拖累你了？"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "你从来不是我的累赘。没有你，我走不到今天。"
        },
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "真的吗？可我总觉得，自己就是你最不想提起的那部分。"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "你是我留下的一部分。我想带你一起看看上面的灯，慢慢走，不赶时间。"
        }
      ],
      "innerVoice": "我不需要被拖走，我只想被看见。",
      "choices": [
        {
          "id": "a",
          "text": "认真看着他的眼睛说：“你不是我的累赘，你是帮我留下来的那部分。”",
          "hint": "接纳阴影 / 收回投射",
          "replyLine": "看着我。你不是拖累，是帮我留下来的那部分。",
          "pastReaction": "我愣住了……原来我不是被丢下的，是被带着的。",
          "effects": {
            "happiness": 6,
            "vitality": 3,
            "insight": 8,
            "spiritDelta": 2
          },
          "outcome": "他愣住了，眼眶慢慢红了。我把他拉起来，一起走到窗边。原来所谓成长，不是丢掉过去的自己，而是终于有能力带上他。",
          "keepsake": null
        },
        {
          "id": "b",
          "text": "问他：“你想去哪里？我现在陪你走一段。”",
          "hint": "尊重节奏 / 赋予力量",
          "replyLine": "你想去哪儿？我现在就陪你走一段。",
          "pastReaction": "我想去那盏最亮的灯那里……可以走慢一点吗？",
          "effects": {
            "happiness": 5,
            "vitality": 4,
            "insight": 7,
            "spiritDelta": 2
          },
          "outcome": "他想了很久，指了指上面某一层的灯光。我们一起走上楼梯，不赶时间。到门口时，他的脚步比我记忆中轻了很多。",
          "keepsake": null
        },
        {
          "id": "c",
          "text": "对他说：“从今天起，我可以偶尔停下来等你。”",
          "hint": "长期承诺 / 调整节奏",
          "replyLine": "以后我可能还会走快，但我答应你，偶尔会停下来等你。",
          "pastReaction": "那你可要说话算话。我就靠这一句话，慢慢往前走了。",
          "effects": {
            "happiness": 5,
            "vitality": 4,
            "insight": 6,
            "spiritDelta": 1
          },
          "outcome": "他点点头，像终于放下一个一直攥着的秘密。我没有保证永远不再走快，但我答应他：走快的时候，也会记得回头。",
          "keepsake": null
        }
      ]
    },
    {
      "id": "fr_e6",
      "title": "放下执念的小盒子",
      "minLag": 1,
      "scene": "心室中央的木桌上摆着一个小盒子，里面装着这些年我反复回想的一句话、一个眼神、一次没做好的选择。盒子不大，却沉得像块石头。",
      "dialogues": [
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "这个盒子越来越沉了……里面装的，都是我们反复想起来的那些事。"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "我今天可以打开看看吗？不一定要丢掉，先看看里面是什么。"
        },
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "有些是我做错的，有些是别人对我说过的话。我怕一打开，又回到那天。"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "我陪你一件一件看。能放下的就留在这里，放不下的先抱一会儿也没关系。"
        }
      ],
      "innerVoice": "我不必原谅所有事，但可以不必每天都背着它。",
      "choices": [
        {
          "id": "a",
          "text": "打开盒子，把里面的东西一件件说出来，然后合上盖，留在心室",
          "hint": "叙事外化 / 把执念留在当下",
          "replyLine": "来，一件一件说，说完我们把盒子合上，留在这儿。",
          "pastReaction": "说完了最后一句，盒子好像轻了好多。它还在，但不再压着我们了。",
          "effects": {
            "happiness": 5,
            "vitality": 4,
            "insight": 7,
            "spiritDelta": 2
          },
          "outcome": "我说完最后一句，把盒子轻轻推回桌角。它还在，却不再压在我身上。走出去时，我觉得自己轻了一些。",
          "keepsake": null
        },
        {
          "id": "b",
          "text": "只挑出最沉的那一件，认真看清它教会了你什么",
          "hint": "认知重构 / 提取意义",
          "replyLine": "最沉的那件我拿出来看看。它到底教会了我们什么？",
          "pastReaction": "它原来不是判决书，是张地图，标着“下次可以走这边”。看清就没那么沉了。",
          "effects": {
            "happiness": 5,
            "vitality": 3,
            "insight": 8,
            "spiritDelta": 1
          },
          "outcome": "我发现那个错误不是判决书，而是一张地图，标着“下次可以走这边”。看清之后，石头好像没那么沉了。",
          "keepsake": null
        },
        {
          "id": "c",
          "text": "把盒子抱在怀里，允许自己现在还放不下",
          "hint": "接纳暂时放不下 / 不强迫自己",
          "replyLine": "先不想开也没关系。想放不下，就让我抱着它一会儿吧。",
          "pastReaction": "你没逼我放下，我心里反而松了一小格。也许被允许的执念，才会慢慢变轻。",
          "effects": {
            "happiness": 4,
            "vitality": 4,
            "insight": 5,
            "spiritDelta": 1
          },
          "outcome": "我没有逼自己“必须想开”。承认“我还放不下”，反而让心里松了一小格。被允许的执念，才有机会慢慢变轻。",
          "keepsake": null
        }
      ]
    },
    {
      "id": "fr_e7",
      "title": "感恩的三件小事",
      "minLag": 0,
      "scene": "心室的墙上亮起三块空白的小画框，柔和的烛光在边缘跳动。一个声音说：不必找惊天动地的大事，只要今天真实发生过的小事。",
      "dialogues": [
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "墙上空着三块小画框……我们写点什么呢？要很大的事吗？"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "不用大事。今天真实发生过的三件小事就行。"
        },
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "今天好像挺普通的……热汤、朋友的电话，还有我们坚持起床了。"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "这些就很好。把它们放进画框里，让这一点点暖留下来。"
        }
      ],
      "innerVoice": "幸福不是等到一切变好才开始，它常常藏在已经发生的小事里。",
      "choices": [
        {
          "id": "a",
          "text": "写下：今天喝到的一口热汤、朋友的一通电话、自己坚持起床",
          "hint": "日常觉察 / 细数小确幸",
          "replyLine": "第一件，喝到一口热汤。第二件，朋友来过电话。第三件，我们今天按时起床了。",
          "pastReaction": "原来被生活善待的证据，一直都散在脚边呀。",
          "effects": {
            "happiness": 6,
            "vitality": 3,
            "insight": 5,
            "spiritDelta": 1
          },
          "outcome": "三幅小画亮起来，都很寻常，却让我的心软了一下。原来被生活善待的证据，一直都散落在脚边。",
          "keepsake": null
        },
        {
          "id": "b",
          "text": "写下：一场难熬的经历里，自己仍有被爱的瞬间",
          "hint": "创伤后发现意义 / 感恩而不失真实",
          "replyLine": "我写难熬的那件事，也写旁边那一点被爱的光。",
          "pastReaction": "你没有把苦说成甜，只是在苦旁边给光留了位置。两个都是真的，真好。",
          "effects": {
            "happiness": 5,
            "vitality": 2,
            "insight": 7,
            "spiritDelta": 1
          },
          "outcome": "我没有美化痛苦，只是在痛苦旁边，为那一点光留了位置。两个都真实，而光让接下来的路好走了一点。",
          "keepsake": null
        },
        {
          "id": "c",
          "text": "只写一件：此刻我还愿意走进这间屋子，为自己停一停",
          "hint": "自我肯定 / 感恩自己",
          "replyLine": "我只写一件：此刻我愿意进来，为自己停一停。",
          "pastReaction": "画框里出现的是我们自己的背影。谢谢你，还没有放弃我。",
          "effects": {
            "happiness": 6,
            "vitality": 4,
            "insight": 6,
            "spiritDelta": 1
          },
          "outcome": "画框里浮现出我自己的背影。我看了很久，第一次认真对自己说：谢谢我，还没有放弃我。",
          "keepsake": null
        }
      ]
    },
    {
      "id": "fr_e8",
      "title": "同频的钟摆",
      "minLag": 0,
      "scene": "心室深处传来一只古老座钟的声音，钟摆一下一下，像肉体与精神两颗心的节奏。起初它们各走各的，一个太快，一个太慢。",
      "dialogues": [
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "你听，钟摆一个快一个慢……像不像我们？"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "像。我以前总想逼你跟上，越快越好。"
        },
        {
          "speaker": "past",
          "name": "那时的我",
          "text": "我追得很喘。其实慢一点也可以吧？"
        },
        {
          "speaker": "present",
          "name": "现在的我",
          "text": "可以。不用完全一样，听见彼此的节拍就够了。我们一起把呼吸放慢。"
        }
      ],
      "innerVoice": "不必完全一样，只要愿意听见彼此的节拍。",
      "choices": [
        {
          "id": "a",
          "text": "闭上眼，把自己的呼吸放慢，去等那一声稍慢的心跳",
          "hint": "身心同步 / 节奏匹配",
          "replyLine": "我放慢呼吸，等一等你。我们一起。",
          "pastReaction": "两个声音慢慢叠在一起了……像两滴水，汇成一片湖。",
          "effects": {
            "happiness": 6,
            "vitality": 5,
            "insight": 6,
            "spiritDelta": 2
          },
          "outcome": "慢慢地，两个声音重叠在一起，像两滴水汇成一片湖。我睁开眼，觉得身体和心终于站在了同一个地方。",
          "keepsake": null
        },
        {
          "id": "b",
          "text": "把手放在心口，跟两只钟摆轻轻打了招呼",
          "hint": "身体连接 / 正念触觉",
          "replyLine": "我把手放在心口，跟它们打个招呼：辛苦了，今晚慢慢走。",
          "pastReaction": "掌心暖暖的，心跳一下就稳了。原来安定就这么简单。",
          "effects": {
            "happiness": 4,
            "vitality": 5,
            "insight": 4,
            "spiritDelta": 1
          },
          "outcome": "掌心的温度透过衣服传进去，心跳渐渐稳了下来。原来安定不需要什么法术，一只手、一口呼吸就够了。",
          "keepsake": null
        },
        {
          "id": "c",
          "text": "任由它们各自摆动，笑一笑说“慢慢来吧”",
          "hint": "接纳不同步 / 不焦虑",
          "replyLine": "那就先各自摆着吧，慢慢来，不催你们了。",
          "pastReaction": "你先不催了，它们反而自己靠近了……真奇怪呀。",
          "effects": {
            "happiness": 5,
            "vitality": 3,
            "insight": 5,
            "spiritDelta": 1
          },
          "outcome": "我没有强求它们立刻合拍，只是坐了一会儿。奇的是，当心不再催促，两只钟摆反而自己靠近了。",
          "keepsake": null
        }
      ]
    }
  ],
  "endings": [
    {
      "id": "ending_oneness",
      "title": "身心合一 · 星穹回响",
      "badge": "🌟",
      "tagline": "肉体抵达塔顶，精神也终于并肩。",
      "summary": "你没有把任何一个自己落在身后。那些绕过的弯路、停下的脚步，最终都化成了同一束光，照亮塔顶的星穹。",
      "epilogue": "你站在星穹之下，听见身体与心灵以同一个频率呼吸。塔的每一层都亮着灯，从童年的蜡笔到暮年的长明灯，没有一段被白白度过。幸福不是没有遗憾，而是你有能力带着它们一起往前走。你把手里的小灯轻轻留给后来的人：愿你也走得慢一点，等一等你自己的心。",
      "criteria": {
        "minHappiness": 85,
        "maxHappiness": 100,
        "maxLag": 0,
        "minLag": 0,
        "minInsight": 80,
        "minVitality": 50,
        "priority": 100
      }
    },
    {
      "id": "ending_catchup",
      "title": "迟到的追赶 · 心弦微光",
      "badge": "🌙",
      "tagline": "身体走到了很远的地方，心还在某层楼梯上喘着气。",
      "summary": "你扛起了岁月给的一切，却把一部分自己留在了半路。可只要愿意回头，那根绷紧的心弦，仍会为你亮起回家的光。",
      "epilogue": "塔顶的星穹很美，你的影子却被一根细长的心弦牵向下方。你终于停下来，听见那根弦上传来一个熟悉的声音——是某个还留在旧楼层里的自己，在轻轻说“我也想到上面看看”。你没有责怪他走得太慢，只是转过身，一级一级往下走。重逢那一刻，心弦不再发疼，而是像琴弦一样，被风拨出温柔的一声。迟到的追赶，依然是追赶；只要还愿意牵起自己的手，塔的每一层灯，都会为你亮着。",
      "criteria": {
        "minHappiness": 35,
        "maxHappiness": 100,
        "maxLag": 6,
        "minLag": 2,
        "minInsight": 20,
        "minVitality": 20,
        "priority": 95
      }
    },
    {
      "id": "ending_gilded",
      "title": "鎏金岁月 · 从容丰盈",
      "badge": "🍂",
      "tagline": "不必完美，你已经学会了与自己温和相处。",
      "summary": "你在鎏金书房里坐下，把经历过的四季一页页读过。内心温暖，脚步踏实，偶有遗憾，却不再与自己为敌。",
      "epilogue": "晚秋的阳光透过窗棂，在木地板上铺成一方暖金。你沏一壶茶，翻看那些写满字迹的旧页，笑纹落在眼角。你当然也有没能实现的愿望、来不及说的话，但它们不再扎人，而是成了故事里的折痕。你学会了对年轻的自己说“没关系”，也学会了对身边的人说“我在”。丰盈不是拥有得多，而是终于能安心地享用已经拥有的。",
      "criteria": {
        "minHappiness": 78,
        "maxHappiness": 100,
        "maxLag": 1,
        "minLag": 0,
        "minInsight": 40,
        "minVitality": 40,
        "priority": 90
      }
    },
    {
      "id": "ending_seeker",
      "title": "静观之塔 · 清醒的旅人",
      "badge": "🔭",
      "tagline": "风雨没有让你更快乐，却让你更看得清。",
      "summary": "你把苦乐都看成了风景，在迷雾里守住了自己的清醒。或许不够欢喜，却始终没有违背内心。",
      "epilogue": "你独自站在观台上，看雾气散开又聚拢。有人问你这一生值不值，你没有立刻回答，只是指了指塔下那些亮着的灯：每一盏都是你认真看见过的真相，每一次难过你都没有急着掩盖。快乐像潮水，来了又走；而觉察像灯塔，不喧哗，却一直亮着。清明的路往往安静，但你已经不再怕独行——你终于成了自己的同行者。",
      "criteria": {
        "minHappiness": 40,
        "maxHappiness": 77,
        "maxLag": 1,
        "minLag": 0,
        "minInsight": 95,
        "minVitality": 0,
        "priority": 85
      }
    },
    {
      "id": "ending_weary",
      "title": "负重而行 · 无声的勋章",
      "badge": "🕯️",
      "tagline": "你把笑声让给了别人，把重量留给了自己。",
      "summary": "你稳稳地走完了每一层，责任从未缺席。只是那盏照亮所有人的灯，很少照到你低头赶路的背影。",
      "epilogue": "塔的每一根柱子都记得你的手温。你扛过深夜的方案，扛过父母的体检单，扛过孩子安静的等待，也扛过那些“算了，我再忍忍”的时刻。你的心没有掉队，它只是走得很累，累到忘了向人讨要一句表扬。请把那枚无声的勋章摘下来，放在掌心看一看：它证明你可靠、坚韧、值得信任。但从今天起，也请让一盏灯只为你自己亮，哪怕只是一碗热汤、一夜好眠、一句“我今天不想那么懂事”。",
      "criteria": {
        "minHappiness": 0,
        "maxHappiness": 52,
        "maxLag": 1,
        "minLag": 0,
        "minInsight": 0,
        "minVitality": 0,
        "priority": 80
      }
    },
    {
      "id": "ending_dusk",
      "title": "暮色归途 · 与自己和解",
      "badge": "🌆",
      "tagline": "有些相遇迟到了，但暮色里仍有一盏灯等你。",
      "summary": "那些没被接住的情绪、没来得及告别的过去，让你走散了自己。走到暮色里，你终于愿意回头，轻轻叫一声自己的名字。",
      "epilogue": "夕阳把塔身染成柔软的橘色，你停在归途中间，不再是那个只顾抬头往上走的人。你想起很多年前，有个自己曾站在某个楼层，等着被听见、被理解、被允许哭一场。你走过去，坐在他身边，说：“对不起，让你等了这么久。现在，我们慢慢回家。”风从塔中央吹来，悬空心室的门还开着，里面有一盏不问你成就、只问你累不累的灯。和解不是把过去擦掉，而是愿意带着它，朝暮色尽头那一小片暖光，再走一步。",
      "criteria": {
        "minHappiness": 0,
        "maxHappiness": 60,
        "maxLag": 6,
        "minLag": 0,
        "minInsight": 0,
        "minVitality": 0,
        "priority": 75
      }
    },
    {
      "id": "ending_ember",
      "title": "微光行囊 · 未完待续",
      "badge": "✨",
      "tagline": "不必成为传说，你已经在自己的路上，亮过许多次。",
      "summary": "你像大多数人那样，有过真诚，也有过犹豫；有过高光，也有过遗憾。故事没有给出标准答案，但脚步还没停。",
      "epilogue": "塔顶的星穹缓缓旋转，你把这一路拾到的小东西放进包里：半截蜡笔、半张票根、几封没写完的信，还有那些说出来或没说出口的心里话。它们不惊心动魄，却都是你认真生活过的证据。也许还有楼层没来得及细细欣赏，也许还有些话没来得及说出口——没关系，人生从来不是一张必须满分的答卷。把灯留在手边，把下一步留给明天。微光虽小，照得见脚下一级台阶，就已经足够继续往前走了。",
      "criteria": {
        "minHappiness": 0,
        "maxHappiness": 100,
        "maxLag": 6,
        "minLag": 0,
        "minInsight": 0,
        "minVitality": 0,
        "priority": 0
      }
    }
  ]
};
