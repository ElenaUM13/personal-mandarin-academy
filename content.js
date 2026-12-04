/* Personal Mandarin Academy — curriculum content.
   Module data is plain JSON-like objects so it can move to any host unchanged.
   Every Chinese string needs a native-speaker check before release (see Parent > Review list). */
window.ACADEMY_CONTENT = {
  version: '0.4.0',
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
          { zh: '我是熊猫小豆豆，', py: 'Wǒ shì xióngmāo xiǎo Dòudou,', en: "I'm little Doudou the panda,", pic: 'mascot', bg: 'morning' },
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
          id: 's2', title: { zh: '豆豆的大家庭', py: 'Dòudou de dà jiātíng', en: "Doudou's big family" },
          pages: [
            { zh: '这是豆豆的家。', py: 'Zhè shì Dòudou de jiā.', en: "This is Doudou's family.", pic: 'family_all', bg: 'day' },
            { zh: '爸爸的爸爸是爷爷，爸爸的妈妈是奶奶。', py: 'Bàba de bàba shì yéye, bàba de māma shì nǎinai.', en: "Dad's dad is Yeye, dad's mum is Nainai.", pic: 'dad_side', bg: 'day' },
            { zh: '妈妈的爸爸是外公，妈妈的妈妈是外婆。', py: 'Māma de bàba shì wàigōng, māma de māma shì wàipó.', en: "Mum's dad is Waigong, mum's mum is Waipo.", pic: 'mum_side', bg: 'day' },
            { zh: '豆豆有一个姐姐，还有一个弟弟。', py: 'Dòudou yǒu yí ge jiějie, hái yǒu yí ge dìdi.', en: 'Doudou has a big sister and a little brother.', pic: 'siblings', bg: 'day' },
            { zh: '姐姐比豆豆大，弟弟比豆豆小。', py: 'Jiějie bǐ Dòudou dà, dìdi bǐ Dòudou xiǎo.', en: 'His sister is older than Doudou, his brother is younger.', pic: 'siblings', bg: 'day' },
            { zh: '周末，大家一起吃饭。真热闹！', py: 'Zhōumò, dàjiā yìqǐ chīfàn. Zhēn rènao!', en: 'At the weekend, everyone eats together. So lively!', pic: 'family_dinner', bg: 'evening' }
          ],
          questions: [
            { q: { zh: '妈妈的妈妈是谁？', py: 'Māma de māma shì shéi?' }, options: ['nainai', 'waipo'], answer: 'waipo', lv: 1 },
            { q: { zh: '谁比豆豆小？', py: 'Shéi bǐ Dòudou xiǎo?' }, options: ['jiejie', 'didi'], answer: 'didi', lv: 1 },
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
            { zh: '豆豆和外公一起堆雪人。', py: 'Dòudou hé wàigōng yìqǐ duī xuěrén.', en: 'Doudou and Grandpa build a snowman together.', pic: 'snowman', bg: 'day' },
            { zh: '外婆给豆豆一个礼物。', py: 'Wàipó gěi Dòudou yí ge lǐwù.', en: 'Grandma gives Doudou a present.', pic: 'liwu', bg: 'evening' },
            { zh: '晚上十二点，大家一起吃十二颗葡萄。', py: "Wǎnshang shí'èr diǎn, dàjiā yìqǐ chī shí'èr kē pútao.", en: 'At twelve at night, everyone eats twelve grapes together.', pic: 'putao', bg: 'night' },
            { zh: '天上有很多烟花。新年快乐！', py: 'Tiānshang yǒu hěn duō yānhuā. Xīnnián kuàilè!', en: 'The sky is full of fireworks. Happy New Year!', pic: 'yanhua', bg: 'night' }
          ],
          questions: [
            { q: { zh: '外婆给豆豆什么？', py: 'Wàipó gěi Dòudou shénme?' }, options: ['liwu', 'putao', 'xue'], answer: 'liwu', lv: 1 },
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
        { id: 'tongxue', zh: '同学', py: 'tóngxué', en: 'classmate', es: 'compañero de clase', pic: 'tongxue', lv: 1, s: { zh: '乐乐是我的同学。', py: 'Lèle shì wǒ de tóngxué.' } },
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
        { id: 'guize', zh: '规则', py: 'guīzé', en: 'rules', es: 'reglas', pic: 'guize', lv: 2, s: { zh: '玩游戏要遵守规则。', py: 'Wán yóuxì yào zūnshǒu guīzé.' } },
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
            { zh: '乐乐想先玩。豆豆说：“我们轮流玩吧！”', py: 'Lèle xiǎng xiān wán. Dòudou shuō: “Wǒmen lúnliú wán ba!”', en: 'Lele wants to go first. Doudou says: "Let\'s take turns!"', pic: 'lele_first', bg: 'day' },
            { zh: '乐乐摔倒了。豆豆说：“你没事吧？我来帮你。”', py: 'Lèle shuāidǎo le. Dòudou shuō: “Nǐ méi shì ba? Wǒ lái bāng nǐ.”', en: 'Lele falls down. Doudou says: "Are you OK? Let me help you."', pic: 'bangmang', bg: 'day' },
            { zh: '后来，他们一起玩捉迷藏，还荡了秋千，真开心！', py: 'Hòulái, tāmen yìqǐ wán zhuōmícáng, hái dàng le qiūqiān, zhēn kāixīn!', en: 'Then they play hide-and-seek and go on the swings together. What fun!', pic: 'zhuomicang_swing', bg: 'day' }
          ],
          questions: [
            { q: { zh: '下课了，豆豆跑到哪里？', py: 'Xià kè le, Dòudou pǎo dào nǎli?' }, options: ['caochang', 'wufan', 'xiake'], answer: 'caochang', lv: 1 },
            { q: { zh: '滑梯前面，大家在做什么？', py: 'Huátī qiánmiàn, dàjiā zài zuò shénme?' }, options: ['paidui', 'jushou', 'huida'], answer: 'paidui', lv: 1 },
            { q: { zh: '乐乐摔倒了，豆豆做什么？', py: 'Lèle shuāidǎo le, Dòudou zuò shénme?' }, options: ['bangmang', 'jie', 'ying'], answer: 'bangmang', lv: 1 },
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
            { zh: '乐乐没有笔，豆豆借给他一支笔。', py: 'Lèle méiyǒu bǐ, Dòudou jiè gěi tā yì zhī bǐ.', en: "Lele hasn't got a pencil, so Doudou lends him one.", pic: 'jie', bg: 'day' },
            { zh: '下午玩游戏，大家先听规则。乐乐赢了，豆豆输了。', py: 'Xiàwǔ wán yóuxì, dàjiā xiān tīng guīzé. Lèle yíng le, Dòudou shū le.', en: 'In the afternoon they play a game. First everyone listens to the rules. Lele wins and Doudou loses.', pic: 'lele_wins', bg: 'day' },
            { zh: '豆豆说：“没关系，下次再来！”', py: 'Dòudou shuō: “Méi guānxi, xià cì zài lái!”', en: 'Doudou says: "That\'s OK, next time!"', pic: 'shu', bg: 'day' }
          ],
          questions: [
            { q: { zh: '上课的时候，教室里怎么样？', py: 'Shàng kè de shíhou, jiàoshì li zěnmeyàng?' }, options: ['anjing', 'ying', 'xiake'], answer: 'anjing', lv: 1 },
            { q: { zh: '豆豆举手做什么？', py: 'Dòudou jǔ shǒu zuò shénme?' }, options: ['huida', 'bangmang', 'paidui'], answer: 'huida', lv: 1 },
            { q: { zh: '乐乐没有笔，豆豆做什么？', py: 'Lèle méiyǒu bǐ, Dòudou zuò shénme?' }, options: ['jie', 'fenxiang', 'lunliu'], answer: 'jie', lv: 1 },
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
        { id: 'anwei', zh: '安慰', py: 'ānwèi', en: 'to comfort', es: 'consolar', pic: 'f_anwei', lv: 2, s: { zh: '乐乐哭了，豆豆安慰他。', py: 'Lèle kū le, Dòudou ānwèi tā.' } },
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
            { zh: '弟弟跑过来，一不小心，城堡倒了！', py: 'Dìdi pǎo guòlai, yí bù xiǎoxīn, chéngbǎo dǎo le!', en: 'His little brother runs over and, oops, the castle falls down!', pic: 'castle_falls', bg: 'day' },
            { zh: '豆豆又失望又生气，大叫：“我生气了！”', py: 'Dòudou yòu shīwàng yòu shēngqì, dà jiào: “Wǒ shēngqì le!”', en: 'Doudou is disappointed and angry. He shouts: "I\'m angry!"', pic: 'angry_castle', bg: 'day' },
            { zh: '妈妈说：“别生气，先深呼吸。”豆豆慢慢冷静下来。', py: 'Māma shuō: “Bié shēngqì, xiān shēn hūxī.” Dòudou mànmàn lěngjìng xiàlai.', en: 'Mum says: "Don\'t be angry. First take a deep breath." Slowly, Doudou calms down.', pic: 'mum_breathe', bg: 'day' },
            { zh: '弟弟向豆豆道歉：“对不起！”', py: 'Dìdi xiàng Dòudou dàoqiàn: “Duìbuqǐ!”', en: 'His little brother says sorry to Doudou: "Sorry!"', pic: 'didi_sorry', bg: 'day' },
            { zh: '豆豆原谅了弟弟：“没关系，我们一起再搭一个吧！”', py: 'Dòudou yuánliàng le dìdi: “Méi guānxi, wǒmen yìqǐ zài dā yí ge ba!”', en: 'Doudou forgives him: "That\'s OK, let\'s build another one together!"', pic: 'rebuild', bg: 'day' }
          ],
          questions: [
            { q: { zh: '城堡倒了，豆豆心情怎么样？', py: 'Chéngbǎo dǎo le, Dòudou xīnqíng zěnmeyàng?' }, options: ['shengqi', 'xiao', 'lei'], answer: 'shengqi', lv: 1 },
            { q: { zh: '妈妈说，先做什么？', py: 'Māma shuō, xiān zuò shénme?' }, options: ['shenhuxi', 'ku', 'xiao'], answer: 'shenhuxi', lv: 1 },
            { q: { zh: '弟弟说“对不起”，他在做什么？', py: 'Dìdi shuō “duìbuqǐ”, tā zài zuò shénme?' }, options: ['daoqian', 'anwei', 'wuliao'], answer: 'daoqian', lv: 2 },
            { q: { zh: '弟弟道歉以后，豆豆做什么？', py: 'Dìdi dàoqiàn yǐhòu, Dòudou zuò shénme?' }, options: ['yuanliang', 'shengqi', 'ku'], answer: 'yuanliang', lv: 2 }
          ]
        },
        {
          id: 's8', title: { zh: '你怎么了？', py: 'Nǐ zěnme le?', en: "What's wrong?" },
          pages: [
            { zh: '今天乐乐不说话，一个人坐着。', py: 'Jīntiān Lèle bù shuōhuà, yí ge rén zuòzhe.', en: "Today Lele isn't talking. He's sitting on his own.", pic: 'lele_alone', bg: 'day' },
            { zh: '豆豆走过去问：“乐乐，你怎么了？”', py: 'Dòudou zǒu guòqu wèn: “Lèle, nǐ zěnme le?”', en: 'Doudou goes over and asks: "Lele, what\'s wrong?"', pic: 'ask_lele', bg: 'day' },
            { zh: '乐乐说：“明天我要唱歌，我有点儿紧张，也有点儿害羞。”', py: 'Lèle shuō: “Míngtiān wǒ yào chàng gē, wǒ yǒudiǎnr jǐnzhāng, yě yǒudiǎnr hàixiū.”', en: 'Lele says: "Tomorrow I have to sing. I\'m a bit nervous, and a bit shy too."', pic: 'lele_nervous', bg: 'day' },
            { zh: '豆豆安慰他：“别担心，你唱得非常好！”', py: 'Dòudou ānwèi tā: “Bié dānxīn, nǐ chàng de fēicháng hǎo!”', en: 'Doudou comforts him: "Don\'t worry, you sing really well!"', pic: 'anwei_lele', bg: 'day' },
            { zh: '第二天，乐乐唱完歌，豆豆说：“你真勇敢！”', py: 'Dì-èr tiān, Lèle chàng wán gē, Dòudou shuō: “Nǐ zhēn yǒnggǎn!”', en: 'The next day, Lele finishes his song. Doudou says: "You\'re so brave!"', pic: 'lele_sings', bg: 'day' },
            { zh: '乐乐送给豆豆一张画，豆豆又吃惊又开心！', py: 'Lèle sòng gěi Dòudou yì zhāng huà, Dòudou yòu chījīng yòu kāixīn!', en: 'Lele gives Doudou a drawing. Doudou is surprised and happy!', pic: 'gift_drawing', bg: 'day' }
          ],
          questions: [
            { q: { zh: '乐乐为什么不说话？', py: 'Lèle wèishénme bù shuōhuà?' }, options: ['jinzhang', 'lei', 'shengqi'], answer: 'jinzhang', lv: 1 },
            { q: { zh: '乐乐紧张，豆豆做什么？', py: 'Lèle jǐnzhāng, Dòudou zuò shénme?' }, options: ['anwei', 'daoqian', 'ku'], answer: 'anwei', lv: 1 },
            { q: { zh: '乐乐唱完歌，豆豆说他怎么样？', py: 'Lèle chàng wán gē, Dòudou shuō tā zěnmeyàng?' }, options: ['yonggan', 'haipa', 'wuliao'], answer: 'yonggan', lv: 2 },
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
  ]
};
// English meanings of the speaking questions and model answers, shown to the parent (Speak activity)
(function () {
  const EN = {"d1": ["What time do you get up in the morning?", "I get up at seven in the morning."], "d2": ["Do you brush your teeth first or wash your face first?", "I brush my teeth first, then wash my face."], "d3": ["Who is in your family?", "Dad, Mum, my little brother and me.", "Dad, Mum, my big sister and me."], "d4": ["Where does your grandma (mum's mum) live?", "My grandma lives in Spain."], "d5": ["What do you do before bed at night?", "First I have a bath, then I brush my teeth, then I go to sleep."], "d6": ["How do you travel to Spain?", "I go to Spain by plane."], "d7": ["Who do you miss?", "I miss Grandpa and Grandma."], "d8": ["Is it cold in Spain?", "Spain is very cold."], "d9": ["What do you eat at New Year?", "I eat twelve grapes."], "d10": ["Happy New Year!", "Happy New Year!"], "d11": ["What do you like to play at break time?", "I like playing on the slide."], "d12": ["Can I play with you?", "Yes! Let's play together."], "d13": ["Why are you raising your hand?", "Because I want to answer the question."], "d14": ["What are the rules for the slide?", "Everyone lines up and takes turns."], "d15": ["You lost. What now?", "That's OK, next time!"], "d16": ["How are you feeling today?", "I'm very happy today!"], "d17": ["When do you get angry?", "When my little brother takes my things, I get angry.", "When my big sister takes my things, I get angry."], "d18": ["Why are you sad?", "Because my castle fell down, I'm sad."], "d19": ["Your friend is crying. What do you do?", "I go and comfort him and give him a hug."], "d20": ["What are you scared of?", "I'm a bit scared of thunder."]};
  window.ACADEMY_CONTENT.modules.forEach(m => m.dialogues.forEach(d => { const e = EN[d.id]; if (!e) return; d.q.en = d.q.en || e[0]; d.a.en = d.a.en || e[1]; if (d.aYounger && e[2]) d.aYounger.en = d.aYounger.en || e[2]; }));
})();
