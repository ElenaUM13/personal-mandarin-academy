/* Personal Mandarin Academy — curriculum content.
   Module data is plain JSON-like objects so it can move to any host unchanged.
   Every Chinese string needs a native-speaker check before release (see Parent > Review list). */
window.ACADEMY_CONTENT = {
  version: '0.9.3',
  praise: [
    { zh: '太棒了！', py: 'Tài bàng le!' },
    { zh: '真厉害！', py: 'Zhēn lìhai!' },
    { zh: '做得好！', py: 'Zuò de hǎo!' },
    { zh: '你很努力！', py: 'Nǐ hěn nǔlì!' }
  ],
  retry: [
    { zh: '没关系，再听一次。', py: 'Méi guānxi, zài tīng yí cì.' },
    { zh: '再试一次吧！', py: 'Zài shì yí cì ba!' }
  ],
  prompts: {
    listen: { zh: '听一听，选一选。', py: 'Tīng yi tīng, xuǎn yi xuǎn.' },
    tones: { zh: '听一听，是哪一个？', py: 'Tīng yi tīng, shì nǎ yí ge?' },
    toneShape: { zh: '听一听，是第几声？', py: 'Tīng yi tīng, shì dì jǐ shēng?' },
    story: { zh: '我们来读故事吧。', py: 'Wǒmen lái dú gùshi ba.' },
    write: { zh: '看我写，然后你来写。', py: 'Kàn wǒ xiě, ránhòu nǐ lái xiě.' },
    speak: { zh: '你来说一说。', py: 'Nǐ lái shuō yi shuō.' },
    review: { zh: '复习时间到了！', py: 'Fùxí shíjiān dào le!' },
    read: { zh: '哪个字是这个？', py: 'Nǎ ge zì shì zhè ge?' },
    done: { zh: '今天学得真好！', py: 'Jīntiān xué de zhēn hǎo!' }
  },
  modules: [
    {
      id: 'm1',
      chapterZh: '第一章', chapterEn: 'Chapter 1',
      orderPool: ['qichuang', 'shuaya', 'xilian', 'chuanyifu', 'chizaofan', 'shangxue', 'xizao', 'shuijiao'],
      title: { zh: '我的家，我的一天', py: 'Wǒ de jiā, wǒ de yì tiān', en: 'My family, my day', es: 'Mi familia, mi día' },
      color: '#f2a541',
      words: [
        { id: 'yeye', zh: '爷爷', py: 'yéye', en: "grandpa (dad's dad)", es: 'abuelo (padre de papá)', pic: 'yeye', lv: 1, q: { zh: '爸爸的爸爸是谁？', py: 'Bàba de bàba shì shéi?' } },
        { id: 'nainai', zh: '奶奶', py: 'nǎinai', en: "grandma (dad's mum)", es: 'abuela (madre de papá)', pic: 'nainai', lv: 1, q: { zh: '爸爸的妈妈是谁？', py: 'Bàba de māma shì shéi?' } },
        { id: 'waigong', zh: '外公', py: 'wàigōng', en: "grandpa (mum's dad)", es: 'abuelo (padre de mamá)', pic: 'waigong', lv: 1, q: { zh: '妈妈的爸爸是谁？', py: 'Māma de bàba shì shéi?' } },
        { id: 'waipo', zh: '外婆', py: 'wàipó', en: "grandma (mum's mum)", es: 'abuela (madre de mamá)', pic: 'waipo', lv: 1, q: { zh: '妈妈的妈妈是谁？', py: 'Māma de māma shì shéi?' } },
        { id: 'gege', zh: '哥哥', py: 'gēge', en: 'older brother', es: 'hermano mayor', pic: 'gege', lv: 1 },
        { id: 'jiejie', zh: '姐姐', py: 'jiějie', en: 'older sister', es: 'hermana mayor', pic: 'jiejie', lv: 1 },
        { id: 'didi', zh: '弟弟', py: 'dìdi', en: 'younger brother', es: 'hermano pequeño', pic: 'didi', lv: 1 },
        { id: 'meimei', zh: '妹妹', py: 'mèimei', en: 'younger sister', es: 'hermana pequeña', pic: 'meimei', lv: 1 },
        { id: 'qichuang', zh: '起床', py: 'qǐchuáng', en: 'get up', es: 'levantarse', pic: 'qichuang', lv: 1, s: { zh: '豆豆起床了。', py: 'Dòudou qǐchuáng le.' } },
        { id: 'shuaya', zh: '刷牙', py: 'shuāyá', en: 'brush teeth', es: 'lavarse los dientes', pic: 'shuaya', lv: 1, s: { zh: '豆豆在刷牙。', py: 'Dòudou zài shuāyá.' } },
        { id: 'xilian', zh: '洗脸', py: 'xǐliǎn', en: 'wash face', es: 'lavarse la cara', pic: 'xilian', lv: 1, s: { zh: '豆豆在洗脸。', py: 'Dòudou zài xǐliǎn.' } },
        { id: 'chuanyifu', zh: '穿衣服', py: 'chuān yīfu', en: 'get dressed', es: 'vestirse', pic: 'chuanyifu', lv: 1, s: { zh: '豆豆在穿衣服。', py: 'Dòudou zài chuān yīfu.' } },
        { id: 'chizaofan', zh: '吃早饭', py: 'chī zǎofàn', en: 'eat breakfast', es: 'desayunar', pic: 'chizaofan', lv: 1, s: { zh: '豆豆在吃早饭。', py: 'Dòudou zài chī zǎofàn.' } },
        { id: 'shangxue', zh: '上学', py: 'shàngxué', en: 'go to school', es: 'ir al colegio', pic: 'shangxue', lv: 1, s: { zh: '豆豆要去上学了。', py: 'Dòudou yào qù shàngxué le.' } },
        { id: 'xizao', zh: '洗澡', py: 'xǐzǎo', en: 'take a bath', es: 'bañarse', pic: 'xizao', lv: 1, s: { zh: '豆豆在洗澡。', py: 'Dòudou zài xǐzǎo.' } },
        { id: 'shuijiao', zh: '睡觉', py: 'shuìjiào', en: 'go to sleep', es: 'dormir', pic: 'shuijiao', lv: 1, s: { zh: '豆豆在睡觉。', py: 'Dòudou zài shuìjiào.' } },
        { id: 'zaoshang', zh: '早上', py: 'zǎoshang', en: 'morning', es: 'por la mañana', pic: 'zaoshang', lv: 2 },
        { id: 'zhongwu', zh: '中午', py: 'zhōngwǔ', en: 'noon', es: 'mediodía', pic: 'zhongwu', lv: 2 },
        { id: 'wanshang', zh: '晚上', py: 'wǎnshang', en: 'evening, night', es: 'por la noche', pic: 'wanshang', lv: 2 },
        { id: 'ranhou', zh: '然后', py: 'ránhòu', en: 'then, after that', es: 'después', pic: 'ranhou', lv: 2 }
      ],
      tonePairs: [
        { a: { zh: '妈', py: 'mā', tone: 1, pic: 'mom', en: 'mum' }, b: { zh: '马', py: 'mǎ', tone: 3, pic: 'horse', en: 'horse' } },
        { a: { zh: '汤', py: 'tāng', tone: 1, pic: 'soup', en: 'soup' }, b: { zh: '糖', py: 'táng', tone: 2, pic: 'candy', en: 'candy' } },
        { a: { zh: '书', py: 'shū', tone: 1, pic: 'book', en: 'book' }, b: { zh: '树', py: 'shù', tone: 4, pic: 'tree', en: 'tree' } },
        { a: { zh: '猫', py: 'māo', tone: 1, pic: 'cat', en: 'cat' }, b: { zh: '帽', py: 'mào', tone: 4, pic: 'hat', en: 'hat' } }
      ],
      chars: [
        { ch: '人', py: 'rén', en: 'person', es: 'persona', origin: 'ren', real: true, parts: 'On the left it becomes 亻 (in 夜)', word: { zh: '大人', py: 'dàren', en: 'grown-up' } },
        { ch: '口', py: 'kǒu', en: 'mouth', es: 'boca', origin: 'kou', real: true, parts: 'Also a part of 哭 (twice) and 吃', word: { zh: '口水', py: 'kǒushuǐ', en: 'saliva' } },
        { ch: '日', py: 'rì', en: 'sun, day', es: 'sol, día', origin: 'ri', real: true, parts: 'Also a part of 明, 星 and 春', word: { zh: '生日', py: 'shēngrì', en: 'birthday' } },
        { ch: '月', py: 'yuè', en: 'moon, month', es: 'luna, mes', origin: 'yue', real: true, parts: 'Also a part of 明', word: { zh: '月亮', py: 'yuèliang', en: 'the moon' } },
        { ch: '山', py: 'shān', en: 'mountain', es: 'montaña', origin: 'shan', real: true, word: { zh: '爬山', py: 'páshān', en: 'climb a mountain' } },
        { ch: '木', py: 'mù', en: 'tree, wood', es: 'árbol, madera', origin: 'mu', real: true, parts: 'Also a part of 床 and 本', word: { zh: '木头', py: 'mùtou', en: 'wood' } },
        { ch: '大', py: 'dà', en: 'big', es: 'grande', origin: 'da', real: true, parts: '一 + 人: a person with arms stretched out. Also a part of 天', word: { zh: '大山', py: 'dà shān', en: 'big mountain' } },
        { ch: '小', py: 'xiǎo', en: 'small', es: 'pequeño', origin: 'xiao', real: true, word: { zh: '小猫', py: 'xiǎomāo', en: 'kitten' } },
        // Words to notice from the poem 春晓 (picture-characters drawn for the app; "real" = genuine pictographic origin)
        { ch: '春', py: 'chūn', en: 'spring', es: 'primavera', origin: 'chun', real: false, poem: true, parts: '日 at the bottom (sun: the meaning)', word: { zh: '春天', py: 'chūntiān', en: 'spring' } },
        { ch: '鸟', py: 'niǎo', en: 'bird', es: 'pájaro', origin: 'niao', real: true, poem: true, easy: true, word: { zh: '小鸟', py: 'xiǎoniǎo', en: 'little bird' } },
        { ch: '风', py: 'fēng', en: 'wind', es: 'viento', origin: 'feng', real: false, poem: true, easy: true, word: { zh: '大风', py: 'dàfēng', en: 'strong wind' } },
        { ch: '雨', py: 'yǔ', en: 'rain', es: 'lluvia', origin: 'yu', real: true, poem: true, word: { zh: '下雨', py: 'xià yǔ', en: 'it rains' } },
        { ch: '花', py: 'huā', en: 'flower', es: 'flor', origin: 'hua', real: false, poem: true, parts: '艹 (plants) + 化 huà (also the sound)', word: { zh: '开花', py: 'kāihuā', en: 'to bloom' } },
        { ch: '夜', py: 'yè', en: 'night', es: 'noche', origin: 'ye', real: false, poem: true, parts: '亠 + 亻 (person) + 夕 (evening)', word: { zh: '夜里', py: 'yèli', en: 'at night' } }
      ],
      // Opening text (Chinese-class style: start from a whole text, then work on its words). Written for this app; needs native check.
      rhyme: {
        id: 'r1', title: { zh: '熊猫豆豆', py: 'Xióngmāo Dòudou', en: 'Doudou the panda' },
        lines: [
          { zh: '我是熊猫小豆豆，', py: 'Wǒ shì xióngmāo xiǎo Dòudou,', en: "I'm little Doudou the panda,", pic: 'doudou_hi', bg: 'morning' },
          { zh: '早上起床哈哈笑。', py: 'zǎoshang qǐchuáng hāhā xiào.', en: 'in the morning I get up laughing.', pic: 'qichuang', bg: 'morning' },
          { zh: '刷刷牙，洗洗脸，', py: 'Shuāshua yá, xǐxi liǎn,', en: 'Brush my teeth, wash my face,', pic: 'shuaya_xilian', bg: 'morning' },
          { zh: '穿好衣服吃早饭。', py: 'chuān hǎo yīfu chī zǎofàn.', en: 'get dressed and eat breakfast.', pic: 'chizaofan', bg: 'morning' },
          { zh: '姐姐送我去上学，', py: 'Jiějie sòng wǒ qù shàngxué,', en: 'My big sister takes me to school,', pic: 'jiejie_school', bg: 'day' },
          { zh: '爷爷奶奶说再见。', py: 'yéye nǎinai shuō zàijiàn.', en: "Grandpa and Grandma (dad's parents) say goodbye.", pic: 'grandparents_bye', bg: 'day' },
          { zh: '晚上回家洗个澡，', py: 'Wǎnshang huí jiā xǐ ge zǎo,', en: 'In the evening I come home and have a bath,', pic: 'xizao', bg: 'evening' },
          { zh: '外公外婆说你好。', py: 'wàigōng wàipó shuō nǐ hǎo.', en: "Grandpa and Grandma (mum's parents) say hello.", pic: 'call_grandparents', bg: 'evening' },
          { zh: '然后上床睡觉觉，', py: 'Ránhòu shàng chuáng shuì jiàojiao,', en: 'Then I get into bed to sleep,', pic: 'shuijiao', bg: 'night' },
          { zh: '月亮弯弯对我笑。', py: 'yuèliang wānwān duì wǒ xiào.', en: 'and the curved moon smiles at me.', pic: 'moon_smile', bg: 'night' }
        ],
        diegoLines: 6,
        questions: [
          { q: { zh: '谁送豆豆去上学？', py: 'Shéi sòng Dòudou qù shàngxué?' }, options: ['jiejie', 'gege', 'nainai'], answer: 'jiejie', lv: 1 },
          { q: { zh: '早上，豆豆吃什么？', py: 'Zǎoshang, Dòudou chī shénme?' }, options: ['chizaofan', 'xizao', 'shuijiao'], answer: 'chizaofan', lv: 1 },
          { q: { zh: '晚上，豆豆回家做什么？', py: 'Wǎnshang, Dòudou huí jiā zuò shénme?' }, options: ['xizao', 'shangxue', 'qichuang'], answer: 'xizao', lv: 1 },
          { q: { zh: '洗澡以后，豆豆做什么？', py: 'Xǐzǎo yǐhòu, Dòudou zuò shénme?' }, options: ['shuijiao', 'chizaofan', 'shangxue'], answer: 'shuijiao', lv: 2 }
        ]
      },
      // Poem corner (child 1): classical poem, public domain. 孟浩然《春晓》
      poem: {
        id: 'p1', title: { zh: '春晓', py: 'Chūn xiǎo', en: 'Spring morning' }, author: { zh: '孟浩然', py: 'Mèng Hàorán', en: 'Meng Haoran (Tang dynasty)' },
        lines: [
          { zh: '春眠不觉晓，', py: 'Chūn mián bù jué xiǎo,', en: 'Sleeping in spring, I miss the dawn;', pic: 'p_sleepin', bg: 'morning' },
          { zh: '处处闻啼鸟。', py: 'chùchù wén tí niǎo.', en: 'everywhere I hear birds singing.', pic: 'p_birds', bg: 'day' },
          { zh: '夜来风雨声，', py: 'Yè lái fēng yǔ shēng,', en: 'Last night, the sound of wind and rain;', pic: 'p_rain', bg: 'night' },
          { zh: '花落知多少。', py: 'huā luò zhī duōshǎo.', en: 'how many flowers have fallen?', pic: 'p_flowers', bg: 'day' }
        ],
        note: 'A classic first poem for Chinese children, as in Chinese class. Next: the word cards for 春 鸟 风 雨 花 夜.'
      },
      // Action game (listen and do). Parent confirms.
      actions: [
        { id: 'head', zh: '摸摸头', py: 'mōmo tóu', en: 'touch your head', pic: 'act_head', lv: 1 },
        { id: 'clap', zh: '拍拍手', py: 'pāipai shǒu', en: 'clap your hands', pic: 'act_clap', lv: 1 },
        { id: 'jump', zh: '跳一跳', py: 'tiào yi tiào', en: 'jump', pic: 'act_jump', lv: 1 },
        { id: 'up', zh: '举起手', py: 'jǔqǐ shǒu', en: 'raise your hands', pic: 'act_up', lv: 1 },
        { id: 'nose', zh: '摸摸鼻子', py: 'mōmo bízi', en: 'touch your nose', pic: 'act_nose', lv: 1 },
        { id: 'turn', zh: '转一圈', py: 'zhuàn yì quān', en: 'turn around', pic: 'act_turn', lv: 2 },
        { id: 'teeth', zh: '刷刷牙', py: 'shuāshua yá', en: 'brush your teeth', pic: 'shuaya', lv: 1 },
        { id: 'face', zh: '洗洗脸', py: 'xǐxi liǎn', en: 'wash your face', pic: 'xilian', lv: 1 },
        { id: 'sleep', zh: '睡觉', py: 'shuìjiào', en: 'go to sleep (pretend)', pic: 'shuijiao', lv: 1 },
        { id: 'getup', zh: '起床', py: 'qǐchuáng', en: 'get up', pic: 'qichuang', lv: 1 }
      ],
      // Movie time: vetted links (open outside the app). Checked: official source, Mandarin audio, age, fit with this module.
      movies: [
        { id: 'v1', title: '我的家人 (The Family)', source: 'Little Fox Chinese · official YouTube channel', url: 'https://www.youtube.com/watch?v=iPvYsKAgsM0', cost: 'Free',
          why: 'A short animated story about family members, from a channel made for children learning Chinese. Uses the family words from this module.', note: '' },
        { id: 'v2', title: '皮特猫 Pete the Cat · "Too Cool for School"', source: 'Prime Video (Amazon) · Mandarin audio', url: 'https://tv.apple.com/us/show/pete-el-gato/umc.cmc.27hvdqqhhynf1v3toq8gd9m0p', cost: 'Prime Video subscription',
          why: 'Episode 1: Pete chooses an outfit for picture day at school (穿衣服, 上学). Rated TV-Y.', note: 'Set the audio to Chinese (China mainland) in the player.' },
        { id: 'v3', title: '小猪佩奇 Peppa Pig (Mandarin)', source: 'Peppa Pig official Mandarin YouTube channel', url: 'https://www.youtube.com/@PeppaPigChineseOfficial', cost: 'Free',
          why: 'Everyday family life in short episodes. Pick an episode with 猪爷爷 / 猪奶奶 (Grandpa and Grandma Pig).', note: "Heads-up: in the Chinese dub, Mummy Pig's parents are called 猪爷爷 / 猪奶奶, although strictly they would be 外公 / 外婆. Worth pointing out to the older child." }
      ],
      afterWatch: [
        { zh: '你看到了谁？', py: 'Nǐ kàn dào le shéi?', en: 'Who did you see?' },
        { zh: '他们在做什么？', py: 'Tāmen zài zuò shénme?', en: 'What were they doing?' },
        { zh: '你最喜欢谁？', py: 'Nǐ zuì xǐhuan shéi?', en: 'Who did you like best?' }
      ],
      stories: [
        {
          id: 's1', title: { zh: '豆豆的一天', py: 'Dòudou de yì tiān', en: "Doudou's day" },
          pages: [
            { zh: '早上，豆豆起床了。', py: 'Zǎoshang, Dòudou qǐchuáng le.', en: 'In the morning, Doudou gets up.', pic: 'qichuang', bg: 'morning' },
            { zh: '他先刷牙，然后洗脸。', py: 'Tā xiān shuāyá, ránhòu xǐliǎn.', en: 'First he brushes his teeth, then he washes his face.', pic: 'shuaya_xilian', bg: 'morning' },
            { zh: '豆豆自己穿衣服。', py: 'Dòudou zìjǐ chuān yīfu.', en: 'Doudou gets dressed by himself.', pic: 'chuanyifu', bg: 'morning' },
            { zh: '奶奶做了包子，豆豆吃早饭。', py: 'Nǎinai zuò le bāozi, Dòudou chī zǎofàn.', en: 'Grandma made buns, and Doudou eats breakfast.', pic: 'nainai_baozi', bg: 'morning' },
            { zh: '姐姐送豆豆去上学。', py: 'Jiějie sòng Dòudou qù shàngxué.', en: 'His big sister takes Doudou to school.', pic: 'jiejie_school', bg: 'day' },
            { zh: '晚上，豆豆洗澡，然后睡觉。晚安，豆豆！', py: 'Wǎnshang, Dòudou xǐzǎo, ránhòu shuìjiào. Wǎn’ān, Dòudou!', en: 'In the evening, Doudou has a bath, then goes to sleep. Good night, Doudou!', pic: 'shuijiao', bg: 'night' }
          ],
          questions: [
            { q: { zh: '豆豆先刷牙还是先洗脸？', py: 'Dòudou xiān shuāyá háishi xiān xǐliǎn?' }, options: ['shuaya', 'xilian'], answer: 'shuaya', lv: 1 },
            { q: { zh: '谁做了包子？', py: 'Shéi zuò le bāozi?' }, options: ['nainai', 'yeye', 'jiejie'], answer: 'nainai', lv: 1 },
            { q: { zh: '谁送豆豆去上学？', py: 'Shéi sòng Dòudou qù shàngxué?' }, options: ['gege', 'jiejie', 'waipo'], answer: 'jiejie', lv: 1 },
            { q: { zh: '晚上，豆豆洗澡以后做什么？', py: 'Wǎnshang, Dòudou xǐzǎo yǐhòu zuò shénme?' }, options: ['chizaofan', 'shuijiao', 'shangxue'], answer: 'shuijiao', lv: 2 }
          ]
        },
        {
          id: 's2', title: { zh: '乐乐的大家庭', py: 'Lèle de dà jiātíng', en: "Lele's big family" },
          pages: [
            { zh: '这是乐乐的家。', py: 'Zhè shì Lèle de jiā.', en: "This is Lele's family.", pic: 'family_all', bg: 'day' },
            { zh: '爸爸的爸爸是爷爷，爸爸的妈妈是奶奶。', py: 'Bàba de bàba shì yéye, bàba de māma shì nǎinai.', en: "Dad's dad is Yeye, dad's mum is Nainai.", pic: 'dad_side', bg: 'day' },
            { zh: '妈妈的爸爸是外公，妈妈的妈妈是外婆。', py: 'Māma de bàba shì wàigōng, māma de māma shì wàipó.', en: "Mum's dad is Waigong, mum's mum is Waipo.", pic: 'mum_side', bg: 'day' },
            { zh: '乐乐是姐姐，豆豆是弟弟。', py: 'Lèle shì jiějie, Dòudou shì dìdi.', en: 'Lele is the big sister, and Doudou is the little brother.', pic: 'siblings', bg: 'day' },
            { zh: '乐乐比豆豆大，豆豆比乐乐小。', py: 'Lèle bǐ Dòudou dà, Dòudou bǐ Lèle xiǎo.', en: 'Lele is older than Doudou, and Doudou is younger than Lele.', pic: 'siblings', bg: 'day' },
            { zh: '周末，大家一起吃饭。真热闹！', py: 'Zhōumò, dàjiā yìqǐ chīfàn. Zhēn rènao!', en: 'At the weekend, everyone eats together. So lively!', pic: 'family_dinner', bg: 'evening' }
          ],
          questions: [
            { q: { zh: '妈妈的妈妈是谁？', py: 'Māma de māma shì shéi?' }, options: ['nainai', 'waipo'], answer: 'waipo', lv: 1 },
            { q: { zh: '谁比乐乐小？', py: 'Shéi bǐ Lèle xiǎo?' }, options: ['jiejie', 'didi'], answer: 'didi', lv: 1 },
            { q: { zh: '爸爸的爸爸是谁？', py: 'Bàba de bàba shì shéi?' }, options: ['yeye', 'waigong', 'gege'], answer: 'yeye', lv: 2 }
          ]
        }
      ],
      dialogues: [
        { id: 'd1', lv: 2, q: { zh: '你早上几点起床？', py: 'Nǐ zǎoshang jǐ diǎn qǐchuáng?' }, a: { zh: '我早上七点起床。', py: 'Wǒ zǎoshang qī diǎn qǐchuáng.' }, pic: 'clock' },
        { id: 'd2', lv: 1, q: { zh: '你先刷牙还是先洗脸？', py: 'Nǐ xiān shuāyá háishi xiān xǐliǎn?' }, a: { zh: '我先刷牙，然后洗脸。', py: 'Wǒ xiān shuāyá, ránhòu xǐliǎn.' }, pic: 'shuaya_xilian' },
        { id: 'd3', lv: 1, q: { zh: '你家有谁？', py: 'Nǐ jiā yǒu shéi?' },
          a: { zh: '我家有爸爸、妈妈、弟弟和我。', py: 'Wǒ jiā yǒu bàba, māma, dìdi hé wǒ.' },
          aYounger: { zh: '我家有爸爸、妈妈、姐姐和我。', py: 'Wǒ jiā yǒu bàba, māma, jiějie hé wǒ.' }, pic: 'family_all' },
        { id: 'd4', lv: 1, q: { zh: '你的外婆住在哪里？', py: 'Nǐ de wàipó zhù zài nǎli?' }, a: { zh: '我的外婆住在西班牙。', py: 'Wǒ de wàipó zhù zài Xībānyá.' }, pic: 'waipo_spain' },
        { id: 'd5', lv: 2, q: { zh: '晚上睡觉以前，你做什么？', py: 'Wǎnshang shuìjiào yǐqián, nǐ zuò shénme?' }, a: { zh: '我先洗澡，再刷牙，然后睡觉。', py: 'Wǒ xiān xǐzǎo, zài shuāyá, ránhòu shuìjiào.' }, pic: 'bedtime_routine' }
      ]
    }
    ,
    {
      id: 'm2', live: true,
      title: { zh: '去西班牙过新年', py: 'Qù Xībānyá guò xīnnián', en: 'Off to Spain for New Year', es: 'A España por Año Nuevo' },
      chapterZh: '第二章', chapterEn: 'Chapter 2',
      poem: {
        id: 'p2', title: { zh: '静夜思', py: 'Jìng yè sī', en: 'Quiet night thoughts' }, author: { zh: '李白', py: 'Lǐ Bái', en: 'Li Bai (Tang dynasty)' },
        lines: [
          { zh: '床前明月光，', py: 'Chuáng qián míng yuè guāng,', en: 'Before my bed, bright moonlight;', pic: 'p_bedmoon', bg: 'night' },
          { zh: '疑是地上霜。', py: 'yí shì dì shàng shuāng.', en: 'I wonder if it is frost on the ground.', pic: 'p_frost', bg: 'night' },
          { zh: '举头望明月，', py: 'Jǔ tóu wàng míng yuè,', en: 'I raise my head to look at the bright moon,', pic: 'act_lookup', bg: 'night' },
          { zh: '低头思故乡。', py: 'dī tóu sī gùxiāng.', en: 'I lower my head and think of home.', pic: 'act_lookdown', bg: 'night' }
        ],
        note: "Li Bai's most famous poem. Next: the word cards for 床 明 光 地 头 上."
      },
      rhyme: {
        id: 'r2', title: { zh: '去西班牙', py: 'Qù Xībānyá', en: 'Off to Spain' },
        lines: [
          { zh: '我们一家坐飞机，', py: 'Wǒmen yì jiā zuò fēijī,', en: 'Our whole family takes a plane,', pic: 'zuofeiji', bg: 'day' },
          { zh: '飞呀飞呀到西班牙。', py: 'fēi ya fēi ya dào Xībānyá.', en: 'flying, flying all the way to Spain.', pic: 'feiji', bg: 'day' },
          { zh: '外公外婆来接我，', py: 'Wàigōng wàipó lái jiē wǒ,', en: 'Grandpa and Grandma come to pick me up,', pic: 'jichang', bg: 'day' },
          { zh: '抱一抱，笑哈哈。', py: 'bào yi bào, xiào hāhā.', en: 'a big hug, ha ha ha!', pic: 'yongbao', bg: 'day' },
          { zh: '天气冷，下雪啦，', py: 'Tiānqì lěng, xià xuě la,', en: "It's cold, it's snowing,", pic: 'xue', bg: 'day' },
          { zh: '穿好外套堆雪人。', py: 'chuān hǎo wàitào duī xuěrén.', en: 'I put on my coat and build a snowman.', pic: 'snowman', bg: 'day' },
          { zh: '新年到，放烟花，', py: 'Xīnnián dào, fàng yānhuā,', en: 'New Year is here, fireworks go up,', pic: 'yanhua', bg: 'night' },
          { zh: '十二颗葡萄吃完啦！', py: "shí'èr kē pútao chī wán la!", en: 'twelve grapes, all eaten!', pic: 'putao', bg: 'night' },
          { zh: '晚上看着大月亮，', py: 'Wǎnshang kànzhe dà yuèliang,', en: 'At night I look at the big moon,', pic: 'yueliang', bg: 'night' },
          { zh: '新年快乐，我爱家！', py: 'Xīnnián kuàilè, wǒ ài jiā!', en: 'Happy New Year, I love my family!', pic: 'family_all', bg: 'evening' }
        ],
        questions: [
          { q: { zh: '豆豆坐什么去西班牙？', py: 'Dòudou zuò shénme qù Xībānyá?' }, options: ['feiji', 'xinglixiang', 'liwu'], answer: 'feiji', lv: 1 },
          { q: { zh: '豆豆和外婆做什么？', py: 'Dòudou hé wàipó zuò shénme?' }, options: ['yongbao', 'huijia', 'xiang'], answer: 'yongbao', lv: 1 },
          { q: { zh: '新年的时候，大家吃什么？', py: 'Xīnnián de shíhou, dàjiā chī shénme?' }, options: ['putao', 'liwu', 'huzhao'], answer: 'putao', lv: 1 },
          { q: { zh: '天气怎么样？', py: 'Tiānqì zěnmeyàng?' }, options: ['leng', 'kaixin', 'xingxing'], answer: 'leng', lv: 2 }
        ]
      },
      words: [
        { id: 'feiji', zh: '飞机', py: 'fēijī', en: 'plane', es: 'avión', pic: 'feiji', lv: 1, s: { zh: '飞机飞得很高。', py: 'Fēijī fēi de hěn gāo.' } },
        { id: 'jichang', zh: '机场', py: 'jīchǎng', en: 'airport', es: 'aeropuerto', pic: 'jichang', lv: 1, s: { zh: '我们到机场了。', py: 'Wǒmen dào jīchǎng le.' } },
        { id: 'xinglixiang', zh: '行李箱', py: 'xínglixiāng', en: 'suitcase', es: 'maleta', pic: 'xinglixiang', lv: 1, s: { zh: '爸爸拿行李箱。', py: 'Bàba ná xínglixiāng.' } },
        { id: 'huzhao', zh: '护照', py: 'hùzhào', en: 'passport', es: 'pasaporte', pic: 'huzhao', lv: 1, s: { zh: '妈妈拿护照。', py: 'Māma ná hùzhào.' } },
        { id: 'xibanya', zh: '西班牙', py: 'Xībānyá', en: 'Spain', es: 'España', pic: 'spain', lv: 1, s: { zh: '外婆住在西班牙。', py: 'Wàipó zhù zài Xībānyá.' } },
        { id: 'liwu', zh: '礼物', py: 'lǐwù', en: 'present', es: 'regalo', pic: 'liwu', lv: 1, s: { zh: '外婆给我一个礼物。', py: 'Wàipó gěi wǒ yí ge lǐwù.' } },
        { id: 'xinnian', zh: '新年', py: 'xīnnián', en: 'New Year', es: 'Año Nuevo', pic: 'xinnian', lv: 1, s: { zh: '新年快乐！', py: 'Xīnnián kuàilè!' } },
        { id: 'yanhua', zh: '烟花', py: 'yānhuā', en: 'fireworks', es: 'fuegos artificiales', pic: 'yanhua', lv: 1, s: { zh: '天上有很多烟花。', py: 'Tiānshang yǒu hěn duō yānhuā.' } },
        { id: 'shengdanshu', zh: '圣诞树', py: 'Shèngdànshù', en: 'Christmas tree', es: 'árbol de Navidad', pic: 'shengdanshu', lv: 1, s: { zh: '圣诞树很漂亮。', py: 'Shèngdànshù hěn piàoliang.' } },
        { id: 'yueliang', zh: '月亮', py: 'yuèliang', en: 'moon', es: 'luna', pic: 'yueliang', lv: 1, s: { zh: '月亮又大又亮。', py: 'Yuèliang yòu dà yòu liàng.' } },
        { id: 'leng', zh: '冷', py: 'lěng', en: 'cold', es: 'frío', pic: 'leng', lv: 1, s: { zh: '今天好冷啊！', py: 'Jīntiān hǎo lěng a!' } },
        { id: 'kaixin', zh: '开心', py: 'kāixīn', en: 'happy', es: 'contento', pic: 'kaixin', lv: 1, s: { zh: '豆豆很开心。', py: 'Dòudou hěn kāixīn.' } },
        { id: 'zuofeiji', zh: '坐飞机', py: 'zuò fēijī', en: 'to take a plane', es: 'ir en avión', pic: 'zuofeiji', lv: 2, s: { zh: '我们坐飞机去西班牙。', py: 'Wǒmen zuò fēijī qù Xībānyá.' } },
        { id: 'huijia', zh: '回家', py: 'huí jiā', en: 'to go home', es: 'volver a casa', pic: 'huijia', lv: 2, s: { zh: '晚上我们回家。', py: 'Wǎnshang wǒmen huí jiā.' } },
        { id: 'xiang', zh: '想', py: 'xiǎng', en: 'to miss, to think of', es: 'echar de menos', pic: 'xiang', lv: 2, s: { zh: '我想外婆。', py: 'Wǒ xiǎng wàipó.' } },
        { id: 'mingtian', zh: '明天', py: 'míngtiān', en: 'tomorrow', es: 'mañana', pic: 'mingtian', lv: 2, s: { zh: '明天我们去西班牙。', py: 'Míngtiān wǒmen qù Xībānyá.' } },
        { id: 'xingxing', zh: '星星', py: 'xīngxing', en: 'stars', es: 'estrellas', pic: 'xingxing', lv: 2, s: { zh: '天上有很多星星。', py: 'Tiānshang yǒu hěn duō xīngxing.' } },
        { id: 'putao', zh: '葡萄', py: 'pútao', en: 'grapes', es: 'uvas', pic: 'putao', lv: 2, s: { zh: '新年我们吃十二颗葡萄。', py: "Xīnnián wǒmen chī shí'èr kē pútao." } },
        { id: 'xue', zh: '雪', py: 'xuě', en: 'snow', es: 'nieve', pic: 'xue', lv: 2, s: { zh: '下雪了！', py: 'Xià xuě le!' } },
        { id: 'yongbao', zh: '拥抱', py: 'yōngbào', en: 'to hug', es: 'abrazar', pic: 'yongbao', lv: 2, s: { zh: '我和外婆拥抱。', py: 'Wǒ hé wàipó yōngbào.' } }
      ],
      tonePairs: [
        { a: { zh: '鱼', py: 'yú', tone: 2, pic: 'fish', en: 'fish' }, b: { zh: '雨', py: 'yǔ', tone: 3, pic: 'p_rain', en: 'rain' } },
        { a: { zh: '盐', py: 'yán', tone: 2, pic: 'salt', en: 'salt' }, b: { zh: '眼', py: 'yǎn', tone: 3, pic: 'eye', en: 'eye' } },
        { a: { zh: '包', py: 'bāo', tone: 1, pic: 'baozi', en: 'steamed bun' }, b: { zh: '抱', py: 'bào', tone: 4, pic: 'yongbao', en: 'to hug' } },
        { a: { zh: '汤', py: 'tāng', tone: 1, pic: 'soup', en: 'soup' }, b: { zh: '躺', py: 'tǎng', tone: 3, pic: 'lie', en: 'to lie down' } }
      ],
      chars: [
        { ch: '床', py: 'chuáng', en: 'bed', es: 'cama', real: false, poem: true, parts: '广 (a roof) + 木 (wood)', word: { zh: '起床', py: 'qǐchuáng', en: 'get up' } },
        { ch: '明', py: 'míng', en: 'bright', es: 'brillante', real: false, poem: true, parts: '日 (sun) + 月 (moon)', word: { zh: '明天', py: 'míngtiān', en: 'tomorrow' } },
        { ch: '光', py: 'guāng', en: 'light', es: 'luz', real: false, poem: true, word: { zh: '月光', py: 'yuèguāng', en: 'moonlight' } },
        { ch: '地', py: 'dì', en: 'ground', es: 'suelo', real: false, poem: true, parts: '土 (earth: the meaning) + 也 (the sound)', word: { zh: '地上', py: 'dìshang', en: 'on the ground' } },
        { ch: '头', py: 'tóu', en: 'head', es: 'cabeza', real: false, poem: true, easy: true, word: { zh: '头发', py: 'tóufa', en: 'hair' } },
        { ch: '上', py: 'shàng', en: 'up, on', es: 'arriba', real: true, poem: true, easy: true, word: { zh: '上学', py: 'shàngxué', en: 'go to school' } },
        { ch: '飞', py: 'fēi', en: 'to fly', es: 'volar', real: false, word: { zh: '飞机', py: 'fēijī', en: 'plane' } },
        { ch: '火', py: 'huǒ', en: 'fire', es: 'fuego', real: true, word: { zh: '火车', py: 'huǒchē', en: 'train' } },
        { ch: '水', py: 'shuǐ', en: 'water', es: 'agua', real: true, parts: 'On the left it becomes 氵: 洗 (wash), 澡 (bath), 汤 (soup)', word: { zh: '喝水', py: 'hē shuǐ', en: 'drink water' } },
        { ch: '门', py: 'mén', en: 'door', es: 'puerta', real: true, word: { zh: '开门', py: 'kāi mén', en: 'open the door' } }
      ],
      stories: [
        {
          id: 's3', title: { zh: '去西班牙', py: 'Qù Xībānyá', en: 'Going to Spain' },
          pages: [
            { zh: '明天我们去西班牙。豆豆很开心！', py: 'Míngtiān wǒmen qù Xībānyá. Dòudou hěn kāixīn!', en: "Tomorrow we're going to Spain. Doudou is very happy!", pic: 'mingtian', bg: 'evening' },
            { zh: '妈妈拿护照，爸爸拿行李箱。', py: 'Māma ná hùzhào, bàba ná xínglixiāng.', en: 'Mum takes the passports, Dad takes the suitcase.', pic: 'pack', bg: 'day' },
            { zh: '我们到机场了。飞机好大啊！', py: 'Wǒmen dào jīchǎng le. Fēijī hǎo dà a!', en: "We're at the airport. The plane is so big!", pic: 'jichang', bg: 'day' },
            { zh: '晚上，豆豆在飞机上看星星。', py: 'Wǎnshang, Dòudou zài fēijī shang kàn xīngxing.', en: 'At night, Doudou looks at the stars from the plane.', pic: 'zuofeiji_night', bg: 'night' },
            { zh: '外婆在机场等我们。豆豆跑过去拥抱外婆。', py: 'Wàipó zài jīchǎng děng wǒmen. Dòudou pǎo guòqu yōngbào wàipó.', en: 'Grandma waits for us at the airport. Doudou runs over and hugs her.', pic: 'yongbao', bg: 'day' }
          ],
          questions: [
            { q: { zh: '豆豆坐什么去西班牙？', py: 'Dòudou zuò shénme qù Xībānyá?' }, options: ['feiji', 'xinglixiang', 'liwu'], answer: 'feiji', lv: 1 },
            { q: { zh: '豆豆在飞机上看什么？', py: 'Dòudou zài fēijī shang kàn shénme?' }, options: ['xingxing', 'yanhua', 'xue'], answer: 'xingxing', lv: 1 },
            { q: { zh: '爸爸拿什么？', py: 'Bàba ná shénme?' }, options: ['xinglixiang', 'huzhao', 'putao'], answer: 'xinglixiang', lv: 1 },
            { q: { zh: '豆豆跑过去做什么？', py: 'Dòudou pǎo guòqu zuò shénme?' }, options: ['yongbao', 'huijia', 'xiang'], answer: 'yongbao', lv: 2 }
          ]
        },
        {
          id: 's4', title: { zh: '新年快乐', py: 'Xīnnián kuàilè', en: 'Happy New Year' },
          pages: [
            { zh: '西班牙很冷，下雪了。', py: 'Xībānyá hěn lěng, xià xuě le.', en: "It's very cold in Spain. It's snowing.", pic: 'xue', bg: 'day' },
            { zh: '乐乐和外公一起堆雪人。', py: 'Lèle hé wàigōng yìqǐ duī xuěrén.', en: 'Lele and Grandpa build a snowman together.', pic: 'snowman', bg: 'day' },
            { zh: '外婆给乐乐一个礼物。', py: 'Wàipó gěi Lèle yí ge lǐwù.', en: 'Grandma gives Lele a present.', pic: 's4_gift', bg: 'evening' },
            { zh: '晚上十二点，大家一起吃十二颗葡萄。', py: "Wǎnshang shí'èr diǎn, dàjiā yìqǐ chī shí'èr kē pútao.", en: 'At twelve at night, everyone eats twelve grapes together.', pic: 'putao', bg: 'night' },
            { zh: '天上有很多烟花。新年快乐！', py: 'Tiānshang yǒu hěn duō yānhuā. Xīnnián kuàilè!', en: 'The sky is full of fireworks. Happy New Year!', pic: 'yanhua', bg: 'night' }
          ],
          questions: [
            { q: { zh: '外婆给乐乐什么？', py: 'Wàipó gěi Lèle shénme?' }, options: ['liwu', 'putao', 'xue'], answer: 'liwu', lv: 1 },
            { q: { zh: '晚上十二点，大家吃什么？', py: "Wǎnshang shí'èr diǎn, dàjiā chī shénme?" }, options: ['putao', 'liwu', 'xinglixiang'], answer: 'putao', lv: 1 },
            { q: { zh: '天上有什么？', py: 'Tiānshang yǒu shénme?' }, options: ['yanhua', 'xue', 'feiji'], answer: 'yanhua', lv: 1 },
            { q: { zh: '西班牙冷不冷？', py: 'Xībānyá lěng bu lěng?' }, options: ['leng', 'kaixin', 'yueliang'], answer: 'leng', lv: 2 }
          ]
        }
      ],
      dialogues: [
        { id: 'd6', lv: 1, q: { zh: '你坐什么去西班牙？', py: 'Nǐ zuò shénme qù Xībānyá?' }, a: { zh: '我坐飞机去西班牙。', py: 'Wǒ zuò fēijī qù Xībānyá.' }, pic: 'feiji' },
        { id: 'd7', lv: 1, q: { zh: '你想谁了？', py: 'Nǐ xiǎng shéi le?' }, a: { zh: '我想外公外婆了。', py: 'Wǒ xiǎng wàigōng wàipó le.' }, pic: 'xiang' },
        { id: 'd8', lv: 1, q: { zh: '西班牙冷不冷？', py: 'Xībānyá lěng bu lěng?' }, a: { zh: '西班牙很冷。', py: 'Xībānyá hěn lěng.' }, pic: 'leng' },
        { id: 'd9', lv: 2, q: { zh: '新年的时候你吃什么？', py: 'Xīnnián de shíhou nǐ chī shénme?' }, a: { zh: '我吃十二颗葡萄。', py: "Wǒ chī shí'èr kē pútao." }, pic: 'putao' },
        { id: 'd10', lv: 1, q: { zh: '新年快乐！', py: 'Xīnnián kuàilè!' }, a: { zh: '新年快乐！', py: 'Xīnnián kuàilè!' }, pic: 'yanhua' }
      ],
      actions: [
        { id: 'fly', zh: '飞一飞', py: 'fēi yi fēi', en: 'fly like a plane', pic: 'act_fly', lv: 1 },
        { id: 'hug', zh: '抱一抱', py: 'bào yi bào', en: 'give a hug', pic: 'yongbao', lv: 1 },
        { id: 'cold', zh: '好冷啊', py: 'hǎo lěng a', en: "shiver: it's cold!", pic: 'leng', lv: 1 },
        { id: 'lookup', zh: '抬头看月亮', py: 'táitóu kàn yuèliang', en: 'look up at the moon', pic: 'act_lookup', lv: 1 },
        { id: 'lookdown', zh: '低头看地上', py: 'dītóu kàn dìshang', en: 'look down at the ground', pic: 'act_lookdown', lv: 1 },
        { id: 'grapes', zh: '吃葡萄', py: 'chī pútao', en: 'eat grapes', pic: 'putao', lv: 1 },
        { id: 'clap2', zh: '拍拍手', py: 'pāipai shǒu', en: 'clap your hands', pic: 'act_clap', lv: 1 },
        { id: 'jump2', zh: '跳一跳', py: 'tiào yi tiào', en: 'jump', pic: 'act_jump', lv: 1 }
      ],
      orderPool: ['xinglixiang', 'huzhao', 'jichang', 'zuofeiji', 'yongbao', 'liwu', 'putao', 'yanhua'],
      toneSets: {
        yan: { py: ['yān', 'yán', 'yǎn', 'yàn'], zh: ['烟', '盐', '眼', '燕'], en: ['smoke', 'salt', 'eye', 'swallow (bird)'] },
        bao: { py: ['bāo', 'báo', 'bǎo', 'bào'], zh: ['包', '雹', '饱', '抱'], en: ['bun, bag', 'hail', 'full (after eating)', 'to hug'] }
      }
    },
    {
      id: 'm3', live: true, icon: 'chapter3',
      title: { zh: '学校生活', py: 'Xuéxiào shēnghuó', en: 'Life at school', es: 'La vida en el cole' },
      chapterZh: '第三章', chapterEn: 'Chapter 3',
      poem: {
        id: 'p3', title: { zh: '悯农', py: 'Mǐn nóng', en: 'Thinking of the farmers' }, author: { zh: '李绅', py: 'Lǐ Shēn', en: 'Li Shen (Tang dynasty)' },
        lines: [
          { zh: '锄禾日当午，', py: 'Chú hé rì dāng wǔ,', en: 'Hoeing the crops under the midday sun,', pic: 'p_farmer', bg: 'day' },
          { zh: '汗滴禾下土。', py: 'hàn dī hé xià tǔ.', en: 'sweat drips onto the soil below.', pic: 'p_sweat', bg: 'day' },
          { zh: '谁知盘中餐，', py: 'Shuí zhī pán zhōng cān,', en: 'Who knows that the food on our plate,', pic: 'p_plate', bg: 'day' },
          { zh: '粒粒皆辛苦。', py: 'lì lì jiē xīnkǔ.', en: 'every grain comes from hard work?', pic: 'p_grains', bg: 'day' }
        ],
        note: "Li Shen's poem, learned by children all over China: respect the food at school lunch. Next: the word cards for 午 下 土 中."
      },
      rhyme: {
        id: 'r3', title: { zh: '下课了', py: 'Xià kè le', en: 'Break time' },
        lines: [
          { zh: '铃声响，下课啦，', py: 'Língshēng xiǎng, xià kè la,', en: 'The bell rings, class is over,', pic: 'xiake', bg: 'day' },
          { zh: '同学们，排好队，', py: 'tóngxuémen, pái hǎo duì,', en: 'everyone, line up nicely,', pic: 'paidui', bg: 'day' },
          { zh: '跑到操场玩滑梯。', py: 'pǎo dào cāochǎng wán huátī.', en: 'run to the playground to play on the slide.', pic: 'huati', bg: 'day' },
          { zh: '你一次，我一次，', py: 'Nǐ yí cì, wǒ yí cì,', en: 'Your turn, my turn,', pic: 'lunliu', bg: 'day' },
          { zh: '轮流玩，真开心。', py: 'lúnliú wán, zhēn kāixīn.', en: 'taking turns is so much fun.', pic: 'yiqiwan', bg: 'day' },
          { zh: '朋友摔倒了，', py: 'Péngyou shuāidǎo le,', en: 'My friend falls down,', pic: 'bangmang', bg: 'day' },
          { zh: '我来帮帮他。', py: 'wǒ lái bāngbang tā.', en: "I'll help him up.", pic: 'bangmang', bg: 'day' },
          { zh: '我有饼干和你分享，', py: 'Wǒ yǒu bǐnggān hé nǐ fēnxiǎng,', en: "I've got biscuits, I'll share them with you,", pic: 'fenxiang', bg: 'day' },
          { zh: '好朋友，手拉手，', py: 'hǎo péngyou, shǒu lā shǒu,', en: 'good friends, hand in hand,', pic: 'tongxue', bg: 'day' },
          { zh: '一起回教室上课去！', py: 'yìqǐ huí jiàoshì shàng kè qù!', en: 'back to the classroom together for class!', pic: 'shangke', bg: 'day' }
        ],
        questions: [
          { q: { zh: '下课了，同学们先做什么？', py: 'Xià kè le, tóngxuémen xiān zuò shénme?' }, options: ['paidui', 'wufan', 'jushou'], answer: 'paidui', lv: 1 },
          { q: { zh: '他们在操场玩什么？', py: 'Tāmen zài cāochǎng wán shénme?' }, options: ['huati', 'qiuqian', 'zhuomicang'], answer: 'huati', lv: 1 },
          { q: { zh: '朋友摔倒了，我做什么？', py: 'Péngyou shuāidǎo le, wǒ zuò shénme?' }, options: ['bangmang', 'jie', 'huida'], answer: 'bangmang', lv: 1 },
          { q: { zh: '玩滑梯的时候，大家怎么玩？', py: 'Wán huátī de shíhou, dàjiā zěnme wán?' }, options: ['lunliu', 'anjing', 'ying'], answer: 'lunliu', lv: 2 }
        ]
      },
      words: [
        { id: 'tongxue', zh: '同学', py: 'tóngxué', en: 'classmate', es: 'compañero de clase', pic: 'tongxue', lv: 1, s: { zh: '小明是我的同学。', py: 'Xiǎomíng shì wǒ de tóngxué.' } },
        { id: 'caochang', zh: '操场', py: 'cāochǎng', en: 'playground', es: 'patio', pic: 'caochang', lv: 1, s: { zh: '下课了，我们去操场。', py: 'Xià kè le, wǒmen qù cāochǎng.' } },
        { id: 'huati', zh: '滑梯', py: 'huátī', en: 'slide', es: 'tobogán', pic: 'huati', lv: 1, s: { zh: '滑梯好高啊！', py: 'Huátī hǎo gāo a!' } },
        { id: 'qiuqian', zh: '秋千', py: 'qiūqiān', en: 'swing', es: 'columpio', pic: 'qiuqian', lv: 1, s: { zh: '我喜欢荡秋千。', py: 'Wǒ xǐhuan dàng qiūqiān.' } },
        { id: 'paidui', zh: '排队', py: 'pái duì', en: 'to line up', es: 'ponerse en fila', pic: 'paidui', lv: 1, s: { zh: '大家排队玩滑梯。', py: 'Dàjiā pái duì wán huátī.' } },
        { id: 'jushou', zh: '举手', py: 'jǔ shǒu', en: 'to raise your hand', es: 'levantar la mano', pic: 'jushou', lv: 1, s: { zh: '想说话要先举手。', py: 'Xiǎng shuō huà yào xiān jǔ shǒu.' } },
        { id: 'wufan', zh: '午饭', py: 'wǔfàn', en: 'lunch', es: 'comida', pic: 'wufan', lv: 1, s: { zh: '中午我们一起吃午饭。', py: 'Zhōngwǔ wǒmen yìqǐ chī wǔfàn.' } },
        { id: 'xiake', zh: '下课', py: 'xià kè', en: 'class is over', es: 'salir de clase', pic: 'xiake', lv: 1, s: { zh: '下课了，我们去玩吧！', py: 'Xià kè le, wǒmen qù wán ba!' } },
        { id: 'yiqiwan', zh: '一起玩', py: 'yìqǐ wán', en: 'to play together', es: 'jugar juntos', pic: 'yiqiwan', lv: 1, s: { zh: '我可以和你一起玩吗？', py: 'Wǒ kěyǐ hé nǐ yìqǐ wán ma?' } },
        { id: 'bangmang', zh: '帮忙', py: 'bāng máng', en: 'to help', es: 'ayudar', pic: 'bangmang', lv: 1, s: { zh: '你可以帮我一个忙吗？', py: 'Nǐ kěyǐ bāng wǒ yí ge máng ma?' } },
        { id: 'jie', zh: '借', py: 'jiè', en: 'to lend, to borrow', es: 'prestar, pedir prestado', pic: 'jie', lv: 1, s: { zh: '我借给你一支笔。', py: 'Wǒ jiè gěi nǐ yì zhī bǐ.' } },
        { id: 'huida', zh: '回答', py: 'huídá', en: 'to answer', es: 'contestar', pic: 'huida', lv: 1, s: { zh: '豆豆回答老师的问题。', py: 'Dòudou huídá lǎoshī de wèntí.' } },
        { id: 'lunliu', zh: '轮流', py: 'lúnliú', en: 'to take turns', es: 'turnarse', pic: 'lunliu', lv: 2, s: { zh: '我们轮流玩秋千。', py: 'Wǒmen lúnliú wán qiūqiān.' } },
        { id: 'fenxiang', zh: '分享', py: 'fēnxiǎng', en: 'to share', es: 'compartir', pic: 'fenxiang', lv: 2, s: { zh: '我和同学分享饼干。', py: 'Wǒ hé tóngxué fēnxiǎng bǐnggān.' } },
        { id: 'ying', zh: '赢', py: 'yíng', en: 'to win', es: 'ganar', pic: 'ying', lv: 2, s: { zh: '我们赢了！', py: 'Wǒmen yíng le!' } },
        { id: 'shu', zh: '输', py: 'shū', en: 'to lose (a game)', es: 'perder', pic: 'shu', lv: 2, s: { zh: '输了也没关系。', py: 'Shū le yě méi guānxi.' } },
        { id: 'guize', sayS: true, zh: '规则', py: 'guīzé', en: 'rules', es: 'reglas', pic: 'guize', lv: 2, s: { zh: '玩游戏要遵守规则。', py: 'Wán yóuxì yào zūnshǒu guīzé.' } },
        { id: 'wenti', zh: '问题', py: 'wèntí', en: 'question', es: 'pregunta', pic: 'wenti', lv: 2, s: { zh: '老师问了一个问题。', py: 'Lǎoshī wèn le yí ge wèntí.' } },
        { id: 'anjing', zh: '安静', py: 'ānjìng', en: 'quiet', es: 'en silencio', pic: 'anjing', lv: 2, s: { zh: '上课的时候要安静。', py: 'Shàng kè de shíhou yào ānjìng.' } },
        { id: 'zhuomicang', zh: '捉迷藏', py: 'zhuōmícáng', en: 'hide-and-seek', es: 'escondite', pic: 'zhuomicang', lv: 2, s: { zh: '我们一起玩捉迷藏吧！', py: 'Wǒmen yìqǐ wán zhuōmícáng ba!' } }
      ],
      tonePairs: [
        { a: { zh: '猪', py: 'zhū', tone: 1, pic: 't_pig', en: 'pig' }, b: { zh: '竹', py: 'zhú', tone: 2, pic: 't_bamboo', en: 'bamboo' } },
        { a: { zh: '鼻', py: 'bí', tone: 2, pic: 'act_nose', en: 'nose' }, b: { zh: '笔', py: 'bǐ', tone: 3, pic: 't_pencil', en: 'pencil' } },
        { a: { zh: '跑', py: 'pǎo', tone: 3, pic: 't_run', en: 'to run' }, b: { zh: '泡', py: 'pào', tone: 4, pic: 't_bubbles', en: 'bubble' } },
        { a: { zh: '衣', py: 'yī', tone: 1, pic: 'chuanyifu', en: 'clothes' }, b: { zh: '椅', py: 'yǐ', tone: 3, pic: 't_chair', en: 'chair' } }
      ],
      toneSets: {
        zhu: { py: ['zhū', 'zhú', 'zhǔ', 'zhù'], zh: ['猪', '竹', '煮', '住'], en: ['pig', 'bamboo', 'to boil, to cook', 'to live'] },
        pao: { py: ['pāo', 'páo', 'pǎo', 'pào'], zh: ['抛', '袍', '跑', '泡'], en: ['to throw', 'robe', 'to run', 'bubble'] }
      },
      chars: [
        { ch: '午', py: 'wǔ', en: 'noon', es: 'mediodía', real: false, poem: true, word: { zh: '中午', py: 'zhōngwǔ', en: 'noon' } },
        { ch: '下', py: 'xià', en: 'down, below', es: 'abajo', real: true, poem: true, easy: true, word: { zh: '下课', py: 'xià kè', en: 'class is over' } },
        { ch: '土', py: 'tǔ', en: 'soil, earth', es: 'tierra', real: true, poem: true, easy: true, parts: 'Also a part of 地', word: { zh: '土豆', py: 'tǔdòu', en: 'potato' } },
        { ch: '中', py: 'zhōng', en: 'middle', es: 'en medio', real: true, poem: true, word: { zh: '中文', py: 'Zhōngwén', en: 'Chinese (language)' } },
        { ch: '学', py: 'xué', en: 'to learn', es: 'aprender', real: false, parts: '⺍ + 冖 (a roof) + 子 (child)', word: { zh: '学校', py: 'xuéxiào', en: 'school' } },
        { ch: '手', py: 'shǒu', en: 'hand', es: 'mano', real: true, parts: 'On the left it becomes 扌: 拍 (clap), 抱 (hug)', word: { zh: '举手', py: 'jǔ shǒu', en: 'raise your hand' } },
        { ch: '友', py: 'yǒu', en: 'friend', es: 'amigo', real: true, parts: 'Two hands joined (又 is a hand)', word: { zh: '朋友', py: 'péngyou', en: 'friend' } },
        { ch: '本', py: 'běn', en: 'root; measure word for books', es: 'raíz; (para contar libros)', real: true, parts: '木 (tree) + 一 (a mark at the root)', word: { zh: '本子', py: 'běnzi', en: 'notebook' } }
      ],
      stories: [
        {
          id: 's5', title: { zh: '一起玩', py: 'Yìqǐ wán', en: 'Playing together' },
          pages: [
            { zh: '下课了！豆豆跑到操场。', py: 'Xià kè le! Dòudou pǎo dào cāochǎng.', en: 'Class is over! Doudou runs to the playground.', pic: 'caochang', bg: 'day' },
            { zh: '滑梯前面有很多同学，大家在排队。', py: 'Huátī qiánmiàn yǒu hěn duō tóngxué, dàjiā zài pái duì.', en: 'Lots of classmates are in front of the slide, lining up.', pic: 'paidui', bg: 'day' },
            { zh: '小明想先玩。豆豆说：“我们轮流玩吧！”', py: 'Xiǎomíng xiǎng xiān wán. Dòudou shuō: “Wǒmen lúnliú wán ba!”', en: 'Xiaoming wants to go first. Doudou says: "Let\'s take turns!"', pic: 'lele_first', bg: 'day' },
            { zh: '小明摔倒了。豆豆说：“你没事吧？我来帮你。”', py: 'Xiǎomíng shuāidǎo le. Dòudou shuō: “Nǐ méi shì ba? Wǒ lái bāng nǐ.”', en: 'Xiaoming falls down. Doudou says: "Are you OK? Let me help you."', pic: 'bangmang', bg: 'day' },
            { zh: '后来，他们一起玩捉迷藏，还荡了秋千，真开心！', py: 'Hòulái, tāmen yìqǐ wán zhuōmícáng, hái dàng le qiūqiān, zhēn kāixīn!', en: 'Then they play hide-and-seek and go on the swings together. What fun!', pic: 'zhuomicang_swing', bg: 'day' }
          ],
          questions: [
            { q: { zh: '下课了，豆豆跑到哪里？', py: 'Xià kè le, Dòudou pǎo dào nǎli?' }, options: ['caochang', 'wufan', 'xiake'], answer: 'caochang', lv: 1 },
            { q: { zh: '滑梯前面，大家在做什么？', py: 'Huátī qiánmiàn, dàjiā zài zuò shénme?' }, options: ['paidui', 'jushou', 'huida'], answer: 'paidui', lv: 1 },
            { q: { zh: '小明摔倒了，豆豆做什么？', py: 'Xiǎomíng shuāidǎo le, Dòudou zuò shénme?' }, options: ['bangmang', 'jie', 'ying'], answer: 'bangmang', lv: 1 },
            { q: { zh: '最后他们玩什么？', py: 'Zuìhòu tāmen wán shénme?' }, options: ['zhuomicang', 'wufan', 'guize'], answer: 'zhuomicang', lv: 2 }
          ]
        },
        {
          id: 's6', title: { zh: '老师的问题', py: 'Lǎoshī de wèntí', en: "The teacher's question" },
          pages: [
            { zh: '上课了，教室里很安静。', py: 'Shàng kè le, jiàoshì li hěn ānjìng.', en: 'Class begins. The classroom is very quiet.', pic: 'anjing', bg: 'day' },
            { zh: '老师拿出一本书，问了一个问题：“小鸟住在哪里？”', py: 'Lǎoshī ná chū yì běn shū, wèn le yí ge wèntí: “Xiǎoniǎo zhù zài nǎli?”', en: 'The teacher takes out a book and asks a question: "Where do little birds live?"', pic: 'wenti', bg: 'day' },
            { zh: '豆豆举手回答：“小鸟住在树上！”', py: 'Dòudou jǔ shǒu huídá: “Xiǎoniǎo zhù zài shù shang!”', en: 'Doudou raises his hand and answers: "Little birds live in trees!"', pic: 'jushou', bg: 'day' },
            { zh: '中午，大家一起吃午饭，饭菜真香！', py: 'Zhōngwǔ, dàjiā yìqǐ chī wǔfàn, fàncài zhēn xiāng!', en: 'At noon everyone eats lunch together. It smells so good!', pic: 'wufan', bg: 'day' },
            { zh: '小明没有笔，豆豆借给他一支笔。', py: 'Xiǎomíng méiyǒu bǐ, Dòudou jiè gěi tā yì zhī bǐ.', en: "Xiaoming hasn't got a pencil, so Doudou lends him one.", pic: 'jie', bg: 'day' },
            { zh: '下午玩游戏，大家先听规则。小明赢了，豆豆输了。', py: 'Xiàwǔ wán yóuxì, dàjiā xiān tīng guīzé. Xiǎomíng yíng le, Dòudou shū le.', en: 'In the afternoon they play a game. First everyone listens to the rules. Xiaoming wins and Doudou loses.', pic: 'lele_wins', bg: 'day' },
            { zh: '豆豆说：“没关系，下次再来！”', py: 'Dòudou shuō: “Méi guānxi, xià cì zài lái!”', en: 'Doudou says: "That\'s OK, next time!"', pic: 'shu', bg: 'day' }
          ],
          questions: [
            { q: { zh: '上课的时候，教室里怎么样？', py: 'Shàng kè de shíhou, jiàoshì li zěnmeyàng?' }, options: ['anjing', 'ying', 'xiake'], answer: 'anjing', lv: 1 },
            { q: { zh: '豆豆举手做什么？', py: 'Dòudou jǔ shǒu zuò shénme?' }, options: ['huida', 'bangmang', 'paidui'], answer: 'huida', lv: 1 },
            { q: { zh: '小明没有笔，豆豆做什么？', py: 'Xiǎomíng méiyǒu bǐ, Dòudou zuò shénme?' }, options: ['jie', 'fenxiang', 'lunliu'], answer: 'jie', lv: 1 },
            { q: { zh: '玩游戏的时候，豆豆赢了还是输了？', py: 'Wán yóuxì de shíhou, Dòudou yíng le háishi shū le?' }, options: ['shu', 'ying', 'guize'], answer: 'shu', lv: 2 }
          ]
        }
      ],
      retell: { story: 's5', prompt: { zh: '看图说一说：发生了什么？', py: 'Kàn tú shuō yi shuō: fāshēng le shénme?', en: 'Look at the picture and tell: what happened?' } },
      dialogues: [
        { id: 'd11', lv: 1, q: { zh: '下课的时候，你喜欢玩什么？', py: 'Xià kè de shíhou, nǐ xǐhuan wán shénme?' }, a: { zh: '我喜欢玩滑梯。', py: 'Wǒ xǐhuan wán huátī.' }, pic: 'huati' },
        { id: 'd12', lv: 1, q: { zh: '我可以和你一起玩吗？', py: 'Wǒ kěyǐ hé nǐ yìqǐ wán ma?' }, a: { zh: '可以！我们一起玩吧。', py: 'Kěyǐ! Wǒmen yìqǐ wán ba.' }, pic: 'yiqiwan' },
        { id: 'd13', lv: 2, q: { zh: '你为什么举手？', py: 'Nǐ wèishénme jǔ shǒu?' }, a: { zh: '因为我想回答问题。', py: 'Yīnwèi wǒ xiǎng huídá wèntí.' }, pic: 'jushou' },
        { id: 'd14', lv: 2, q: { zh: '玩滑梯有什么规则？', py: 'Wán huátī yǒu shénme guīzé?' }, a: { zh: '大家要排队，轮流玩。', py: 'Dàjiā yào pái duì, lúnliú wán.' }, pic: 'slide_rules' },
        { id: 'd15', lv: 2, q: { zh: '你输了，怎么办？', py: 'Nǐ shū le, zěnme bàn?' }, a: { zh: '没关系，下次再来！', py: 'Méi guānxi, xià cì zài lái!' }, pic: 'shu' }
      ],
      depth: [
        { id: 'o1', kind: 'opp', en: 'win', q: { zh: '“赢”的反义词是什么？', py: '“Yíng” de fǎnyìcí shì shénme?' }, pic: 'ying', options: [{ zh: '输', py: 'shū', en: 'lose', pic: 'shu' }, { zh: '借', py: 'jiè', en: 'lend', pic: 'jie' }, { zh: '帮忙', py: 'bāng máng', en: 'help', pic: 'bangmang' }], answer: '输' },
        { id: 'o2', kind: 'opp', en: 'class starts', q: { zh: '“上课”的反义词是什么？', py: '“Shàng kè” de fǎnyìcí shì shénme?' }, pic: 'shangke', options: [{ zh: '下课', py: 'xià kè', en: 'class is over', pic: 'xiake' }, { zh: '午饭', py: 'wǔfàn', en: 'lunch', pic: 'wufan' }, { zh: '排队', py: 'pái duì', en: 'line up', pic: 'paidui' }], answer: '下课' },
        { id: 'o3', kind: 'opp', en: 'quiet', q: { zh: '“安静”的反义词是什么？', py: '“Ānjìng” de fǎnyìcí shì shénme?' }, pic: 'anjing', options: [{ zh: '吵闹', py: 'chǎonào', en: 'noisy', pic: 'chaonao' }, { zh: '午饭', py: 'wǔfàn', en: 'lunch', pic: 'wufan' }, { zh: '滑梯', py: 'huátī', en: 'slide', pic: 'huati' }], answer: '吵闹' },
        { id: 'm1', kind: 'mw', q: { zh: '一什么书？哪个对？', py: 'Yì shénme shū? Nǎge duì?' }, pic: 'book', options: [{ zh: '一本书', py: 'yì běn shū', en: 'a book' }, { zh: '一张书', py: 'yì zhāng shū', en: '(wrong word)' }, { zh: '一只书', py: 'yì zhī shū', en: '(wrong word)' }], answer: '一本书' },
        { id: 'm2', kind: 'mw', q: { zh: '一什么纸？哪个对？', py: 'Yì shénme zhǐ? Nǎge duì?' }, pic: 'paper', options: [{ zh: '一张纸', py: 'yì zhāng zhǐ', en: 'a sheet of paper' }, { zh: '一本纸', py: 'yì běn zhǐ', en: '(wrong word)' }, { zh: '一只纸', py: 'yì zhī zhǐ', en: '(wrong word)' }], answer: '一张纸' },
        { id: 'm3', kind: 'mw', q: { zh: '一什么笔？哪个对？', py: 'Yì shénme bǐ? Nǎge duì?' }, pic: 't_pencil', options: [{ zh: '一支笔', py: 'yì zhī bǐ', en: 'a pencil' }, { zh: '一张笔', py: 'yì zhāng bǐ', en: '(wrong word)' }, { zh: '一本笔', py: 'yì běn bǐ', en: '(wrong word)' }], answer: '一支笔' }
      ],
      actions: [
        { id: 'hand', zh: '举起手', py: 'jǔ qǐ shǒu', en: 'raise your hand', pic: 'act_hand', lv: 1 },
        { id: 'quiet', zh: '嘘，安静', py: 'xū, ānjìng', en: 'shh, be quiet', pic: 'act_quiet', lv: 1 },
        { id: 'sit', zh: '坐下来', py: 'zuò xiàlai', en: 'sit down', pic: 'act_sit', lv: 1 },
        { id: 'run', zh: '跑一跑', py: 'pǎo yi pǎo', en: 'run on the spot', pic: 't_run', lv: 1 },
        { id: 'clap3', zh: '拍拍手', py: 'pāipai shǒu', en: 'clap your hands', pic: 'act_clap', lv: 1 },
        { id: 'turn3', zh: '转一圈', py: 'zhuàn yì quān', en: 'turn around', pic: 'act_turn', lv: 1 },
        { id: 'line', zh: '排好队', py: 'pái hǎo duì', en: 'line up', pic: 'paidui', lv: 1 },
        { id: 'swing', zh: '荡秋千', py: 'dàng qiūqiān', en: 'swing like on a swing', pic: 'qiuqian', lv: 1 }
      ],
      orderPool: ['paidui', 'jushou', 'huida', 'wufan', 'xiake', 'huati', 'qiuqian', 'yiqiwan']
    }
    ,
    {
      id: 'm4', live: true, icon: 'chapter4',
      title: { zh: '我的心情', py: 'Wǒ de xīnqíng', en: 'My feelings', es: 'Cómo me siento' },
      chapterZh: '第四章', chapterEn: 'Chapter 4',
      poem: {
        id: 'p4', title: { zh: '夜宿山寺', py: 'Yè sù shān sì', en: 'A night at the mountain temple' }, author: { zh: '李白', py: 'Lǐ Bái', en: 'Li Bai (Tang dynasty)' },
        lines: [
          { zh: '危楼高百尺，', py: 'Wēi lóu gāo bǎi chǐ,', en: 'The tower stands a hundred feet high;', pic: 'p_tower', bg: 'night' },
          { zh: '手可摘星辰。', py: 'shǒu kě zhāi xīngchén.', en: 'from the top I could pick the stars by hand.', pic: 'p_stars', bg: 'night' },
          { zh: '不敢高声语，', py: 'Bù gǎn gāo shēng yǔ,', en: "I don't dare to speak out loud,", pic: 'p_hush', bg: 'night' },
          { zh: '恐惊天上人。', py: 'kǒng jīng tiān shàng rén.', en: 'afraid to startle the people up in the sky.', pic: 'p_skypeople', bg: 'night' }
        ],
        note: 'Li Bai again (Chapter 2). A poem about a feeling: so high up that he is afraid to speak loudly. 危 here means "very tall", not "dangerous". Next: the word cards for 高 星 不 天.'
      },
      rhyme: {
        id: 'r4', title: { zh: '我的心情', py: 'Wǒ de xīnqíng', en: 'How I feel' },
        lines: [
          { zh: '开心了，哈哈笑，', py: 'Kāixīn le, hāhā xiào,', en: "When I'm happy, I laugh, ha ha,", pic: 'f_xiao', bg: 'day' },
          { zh: '难过了，呜呜哭。', py: 'nánguò le, wūwū kū.', en: "when I'm sad, I cry, boo hoo.", pic: 'f_ku', bg: 'day' },
          { zh: '生气了，跺跺脚，', py: 'Shēngqì le, duòduo jiǎo,', en: "When I'm angry, I stamp my feet,", pic: 'r_stamp', bg: 'day' },
          { zh: '害怕了，找妈妈。', py: 'hàipà le, zhǎo māma.', en: "when I'm scared, I go to Mum.", pic: 'r_scared_mum', bg: 'night' },
          { zh: '好累啊，打哈欠，', py: 'Hǎo lèi a, dǎ hāqian,', en: "I'm so tired, I yawn,", pic: 'f_lei', bg: 'evening' },
          { zh: '无聊了，没事做。', py: 'wúliáo le, méi shì zuò.', en: "I'm bored, there's nothing to do.", pic: 'f_wuliao', bg: 'day' },
          { zh: '着急了，深呼吸，', py: 'Zháojí le, shēn hūxī,', en: "When I'm in a flap, I take a deep breath,", pic: 'f_shenhuxi', bg: 'day' },
          { zh: '慢慢来，静下来。', py: 'mànmàn lái, jìng xiàlai.', en: 'slowly, slowly, I calm down.', pic: 'f_lengjing', bg: 'day' },
          { zh: '心情不好说出来，', py: 'Xīnqíng bù hǎo shuō chūlai,', en: "When I feel bad, I say it out loud,", pic: 'r_talk', bg: 'evening' },
          { zh: '妈妈抱抱就好啦！', py: 'māma bàobao jiù hǎo la!', en: "a hug from Mum and I'm all better!", pic: 'r_mum_hug', bg: 'evening' }
        ],
        questions: [
          { q: { zh: '开心了，会怎么样？', py: 'Kāixīn le, huì zěnmeyàng?' }, options: ['xiao', 'ku', 'haixiu'], answer: 'xiao', lv: 1 },
          { q: { zh: '难过了，会怎么样？', py: 'Nánguò le, huì zěnmeyàng?' }, options: ['ku', 'xiao', 'yonggan'], answer: 'ku', lv: 1 },
          { q: { zh: '着急了，要做什么？', py: 'Zháojí le, yào zuò shénme?' }, options: ['shenhuxi', 'ku', 'wuliao'], answer: 'shenhuxi', lv: 2 },
          { q: { zh: '什么心情会“跺跺脚”？', py: 'Shénme xīnqíng huì “duòduo jiǎo”?' }, options: ['shengqi', 'lei', 'haixiu'], answer: 'shengqi', lv: 2 }
        ]
      },
      words: [
        { id: 'xinqing', zh: '心情', py: 'xīnqíng', en: 'mood, how you feel', es: 'estado de ánimo', pic: 'f_xinqing', lv: 1, s: { zh: '今天你的心情怎么样？', py: 'Jīntiān nǐ de xīnqíng zěnmeyàng?' } },
        { id: 'shengqi', zh: '生气', py: 'shēngqì', en: 'angry', es: 'enfadado', pic: 'f_shengqi', lv: 1, s: { zh: '豆豆生气了。', py: 'Dòudou shēngqì le.' } },
        { id: 'nanguo', zh: '难过', py: 'nánguò', en: 'sad', es: 'triste', pic: 'f_nanguo', lv: 1, s: { zh: '朋友走了，我很难过。', py: 'Péngyou zǒu le, wǒ hěn nánguò.' } },
        { id: 'haipa', zh: '害怕', py: 'hàipà', en: 'scared', es: 'asustado, tener miedo', pic: 'f_haipa', lv: 1, s: { zh: '打雷了，我有点儿害怕。', py: 'Dǎ léi le, wǒ yǒudiǎnr hàipà.' } },
        { id: 'danxin', zh: '担心', py: 'dānxīn', en: 'to worry', es: 'preocuparse', pic: 'f_danxin', lv: 1, s: { zh: '豆豆有点儿担心。', py: 'Dòudou yǒudiǎnr dānxīn.' } },
        { id: 'zhaoji', zh: '着急', py: 'zháojí', en: 'flustered, in a rush', es: 'agobiado, con prisa', pic: 'f_zhaoji', lv: 1, s: { zh: '别着急，慢慢来。', py: 'Bié zháojí, mànmàn lái.' } },
        { id: 'haixiu', zh: '害羞', py: 'hàixiū', en: 'shy', es: 'tímido', pic: 'f_haixiu', lv: 1, s: { zh: '豆豆有点儿害羞。', py: 'Dòudou yǒudiǎnr hàixiū.' } },
        { id: 'lei', zh: '累', py: 'lèi', en: 'tired', es: 'cansado', pic: 'f_lei', lv: 1, s: { zh: '玩了一天，我好累啊！', py: 'Wán le yì tiān, wǒ hǎo lèi a!' } },
        { id: 'wuliao', zh: '无聊', py: 'wúliáo', en: 'bored', es: 'aburrido', pic: 'f_wuliao', lv: 1, s: { zh: '下雨了，不能出去玩，好无聊！', py: 'Xià yǔ le, bù néng chūqu wán, hǎo wúliáo!' } },
        { id: 'chijing', zh: '吃惊', py: 'chījīng', en: 'surprised', es: 'sorprendido', pic: 'f_chijing', lv: 1, s: { zh: '豆豆看到礼物，很吃惊。', py: 'Dòudou kàn dào lǐwù, hěn chījīng.' } },
        { id: 'ku', zh: '哭', py: 'kū', en: 'to cry', es: 'llorar', pic: 'f_ku', lv: 1, s: { zh: '豆豆哭了。', py: 'Dòudou kū le.' } },
        { id: 'xiao', zh: '笑', py: 'xiào', en: 'to laugh, to smile', es: 'reír, sonreír', pic: 'f_xiao', lv: 1, s: { zh: '豆豆开心地笑了。', py: 'Dòudou kāixīn de xiào le.' } },
        { id: 'jinzhang', zh: '紧张', py: 'jǐnzhāng', en: 'nervous', es: 'nervioso', pic: 'f_jinzhang', lv: 2, s: { zh: '上台唱歌，我有点儿紧张。', py: 'Shàng tái chàng gē, wǒ yǒudiǎnr jǐnzhāng.' } },
        { id: 'shiwang', zh: '失望', py: 'shīwàng', en: 'disappointed', es: 'decepcionado', pic: 'f_shiwang', lv: 2, s: { zh: '冰淇淋掉了，豆豆很失望。', py: 'Bīngqílín diào le, Dòudou hěn shīwàng.' } },
        { id: 'yonggan', zh: '勇敢', py: 'yǒnggǎn', en: 'brave', es: 'valiente', pic: 'f_yonggan', lv: 2, s: { zh: '你真勇敢！', py: 'Nǐ zhēn yǒnggǎn!' } },
        { id: 'anwei', zh: '安慰', py: 'ānwèi', en: 'to comfort', es: 'consolar', pic: 'f_anwei', lv: 2, s: { zh: '乐乐哭了，豆豆安慰她。', py: 'Lèle kū le, Dòudou ānwèi tā.' } },
        { id: 'daoqian', zh: '道歉', py: 'dàoqiàn', en: 'to say sorry', es: 'pedir perdón', pic: 'f_daoqian', lv: 2, s: { zh: '做错了要道歉。', py: 'Zuò cuò le yào dàoqiàn.' } },
        { id: 'yuanliang', zh: '原谅', py: 'yuánliàng', en: 'to forgive', es: 'perdonar', pic: 'f_yuanliang', lv: 2, s: { zh: '没关系，我原谅你了。', py: 'Méi guānxi, wǒ yuánliàng nǐ le.' } },
        { id: 'shenhuxi', zh: '深呼吸', py: 'shēn hūxī', en: 'take a deep breath', es: 'respirar hondo', pic: 'f_shenhuxi', lv: 2, s: { zh: '生气的时候，先深呼吸。', py: 'Shēngqì de shíhou, xiān shēn hūxī.' } },
        { id: 'lengjing', zh: '冷静', py: 'lěngjìng', en: 'calm', es: 'tranquilo', pic: 'f_lengjing', lv: 2, s: { zh: '深呼吸，冷静下来。', py: 'Shēn hūxī, lěngjìng xiàlai.' } }
      ],
      tonePairs: [
        { a: { zh: '哭', py: 'kū', tone: 1, pic: 'f_ku', en: 'to cry' }, b: { zh: '裤', py: 'kù', tone: 4, pic: 't_pants', en: 'trousers' } },
        { a: { zh: '小', py: 'xiǎo', tone: 3, pic: 'demo_small', en: 'small' }, b: { zh: '笑', py: 'xiào', tone: 4, pic: 'f_xiao', en: 'to laugh' } },
        { a: { zh: '心', py: 'xīn', tone: 1, pic: 't_heart', en: 'heart' }, b: { zh: '信', py: 'xìn', tone: 4, pic: 't_letter', en: 'letter' } },
        { a: { zh: '雷', py: 'léi', tone: 2, pic: 't_thunder', en: 'thunder' }, b: { zh: '累', py: 'lèi', tone: 4, pic: 'f_lei', en: 'tired' } }
      ],
      chars: [
        { ch: '高', py: 'gāo', en: 'tall, high', es: 'alto', real: true, poem: true, word: { zh: '高兴', py: 'gāoxìng', en: 'happy, glad' } },
        { ch: '星', py: 'xīng', en: 'star', es: 'estrella', real: false, poem: true, parts: '日 (light: the meaning) + 生 shēng (the sound)', word: { zh: '星星', py: 'xīngxing', en: 'star' } },
        { ch: '不', py: 'bù', en: 'not, no', es: 'no', real: false, poem: true, easy: true, word: { zh: '不要', py: 'bú yào', en: "don't" } },
        { ch: '天', py: 'tiān', en: 'sky, day', es: 'cielo, día', real: true, poem: true, easy: true, parts: '一 (the sky) + 大 (a person)', word: { zh: '天上', py: 'tiānshang', en: 'in the sky' } },
        { ch: '心', py: 'xīn', en: 'heart', es: 'corazón', real: true, parts: 'On the left it becomes 忄: 怕 (scared), 情 (feeling), 忙 (busy). At the bottom: 想 (miss), 急 (in a rush)', word: { zh: '开心', py: 'kāixīn', en: 'happy' } },
        { ch: '气', py: 'qì', en: 'air; anger', es: 'aire', real: true, word: { zh: '生气', py: 'shēngqì', en: 'angry' } },
        { ch: '笑', py: 'xiào', en: 'to laugh, to smile', es: 'reír', real: false, parts: '⺮ (bamboo) + 夭', word: { zh: '笑话', py: 'xiàohua', en: 'joke' } },
        { ch: '哭', py: 'kū', en: 'to cry', es: 'llorar', real: false, parts: '口 + 口 + 犬 (its dot looks like a tear)', word: { zh: '哭鼻子', py: 'kū bízi', en: 'to cry (said to children)' } }
      ],
      stories: [
        {
          id: 's7', title: { zh: '城堡倒了', py: 'Chéngbǎo dǎo le', en: 'The castle fell down' },
          pages: [
            { zh: '豆豆用积木搭了一座高高的城堡。', py: 'Dòudou yòng jīmù dā le yí zuò gāogāo de chéngbǎo.', en: 'Doudou builds a tall, tall castle out of blocks.', pic: 'blocks_castle', bg: 'day' },
            { zh: '姐姐跑过来，一不小心，城堡倒了！', py: 'Jiějie pǎo guòlai, yí bù xiǎoxīn, chéngbǎo dǎo le!', en: 'His big sister runs over and, oops, the castle falls down!', pic: 'castle_falls', bg: 'day' },
            { zh: '豆豆又失望又生气，大叫：“我生气了！”', py: 'Dòudou yòu shīwàng yòu shēngqì, dà jiào: “Wǒ shēngqì le!”', en: 'Doudou is disappointed and angry. He shouts: "I\'m angry!"', pic: 'angry_castle', bg: 'day' },
            { zh: '妈妈说：“别生气，先深呼吸。”豆豆慢慢冷静下来。', py: 'Māma shuō: “Bié shēngqì, xiān shēn hūxī.” Dòudou mànmàn lěngjìng xiàlai.', en: 'Mum says: "Don\'t be angry. First take a deep breath." Slowly, Doudou calms down.', pic: 'mum_breathe', bg: 'day' },
            { zh: '姐姐向豆豆道歉：“对不起！”', py: 'Jiějie xiàng Dòudou dàoqiàn: “Duìbuqǐ!”', en: 'His big sister says sorry to Doudou: "Sorry!"', pic: 'didi_sorry', bg: 'day' },
            { zh: '豆豆原谅了姐姐：“没关系，我们一起再搭一个吧！”', py: 'Dòudou yuánliàng le jiějie: “Méi guānxi, wǒmen yìqǐ zài dā yí ge ba!”', en: 'Doudou forgives her: "That\'s OK, let\'s build another one together!"', pic: 'rebuild', bg: 'day' }
          ],
          questions: [
            { q: { zh: '城堡倒了，豆豆心情怎么样？', py: 'Chéngbǎo dǎo le, Dòudou xīnqíng zěnmeyàng?' }, options: ['shengqi', 'xiao', 'lei'], answer: 'shengqi', lv: 1 },
            { q: { zh: '妈妈说，先做什么？', py: 'Māma shuō, xiān zuò shénme?' }, options: ['shenhuxi', 'ku', 'xiao'], answer: 'shenhuxi', lv: 1 },
            { q: { zh: '姐姐说“对不起”，她在做什么？', py: 'Jiějie shuō “duìbuqǐ”, tā zài zuò shénme?' }, options: ['daoqian', 'anwei', 'wuliao'], answer: 'daoqian', lv: 2 },
            { q: { zh: '姐姐道歉以后，豆豆做什么？', py: 'Jiějie dàoqiàn yǐhòu, Dòudou zuò shénme?' }, options: ['yuanliang', 'shengqi', 'ku'], answer: 'yuanliang', lv: 2 }
          ]
        },
        {
          id: 's8', title: { zh: '你怎么了？', py: 'Nǐ zěnme le?', en: "What's wrong?" },
          pages: [
            { zh: '今天乐乐不说话，一个人坐着。', py: 'Jīntiān Lèle bù shuōhuà, yí ge rén zuòzhe.', en: "Today Lele isn't talking. She's sitting on her own.", pic: 'lele_alone', bg: 'day' },
            { zh: '豆豆走过去问：“姐姐，你怎么了？”', py: 'Dòudou zǒu guòqu wèn: “Jiějie, nǐ zěnme le?”', en: 'Doudou goes over and asks: "Big sister, what\'s wrong?"', pic: 'ask_lele', bg: 'day' },
            { zh: '乐乐说：“明天我要唱歌，我有点儿紧张，也有点儿害羞。”', py: 'Lèle shuō: “Míngtiān wǒ yào chàng gē, wǒ yǒudiǎnr jǐnzhāng, yě yǒudiǎnr hàixiū.”', en: 'Lele says: "Tomorrow I have to sing. I\'m a bit nervous, and a bit shy too."', pic: 'lele_nervous', bg: 'day' },
            { zh: '豆豆安慰她：“别担心，你唱得非常好！”', py: 'Dòudou ānwèi tā: “Bié dānxīn, nǐ chàng de fēicháng hǎo!”', en: 'Doudou comforts her: "Don\'t worry, you sing really well!"', pic: 'anwei_lele', bg: 'day' },
            { zh: '第二天，乐乐唱完歌，豆豆说：“你真勇敢！”', py: 'Dì-èr tiān, Lèle chàng wán gē, Dòudou shuō: “Nǐ zhēn yǒnggǎn!”', en: 'The next day, Lele finishes her song. Doudou says: "You\'re so brave!"', pic: 'lele_sings', bg: 'day' },
            { zh: '乐乐送给豆豆一张画，豆豆又吃惊又开心！', py: 'Lèle sòng gěi Dòudou yì zhāng huà, Dòudou yòu chījīng yòu kāixīn!', en: 'Lele gives Doudou a drawing. Doudou is surprised and happy!', pic: 'gift_drawing', bg: 'day' }
          ],
          questions: [
            { q: { zh: '乐乐为什么不说话？', py: 'Lèle wèishénme bù shuōhuà?' }, options: ['jinzhang', 'lei', 'shengqi'], answer: 'jinzhang', pics: {'jinzhang': 'lf_jinzhang', 'lei': 'lf_lei', 'shengqi': 'lf_shengqi'}, lv: 1 },
            { q: { zh: '乐乐紧张，豆豆做什么？', py: 'Lèle jǐnzhāng, Dòudou zuò shénme?' }, options: ['anwei', 'daoqian', 'ku'], answer: 'anwei', lv: 1 },
            { q: { zh: '乐乐唱完歌，豆豆说她怎么样？', py: 'Lèle chàng wán gē, Dòudou shuō tā zěnmeyàng?' }, options: ['yonggan', 'haipa', 'wuliao'], answer: 'yonggan', pics: {'yonggan': 'lf_yonggan', 'haipa': 'lf_haipa', 'wuliao': 'lf_wuliao'}, lv: 2 },
            { q: { zh: '看到画，豆豆心情怎么样？', py: 'Kàn dào huà, Dòudou xīnqíng zěnmeyàng?' }, options: ['chijing', 'nanguo', 'lei'], answer: 'chijing', lv: 2 }
          ]
        }
      ],
      retell: { story: 's7', prompt: { zh: '看图说一说：发生了什么？', py: 'Kàn tú shuō yi shuō: fāshēng le shénme?', en: 'Look at the picture and tell: what happened?' } },
      dialogues: [
        { id: 'd16', lv: 1, q: { zh: '你今天心情怎么样？', py: 'Nǐ jīntiān xīnqíng zěnmeyàng?' }, a: { zh: '我今天很开心！', py: 'Wǒ jīntiān hěn kāixīn!' }, pic: 'f_xinqing' },
        { id: 'd17', lv: 2, q: { zh: '你什么时候会生气？', py: 'Nǐ shénme shíhou huì shēngqì?' }, a: { zh: '弟弟拿我的东西，我会生气。', py: 'Dìdi ná wǒ de dōngxi, wǒ huì shēngqì.' },
          aYounger: { zh: '姐姐拿我的东西，我会生气。', py: 'Jiějie ná wǒ de dōngxi, wǒ huì shēngqì.' }, pic: 'grab_toy' },
        { id: 'd18', lv: 2, q: { zh: '你为什么难过？', py: 'Nǐ wèishénme nánguò?' }, a: { zh: '因为我的城堡倒了，所以我很难过。', py: 'Yīnwèi wǒ de chéngbǎo dǎo le, suǒyǐ wǒ hěn nánguò.' }, pic: 'castle_sad' },
        { id: 'd19', lv: 2, q: { zh: '朋友哭了，你怎么办？', py: 'Péngyou kū le, nǐ zěnme bàn?' }, a: { zh: '我去安慰他，抱抱他。', py: 'Wǒ qù ānwèi tā, bàobao tā.' }, pic: 'f_anwei' },
        { id: 'd20', lv: 1, q: { zh: '你害怕什么？', py: 'Nǐ hàipà shénme?' }, a: { zh: '我有点儿怕打雷。', py: 'Wǒ yǒudiǎnr pà dǎ léi.' }, pic: 'f_haipa' }
      ],
      depth: [
        { id: 'o4', kind: 'opp', en: 'happy', q: { zh: '“开心”的反义词是什么？', py: '“Kāixīn” de fǎnyìcí shì shénme?' }, pic: 'kaixin', options: [{ zh: '难过', py: 'nánguò', en: 'sad', pic: 'f_nanguo' }, { zh: '累', py: 'lèi', en: 'tired', pic: 'f_lei' }, { zh: '害羞', py: 'hàixiū', en: 'shy', pic: 'f_haixiu' }], answer: '难过' },
        { id: 'o5', kind: 'opp', en: 'laugh', q: { zh: '“笑”的反义词是什么？', py: '“Xiào” de fǎnyìcí shì shénme?' }, pic: 'f_xiao', options: [{ zh: '哭', py: 'kū', en: 'cry', pic: 'f_ku' }, { zh: '跑', py: 'pǎo', en: 'run', pic: 't_run' }, { zh: '吃惊', py: 'chījīng', en: 'surprised', pic: 'f_chijing' }], answer: '哭' },
        { id: 'o6', kind: 'opp', en: 'brave', q: { zh: '“勇敢”的反义词是什么？', py: '“Yǒnggǎn” de fǎnyìcí shì shénme?' }, pic: 'f_yonggan', options: [{ zh: '胆小', py: 'dǎnxiǎo', en: 'timid', pic: 'act_scared' }, { zh: '安静', py: 'ānjìng', en: 'quiet', pic: 'anjing' }, { zh: '生气', py: 'shēngqì', en: 'angry', pic: 'f_shengqi' }], answer: '胆小' },
        { id: 'g1', kind: 'deg', show: '非常累', q: { zh: '哪个是“非常累”？', py: 'Nǎge shì “fēicháng lèi”?' }, pic: 'f_lei', options: [{ zh: '非常累', py: 'fēicháng lèi', en: 'very tired', pic: 'deg_very_tired' }, { zh: '有点儿累', py: 'yǒudiǎnr lèi', en: 'a bit tired', pic: 'deg_bit_tired' }], answer: '非常累' },
        { id: 'g2', kind: 'deg', show: '有点儿害怕', q: { zh: '哪个是“有点儿害怕”？', py: 'Nǎge shì “yǒudiǎnr hàipà”?' }, pic: 'f_haipa', options: [{ zh: '有点儿害怕', py: 'yǒudiǎnr hàipà', en: 'a bit scared', pic: 'deg_bit_scared' }, { zh: '非常害怕', py: 'fēicháng hàipà', en: 'very scared', pic: 'deg_very_scared' }], answer: '有点儿害怕' }
      ],
      actions: [
        { id: 'smile', zh: '笑一笑', py: 'xiào yi xiào', en: 'smile', pic: 'f_xiao', lv: 1 },
        { id: 'cry', zh: '假装哭', py: 'jiǎzhuāng kū', en: 'pretend to cry', pic: 'f_ku', lv: 1 },
        { id: 'stamp', zh: '跺跺脚', py: 'duòduo jiǎo', en: 'stamp your feet', pic: 'r_stamp', lv: 1 },
        { id: 'breathe', zh: '深呼吸', py: 'shēn hūxī', en: 'take a deep breath', pic: 'f_shenhuxi', lv: 1 },
        { id: 'selfhug', zh: '抱抱自己', py: 'bàobao zìjǐ', en: 'hug yourself', pic: 'act_selfhug', lv: 1 },
        { id: 'yawn', zh: '打个哈欠', py: 'dǎ ge hāqian', en: 'yawn', pic: 'f_lei', lv: 1 },
        { id: 'scared', zh: '假装害怕', py: 'jiǎzhuāng hàipà', en: 'pretend to be scared', pic: 'act_scared', lv: 1 },
        { id: 'clap4', zh: '拍拍手', py: 'pāipai shǒu', en: 'clap your hands', pic: 'act_clap', lv: 1 }
      ],
      orderPool: ['ku', 'xiao', 'shenhuxi', 'anwei', 'daoqian', 'yuanliang', 'haixiu', 'lei']
    }
    ,
    {
      // Level 2 starts here: longer stories with a twist, multi-clause sentences (了, 要是…就…, 从…出来, result endings
      // 找不到 / 坐错 / 叼走), retell from 4 pictures, word families, a read-only character tier and a new unseen story.
      id: 'm5', live: true, icon: 'chapter5', level: 2,
      title: { zh: '住在纽约', py: 'Zhù zài Niǔyuē', en: 'Living in New York', es: 'Vivir en Nueva York' },
      chapterZh: '第五章', chapterEn: 'Chapter 5',
      poem: {
        id: 'p5', title: { zh: '登鹳雀楼', py: 'Dēng Guànquè Lóu', en: 'Climbing Stork Tower' }, author: { zh: '王之涣', py: 'Wáng Zhīhuàn', en: 'Wang Zhihuan (Tang dynasty)' },
        lines: [
          { zh: '白日依山尽，', py: 'Bái rì yī shān jìn,', en: 'The white sun slips down behind the mountains;', pic: 'p5_sun', bg: 'evening' },
          { zh: '黄河入海流。', py: 'Huáng Hé rù hǎi liú.', en: 'the Yellow River flows into the sea.', pic: 'p5_river', bg: 'evening' },
          { zh: '欲穷千里目，', py: 'Yù qióng qiān lǐ mù,', en: 'If you want to see a thousand miles further,', pic: 'p5_far', bg: 'evening' },
          { zh: '更上一层楼。', py: 'gèng shàng yì céng lóu.', en: 'climb one more floor.', pic: 'p5_climb', bg: 'evening' }
        ],
        note: 'Level 2 begins. A famous Tang poem: to see further, go one floor higher. In New York that is the view from the top of a skyscraper. 里 is an old Chinese distance (about half a kilometre). Next: the word cards for 白 入 千 目 and 楼 (楼 is to read, not to write).'
      },
      rhyme: {
        id: 'r5', title: { zh: '地铁来了', py: 'Dìtiě lái le', en: 'Here comes the subway' },
        lines: [
          { zh: '地铁来了，轰隆隆，', py: 'Dìtiě lái le, hōnglōnglōng,', en: 'Here comes the subway, rumble rumble,', pic: 'r5_train', bg: 'day' },
          { zh: '车门开了，快上车。', py: 'chēmén kāi le, kuài shàng chē.', en: 'the doors are open, quick, get on!', pic: 'r5_doors', bg: 'day' },
          { zh: '下一站，到哪儿？', py: 'Xià yí zhàn, dào nǎr?', en: 'Next stop, where are we going?', pic: 'ny_nextstop', bg: 'day' },
          { zh: '看看地图找一找。', py: 'Kànkan dìtú zhǎo yi zhǎo.', en: "Let's look at the map and find it.", pic: 'r5_map', bg: 'day' },
          { zh: '出了站，往右拐，', py: 'Chū le zhàn, wǎng yòu guǎi,', en: 'Out of the station, turn right,', pic: 'ny_right', bg: 'day' },
          { zh: '一直走，过马路。', py: 'yìzhí zǒu, guò mǎlù.', en: 'go straight on and cross the street.', pic: 'ny_cross', bg: 'day' },
          { zh: '红灯停，绿灯行，', py: 'Hóngdēng tíng, lǜdēng xíng,', en: 'Red light, stop; green light, go,', pic: 'r5_lights', bg: 'day' },
          { zh: '公园就在对面啦！', py: 'gōngyuán jiù zài duìmiàn la!', en: 'and the park is right across the street!', pic: 'r5_park', bg: 'day' }
        ],
        questions: [
          { q: { zh: '出了站，往哪儿拐？', py: 'Chū le zhàn, wǎng nǎr guǎi?' }, options: ['wangyouguai', 'wangzuoguai', 'yizhizou'], answer: 'wangyouguai', lv: 1 },
          { q: { zh: '公园在哪儿？', py: 'Gōngyuán zài nǎr?' }, options: ['duimian', 'pangbian', 'ditiezhan'], answer: 'duimian', lv: 1 },
          { q: { zh: '一直走，然后做什么？', py: 'Yìzhí zǒu, ránhòu zuò shénme?' }, options: ['guomalu', 'milu', 'mai'], answer: 'guomalu', lv: 2 }
        ]
      },
      words: [
        { id: 'ditiezhan', zh: '地铁站', py: 'dìtiězhàn', en: 'subway station', es: 'estación de metro', pic: 'ny_station', lv: 1, s: { zh: '我们在地铁站等车。', py: 'Wǒmen zài dìtiězhàn děng chē.' } },
        { id: 'chukou', zh: '出口', py: 'chūkǒu', en: 'exit', es: 'salida', pic: 'ny_exit', lv: 1, s: { zh: '出口在那儿，我们出去吧！', py: 'Chūkǒu zài nàr, wǒmen chūqu ba!' } },
        { id: 'rukou', zh: '入口', py: 'rùkǒu', en: 'entrance', es: 'entrada', pic: 'ny_entrance', lv: 1, s: { zh: '博物馆的入口在这儿。', py: 'Bówùguǎn de rùkǒu zài zhèr.' } },
        { id: 'xiayizhan', zh: '下一站', py: 'xià yí zhàn', en: 'next stop', es: 'la próxima parada', pic: 'ny_nextstop', lv: 1, s: { zh: '下一站，我们下车。', py: 'Xià yí zhàn, wǒmen xià chē.' } },
        { id: 'milu', zh: '迷路', py: 'mílù', en: 'to get lost', es: 'perderse', pic: 'ny_lost', lv: 1, s: { zh: '我迷路了，怎么办？', py: 'Wǒ mílù le, zěnme bàn?' } },
        { id: 'qingwen', zh: '请问', py: 'qǐngwèn', en: 'excuse me, may I ask', es: 'perdone (para preguntar)', pic: 'ny_ask', lv: 1, s: { zh: '请问，公园在哪儿？', py: 'Qǐngwèn, gōngyuán zài nǎr?' } },
        { id: 'wangzuoguai', zh: '往左拐', py: 'wǎng zuǒ guǎi', en: 'turn left', es: 'girar a la izquierda', pic: 'ny_left', lv: 1, s: { zh: '到红绿灯往左拐。', py: 'Dào hónglǜdēng wǎng zuǒ guǎi.' } },
        { id: 'wangyouguai', zh: '往右拐', py: 'wǎng yòu guǎi', en: 'turn right', es: 'girar a la derecha', pic: 'ny_right', lv: 1, s: { zh: '出了站，往右拐。', py: 'Chū le zhàn, wǎng yòu guǎi.' } },
        { id: 'yizhizou', zh: '一直走', py: 'yìzhí zǒu', en: 'go straight on', es: 'seguir todo recto', pic: 'ny_straight', lv: 1, s: { zh: '一直走，就到了。', py: 'Yìzhí zǒu, jiù dào le.' } },
        { id: 'duimian', zh: '对面', py: 'duìmiàn', en: 'across from, opposite', es: 'enfrente', pic: 'ny_opposite', lv: 1, s: { zh: '博物馆在公园对面。', py: 'Bówùguǎn zài gōngyuán duìmiàn.' } },
        { id: 'pangbian', zh: '旁边', py: 'pángbiān', en: 'next to', es: 'al lado', pic: 'ny_beside', lv: 1, s: { zh: '水果摊在博物馆旁边。', py: 'Shuǐguǒtān zài bówùguǎn pángbiān.' } },
        { id: 'guomalu', zh: '过马路', py: 'guò mǎlù', en: 'to cross the street', es: 'cruzar la calle', pic: 'ny_cross', lv: 1, s: { zh: '过马路要看红绿灯。', py: 'Guò mǎlù yào kàn hónglǜdēng.' } },
        { id: 'zuocuo', zh: '坐错车', py: 'zuò cuò chē', en: 'to take the wrong train or bus', es: 'equivocarse de tren', pic: 'ny_wrongtrain', lv: 2, s: { zh: '糟糕，我们坐错车了！', py: 'Zāogāo, wǒmen zuò cuò chē le!' } },
        { id: 'zhaobudao', zh: '找不到', py: 'zhǎo bu dào', en: "can't find", es: 'no encontrar', pic: 'ny_cantfind', lv: 2, s: { zh: '我找不到我的地铁卡了！', py: 'Wǒ zhǎo bu dào wǒ de dìtiěkǎ le!' } },
        { id: 'bowuguan', zh: '博物馆', py: 'bówùguǎn', en: 'museum', es: 'museo', pic: 'ny_museum', lv: 2, s: { zh: '博物馆里有大恐龙。', py: 'Bówùguǎn li yǒu dà kǒnglóng.' } },
        { id: 'konglong', zh: '恐龙', py: 'kǒnglóng', en: 'dinosaur', es: 'dinosaurio', pic: 'ny_dino', lv: 2, s: { zh: '恐龙又高又大！', py: 'Kǒnglóng yòu gāo yòu dà!' } },
        { id: 'gezi', zh: '鸽子', py: 'gēzi', en: 'pigeon', es: 'paloma', pic: 'ny_pigeon', lv: 2, s: { zh: '一只鸽子飞过来了。', py: 'Yì zhī gēzi fēi guòlai le.' } },
        { id: 'pianyi', zh: '便宜', py: 'piányi', en: 'cheap', es: 'barato', pic: 'ny_cheap', lv: 2, s: { zh: '便宜一点儿吧！', py: 'Piányi yìdiǎnr ba!' } },
        { id: 'gui', zh: '贵', py: 'guì', en: 'expensive', es: 'caro', pic: 'ny_dear', lv: 2, s: { zh: '三块钱一个，太贵了！', py: 'Sān kuài qián yí ge, tài guì le!' } },
        { id: 'mai', zh: '卖', py: 'mài', en: 'to sell', es: 'vender', pic: 'ny_sell', lv: 2, s: { zh: '阿姨在卖水果。', py: 'Āyí zài mài shuǐguǒ.' } }
      ],
      // Same syllable, different tone, different meaning (买 mǎi buy / 卖 mài sell is a real everyday mix-up)
      tonePairs: [
        { a: { zh: '买', py: 'mǎi', tone: 3, pic: 'ny_buy', en: 'to buy' }, b: { zh: '卖', py: 'mài', tone: 4, pic: 'ny_sell', en: 'to sell' } },
        { a: { zh: '左', py: 'zuǒ', tone: 3, pic: 'tn_left', en: 'left' }, b: { zh: '坐', py: 'zuò', tone: 4, pic: 'tn_sit', en: 'to sit' } },
        { a: { zh: '贵', py: 'guì', tone: 4, pic: 'ny_dear', en: 'expensive' }, b: { zh: '鬼', py: 'guǐ', tone: 3, pic: 'tn_ghost', en: 'ghost' } },
        { a: { zh: '七', py: 'qī', tone: 1, pic: 'tn_seven', en: 'seven' }, b: { zh: '骑', py: 'qí', tone: 2, pic: 'ny_bike', en: 'to ride' } }
      ],
      toneSets: {
        qi: { py: ['qī', 'qí', 'qǐ', 'qì'], zh: ['七', '骑', '起', '气'], en: ['seven', 'to ride', 'to get up', 'air'] }
      },
      // read: true = to recognise, not to write (reading runs ahead of writing). older: true = written by child 1 only.
      chars: [
        { ch: '白', py: 'bái', en: 'white', es: 'blanco', real: false, poem: true, easy: true, word: { zh: '白云', py: 'báiyún', en: 'white cloud' } },
        { ch: '入', py: 'rù', en: 'to enter', es: 'entrar', real: false, poem: true, easy: true, word: { zh: '入口', py: 'rùkǒu', en: 'entrance' } },
        { ch: '千', py: 'qiān', en: 'thousand', es: 'mil', real: false, poem: true, parts: '丿 + 十 (ten)', word: { zh: '一千', py: 'yìqiān', en: 'one thousand' } },
        { ch: '目', py: 'mù', en: 'eye', es: 'ojo', real: true, poem: true, easy: true, parts: 'On the left side it means eye: 眼 (eye), 睛 (eyeball); with a hand on top: 看 (to look)', word: { zh: '节目', py: 'jiémù', en: 'show, programme' } },
        { ch: '楼', py: 'lóu', en: 'building; floor', es: 'edificio; planta', real: false, poem: true, read: true, parts: '木 (wood: the meaning) + 娄 lóu (the sound)', word: { zh: '楼上', py: 'lóushàng', en: 'upstairs' } },
        { ch: '出', py: 'chū', en: 'to go out', es: 'salir', real: false, word: { zh: '出口', py: 'chūkǒu', en: 'exit' } },
        { ch: '车', py: 'chē', en: 'vehicle, car', es: 'coche, vehículo', real: true, parts: 'The 车 family: 火车 (train), 汽车 (car), 自行车 (bicycle)', word: { zh: '火车', py: 'huǒchē', en: 'train' } },
        { ch: '左', py: 'zuǒ', en: 'left', es: 'izquierda', real: true, parts: 'a left hand on top + 工', word: { zh: '左边', py: 'zuǒbian', en: 'left side' } },
        { ch: '右', py: 'yòu', en: 'right', es: 'derecha', real: false, parts: 'a hand on top + 口', word: { zh: '右边', py: 'yòubian', en: 'right side' } },
        { ch: '走', py: 'zǒu', en: 'to walk; to leave', es: 'andar; irse', real: true, older: true, parts: '土 (a person, in the old form) + 止 (a foot)', word: { zh: '走路', py: 'zǒulù', en: 'to walk' } },
        { ch: '买', py: 'mǎi', en: 'to buy', es: 'comprar', real: false, older: true, parts: '卖 (to sell) = 十 + 买', word: { zh: '买东西', py: 'mǎi dōngxi', en: 'to go shopping' } },
        { ch: '站', py: 'zhàn', en: 'to stand; station', es: 'estar de pie; estación', real: false, read: true, parts: '立 (to stand: the meaning) + 占 zhàn (the sound)', word: { zh: '地铁站', py: 'dìtiězhàn', en: 'subway station' } }
      ],
      stories: [
        {
          id: 's9', title: { zh: '豆豆坐地铁', py: 'Dòudou zuò dìtiě', en: 'Doudou takes the subway' },
          pages: [
            { zh: '星期六，妈妈带豆豆和姐姐坐地铁，去博物馆看恐龙。', py: 'Xīngqīliù, māma dài Dòudou hé jiějie zuò dìtiě, qù bówùguǎn kàn kǒnglóng.', en: 'On Saturday, Mum takes Doudou and his big sister on the subway to see the dinosaurs at the museum.', pic: 's9_1', bg: 'day', y: { zh: '豆豆坐地铁，去博物馆看恐龙。', py: 'Dòudou zuò dìtiě, qù bówùguǎn kàn kǒnglóng.', en: 'Doudou takes the subway to the museum to see the dinosaurs.' } },
            { zh: '到了地铁站，豆豆找不到他的地铁卡了。原来，一只鸽子把它叼走了！', py: 'Dào le dìtiězhàn, Dòudou zhǎo bu dào tā de dìtiěkǎ le. Yuánlái, yì zhī gēzi bǎ tā diāo zǒu le!', en: "At the subway station, Doudou can't find his subway card. Then he sees why: a pigeon has carried it off in its beak!", pic: 's9_2', bg: 'day', y: { zh: '鸽子咕咕叼走了地铁卡！', py: 'Gēzi Gūgu diāo zǒu le dìtiě kǎ!', en: 'Gugu the pigeon grabs the subway card!' } },
            { zh: '“咕咕，咕咕！”鸽子飞进了地铁。豆豆追，姐姐追，妈妈也追，大家都上了车！', py: '“Gūgū, gūgū!” Gēzi fēi jìn le dìtiě. Dòudou zhuī, jiějie zhuī, māma yě zhuī, dàjiā dōu shàng le chē!', en: '"Coo, coo!" The pigeon flies onto the train. Doudou chases it, his sister chases it, Mum chases it too, and everyone gets on!', pic: 's9_3', bg: 'day', y: { zh: '咕咕飞进了地铁。大家都追！', py: 'Gūgu fēi jìn le dìtiě. Dàjiā dōu zhuī!', en: 'Gugu flies into the subway. Everyone chases him!' } },
            { zh: '到了下一站，妈妈看看地图：“糟糕，我们坐错车了！”', py: 'Dào le xià yí zhàn, māma kànkan dìtú: “Zāogāo, wǒmen zuò cuò chē le!”', en: 'At the next stop, Mum looks at the map: "Oh no, we\'re on the wrong train!"', pic: 's9_4', bg: 'day', y: { zh: '妈妈说：“糟糕，坐错车了！”', py: 'Māma shuō: “Zāogāo, zuò cuò chē le!”', en: 'Mum says: "Oh no, we took the wrong train!"' } },
            { zh: '大家从出口出来，可是这是哪儿呢？他们迷路了。', py: 'Dàjiā cóng chūkǒu chūlai, kěshì zhè shì nǎr ne? Tāmen mílù le.', en: 'Everyone comes out of the exit. But where are they? They are lost.', pic: 's9_5', bg: 'day', y: { zh: '这是哪儿？他们迷路了。', py: 'Zhè shì nǎr? Tāmen mílù le.', en: 'Where is this? They are lost.' } },
            { zh: '豆豆问卖水果的阿姨：“请问，博物馆在哪儿？”阿姨说：“一直走，到红绿灯往左拐，博物馆就在公园对面。”', py: 'Dòudou wèn mài shuǐguǒ de āyí: “Qǐngwèn, bówùguǎn zài nǎr?” Āyí shuō: “Yìzhí zǒu, dào hónglǜdēng wǎng zuǒ guǎi, bówùguǎn jiù zài gōngyuán duìmiàn.”', en: 'Doudou asks the lady selling fruit: "Excuse me, where is the museum?" She says: "Go straight on, turn left at the traffic lights, and the museum is right across from the park."', pic: 's9_6', bg: 'day', y: { zh: '阿姨说：“一直走，往左拐，在公园对面。”', py: 'Āyí shuō: “Yìzhí zǒu, wǎng zuǒ guǎi, zài gōngyuán duìmiàn.”', en: 'The lady says: "Go straight, turn left, it\'s across from the park."' } },
            { zh: '他们一直走，往左拐，等绿灯亮了，再过马路……博物馆到了！', py: 'Tāmen yìzhí zǒu, wǎng zuǒ guǎi, děng lǜdēng liàng le, zài guò mǎlù…… Bówùguǎn dào le!', en: 'They go straight on, turn left, wait for the green light and then cross the street... here is the museum!', pic: 's9_7', bg: 'day', y: { zh: '等绿灯，过马路，博物馆到了！', py: 'Děng lǜdēng, guò mǎlù, bówùguǎn dào le!', en: 'Wait for the green light, cross the road: here is the museum!' } },
            { zh: '他们走进入口，抬头一看：咕咕正站在大恐龙的头上！', py: 'Tāmen zǒu jìn rùkǒu, táitóu yí kàn: Gūgū zhèng zhàn zài dà kǒnglóng de tóu shang!', en: 'They walk in through the entrance and look up: Coo-coo is standing on the big dinosaur\'s head!', pic: 's9_8', bg: 'day', y: { zh: '看！咕咕站在恐龙的头上！', py: 'Kàn! Gūgu zhàn zài kǒnglóng de tóu shang!', en: 'Look! Gugu is standing on the dinosaur\'s head!' } }
          ],
          questions: [
            { q: { zh: '豆豆他们要去哪儿？', py: 'Dòudou tāmen yào qù nǎr?' }, options: ['bowuguan', 'caochang', 'chukou'], answer: 'bowuguan', lv: 1 },
            { q: { zh: '是谁叼走了地铁卡？', py: 'Shì shéi diāo zǒu le dìtiěkǎ?' }, options: ['gezi', 'konglong', 'jiejie'], answer: 'gezi', lv: 1 },
            { q: { zh: '到了下一站，妈妈发现了什么？', py: 'Dào le xià yí zhàn, māma fāxiàn le shénme?' }, options: ['zuocuo', 'pianyi', 'duimian'], answer: 'zuocuo', lv: 1 },
            { q: { zh: '阿姨说先一直走，然后呢？', py: 'Āyí shuō xiān yìzhí zǒu, ránhòu ne?' }, options: ['wangzuoguai', 'wangyouguai', 'zhaobudao'], answer: 'wangzuoguai', lv: 2 },
            { q: { zh: '博物馆在公园的哪儿？', py: 'Bówùguǎn zài gōngyuán de nǎr?' }, options: ['duimian', 'pangbian', 'chukou'], answer: 'duimian', lv: 2 },
            { q: { zh: '最后，咕咕站在什么上面？', py: 'Zuìhòu, Gūgū zhàn zài shénme shàngmian?' }, options: ['konglong', 'ditiezhan', 'mai'], answer: 'konglong', lv: 2 }
          ]
        },
        {
          id: 's10', title: { zh: '买水果', py: 'Mǎi shuǐguǒ', en: 'Buying fruit' },
          pages: [
            { zh: '看完恐龙，豆豆饿了。博物馆旁边有一个水果摊。', py: 'Kàn wán kǒnglóng, Dòudou è le. Bówùguǎn pángbiān yǒu yí ge shuǐguǒtān.', en: 'After the dinosaurs, Doudou is hungry. Next to the museum there is a fruit stand.', pic: 's10_1', bg: 'day', y: { zh: '豆豆饿了。旁边有水果摊。', py: 'Dòudou è le. Pángbiān yǒu shuǐguǒ tān.', en: 'Doudou is hungry. There is a fruit stall next to the museum.' } },
            { zh: '卖水果的阿姨说：“快来买！我的苹果又大又甜！”', py: 'Mài shuǐguǒ de āyí shuō: “Kuài lái mǎi! Wǒ de píngguǒ yòu dà yòu tián!”', en: 'The fruit lady calls: "Come and buy! My apples are big and sweet!"', pic: 's10_2', bg: 'day', y: { zh: '阿姨卖苹果：“又大又甜！”', py: 'Āyí mài píngguǒ: “Yòu dà yòu tián!”', en: 'The lady sells apples: "Big and sweet!"' } },
            { zh: '豆豆问：“阿姨，苹果多少钱一个？”阿姨说：“三块钱一个。”', py: 'Dòudou wèn: “Āyí, píngguǒ duōshao qián yí ge?” Āyí shuō: “Sān kuài qián yí ge.”', en: 'Doudou asks: "How much is one apple?" She says: "Three dollars each."', pic: 's10_3', bg: 'day', y: { zh: '“苹果多少钱？”“三块钱一个。”', py: '“Píngguǒ duōshao qián?” “Sān kuài qián yí ge.”', en: '"How much are the apples?" "Three yuan each."' } },
            { zh: '姐姐说：“三块？太贵了！便宜一点儿吧！”', py: 'Jiějie shuō: “Sān kuài? Tài guì le! Piányi yìdiǎnr ba!”', en: 'His sister says: "Three dollars? That\'s too expensive! Make it a bit cheaper!"', pic: 's10_4', bg: 'day', y: { zh: '姐姐说：“太贵了！便宜一点儿吧！”', py: 'Jiějie shuō: “Tài guì le! Piányi yìdiǎnr ba!”', en: 'His sister says: "Too expensive! A bit cheaper, please!"' } },
            { zh: '阿姨笑了：“好吧，五块钱两个。”妈妈买了两个苹果。', py: 'Āyí xiào le: “Hǎo ba, wǔ kuài qián liǎng ge.” Māma mǎi le liǎng ge píngguǒ.', en: 'She laughs: "All right, two for five dollars." Mum buys two apples.', pic: 's10_5', bg: 'day', y: { zh: '阿姨说：“好吧，五块钱两个。”', py: 'Āyí shuō: “Hǎo ba, wǔ kuài qián liǎng ge.”', en: 'The lady says: "All right, two for five yuan."' } },
            { zh: '这时候，咕咕飞来了，把地铁卡放在豆豆的手里。', py: 'Zhè shíhou, Gūgū fēi lái le, bǎ dìtiěkǎ fàng zài Dòudou de shǒu li.', en: "Just then, Coo-coo flies over and puts the subway card in Doudou's hand.", pic: 's10_6', bg: 'day', y: { zh: '咕咕飞来了，送回了地铁卡！', py: 'Gūgu fēi lái le, sòng huí le dìtiě kǎ!', en: 'Gugu flies over and brings back the subway card!' } },
            { zh: '豆豆笑着说：“谢谢你，咕咕！”他给了咕咕一小块苹果。', py: 'Dòudou xiàozhe shuō: “Xièxie nǐ, Gūgū!” Tā gěi le Gūgū yì xiǎo kuài píngguǒ.', en: 'Doudou smiles: "Thank you, Coo-coo!" He gives Coo-coo a little piece of apple.', pic: 's10_7', bg: 'day', y: { zh: '“谢谢你，咕咕！”豆豆给它一块苹果。', py: '“Xièxie nǐ, Gūgu!” Dòudou gěi tā yí kuài píngguǒ.', en: '"Thank you, Gugu!" Doudou gives him a piece of apple.' } }
          ],
          questions: [
            { q: { zh: '水果摊在哪儿？', py: 'Shuǐguǒtān zài nǎr?' }, options: ['pangbian', 'duimian', 'rukou'], answer: 'pangbian', lv: 1 },
            { q: { zh: '阿姨在做什么？', py: 'Āyí zài zuò shénme?' }, options: ['mai', 'milu', 'guomalu'], answer: 'mai', lv: 1 },
            { q: { zh: '三块钱一个，姐姐觉得怎么样？', py: 'Sān kuài qián yí ge, jiějie juéde zěnmeyàng?' }, options: ['gui', 'pianyi', 'kaixin'], answer: 'gui', lv: 1 },
            { q: { zh: '五块钱两个，是贵了还是便宜了？', py: 'Wǔ kuài qián liǎng ge, shì guì le háishi piányi le?' }, options: ['pianyi', 'gui', 'zuocuo'], answer: 'pianyi', lv: 2 },
            { q: { zh: '谁把地铁卡送回来了？', py: 'Shéi bǎ dìtiěkǎ sòng huílai le?' }, options: ['gezi', 'jiejie', 'konglong'], answer: 'gezi', lv: 2 }
          ]
        }
      ],
      // Level 2 retell: the longer story from 4 pictures; each picture covers two pages, so the child links the events
      retell: { story: 's9', groups: [[0, 1], [2, 3], [4, 5], [6, 7]], prompt: { zh: '看图说一说：发生了什么？', py: 'Kàn tú shuō yi shuō: fāshēng le shénme?', en: 'Look at the picture and tell: what happened?' } },
      // New story (新故事): text the child has never seen, made only of words already taught. Child 1 reads it first;
      // listening and Pinyin taps are counted so the report can show "read alone". Child 2 listens and answers with pictures.
      newStory: {
        id: 'n5', title: { zh: '去公园', py: 'Qù gōngyuán', en: 'Going to the park' },
        pages: [
          { zh: '星期天，乐乐和爸爸坐地铁去公园。', py: 'Xīngqītiān, Lèle hé bàba zuò dìtiě qù gōngyuán.', en: 'On Sunday, Lele and her dad take the subway to the park.', pic: 'n5_1', bg: 'day' },
          { zh: '到了下一站，他们下车，从出口出来。', py: 'Dào le xià yí zhàn, tāmen xià chē, cóng chūkǒu chūlai.', en: 'At the next stop they get off and come out of the exit.', pic: 'n5_2', bg: 'day' },
          { zh: '爸爸说：“一直走，过马路，公园就在对面。”', py: 'Bàba shuō: “Yìzhí zǒu, guò mǎlù, gōngyuán jiù zài duìmiàn.”', en: 'Dad says: "Go straight on, cross the street, and the park is right across."', pic: 'n5_3', bg: 'day' },
          { zh: '在公园里，乐乐看到很多鸽子，鸽子在吃东西。', py: 'Zài gōngyuán li, Lèle kàn dào hěn duō gēzi, gēzi zài chī dōngxi.', en: 'In the park, Lele sees lots of pigeons. The pigeons are eating.', pic: 'n5_4', bg: 'day' },
          { zh: '一只鸽子飞到乐乐的头上，乐乐哈哈大笑！', py: 'Yì zhī gēzi fēi dào Lèle de tóu shang, Lèle hāhā dà xiào!', en: "A pigeon lands on Lele's head, and Lele laughs out loud!", pic: 'n5_5', bg: 'day' }
        ],
        questions: [
          { q: { zh: '乐乐和爸爸怎么去公园？', py: 'Lèle hé bàba zěnme qù gōngyuán?' }, options: ['ditiezhan', 'zuofeiji', 'huati'], answer: 'ditiezhan', lv: 1 },
          { q: { zh: '他们从哪儿出来？', py: 'Tāmen cóng nǎr chūlai?' }, options: ['chukou', 'rukou', 'pangbian'], answer: 'chukou', lv: 1 },
          { q: { zh: '公园在哪儿？', py: 'Gōngyuán zài nǎr?' }, options: ['duimian', 'pangbian', 'ditiezhan'], answer: 'duimian', lv: 1 },
          { q: { zh: '鸽子飞到乐乐头上，乐乐怎么了？', py: 'Gēzi fēi dào Lèle tóu shang, Lèle zěnme le?' }, options: ['xiao', 'ku', 'shengqi'], answer: 'xiao', pics: {'xiao': 'lf_xiao', 'ku': 'lf_ku', 'shengqi': 'lf_shengqi'}, lv: 2 }
        ]
      },
      dialogues: [
        { id: 'd21', lv: 1, q: { zh: '你怎么去学校？', py: 'Nǐ zěnme qù xuéxiào?' }, a: { zh: '我坐地铁去学校。', py: 'Wǒ zuò dìtiě qù xuéxiào.' }, pic: 'ny_station' },
        { id: 'd22', lv: 2, q: { zh: '要是你迷路了，你怎么办？', py: 'Yàoshi nǐ mílù le, nǐ zěnme bàn?' }, a: { zh: '要是我迷路了，我就站着不动，找警察帮忙。', py: 'Yàoshi wǒ mílù le, wǒ jiù zhànzhe bú dòng, zhǎo jǐngchá bāngmáng.' }, pic: 'ny_lost' },
        { id: 'd23', lv: 2, q: { zh: '从我们家到公园怎么走？', py: 'Cóng wǒmen jiā dào gōngyuán zěnme zǒu?' }, a: { zh: '出门往右拐，一直走，过马路就到了。', py: 'Chū mén wǎng yòu guǎi, yìzhí zǒu, guò mǎlù jiù dào le.' }, pic: 'ny_cross' },
        { id: 'd24', lv: 1, q: { zh: '请问，博物馆在哪儿？', py: 'Qǐngwèn, bówùguǎn zài nǎr?' }, a: { zh: '博物馆在公园对面。', py: 'Bówùguǎn zài gōngyuán duìmiàn.' }, pic: 'ny_museum' },
        { id: 'd25', lv: 2, q: { zh: '苹果三块钱一个，贵不贵？', py: 'Píngguǒ sān kuài qián yí ge, guì bu guì?' }, a: { zh: '太贵了！便宜一点儿吧！', py: 'Tài guì le! Piányi yìdiǎnr ba!' }, pic: 'ny_dear' }
      ],
      depth: [
        { id: 'o7', kind: 'opp', en: 'exit', q: { zh: '“出口”的反义词是什么？', py: '“Chūkǒu” de fǎnyìcí shì shénme?' }, pic: 'ny_exit', options: [{ zh: '入口', py: 'rùkǒu', en: 'entrance', pic: 'ny_entrance' }, { zh: '对面', py: 'duìmiàn', en: 'across from', pic: 'ny_opposite' }, { zh: '地铁站', py: 'dìtiězhàn', en: 'subway station', pic: 'ny_station' }], answer: '入口' },
        { id: 'o8', kind: 'opp', en: 'to buy', q: { zh: '“买”的反义词是什么？', py: '“Mǎi” de fǎnyìcí shì shénme?' }, pic: 'ny_buy', options: [{ zh: '卖', py: 'mài', en: 'to sell', pic: 'ny_sell' }, { zh: '贵', py: 'guì', en: 'expensive', pic: 'ny_dear' }, { zh: '走', py: 'zǒu', en: 'to walk', pic: 'act_step3' }], answer: '卖' },
        { id: 'o9', kind: 'opp', en: 'cheap', q: { zh: '“便宜”的反义词是什么？', py: '“Piányi” de fǎnyìcí shì shénme?' }, pic: 'ny_cheap', options: [{ zh: '贵', py: 'guì', en: 'expensive', pic: 'ny_dear' }, { zh: '旁边', py: 'pángbiān', en: 'next to', pic: 'ny_beside' }, { zh: '迷路', py: 'mílù', en: 'to get lost', pic: 'ny_lost' }], answer: '贵' },
        { id: 'o10', kind: 'opp', en: 'turn left', q: { zh: '“往左拐”的反义词是什么？', py: '“Wǎng zuǒ guǎi” de fǎnyìcí shì shénme?' }, pic: 'ny_left', options: [{ zh: '往右拐', py: 'wǎng yòu guǎi', en: 'turn right', pic: 'ny_right' }, { zh: '一直走', py: 'yìzhí zǒu', en: 'go straight on', pic: 'ny_straight' }, { zh: '过马路', py: 'guò mǎlù', en: 'cross the street', pic: 'ny_cross' }], answer: '往右拐' },
        { id: 'm7', kind: 'mw', q: { zh: '一什么车？哪个对？', py: 'Yì shénme chē? Nǎge duì?' }, pic: 'ny_car', options: [{ zh: '一辆车', py: 'yí liàng chē', en: 'a car' }, { zh: '一本车', py: 'yì běn chē', en: '(wrong word)' }, { zh: '一张车', py: 'yì zhāng chē', en: '(wrong word)' }], answer: '一辆车' },
        { id: 'm8', kind: 'mw', q: { zh: '一什么楼？哪个对？', py: 'Yì shénme lóu? Nǎge duì?' }, pic: 'ny_floor', options: [{ zh: '一层楼', py: 'yì céng lóu', en: 'one floor (of a building)' }, { zh: '一本楼', py: 'yì běn lóu', en: '(wrong word)' }, { zh: '一只楼', py: 'yì zhī lóu', en: '(wrong word)' }], answer: '一层楼' },
        // Word families (Level 2): words that share a character; the family is shown together after the answer
        { id: 'f1', kind: 'fam', root: '车', rootEn: 'vehicle', q: { zh: '哪个是“火车”？', py: 'Nǎge shì “huǒchē”?' }, options: [{ zh: '火车', py: 'huǒchē', en: 'train', pic: 'ny_train' }, { zh: '汽车', py: 'qìchē', en: 'car', pic: 'ny_car' }, { zh: '自行车', py: 'zìxíngchē', en: 'bicycle', pic: 'ny_bike' }], answer: '火车' },
        { id: 'f2', kind: 'fam', root: '口', rootEn: 'opening, mouth', q: { zh: '哪个是“路口”？', py: 'Nǎge shì “lùkǒu”?' }, options: [{ zh: '路口', py: 'lùkǒu', en: 'crossroads', pic: 'ny_crossroad' }, { zh: '出口', py: 'chūkǒu', en: 'exit', pic: 'ny_exit' }, { zh: '入口', py: 'rùkǒu', en: 'entrance', pic: 'ny_entrance' }], answer: '路口' }
      ],
      actions: [
        { id: 'left5', zh: '往左转', py: 'wǎng zuǒ zhuǎn', en: 'turn to the left', pic: 'act_left', lv: 1, move: 'sway' },
        { id: 'right5', zh: '往右转', py: 'wǎng yòu zhuǎn', en: 'turn to the right', pic: 'act_right', lv: 1, move: 'sway' },
        { id: 'step3', zh: '往前走三步', py: 'wǎng qián zǒu sān bù', en: 'walk three steps forward', pic: 'act_step3', lv: 1, move: 'run' },
        { id: 'red', zh: '红灯，停！', py: 'Hóngdēng, tíng!', en: 'red light: stop!', pic: 'act_red', lv: 1, move: 'still' },
        { id: 'green', zh: '绿灯，走！', py: 'Lǜdēng, zǒu!', en: 'green light: go!', pic: 'act_green', lv: 1, move: 'run' },
        { id: 'look', zh: '左看看，右看看', py: 'zuǒ kànkan, yòu kànkan', en: 'look left, look right', pic: 'act_look', lv: 1, move: 'sway' },
        { id: 'hold', zh: '拉好扶手', py: 'lā hǎo fúshǒu', en: 'hold on to the handrail', pic: 'act_hold', lv: 1, move: 'still' },
        { id: 'pigeon', zh: '学鸽子走路', py: 'xué gēzi zǒulù', en: 'walk like a pigeon', pic: 'act_pigeon', lv: 1, move: 'run' }
      ],
      // two-character words for 词语默写 (child 1 writes them from memory; both characters already taught)
      writeWords: [{ zh: '白天', py: 'báitiān', en: 'daytime' }, { zh: '左手', py: 'zuǒshǒu', en: 'left hand' }, { zh: '右手', py: 'yòushǒu', en: 'right hand' }, { zh: '上车', py: 'shàng chē', en: 'to get on (a bus, train)' }, { zh: '下车', py: 'xià chē', en: 'to get off' }, { zh: '出门', py: 'chū mén', en: 'to go out' }],
      orderPool: ['yizhizou', 'wangzuoguai', 'wangyouguai', 'guomalu'],
      // Pictures that look alike never appear together in one set of bubbles or memory cards
      lookalike: [['chukou', 'rukou'], ['wangzuoguai', 'wangyouguai', 'yizhizou'], ['duimian', 'pangbian', 'pianyi', 'gui', 'mai', 'bowuguan', 'konglong'], ['ditiezhan', 'xiayizhan', 'zuocuo', 'milu', 'zhaobudao']]
    }
    ,
    {
      // Level 2, Chapter 6: describing and comparing through a mystery and riddles. Opposites live inside the chapter.
      // Grammar met: 着 (戴着, 穿着), 比…多了 / 一点儿, 跟…(不)一样, 不是…吗？, 原来, 得 (跳得很快), 离…远/近, 我觉得…因为….
      id: 'm6', live: true, icon: 'chapter6', level: 2,
      title: { zh: '小侦探', py: 'Xiǎo zhēntàn', en: 'Little detectives', es: 'Pequeños detectives' },
      chapterZh: '第六章', chapterEn: 'Chapter 6',
      poem: {
        id: 'p6', title: { zh: '画', py: 'Huà', en: 'A painting' }, author: { zh: '相传为王维', py: 'xiāngchuán wéi Wáng Wéi', en: 'traditionally attributed to Wang Wei (Tang dynasty)' },
        lines: [
          { zh: '远看山有色，', py: 'Yuǎn kàn shān yǒu sè,', en: 'From far away, the mountain has colour;', pic: 'p6_far', bg: 'day' },
          { zh: '近听水无声。', py: 'jìn tīng shuǐ wú shēng.', en: 'close up, the water makes no sound.', pic: 'p6_near', bg: 'day' },
          { zh: '春去花还在，', py: 'Chūn qù huā hái zài,', en: 'Spring has gone, but the flowers are still here;', pic: 'p6_flowers', bg: 'day' },
          { zh: '人来鸟不惊。', py: 'rén lái niǎo bù jīng.', en: "people come, and the birds aren't scared.", pic: 'p6_birds', bg: 'day' }
        ],
        note: 'A riddle poem: what is it? A painting! Everything in it is the opposite of real life (far/near, come/go, have/not have). Next: the word cards for 远 近 色 声 来 去 有 在, and 谁 (to read).'
      },
      rhyme: {
        id: 'r6', title: { zh: '小侦探', py: 'Xiǎo zhēntàn', en: 'Little detective' },
        lines: [
          { zh: '小侦探，眼睛亮，', py: 'Xiǎo zhēntàn, yǎnjing liàng,', en: 'Little detective, bright eyes,', pic: 'dt_detective', bg: 'day' },
          { zh: '看一看，想一想。', py: 'kàn yi kàn, xiǎng yi xiǎng.', en: 'look and look, think and think.', pic: 'dt_guess', bg: 'day' },
          { zh: '高的矮的不一样，', py: 'Gāo de ǎi de bù yíyàng,', en: 'Tall and short are not the same,', pic: 'dt_short_h', bg: 'day' },
          { zh: '长的短的比一比。', py: 'cháng de duǎn de bǐ yi bǐ.', en: 'long and short, compare them.', pic: 'dt_long', bg: 'day' },
          { zh: '远看小，近看大，', py: 'Yuǎn kàn xiǎo, jìn kàn dà,', en: 'Far away it looks small, close up it looks big,', pic: 'dt_far', bg: 'day' },
          { zh: '听听声音猜一猜。', py: 'tīngting shēngyīn cāi yi cāi.', en: 'listen to the sound and guess.', pic: 'dt_sound', bg: 'day' },
          { zh: '找到线索笑哈哈，', py: 'Zhǎo dào xiànsuǒ xiào hāhā,', en: 'Found a clue, ha ha ha,', pic: 'dt_clue', bg: 'day' },
          { zh: '小小侦探本领大！', py: 'xiǎoxiǎo zhēntàn běnlǐng dà!', en: 'little detectives are very clever!', pic: 'dt_found', bg: 'day' }
        ],
        questions: [
          { q: { zh: '儿歌里，高的和什么不一样？', py: 'Érgē li, gāo de hé shénme bù yíyàng?' }, options: ['ai', 'yiyang', 'yuan'], answer: 'ai', lv: 1 },
          { q: { zh: '小侦探在找什么？', py: 'Xiǎo zhēntàn zài zhǎo shénme?' }, options: ['xiansuo', 'miyu', 'yanse'], answer: 'xiansuo', lv: 1 },
          { q: { zh: '听什么，猜一猜？', py: 'Tīng shénme, cāi yi cāi?' }, options: ['shengyin', 'yanse', 'jin'], answer: 'shengyin', lv: 2 }
        ]
      },
      words: [
        { id: 'zhentan', zh: '侦探', py: 'zhēntàn', en: 'detective', es: 'detective', pic: 'dt_detective', lv: 1, s: { zh: '我是小侦探！', py: 'Wǒ shì xiǎo zhēntàn!' } },
        { id: 'xiansuo', zh: '线索', py: 'xiànsuǒ', en: 'clue', es: 'pista', pic: 'dt_clue', lv: 1, s: { zh: '地上有一个线索。', py: 'Dì shang yǒu yí ge xiànsuǒ.' } },
        { id: 'cai', zh: '猜', py: 'cāi', en: 'to guess', es: 'adivinar', pic: 'dt_guess', lv: 1, s: { zh: '你猜，我是谁？', py: 'Nǐ cāi, wǒ shì shéi?' } },
        { id: 'miyu', sayS: true, zh: '谜语', py: 'míyǔ', en: 'riddle', es: 'adivinanza', pic: 'dt_riddle', lv: 1, s: { zh: '我们来猜谜语吧！', py: 'Wǒmen lái cāi míyǔ ba!' } },
        { id: 'diu', zh: '丢', py: 'diū', en: 'to lose', es: 'perder', pic: 'dt_lost', lv: 1, s: { zh: '我的帽子丢了！', py: 'Wǒ de màozi diū le!' } },
        { id: 'zhaodao', zh: '找到', py: 'zhǎodào', en: 'to find', es: 'encontrar', pic: 'dt_found', lv: 1, s: { zh: '我找到了！', py: 'Wǒ zhǎo dào le!' } },
        { id: 'faxian', zh: '发现', py: 'fāxiàn', en: 'to discover, to notice', es: 'descubrir', pic: 'dt_discover', lv: 1, s: { zh: '豆豆发现了一根羽毛。', py: 'Dòudou fāxiàn le yì gēn yǔmáo.' } },
        { id: 'yuanlai', sayS: true, zh: '原来', py: 'yuánlái', en: 'so it was..., it turns out', es: 'resulta que', pic: 'dt_turnsout', lv: 1, s: { zh: '原来是你呀！', py: 'Yuánlái shì nǐ ya!' } },
        { id: 'dai', zh: '戴', py: 'dài', en: 'to wear (a hat, glasses)', es: 'llevar puesto (gorro, gafas)', pic: 'dt_wear', lv: 1, s: { zh: '乐乐戴着黄帽子。', py: 'Lèle dàizhe huáng màozi.' } },
        { id: 'xiang_like', zh: '像', py: 'xiàng', en: 'to look like', es: 'parecerse a', pic: 'dt_alike', lv: 1, s: { zh: '这个脚印很像弟弟的。', py: 'Zhè ge jiǎoyìn hěn xiàng dìdi de.' } },
        { id: 'yiyang', zh: '一样', py: 'yíyàng', en: 'the same', es: 'igual', pic: 'dt_same', lv: 1, s: { zh: '我们的帽子一样。', py: 'Wǒmen de màozi yíyàng.' } },
        { id: 'chang', zh: '长', py: 'cháng', en: 'long', es: 'largo', pic: 'dt_long', lv: 1, s: { zh: '长颈鹿的脖子很长。', py: 'Chángjǐnglù de bózi hěn cháng.' } },
        { id: 'duan', zh: '短', py: 'duǎn', en: 'short (length)', es: 'corto', pic: 'dt_short', lv: 2, s: { zh: '小兔子的尾巴很短。', py: 'Xiǎo tùzi de wěiba hěn duǎn.' } },
        { id: 'ai', zh: '矮', py: 'ǎi', en: 'short (height)', es: 'bajo', pic: 'dt_short_h', lv: 2, s: { zh: '小树比大树矮多了。', py: 'Xiǎo shù bǐ dà shù ǎi duō le.' } },
        { id: 'pang', zh: '胖', py: 'pàng', en: 'chubby (animals)', es: 'gordito', pic: 'dt_fat', lv: 2, s: { zh: '熊猫胖胖的，真可爱。', py: 'Xióngmāo pàngpàng de, zhēn kě\'ài.' } },
        { id: 'shou', zh: '瘦', py: 'shòu', en: 'thin', es: 'delgado', pic: 'dt_thin', lv: 2, s: { zh: '这只鸽子很瘦。', py: 'Zhè zhī gēzi hěn shòu.' } },
        { id: 'yuan', zh: '远', py: 'yuǎn', en: 'far', es: 'lejos', pic: 'dt_far', lv: 2, s: { zh: '学校离我家不远。', py: 'Xuéxiào lí wǒ jiā bù yuǎn.' } },
        { id: 'jin', zh: '近', py: 'jìn', en: 'near', es: 'cerca', pic: 'dt_near', lv: 2, s: { zh: '公园离我家很近。', py: 'Gōngyuán lí wǒ jiā hěn jìn.' } },
        { id: 'yanse', zh: '颜色', py: 'yánsè', en: 'colour', es: 'color', pic: 'dt_colour', lv: 2, s: { zh: '你喜欢什么颜色？', py: 'Nǐ xǐhuan shénme yánsè?' } },
        { id: 'shengyin', zh: '声音', py: 'shēngyīn', en: 'sound, voice', es: 'sonido, voz', pic: 'dt_sound', lv: 2, s: { zh: '这是什么声音？', py: 'Zhè shì shénme shēngyīn?' } }
      ],
      tonePairs: [
        { a: { zh: '猜', py: 'cāi', tone: 1, pic: 'dt_guess', en: 'to guess' }, b: { zh: '菜', py: 'cài', tone: 4, pic: 'tn_veg', en: 'vegetable' } },
        { a: { zh: '远', py: 'yuǎn', tone: 3, pic: 'dt_far', en: 'far' }, b: { zh: '圆', py: 'yuán', tone: 2, pic: 'tn_round', en: 'round' } },
        { a: { zh: '短', py: 'duǎn', tone: 3, pic: 'dt_short', en: 'short' }, b: { zh: '断', py: 'duàn', tone: 4, pic: 'tn_broken', en: 'broken' } },
        { a: { zh: '胖', py: 'pàng', tone: 4, pic: 'dt_fat', en: 'chubby' }, b: { zh: '旁', py: 'páng', tone: 2, pic: 'ny_beside', en: 'side (旁边 next to)' } }
      ],
      toneSets: {
        cai: { py: ['cāi', 'cái', 'cǎi', 'cài'], zh: ['猜', '才', '彩', '菜'], en: ['to guess', 'only then', 'colourful', 'vegetable'] }
      },
      chars: [
        { ch: '远', py: 'yuǎn', en: 'far', es: 'lejos', real: false, poem: true, parts: '辶 (walking: the meaning) + 元 yuán (the sound). 辶 is also in 近 这 还 进 过', word: { zh: '远处', py: 'yuǎnchù', en: 'far away' } },
        { ch: '近', py: 'jìn', en: 'near', es: 'cerca', real: false, poem: true, parts: '辶 (walking: the meaning) + 斤 jīn (the sound)', word: { zh: '附近', py: 'fùjìn', en: 'nearby' } },
        { ch: '色', py: 'sè', en: 'colour', es: 'color', real: false, poem: true, word: { zh: '颜色', py: 'yánsè', en: 'colour' } },
        { ch: '声', py: 'shēng', en: 'sound', es: 'sonido', real: false, poem: true, word: { zh: '声音', py: 'shēngyīn', en: 'sound, voice' } },
        { ch: '来', py: 'lái', en: 'to come', es: 'venir', real: true, poem: true, easy: true, parts: 'Long ago it was a picture of wheat; the word "come" borrowed it', word: { zh: '回来', py: 'huílai', en: 'to come back' } },
        { ch: '去', py: 'qù', en: 'to go', es: 'ir', real: false, poem: true, easy: true, parts: '土 + 厶', word: { zh: '出去', py: 'chūqu', en: 'to go out' } },
        { ch: '有', py: 'yǒu', en: 'to have; there is', es: 'tener; hay', real: false, poem: true, easy: true, parts: 'a hand on top + 月', word: { zh: '没有', py: 'méiyǒu', en: "don't have; there isn't" } },
        { ch: '在', py: 'zài', en: 'at, in; to be (somewhere)', es: 'estar (en)', real: false, poem: true, easy: true, parts: '才 cái (the sound) + 土 (earth)', word: { zh: '现在', py: 'xiànzài', en: 'now' } },
        { ch: '长', py: 'cháng', en: 'long', es: 'largo', real: true, parts: 'An old man with long hair and a walking stick', word: { zh: '长头发', py: 'cháng tóufa', en: 'long hair' } },
        { ch: '衣', py: 'yī', en: 'clothes', es: 'ropa', real: true, parts: 'On the left it becomes 衤: 裤 (trousers), 衬衫 (shirt)', word: { zh: '衣服', py: 'yīfu', en: 'clothes' } },
        { ch: '谁', py: 'shéi', en: 'who', es: 'quién', real: false, read: true, parts: '讠 (words: the meaning) + 隹 (the sound)', word: { zh: '是谁', py: 'shì shéi', en: 'who is it?' } }
      ],
      stories: [
        {
          id: 's11', title: { zh: '谁拿了我的帽子？', py: 'Shéi ná le wǒ de màozi?', en: 'Who took my hat?' },
          pages: [
            { zh: '乐乐的黄帽子丢了！她说：“我来当小侦探，一定要找到它！”', py: 'Lèle de huáng màozi diū le! Tā shuō: “Wǒ lái dāng xiǎo zhēntàn, yídìng yào zhǎo dào tā!”', en: 'Lele\'s yellow hat is lost! She says: "I\'ll be a little detective. I\'m going to find it!"', pic: 's11_1', bg: 'day', y: { zh: '乐乐的黄帽子丢了！她来当小侦探。', py: 'Lèle de huáng màozi diū le! Tā lái dāng xiǎo zhēntàn.', en: 'Lele\'s yellow hat is lost! She will be a little detective.' } },
            { zh: '乐乐发现了第一个线索：地上有一根灰色的羽毛。她猜：“是咕咕吗？”', py: 'Lèle fāxiàn le dì yī ge xiànsuǒ: dì shang yǒu yì gēn huīsè de yǔmáo. Tā cāi: “Shì Gūgū ma?”', en: 'Lele finds the first clue: a grey feather on the ground. She guesses: "Is it Coo-coo?"', pic: 's11_2', bg: 'day', y: { zh: '线索：一根灰色的羽毛。是咕咕吗？', py: 'Xiànsuǒ: yì gēn huīsè de yǔmáo. Shì Gūgu ma?', en: 'A clue: a grey feather. Is it Gugu?' } },
            { zh: '咕咕说：“不是我！我只有羽毛，没有帽子。”', py: 'Gūgū shuō: “Bú shì wǒ! Wǒ zhǐ yǒu yǔmáo, méiyǒu màozi.”', en: 'Coo-coo says: "Not me! I only have feathers, I don\'t have a hat."', pic: 's11_3', bg: 'day', y: { zh: '咕咕说：“不是我！”', py: 'Gūgu shuō: “Bú shì wǒ!”', en: 'Gugu says: "Not me!"' } },
            { zh: '第二个线索：一个小脚印，比乐乐的脚小多了，很像弟弟的。', py: 'Dì èr ge xiànsuǒ: yí ge xiǎo jiǎoyìn, bǐ Lèle de jiǎo xiǎo duō le, hěn xiàng dìdi de.', en: "The second clue: a little footprint, much smaller than Lele's foot. It looks a lot like her little brother's.", pic: 's11_4', bg: 'day', y: { zh: '线索：一个小脚印，很像弟弟的。', py: 'Xiànsuǒ: yí ge xiǎo jiǎoyìn, hěn xiàng dìdi de.', en: 'A clue: a small footprint, a lot like little brother\'s.' } },
            { zh: '弟弟说：“不是我！我的帽子是蓝色的，跟你的不一样。”', py: 'Dìdi shuō: “Bú shì wǒ! Wǒ de màozi shì lánsè de, gēn nǐ de bù yíyàng.”', en: 'Her little brother says: "Not me! My hat is blue. It\'s not the same as yours."', pic: 's11_5', bg: 'day', y: { zh: '弟弟说：“不是我！我的帽子是蓝色的。”', py: 'Dìdi shuō: “Bú shì wǒ! Wǒ de màozi shì lánsè de.”', en: 'Little brother says: "Not me! My hat is blue."' } },
            { zh: '妈妈走过来，看了看乐乐，哈哈大笑。', py: 'Māma zǒu guòlai, kàn le kàn Lèle, hāhā dà xiào.', en: 'Mum comes over, takes a look at Lele, and laughs out loud.', pic: 's11_6', bg: 'day', y: { zh: '妈妈看了看乐乐，哈哈大笑。', py: 'Māma kàn le kàn Lèle, hāhā dà xiào.', en: 'Mum looks at Lele and bursts out laughing.' } },
            { zh: '“乐乐，你的帽子不是在你头上吗？”', py: '“Lèle, nǐ de màozi bú shì zài nǐ tóu shang ma?”', en: '"Lele, isn\'t your hat on your head?"', pic: 's11_7', bg: 'day', y: { zh: '“乐乐，帽子在你头上！”', py: '“Lèle, màozi zài nǐ tóu shang!”', en: '"Lele, the hat is on your head!"' } },
            { zh: '乐乐摸摸头。原来，帽子一直戴在她头上！大家都笑了。', py: 'Lèle mōmo tóu. Yuánlái, màozi yìzhí dài zài tā tóu shang! Dàjiā dōu xiào le.', en: 'Lele touches her head. So that\'s where it was: she was wearing the hat all along! Everyone laughs.', pic: 's11_8', bg: 'day', y: { zh: '原来，帽子一直戴在她头上！', py: 'Yuánlái, màozi yìzhí dài zài tā tóu shang!', en: 'So the hat was on her head all along!' } }
          ],
          questions: [
            { q: { zh: '乐乐的帽子怎么了？', py: 'Lèle de màozi zěnme le?' }, options: ['diu', 'zhaodao', 'yiyang'], answer: 'diu', pics: {'diu': 'lele_lost'}, lv: 1 },
            { q: { zh: '乐乐想当什么？', py: 'Lèle xiǎng dāng shénme?' }, options: ['zhentan', 'miyu', 'xiansuo'], answer: 'zhentan', pics: {'zhentan': 's11_1'}, lv: 1 },
            { q: { zh: '羽毛是谁的？', py: 'Yǔmáo shì shéi de?' }, options: ['gezi', 'didi', 'konglong'], answer: 'gezi', lv: 1 },
            { q: { zh: '小脚印像谁的？', py: 'Xiǎo jiǎoyìn xiàng shéi de?' }, options: ['didi', 'gezi', 'jiejie'], answer: 'didi', lv: 2 },
            { q: { zh: '妈妈看了看乐乐，她怎么了？', py: 'Māma kàn le kàn Lèle, tā zěnme le?' }, options: ['xiao', 'ku', 'shengqi'], answer: 'xiao', pics: {'xiao': 'mf_xiao', 'ku': 'mf_ku', 'shengqi': 'mf_shengqi'}, lv: 2 },
            { q: { zh: '最后，帽子在哪儿？', py: 'Zuìhòu, màozi zài nǎr?' }, options: ['dai', 'diu', 'yuan'], answer: 'dai', lv: 2 }
          ]
        },
        {
          id: 's12', title: { zh: '猜猜我是谁', py: 'Cāicai wǒ shì shéi', en: 'Guess who I am' },
          pages: [
            { zh: '豆豆和姐姐玩猜谜语。姐姐说：“听好了，我是谁？”', py: 'Dòudou hé jiějie wán cāi míyǔ. Jiějie shuō: “Tīng hǎo le, wǒ shì shéi?”', en: 'Doudou and his big sister play a riddle game. She says: "Listen carefully: who am I?"', pic: 's12_1', bg: 'day', y: { zh: '姐姐说：“猜一猜，我是谁？”', py: 'Jiějie shuō: “Cāi yi cāi, wǒ shì shéi?”', en: 'His sister says: "Guess: who am I?"' } },
            { zh: '“我的脖子很长，比大树还高。我是谁？”“是长颈鹿！”', py: '“Wǒ de bózi hěn cháng, bǐ dà shù hái gāo. Wǒ shì shéi?” “Shì chángjǐnglù!”', en: '"My neck is very long, even taller than a big tree. Who am I?" "A giraffe!"', pic: 's12_2', bg: 'day', y: { zh: '“我的脖子很长。”“是长颈鹿！”', py: '“Wǒ de bózi hěn cháng.” “Shì chángjǐnglù!”', en: '"My neck is very long." "A giraffe!"' } },
            { zh: '“我的耳朵很长，尾巴很短，跳得很快。我是谁？”“是小兔子！”', py: '“Wǒ de ěrduo hěn cháng, wěiba hěn duǎn, tiào de hěn kuài. Wǒ shì shéi?” “Shì xiǎo tùzi!”', en: '"My ears are long, my tail is short, and I hop very fast. Who am I?" "A little rabbit!"', pic: 's12_3', bg: 'day', y: { zh: '“我的尾巴很短，跳得很快。”“是小兔子！”', py: '“Wǒ de wěiba hěn duǎn, tiào de hěn kuài.” “Shì xiǎo tùzi!”', en: '"My tail is short and I hop fast." "A little rabbit!"' } },
            { zh: '“我胖胖的，身上只有黑色和白色。我是谁？”“是熊猫，是我！”', py: '“Wǒ pàngpàng de, shēn shang zhǐ yǒu hēisè hé báisè. Wǒ shì shéi?” “Shì xióngmāo, shì wǒ!”', en: '"I\'m chubby, and I\'m only black and white. Who am I?" "A panda: it\'s me!"', pic: 's12_4', bg: 'day', y: { zh: '“我胖胖的，有黑色和白色。”“是熊猫！”', py: '“Wǒ pàngpàng de, yǒu hēisè hé báisè.” “Shì xióngmāo!”', en: '"I\'m chubby, black and white." "A panda!"' } },
            { zh: '豆豆说：“该我了！我很瘦，很矮，声音很大，早上喔喔叫。”“是大公鸡！”', py: 'Dòudou shuō: “Gāi wǒ le! Wǒ hěn shòu, hěn ǎi, shēngyīn hěn dà, zǎoshang wōwō jiào.” “Shì dà gōngjī!”', en: 'Doudou says: "My turn! I\'m thin and short, my voice is loud, and in the morning I crow cock-a-doodle-doo." "A rooster!"', pic: 's12_5', bg: 'day', y: { zh: '“我很矮，早上喔喔叫。”“是大公鸡！”', py: '“Wǒ hěn ǎi, zǎoshang wōwō jiào.” “Shì dà gōngjī!”', en: '"I\'m short and I crow in the morning." "A big rooster!"' } },
            { zh: '姐姐说：“最后一个：远看有颜色，近听没有声音。我是什么？”豆豆说：“是画！”', py: 'Jiějie shuō: “Zuìhòu yí ge: yuǎn kàn yǒu yánsè, jìn tīng méiyǒu shēngyīn. Wǒ shì shénme?” Dòudou shuō: “Shì huà!”', en: 'His sister says: "Last one: from far away I have colours; close up I make no sound. What am I?" Doudou says: "A painting!"', pic: 's12_6', bg: 'day', y: { zh: '“我有颜色，没有声音。”“是画！”', py: '“Wǒ yǒu yánsè, méiyǒu shēngyīn.” “Shì huà!”', en: '"I have colours but no sound." "A painting!"' } },
            { zh: '两个人哈哈大笑：“猜谜语真好玩！”', py: 'Liǎng ge rén hāhā dà xiào: “Cāi míyǔ zhēn hǎowán!”', en: 'They both laugh: "Riddles are so much fun!"', pic: 's12_7', bg: 'day', y: { zh: '“猜谜语真好玩！”', py: '“Cāi míyǔ zhēn hǎowán!”', en: '"Riddles are so much fun!"' } }
          ],
          questions: [
            { q: { zh: '长颈鹿的脖子怎么样？', py: 'Chángjǐnglù de bózi zěnmeyàng?' }, options: ['chang', 'duan', 'pang'], answer: 'chang', lv: 1 },
            { q: { zh: '小兔子的尾巴怎么样？', py: 'Xiǎo tùzi de wěiba zěnmeyàng?' }, options: ['duan', 'chang', 'shou'], answer: 'duan', lv: 1 },
            { q: { zh: '熊猫胖还是瘦？', py: 'Xióngmāo pàng háishi shòu?' }, options: ['pang', 'shou', 'ai'], answer: 'pang', lv: 1 },
            { q: { zh: '大公鸡高还是矮？', py: 'Dà gōngjī gāo háishi ǎi?' }, options: ['ai', 'chang', 'jin'], answer: 'ai', lv: 2 }
          ]
        }
      ],
      retell: { story: 's11', groups: [[0, 1], [2, 3], [4, 5], [6, 7]], prompt: { zh: '看图说一说：发生了什么？', py: 'Kàn tú shuō yi shuō: fāshēng le shénme?', en: 'Look at the picture and tell: what happened?' } },
      newStory: {
        id: 'n6', title: { zh: '谁的声音？', py: 'Shéi de shēngyīn?', en: 'Whose voice?' },
        pages: [
          { zh: '晚上，豆豆听到一个声音：“咕咕，咕咕！”', py: 'Wǎnshang, Dòudou tīng dào yí ge shēngyīn: “Gūgū, gūgū!”', en: 'In the evening, Doudou hears a sound: "Coo, coo!"', pic: 'n6_1', bg: 'night' },
          { zh: '他说：“我是小侦探，我来找一找！”', py: 'Tā shuō: “Wǒ shì xiǎo zhēntàn, wǒ lái zhǎo yi zhǎo!”', en: 'He says: "I\'m a little detective. I\'ll look for it!"', pic: 'n6_2', bg: 'night' },
          { zh: '他发现了一个线索：门旁边有一根灰色的羽毛。', py: 'Tā fāxiàn le yí ge xiànsuǒ: mén pángbiān yǒu yì gēn huīsè de yǔmáo.', en: 'He finds a clue: a grey feather next to the door.', pic: 'n6_3', bg: 'night' },
          { zh: '他打开门，原来是咕咕！咕咕说：“我迷路了！”', py: 'Tā dǎkāi mén, yuánlái shì Gūgū! Gūgū shuō: “Wǒ mílù le!”', en: 'He opens the door, and it\'s Coo-coo! Coo-coo says: "I\'m lost!"', pic: 'n6_4', bg: 'night' },
          { zh: '豆豆笑着说：“别担心，我送你回家。”', py: 'Dòudou xiàozhe shuō: “Bié dānxīn, wǒ sòng nǐ huí jiā.”', en: 'Doudou smiles: "Don\'t worry, I\'ll take you home."', pic: 'n6_5', bg: 'night' }
        ],
        questions: [
          { q: { zh: '豆豆听到了什么？', py: 'Dòudou tīng dào le shénme?' }, options: ['shengyin', 'yanse', 'miyu'], answer: 'shengyin', lv: 1 },
          { q: { zh: '门旁边有什么？', py: 'Mén pángbiān yǒu shénme?' }, options: ['xiansuo', 'miyu', 'konglong'], answer: 'xiansuo', lv: 1 },
          { q: { zh: '原来是谁？', py: 'Yuánlái shì shéi?' }, options: ['gezi', 'didi', 'konglong'], answer: 'gezi', lv: 1 },
          { q: { zh: '咕咕怎么了？', py: 'Gūgū zěnme le?' }, options: ['milu', 'xiao', 'pang'], answer: 'milu', lv: 2 }
        ]
      },
      dialogues: [
        { id: 'd26', lv: 1, q: { zh: '你家里谁最高？', py: 'Nǐ jiā li shéi zuì gāo?' }, a: { zh: '爸爸最高，他比妈妈高一点儿。', py: 'Bàba zuì gāo, tā bǐ māma gāo yìdiǎnr.' }, pic: 'cmp_bit' },
        { id: 'd27', lv: 2, q: { zh: '你觉得是谁拿了帽子？为什么？', py: 'Nǐ juéde shì shéi ná le màozi? Wèishénme?' }, a: { zh: '我觉得是弟弟，因为脚印很小。', py: 'Wǒ juéde shì dìdi, yīnwèi jiǎoyìn hěn xiǎo.' }, pic: 's11_4' },
        { id: 'd28', lv: 2, q: { zh: '你今天戴着什么？穿着什么？', py: 'Nǐ jīntiān dàizhe shénme? Chuānzhe shénme?' }, a: { zh: '我戴着帽子，穿着红衣服。', py: 'Wǒ dàizhe màozi, chuānzhe hóng yīfu.' }, pic: 'dt_wear' },
        { id: 'd29', lv: 1, q: { zh: '猜猜我是谁：我胖胖的，喜欢吃竹子。', py: 'Cāicai wǒ shì shéi: wǒ pàngpàng de, xǐhuan chī zhúzi.' }, a: { zh: '你是熊猫！', py: 'Nǐ shì xióngmāo!' }, pic: 'dt_riddle' },
        { id: 'd30', lv: 2, q: { zh: '你家离学校远吗？', py: 'Nǐ jiā lí xuéxiào yuǎn ma?' }, a: { zh: '不远，很近，走路十分钟。', py: 'Bù yuǎn, hěn jìn, zǒulù shí fēnzhōng.' }, pic: 'dt_near' }
      ],
      depth: [
        { id: 'o11', kind: 'opp', en: 'long', q: { zh: '“长”的反义词是什么？', py: '“Cháng” de fǎnyìcí shì shénme?' }, pic: 'dt_long', options: [{ zh: '短', py: 'duǎn', en: 'short', pic: 'dt_short' }, { zh: '胖', py: 'pàng', en: 'chubby', pic: 'dt_fat' }, { zh: '远', py: 'yuǎn', en: 'far', pic: 'dt_far' }], answer: '短' },
        { id: 'o12', kind: 'opp', en: 'tall', q: { zh: '“高”的反义词是什么？', py: '“Gāo” de fǎnyìcí shì shénme?' }, pic: 'dt_tall', options: [{ zh: '矮', py: 'ǎi', en: 'short (height)', pic: 'dt_short_h' }, { zh: '瘦', py: 'shòu', en: 'thin', pic: 'dt_thin' }, { zh: '近', py: 'jìn', en: 'near', pic: 'dt_near' }], answer: '矮' },
        { id: 'o13', kind: 'opp', en: 'far', q: { zh: '“远”的反义词是什么？', py: '“Yuǎn” de fǎnyìcí shì shénme?' }, pic: 'dt_far', options: [{ zh: '近', py: 'jìn', en: 'near', pic: 'dt_near' }, { zh: '长', py: 'cháng', en: 'long', pic: 'dt_long' }, { zh: '一样', py: 'yíyàng', en: 'the same', pic: 'dt_same' }], answer: '近' },
        { id: 'o14', kind: 'opp', en: 'chubby', q: { zh: '“胖”的反义词是什么？', py: '“Pàng” de fǎnyìcí shì shénme?' }, pic: 'dt_fat', options: [{ zh: '瘦', py: 'shòu', en: 'thin', pic: 'dt_thin' }, { zh: '矮', py: 'ǎi', en: 'short (height)', pic: 'dt_short_h' }, { zh: '短', py: 'duǎn', en: 'short (length)', pic: 'dt_short' }], answer: '瘦' },
        // Compare (Level 2): how much taller, the same, found vs still looking, and which verb goes with which thing
        { id: 'c1', kind: 'cmp', show: '高多了', hintEn: '高多了 = much taller; 高一点儿 = a little taller. Tap the picture that shows "much taller".', q: { zh: '哪个是“姐姐比豆豆高多了”？', py: 'Nǎge shì “jiějie bǐ Dòudou gāo duō le”?' }, options: [{ zh: '高多了', py: 'gāo duō le', en: 'much taller', pic: 'cmp_much' }, { zh: '高一点儿', py: 'gāo yìdiǎnr', en: 'a little taller', pic: 'cmp_bit' }], answer: '高多了' },
        { id: 'c2', kind: 'cmp', show: '一样高', hintEn: '一样高 = just as tall (the same height); 高一点儿 = a little taller.', q: { zh: '哪个是“一样高”？', py: 'Nǎge shì “yíyàng gāo”?' }, options: [{ zh: '一样高', py: 'yíyàng gāo', en: 'the same height', pic: 'cmp_same' }, { zh: '高一点儿', py: 'gāo yìdiǎnr', en: 'a little taller', pic: 'cmp_bit' }], answer: '一样高' },
        { id: 'c3', kind: 'cmp', show: '找到了', hintEn: '找到了 = found it (the looking is finished); 在找 = still looking.', q: { zh: '哪个是“找到了”？', py: 'Nǎge shì “zhǎo dào le”?' }, options: [{ zh: '找到了', py: 'zhǎo dào le', en: 'found it', pic: 'dt_found' }, { zh: '在找', py: 'zài zhǎo', en: 'still looking', pic: 'dt_lost' }], answer: '找到了' },
        { id: 'c4', kind: 'cmp', show: '帽子', hintEn: 'A hat is "worn on" with 戴 (戴帽子); clothes are "put on" with 穿 (穿衣服). Tap each card to hear it, then pick the one that sounds right.', q: { zh: '帽子，我们说“戴”还是“穿”？', py: 'Màozi, wǒmen shuō “dài” háishi “chuān”?' }, pic: 'dt_wear', options: [{ zh: '戴帽子', py: 'dài màozi', en: 'to wear a hat' }, { zh: '穿帽子', py: 'chuān màozi', en: '(wrong word)' }], answer: '戴帽子' },
        { id: 'c5', kind: 'cmp', show: '衣服', hintEn: 'Clothes: 穿衣服. A hat or glasses: 戴. Pick the one that sounds right.', q: { zh: '衣服，我们说“穿”还是“戴”？', py: 'Yīfu, wǒmen shuō “chuān” háishi “dài”?' }, pic: 'chuanyifu', options: [{ zh: '穿衣服', py: 'chuān yīfu', en: 'to put on clothes' }, { zh: '戴衣服', py: 'dài yīfu', en: '(wrong word)' }], answer: '穿衣服' }
      ],
      actions: [
        { id: 'sleuth', zh: '像侦探一样找一找', py: 'xiàng zhēntàn yíyàng zhǎo yi zhǎo', en: 'look around like a detective', pic: 'act_sleuth', lv: 1, move: 'sway' },
        { id: 'tall6', zh: '站得高高的', py: 'zhàn de gāogāo de', en: 'stand up tall', pic: 'act_tall', lv: 1, move: 'jump' },
        { id: 'low6', zh: '蹲得矮矮的', py: 'dūn de ǎi\'ǎi de', en: 'crouch down low', pic: 'act_low', lv: 1, move: 'still' },
        { id: 'arms6', zh: '把手伸得长长的', py: 'bǎ shǒu shēn de chángcháng de', en: 'stretch your arms out long', pic: 'act_longarms', lv: 1, move: 'sway' },
        { id: 'sneak', zh: '偷偷地走', py: 'tōutōu de zǒu', en: 'tiptoe quietly', pic: 'act_sneak', lv: 1, move: 'run' },
        { id: 'specs', zh: '用手做眼镜', py: 'yòng shǒu zuò yǎnjìng', en: 'make glasses with your hands', pic: 'act_specs', lv: 1, move: 'still' },
        { id: 'farlook', zh: '往远处看', py: 'wǎng yuǎnchù kàn', en: 'look far into the distance', pic: 'act_farlook', lv: 1, move: 'still' }
      ],
      // two-character words for 词语默写 (child 1 writes them from memory; both characters already taught)
      writeWords: [{ zh: '出来', py: 'chūlai', en: 'to come out' }, { zh: '上去', py: 'shàngqu', en: 'to go up' }, { zh: '大衣', py: 'dàyī', en: 'coat' }, { zh: '上衣', py: 'shàngyī', en: 'top (clothes)' }, { zh: '有人', py: 'yǒu rén', en: 'someone is there' }],
      orderPool: ['diu', 'faxian', 'cai', 'zhaodao', 'dai'],
      lookalike: [['chang', 'duan'], ['ai', 'yuan', 'jin'], ['pang', 'shou'], ['diu', 'zhaodao', 'cai', 'miyu', 'yuanlai'], ['xiansuo', 'faxian', 'zhentan', 'dai'], ['yiyang', 'xiang_like']]
    }
    ,
    {
      // Level 2, Chapter 7: cooking with Mama (healthy dinner + yogurt parfait). Grammar met: 把 (把菜洗干净, 把胡萝卜切成小块,
      // 把鱼放进烤箱), 先…再…然后…最后, 了 (熟了), 别…, 是…的 (是我们自己做的), 要是…就…, 又…又….
      id: 'm7', live: true, icon: 'chapter7', level: 2,
      title: { zh: '和妈妈一起做饭', py: 'Hé māma yìqǐ zuò fàn', en: 'Cooking with Mama', es: 'Cocinar con mamá' },
      chapterZh: '第七章', chapterEn: 'Chapter 7',
      poem: {
        id: 'p7', title: { zh: '村居', py: 'Cūn jū', en: 'Life in the village' }, author: { zh: '高鼎', py: 'Gāo Dǐng', en: 'Gao Ding (Qing dynasty)' },
        lines: [
          { zh: '草长莺飞二月天，', py: 'Cǎo zhǎng yīng fēi èr yuè tiān,', en: 'In the second month the grass grows and the orioles fly;', pic: 'p7_grass', bg: 'morning' },
          { zh: '拂堤杨柳醉春烟。', py: 'fú dī yángliǔ zuì chūn yān.', en: 'willows brush the river bank, dreamy in the spring mist.', pic: 'p7_willow', bg: 'morning' },
          { zh: '儿童散学归来早，', py: 'Értóng sàn xué guī lái zǎo,', en: 'The children come home early from school,', pic: 'p7_children', bg: 'day' },
          { zh: '忙趁东风放纸鸢。', py: 'máng chèn dōng fēng fàng zhǐyuān.', en: 'and hurry to fly their kites in the east wind.', pic: 'p7_kites', bg: 'day' }
        ],
        note: 'The first poem with 7 characters in each line. 长 here is zhǎng, "to grow" (in Chapter 6 it was cháng, "long"): one character, two sounds. 纸鸢 is an old word for kite (today: 风筝). Next: the word cards for 儿 早 二, and 纸 饭 (to read).'
      },
      rhyme: {
        id: 'r7', title: { zh: '做饭歌', py: 'Zuò fàn gē', en: 'The cooking song' },
        lines: [
          { zh: '洗洗手，系围裙，', py: 'Xǐxi shǒu, jì wéiqún,', en: 'Wash our hands, tie our aprons,', pic: 'ck_handwash', bg: 'day' },
          { zh: '和妈妈，做饭啦！', py: 'hé māma, zuò fàn la!', en: "with Mum, let's cook!", pic: 'ck_cook', bg: 'day' },
          { zh: '洗洗菜，切一切，', py: 'Xǐxi cài, qiē yi qiē,', en: 'Wash the vegetables, chop chop,', pic: 'ck_cut', bg: 'day' },
          { zh: '加点儿盐，搅一搅。', py: 'jiā diǎnr yán, jiǎo yi jiǎo.', en: 'add a little salt, stir stir.', pic: 'ck_stir', bg: 'day' },
          { zh: '放进烤箱等一等，', py: 'Fàng jìn kǎoxiāng děng yi děng,', en: 'Into the oven, wait a while,', pic: 'ck_oven', bg: 'day' },
          { zh: '小心烫，别着急。', py: 'xiǎoxīn tàng, bié zháojí.', en: "careful, it's hot, don't rush.", pic: 'ck_hot', bg: 'day' },
          { zh: '熟了熟了真香啊，', py: 'Shú le shú le zhēn xiāng a,', en: "It's cooked, it's cooked, it smells so good,", pic: 'ck_smell', bg: 'day' },
          { zh: '尝一尝，真好吃！', py: 'cháng yi cháng, zhēn hǎochī!', en: 'have a taste: delicious!', pic: 'ck_taste', bg: 'day' }
        ],
        questions: [
          { q: { zh: '做饭以前，先要做什么？', py: 'Zuò fàn yǐqián, xiān yào zuò shénme?' }, options: ['xiganjing', 'qie', 'chang_taste'], answer: 'xiganjing', lv: 1 },
          { q: { zh: '放进哪儿等一等？', py: 'Fàng jìn nǎr děng yi děng?' }, options: ['kaoxiang', 'suannai', 'yan'], answer: 'kaoxiang', lv: 1 },
          { q: { zh: '熟了，闻起来怎么样？', py: 'Shú le, wén qǐlai zěnmeyàng?' }, options: ['xiang_smell', 'xian', 'sheng'], answer: 'xiang_smell', lv: 2 }
        ]
      },
      words: [
        { id: 'zuofan', zh: '做饭', py: 'zuò fàn', en: 'to cook', es: 'cocinar', pic: 'ck_cook', lv: 1, s: { zh: '我和妈妈一起做饭。', py: 'Wǒ hé māma yìqǐ zuò fàn.' } },
        { id: 'xiganjing', zh: '洗干净', py: 'xǐ gānjìng', en: 'to wash clean', es: 'lavar bien', pic: 'ck_wash', lv: 1, s: { zh: '先把蔬菜洗干净。', py: 'Xiān bǎ shūcài xǐ gānjìng.' } },
        { id: 'qie', zh: '切', py: 'qiē', en: 'to cut, to chop', es: 'cortar', pic: 'ck_cut', lv: 1, s: { zh: '姐姐把胡萝卜切成小块。', py: 'Jiějie bǎ húluóbo qiē chéng xiǎo kuài.' } },
        { id: 'fang', zh: '放', py: 'fàng', en: 'to put', es: 'poner', pic: 'ck_put', lv: 1, s: { zh: '把草莓放在酸奶上面。', py: 'Bǎ cǎoméi fàng zài suānnǎi shàngmian.' } },
        { id: 'jia', zh: '加', py: 'jiā', en: 'to add', es: 'añadir, echar', pic: 'ck_add', lv: 1, s: { zh: '加一点儿蜂蜜。', py: 'Jiā yìdiǎnr fēngmì.' } },
        { id: 'jiaoban', zh: '搅拌', py: 'jiǎobàn', en: 'to stir, to mix', es: 'remover', pic: 'ck_stir', lv: 1, s: { zh: '用勺子搅拌一下。', py: 'Yòng sháozi jiǎobàn yíxià.' } },
        { id: 'chang_taste', zh: '尝', py: 'cháng', en: 'to taste', es: 'probar', pic: 'ck_taste', lv: 1, s: { zh: '你尝一尝，好吃吗？', py: 'Nǐ cháng yi cháng, hǎochī ma?' } },
        { id: 'shu_cooked', zh: '熟', py: 'shú', en: 'cooked, done', es: 'hecho (cocinado)', pic: 'ck_cooked', lv: 1, s: { zh: '鱼熟了，可以吃了。', py: 'Yú shú le, kěyǐ chī le.' } },
        { id: 'sheng', zh: '生', py: 'shēng', en: 'raw', es: 'crudo', pic: 'ck_raw', lv: 1, s: { zh: '鱼还是生的，不能吃。', py: 'Yú hái shì shēng de, bù néng chī.' } },
        { id: 'tian', zh: '甜', py: 'tián', en: 'sweet', es: 'dulce', pic: 'ck_sweet', lv: 1, s: { zh: '蜂蜜很甜。', py: 'Fēngmì hěn tián.' } },
        { id: 'xian', zh: '咸', py: 'xián', en: 'salty', es: 'salado', pic: 'ck_salty', lv: 1, s: { zh: '哎呀，好咸！', py: 'Āiyā, hǎo xián!' } },
        { id: 'xiang_smell', zh: '香', py: 'xiāng', en: 'smells good', es: 'huele bien', pic: 'ck_smell', lv: 1, s: { zh: '好香啊！', py: 'Hǎo xiāng a!' } },
        { id: 'tang', zh: '烫', py: 'tàng', en: 'very hot (to touch)', es: 'quema', pic: 'ck_hot', lv: 2, s: { zh: '别碰，很烫！', py: 'Bié pèng, hěn tàng!' } },
        { id: 'xiaoxin', zh: '小心', py: 'xiǎoxīn', en: 'be careful', es: 'cuidado', pic: 'ck_careful', lv: 2, s: { zh: '小心，刀很快！', py: 'Xiǎoxīn, dāo hěn kuài!' } },
        { id: 'yan', zh: '盐', py: 'yán', en: 'salt', es: 'sal', pic: 'ck_salt', lv: 2, s: { zh: '加一点儿盐。', py: 'Jiā yìdiǎnr yán.' } },
        { id: 'fengmi', zh: '蜂蜜', py: 'fēngmì', en: 'honey', es: 'miel', pic: 'ck_honey', lv: 2, s: { zh: '酸奶里加一点儿蜂蜜。', py: 'Suānnǎi li jiā yìdiǎnr fēngmì.' } },
        { id: 'suannai', zh: '酸奶', py: 'suānnǎi', en: 'yogurt', es: 'yogur', pic: 'ck_yogurt', lv: 2, s: { zh: '先放一层酸奶。', py: 'Xiān fàng yì céng suānnǎi.' } },
        { id: 'shucai', zh: '蔬菜', py: 'shūcài', en: 'vegetables', es: 'verdura', pic: 'ck_veg', lv: 2, s: { zh: '多吃蔬菜，身体好。', py: 'Duō chī shūcài, shēntǐ hǎo.' } },
        { id: 'yishao', zh: '一勺', py: 'yì sháo', en: 'a spoonful', es: 'una cucharada', pic: 'ck_spoon', lv: 2, s: { zh: '加一勺蜂蜜。', py: 'Jiā yì sháo fēngmì.' } },
        { id: 'kaoxiang', zh: '烤箱', py: 'kǎoxiāng', en: 'oven', es: 'horno', pic: 'ck_oven', lv: 2, s: { zh: '妈妈把鱼放进烤箱。', py: 'Māma bǎ yú fàng jìn kǎoxiāng.' } }
      ],
      tonePairs: [
        { a: { zh: '切', py: 'qiē', tone: 1, pic: 'ck_cut', en: 'to cut' }, b: { zh: '茄', py: 'qié', tone: 2, pic: 'tn_eggplant', en: 'aubergine' } },
        { a: { zh: '天', py: 'tiān', tone: 1, pic: 'h_天', en: 'sky' }, b: { zh: '甜', py: 'tián', tone: 2, pic: 'ck_sweet', en: 'sweet' } },
        { a: { zh: '香', py: 'xiāng', tone: 1, pic: 'ck_smell', en: 'smells good' }, b: { zh: '想', py: 'xiǎng', tone: 3, pic: 'xiang', en: 'to miss, to want' } },
        { a: { zh: '先', py: 'xiān', tone: 1, pic: 'tn_first', en: 'first' }, b: { zh: '咸', py: 'xián', tone: 2, pic: 'ck_salty', en: 'salty' } }
      ],
      toneSets: {
        xian: { py: ['xiān', 'xián', 'xiǎn', 'xiàn'], zh: ['先', '咸', '险', '线'], en: ['first', 'salty', 'dangerous', 'thread'] }
      },
      chars: [
        { ch: '儿', py: 'ér', en: 'child', es: 'niño', real: true, poem: true, easy: true, parts: 'A picture of a child (in the old form); compare 人', word: { zh: '儿童', py: 'értóng', en: 'children' } },
        { ch: '早', py: 'zǎo', en: 'early; morning', es: 'temprano', real: false, poem: true, easy: true, parts: '日 (sun) + 十', word: { zh: '早饭', py: 'zǎofàn', en: 'breakfast' } },
        { ch: '二', py: 'èr', en: 'two', es: 'dos', real: true, poem: true, easy: true, parts: 'Two lines, like 一 (one) and 三 (three)', word: { zh: '二十', py: 'èrshí', en: 'twenty' } },
        { ch: '纸', py: 'zhǐ', en: 'paper', es: 'papel', real: false, poem: true, read: true, parts: '纟 (silk: the meaning) + 氏 (the sound)', word: { zh: '一张纸', py: 'yì zhāng zhǐ', en: 'a sheet of paper' } },
        { ch: '米', py: 'mǐ', en: 'rice (grains)', es: 'arroz', real: true, parts: 'Grains of rice', word: { zh: '米饭', py: 'mǐfàn', en: 'cooked rice' } },
        { ch: '刀', py: 'dāo', en: 'knife', es: 'cuchillo', real: true, parts: 'On the right it becomes 刂: 别 (don\'t), 到 (to arrive)', word: { zh: '小刀', py: 'xiǎodāo', en: 'small knife' } },
        { ch: '切', py: 'qiē', en: 'to cut', es: 'cortar', real: false, older: true, parts: '七 qī (the sound) + 刀 (knife: the meaning)', word: { zh: '切菜', py: 'qiē cài', en: 'to chop vegetables' } },
        { ch: '先', py: 'xiān', en: 'first', es: 'primero', real: false, older: true, word: { zh: '首先', py: 'shǒuxiān', en: 'first of all' } },
        { ch: '再', py: 'zài', en: 'again; then', es: 'otra vez; después', real: false, older: true, word: { zh: '再见', py: 'zàijiàn', en: 'goodbye' } },
        { ch: '吃', py: 'chī', en: 'to eat', es: 'comer', real: false, parts: '口 (mouth: the meaning) + 乞 (the sound)', word: { zh: '好吃', py: 'hǎochī', en: 'tasty' } },
        { ch: '喝', py: 'hē', en: 'to drink', es: 'beber', real: false, older: true, parts: '口 (mouth: the meaning) + 曷 (the sound)', word: { zh: '喝水', py: 'hē shuǐ', en: 'to drink water' } },
        { ch: '饭', py: 'fàn', en: 'meal; cooked rice', es: 'comida', real: false, read: true, parts: '饣 (food: the meaning) + 反 fǎn (the sound)', word: { zh: '做饭', py: 'zuò fàn', en: 'to cook' } }
      ],
      stories: [
        {
          id: 's13', title: { zh: '一起做晚饭', py: 'Yìqǐ zuò wǎnfàn', en: 'Making dinner together' },
          pages: [
            { zh: '今天，豆豆和姐姐跟妈妈一起做饭。晚饭吃烤三文鱼和蔬菜。', py: 'Jīntiān, Dòudou hé jiějie gēn māma yìqǐ zuò fàn. Wǎnfàn chī kǎo sānwényú hé shūcài.', en: "Today Doudou and his big sister cook with Mum. Dinner is baked salmon and vegetables.", pic: 's13_1', bg: 'evening', y: { zh: '豆豆和姐姐跟妈妈一起做饭。', py: 'Dòudou hé jiějie gēn māma yìqǐ zuò fàn.', en: 'Doudou and his sister cook with Mum.' } },
            { zh: '妈妈说：“先洗手，再把蔬菜洗干净。”', py: 'Māma shuō: “Xiān xǐ shǒu, zài bǎ shūcài xǐ gānjìng.”', en: 'Mum says: "First wash your hands, then wash the vegetables well."', pic: 's13_2', bg: 'evening', y: { zh: '“先洗手，再把菜洗干净。”', py: '“Xiān xǐ shǒu, zài bǎ cài xǐ gānjìng.”', en: '"First wash your hands, then wash the vegetables well."' } },
            { zh: '姐姐把胡萝卜切成小块。妈妈说：“小心，刀很快！”', py: 'Jiějie bǎ húluóbo qiē chéng xiǎo kuài. Māma shuō: “Xiǎoxīn, dāo hěn kuài!”', en: 'His sister cuts the carrots into small pieces. Mum says: "Careful, the knife is sharp!"', pic: 's13_3', bg: 'evening', y: { zh: '姐姐切胡萝卜。“小心，刀很快！”', py: 'Jiějie qiē húluóbo. “Xiǎoxīn, dāo hěn kuài!”', en: 'His sister cuts carrots. "Careful, the knife is sharp!"' } },
            { zh: '豆豆把西兰花放在烤盘里，加了一点儿油和一点儿盐。', py: 'Dòudou bǎ xīlánhuā fàng zài kǎopán li, jiā le yìdiǎnr yóu hé yìdiǎnr yán.', en: 'Doudou puts the broccoli in the baking tray and adds a little oil and a little salt.', pic: 's13_4', bg: 'evening', y: { zh: '豆豆在西兰花上加了一点儿盐。', py: 'Dòudou zài xīlánhuā shang jiā le yìdiǎnr yán.', en: 'Doudou adds a little salt to the broccoli.' } },
            { zh: '妈妈把三文鱼和蔬菜放进烤箱：“烤二十分钟就好了。”', py: 'Māma bǎ sānwényú hé shūcài fàng jìn kǎoxiāng: “Kǎo èrshí fēnzhōng jiù hǎo le.”', en: 'Mum puts the salmon and vegetables into the oven: "Twenty minutes and it\'s ready."', pic: 's13_5', bg: 'evening', y: { zh: '妈妈把鱼放进烤箱。', py: 'Māma bǎ yú fàng jìn kǎoxiāng.', en: 'Mum puts the fish in the oven.' } },
            { zh: '二十分钟以后，鱼熟了，不是生的了。好香啊！', py: 'Èrshí fēnzhōng yǐhòu, yú shú le, bú shì shēng de le. Hǎo xiāng a!', en: "Twenty minutes later the fish is cooked; it isn't raw any more. It smells so good!", pic: 's13_6', bg: 'evening', y: { zh: '鱼熟了，好香啊！', py: 'Yú shú le, hǎo xiāng a!', en: 'The fish is cooked. It smells so good!' } },
            { zh: '豆豆想马上吃。妈妈说：“别碰，很烫！等一等。”', py: 'Dòudou xiǎng mǎshàng chī. Māma shuō: “Bié pèng, hěn tàng! Děng yi děng.”', en: 'Doudou wants to eat it straight away. Mum says: "Don\'t touch, it\'s very hot! Wait a little."', pic: 's13_7', bg: 'evening', y: { zh: '“别碰，很烫！等一等。”', py: '“Bié pèng, hěn tàng! Děng yi děng.”', en: '"Don\'t touch, it\'s very hot! Wait a little."' } },
            { zh: '大家一起尝一尝：“真好吃！是我们自己做的！”', py: 'Dàjiā yìqǐ cháng yi cháng: “Zhēn hǎochī! Shì wǒmen zìjǐ zuò de!”', en: 'Everyone has a taste: "Delicious! We made it ourselves!"', pic: 's13_8', bg: 'evening', y: { zh: '“真好吃！是我们自己做的！”', py: '“Zhēn hǎochī! Shì wǒmen zìjǐ zuò de!”', en: '"Delicious! We made it ourselves!"' } }
          ],
          questions: [
            { q: { zh: '豆豆和姐姐跟妈妈一起做什么？', py: 'Dòudou hé jiějie gēn māma yìqǐ zuò shénme?' }, options: ['zuofan', 'chang_taste', 'jiaoban'], answer: 'zuofan', lv: 1 },
            { q: { zh: '姐姐用刀做什么？', py: 'Jiějie yòng dāo zuò shénme?' }, options: ['qie', 'jia', 'chang_taste'], answer: 'qie', lv: 1 },
            { q: { zh: '豆豆在西兰花上加了什么？', py: 'Dòudou zài xīlánhuā shang jiā le shénme?' }, options: ['yan', 'fengmi', 'suannai'], answer: 'yan', lv: 1 },
            { q: { zh: '妈妈把鱼放进了哪儿？', py: 'Māma bǎ yú fàng jìn le nǎr?' }, options: ['kaoxiang', 'ditiezhan', 'pangbian'], answer: 'kaoxiang', lv: 2 },
            { q: { zh: '二十分钟以后，鱼怎么样了？', py: 'Èrshí fēnzhōng yǐhòu, yú zěnmeyàng le?' }, options: ['shu_cooked', 'sheng', 'xian'], answer: 'shu_cooked', lv: 2 },
            { q: { zh: '妈妈为什么说“别碰”？', py: 'Māma wèishénme shuō “bié pèng”?' }, options: ['tang', 'tian', 'sheng'], answer: 'tang', lv: 2 }
          ]
        },
        {
          id: 's14', title: { zh: '甜甜的酸奶杯', py: 'Tiántián de suānnǎi bēi', en: 'A sweet yogurt cup' },
          pages: [
            { zh: '吃完晚饭，豆豆说：“我想吃甜的！”', py: 'Chī wán wǎnfàn, Dòudou shuō: “Wǒ xiǎng chī tián de!”', en: 'After dinner, Doudou says: "I want something sweet!"', pic: 's14_1', bg: 'evening', y: { zh: '豆豆说：“我想吃甜的！”', py: 'Dòudou shuō: “Wǒ xiǎng chī tián de!”', en: 'Doudou says: "I want something sweet!"' } },
            { zh: '姐姐说：“我们来做酸奶杯吧！先放一层酸奶，再放一层草莓。”', py: 'Jiějie shuō: “Wǒmen lái zuò suānnǎi bēi ba! Xiān fàng yì céng suānnǎi, zài fàng yì céng cǎoméi.”', en: 'His sister says: "Let\'s make yogurt cups! First a layer of yogurt, then a layer of strawberries."', pic: 's14_2', bg: 'evening', y: { zh: '先放一层酸奶，再放草莓。', py: 'Xiān fàng yì céng suānnǎi, zài fàng cǎoméi.', en: 'First a layer of yogurt, then strawberries.' } },
            { zh: '“然后再放一层酸奶，最后放蓝莓。”', py: '“Ránhòu zài fàng yì céng suānnǎi, zuìhòu fàng lánméi.”', en: '"Then another layer of yogurt, and blueberries on top."', pic: 's14_3', bg: 'evening', y: { zh: '然后放酸奶，最后放蓝莓。', py: 'Ránhòu fàng suānnǎi, zuìhòu fàng lánméi.', en: 'Then yogurt, and blueberries on top.' } },
            { zh: '豆豆加了一勺“蜂蜜”，用勺子搅拌了一下。', py: 'Dòudou jiā le yì sháo “fēngmì”, yòng sháozi jiǎobàn le yíxià.', en: 'Doudou adds a spoonful of "honey" and gives it a stir.', pic: 's14_4', bg: 'evening', y: { zh: '豆豆加了一勺“蜂蜜”。', py: 'Dòudou jiā le yì sháo “fēngmì”.', en: 'Doudou adds a spoonful of "honey".' } },
            { zh: '姐姐尝了一口：“哎呀，好咸！这不是蜂蜜，是盐！”', py: 'Jiějie cháng le yì kǒu: “Āiyā, hǎo xián! Zhè bú shì fēngmì, shì yán!”', en: 'His sister tastes it: "Yuck, so salty! That\'s not honey, it\'s salt!"', pic: 's14_5', bg: 'evening', y: { zh: '“好咸！这不是蜂蜜，是盐！”', py: '“Hǎo xián! Zhè bú shì fēngmì, shì yán!”', en: '"So salty! That\'s not honey, it\'s salt!"' } },
            { zh: '豆豆不好意思地笑了。这一次，他们加了真的蜂蜜。', py: 'Dòudou bù hǎoyìsi de xiào le. Zhè yí cì, tāmen jiā le zhēn de fēngmì.', en: 'Doudou gives an embarrassed smile. This time they add real honey.', pic: 's14_6', bg: 'evening', y: { zh: '他们加了真的蜂蜜。', py: 'Tāmen jiā le zhēn de fēngmì.', en: 'They add real honey.' } },
            { zh: '“哇，又甜又好吃！”他们也给妈妈做了一杯。', py: '“Wā, yòu tián yòu hǎochī!” Tāmen yě gěi māma zuò le yì bēi.', en: '"Wow, sweet and delicious!" They make one for Mum too.', pic: 's14_7', bg: 'evening', y: { zh: '“哇，又甜又好吃！”', py: '“Wā, yòu tián yòu hǎochī!”', en: '"Wow, sweet and delicious!"' } }
          ],
          questions: [
            { q: { zh: '吃完晚饭，豆豆想吃什么样的？', py: 'Chī wán wǎnfàn, Dòudou xiǎng chī shénme yàng de?' }, options: ['tian', 'xian', 'tang'], answer: 'tian', lv: 1 },
            { q: { zh: '先放一层什么？', py: 'Xiān fàng yì céng shénme?' }, options: ['suannai', 'fengmi', 'shucai'], answer: 'suannai', lv: 1 },
            { q: { zh: '豆豆加的不是蜂蜜，是什么？', py: 'Dòudou jiā de bú shì fēngmì, shì shénme?' }, options: ['yan', 'fengmi', 'suannai'], answer: 'yan', lv: 2 },
            { q: { zh: '姐姐尝了一口，觉得怎么样？', py: 'Jiějie cháng le yì kǒu, juéde zěnmeyàng?' }, options: ['xian', 'tian', 'xiang_smell'], answer: 'xian', lv: 2 }
          ]
        }
      ],
      retell: { story: 's13', groups: [[0, 1], [2, 3], [4, 5], [6, 7]], prompt: { zh: '看图说一说：先做什么，再做什么？', py: 'Kàn tú shuō yi shuō: xiān zuò shénme, zài zuò shénme?', en: 'Look at the picture and tell: what do they do first, and what next?' } },
      newStory: {
        id: 'n7', title: { zh: '乐乐的早饭', py: 'Lèle de zǎofàn', en: "Lele's breakfast" },
        pages: [
          { zh: '星期天早上，乐乐和爸爸一起做早饭。', py: 'Xīngqītiān zǎoshang, Lèle hé bàba yìqǐ zuò zǎofàn.', en: 'On Sunday morning, Lele and her dad make breakfast together.', pic: 'n7_1', bg: 'morning' },
          { zh: '爸爸先把苹果洗干净，再切成小块。', py: 'Bàba xiān bǎ píngguǒ xǐ gānjìng, zài qiē chéng xiǎo kuài.', en: 'First Dad washes the apples well, then cuts them into small pieces.', pic: 'n7_2', bg: 'morning' },
          { zh: '乐乐把苹果放在碗里，加了一勺酸奶。', py: 'Lèle bǎ píngguǒ fàng zài wǎn li, jiā le yì sháo suānnǎi.', en: 'Lele puts the apples in a bowl and adds a spoonful of yogurt.', pic: 'n7_3', bg: 'morning' },
          { zh: '她尝了一口：“不甜。”爸爸说：“加一点儿蜂蜜吧。”', py: 'Tā cháng le yì kǒu: “Bù tián.” Bàba shuō: “Jiā yìdiǎnr fēngmì ba.”', en: 'She tastes it: "Not sweet." Dad says: "Add a little honey."', pic: 'n7_4', bg: 'morning' },
          { zh: '乐乐又尝了尝：“现在很甜，真好吃！”', py: 'Lèle yòu cháng le cháng: “Xiànzài hěn tián, zhēn hǎochī!”', en: 'Lele tastes it again: "Now it\'s sweet. Delicious!"', pic: 'n7_5', bg: 'morning' }
        ],
        questions: [
          { q: { zh: '乐乐和爸爸一起做什么？', py: 'Lèle hé bàba yìqǐ zuò shénme?' }, options: ['zuofan', 'xiaoxin', 'kaoxiang'], answer: 'zuofan', lv: 1 },
          { q: { zh: '爸爸先把苹果怎么样？', py: 'Bàba xiān bǎ píngguǒ zěnmeyàng?' }, options: ['xiganjing', 'chang_taste', 'jiaoban'], answer: 'xiganjing', lv: 1 },
          { q: { zh: '乐乐在苹果上加了什么？', py: 'Lèle zài píngguǒ shang jiā le shénme?' }, options: ['suannai', 'yan', 'shucai'], answer: 'suannai', lv: 1 },
          { q: { zh: '加了蜂蜜以后，怎么样？', py: 'Jiā le fēngmì yǐhòu, zěnmeyàng?' }, options: ['tian', 'xian', 'tang'], answer: 'tian', lv: 2 }
        ]
      },
      dialogues: [
        { id: 'd31', lv: 1, q: { zh: '你喜欢吃甜的还是咸的？', py: 'Nǐ xǐhuan chī tián de háishi xián de?' }, a: { zh: '我喜欢吃甜的。', py: 'Wǒ xǐhuan chī tián de.' }, pic: 'ck_sweet' },
        { id: 'd32', lv: 2, q: { zh: '你会做什么？怎么做？', py: 'Nǐ huì zuò shénme? Zěnme zuò?' }, a: { zh: '我会做酸奶杯：先放酸奶，再放水果，最后加一点儿蜂蜜。', py: 'Wǒ huì zuò suānnǎi bēi: xiān fàng suānnǎi, zài fàng shuǐguǒ, zuìhòu jiā yìdiǎnr fēngmì.' }, pic: 's14_3' },
        { id: 'd33', lv: 2, q: { zh: '要是太咸了，怎么办？', py: 'Yàoshi tài xián le, zěnme bàn?' }, a: { zh: '要是太咸了，下次就少放一点儿盐。', py: 'Yàoshi tài xián le, xià cì jiù shǎo fàng yìdiǎnr yán.' }, pic: 'ck_salty' },
        { id: 'd34', lv: 1, q: { zh: '做饭以前要做什么？', py: 'Zuò fàn yǐqián yào zuò shénme?' }, a: { zh: '做饭以前要先洗手。', py: 'Zuò fàn yǐqián yào xiān xǐ shǒu.' }, pic: 'ck_handwash' },
        { id: 'd35', lv: 2, q: { zh: '为什么不能碰烤箱？', py: 'Wèishénme bù néng pèng kǎoxiāng?' }, a: { zh: '因为烤箱很烫，所以要小心。', py: 'Yīnwèi kǎoxiāng hěn tàng, suǒyǐ yào xiǎoxīn.' }, pic: 'ck_oven' }
      ],
      depth: [
        { id: 'o15', kind: 'opp', en: 'raw', q: { zh: '“生”的反义词是什么？', py: '“Shēng” de fǎnyìcí shì shénme?' }, pic: 'ck_raw', options: [{ zh: '熟', py: 'shú', en: 'cooked', pic: 'ck_cooked' }, { zh: '甜', py: 'tián', en: 'sweet', pic: 'ck_sweet' }, { zh: '香', py: 'xiāng', en: 'smells good', pic: 'ck_smell' }], answer: '熟' },
        { id: 'c6', kind: 'cmp', show: '咸的', hintEn: '咸 = salty (like salt); 甜 = sweet (like honey). Tap the picture that tastes salty.', q: { zh: '哪个是“咸的”？', py: 'Nǎge shì “xián de”?' }, options: [{ zh: '咸的', py: 'xián de', en: 'salty', pic: 'ck_salty' }, { zh: '甜的', py: 'tián de', en: 'sweet', pic: 'ck_sweet' }], answer: '咸的' },
        { id: 'm9', kind: 'mw', q: { zh: '一什么饭？哪个对？', py: 'Yì shénme fàn? Nǎge duì?' }, pic: 'ck_rice', options: [{ zh: '一碗饭', py: 'yì wǎn fàn', en: 'a bowl of rice' }, { zh: '一本饭', py: 'yì běn fàn', en: '(wrong word)' }, { zh: '一只饭', py: 'yì zhī fàn', en: '(wrong word)' }], answer: '一碗饭' },
        { id: 'm10', kind: 'mw', q: { zh: '一什么牛奶？哪个对？', py: 'Yì shénme niúnǎi? Nǎge duì?' }, pic: 'ck_milk', options: [{ zh: '一杯牛奶', py: 'yì bēi niúnǎi', en: 'a glass of milk' }, { zh: '一张牛奶', py: 'yì zhāng niúnǎi', en: '(wrong word)' }, { zh: '一本牛奶', py: 'yì běn niúnǎi', en: '(wrong word)' }], answer: '一杯牛奶' },
        // Word families with one character used in many ways (打 and 开)
        { id: 'f3', kind: 'fam', root: '打', rootEn: 'one word, many jobs', q: { zh: '哪个是“打鸡蛋”？', py: 'Nǎge shì “dǎ jīdàn”?' }, options: [{ zh: '打鸡蛋', py: 'dǎ jīdàn', en: 'to crack an egg', pic: 'ck_egg' }, { zh: '打电话', py: 'dǎ diànhuà', en: 'to make a phone call', pic: 'ck_phone' }, { zh: '打球', py: 'dǎ qiú', en: 'to play ball', pic: 'ck_ball' }], answer: '打鸡蛋' },
        { id: 'f4', kind: 'fam', root: '开', rootEn: 'open: one word, many jobs', q: { zh: '哪个是“开门”？', py: 'Nǎge shì “kāi mén”?' }, options: [{ zh: '开门', py: 'kāi mén', en: 'to open the door', pic: 'ck_door' }, { zh: '花开了', py: 'huā kāi le', en: 'the flowers have opened', pic: 'ck_bloom' }, { zh: '开心', py: 'kāixīn', en: 'happy', pic: 'kaixin' }], answer: '开门' }
      ],
      actions: [
        { id: 'wash7', zh: '洗洗手', py: 'xǐxi shǒu', en: 'wash your hands', pic: 'ck_handwash', lv: 1, move: 'clap' },
        { id: 'chop7', zh: '切一切', py: 'qiē yi qiē', en: 'chop chop', pic: 'act_chop', lv: 1, move: 'clap' },
        { id: 'stir7', zh: '搅一搅', py: 'jiǎo yi jiǎo', en: 'stir it round', pic: 'ck_stir', lv: 1, move: 'sway' },
        { id: 'smell7', zh: '闻一闻，好香！', py: 'wén yi wén, hǎo xiāng!', en: 'sniff: smells good!', pic: 'ck_smell', lv: 1, move: 'still' },
        { id: 'blow7', zh: '吹一吹，好烫！', py: 'chuī yi chuī, hǎo tàng!', en: "blow on it: it's hot!", pic: 'act_blow', lv: 1, move: 'shiver' },
        { id: 'taste7', zh: '尝一尝', py: 'cháng yi cháng', en: 'have a taste', pic: 'ck_taste', lv: 1, move: 'still' },
        { id: 'full7', zh: '摸摸肚子，好饱！', py: 'mōmo dùzi, hǎo bǎo!', en: "rub your tummy: I'm full!", pic: 'act_full', lv: 1, move: 'sway' }
      ],
      // two-character words for 词语默写 (child 1 writes them from memory; both characters already taught)
      writeWords: [{ zh: '大米', py: 'dàmǐ', en: 'rice (grains)' }, { zh: '二月', py: 'èryuè', en: 'February' }, { zh: '再来', py: 'zài lái', en: 'again! (one more)' }, { zh: '先走', py: 'xiān zǒu', en: 'to go first' }],
      orderPool: ['xiganjing', 'qie', 'fang', 'jia', 'jiaoban', 'chang_taste'],
      lookalike: [['sheng', 'shu_cooked', 'xiang_smell'], ['chang_taste', 'yishao', 'jiaoban', 'fang', 'jia'], ['tang', 'kaoxiang', 'xiaoxin', 'qie'], ['yan', 'xian'], ['tian', 'fengmi'], ['xiganjing', 'shucai']]
    }
    ,
    {
      // Level 2, Chapter 8: animals at the lake house. Grammar met: 正在 (action in progress), 变成 (become),
      // V来V去 (游来游去), resultative/directional verbs (跳进, 飞走, 爬上, 沉下去, 长出来), 是…还是…, 因为…所以… (dialogue).
      id: 'm8', live: true, icon: 'chapter8', level: 2,
      title: { zh: '湖边的家', py: 'Húbiān de jiā', en: 'The lake house', es: 'La casa del lago' },
      chapterZh: '第八章', chapterEn: 'Chapter 8',
      poem: {
        id: 'p8', title: { zh: '咏鹅', py: 'Yǒng é', en: 'Ode to the goose' }, author: { zh: '骆宾王', py: 'Luò Bīnwáng', en: 'Luo Binwang (Tang dynasty)' },
        lines: [
          { zh: '鹅，鹅，鹅，', py: 'É, é, é,', en: 'Goose, goose, goose,', pic: 'p8_goose', bg: 'day' },
          { zh: '曲项向天歌。', py: 'qū xiàng xiàng tiān gē.', en: 'it bends its neck and sings to the sky.', pic: 'p8_sing', bg: 'day' },
          { zh: '白毛浮绿水，', py: 'Bái máo fú lǜ shuǐ,', en: 'Its white feathers float on the green water,', pic: 'p8_float', bg: 'day' },
          { zh: '红掌拨清波。', py: 'hóng zhǎng bō qīng bō.', en: 'its red feet paddle the clear ripples.', pic: 'p8_feet', bg: 'day' }
        ],
        note: 'Tradition says Luo Binwang wrote this when he was about seven. Line 2 has two different words that sound alike: 项 xiàng (the neck) and 向 xiàng (towards). Next: the word cards for 毛 红 向 and 鹅 (to read). 白 (Chapter 5), 天 (Chapter 4) and 水 (Chapter 2) are old friends.'
      },
      rhyme: {
        id: 'r8', title: { zh: '湖边歌', py: 'Húbiān gē', en: 'The lake song' },
        lines: [
          { zh: '小鱼小鱼游游游，', py: 'Xiǎo yú xiǎo yú yóu yóu yóu,', en: 'Little fish, little fish, swim swim swim,', pic: 'lk_swim', bg: 'day' },
          { zh: '小兔小兔跳跳跳，', py: 'xiǎo tù xiǎo tù tiào tiào tiào,', en: 'little rabbit, little rabbit, hop hop hop,', pic: 'lk_hop', bg: 'day' },
          { zh: '小熊小熊爬爬爬，', py: 'xiǎo xióng xiǎo xióng pá pá pá,', en: 'little bear, little bear, climb climb climb,', pic: 'lk_climb', bg: 'day' },
          { zh: '小鸟小鸟飞飞飞。', py: 'xiǎo niǎo xiǎo niǎo fēi fēi fēi.', en: 'little bird, little bird, fly fly fly.', pic: 'lk_flyaway', bg: 'day' },
          { zh: '小蝌蚪，摇尾巴，', py: 'Xiǎo kēdǒu, yáo wěiba,', en: 'Little tadpole wiggles its tail,', pic: 'lk_tadpole', bg: 'day' },
          { zh: '长大变成小青蛙，', py: 'zhǎng dà biàn chéng xiǎo qīngwā,', en: 'grows up and turns into a little frog,', pic: 'lk_become', bg: 'day' },
          { zh: '跳进湖里扑通通，', py: 'tiào jìn hú li pūtōng tōng,', en: 'jumps into the lake, splash splash,', pic: 'lk_jumpin', bg: 'day' },
          { zh: '呱呱呱呱回到家！', py: 'guā guā guā guā huí dào jiā!', en: 'ribbit ribbit, back home!', pic: 'lk_frog', bg: 'day' }
        ],
        questions: [
          { q: { zh: '小熊做什么？', py: 'Xiǎo xióng zuò shénme?' }, options: ['pa', 'you', 'feizou'], answer: 'pa', lv: 1 },
          { q: { zh: '小蝌蚪长大变成什么？', py: 'Xiǎo kēdǒu zhǎng dà biàn chéng shénme?' }, options: ['qingwa', 'kedou', 'heli'], answer: 'qingwa', lv: 1 },
          { q: { zh: '小青蛙跳进了哪儿？', py: 'Xiǎo qīngwā tiào jìn le nǎr?' }, options: ['hu', 'shitou', 'yezi'], answer: 'hu', lv: 2 }
        ]
      },
      words: [
        { id: 'hu', zh: '湖', py: 'hú', en: 'lake', es: 'lago', pic: 'lk_lake', lv: 1, s: { zh: '我们的家在湖边。', py: 'Wǒmen de jiā zài húbiān.' } },
        { id: 'you', zh: '游', py: 'yóu', en: 'to swim', es: 'nadar', pic: 'lk_swim', lv: 1, s: { zh: '小鱼在水里游来游去。', py: 'Xiǎo yú zài shuǐ li yóu lái yóu qù.' } },
        { id: 'pa', zh: '爬', py: 'pá', en: 'to climb, to crawl', es: 'trepar', pic: 'lk_climb', lv: 1, s: { zh: '小黑熊爬上了树。', py: 'Xiǎo hēixióng pá shàng le shù.' } },
        { id: 'tiaojin', zh: '跳进', py: 'tiào jìn', en: 'to jump into', es: 'saltar dentro', pic: 'lk_jumpin', lv: 1, s: { zh: '青蛙跳进水里。', py: 'Qīngwā tiào jìn shuǐ li.' } },
        { id: 'feizou', zh: '飞走', py: 'fēi zǒu', en: 'to fly away', es: 'irse volando', pic: 'lk_flyaway', lv: 1, s: { zh: '小鸟飞走了。', py: 'Xiǎo niǎo fēi zǒu le.' } },
        { id: 'weiba', zh: '尾巴', py: 'wěiba', en: 'tail', es: 'cola', pic: 'lk_tail', lv: 1, s: { zh: '河狸的尾巴又大又平。', py: 'Hélí de wěiba yòu dà yòu píng.' } },
        { id: 'chibang', zh: '翅膀', py: 'chìbǎng', en: 'wings', es: 'alas', pic: 'lk_wings', lv: 1, s: { zh: '大白鹅拍拍翅膀。', py: 'Dà bái é pāipai chìbǎng.' } },
        { id: 'yumao', zh: '羽毛', py: 'yǔmáo', en: 'feathers', es: 'plumas', pic: 'lk_feather', lv: 1, s: { zh: '鹅的羽毛白白的。', py: 'É de yǔmáo báibái de.' } },
        { id: 'biancheng', zh: '变成', py: 'biàn chéng', en: 'to turn into', es: 'convertirse en', pic: 'lk_become', lv: 1, s: { zh: '小蝌蚪变成了小青蛙。', py: 'Xiǎo kēdǒu biàn chéng le xiǎo qīngwā.' } },
        { id: 'qingwa', zh: '青蛙', py: 'qīngwā', en: 'frog', es: 'rana', pic: 'lk_frog', lv: 1, s: { zh: '青蛙呱呱叫。', py: 'Qīngwā guāguā jiào.' } },
        { id: 'kedou', zh: '蝌蚪', py: 'kēdǒu', en: 'tadpole', es: 'renacuajo', pic: 'lk_tadpole', lv: 1, s: { zh: '湖里有一群小蝌蚪。', py: 'Hú li yǒu yì qún xiǎo kēdǒu.' } },
        { id: 'zhengzai', sayS: true, zh: '正在', py: 'zhèngzài', en: 'right now (in the middle of doing)', es: 'estar (haciendo)', pic: 'lk_busy', lv: 1, s: { zh: '河狸正在搭房子。', py: 'Hélí zhèngzài dā fángzi.' } },
        { id: 'dongmian', zh: '冬眠', py: 'dōngmián', en: 'to sleep all winter', es: 'hibernar', pic: 'lk_hibernate', lv: 2, s: { zh: '冬天，熊在冬眠。', py: 'Dōngtiān, xióng zài dōngmián.' } },
        { id: 'heli', zh: '河狸', py: 'hélí', en: 'beaver', es: 'castor', pic: 'lk_beaver', lv: 2, s: { zh: '河狸会用树枝搭房子。', py: 'Hélí huì yòng shùzhī dā fángzi.' } },
        { id: 'yiqun', zh: '一群', py: 'yì qún', en: 'a group, a flock', es: 'un grupo', pic: 'lk_flock', lv: 2, s: { zh: '一群鸭子在湖里游泳。', py: 'Yì qún yāzi zài hú li yóuyǒng.' } },
        { id: 'fu', zh: '浮', py: 'fú', en: 'to float', es: 'flotar', pic: 'lk_float', lv: 2, s: { zh: '叶子浮在水上。', py: 'Yèzi fú zài shuǐ shang.' } },
        { id: 'chen', zh: '沉', py: 'chén', en: 'to sink', es: 'hundirse', pic: 'lk_sink', lv: 2, s: { zh: '石头沉下去了。', py: 'Shítou chén xiàqu le.' } },
        { id: 'duo', zh: '躲', py: 'duǒ', en: 'to hide', es: 'esconderse', pic: 'lk_hide', lv: 2, s: { zh: '乌龟把头躲进壳里。', py: 'Wūguī bǎ tóu duǒ jìn ké li.' } },
        { id: 'shitou', zh: '石头', py: 'shítou', en: 'stone, rock', es: 'piedra', pic: 'lk_stone', lv: 2, s: { zh: '乌龟在石头上晒太阳。', py: 'Wūguī zài shítou shang shài tàiyáng.' } },
        { id: 'yezi', zh: '叶子', py: 'yèzi', en: 'leaf', es: 'hoja', pic: 'lk_leaf', lv: 2, s: { zh: '秋天，叶子变红了。', py: 'Qiūtiān, yèzi biàn hóng le.' } }
      ],
      tonePairs: [
        { a: { zh: '湖', py: 'hú', tone: 2, pic: 'lk_lake', en: 'lake' }, b: { zh: '虎', py: 'hǔ', tone: 3, pic: 'tn_tiger', en: 'tiger' } },
        { a: { zh: '爬', py: 'pá', tone: 2, pic: 'lk_climb', en: 'to climb' }, b: { zh: '怕', py: 'pà', tone: 4, pic: 'f_haipa', en: 'to be afraid' } },
        { a: { zh: '游', py: 'yóu', tone: 2, pic: 'lk_swim', en: 'to swim' }, b: { zh: '有', py: 'yǒu', tone: 3, pic: 'h_有', en: 'to have' } },
        { a: { zh: '鹅', py: 'é', tone: 2, pic: 'p8_goose', en: 'goose' }, b: { zh: '饿', py: 'è', tone: 4, pic: 'tn_hungry', en: 'hungry' } }
      ],
      toneSets: {
        wa: { py: ['wā', 'wá', 'wǎ', 'wà'], zh: ['蛙', '娃', '瓦', '袜'], en: ['frog', 'doll, baby', 'roof tile', 'sock'] }
      },
      chars: [
        { ch: '毛', py: 'máo', en: 'feathers; fur, hair', es: 'pelo, plumas', real: false, poem: true, easy: true, word: { zh: '毛衣', py: 'máoyī', en: 'jumper (sweater)' } },
        { ch: '红', py: 'hóng', en: 'red', es: 'rojo', real: false, poem: true, parts: '纟 (silk: the meaning) + 工 gōng (the sound)', word: { zh: '红色', py: 'hóngsè', en: 'red (colour)' } },
        { ch: '向', py: 'xiàng', en: 'towards', es: 'hacia', real: false, poem: true, word: { zh: '向日葵', py: 'xiàngrìkuí', en: 'sunflower' } },
        { ch: '鹅', py: 'é', en: 'goose', es: 'ganso', real: false, poem: true, read: true, parts: '我 wǒ (the sound) + 鸟 (bird: the meaning)', word: { zh: '大白鹅', py: 'dà bái é', en: 'big white goose' } },
        { ch: '羽', py: 'yǔ', en: 'feather', es: 'pluma', real: true, parts: 'Two feathers (or two wings) side by side', word: { zh: '羽毛', py: 'yǔmáo', en: 'feathers' } },
        { ch: '鱼', py: 'yú', en: 'fish', es: 'pez', real: true, parts: 'A fish: head on top, body, tail at the bottom', word: { zh: '金鱼', py: 'jīnyú', en: 'goldfish' } },
        { ch: '虫', py: 'chóng', en: 'bug, small creature', es: 'bicho', real: false, parts: 'On the left it means "small creature": 蝌蚪 (tadpole), 蛙 (frog), 蚂蚁 (ant)', word: { zh: '虫子', py: 'chóngzi', en: 'bug' } },
        { ch: '草', py: 'cǎo', en: 'grass', es: 'hierba', real: false, parts: '艹 (plants: the meaning) + 早 zǎo (the sound, from Chapter 7)', word: { zh: '草地', py: 'cǎodì', en: 'meadow, lawn' } },
        { ch: '石', py: 'shí', en: 'stone', es: 'piedra', real: true, parts: 'A rock 口 at the foot of a cliff 厂', word: { zh: '石头', py: 'shítou', en: 'stone' } },
        { ch: '青', py: 'qīng', en: 'green-blue', es: 'verde azulado', real: false, older: true, word: { zh: '青蛙', py: 'qīngwā', en: 'frog' } },
        { ch: '叶', py: 'yè', en: 'leaf', es: 'hoja', real: false, older: true, word: { zh: '叶子', py: 'yèzi', en: 'leaf' } }
      ],
      stories: [
        {
          id: 's15', title: { zh: '小蝌蚪找妈妈', py: 'Xiǎo kēdǒu zhǎo māma', en: 'The little tadpoles look for their mum' },
          pages: [
            { zh: '春天，湖里有一群小蝌蚪。它们有大大的头、长长的尾巴，在水里游来游去。', py: 'Chūntiān, hú li yǒu yì qún xiǎo kēdǒu. Tāmen yǒu dàdà de tóu, chángcháng de wěiba, zài shuǐ li yóu lái yóu qù.', en: 'In spring there is a group of little tadpoles in the lake. They have big heads and long tails, and they swim all around.', pic: 's15_1', bg: 'day', y: { zh: '小蝌蚪在湖里游，尾巴长长的。', py: 'Xiǎo kēdǒu zài hú li yóu, wěiba chángcháng de.', en: 'Little tadpoles swim in the lake. Their tails are long.' } },
            { zh: '小蝌蚪看见一只大白鹅：“你是我们的妈妈吗？”大白鹅说：“不是。你们看，我有白白的羽毛。”', py: 'Xiǎo kēdǒu kànjiàn yì zhī dà bái é: “Nǐ shì wǒmen de māma ma?” Dà bái é shuō: “Bú shì. Nǐmen kàn, wǒ yǒu báibái de yǔmáo.”', en: 'The tadpoles see a big white goose: "Are you our mum?" The goose says: "No. Look, I have white feathers."', pic: 's15_2', bg: 'day', y: { zh: '大白鹅说：“我不是你们的妈妈。我有白羽毛。”', py: 'Dà bái é shuō: “Wǒ bú shì nǐmen de māma. Wǒ yǒu bái yǔmáo.”', en: 'The big white goose says: "I\'m not your mum. I have white feathers."' } },
            { zh: '它们游啊游，看见乌龟慢慢。慢慢说：“我不是你们的妈妈。我有硬硬的壳，走路慢慢的。”', py: 'Tāmen yóu a yóu, kànjiàn wūguī Mànman. Mànman shuō: “Wǒ bú shì nǐmen de māma. Wǒ yǒu yìngyìng de ké, zǒu lù mànmàn de.”', en: 'They swim and swim and see Manman the turtle. Manman says: "I\'m not your mum. I have a hard shell and I walk slowly."', pic: 's15_3', bg: 'day', y: { zh: '乌龟慢慢说：“我也不是。我走得很慢。”', py: 'Wūguī Mànman shuō: “Wǒ yě bú shì. Wǒ zǒu de hěn màn.”', en: 'Manman the turtle says: "Not me either. I walk very slowly."' } },
            { zh: '湖边有一只小兔子和一只小鹿。它们说：“我们也不是。我们不会游泳！”', py: 'Húbiān yǒu yì zhī xiǎo tùzi hé yì zhī xiǎo lù. Tāmen shuō: “Wǒmen yě bú shì. Wǒmen bú huì yóuyǒng!”', en: 'By the lake there are a little rabbit and a little deer. They say: "We\'re not either. We can\'t swim!"', pic: 's15_4', bg: 'day', y: { zh: '小兔子和小鹿说：“我们不会游泳！”', py: 'Xiǎo tùzi hé xiǎo lù shuō: “Wǒmen bú huì yóuyǒng!”', en: 'The rabbit and the deer say: "We can\'t swim!"' } },
            { zh: '河狸正在搭房子。它说：“你们的妈妈有四条腿，有大大的嘴巴，会跳，也会游。”', py: 'Hélí zhèngzài dā fángzi. Tā shuō: “Nǐmen de māma yǒu sì tiáo tuǐ, yǒu dàdà de zuǐba, huì tiào, yě huì yóu.”', en: 'The beaver is building its house. It says: "Your mum has four legs and a big mouth. She can jump, and she can swim."', pic: 's15_5', bg: 'day', y: { zh: '河狸说：“你们的妈妈会跳，也会游。”', py: 'Hélí shuō: “Nǐmen de māma huì tiào, yě huì yóu.”', en: 'The beaver says: "Your mum can jump, and she can swim."' } },
            { zh: '树上的小黑熊说：“看，你们长出腿来了！尾巴也变短了！”', py: 'Shù shang de xiǎo hēixióng shuō: “Kàn, nǐmen zhǎng chū tuǐ lái le! Wěiba yě biàn duǎn le!”', en: 'The little black bear up in the tree says: "Look, you\'ve grown legs! And your tails are getting shorter!"', pic: 's15_6', bg: 'day', y: { zh: '小熊说：“看，尾巴变短了！”', py: 'Xiǎo xióng shuō: “Kàn, wěiba biàn duǎn le!”', en: 'The little bear says: "Look, your tails are getting shorter!"' } },
            { zh: '“扑通”一声，一只青蛙跳进水里：“呱呱，孩子们，我是你们的妈妈！”', py: '“Pūtōng” yì shēng, yì zhī qīngwā tiào jìn shuǐ li: “Guāguā, háizimen, wǒ shì nǐmen de māma!”', en: 'Splash! A frog jumps into the water: "Ribbit, children, I\'m your mum!"', pic: 's15_7', bg: 'day', y: { zh: '青蛙跳进水里：“我是你们的妈妈！”', py: 'Qīngwā tiào jìn shuǐ li: “Wǒ shì nǐmen de māma!”', en: 'A frog jumps into the water: "I\'m your mum!"' } },
            { zh: '小蝌蚪变成了小青蛙。它们和妈妈一起跳到大叶子上：“呱呱呱！”', py: 'Xiǎo kēdǒu biàn chéng le xiǎo qīngwā. Tāmen hé māma yìqǐ tiào dào dà yèzi shang: “Guā guā guā!”', en: 'The tadpoles turn into little frogs. They jump onto a big leaf with their mum: "Ribbit ribbit!"', pic: 's15_8', bg: 'day', y: { zh: '小蝌蚪变成了小青蛙！', py: 'Xiǎo kēdǒu biàn chéng le xiǎo qīngwā!', en: 'The tadpoles turn into little frogs!' } }
          ],
          questions: [
            { q: { zh: '小蝌蚪的尾巴怎么样？', py: 'Xiǎo kēdǒu de wěiba zěnmeyàng?' }, options: ['chang', 'duan', 'pang'], answer: 'chang', lv: 1 },
            { q: { zh: '小蝌蚪在水里做什么？', py: 'Xiǎo kēdǒu zài shuǐ li zuò shénme?' }, options: ['you', 'pa', 'feizou'], answer: 'you', lv: 1 },
            { q: { zh: '大白鹅有白白的什么？', py: 'Dà bái é yǒu báibái de shénme?' }, options: ['yumao', 'weiba', 'shitou'], answer: 'yumao', lv: 1 },
            { q: { zh: '谁跳进了水里？', py: 'Shéi tiào jìn le shuǐ li?' }, options: ['qingwa', 'heli', 'kedou'], answer: 'qingwa', lv: 2 },
            { q: { zh: '后来，小蝌蚪的尾巴怎么样了？', py: 'Hòulái, xiǎo kēdǒu de wěiba zěnmeyàng le?' }, options: ['duan', 'chang', 'pang'], answer: 'duan', lv: 2 }
          ]
        },
        {
          id: 's16', title: { zh: '湖边的一年', py: 'Húbiān de yì nián', en: 'A year at the lake' },
          pages: [
            { zh: '我们来到湖边的家。看，动物们正在做什么？', py: 'Wǒmen lái dào húbiān de jiā. Kàn, dòngwùmen zhèngzài zuò shénme?', en: 'We arrive at the lake house. Look, what are the animals doing?', pic: 's16_1', bg: 'day', y: { zh: '看，动物们正在做什么？', py: 'Kàn, dòngwùmen zhèngzài zuò shénme?', en: 'Look, what are the animals doing?' } },
            { zh: '小鱼正在水里游来游去。一群鸭子也在游泳。', py: 'Xiǎo yú zhèngzài shuǐ li yóu lái yóu qù. Yì qún yāzi yě zài yóuyǒng.', en: 'Little fish are swimming all around in the water. A group of ducks is swimming too.', pic: 's16_2', bg: 'day', y: { zh: '小鱼正在水里游。', py: 'Xiǎo yú zhèngzài shuǐ li yóu.', en: 'Little fish are swimming in the water.' } },
            { zh: '河狸正在用树枝搭房子。它的尾巴又大又平。', py: 'Hélí zhèngzài yòng shùzhī dā fángzi. Tā de wěiba yòu dà yòu píng.', en: 'The beaver is building its house with sticks. Its tail is big and flat.', pic: 's16_3', bg: 'day', y: { zh: '河狸正在搭房子。', py: 'Hélí zhèngzài dā fángzi.', en: 'The beaver is building its house.' } },
            { zh: '慢慢正在石头上晒太阳。我们一走过去，它就把头躲进壳里了。', py: 'Mànman zhèngzài shítou shang shài tàiyáng. Wǒmen yì zǒu guòqu, tā jiù bǎ tóu duǒ jìn ké li le.', en: 'Manman is sunbathing on a rock. As soon as we walk over, it hides its head in its shell.', pic: 's16_4', bg: 'day', y: { zh: '慢慢在石头上。它把头躲进壳里。', py: 'Mànman zài shítou shang. Tā bǎ tóu duǒ jìn ké li.', en: 'Manman is on a rock. It hides its head in its shell.' } },
            { zh: '小兔子在草地上跳来跳去。小鹿跑得很快。', py: 'Xiǎo tùzi zài cǎodì shang tiào lái tiào qù. Xiǎo lù pǎo de hěn kuài.', en: 'The little rabbit hops all over the meadow. The little deer runs very fast.', pic: 's16_5', bg: 'day', y: { zh: '小兔子跳，小鹿跑。', py: 'Xiǎo tùzi tiào, xiǎo lù pǎo.', en: 'The rabbit hops, the deer runs.' } },
            { zh: '秋天，叶子变红了。小黑熊爬上树，正在吃果子。', py: 'Qiūtiān, yèzi biàn hóng le. Xiǎo hēixióng pá shàng shù, zhèngzài chī guǒzi.', en: 'In autumn the leaves turn red. The little black bear climbs a tree and eats berries.', pic: 's16_6', bg: 'day', y: { zh: '秋天，叶子红了。小熊爬上树。', py: 'Qiūtiān, yèzi hóng le. Xiǎo xióng pá shàng shù.', en: 'In autumn the leaves turn red. The little bear climbs a tree.' } },
            { zh: '冬天，湖水变成了冰。小黑熊在哪儿？它正在冬眠，要睡一个冬天！', py: 'Dōngtiān, húshuǐ biàn chéng le bīng. Xiǎo hēixióng zài nǎr? Tā zhèngzài dōngmián, yào shuì yí ge dōngtiān!', en: 'In winter the lake turns to ice. Where is the little black bear? It is hibernating: it will sleep all winter!', pic: 's16_7', bg: 'night', y: { zh: '冬天，小熊在冬眠。', py: 'Dōngtiān, xiǎo xióng zài dōngmián.', en: 'In winter the little bear is hibernating.' } }
          ],
          questions: [
            { q: { zh: '小鱼在水里做什么？', py: 'Xiǎo yú zài shuǐ li zuò shénme?' }, options: ['you', 'pa', 'duo'], answer: 'you', lv: 1 },
            { q: { zh: '秋天，什么变红了？', py: 'Qiūtiān, shénme biàn hóng le?' }, options: ['yezi', 'shitou', 'yumao'], answer: 'yezi', lv: 1 },
            { q: { zh: '慢慢在哪儿晒太阳？', py: 'Mànman zài nǎr shài tàiyáng?' }, options: ['shitou', 'yezi', 'hu'], answer: 'shitou', lv: 2 },
            { q: { zh: '我们走过去，慢慢做什么了？', py: 'Wǒmen zǒu guòqu, Mànman zuò shénme le?' }, options: ['duo', 'pa', 'tiaojin'], answer: 'duo', lv: 2 },
            { q: { zh: '冬天，小黑熊在做什么？', py: 'Dōngtiān, xiǎo hēixióng zài zuò shénme?' }, options: ['dongmian', 'you', 'feizou'], answer: 'dongmian', lv: 2 }
          ]
        }
      ],
      retell: { story: 's15', groups: [[0, 1], [2, 3], [4, 5], [6, 7]], prompt: { zh: '看图说一说：小蝌蚪遇到了谁？', py: 'Kàn tú shuō yi shuō: xiǎo kēdǒu yù dào le shéi?', en: 'Look at the picture and tell: who did the tadpoles meet?' } },
      newStory: {
        id: 'n8', title: { zh: '浮还是沉？', py: 'Fú háishi chén?', en: 'Float or sink?' },
        pages: [
          { zh: '乐乐和爸爸来到湖边。湖水很清。', py: 'Lèle hé bàba lái dào húbiān. Húshuǐ hěn qīng.', en: 'Lele and her dad come to the lake. The water is very clear.', pic: 'n8_1', bg: 'day' },
          { zh: '乐乐把一片叶子放在水上。叶子浮在水上。', py: 'Lèle bǎ yí piàn yèzi fàng zài shuǐ shang. Yèzi fú zài shuǐ shang.', en: 'Lele puts a leaf on the water. The leaf floats.', pic: 'n8_2', bg: 'day' },
          { zh: '她又把一块小石头放进水里。“咚！”石头沉下去了。', py: 'Tā yòu bǎ yí kuài xiǎo shítou fàng jìn shuǐ li. “Dōng!” Shítou chén xiàqu le.', en: 'Then she puts a small stone into the water. Plop! The stone sinks.', pic: 'n8_3', bg: 'day' },
          { zh: '一只小青蛙从石头旁边跳出来：“呱！”乐乐吓了一跳。', py: 'Yì zhī xiǎo qīngwā cóng shítou pángbiān tiào chūlai: “Guā!” Lèle xià le yí tiào.', en: 'A little frog jumps out from beside the rock: "Ribbit!" Lele gets a fright.', pic: 'n8_4', bg: 'day' },
          { zh: '小青蛙跳进水里，游走了。乐乐笑着说：“再见，小青蛙！”', py: 'Xiǎo qīngwā tiào jìn shuǐ li, yóu zǒu le. Lèle xiào zhe shuō: “Zàijiàn, xiǎo qīngwā!”', en: 'The little frog jumps into the water and swims away. Lele laughs: "Bye, little frog!"', pic: 'n8_5', bg: 'day' }
        ],
        questions: [
          { q: { zh: '叶子放在水上，怎么样？', py: 'Yèzi fàng zài shuǐ shang, zěnmeyàng?' }, options: ['fu', 'chen', 'duo'], answer: 'fu', lv: 1 },
          { q: { zh: '石头放进水里，怎么样了？', py: 'Shítou fàng jìn shuǐ li, zěnmeyàng le?' }, options: ['chen', 'fu', 'feizou'], answer: 'chen', lv: 1 },
          { q: { zh: '谁从石头旁边跳出来？', py: 'Shéi cóng shítou pángbiān tiào chūlai?' }, options: ['qingwa', 'heli', 'kedou'], answer: 'qingwa', lv: 1 },
          { q: { zh: '最后，小青蛙做什么了？', py: 'Zuìhòu, xiǎo qīngwā zuò shénme le?' }, options: ['tiaojin', 'pa', 'feizou'], answer: 'tiaojin', lv: 2 }
        ]
      },
      dialogues: [
        { id: 'd36', lv: 1, q: { zh: '你在湖边看见过什么动物？', py: 'Nǐ zài húbiān kànjiàn guo shénme dòngwù?' }, a: { zh: '我看见过大白鹅、乌龟和小鹿。', py: 'Wǒ kànjiàn guo dà bái é, wūguī hé xiǎo lù.' }, pic: 's16_1' },
        { id: 'd37', lv: 2, q: { zh: '小蝌蚪怎么变成青蛙？', py: 'Xiǎo kēdǒu zěnme biàn chéng qīngwā?' }, a: { zh: '先长出腿来，然后尾巴变短，最后变成青蛙。', py: 'Xiān zhǎng chū tuǐ lái, ránhòu wěiba biàn duǎn, zuìhòu biàn chéng qīngwā.' }, pic: 'lk_become' },
        { id: 'd38', lv: 2, q: { zh: '熊冬天为什么睡觉？', py: 'Xióng dōngtiān wèishénme shuìjiào?' }, a: { zh: '因为冬天很冷，没有东西吃，所以熊要冬眠。', py: 'Yīnwèi dōngtiān hěn lěng, méiyǒu dōngxi chī, suǒyǐ xióng yào dōngmián.' }, pic: 'lk_hibernate' },
        { id: 'd39', lv: 1, q: { zh: '你最喜欢什么动物？为什么？', py: 'Nǐ zuì xǐhuan shénme dòngwù? Wèishénme?' }, a: { zh: '我最喜欢河狸，因为它会搭房子。', py: 'Wǒ zuì xǐhuan hélí, yīnwèi tā huì dā fángzi.' }, pic: 'lk_beaver' },
        { id: 'd40', lv: 1, q: { zh: '石头放进水里，会浮还是会沉？', py: 'Shítou fàng jìn shuǐ li, huì fú háishi huì chén?' }, a: { zh: '石头会沉下去。', py: 'Shítou huì chén xiàqu.' }, pic: 'lk_sink' }
      ],
      depth: [
        { id: 'o16', kind: 'opp', en: 'to float', q: { zh: '“浮”的反义词是什么？', py: '“Fú” de fǎnyìcí shì shénme?' }, pic: 'lk_float', options: [{ zh: '沉', py: 'chén', en: 'to sink', pic: 'lk_sink' }, { zh: '游', py: 'yóu', en: 'to swim', pic: 'lk_swim' }, { zh: '爬', py: 'pá', en: 'to climb', pic: 'lk_climb' }], answer: '沉' },
        { id: 'c7', kind: 'cmp', show: '爬', hintEn: '爬 = climb or crawl (the bear goes up the tree); 跳 = jump (the rabbit hops). Tap the climbing one.', q: { zh: '哪个是“爬”？', py: 'Nǎge shì “pá”?' }, options: [{ zh: '爬', py: 'pá', en: 'to climb', pic: 'lk_climb' }, { zh: '跳', py: 'tiào', en: 'to jump', pic: 'lk_hop' }], answer: '爬' },
        { id: 'c8', kind: 'cmp', show: '飞走了', hintEn: '游走了 = swam away (in the water); 飞走了 = flew away (in the sky). Tap the one that flew away.', q: { zh: '哪个是“飞走了”？', py: 'Nǎge shì “fēi zǒu le”?' }, options: [{ zh: '飞走了', py: 'fēi zǒu le', en: 'flew away', pic: 'lk_flyaway' }, { zh: '游走了', py: 'yóu zǒu le', en: 'swam away', pic: 'lk_swimaway' }], answer: '飞走了' },
        { id: 'm11', kind: 'mw', q: { zh: '一什么鹅？哪个对？', py: 'Yì shénme é? Nǎge duì?' }, pic: 'p8_goose', options: [{ zh: '一只鹅', py: 'yì zhī é', en: 'a goose' }, { zh: '一本鹅', py: 'yì běn é', en: '(wrong word)' }, { zh: '一张鹅', py: 'yì zhāng é', en: '(wrong word)' }], answer: '一只鹅' },
        { id: 'm12', kind: 'mw', q: { zh: '一什么鱼？哪个对？', py: 'Yì shénme yú? Nǎge duì?' }, pic: 'lk_fish', options: [{ zh: '一条鱼', py: 'yì tiáo yú', en: 'a fish' }, { zh: '一本鱼', py: 'yì běn yú', en: '(wrong word)' }, { zh: '一辆鱼', py: 'yí liàng yú', en: '(wrong word)' }], answer: '一条鱼' },
        { id: 'm13', kind: 'mw', q: { zh: '一什么鸭子？哪个对？', py: 'Yì shénme yāzi? Nǎge duì?' }, pic: 'lk_flock', options: [{ zh: '一群鸭子', py: 'yì qún yāzi', en: 'a group of ducks' }, { zh: '一本鸭子', py: 'yì běn yāzi', en: '(wrong word)' }, { zh: '一辆鸭子', py: 'yí liàng yāzi', en: '(wrong word)' }], answer: '一群鸭子' },
        { id: 'm14', kind: 'mw', q: { zh: '一什么叶子？哪个对？', py: 'Yì shénme yèzi? Nǎge duì?' }, pic: 'lk_leaf', options: [{ zh: '一片叶子', py: 'yí piàn yèzi', en: 'a leaf' }, { zh: '一辆叶子', py: 'yí liàng yèzi', en: '(wrong word)' }, { zh: '一本叶子', py: 'yì běn yèzi', en: '(wrong word)' }], answer: '一片叶子' },
        { id: 'f5', kind: 'fam', root: '鱼', rootEn: 'fish', q: { zh: '哪个是“钓鱼”？', py: 'Nǎge shì “diàoyú”?' }, options: [{ zh: '钓鱼', py: 'diàoyú', en: 'to go fishing', pic: 'lk_fishing' }, { zh: '金鱼', py: 'jīnyú', en: 'goldfish', pic: 'lk_goldfish' }, { zh: '鲸鱼', py: 'jīngyú', en: 'whale', pic: 'lk_whale' }], answer: '钓鱼' }
      ],
      actions: [
        { id: 'swim8', zh: '像小鱼一样游', py: 'xiàng xiǎo yú yíyàng yóu', en: 'swim like a little fish', pic: 'lk_swim', lv: 1, move: 'sway' },
        { id: 'hop8', zh: '像小兔子一样跳', py: 'xiàng xiǎo tùzi yíyàng tiào', en: 'hop like a little rabbit', pic: 'lk_hop', lv: 1, move: 'jump' },
        { id: 'climb8', zh: '像小熊一样爬', py: 'xiàng xiǎo xióng yíyàng pá', en: 'climb like a little bear', pic: 'lk_climb', lv: 1, move: 'run' },
        { id: 'goose8', zh: '像大白鹅一样拍拍翅膀', py: 'xiàng dà bái é yíyàng pāipai chìbǎng', en: 'flap your wings like the big white goose', pic: 'lk_wings', lv: 1, move: 'sway' },
        { id: 'slow8', zh: '像乌龟一样慢慢走', py: 'xiàng wūguī yíyàng mànmàn zǒu', en: 'walk slowly like a turtle', pic: 'act_slow', lv: 1, move: 'still' },
        { id: 'frog8', zh: '像青蛙一样跳，呱呱！', py: 'xiàng qīngwā yíyàng tiào, guāguā!', en: 'jump like a frog: ribbit!', pic: 'lk_frog', lv: 1, move: 'jump' },
        { id: 'bear8', zh: '像小熊一样冬眠', py: 'xiàng xiǎo xióng yíyàng dōngmián', en: 'sleep all winter like a little bear', pic: 'lk_hibernate', lv: 1, move: 'still' }
      ],
      // two-character words for 词语默写 (child 1 writes them from memory; both characters already taught)
      writeWords: [{ zh: '小鱼', py: 'xiǎo yú', en: 'little fish' }, { zh: '青草', py: 'qīngcǎo', en: 'green grass' }, { zh: '小草', py: 'xiǎocǎo', en: 'little blades of grass' }, { zh: '花草', py: 'huācǎo', en: 'flowers and plants' }],
      orderPool: ['you', 'pa', 'tiaojin', 'feizou', 'duo'],
      lookalike: [['fu', 'chen', 'yezi', 'shitou', 'yumao'], ['chibang', 'feizou'], ['qingwa', 'kedou', 'biancheng', 'tiaojin', 'you'], ['yiqun', 'hu'], ['weiba', 'heli', 'zhengzai'], ['pa', 'dongmian']]
    }
  ]
};
// English meanings of the speaking questions and model answers, shown to the parent (Speak activity)
(function () {
  const EN = {"d1": ["What time do you get up in the morning?", "I get up at seven in the morning."], "d2": ["Do you brush your teeth first or wash your face first?", "I brush my teeth first, then wash my face."], "d3": ["Who is in your family?", "Dad, Mum, my little brother and me.", "Dad, Mum, my big sister and me."], "d4": ["Where does your grandma (mum's mum) live?", "My grandma lives in Spain."], "d5": ["What do you do before bed at night?", "First I have a bath, then I brush my teeth, then I go to sleep."], "d6": ["How do you travel to Spain?", "I go to Spain by plane."], "d7": ["Who do you miss?", "I miss Grandpa and Grandma."], "d8": ["Is it cold in Spain?", "Spain is very cold."], "d9": ["What do you eat at New Year?", "I eat twelve grapes."], "d10": ["Happy New Year!", "Happy New Year!"], "d11": ["What do you like to play at break time?", "I like playing on the slide."], "d12": ["Can I play with you?", "Yes! Let's play together."], "d13": ["Why are you raising your hand?", "Because I want to answer the question."], "d14": ["What are the rules for the slide?", "Everyone lines up and takes turns."], "d15": ["You lost. What now?", "That's OK, next time!"], "d16": ["How are you feeling today?", "I'm very happy today!"], "d17": ["When do you get angry?", "When my little brother takes my things, I get angry.", "When my big sister takes my things, I get angry."], "d18": ["Why are you sad?", "Because my castle fell down, I'm sad."], "d19": ["Your friend is crying. What do you do?", "I go and comfort him and give him a hug."], "d20": ["What are you scared of?", "I'm a bit scared of thunder."], "d21": ["How do you get to school?", "I go to school by subway."], "d22": ["If you get lost, what do you do?", "If I get lost, I stand still and ask a police officer for help."], "d23": ["How do we get from our home to the park?", "Out of the door, turn right, go straight on, cross the street and we're there."], "d24": ["Excuse me, where is the museum?", "The museum is across from the park."], "d25": ["Apples are three dollars each. Is that expensive?", "Too expensive! Make it a bit cheaper!"], "d26": ["Who is the tallest in your family?", "Dad is the tallest. He's a little taller than Mum."], "d27": ["Who do you think took the hat? Why?", "I think it was the little brother, because the footprint is small."], "d28": ["What are you wearing on your head today? What clothes are you wearing?", "I'm wearing a hat and red clothes."], "d29": ["Guess who I am: I'm chubby and I like eating bamboo.", "You're a panda!"], "d30": ["Is your home far from school?", "Not far, it's close: a ten-minute walk."], "d31": ["Do you like sweet food or salty food?", "I like sweet food."], "d32": ["What can you make? How do you make it?", "I can make a yogurt cup: first yogurt, then fruit, and last a little honey."], "d33": ["If it's too salty, what do you do?", "If it's too salty, next time I put in less salt."], "d34": ["What do you do before cooking?", "Before cooking, first I wash my hands."], "d35": ["Why can't you touch the oven?", "Because the oven is very hot, so I have to be careful."], "d36": ["What animals have you seen by the lake?", "I've seen a big white goose, a turtle and a little deer."], "d37": ["How does a tadpole turn into a frog?", "First it grows legs, then its tail gets shorter, and last it turns into a frog."], "d38": ["Why do bears sleep in winter?", "Because winter is very cold and there is nothing to eat, so bears hibernate."], "d39": ["What is your favourite animal? Why?", "My favourite is the beaver, because it can build a house."], "d40": ["If you put a stone in the water, will it float or sink?", "A stone will sink."]};
  // English for the comprehension questions (Level 2: shown when the parent taps EN)
  const ENQ = {"出了站，往哪儿拐？": "Out of the station, which way do you turn?", "公园在哪儿？": "Where is the park?", "一直走，然后做什么？": "Go straight, and then what?", "豆豆他们要去哪儿？": "Where are Doudou and his family going?", "是谁叼走了地铁卡？": "Who grabbed the subway card?", "到了下一站，妈妈发现了什么？": "At the next stop, what did Mum realise?", "阿姨说先一直走，然后呢？": "The lady says go straight first. Then what?", "博物馆在公园的哪儿？": "Where is the museum, compared with the park?", "最后，咕咕站在什么上面？": "At the end, what is Gugu standing on?", "水果摊在哪儿？": "Where is the fruit stall?", "阿姨在做什么？": "What is the lady doing?", "三块钱一个，姐姐觉得怎么样？": "Three yuan each: what does his sister think?", "五块钱两个，是贵了还是便宜了？": "Two for five yuan: is that more expensive or cheaper?", "谁把地铁卡送回来了？": "Who brought the subway card back?", "乐乐和爸爸怎么去公园？": "How do Lele and her dad get to the park?", "他们从哪儿出来？": "Where do they come out?", "鸽子飞到乐乐头上，乐乐怎么了？": "A pigeon lands on Lele's head. What does Lele do?", "儿歌里，高的和什么不一样？": "In the rhyme, tall is different from what?", "小侦探在找什么？": "What is the little detective looking for?", "听什么，猜一猜？": "What do you listen to, to guess?", "乐乐的帽子怎么了？": "What happened to Lele's hat?", "乐乐想当什么？": "What does Lele want to be?", "羽毛是谁的？": "Whose feather is it?", "小脚印像谁的？": "Whose footprint does the small one look like?", "妈妈看了看乐乐，她怎么了？": "Mum looks at Lele. What does she do?", "最后，帽子在哪儿？": "In the end, where is the hat?", "长颈鹿的脖子怎么样？": "What is the giraffe's neck like?", "小兔子的尾巴怎么样？": "What is the rabbit's tail like?", "熊猫胖还是瘦？": "Is the panda chubby or thin?", "大公鸡高还是矮？": "Is the rooster tall or short?", "豆豆听到了什么？": "What did Doudou hear?", "门旁边有什么？": "What is next to the door?", "原来是谁？": "Who was it?", "咕咕怎么了？": "What happened to Gugu?", "做饭以前，先要做什么？": "Before cooking, what do you do first?", "放进哪儿等一等？": "Where do you put it and wait?", "熟了，闻起来怎么样？": "When it's cooked, how does it smell?", "豆豆和姐姐跟妈妈一起做什么？": "What do Doudou and his sister do with Mum?", "姐姐用刀做什么？": "What does his sister do with the knife?", "豆豆在西兰花上加了什么？": "What did Doudou add to the broccoli?", "妈妈把鱼放进了哪儿？": "Where did Mum put the fish?", "二十分钟以后，鱼怎么样了？": "After twenty minutes, what is the fish like?", "妈妈为什么说“别碰”？": "Why does Mum say \"don't touch\"?", "吃完晚饭，豆豆想吃什么样的？": "After dinner, what kind of food does Doudou want?", "先放一层什么？": "What goes in first, as the first layer?", "豆豆加的不是蜂蜜，是什么？": "What Doudou added wasn't honey. What was it?", "姐姐尝了一口，觉得怎么样？": "His sister tastes it. What does she think?", "乐乐和爸爸一起做什么？": "What do Lele and her dad do together?", "爸爸先把苹果怎么样？": "What does Dad do to the apples first?", "乐乐在苹果上加了什么？": "What does Lele add to the apples?", "加了蜂蜜以后，怎么样？": "After adding honey, how is it?", "小熊做什么？": "What does the little bear do?", "小蝌蚪长大变成什么？": "What does the little tadpole turn into when it grows up?", "小青蛙跳进了哪儿？": "Where did the little frog jump into?", "小蝌蚪的尾巴怎么样？": "What are the tadpoles' tails like?", "小蝌蚪在水里做什么？": "What do the tadpoles do in the water?", "大白鹅有白白的什么？": "The big goose has white what?", "谁跳进了水里？": "Who jumped into the water?", "后来，小蝌蚪的尾巴怎么样了？": "Later, what happened to the tadpoles' tails?", "小鱼在水里做什么？": "What are the little fish doing in the water?", "秋天，什么变红了？": "In autumn, what turns red?", "慢慢在哪儿晒太阳？": "Where does Manman sunbathe?", "我们走过去，慢慢做什么了？": "When we walk over, what does Manman do?", "冬天，小黑熊在做什么？": "In winter, what is the little black bear doing?", "叶子放在水上，怎么样？": "What happens when the leaf is put on the water?", "石头放进水里，怎么样了？": "What happened when the stone went into the water?", "谁从石头旁边跳出来？": "Who jumps out from beside the rock?", "最后，小青蛙做什么了？": "In the end, what did the little frog do?"};
  window.ACADEMY_CONTENT.modules.forEach(m => [m.rhyme, ...(m.stories || []), m.newStory].forEach(t => t && (t.questions || []).forEach(q => { if (ENQ[q.q.zh] && !q.q.en) q.q.en = ENQ[q.q.zh]; })));
  window.ACADEMY_CONTENT.modules.forEach(m => m.dialogues.forEach(d => { const e = EN[d.id]; if (!e) return; d.q.en = d.q.en || e[0]; d.a.en = d.a.en || e[1]; if (d.aYounger && e[2]) d.aYounger.en = d.aYounger.en || e[2]; }));
})();
