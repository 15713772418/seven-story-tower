/* ==========================================================================
 * 心塔七重 (The Seven-Story Tower) — 心理学叙事与剧本数据
 * 纯本地离线脚本：不使用 ES Module（无 import/export），file:// 直接可用。
 * 挂载至 window.TowerGame.STORY_DATA
 *
 * 数据契约（与 DESIGN.md 对齐）：
 *   meta, floors[7], floatingRoom, events{1..7 每层 3 个}, floatingRoomEvents, endings[7]
 *   effects: { happiness, vitality, insight, spiritDelta }
 *   spiritDelta ∈ {-1, 0, +1}（楼层事件）；悬空心室为 {+1, +2}
 *   endings.criteria 所有字段均为数字（未启用的一侧用饱和边界：0 / 100 / 6），
 *   引擎按 priority 从高到低匹配全部条件即可，无需处理 null。
 * ========================================================================== */
(function (global) {
  'use strict';

  var root = global.TowerGame = global.TowerGame || {};

  root.STORY_DATA = {
    /* ----------------------------------------------------------------------
     * 元信息
     * -------------------------------------------------------------------- */
    meta: {
      title: '心塔七重',
      titleEn: 'The Seven-Story Tower',
      version: '1.0.0',
      tagline: '肉体丈量岁月，精神决定回响。',
      description:
        '一座七层的心之塔，从童年走到暮年。每一次选择，都在肉体与精神之间拉出一条心弦；走进中央悬空心室，倾听落后的那个自己，让身心重新相逢。',
      statNames: {
        happiness: '幸福感',
        vitality: '生命力',
        insight: '觉察力'
      },
      spiritNote: '精神楼层由选择累积，正常范围为 1..当前肉体楼层；lag = 肉体楼层 - 精神楼层，范围 0..6。'
    },

    /* ----------------------------------------------------------------------
     * 七层人生之塔
     * -------------------------------------------------------------------- */
    floors: [
      {
        floor: 1,
        id: 'f1',
        name: '童年·启蒙之庭',
        stage: '童年',
        subtitle: '第一级台阶，是第一次看见世界',
        psychologyTheme: '安全感与好奇心 · 在无条件的爱里学会信任',
        palette: { wall: '#FFF4DF', accent: '#F2A03D', glow: '#FFE29A' },
        description:
          '塔底铺着软软的阳光，墙角有半截蜡笔和没拼完的积木。这里保存着一个人最初相信世界的方式——那些被接住的眼泪、被夸赞的涂鸦，成了日后穿越风雨的底气。'
      },
      {
        floor: 2,
        id: 'f2',
        name: '少年·破茧回廊',
        stage: '少年',
        subtitle: '走廊很长，回声里有别人的目光',
        psychologyTheme: '自我同一性 vs 角色混乱 · 在同伴与期待之间认出自己',
        palette: { wall: '#FDEAE4', accent: '#E4685B', glow: '#FFC9BB' },
        description:
          '一扇扇教室门向两侧退去，风从走廊尽头吹来，带着粉笔灰和广播站的老歌。少年在这里第一次练习说“不”，第一次听见自己心里不同于人群的声音。'
      },
      {
        floor: 3,
        id: 'f3',
        name: '青年·逐风露台',
        stage: '青年',
        subtitle: '风很大，远方第一次近在眼前',
        psychologyTheme: '亲密与孤独 · 在理想与现实的碰撞中确认自己的方向',
        palette: { wall: '#E6F4FB', accent: '#4A9FD4', glow: '#C4EBFF' },
        description:
          '露台没有围墙，晾衣绳上挂着一张张车票和未寄出的明信片。青年在这里第一次远行，也第一次发现：自由并不等于不害怕，而是害怕时仍愿意迈出一步。'
      },
      {
        floor: 4,
        id: 'f4',
        name: '壮年·承重之殿',
        stage: '壮年',
        subtitle: '梁柱最粗的地方，放着他人的重量',
        psychologyTheme: '责任与边界 · 在承重中不弄丢自己',
        palette: { wall: '#F0E9DA', accent: '#8B6B45', glow: '#FFD99C' },
        description:
          '宽阔的石柱撑起整座塔，柱面上刻着加班夜的钟点、体检单上的箭头和孩子的身高线。这里教会人担当，也提醒人：承重不是把自己压碎，而是学会在爱里留一扇门。'
      },
      {
        floor: 5,
        id: 'f5',
        name: '中年·迷雾观台',
        stage: '中年',
        subtitle: '雾起时，才看清哪些光值得追',
        psychologyTheme: '价值重估与哀悼 · 承认失去，重新选择什么最珍贵',
        palette: { wall: '#E9EBF1', accent: '#7B84A6', glow: '#C8D3EF' },
        description:
          '观台常年笼着一层薄雾，远处灯火明明灭灭。人到此处，开始送别一些人、放下一些执念，也在雾里第一次认真问自己：如果不为证明什么，我还想怎样活。'
      },
      {
        floor: 6,
        id: 'f6',
        name: '晚秋·鎏金书房',
        stage: '晚秋',
        subtitle: '金黄的树影落满书页，故事开始沉淀',
        psychologyTheme: '自我整合与传承 · 接纳不完美的一生，把光递给后来的人',
        palette: { wall: '#F7E8CD', accent: '#C58A36', glow: '#FFE7AE' },
        description:
          '书房里全是旧纸、银杏和茶香，书架上摆着写了一半的日记与没寄出的信。晚秋不催人赶路，它只邀请你坐下来，把散落的岁月一页页读回自己身上。'
      },
      {
        floor: 7,
        id: 'f7',
        name: '暮年·星穹之顶',
        stage: '暮年',
        subtitle: '离星星最近的房间，用来安放一生',
        psychologyTheme: '自我超越与圆满 · 与自己和世界温柔和解',
        palette: { wall: '#232946', accent: '#F0C46A', glow: '#9FC4FF' },
        description:
          '塔顶没有屋顶，只有缓缓转动的星穹和一张面朝夜空的旧藤椅。走到这里的人不再需要向谁证明什么，只需要回望来路，轻轻说一声：这一生，我认真活过。'
      }
    ],

    /* ----------------------------------------------------------------------
     * 中央悬空心室
     * -------------------------------------------------------------------- */
    floatingRoom: {
      name: '中央悬空心室',
      subtitle: '塔心有一间不随层数升高的房间',
      description:
        '它悬在塔的正中央，不在任何一层，却离每一层都最近。当肉体走得太快、精神还留在原地，心弦就会被绷成一道细亮的光。推门进来，呼吸放慢，听落后的那个自己把话说完——不必追赶完美，只需重新并肩。',
      ambientQuotes: [
        '慢一点也没关系，精神的路从来不按楼层计算。',
        '你不需要追上任何人，只需要回到自己身边。',
        '那些没被好好接住的情绪，今天可以在这里重新被抱一抱。',
        '肉体会记得岁月，精神只记得被真诚对待的瞬间。',
        '过去的你已经在当时尽了力，不必用现在的眼光去责怪他。',
        '心弦绷得太紧时，不是要更用力，而是要学会松一分。',
        '允许自己残缺，圆满才有地方落座。',
        '每一层楼都留下了一盏灯，回头时，它们都还亮着。'
      ]
    },

    /* ----------------------------------------------------------------------
     * 七层人生事件（每层 3 个，共 21 个，每个 3 选项）
     * 选项原型：a 真诚/倾听内心（+1 精神）· b 务实/折中（0 精神）· c 逃避/压抑（-1 精神）
     * -------------------------------------------------------------------- */
    events: {
      /* ============================ 1F 童年 ============================ */
      1: [
        {
          id: 'f1_e1',
          floor: 1,
          title: '被遗忘的蜡笔盒',
          scene:
            '午后的光斜斜地落在旧木桌上，你翻出童年那盒蜡笔，蜡笔头断了大半，纸上还留着没画完的太阳和歪歪扭扭的小房子。妈妈在门外喊你收好玩具，说该写作业了。',
          innerVoice: '那时候的涂鸦不值钱，可它是我第一次对世界发声。',
          choices: [
            {
              id: 'a',
              text: '把太阳画完，管它像不像圆',
              hint: '顺从内心 / 保护创造力',
              effects: { happiness: 3, vitality: 2, insight: 6, spiritDelta: 1 },
              outcome:
                '你补齐了最后一圈光芒，纸上的太阳笨拙却亮得认真。原来热爱不需要被批准，它只需要被允许存在。',
              keepsake: {
                id: 'k_f1_crayon',
                name: '半截彩虹蜡笔',
                icon: '🖍️',
                floor: 1,
                desc: '一截被认真握过的蜡笔，提醒你：创造力和年纪无关。'
              }
            },
            {
              id: 'b',
              text: '把蜡笔一根根收进盒子，摆得整整齐齐',
              hint: '顺应规则 / 学会照顾环境',
              effects: { happiness: 2, vitality: 4, insight: 1, spiritDelta: 0 },
              outcome:
                '你把童年收得妥妥帖帖，桌面干净了，心里却有一小块地方没来得及落笔。',
              keepsake: null
            },
            {
              id: 'c',
              text: '嫌它们幼稚，把盒子塞进柜子最深处',
              hint: '急着长大 / 否定过去',
              effects: { happiness: -3, vitality: -1, insight: 1, spiritDelta: -1 },
              outcome:
                '盒子被推进黑暗里，你告诉自己“小孩子的东西而已”。可那个没画完的太阳，在很多年后还会偶尔照进梦里。',
              keepsake: null
            }
          ]
        },
        {
          id: 'f1_e2',
          floor: 1,
          title: '雨天窗台上的纸船',
          scene:
            '一场雨困住了放学后的你，窗玻璃上爬满水痕。你把作业本撕下一页折成纸船，放在窗台上假装它要出海远航。雨声很大，屋里只有你和一艘摇摇晃晃的小船。',
          innerVoice: '我不是不想听话，我只是想知道，世界能不能大一点。',
          choices: [
            {
              id: 'a',
              text: '给纸船画一面傻乎乎的海盗旗，让它启航',
              hint: '拥抱好奇心 / 允许失败的游戏',
              effects: { happiness: 3, vitality: 2, insight: 7, spiritDelta: 1 },
              outcome:
                '纸船顶着雨点“出海”了，虽然三秒后就湿透沉没，可你笑得前仰后合。那是你第一次觉得，失败也可以这么好玩。',
              keepsake: {
                id: 'k_f1_rainwindow',
                name: '雨窗标本',
                icon: '🪟',
                floor: 1,
                desc: '玻璃上的一小片雨痕，封存着对世界最早的好奇。'
              }
            },
            {
              id: 'b',
              text: '把纸船摆在窗边，然后乖乖去写作业',
              hint: '延迟满足 / 完成任务',
              effects: { happiness: 1, vitality: 5, insight: 1, spiritDelta: 0 },
              outcome:
                '作业按时写完，纸船安静地飘在窗台。你学会了克制，也在悄悄打量：如果当时让它“出海”，会怎样呢？',
              keepsake: null
            },
            {
              id: 'c',
              text: '嫌自己贪玩，把纸船揉成一团扔进垃圾桶',
              hint: '过度自责 / 压抑天性',
              effects: { happiness: -4, vitality: -2, insight: 0, spiritDelta: -1 },
              outcome:
                '纸团精准地落进桶里，你拍拍手上的纸屑，像拍掉一个不该有的念头。可好奇心的火苗，被你自己盖住了一半。',
              keepsake: null
            }
          ]
        },
        {
          id: 'f1_e3',
          floor: 1,
          title: '摔破膝盖的放学路',
          scene:
            '放学路上你被石头绊了一跤，膝盖火辣辣地疼。周围同学都看过来，你咬着牙原地站起，手心全是土，眼眶却先红了。',
          innerVoice: '我可以哭吗？哭完是不是就没事了？',
          choices: [
            {
              id: 'a',
              text: '走到妈妈面前，张开手说“我有点疼”',
              hint: '表达脆弱 / 信任被照顾',
              effects: { happiness: 3, vitality: 3, insight: 6, spiritDelta: 1 },
              outcome:
                '妈妈蹲下来吹了吹你的膝盖，贴上创可贴，又笑着说“勇敢是疼了也还能走”。那晚你睡得很沉，因为知道示弱并不会让你失去爱。',
              keepsake: {
                id: 'k_f1_bandaid',
                name: '星星创可贴',
                icon: '🩹',
                floor: 1,
                desc: '上面画着一颗小星星，纪念第一次坦然说“我疼”。'
              }
            },
            {
              id: 'b',
              text: '拍拍裤子说“我没事”，自己走回家',
              hint: '强撑独立 / 早点长大',
              effects: { happiness: 2, vitality: 4, insight: 1, spiritDelta: 0 },
              outcome:
                '你一路走得很稳，向所有人都证明了自己不娇气。只是到了家，膝盖的疼和心里的委屈一起慢慢泛了上来。',
              keepsake: null
            },
            {
              id: 'c',
              text: '怪自己走路不看路，忍着眼泪不告诉任何人',
              hint: '压抑情绪 / 自我责备',
              effects: { happiness: -5, vitality: -3, insight: 1, spiritDelta: -1 },
              outcome:
                '你把眼泪憋了回去，也把“需要人陪”的念头锁了起来。那股疼没消失，只是沉到了更深的地方。',
              keepsake: null
            }
          ]
        }
      ],

      /* ============================ 2F 少年 ============================ */
      2: [
        {
          id: 'f2_e1',
          floor: 2,
          title: '被涂改的兴趣班报名表',
          scene:
            '新学期兴趣班报名表发下来，你在“漫画社”后面画了一颗小星星，同桌凑过来吹了声口哨，班主任却说这行“不稳定”。晚饭时爸爸把一张奥数班的宣传单压在桌角，说这才是正事。',
          innerVoice: '我还没试过，怎么就知道自己不可以呢？',
          choices: [
            {
              id: 'a',
              text: '交上写着漫画社的报名表，回家认真和爸爸谈一次',
              hint: '自我主张 / 温和而坚定',
              effects: { happiness: 3, vitality: -1, insight: 8, spiritDelta: 1 },
              outcome:
                '爸爸皱着眉听完你的理由，最后说“期末成绩别掉就行”。你得到了想要的开始，也第一次明白：坚持自己，可以不靠争吵。',
              keepsake: {
                id: 'k_f2_kite',
                name: '断线的风筝',
                icon: '🪁',
                floor: 2,
                desc: '飞得歪歪斜斜却不肯落下，像少年第一次说“我想试试”。'
              }
            },
            {
              id: 'b',
              text: '同时报两个班，漫画社和奥数轮着去',
              hint: '平衡期待 / 把选择往后拖',
              effects: { happiness: 3, vitality: 4, insight: 1, spiritDelta: 0 },
              outcome:
                '你奔波在两个教室之间，哪边都没落下太多，哪边也都没玩尽兴。你学会了折中，却还不太会说“我就要这个”。',
              keepsake: null
            },
            {
              id: 'c',
              text: '把漫画社划掉，改成爸爸期待的名字',
              hint: '顺从权威 / 隐藏热爱',
              effects: { happiness: -5, vitality: 1, insight: 1, spiritDelta: -1 },
              outcome:
                '交表的时候你低着头，像把什么亮亮的东西交了出去。爸爸很满意，可你每次路过漫画社的招贴，脚步都会慢半拍。',
              keepsake: null
            }
          ]
        },
        {
          id: 'f2_e2',
          floor: 2,
          title: '更衣室里的起哄',
          scene:
            '体育课后的更衣室又闷又吵，一个瘦小的男生因为动作慢被几个人起哄，笑声在瓷砖墙之间来回弹。那个男生低着头，手忙脚乱地套着衣服。',
          innerVoice: '如果现在不说话，我会不会变成和他们一样的人？',
          choices: [
            {
              id: 'a',
              text: '走过去递上毛巾，说“别催了，快点就好了”',
              hint: '为他人发声 / 道德勇气',
              effects: { happiness: 3, vitality: -2, insight: 7, spiritDelta: 1 },
              outcome:
                '起哄声小了一点，那个男生抬头看你，眼神里有一点被接住的惊讶。你心里也怦怦跳，但比沉默时轻松多了。',
              keepsake: null
            },
            {
              id: 'b',
              text: '装作没听见，迅速收拾东西离开',
              hint: '回避冲突 / 自保',
              effects: { happiness: 1, vitality: 4, insight: 1, spiritDelta: 0 },
              outcome:
                '你推门走进走廊，把喧闹关在身后。没人责怪你，可那声起哄像颗小石子，在良心上轻轻硌了一下。',
              keepsake: null
            },
            {
              id: 'c',
              text: '为了不被孤立，也跟着笑了两声',
              hint: '同伴压力 / 违心从众',
              effects: { happiness: -4, vitality: 1, insight: 1, spiritDelta: -1 },
              outcome:
                '你笑完就低下头系鞋带。融入人群只要两秒钟，可那两秒钟里，你离自己远了一点。',
              keepsake: null
            }
          ]
        },
        {
          id: 'f2_e3',
          floor: 2,
          title: '凌晨一点的收音机',
          scene:
            '台灯下的练习册还剩两页，窗外整条街都睡了。你偷偷拧开旧收音机，深夜节目里主持人正念着听众来信：有人烦恼成绩，有人烦恼“没人真正懂我”。',
          innerVoice: '原来那些说不出口的心事，不止我一个人有。',
          choices: [
            {
              id: 'a',
              text: '合上练习册，认真听完这期节目，写下自己的问题',
              hint: '自我觉察 / 给情绪一个出口',
              effects: { happiness: 2, vitality: -1, insight: 9, spiritDelta: 1 },
              outcome:
                '你把心事写在草稿纸背面，字迹很乱，心却慢慢安静下来。你第一次发现，把感受说出来，它就不会在身体里横冲直撞。',
              keepsake: {
                id: 'k_f2_radio',
                name: '深夜的收音机',
                icon: '🎧',
                floor: 2,
                desc: '凌晨一点的电波，陪很多少男少女熬过无人可说的夜。'
              }
            },
            {
              id: 'b',
              text: '听两首歌放松，然后硬撑着写完作业',
              hint: '先完成任务 / 自我调节',
              effects: { happiness: 3, vitality: 3, insight: 1, spiritDelta: 0 },
              outcome:
                '歌很温柔，作业也写完了，你早晨顶着黑眼圈去上学。疲惫里有一点点满足，但心里的闷，还是没来得及拆开看看。',
              keepsake: null
            },
            {
              id: 'c',
              text: '骂自己浪费时间，关掉收音机埋头刷题',
              hint: '苛责自己 / 拒绝放松',
              effects: { happiness: -5, vitality: -3, insight: 1, spiritDelta: -1 },
              outcome:
                '题目做完了，夜也很深了。你并没有变得更强，只是又教会了自己一件事：难过的时候，应该先完成任务，再装作没有情绪。',
              keepsake: null
            }
          ]
        }
      ],

      /* ============================ 3F 青年 ============================ */
      3: [
        {
          id: 'f3_e1',
          floor: 3,
          title: '月台上的两张车票',
          scene:
            '毕业那年，你攥着去往远方的车票，行李箱轮子咔哒咔哒地响。站台广播念着发车时间，手机里妈妈发来消息：“家里给你找的那份工作，还留着。”',
          innerVoice: '我害怕漂泊，可更怕一辈子都在想象另一种生活。',
          choices: [
            {
              id: 'a',
              text: '检票进站，去那座只在地图上见过的海边城市',
              hint: '奔赴理想 / 用行动回应好奇',
              effects: { happiness: 4, vitality: -2, insight: 7, spiritDelta: 1 },
              outcome:
                '火车开动时，窗外的田野一格一格向后退。你有些心慌，也有种从未有过的清醒：这一次，是你自己为自己出发。',
              keepsake: {
                id: 'k_f3_ticket',
                name: '站台票根',
                icon: '🎫',
                floor: 3,
                desc: '检票口撕下的半张票根，背面写着“去看看”。'
              }
            },
            {
              id: 'b',
              text: '先回家工作两年，攒点经验和钱再出发',
              hint: '务实的延迟 / 保留选择',
              effects: { happiness: 2, vitality: 5, insight: 1, spiritDelta: 0 },
              outcome:
                '你没有走成，但也不算放弃。两年里你学会了存钱、报销和应付饭局，也把那张去远方的车票，小心夹进了笔记本。',
              keepsake: null
            },
            {
              id: 'c',
              text: '退掉车票，按家人的安排去上班',
              hint: '顺从安排 / 压抑渴望',
              effects: { happiness: -5, vitality: 3, insight: 1, spiritDelta: -1 },
              outcome:
                '你退完票，在站台长椅上坐了一会儿。风从隧道口吹过来，带着远方的味道。你把那份向往按下去，告诉自己“安稳就是幸福”。',
              keepsake: null
            }
          ]
        },
        {
          id: 'f3_e2',
          floor: 3,
          title: '第一封拒信',
          scene:
            '邮箱里躺着第一封拒信，措辞客气得像一杯凉掉的白开水。你为这次面试准备了三个通宵，手机屏幕上还亮着面试官那句“期待有机会再合作”。',
          innerVoice: '被拒绝的是这次尝试，还是整个我？',
          choices: [
            {
              id: 'a',
              text: '把拒信打印出来，叠成一架纸飞机从露台放飞',
              hint: '情绪转化 / 不把失败等同自我',
              effects: { happiness: 3, vitality: 2, insight: 8, spiritDelta: 1 },
              outcome:
                '纸飞机在空中划了一道歪歪扭扭的弧线，落在楼下花坛里。你看着它笑了一下，回屋打开了下一个页面：这次，我想做得更像我一点。',
              keepsake: {
                id: 'k_f3_reject',
                name: '折成纸飞机的拒信',
                icon: '📨',
                floor: 3,
                desc: '被折叠过的失望，边缘还留着重新飞翔的折痕。'
              }
            },
            {
              id: 'b',
              text: '把拒信收好，复盘自己的不足，继续投下一家',
              hint: '建设性复盘 / 越挫越勇',
              effects: { happiness: 2, vitality: 4, insight: 2, spiritDelta: 0 },
              outcome:
                '你列了满满一页复盘笔记，第二天就又投出了五份简历。你越来越坚韧，只是偶尔会忘记，跌倒后也需要给自己贴一张创可贴。',
              keepsake: null
            },
            {
              id: 'c',
              text: '盯着拒信反复看，觉得自己什么都做不好',
              hint: '过度反刍 / 自我否定',
              effects: { happiness: -5, vitality: -4, insight: 2, spiritDelta: -1 },
              outcome:
                '那句客套的“期待再合作”被你读出了很多层否定。那一夜你翻来覆去，心里的那个青年，悄悄留在了失败发生的那天。',
              keepsake: null
            }
          ]
        },
        {
          id: 'f3_e3',
          floor: 3,
          title: '雨夜合租屋的泡面',
          scene:
            '加班回到合租屋已经快十一点，雨把窗户敲得噼啪响。室友的门缝里透出光，你端着刚泡好的面站在客厅，忽然听见里面传来压低的抽泣声。',
          innerVoice: '我们都假装很坚强，又都在夜里偷偷想被问一句“你还好吗”。',
          choices: [
            {
              id: 'a',
              text: '敲敲门，把面分成两碗，问一句“要不要一起吃点”',
              hint: '主动靠近 / 建立连接',
              effects: { happiness: 3, vitality: -1, insight: 6, spiritDelta: 1 },
              outcome:
                '室友红着眼睛开门，后来你们坐在阳台边吃面边聊到凌晨。原来陪伴不需要多会安慰人，一碗热汤和一句“我在”，就够撑过下雨的夜晚。',
              keepsake: null
            },
            {
              id: 'b',
              text: '把面端进自己房间，装作没听见',
              hint: '尊重边界 / 回避亲密',
              effects: { happiness: 1, vitality: 3, insight: 1, spiritDelta: 0 },
              outcome:
                '你关上门，安静地吃完了自己的晚餐。雨声隔着门板闷闷的，你告诉自己“别多管闲事”，却隐约觉得那晚的面不太香。',
              keepsake: null
            },
            {
              id: 'c',
              text: '在客厅刷手机，把耳机音量开到最大',
              hint: '用喧闹隔离情绪',
              effects: { happiness: -3, vitality: -1, insight: 0, spiritDelta: -1 },
              outcome:
                '世界被音乐填满了，你也不用去面对那阵哭声。只是有些夜晚，越热闹的耳机，越衬得人孤单。',
              keepsake: null
            }
          ]
        }
      ],

      /* ============================ 4F 壮年 ============================ */
      4: [
        {
          id: 'f4_e1',
          floor: 4,
          title: '凌晨两点的办公桌',
          scene:
            '办公室只剩你桌上的一盏灯，方案改到第七版，手机屏幕亮着：家里问今晚还回不回来吃饭。窗外城市安静闪烁，你的肩膀已经酸得抬不起来。',
          innerVoice: '我的努力很重要，可我的身体和家人，是不是也在被需要着？',
          choices: [
            {
              id: 'a',
              text: '保存文件，关掉电脑，回家吃那碗留着的汤',
              hint: '设立边界 / 照顾自己',
              effects: { happiness: 4, vitality: 6, insight: 6, spiritDelta: 1 },
              outcome:
                '你推开家门时，汤还温着。爱人没多说什么，只是把拖鞋摆过来。第二天你思路反而更清楚，早上的两小时就改完了剩下的方案。',
              keepsake: {
                id: 'k_f4_key',
                name: '回家的钥匙',
                icon: '🗝️',
                floor: 4,
                desc: '普通的一把钥匙，却曾帮你把疲惫和门外的世界隔开。'
              }
            },
            {
              id: 'b',
              text: '再改一版，把方案做漂亮再走',
              hint: '责任感 / 追求卓越',
              effects: { happiness: 1, vitality: -3, insight: 2, spiritDelta: 0 },
              outcome:
                '方案终于漂亮了，你凌晨四点到家，蹑手蹑脚地洗漱。项目拿到了表扬，你也确实感到骄傲，只是头顶的灯一亮起，就有点发怵。',
              keepsake: null
            },
            {
              id: 'c',
              text: '心里委屈却不敢说，一边熬一边抱怨自己命苦',
              hint: '压抑不满 / 被动承受',
              effects: { happiness: -6, vitality: -5, insight: 1, spiritDelta: -1 },
              outcome:
                '你把手指敲得噼啪响，眼眶有点热，又觉得为这点事哭太矫情。身体在扛，心里却在悄悄退场——精神留在了那盏灯下。',
              keepsake: null
            }
          ]
        },
        {
          id: 'f4_e2',
          floor: 4,
          title: '体检单上的箭头',
          scene:
            '父母的体检报告上有两个浅浅的箭头，医生说“不算严重，但需要复查”。他们在电话那头笑呵呵地说“小毛病，不用管”，你却听出了他们声音里藏着的紧张。',
          innerVoice: '我能替他们扛住疾病吗？还是只能替他们扛住害怕？',
          choices: [
            {
              id: 'a',
              text: '请半天假，陪他们去医院复查，全程站在旁边听医生讲',
              hint: '陪伴与在场 / 把时间给重要的人',
              effects: { happiness: 3, vitality: -2, insight: 7, spiritDelta: 1 },
              outcome:
                '候诊时父亲有些不耐烦，却在你递上温水时安静下来。回家路上，他们开始跟你聊以前从没提过的年轻往事，那一刻，你们之间像多了点什么。',
              keepsake: null
            },
            {
              id: 'b',
              text: '出钱把检查约到最好的医院，再请个护工',
              hint: '用资源解决 / 用承担替代陪伴',
              effects: { happiness: 2, vitality: 4, insight: 1, spiritDelta: 0 },
              outcome:
                '流程安排得很妥当，父母在电话里夸你想得周到。可他们真正想说的那句“有点怕”，在专业又周到的照料里没找到落脚的地方。',
              keepsake: null
            },
            {
              id: 'c',
              text: '催他们赶紧去检查，之后就不敢再多问',
              hint: '焦虑回避 / 假装没事',
              effects: { happiness: -4, vitality: -1, insight: 1, spiritDelta: -1 },
              outcome:
                '你挂掉电话，用工作把担心糊了起来。你不是不爱他们，只是太怕面对失去的可能，于是把关心停在了一通匆匆的电话里。',
              keepsake: null
            }
          ]
        },
        {
          id: 'f4_e3',
          floor: 4,
          title: '孩子等了一周的亲子活动',
          scene:
            '孩子期待了一周的亲子活动，偏偏和季度总结会撞在同一个下午。老师在群里发来提醒消息，孩子的画桌上摊着一张画：三个手拉手的小人，其中最高的那个空着脸，还没画上表情。',
          innerVoice: '我在为谁活得如此用力？那个等我出现的孩子，也在等我看见他。',
          choices: [
            {
              id: 'a',
              text: '和同事换班去参加活动，晚上再补总结',
              hint: '把爱放进日程 / 优先级排序',
              effects: { happiness: 4, vitality: -1, insight: 7, spiritDelta: 1 },
              outcome:
                '你赶到时，孩子正好在门口张望，看见你那一刻眼睛一下子亮了。回家后他把那张画塞给你，最高的那个小人脸上，被郑重地画了一个大大的笑。',
              keepsake: {
                id: 'k_f4_photo',
                name: '拍糊的全家福',
                icon: '📷',
                floor: 4,
                desc: '相片有点糊，三个人的笑却清清楚楚。'
              }
            },
            {
              id: 'b',
              text: '把活动交给爱人，自己专心开会',
              hint: '分工合作 / 承担角色',
              effects: { happiness: 1, vitality: 4, insight: 1, spiritDelta: 0 },
              outcome:
                '会议开得很顺利，爱人发来活动照片，孩子笑得也开心。你松了口气，只是晚上孩子问“爸爸明天能不能来”时，你一时不知道怎么回答。',
              keepsake: null
            },
            {
              id: 'c',
              text: '答应孩子一定会去，却又被工作拖到活动结束',
              hint: '失信 / 回避冲突',
              effects: { happiness: -6, vitality: -3, insight: 1, spiritDelta: -1 },
              outcome:
                '你回到家时，画已经被收进了书包。孩子说“没关系”，可那两个字说得太乖了。你抱着他，心里那根属于“父亲”的弦，轻轻松了一格。',
              keepsake: null
            }
          ]
        }
      ],

      /* ============================ 5F 中年 ============================ */
      5: [
        {
          id: 'f5_e1',
          floor: 5,
          title: '写着“定期复查”的报告',
          scene:
            '自己的体检报告第一次出现了需要“定期复查”的字样。医生语气平静，你却在医院大厅坐了很久，看着人来人往，突然意识到，这副一直很听话的身体，也会累。',
          innerVoice: '我一直照顾着所有人，什么时候能把“我自己”也排进日程？',
          choices: [
            {
              id: 'a',
              text: '从今天起早睡半小时，把复查认真记进日历',
              hint: '自我关怀 / 与身体合作',
              effects: { happiness: 3, vitality: 8, insight: 6, spiritDelta: 1 },
              outcome:
                '你开始每天散步二十分钟，推掉了一些可去可不去的饭局。复查结果没大碍，你却像重新认识了自己的身体：原来好好活着，是可以被具体安排的。',
              keepsake: {
                id: 'k_f5_tea',
                name: '慢下来的茶',
                icon: '🍵',
                floor: 5,
                desc: '一杯等得起的茶，提醒你把“我”也写进日程表。'
              }
            },
            {
              id: 'b',
              text: '把报告收起来，继续忙手头的事',
              hint: '否认风险 / 用忙碌掩盖',
              effects: { happiness: 1, vitality: -2, insight: 1, spiritDelta: 0 },
              outcome:
                '你把报告塞进抽屉最下层，用连轴转的会议盖过了那点不安。身体没有立刻抗议，只是那个被你忽略的信号，还在安静地等着。',
              keepsake: null
            },
            {
              id: 'c',
              text: '整夜搜索各种最坏的可能，越看越怕',
              hint: '灾难化思维 / 焦虑反刍',
              effects: { happiness: -5, vitality: -3, insight: 2, spiritDelta: -1 },
              outcome:
                '凌晨三点，屏幕的光照着你发白的脸。你被自己吓了一整夜，第二天却因害怕而更不敢去复查。精神困在恐惧里，离身体越来越远。',
              keepsake: null
            }
          ]
        },
        {
          id: 'f5_e2',
          floor: 5,
          title: '老友迟到的道歉',
          scene:
            '多年没联系的老友忽然发来消息，约你在老茶馆见面。当年他一句脱口而出的话，让你把一段友情默默收了尾。如今他坐在对面，搓着茶杯，说：“那时候我太不懂事了。”',
          innerVoice: '原谅不是把过去抹掉，而是不再让它替我过日子。',
          choices: [
            {
              id: 'a',
              text: '听完他的解释，也说出自己当年的委屈，然后点一壶新茶',
              hint: '诚实对话 / 修复关系',
              effects: { happiness: 3, vitality: 2, insight: 8, spiritDelta: 1 },
              outcome:
                '你们说着说着都笑了，又都沉默了一会儿。那壶茶续了三次水，临走时他拍拍你的肩：多年过去，我们都学会了好好说话。心里的一个结，轻轻解开了。',
              keepsake: {
                id: 'k_f5_windchime',
                name: '旧风铃',
                icon: '🎐',
                floor: 5,
                desc: '风吹过时叮当作响，像某些迟到却仍算数的“对不起”。'
              }
            },
            {
              id: 'b',
              text: '接受道歉，客气寒暄，不再深谈当年的事',
              hint: '维持体面 / 有限和解',
              effects: { happiness: 3, vitality: 4, insight: 2, spiritDelta: 0 },
              outcome:
                '你们聊了工作、孩子和房价，直到茶凉。走出茶馆时彼此都客气地说“常联系”，心里知道，有些路回不去了，但也不必再带刺。',
              keepsake: null
            },
            {
              id: 'c',
              text: '嘴上说“都过去了”，心里却认定绝不可能原谅',
              hint: '表面放下 / 内在执念',
              effects: { happiness: -4, vitality: -1, insight: 2, spiritDelta: -1 },
              outcome:
                '你笑着和他告别，转身后却把那句道歉在心里反复推敲。放下的话说了，放下的动作没做，那个执念就留在观台上，继续占着位置。',
              keepsake: null
            }
          ]
        },
        {
          id: 'f5_e3',
          floor: 5,
          title: '镜子里第一根白发',
          scene:
            '清晨洗漱时，你在镜子里发现鬓角冒出一小撮白发。晨光从雾蒙蒙的窗外透进来，镜子里的自己有些陌生，眼角的细纹里像藏着另一个人。',
          innerVoice: '老去的是皮囊，还是我也在弄丢那个曾经热血的人？',
          choices: [
            {
              id: 'a',
              text: '对镜子里的自己说：辛苦了，你走得比想象中远',
              hint: '自我接纳 / 自我慈悲',
              effects: { happiness: 4, vitality: 3, insight: 8, spiritDelta: 1 },
              outcome:
                '镜子里的人愣了一下，然后笑了。你没有把白发拔掉，也没有染黑，只是轻轻把它别到耳后：它记录的不是衰老，是走过的风。',
              keepsake: {
                id: 'k_f5_mirror',
                name: '镜中的白发',
                icon: '🪞',
                floor: 5,
                desc: '镜中那一点银白，映着一个终于不再与时间较劲的人。'
              }
            },
            {
              id: 'b',
              text: '买了染发剂，把白发仔细盖住',
              hint: '维持外在状态 / 照顾形象',
              effects: { happiness: 2, vitality: 3, insight: 1, spiritDelta: 0 },
              outcome:
                '镜子里的人又年轻了几分，你满意地出门。染发剂的味道很淡，只是你心里清楚，盖住的是颜色，不是这些年的故事。',
              keepsake: null
            },
            {
              id: 'c',
              text: '对着镜子数落自己一事无成，越过越沮丧',
              hint: '年龄焦虑 / 严厉自我评判',
              effects: { happiness: -5, vitality: -2, insight: 2, spiritDelta: -1 },
              outcome:
                '你对着镜子皱起眉头，越看越不顺眼。那一整天你都提不起劲，仿佛镜子里的人是来提醒你“你输了”的。其实，他只是累了。',
              keepsake: null
            }
          ]
        }
      ],

      /* ============================ 6F 晚秋 ============================ */
      6: [
        {
          id: 'f6_e1',
          floor: 6,
          title: '未寄出的信',
          scene:
            '整理书柜时，抽屉深处掉出一封没贴邮票的信。信封边角泛黄，收信人是你年轻时最想和解的那个人——也许早已断了联系，也许再也见不到了。钢笔还躺在旁边，墨水半干。',
          innerVoice: '有些话不说出来，会跟着人走很远；可说出来，又该寄给谁呢？',
          choices: [
            {
              id: 'a',
              text: '坐下来把信写完，哪怕只是放进自己的纪念盒，也认真告别',
              hint: '完成未竟情绪 / 与自己和解',
              effects: { happiness: 3, vitality: 2, insight: 9, spiritDelta: 1 },
              outcome:
                '你写到了最后一页，看见了当年那个委屈又倔强的自己。合上信纸时，胸口像空出一间打扫干净的房间。信寄给谁不重要了，重要的是它终于被写完了。',
              keepsake: {
                id: 'k_f6_letter',
                name: '未寄出的信',
                icon: '✉️',
                floor: 6,
                desc: '字迹曾被眼泪晕开一角，却比任何回执都更诚实。'
              }
            },
            {
              id: 'b',
              text: '把信重新收好，等一个“合适的时候”再说',
              hint: '暂缓面对 / 把未完成留给未来',
              effects: { happiness: 2, vitality: 3, insight: 1, spiritDelta: 0 },
              outcome:
                '信又被放回抽屉，和它的边角一起安静地继续等。你顺手关上了柜门，心想：等哪天准备好了再写吧。至于那一天会不会来，你没有答案。',
              keepsake: null
            },
            {
              id: 'c',
              text: '把信撕碎扔掉，骂自己当年太傻',
              hint: '否认感受 / 用攻击切断联结',
              effects: { happiness: -4, vitality: -1, insight: 2, spiritDelta: -1 },
              outcome:
                '纸屑落进废纸篓，像一场小小的雪。你以为撕掉就没事了，可那天晚上，那封信里的每一句话，你竟然都记得清清楚楚。',
              keepsake: null
            }
          ]
        },
        {
          id: 'f6_e2',
          floor: 6,
          title: '书架上的空位',
          scene:
            '书房的旧书架还空着一格。整理旧物时，你翻出自己这些年攒下的笔记、照片和零散手稿：有失败的记录，有小城的黄昏，也有孩子歪歪扭扭写给你的第一张卡片。',
          innerVoice: '我这一生，有值得被留下的东西吗？',
          choices: [
            {
              id: 'a',
              text: '把这些整理成一本册子，题名叫《我的来路》',
              hint: '自我整合 / 肯定自身经历',
              effects: { happiness: 3, vitality: 2, insight: 9, spiritDelta: 1 },
              outcome:
                '你一页页编排过去，把失败也放进去了。做完时才明白：人生的价值不在有没有被印成书，而在有没有被自己郑重地读过。那一格书架，终于不再空着。',
              keepsake: null
            },
            {
              id: 'b',
              text: '挑几张喜欢的照片收好，册子的事以后再说',
              hint: '保留美好 / 不强求总结',
              effects: { happiness: 3, vitality: 3, insight: 1, spiritDelta: 0 },
              outcome:
                '照片被夹进新相册，剩下的手稿依旧压在箱底。这样也挺好，只是偶尔经过那格空书架，你会觉得，好像还欠自己一次完整的回望。',
              keepsake: null
            },
            {
              id: 'c',
              text: '把它们全当废纸卖掉，觉得不值一提',
              hint: '贬低过去 / 回避审视',
              effects: { happiness: -4, vitality: 1, insight: 1, spiritDelta: -1 },
              outcome:
                '收废品的人拎走了那袋纸，换回十二块钱。你握着零钱站在空荡荡的书架前，突然有点想不起来，自己是怎么一步步走到这里的。',
              keepsake: null
            }
          ]
        },
        {
          id: 'f6_e3',
          floor: 6,
          title: '年轻同事的请教',
          scene:
            '单位新来的年轻人抱着一摞资料站在门口，有点局促地问你：“前辈，我好像怎么努力都追不上别人，是不是不太适合这一行？”夕阳把银杏叶的影子投在他肩上，像极了当年的你。',
          innerVoice: '如果我把自己走过的弯路说给他听，是不是也算把光递了出去？',
          choices: [
            {
              id: 'a',
              text: '泡两杯茶，把自己年轻时的失败和窘迫也讲给他听',
              hint: '传承与慷慨 / 真诚分享',
              effects: { happiness: 3, vitality: -1, insight: 7, spiritDelta: 1 },
              outcome:
                '你说起那些差点放弃的夜晚，年轻人的眼睛慢慢亮起来。他走后，你在窗边发现一枚书签，是他悄悄留下的，背面写着：“谢谢您让我知道，慢一点也可以。”',
              keepsake: {
                id: 'k_f6_bookmark',
                name: '银杏书签',
                icon: '🔖',
                floor: 6,
                desc: '金黄叶片封在透明薄膜里，背面写着“慢一点也可以”。'
              }
            },
            {
              id: 'b',
              text: '耐心讲了几个工作方法，鼓励他多练习',
              hint: '务实指导 / 保持前辈姿态',
              effects: { happiness: 4, vitality: 4, insight: 1, spiritDelta: 0 },
              outcome:
                '年轻人认真地记下要点，道谢离开。你帮到了他，也维持了得体。只是没来得及说出口的那句“我也曾害怕过”，在茶杯的热气里轻轻散掉了。',
              keepsake: null
            },
            {
              id: 'c',
              text: '淡淡说一句“熬过去就好了”，转身继续忙自己的',
              hint: '情感隔离 / 轻描淡写',
              effects: { happiness: -3, vitality: 2, insight: 1, spiritDelta: -1 },
              outcome:
                '年轻人点点头走了，背影有点发紧。你埋头继续手头的工作，心里闪过一秒当年无人可问的自己，又被你按了回去。',
              keepsake: null
            }
          ]
        }
      ],

      /* ============================ 7F 暮年 ============================ */
      7: [
        {
          id: 'f7_e1',
          floor: 7,
          title: '旧相册的最后一页',
          scene:
            '塔顶的星穹缓缓转动，你坐在藤椅上翻开旧相册。第一页是蹒跚学步的照片，中间夹着毕业证、旧车票和孩子的涂鸦，最后一页却空着，像在等你放上什么。',
          innerVoice: '如果这一生是一部电影，我愿意重看哪几帧？',
          choices: [
            {
              id: 'a',
              text: '把那张拍糊的全家福和旧票根贴上，再写下一行字',
              hint: '整合记忆 / 拥抱全部来路',
              effects: { happiness: 4, vitality: 1, insight: 9, spiritDelta: 1 },
              outcome:
                '你写下：“跌跌撞撞，但都算数。”贴完后退远看，那些发皱的边角、模糊的笑脸，拼成了完整的一生。空着的最后一页，终于有了重量。',
              keepsake: {
                id: 'k_f7_lamp',
                name: '长明灯',
                icon: '🏮',
                floor: 7,
                desc: '灯芯不大，却把一整塔的夜都暖过。'
              }
            },
            {
              id: 'b',
              text: '仔细看完，把相册合上放回膝头',
              hint: '静静回望 / 不急于总结',
              effects: { happiness: 4, vitality: 3, insight: 2, spiritDelta: 0 },
              outcome:
                '星光照在封面磨白的字上，你合上相册，轻轻叹了口气，又淡淡笑了。有些答案不必急着写上去，能安静看完这一路，已经很好。',
              keepsake: null
            },
            {
              id: 'c',
              text: '翻到一半就合上，觉得很多照片会让人难过',
              hint: '回避遗憾 / 怕触碰失去',
              effects: { happiness: -4, vitality: -1, insight: 2, spiritDelta: -1 },
              outcome:
                '你把相册推远了一点，转去看窗外的星。可那些来不及好好告别的人、没说出口的话，依然在书页里静静站着，等一个回眸。',
              keepsake: null
            }
          ]
        },
        {
          id: 'f7_e2',
          floor: 7,
          title: '塔顶的风与那只风筝',
          scene:
            '夜风穿过塔顶，你忽然看见很多年前自己放丢的那只风筝，正卡在栏杆外的星云里。它已经褪色，线却还系在栏杆上，在风里一荡一荡，像在问你要不要收线。',
          innerVoice: '我接下来的人生，还剩下多少次“算了吧”和“再试试”？',
          choices: [
            {
              id: 'a',
              text: '伸手把线解开，轻轻说一句“去吧，替我再飞一次”',
              hint: '放下控制 / 信任生命',
              effects: { happiness: 3, vitality: 2, insight: 9, spiritDelta: 1 },
              outcome:
                '你没把风筝收回来，而是放开了它。褪色的风筝被风托起，越过栏杆，慢慢融进星河。你心里某个一直攥紧的拳头，第一次松开了。',
              keepsake: null
            },
            {
              id: 'b',
              text: '小心把风筝收回来，挂到书房墙上做纪念',
              hint: '珍藏回忆 / 保留安全感',
              effects: { happiness: 4, vitality: 4, insight: 2, spiritDelta: 0 },
              outcome:
                '你把风筝擦拭干净，挂回墙上。它安静地停在那儿，算不上飞翔，却也没有消失。过去的都带回来了，只是窗外那片星空，少了一个飞起来的影子。',
              keepsake: null
            },
            {
              id: 'c',
              text: '嫌它碍眼，一把扯断线让风把它卷走',
              hint: '抛弃过去 / 仓促告别',
              effects: { happiness: -4, vitality: 1, insight: 2, spiritDelta: -1 },
              outcome:
                '线断得干脆，风筝瞬间没了踪影。你拍拍手站直，却有一丝说不清的空落——原来匆忙的告别，并不能真的带来轻松。',
              keepsake: null
            }
          ]
        },
        {
          id: 'f7_e3',
          floor: 7,
          title: '留给后来人的灯',
          scene:
            '夜深了，塔顶只剩星星和你的呼吸。有人递给你一盏空灯，说：“每一层都有人留了一盏灯，现在轮到你，可以点亮一盏，留给后面的人。”',
          innerVoice: '我这一生带走什么，又能留下什么？',
          choices: [
            {
              id: 'a',
              text: '点亮一盏最普通的灯，在灯罩上写：“路上慢一点，没关系。”',
              hint: '留下善意 / 利他与传承',
              effects: { happiness: 5, vitality: 1, insight: 8, spiritDelta: 1 },
              outcome:
                '灯亮起来的时候很温柔，不刺眼，却能照亮脚下的一小圈台阶。你想象着很多年后，有个疲惫的年轻人看见这句话，会松一口气，忽然觉得这一生没白走。',
              keepsake: {
                id: 'k_f7_stardust',
                name: '星尘玻璃珠',
                icon: '🌌',
                floor: 7,
                desc: '灯油燃尽后凝成的一颗小珠，里面像盛着一小片星空。'
              }
            },
            {
              id: 'b',
              text: '把灯留在手边，安静地陪自己坐到天明',
              hint: '自我安顿 / 享受当下',
              effects: { happiness: 5, vitality: 4, insight: 1, spiritDelta: 0 },
              outcome:
                '你没有写下什么，只是把灯抱在怀里，看星穹慢慢转亮。晨光爬上来时，你觉得很平静：这一夜属于自己，也足够了。',
              keepsake: null
            },
            {
              id: 'c',
              text: '吹熄灯，觉得这一生的事没什么可留给后人',
              hint: '虚无与倦怠 / 提前放弃',
              effects: { happiness: -6, vitality: -2, insight: 2, spiritDelta: -1 },
              outcome:
                '灯芯冒出最后一丝烟。星空依旧很大，你的影子却显得很小。不是真的什么都留不下，只是那一刻，你太累了，忘了自己也曾经被一点微光照亮过。',
              keepsake: null
            }
          ]
        }
      ]
    },

    /* ----------------------------------------------------------------------
     * 悬空心室专属内观 / 疗愈事件（8 个）
     * minLag：0 随时可触发；1 精神落后 1 层及以上；2 精神落后 2 层及以上
     * 所有选项均为温柔疗愈向，精神有上调（+1 或 +2），并提升幸福感与觉察。
     * -------------------------------------------------------------------- */
    floatingRoomEvents: [
      {
        id: 'fr_e1',
        title: '第一次呼吸',
        minLag: 0,
        scene:
          '你推开悬空心室的门，没有地板，只有一圈柔软的光托着你。中央一张旧蒲团，窗外是缓缓转动的塔身，像一根被拨动的巨大琴弦。',
        innerVoice: '在这里，不用赶路，也不用向谁解释。',
        choices: [
          {
            id: 'a',
            text: '盘腿坐下，跟着呼吸数到十，把今天的疲惫一口口呼出去',
            hint: '正念呼吸 / 安定身心',
            effects: { happiness: 5, vitality: 5, insight: 5, spiritDelta: 2 },
            outcome:
              '吸进来的是微光，呼出去的是攒了很久的紧绷。数到十的时候，肩膀自己落了下来，你和自己的身体重新打了个招呼。',
            keepsake: null
          },
          {
            id: 'b',
            text: '走近窗边，静静看一会儿每层亮着的灯',
            hint: '观察而非评判 / 允许不同的亮度',
            effects: { happiness: 4, vitality: 2, insight: 4, spiritDelta: 1 },
            outcome:
              '一层一层看过去，有的灯明亮，有的灯微弱，都好好地亮着。你忽然觉得，自己的心也像这座塔，不必每盏灯同时最亮。',
            keepsake: null
          },
          {
            id: 'c',
            text: '把心里乱糟糟的事写在便签上，贴在墙上',
            hint: '情绪外化 / 梳理思绪',
            effects: { happiness: 3, vitality: 2, insight: 6, spiritDelta: 1 },
            outcome:
              '便签贴了一小排，那些原本堵在胸口的东西，变成了一行行可以被看见的字。看见之后，它们就小了一半。',
            keepsake: null
          }
        ]
      },
      {
        id: 'fr_e2',
        title: '给童年的自己倒杯热茶',
        minLag: 1,
        scene:
          '蒲团旁不知何时多了一个小小的人影，穿着旧校服，攥着半截蜡笔，正怯生生地仰头看你。茶壶咕嘟咕嘟地响，热气温暖。',
        innerVoice: '他一直在等你回来，想听你说一句“不是你的错”。',
        choices: [
          {
            id: 'a',
            text: '蹲下来，把手里的热茶递给他，认真说：“那些年，辛苦你了。”',
            hint: '内在小孩疗愈 / 温柔回望',
            effects: { happiness: 6, vitality: 3, insight: 7, spiritDelta: 2 },
            outcome:
              '小人影捧着茶，眼睛一下子红了。你轻轻抱住他，像抱住终于被允许停下来的自己。再松开手时，他脚下的灯亮了一层。',
            keepsake: null
          },
          {
            id: 'b',
            text: '问他这些年都躲在哪里、害怕什么',
            hint: '倾听内在 / 理解滞留的自己',
            effects: { happiness: 4, vitality: 2, insight: 8, spiritDelta: 2 },
            outcome:
              '他小声说了很多：怕不被喜欢，怕做错题，怕自己不够好。你听着，没有打断，也没有催促。被听见之后，他的影子慢慢清晰起来。',
            keepsake: null
          },
          {
            id: 'c',
            text: '什么都不说，只是坐在他旁边，陪他一起看窗外',
            hint: '无声陪伴 / 重建安全感',
            effects: { happiness: 5, vitality: 4, insight: 4, spiritDelta: 1 },
            outcome:
              '你们并排坐着，谁也没说话。窗外的灯影轻轻晃动，他悄悄把背靠了过来。有些疗愈不需要道理，只需要不离开。',
            keepsake: null
          }
        ]
      },
      {
        id: 'fr_e3',
        title: '留在旧站台的人',
        minLag: 1,
        scene:
          '心室一角出现了一座小小的旧站台，长椅上坐着一个背影，像极了你生命里某位没来得及好好告别的人。风把一张车票吹到你脚边。',
        innerVoice: '有些告别没有发生，并不代表它不该发生。',
        choices: [
          {
            id: 'a',
            text: '坐到长椅上，把当年没说出口的想念与责怪都说出来',
            hint: '完成未竟告别 / 情绪表达',
            effects: { happiness: 6, vitality: 2, insight: 7, spiritDelta: 2 },
            outcome:
              '你说得很慢，声音有几次发抖，但都说完了。背影转过头，对你笑了一下，然后像晨雾一样慢慢散开。站台上的风，忽然变暖了。',
            keepsake: null
          },
          {
            id: 'b',
            text: '在心里为他点一盏小灯，祝他此后安好',
            hint: '祝福与放手 / 不带执念的记得',
            effects: { happiness: 5, vitality: 3, insight: 5, spiritDelta: 1 },
            outcome:
              '一盏小小的灯亮在长椅旁。你没有强求他回头，只是安静地把祝福放进了风里。有些人不一定要再遇见，也可以被好好放在心里。',
            keepsake: null
          },
          {
            id: 'c',
            text: '捡起车票，为他写下一句“再见”',
            hint: '象征性告别 / 建立边界',
            effects: { happiness: 4, vitality: 3, insight: 6, spiritDelta: 1 },
            outcome:
              '你把“再见”写在票根背面，投进站台尽头的信箱。咔哒一声轻响，像心里某道门终于不再漏风。',
            keepsake: null
          }
        ]
      },
      {
        id: 'fr_e4',
        title: '绷紧的心弦',
        minLag: 2,
        scene:
          '你听见头顶传来细微的嗡鸣——那是连接肉体与精神的“心弦”。因为落差太久，它绷得又直又亮，每动一下都带着疼。心室里浮出那具走了很远、却把心留在后面的影子。',
        innerVoice: '肉体已经走远，精神还停在原地。现在，可以一起走了。',
        choices: [
          {
            id: 'a',
            text: '顺着心弦往上走，回到落后的那一层，对那个自己说“我带你一起”',
            hint: '主动追赶 / 整合落后自我',
            effects: { happiness: 7, vitality: 4, insight: 8, spiritDelta: 2 },
            outcome:
              '你逆着光一步步走上台阶，找到了那个被困在原地的自己。他犹豫着伸出手，你牢牢握住。心弦发出一声悠长的泛音，你们的脚步第一次对上了。',
            keepsake: null
          },
          {
            id: 'b',
            text: '闭上眼睛，把呼吸放进心弦的颤振里，慢慢放松它',
            hint: '身心调节 / 缓慢松解',
            effects: { happiness: 6, vitality: 5, insight: 6, spiritDelta: 2 },
            outcome:
              '你数着呼吸，一松，再一松。嗡鸣渐渐化成了柔和的和声，那根紧绷的线不再勒人，像一条被轻轻拨响的琴弦。',
            keepsake: null
          },
          {
            id: 'c',
            text: '把落后的自己抱进怀里，允许他哭一会儿',
            hint: '承接情绪 / 接纳停滞',
            effects: { happiness: 6, vitality: 3, insight: 7, spiritDelta: 2 },
            outcome:
              '你什么大道理都没讲，只是抱着那个发抖的、不肯长大的自己。眼泪把心弦打湿了一小段，却在风里慢慢折射出光。他愿意往前挪一步了。',
            keepsake: null
          }
        ]
      },
      {
        id: 'fr_e5',
        title: '和“落后的自己”对话',
        minLag: 2,
        scene:
          '蒲团对面坐着一个和你长得一样、却明显疲惫的人。他穿着你某一年最不想记起的衣服，低声说：“你们都在往上走，只有我，还留在那天。”',
        innerVoice: '我不需要被拖走，我只想被看见。',
        choices: [
          {
            id: 'a',
            text: '认真看着他的眼睛说：“你不是我的累赘，你是帮我留下来的那部分。”',
            hint: '接纳阴影 / 收回投射',
            effects: { happiness: 6, vitality: 3, insight: 8, spiritDelta: 2 },
            outcome:
              '他愣住了，眼眶慢慢红了。你把他拉起来，一起走到窗边。原来所谓成长，不是丢掉过去的自己，而是终于有能力带上他。',
            keepsake: null
          },
          {
            id: 'b',
            text: '问他：“你想去哪里？我现在陪你走一段。”',
            hint: '尊重节奏 / 赋予力量',
            effects: { happiness: 5, vitality: 4, insight: 7, spiritDelta: 2 },
            outcome:
              '他想了很久，指了指上面某一层的灯光。你们一起走上楼梯，不赶时间。到门口时，他的脚步比你记忆中轻了很多。',
            keepsake: null
          },
          {
            id: 'c',
            text: '对他说：“从今天起，我可以偶尔停下来等你。”',
            hint: '长期承诺 / 调整节奏',
            effects: { happiness: 5, vitality: 4, insight: 6, spiritDelta: 1 },
            outcome:
              '他点点头，像终于放下一个一直攥着的秘密。你没有保证永远不再走快，但你答应他：走快的时候，也会记得回头。',
            keepsake: null
          }
        ]
      },
      {
        id: 'fr_e6',
        title: '放下执念的小盒子',
        minLag: 1,
        scene:
          '心室中央的木桌上摆着一个小盒子，里面装着这些年你反复回想的一句话、一个眼神、一次没做好的选择。盒子不大，却沉得像块石头。',
        innerVoice: '我不必原谅所有事，但可以不必每天都背着它。',
        choices: [
          {
            id: 'a',
            text: '打开盒子，把里面的东西一件件说出来，然后合上盖，留在心室',
            hint: '叙事外化 / 把执念留在当下',
            effects: { happiness: 5, vitality: 4, insight: 7, spiritDelta: 2 },
            outcome:
              '你说完最后一句，把盒子轻轻推回桌角。它还在，却不再压在你身上。走出去时，你觉得自己轻了一些。',
            keepsake: null
          },
          {
            id: 'b',
            text: '只挑出最沉的那一件，认真看清它教会了你什么',
            hint: '认知重构 / 提取意义',
            effects: { happiness: 5, vitality: 3, insight: 8, spiritDelta: 1 },
            outcome:
              '你发现那个错误不是判决书，而是一张地图，标着“下次可以走这边”。看清之后，石头好像没那么沉了。',
            keepsake: null
          },
          {
            id: 'c',
            text: '把盒子抱在怀里，允许自己现在还放不下',
            hint: '接纳暂时放不下 / 不强迫自己',
            effects: { happiness: 4, vitality: 4, insight: 5, spiritDelta: 1 },
            outcome:
              '你没有逼自己“必须想开”。承认“我还放不下”，反而让心里松了一小格。被允许的执念，才有机会慢慢变轻。',
            keepsake: null
          }
        ]
      },
      {
        id: 'fr_e7',
        title: '感恩的三件小事',
        minLag: 0,
        scene:
          '心室的墙上亮起三块空白的小画框，柔和的烛光在边缘跳动。一个声音说：不必找惊天动地的大事，只要今天真实发生过的小事。',
        innerVoice: '幸福不是等到一切变好才开始，它常常藏在已经发生的小事里。',
        choices: [
          {
            id: 'a',
            text: '写下：今天喝到的一口热汤、朋友的一通电话、自己坚持起床',
            hint: '日常觉察 / 细数小确幸',
            effects: { happiness: 6, vitality: 3, insight: 5, spiritDelta: 1 },
            outcome:
              '三幅小画亮起来，都很寻常，却让你的心软了一下。原来被生活善待的证据，一直都散落在脚边。',
            keepsake: null
          },
          {
            id: 'b',
            text: '写下：一场难熬的经历里，自己仍有被爱的瞬间',
            hint: '创伤后发现意义 / 感恩而不失真实',
            effects: { happiness: 5, vitality: 2, insight: 7, spiritDelta: 1 },
            outcome:
              '你没有美化痛苦，只是在痛苦旁边，为那一点光留了位置。两个都真实，而光让接下来的路好走了一点。',
            keepsake: null
          },
          {
            id: 'c',
            text: '只写一件：此刻我还愿意走进这间屋子，为自己停一停',
            hint: '自我肯定 / 感恩自己',
            effects: { happiness: 6, vitality: 4, insight: 6, spiritDelta: 1 },
            outcome:
              '画框里浮现出你自己的背影。你看了很久，第一次认真对自己说：谢谢你，还没有放弃我。',
            keepsake: null
          }
        ]
      },
      {
        id: 'fr_e8',
        title: '同频的钟摆',
        minLag: 0,
        scene:
          '心室深处传来一只古老座钟的声音，钟摆一下一下，像肉体与精神两颗心的节奏。起初它们各走各的，一个太快，一个太慢。',
        innerVoice: '不必完全一样，只要愿意听见彼此的节拍。',
        choices: [
          {
            id: 'a',
            text: '闭上眼，把自己的呼吸放慢，去等那一声稍慢的心跳',
            hint: '身心同步 / 节奏匹配',
            effects: { happiness: 6, vitality: 5, insight: 6, spiritDelta: 2 },
            outcome:
              '慢慢地，两个声音重叠在一起，像两滴水汇成一片湖。你睁开眼，觉得身体和心终于站在了同一个地方。',
            keepsake: null
          },
          {
            id: 'b',
            text: '把手放在心口，跟两只钟摆轻轻打了招呼',
            hint: '身体连接 / 正念触觉',
            effects: { happiness: 4, vitality: 5, insight: 4, spiritDelta: 1 },
            outcome:
              '掌心的温度透过衣服传进去，心跳渐渐稳了下来。原来安定不需要什么法术，一只手、一口呼吸就够了。',
            keepsake: null
          },
          {
            id: 'c',
            text: '任由它们各自摆动，笑一笑说“慢慢来吧”',
            hint: '接纳不同步 / 不焦虑',
            effects: { happiness: 5, vitality: 3, insight: 5, spiritDelta: 1 },
            outcome:
              '你没有强求它们立刻合拍，只是坐了一会儿。奇的是，当心不再催促，两只钟摆反而自己靠近了。',
            keepsake: null
          }
        ]
      }
    ],

    /* ----------------------------------------------------------------------
     * 七种人生结局（按 priority 从高到低匹配；所有条件字段均为数字）
     * 未作限制的一侧使用饱和边界：minHappiness 0 / maxHappiness 100 /
     * minLag 0 / maxLag 6 / minInsight 0 / minVitality 0。
     * 最后一项 priority 0 为无条件兜底结局。
     * -------------------------------------------------------------------- */
    endings: [
      {
        id: 'ending_oneness',
        title: '身心合一 · 星穹回响',
        badge: '🌟',
        tagline: '肉体抵达塔顶，精神也终于并肩。',
        summary:
          '你没有把任何一个自己落在身后。那些绕过的弯路、停下的脚步，最终都化成了同一束光，照亮塔顶的星穹。',
        epilogue:
          '你站在星穹之下，听见身体与心灵以同一个频率呼吸。塔的每一层都亮着灯，从童年的蜡笔到暮年的长明灯，没有一段被白白度过。幸福不是没有遗憾，而是你有能力带着它们一起往前走。你把手里的小灯轻轻留给后来的人：愿你也走得慢一点，等一等你自己的心。',
        criteria: {
          minHappiness: 85,
          maxHappiness: 100,
          maxLag: 0,
          minLag: 0,
          minInsight: 80,
          minVitality: 50,
          priority: 100
        }
      },
      {
        id: 'ending_catchup',
        title: '迟到的追赶 · 心弦微光',
        badge: '🌙',
        tagline: '身体走到了很远的地方，心还在某层楼梯上喘着气。',
        summary:
          '你扛起了岁月给的一切，却把一部分自己留在了半路。可只要愿意回头，那根绷紧的心弦，仍会为你亮起回家的光。',
        epilogue:
          '塔顶的星穹很美，你的影子却被一根细长的心弦牵向下方。你终于停下来，听见那根弦上传来一个熟悉的声音——是某个还留在旧楼层里的自己，在轻轻说“我也想到上面看看”。你没有责怪他走得太慢，只是转过身，一级一级往下走。重逢那一刻，心弦不再发疼，而是像琴弦一样，被风拨出温柔的一声。迟到的追赶，依然是追赶；只要还愿意牵起自己的手，塔的每一层灯，都会为你亮着。',
        criteria: {
          minHappiness: 35,
          maxHappiness: 100,
          maxLag: 6,
          minLag: 2,
          minInsight: 20,
          minVitality: 20,
          priority: 95
        }
      },
      {
        id: 'ending_gilded',
        title: '鎏金岁月 · 从容丰盈',
        badge: '🍂',
        tagline: '不必完美，你已经学会了与自己温和相处。',
        summary:
          '你在鎏金书房里坐下，把经历过的四季一页页读过。内心温暖，脚步踏实，偶有遗憾，却不再与自己为敌。',
        epilogue:
          '晚秋的阳光透过窗棂，在木地板上铺成一方暖金。你沏一壶茶，翻看那些写满字迹的旧页，笑纹落在眼角。你当然也有没能实现的愿望、来不及说的话，但它们不再扎人，而是成了故事里的折痕。你学会了对年轻的自己说“没关系”，也学会了对身边的人说“我在”。丰盈不是拥有得多，而是终于能安心地享用已经拥有的。',
        criteria: {
          minHappiness: 78,
          maxHappiness: 100,
          maxLag: 1,
          minLag: 0,
          minInsight: 40,
          minVitality: 40,
          priority: 90
        }
      },
      {
        id: 'ending_seeker',
        title: '静观之塔 · 清醒的旅人',
        badge: '🔭',
        tagline: '风雨没有让你更快乐，却让你更看得清。',
        summary:
          '你把苦乐都看成了风景，在迷雾里守住了自己的清醒。或许不够欢喜，却始终没有违背内心。',
        epilogue:
          '你独自站在观台上，看雾气散开又聚拢。有人问你这一生值不值，你没有立刻回答，只是指了指塔下那些亮着的灯：每一盏都是你认真看见过的真相，每一次难过你都没有急着掩盖。快乐像潮水，来了又走；而觉察像灯塔，不喧哗，却一直亮着。清明的路往往安静，但你已经不再怕独行——你终于成了自己的同行者。',
        criteria: {
          minHappiness: 40,
          maxHappiness: 77,
          maxLag: 1,
          minLag: 0,
          minInsight: 95,
          minVitality: 0,
          priority: 85
        }
      },
      {
        id: 'ending_weary',
        title: '负重而行 · 无声的勋章',
        badge: '🕯️',
        tagline: '你把笑声让给了别人，把重量留给了自己。',
        summary:
          '你稳稳地走完了每一层，责任从未缺席。只是那盏照亮所有人的灯，很少照到你低头赶路的背影。',
        epilogue:
          '塔的每一根柱子都记得你的手温。你扛过深夜的方案，扛过父母的体检单，扛过孩子安静的等待，也扛过那些“算了，我再忍忍”的时刻。你的心没有掉队，它只是走得很累，累到忘了向人讨要一句表扬。请把那枚无声的勋章摘下来，放在掌心看一看：它证明你可靠、坚韧、值得信任。但从今天起，也请让一盏灯只为你自己亮，哪怕只是一碗热汤、一夜好眠、一句“我今天不想那么懂事”。',
        criteria: {
          minHappiness: 0,
          maxHappiness: 52,
          maxLag: 1,
          minLag: 0,
          minInsight: 0,
          minVitality: 0,
          priority: 80
        }
      },
      {
        id: 'ending_dusk',
        title: '暮色归途 · 与自己和解',
        badge: '🌆',
        tagline: '有些相遇迟到了，但暮色里仍有一盏灯等你。',
        summary:
          '那些没被接住的情绪、没来得及告别的过去，让你走散了自己。走到暮色里，你终于愿意回头，轻轻叫一声自己的名字。',
        epilogue:
          '夕阳把塔身染成柔软的橘色，你停在归途中间，不再是那个只顾抬头往上走的人。你想起很多年前，有个自己曾站在某个楼层，等着被听见、被理解、被允许哭一场。你走过去，坐在他身边，说：“对不起，让你等了这么久。现在，我们慢慢回家。”风从塔中央吹来，悬空心室的门还开着，里面有一盏不问你成就、只问你累不累的灯。和解不是把过去擦掉，而是愿意带着它，朝暮色尽头那一小片暖光，再走一步。',
        criteria: {
          minHappiness: 0,
          maxHappiness: 60,
          maxLag: 6,
          minLag: 0,
          minInsight: 0,
          minVitality: 0,
          priority: 75
        }
      },
      {
        id: 'ending_ember',
        title: '微光行囊 · 未完待续',
        badge: '✨',
        tagline: '不必成为传说，你已经在自己的路上，亮过许多次。',
        summary:
          '你像大多数人那样，有过真诚，也有过犹豫；有过高光，也有过遗憾。故事没有给出标准答案，但脚步还没停。',
        epilogue:
          '塔顶的星穹缓缓旋转，你把这一路拾到的小东西放进包里：半截蜡笔、半张票根、几封没写完的信，还有那些说出来或没说出口的心里话。它们不惊心动魄，却都是你认真生活过的证据。也许还有楼层没来得及细细欣赏，也许还有些话没来得及说出口——没关系，人生从来不是一张必须满分的答卷。把灯留在手边，把下一步留给明天。微光虽小，照得见脚下一级台阶，就已经足够继续往前走了。',
        criteria: {
          minHappiness: 0,
          maxHappiness: 100,
          maxLag: 6,
          minLag: 0,
          minInsight: 0,
          minVitality: 0,
          priority: 0
        }
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
