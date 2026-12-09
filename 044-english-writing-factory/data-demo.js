/* =========================================================================
   English Writing Magic Factory — MVP Demo Database (Stage 1D: data-demo.js)
   - 10 Complete HK Primary Lessons (2 per Unit, spanning P1–P6)
   - Automatically replaced unit-by-unit when data-mod1.js..data-mod5.js are added!
   - 100% British English Spelling (colour, favourite, Mum, full stop)
   ========================================================================= */
window.ENG_WRITECRAFT_DEMO = {
  mod1: [
    {
      id: "m1-demo-1",
      module: "mod1",
      grade: 2,
      icon: "🚶",
      title: "Upgrade 'walk'",
      speakTitle: "Upgrade walk: stroll, tiptoe, march",
      preview: "stroll · tiptoe · march",
      grammarType: "Vivid Action Verbs",
      essaySlot: "Story Action",
      formula: "Pick a verb that shows HOW the person moves!",
      themes: ["picnic", "people_pets"],
      erTags: ["always_very", "tense_mixup"],
      coreRule: "Instead of writing 'walked' every time, choose an exact verb that shows speed and mood.",
      meaning: "Vivid action verbs paint a clear film in your reader's mind and earn higher Language marks.",
      teacherTip: "In a past story, remember to add '-ed': strolled, tiptoed, marched.",
      zhTip: "寫故事唔好句句都寫 walked！揀 stroll（悠閒散步）、tiptoe（躡手躡腳）或者 march（昂首闊步），即刻有畫面感；記得過去式要加 -ed。",
      wordUpgrade: {
        badgeText: "🪄 Plain → Pro Verb Switcher",
        plain: "walked",
        options: [
          {
            word: "strolled",
            pos: "verb",
            sceneEmoji: "🌳",
            mood: "Walked slowly and happily (e.g. in a park or on a picnic)",
            sample: "We strolled along the sunny beach and collected pretty shells."
          },
          {
            word: "tiptoed",
            pos: "verb",
            sceneEmoji: "🤫",
            mood: "Walked very quietly on your toes so nobody hears",
            sample: "Ben tiptoed past his sleeping baby sister."
          },
          {
            word: "marched",
            pos: "verb",
            sceneEmoji: "🥁",
            mood: "Walked proudly with strong, steady steps",
            sample: "The scouts marched smartly into the school hall."
          }
        ]
      },
      highlightWords: ["strolled", "tiptoed", "marched"],
      beforeAfter: {
        before: "My family walked in the park on Sunday morning.",
        after: "My family strolled peacefully through the blooming park on Sunday morning.",
        tip: "Swap 'walked' for 'strolled' to show a relaxed, cheerful mood on an outing."
      },
      examples: [
        { ctx: "School", s: "Late for assembly, Leo tiptoed quietly to the back of the hall.", e: "'Tiptoed' shows he tried not to make any noise." },
        { ctx: "Home", s: "Grandpa and I strolled to the bakery to buy warm egg tarts.", e: "'Strolled' shows a relaxing, happy walk together." }
      ],
      misuse: {
        bad: "Tom tiptoed loudly across the playground while shouting.",
        why: "'Tiptoed' means walking very quietly, so it clashes with 'loudly' and 'shouting'!",
        zhTip: "tiptoe 解作躡手躡腳靜靜咁行，同 loudly（大聲）互相矛盾，千祈唔好配埋一齊。"
      },
      quiz: [
        {
          type: "mc",
          label: "Level 1 · Word Upgrade",
          question: "Mum is taking a nap. Which verb best upgrades 'walked' when you go past her room?",
          options: ["marched", "tiptoed", "strolled"],
          answer: 1,
          explain: "'Tiptoed' means walking very quietly on your toes!"
        },
        {
          type: "mc",
          label: "Level 2 · Chinglish Spotter",
          question: "Spot the ONLY natural, mistake-free English sentence:",
          options: [
            "Yesterday, we stroll in the park very happy.",
            "Yesterday, we strolled happily through the park.",
            "Yesterday, we walking in the park."
          ],
          answer: 1,
          explain: "Use Past Tense 'strolled' with 'Yesterday', and the adverb 'happily'."
        },
        {
          type: "build",
          label: "Level 3 · Sentence Builder",
          prompt: "Tap the colour-coded blocks in order to build a vivid sentence:",
          hint: "Order: Subject (Blue) → Vivid Verb (Red) → Adverb (Orange) → Where (Grey)",
          answer: [
            { t: "The little boy", pos: "noun" },
            { t: "tiptoed", pos: "verb" },
            { t: "quietly", pos: "adj" },
            { t: "into the dark kitchen.", pos: "base" }
          ],
          explain: "Brilliant! 'The little boy tiptoed quietly into the dark kitchen.'"
        }
      ]
    },
    {
      id: "m1-demo-2",
      module: "mod1",
      grade: 4,
      icon: "🌙",
      title: "Upgrade 'very happy'",
      speakTitle: "Upgrade very happy: delighted, thrilled, over the moon",
      preview: "delighted · thrilled · over the moon",
      grammarType: "Vivid Adjectives & Idioms",
      essaySlot: "Climax & Ending",
      formula: "Drop 'very' + Pick an exact feeling word!",
      themes: ["picnic", "festivals"],
      erTags: ["always_very", "chinglish_traps"],
      coreRule: "Instead of repeating 'very happy', choose a stronger word that matches how excited you feel.",
      meaning: "Exact feeling words make your story come alive and boost your Language band in exams.",
      teacherTip: "Never write 'very delighted' — 'delighted' already means 'very happy'!",
      zhTip: "唔好全篇都寫 very happy！用 delighted、thrilled 或 over the moon 會令作文即時升格，但記得唔好再喺前面加 very。",
      wordUpgrade: {
        badgeText: "🪄 Plain → Pro Feeling Switcher",
        plain: "very happy",
        options: [
          {
            word: "delighted",
            pos: "adj",
            sceneEmoji: "😊",
            mood: "Warmly pleased (e.g. receiving a thoughtful gift)",
            sample: "Grandma was delighted when she saw my handmade birthday card."
          },
          {
            word: "thrilled",
            pos: "adj",
            sceneEmoji: "🤩",
            mood: "Super excited (e.g. winning a prize or going on a trip)",
            sample: "We were thrilled to hear that our class won the singing contest."
          },
          {
            word: "over the moon",
            pos: "adj",
            sceneEmoji: "🌙✨",
            mood: "Extremely happy (idiom for huge good news)",
            sample: "Tom was over the moon when his parents adopted a cute puppy."
          }
        ]
      },
      highlightWords: ["delighted", "thrilled", "over the moon"],
      beforeAfter: {
        before: "I was very happy when I got full marks in my English test.",
        after: "I was over the moon when I saw the bright red '100' on my English test paper!",
        tip: "Replace 'very happy' with 'over the moon' and add a small visual detail."
      },
      examples: [
        { ctx: "School", s: "Miss Chan was delighted with our neat and colourful display board.", e: "'Delighted' sounds warm and natural for a teacher." },
        { ctx: "Home", s: "My little sister was thrilled to open her Mid-Autumn lantern.", e: "'Thrilled' captures high excitement." }
      ],
      misuse: {
        bad: "I was very delighted when we went on the school picnic.",
        why: "'Delighted' is already a strong adjective, so we do NOT put 'very' before it.",
        zhTip: "千祈唔好寫 very delighted！delighted 本身已經代表「好開心」，加 very 屬於重複用字（Chinglish 扣分位）。"
      },
      quiz: [
        {
          type: "mc",
          label: "Level 1 · Word Upgrade",
          question: "Which phrase best upgrades 'very happy' when your team wins first prize?",
          options: ["gloomy", "over the moon", "exhausted"],
          answer: 1,
          explain: "'Over the moon' means extremely happy and excited!"
        },
        {
          type: "mc",
          label: "Level 2 · Chinglish Spotter",
          question: "Spot the ONLY natural, mistake-free English sentence:",
          options: [
            "Ben was very delighted to see his grandparents.",
            "Ben was delighted to see his grandparents.",
            "Ben very like to see his grandparents."
          ],
          answer: 1,
          explain: "Say 'was delighted' (never 'very delighted' and never 'very like')."
        },
        {
          type: "build",
          label: "Level 3 · Sentence Builder",
          prompt: "Tap the colour-coded blocks in order to build a high-score sentence:",
          hint: "Order: Subject (Blue) → Verb (Red) → Feeling (Orange) → Connector Clause (Purple)",
          answer: [
            { t: "Amy", pos: "noun" },
            { t: "was", pos: "verb" },
            { t: "over the moon", pos: "adj" },
            { t: "when she won the gold medal.", pos: "conn" }
          ],
          explain: "Spot on! 'Amy was over the moon when she won the gold medal.'"
        }
      ]
    }
  ],

  mod2: [
    {
      id: "m2-demo-1",
      module: "mod2",
      grade: 2,
      icon: "🐶",
      title: "4-Step Stretch: Add Colour, Where & When",
      speakTitle: "Four-step sentence stretch: add colour, where and when",
      preview: "A dog barked → Yesterday morning, a fluffy brown dog...",
      grammarType: "Sentence Expansion",
      essaySlot: "Story Opening",
      formula: "When + Adjective + Who + Vivid Verb + Adverb + Where",
      themes: ["people_pets", "picnic"],
      erTags: ["always_i"],
      coreRule: "A short 3-word sentence feels plain. Stretch it layer by layer with describing words, place and time!",
      meaning: "Detailed openings immediately show examiners where and when your story takes place.",
      teacherTip: "Put the Time phrase at the start with a comma: 'Yesterday morning, ...'",
      zhTip: "三四個字嘅短句好似流水帳！逐層加上時間（幾時）、形容詞（咩樣）、副詞（點做）同地點（喺邊度），句子即刻豐富晒。",
      stepTitle: "🧱 4-Layer Sentence Stretcher",
      expandSteps: [
        {
          label: "Core",
          parts: [
            { t: "A dog", pos: "noun" },
            { t: "barked.", pos: "verb" }
          ],
          addDesc: "Start with a simple Who + What core."
        },
        {
          label: "+Adjectives",
          parts: [
            { t: "A", pos: "base" },
            { t: "fluffy brown", pos: "adj" },
            { t: "dog", pos: "noun" },
            { t: "barked.", pos: "verb" }
          ],
          addDesc: "Add size/texture and colour so we can picture the dog!"
        },
        {
          label: "+How & Where",
          parts: [
            { t: "A", pos: "base" },
            { t: "fluffy brown", pos: "adj" },
            { t: "dog", pos: "noun" },
            { t: "barked", pos: "verb" },
            { t: "cheerfully", pos: "adj" },
            { t: "in the sunny park.", pos: "base" }
          ],
          addDesc: "Add an adverb ('cheerfully') and the place ('in the sunny park')."
        },
        {
          label: "+When Starter",
          parts: [
            { t: "Yesterday morning,", pos: "conn" },
            { t: "a", pos: "base" },
            { t: "fluffy brown", pos: "adj" },
            { t: "dog", pos: "noun" },
            { t: "barked", pos: "verb" },
            { t: "cheerfully", pos: "adj" },
            { t: "in the sunny park.", pos: "base" }
          ],
          addDesc: "Add a Time starter at the front — now it's a top-mark opening!"
        }
      ],
      highlightWords: ["Yesterday morning", "fluffy brown", "cheerfully", "in the sunny park"],
      beforeAfter: {
        before: "I saw a dog. It barked.",
        after: "Yesterday morning, a fluffy brown dog barked cheerfully in the sunny park.",
        tip: "Combine two tiny sentences into one rich picture using Time, Adjectives and Place."
      },
      examples: [
        { ctx: "School", s: "Last Friday, our cheerful classmates sang loudly in the music room.", e: "Includes When + Who + Verb + Adverb + Where." },
        { ctx: "Home", s: "This morning, a tiny orange kitten purred softly on the sofa.", e: "Paints a cosy home scene in one smooth sentence." }
      ],
      misuse: {
        bad: "In the park yesterday morning a dog fluffy barked.",
        why: "Put adjectives BEFORE the noun ('a fluffy dog', not 'a dog fluffy') and put a comma after front time phrases.",
        zhTip: "英文形容詞一定要放喺名詞前面（a fluffy dog，唔係 a dog fluffy），而且開頭時間詞後面記得加逗號。"
      },
      quiz: [
        {
          type: "mc",
          label: "Level 1 · Stretch Skills",
          question: "Which stretched sentence gives the clearest picture of WHEN, WHO, HOW and WHERE?",
          options: [
            "A bird sang.",
            "Early this morning, a colourful bird chirped sweetly outside my window.",
            "The bird is in the tree."
          ],
          answer: 1,
          explain: "It tells us When ('Early this morning'), Who ('a colourful bird'), How ('sweetly') and Where ('outside my window')!"
        },
        {
          type: "mc",
          label: "Level 2 · Chinglish Spotter",
          question: "Spot the ONLY sentence with correct English word order:",
          options: [
            "I saw a cat cute white in the garden.",
            "Yesterday afternoon, a cute white cat slept peacefully in the garden.",
            "Yesterday afternoon a cat slept in the garden very peaceful."
          ],
          answer: 1,
          explain: "Adjectives go before the noun ('a cute white cat'), and adverbs end in '-ly' ('peacefully')."
        },
        {
          type: "build",
          label: "Level 3 · Sentence Builder",
          prompt: "Build a stretched opening sentence in the right order:",
          hint: "Order: Time Starter (Purple) → Adjective + Noun (Blue) → Verb (Red) → Adverb (Orange) → Where (Grey)",
          answer: [
            { t: "Last Sunday,", pos: "conn" },
            { t: "a playful puppy", pos: "noun" },
            { t: "chased", pos: "verb" },
            { t: "eagerly", pos: "adj" },
            { t: "after a red ball on the grass.", pos: "base" }
          ],
          explain: "Wonderful! 'Last Sunday, a playful puppy chased eagerly after a red ball on the grass.'"
        }
      ]
    },
    {
      id: "m2-demo-2",
      module: "mod2",
      grade: 5,
      icon: "💦",
      title: "Climax Stretch: Action + Result Tail",
      speakTitle: "Climax stretch: action plus result tail",
      preview: "A boy ran → ...dashed wildly, slipping on a puddle with a loud thud!",
      grammarType: "Action + Participle Result",
      essaySlot: "Story Climax",
      formula: "When + Adj Noun + Vivid Verb + Adverb + Where, + -ing Result!",
      themes: ["accident"],
      erTags: ["always_i", "tense_mixup"],
      coreRule: "In an accident story climax, stretch a short action with a vivid verb, an adverb, and an '-ing' result tail.",
      meaning: "Adding a dramatic '-ing' tail with a sound effect ('with a loud thud') scores top marks in P5–P6 exams.",
      teacherTip: "Put a comma right before the '-ing' result tail: '...playground, slipping on a puddle!'",
      zhTip: "寫呈分試「意外事件」高潮段，唔好只寫 A boy ran and fell！用逗號加 -ing 動作結果（slipping on a puddle）再配聲音詞（with a loud thud），即時拉高文采分！",
      stepTitle: "🧱 Climax Action Stretcher",
      expandSteps: [
        {
          label: "Core",
          parts: [
            { t: "A boy", pos: "noun" },
            { t: "ran.", pos: "verb" }
          ],
          addDesc: "Too short and flat for a climax scene."
        },
        {
          label: "+When & Where",
          parts: [
            { t: "Yesterday afternoon,", pos: "conn" },
            { t: "a boy", pos: "noun" },
            { t: "ran", pos: "verb" },
            { t: "across the wet playground.", pos: "base" }
          ],
          addDesc: "Set the scene and add the danger clue ('wet playground')."
        },
        {
          label: "+Vivid Verb & Adv",
          parts: [
            { t: "Yesterday afternoon,", pos: "conn" },
            { t: "a careless boy", pos: "noun" },
            { t: "dashed", pos: "verb" },
            { t: "wildly", pos: "adj" },
            { t: "across the wet playground.", pos: "base" }
          ],
          addDesc: "Upgrade 'ran' to 'dashed wildly' and describe the boy as 'careless'."
        },
        {
          label: "+Result Tail",
          parts: [
            { t: "Yesterday afternoon,", pos: "conn" },
            { t: "a careless boy", pos: "noun" },
            { t: "dashed", pos: "verb" },
            { t: "wildly", pos: "adj" },
            { t: "across the wet playground,", pos: "base" },
            { t: "slipping on a puddle with a loud thud!", pos: "conn" }
          ],
          addDesc: "Add an '-ing' result tail + sound effect for an exam-winning climax!"
        }
      ],
      highlightWords: ["dashed", "wildly", "slipping on a puddle", "with a loud thud"],
      beforeAfter: {
        before: "A boy ran in the playground. He fell down.",
        after: "Yesterday afternoon, a careless boy dashed wildly across the wet playground, slipping on a puddle with a loud thud!",
        tip: "Use a comma + '-ing' verb to link the main action and sudden accident smoothly."
      },
      examples: [
        { ctx: "School", s: "Ben sprinted down the crowded corridor, bumping straight into the prefect.", e: "Connects running and bumping in one dynamic climax sentence." },
        { ctx: "Home", s: "The clumsy kitten leapt onto the dining table, knocking over a glass of milk with a splash!", e: "Combines vivid verb 'leapt' with the '-ing' result tail." }
      ],
      misuse: {
        bad: "A boy dashed across the playground, slipped on a puddle with a loud thud.",
        why: "Without 'and', use the '-ing' participle ('slipping') after the comma, NOT two past verbs separated only by a comma.",
        zhTip: "逗號後面唔可以直接接第二個過去式動詞（會變 Comma Splice 病句）！要轉做 -ing 分詞（slipping），或者改用 and slipped。"
      },
      quiz: [
        {
          type: "mc",
          label: "Level 1 · Climax Craft",
          question: "Which ending best completes: 'The cyclist raced down the steep hill, ...'?",
          options: [
            "crashed into a bush.",
            "crashing into a prickly bush with a loud bang!",
            "is crash into a bush."
          ],
          answer: 1,
          explain: "Use a comma + '-ing' participle ('crashing...') to show the immediate result!"
        },
        {
          type: "mc",
          label: "Level 2 · Chinglish Spotter",
          question: "Spot the ONLY grammatically correct climax sentence:",
          options: [
            "Tom run wildly in the hall, dropping his lunchbox.",
            "Tom rushed wildly into the hall, dropping his lunchbox with a clatter.",
            "Tom rushed wildly into the hall, dropped his lunchbox."
          ],
          answer: 1,
          explain: "Past tense 'rushed' + comma + '-ing' tail 'dropping' is 100% accurate!"
        },
        {
          type: "build",
          label: "Level 3 · Sentence Builder",
          prompt: "Build a dramatic climax sentence with a result tail:",
          hint: "Order: Noun (Blue) → Vivid Verb (Red) → Adverb (Orange) → Where (Grey) → -ing Tail (Purple)",
          answer: [
            { t: "The clumsy waiter", pos: "noun" },
            { t: "tripped", pos: "verb" },
            { t: "awkwardly", pos: "adj" },
            { t: "over a chair,", pos: "base" },
            { t: "spilling hot soup everywhere!", pos: "conn" }
          ],
          explain: "Superb climax writing! 'The clumsy waiter tripped awkwardly over a chair, spilling hot soup everywhere!'"
        }
      ]
    }
  ],

  mod3: [
    {
      id: "m3-demo-1",
      module: "mod3",
      grade: 4,
      icon: "☔",
      title: "Contrast Bridge: Although... (No 'but'!)",
      speakTitle: "Contrast bridge: Although, never use but in the same sentence",
      preview: "Although it rained, we still had fun.",
      grammarType: "Contrast Clause",
      essaySlot: "Turning Point",
      formula: "Although + Clause A , + Clause B (NEVER add 'but'!)",
      themes: ["picnic", "environment"],
      erTags: ["chinglish_traps", "always_i"],
      coreRule: "Use 'Although' to join two contrasting ideas smoothly — and NEVER put 'but' in the same sentence!",
      meaning: "This is the #1 Chinglish trap in Hong Kong primary schools. Mastering 'Although' without 'but' protects your Language marks.",
      teacherTip: "Remember the golden rule: 'Although' and 'but' are rivals — only ONE can appear in a sentence!",
      zhTip: "香港小學生最常犯嘅頭號港式英文錯誤：中文係「雖然……但是……」，但英文 Although 同 but 絕對唔可以同時出現！有 Although 就只加逗號，唔要 but。",
      structureBridge: {
        badgeText: "🌉 Contrast Bridge (Anti-Chinglish)",
        shortA: "It was pouring with rain.",
        shortB: "We still had a wonderful time at the museum.",
        connector: "Although",
        joined: "Although it was pouring with rain, we still had a wonderful time at the museum.",
        joinedParts: [
          { t: "Although", pos: "conn" },
          { t: "it was pouring with rain,", pos: "base" },
          { t: "we", pos: "noun" },
          { t: "still had", pos: "verb" },
          { t: "a wonderful time at the museum.", pos: "adj" }
        ],
        ruleNote: "Place a comma in the middle — NEVER write 'Although..., but...'!"
      },
      highlightWords: ["Although"],
      beforeAfter: {
        before: "It was very hot. We kept cleaning the beach.",
        after: "Although the sun was scorching, we kept picking up litter along the beach.",
        tip: "Start with 'Although' to show determination and avoid choppy short sentences."
      },
      examples: [
        { ctx: "School", s: "Although the maths problem was tricky, Kelly solved it patiently.", e: "One 'Although', one comma, zero 'but'!" },
        { ctx: "Home", s: "Although Grandpa is seventy years old, he jogs every morning.", e: "Shows a surprising contrast smoothly." }
      ],
      misuse: {
        bad: "Although Tom was exhausted, but he finished the charity walk.",
        why: "Never use both 'Although' and 'but' in the same sentence — remove 'but'!",
        zhTip: "記住口訣：「Although 同 but 係死對頭，一句入面只能留一個！」刪走 but 就啱晒。"
      },
      quiz: [
        {
          type: "mc",
          label: "Level 1 · Smart Bridge",
          question: "Choose the correct way to complete: 'Although the hill was steep, ...'",
          options: [
            "but we reached the top.",
            "we reached the top safely.",
            "so we reached the top."
          ],
          answer: 1,
          explain: "Never add 'but' or 'so' after an 'Although' clause!"
        },
        {
          type: "mc",
          label: "Level 2 · Chinglish Spotter",
          question: "Spot the ONLY mistake-free English sentence:",
          options: [
            "Although it rained heavily, but we enjoyed our picnic indoors.",
            "Although it rained heavily, we enjoyed our picnic indoors.",
            "Because it rained heavily, so we stayed indoors."
          ],
          answer: 1,
          explain: "Just like 'Although/but', 'Because/so' can never be used together either!"
        },
        {
          type: "build",
          label: "Level 3 · Sentence Builder",
          prompt: "Join the contrast smoothly without using 'but':",
          hint: "Order: Connector (Purple) → Clause A (Grey) → Subject (Blue) → Verb (Red) → Ending (Orange)",
          answer: [
            { t: "Although", pos: "conn" },
            { t: "he felt nervous,", pos: "base" },
            { t: "Peter", pos: "noun" },
            { t: "spoke", pos: "verb" },
            { t: "clearly on stage.", pos: "adj" }
          ],
          explain: "Spot on! 'Although he felt nervous, Peter spoke clearly on stage.'"
        }
      ]
    },
    {
      id: "m3-demo-2",
      module: "mod3",
      grade: 6,
      icon: "⚡",
      title: "Participle Clause Starter (-ing...)",
      speakTitle: "Participle clause starter: Hearing the loud scream, Mum rushed out",
      preview: "Hearing the loud scream, Mum rushed out.",
      grammarType: "High-Band Sentence Starter",
      essaySlot: "Climax & Reaction",
      formula: "Verb-ing + Detail , + Same Subject + Past Verb",
      themes: ["accident", "helping"],
      erTags: ["always_i", "tense_mixup"],
      coreRule: "Start a sentence with a 'Verb-ing' phrase to show an instant reaction — instead of starting every sentence with 'I' or 'He'.",
      meaning: "Participle starters are a P5–P6 Band 1 writing secret that instantly upgrades your sentence variety.",
      teacherTip: "The person right after the comma MUST be the one doing the '-ing' action!",
      zhTip: "想呈分試作文拎高分，千祈唔好句句用 I / He 開頭！用 Verb-ing 開頭（例如 Hearing..., Seeing..., Realising...）寫即時反應超型，但逗號後面嘅主角一定要係做緊嗰個 -ing 動作嘅人！",
      structureBridge: {
        badgeText: "🌉 High-Band Starter Transformer",
        shortA: "Mum heard the loud scream.",
        shortB: "Mum rushed out of the kitchen immediately.",
        connector: "Hearing...",
        joined: "Hearing the loud scream, Mum rushed out of the kitchen immediately.",
        joinedParts: [
          { t: "Hearing the loud scream,", pos: "conn" },
          { t: "Mum", pos: "noun" },
          { t: "rushed out", pos: "verb" },
          { t: "of the kitchen", pos: "base" },
          { t: "immediately.", pos: "adj" }
        ],
        ruleNote: "Both actions are done by Mum! Start with 'Hearing...' and add a comma."
      },
      highlightWords: ["Hearing the loud scream", "Seeing the elderly lady", "Realising his mistake"],
      beforeAfter: {
        before: "I saw the elderly lady drop her shopping bag. I ran over to help her.",
        after: "Seeing the elderly lady drop her shopping bag, I hurried over to lend a helping hand.",
        tip: "Use 'Seeing...', 'Hearing...' or 'Realising...' to connect a trigger and an instant action."
      },
      examples: [
        { ctx: "School", s: "Realising he had left his workbook at home, Ken turned pale.", e: "Shows an instant emotional reaction." },
        { ctx: "Home", s: "Smelling the burnt toast, Dad dashed straight into the kitchen.", e: "Links a sensory clue directly to Dad's fast reaction." }
      ],
      misuse: {
        bad: "Hearing the loud crash, the glass vase lay broken on the floor.",
        why: "A glass vase cannot hear! The subject after the comma must be the person who heard the crash (e.g. 'we saw...').",
        zhTip: "花樽唔識聽聲！逗號後面嘅主語一定要係「聽到聲」嗰個人（例如 Hearing the loud crash, we saw...）。"
      },
      quiz: [
        {
          type: "mc",
          label: "Level 1 · Smart Starter",
          question: "Which sentence correctly upgrades: 'Amy heard the school bell. She packed her bag quickly.'?",
          options: [
            "Heard the school bell, Amy packed her bag quickly.",
            "Hearing the school bell, Amy packed her bag quickly.",
            "Hear the school bell, Amy packed her bag quickly."
          ],
          answer: 1,
          explain: "Use the '-ing' participle ('Hearing...') for an active action done by Amy!"
        },
        {
          type: "mc",
          label: "Level 2 · Chinglish Spotter",
          question: "Spot the ONLY sentence where the subject matches the '-ing' starter:",
          options: [
            "Walking into the room, the birthday cake looked delicious.",
            "Walking into the room, we spotted a delicious birthday cake.",
            "Walked into the room, we spotted a delicious birthday cake."
          ],
          answer: 1,
          explain: "A birthday cake cannot walk! 'We' did the walking, so 'we' must come right after the comma."
        },
        {
          type: "build",
          label: "Level 3 · Sentence Builder",
          prompt: "Build a Band-1 reaction sentence using a participle starter:",
          hint: "Order: -ing Starter (Purple) → Subject (Blue) → Vivid Verb (Red) → Adverb (Orange) → Detail (Grey)",
          answer: [
            { t: "Seeing the lost puppy,", pos: "conn" },
            { t: "the kind girl", pos: "noun" },
            { t: "knelt down", pos: "verb" },
            { t: "gently", pos: "adj" },
            { t: "to comfort it.", pos: "base" }
          ],
          explain: "Brilliant P6 writing! 'Seeing the lost puppy, the kind girl knelt down gently to comfort it.'"
        }
      ]
    }
  ],

  mod4: [
    {
      id: "m4-demo-1",
      module: "mod4",
      grade: 1,
      icon: "💡",
      title: "turn on / turn off (Not 'open the light'!)",
      speakTitle: "Turn on and turn off, never say open the light",
      preview: "turn on the light · turn off the fan",
      grammarType: "Everyday Phrasal Verbs",
      essaySlot: "Daily Life & Environment",
      formula: "Machines & Lights → turn on / turn off (NOT open / close!)",
      themes: ["environment", "helping"],
      erTags: ["chinglish_traps"],
      coreRule: "For lights, fans, TVs and taps, always use 'turn on / turn off' (or 'switch on / switch off') — never 'open / close'!",
      meaning: "Using natural phrasal verbs avoids classic Hong Kong Chinglish in both writing and cloze passages.",
      teacherTip: "We 'open' a door or book, but we 'turn on' a light or TV!",
      zhTip: "廣東話講「開燈／閂燈」，但英文千祈唔好直譯做 open/close the light！所有電器、燈同水喉都係用 turn on / turn off（或者 switch on / switch off）。",
      collocationLab: {
        badgeText: "🧪 Natural Phrasal Verb Lab",
        chinglish: "open the light / close the TV ❌",
        literalJoke: "Are you opening a light bulb with a screwdriver?! 🔧💡",
        options: [
          {
            phrase: "turn on",
            pos: "verb",
            meaning: "Make a light, fan, TV or tap start working",
            sample: "Please turn on the lamp before you read your storybook."
          },
          {
            phrase: "turn off",
            pos: "verb",
            meaning: "Stop a light, fan, TV or tap to save energy",
            sample: "We should always turn off the air-conditioner when leaving the room."
          }
        ]
      },
      highlightWords: ["turn on", "turn off", "turned off", "turned on"],
      beforeAfter: {
        before: "I close the light and the fan before I go out to save earth.",
        after: "I always turn off the lights and fans before going out to protect the environment.",
        tip: "'Turn off the lights' is an essential green habit phrase for HK environment compositions!"
      },
      examples: [
        { ctx: "School", s: "The monitor turned off all the classroom fans during recess.", e: "Natural Past Tense: 'turned off'." },
        { ctx: "Home", s: "Remember to turn off the tap while brushing your teeth!", e: "Works for water taps as well as electrical appliances." }
      ],
      misuse: {
        bad: "Please help me open the air-conditioner because it is hot.",
        why: "Say 'turn on the air-conditioner' or 'switch on the air-conditioner' — never 'open'!",
        zhTip: "開冷氣唔係 open the air-conditioner，記住要用 turn on 或 switch on！"
      },
      quiz: [
        {
          type: "mc",
          label: "Level 1 · Natural Phrase",
          question: "The classroom is empty now. We should ____ the lights to save electricity.",
          options: ["close", "turn off", "shut"],
          answer: 1,
          explain: "Use 'turn off' (or 'switch off') for lights and electrical appliances!"
        },
        {
          type: "mc",
          label: "Level 2 · Chinglish Spotter",
          question: "Spot the ONLY natural, mistake-free English sentence:",
          options: [
            "Dad opened the TV to watch the weather report.",
            "Dad turned on the TV to watch the weather report.",
            "Dad closed the tap after washing his hands."
          ],
          answer: 1,
          explain: "We 'turn on' a TV and 'turn off' a tap — never 'open' or 'close' them!"
        },
        {
          type: "build",
          label: "Level 3 · Sentence Builder",
          prompt: "Build a natural green-habit sentence:",
          hint: "Order: Subject (Blue) → Verb Phrase (Red) → Object (Grey) → Reason (Purple)",
          answer: [
            { t: "We", pos: "noun" },
            { t: "should turn off", pos: "verb" },
            { t: "the lights", pos: "base" },
            { t: "when we leave the classroom.", pos: "conn" }
          ],
          explain: "Awesome! 'We should turn off the lights when we leave the classroom.'"
        }
      ]
    },
    {
      id: "m4-demo-2",
      module: "mod4",
      grade: 5,
      icon: "😂",
      title: "burst into tears / burst into laughter",
      speakTitle: "Burst into tears and burst into laughter",
      preview: "burst into tears · burst into laughter",
      grammarType: "Vivid Collocations",
      essaySlot: "Emotional Climax",
      formula: "Subject + burst into + tears / laughter (Past tense is STILL 'burst'!)",
      themes: ["accident", "people_pets", "festivals"],
      erTags: ["always_very", "chinglish_traps", "tense_mixup"],
      coreRule: "Use 'burst into tears' (suddenly start crying) and 'burst into laughter' (suddenly laugh loudly) for instant drama!",
      meaning: "These natural British collocations replace dull 'cried loudly' and 'laughed very happily'.",
      teacherTip: "Watch the irregular verb! Past tense of 'burst' is STILL 'burst' — NEVER write 'bursted'!",
      zhTip: "寫「突然大喊」用 burst into tears，「突然哈哈大笑」用 burst into laughter。最易扣分位：burst 嘅過去式仲係 burst，千祈唔好加 -ed 寫成 bursted！",
      collocationLab: {
        badgeText: "🧪 Dramatic Emotion Collocations",
        chinglish: "bursted into cry / laughed very big sound ❌",
        literalJoke: "There is no word 'bursted' in English — 'burst' never changes! 💥",
        options: [
          {
            phrase: "burst into tears",
            pos: "verb",
            meaning: "Suddenly start crying heavily",
            sample: "Seeing her broken violin, Mia burst into tears."
          },
          {
            phrase: "burst into laughter",
            pos: "verb",
            meaning: "Suddenly laugh out loud together",
            sample: "Everyone in the hall burst into laughter at the funny magic trick."
          }
        ]
      },
      highlightWords: ["burst into tears", "burst into laughter"],
      beforeAfter: {
        before: "The little boy dropped his ice cream and cried very loudly.",
        after: "Watching his strawberry ice cream melt on the pavement, the little boy burst into tears.",
        tip: "Pair 'burst into tears' with a visual cause for maximum emotional impact."
      },
      examples: [
        { ctx: "School", s: "When Tim accidentally wore two different shoes, the whole class burst into laughter.", e: "Captures a sudden, lively classroom moment." },
        { ctx: "Home", s: "After scraping her knee badly, my little sister burst into tears.", e: "Much more vivid than 'cried loudly'." }
      ],
      misuse: {
        bad: "She bursted into crying when she lost her favourite teddy bear.",
        why: "Two errors! Past tense is 'burst' (not 'bursted'), and we say 'burst into tears' (not 'crying').",
        zhTip: "有兩個陷阱：第一，冇 bursted 呢個字（過去式都係 burst）；第二，固定配搭係 burst into tears，唔係 crying。"
      },
      quiz: [
        {
          type: "mc",
          label: "Level 1 · Vivid Collocation",
          question: "The clown tripped over his giant shoes and the audience ____.",
          options: ["burst into tears", "burst into laughter", "bursted into laugh"],
          answer: 1,
          explain: "The funny clown made everyone 'burst into laughter'!"
        },
        {
          type: "mc",
          label: "Level 2 · Chinglish Spotter",
          question: "Spot the ONLY mistake-free Past Tense sentence:",
          options: [
            "Yesterday, the lost child bursted into tears.",
            "Yesterday, the lost child burst into tears.",
            "Yesterday, the lost child burst into cry."
          ],
          answer: 1,
          explain: "'Burst' stays 'burst' in the Past Tense, and always pairs with 'tears' or 'laughter'!"
        },
        {
          type: "build",
          label: "Level 3 · Sentence Builder",
          prompt: "Build a vivid emotional sentence:",
          hint: "Order: Time/Trigger (Purple) → Subject (Blue) → Vivid Verb Phrase (Red) → Adverb (Orange)",
          answer: [
            { t: "When the dog sneezed on Dad's nose,", pos: "conn" },
            { t: "our whole family", pos: "noun" },
            { t: "burst into laughter", pos: "verb" },
            { t: "instantly.", pos: "adj" }
          ],
          explain: "Fantastic! 'When the dog sneezed on Dad's nose, our whole family burst into laughter instantly.'"
        }
      ]
    }
  ],

  mod5: [
    {
      id: "m5-demo-1",
      module: "mod5",
      grade: 3,
      icon: "💬",
      title: "Comma Inside Speech Marks",
      speakTitle: "Comma inside speech marks: Let's share our snacks, Amy said warmly",
      preview: "\"Let's share our snacks,\" Amy said warmly.",
      grammarType: "Dialogue Punctuation",
      essaySlot: "Story Dialogue",
      formula: "\"Spoken words,\" + speaker + verb. (Comma stays INSIDE!)",
      themes: ["picnic", "helping"],
      erTags: ["dialogue_punct"],
      coreRule: "When a statement ends before 'Amy said', replace the full stop with a COMMA inside the closing speech marks!",
      meaning: "Accurate dialogue punctuation prevents careless Language mark deductions in every story composition.",
      teacherTip: "Look at the closing quote: ,\" — comma FIRST, then speech mark!",
      zhTip: "寫故事人物對話最易扣分位：如果講完一句說話先寫 Amy said，句尾唔可以用句號，要改做逗號，而且逗號一定要放喺下引號「入面」（,\"）！",
      punctMagic: {
        intro: "Tap to compare Speaker After vs. Speaker First!",
        variants: [
          {
            label: "Speaker After",
            segments: [
              { t: "\"", hl: true },
              { t: "Let's share our snacks", hl: false },
              { t: ",\"", hl: true },
              { t: " Amy said warmly", hl: false },
              { t: ".", hl: true }
            ],
            mood: "The comma sits INSIDE the speech marks, and the full stop goes at the very end."
          },
          {
            label: "Speaker First",
            segments: [
              { t: "Amy said warmly", hl: false },
              { t: ", \"", hl: true },
              { t: "Let's share our snacks", hl: false },
              { t: ".\"", hl: true }
            ],
            mood: "Put a comma after 'warmly', start spoken words with a capital letter, and put the full stop inside."
          }
        ]
      },
      highlightPunct: ["\"", ",", "."],
      beforeAfter: {
        before: "\"Let's share our snacks\". Amy said.",
        after: "\"Let's share our snacks,\" Amy said warmly.",
        tip: "Never put a full stop outside the speech marks before 'Amy said' — use a comma inside!"
      },
      examples: [
        { ctx: "School", s: "\"You can borrow my ruler,\" Sam offered kindly.", e: "Comma inside quotes, full stop at the end." },
        { ctx: "Home", s: "Mum smiled and said, \"Dinner is ready.\"", e: "Speaker first: comma before opening speech mark, full stop inside." }
      ],
      misuse: {
        bad: "\"I forgot my lunchbox.\" Leo sighed.",
        why: "Do not use a full stop before 'Leo sighed' — change the full stop to a comma inside the speech marks!",
        zhTip: "喺 Leo sighed 前面唔可以用句號（.\")，一定要轉成逗號（,\")，因為全句去到 sighed 先至完結！"
      },
      quiz: [
        {
          type: "mc",
          label: "Level 1 · Dialogue Rule",
          question: "Where should the comma go in: \"It is a lovely day\" said Grandpa?",
          options: [
            "Outside the speech marks: \"It is a lovely day\", said Grandpa.",
            "Inside the speech marks: \"It is a lovely day,\" said Grandpa.",
            "No comma is needed at all."
          ],
          answer: 1,
          explain: "Always tuck the comma INSIDE the closing speech marks: ,\"!"
        },
        {
          type: "mc",
          label: "Level 2 · Chinglish Spotter",
          question: "Spot the ONLY sentence with 100% correct dialogue punctuation:",
          options: [
            "\"Thank you for helping me.\" the old lady said.",
            "\"Thank you for helping me,\" the old lady said gratefully.",
            "\"Thank you for helping me\", the old lady said."
          ],
          answer: 1,
          explain: "Comma inside the closing speech marks, and full stop at the end!"
        },
        {
          type: "punct",
          label: "Level 3 · Punctuation Fixer",
          prompt: "Tap each slot and fill in the missing dialogue punctuation:",
          hint: "Speech marks hug the spoken words, comma stays inside, full stop at the end!",
          parts: [null, "You can have my umbrella", null, null, " Maya offered kindly", null],
          answer: ["\"", ",", "\"", "."],
          palette: ["\"", ",", ".", "?", "!"],
          explain: "Spot on! \"You can have my umbrella,\" Maya offered kindly."
        }
      ]
    },
    {
      id: "m5-demo-2",
      module: "mod5",
      grade: 4,
      icon: "📣",
      title: "Exciting Dialogue: \"Watch out!\" + Vivid Verb",
      speakTitle: "Exciting dialogue: Watch out, Tom shouted anxiously",
      preview: "\"Watch out!\" Tom shouted anxiously.",
      grammarType: "Exclamation & Question Dialogue",
      essaySlot: "Action Climax",
      formula: "\"Spoken words!\" / \"Question?\" + Speaker + Vivid Verb + Adverb.",
      themes: ["accident", "helping"],
      erTags: ["dialogue_punct", "tense_mixup"],
      coreRule: "When spoken words end with '!' or '?', keep that mark INSIDE the speech marks — do NOT add an extra comma!",
      meaning: "Combining vivid dialogue punctuation with a strong verb and adverb ('shouted anxiously') brings your climax to life.",
      teacherTip: "Notice: after '!' or '?', start 'he / she' with a small letter ('he shouted'), unless it's a name like 'Tom'!",
      zhTip: "如果對話本身用感嘆號（!）或問號（?），直接放喺下引號入面就得，唔需要再加多餘逗號！另外記得後面如果接 he / she 要細楷（he shouted），人名（Tom）先要大楷。",
      punctMagic: {
        intro: "Tap to see how '!' and '?' work inside speech marks!",
        variants: [
          {
            label: "Exclamation (!)",
            segments: [
              { t: "\"", hl: true },
              { t: "Watch out", hl: false },
              { t: "!\"", hl: true },
              { t: " Tom shouted anxiously", hl: false },
              { t: ".", hl: true }
            ],
            mood: "Keep '!' inside the speech marks — no extra comma needed!"
          },
          {
            label: "Question (?)",
            segments: [
              { t: "\"", hl: true },
              { t: "Are you hurt", hl: false },
              { t: "?\"", hl: true },
              { t: " she asked worriedly", hl: false },
              { t: ".", hl: true }
            ],
            mood: "Keep '?' inside, and notice lowercase 's' in 'she asked'!"
          }
        ]
      },
      highlightPunct: ["\"", "!", "?", "."],
      beforeAfter: {
        before: "\"Watch out\"! Tom said.",
        after: "\"Watch out!\" Tom shouted anxiously.",
        tip: "Move '!' inside the speech marks and upgrade 'said' to 'shouted anxiously'."
      },
      examples: [
        { ctx: "School", s: "\"Hurry up!\" called the PE teacher cheerfully.", e: "'!' stays inside the quotes; 'called' starts with a small letter." },
        { ctx: "Home", s: "\"Where is my hamster?\" cried Ethan in panic.", e: "'?' stays inside the quotes, followed by a vivid verb." }
      ],
      misuse: {
        bad: "\"Are you okay?\", She asked.",
        why: "Two mistakes: never put a comma after '?', and use lowercase 'she' (not 'She')!",
        zhTip: "有兩個常見錯位：第一，問號後面唔使再加逗號；第二，呢度仲未完句，所以 she 一定要用細楷！"
      },
      quiz: [
        {
          type: "mc",
          label: "Level 1 · Punctuation Rule",
          question: "Which sentence uses '!' correctly in dialogue?",
          options: [
            "\"Stop right there!\", shouted the security guard.",
            "\"Stop right there!\" shouted the security guard.",
            "\"Stop right there\"! shouted the security guard."
          ],
          answer: 1,
          explain: "The exclamation mark sits inside the speech marks with NO extra comma!"
        },
        {
          type: "mc",
          label: "Level 2 · Chinglish Spotter",
          question: "Spot the ONLY mistake-free question dialogue:",
          options: [
            "\"Did you drop this wallet?\" he asked politely.",
            "\"Did you drop this wallet?\" He asked politely.",
            "\"Did you drop this wallet?\", he asked politely."
          ],
          answer: 0,
          explain: "Keep '?' inside, no extra comma, and lowercase 'he'!"
        },
        {
          type: "punct",
          label: "Level 3 · Punctuation Fixer",
          prompt: "Fill in the missing marks for this dramatic rescue line:",
          hint: "Put speech marks around 'Watch out!' — keep '!' inside and end with a full stop!",
          parts: [null, "Watch out", null, null, " Tom shouted anxiously", null],
          answer: ["\"", "!", "\"", "."],
          palette: ["\"", ",", ".", "?", "!"],
          explain: "Brilliant! \"Watch out!\" Tom shouted anxiously."
        }
      ]
    }
  ]
};
