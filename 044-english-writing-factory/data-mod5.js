/* =========================================================================
   English Writing Magic Factory — Unit 5: Dialogue & Punctuation (data-mod5.js)
   - 22 Complete HK Primary Lessons (P1:3, P2:3, P3:4, P4:4, P5:4, P6:4)
   - Punctuation Magic Switcher + Proofreading Spotter + Interactive Slot-Filler
   - 100% British English Spelling (full stop, speech marks, colour, Mum, centre)
   ========================================================================= */
window.ENG_WRITECRAFT_DATA = window.ENG_WRITECRAFT_DATA || {};
window.ENG_WRITECRAFT_DATA.mod5 = [
  {
    "id": "m5-1",
    "module": "mod5",
    "grade": 1,
    "icon": "🛑",
    "title": "Capital Letters & Full Stops",
    "speakTitle": "Capital letters and full stops: starting and ending every sentence cleanly",
    "preview": "Tom and I went to Hong Kong Park.",
    "grammarType": "Sentence Boundaries",
    "essaySlot": "Every Sentence Foundation",
    "formula": "CAPITAL at the start + CAPITAL for names & 'I' + FULL STOP (.) at the end!",
    "themes": [
      "picnic",
      "people_pets",
      "festivals"
    ],
    "erTags": [
      "dialogue_punct",
      "chinglish_traps"
    ],
    "coreRule": "Start every sentence with a CAPITAL letter, always capitalise 'I' and names of people or places, and finish with a full stop (.).",
    "meaning": "Clean capital letters and full stops stop run-on sentences and protect easy Language marks from Primary 1 upwards.",
    "teacherTip": "Remember: English uses a tiny solid dot (.) for a full stop — NEVER a hollow Chinese circle (。)!",
    "zhTip": "英文句尾係實心一點（. Full stop），千祈唔好畫成中文嘅空心圈（。）！另外每句第一個字、人名、地名、星期同埋「我（I）」永遠都要大楷！",
    "punctMagic": {
      "intro": "Tap to see how Capitals & Full Stops fix a messy sentence!",
      "variants": [
        {
          "label": "Messy Draft ❌",
          "segments": [
            {
              "t": "ben",
              "hl": true
            },
            {
              "t": " and ",
              "hl": false
            },
            {
              "t": "i",
              "hl": true
            },
            {
              "t": " fed a duck in ",
              "hl": false
            },
            {
              "t": "kowloon park",
              "hl": true
            }
          ],
          "mood": "Missing capital letters for 'Ben', 'I' and 'Kowloon Park' — and no full stop at the end!"
        },
        {
          "label": "Spotless Fix ✅",
          "segments": [
            {
              "t": "B",
              "hl": true
            },
            {
              "t": "en and ",
              "hl": false
            },
            {
              "t": "I",
              "hl": true
            },
            {
              "t": " fed a duck in ",
              "hl": false
            },
            {
              "t": "K",
              "hl": true
            },
            {
              "t": "owloon ",
              "hl": false
            },
            {
              "t": "P",
              "hl": true
            },
            {
              "t": "ark",
              "hl": false
            },
            {
              "t": ".",
              "hl": true
            }
          ],
          "mood": "Crystal clear! Every name, 'I', and the final full stop are in the right place."
        }
      ]
    },
    "highlightPunct": [
      "."
    ],
    "beforeAfter": {
      "before": "on sunday, amy and i visited ocean park",
      "after": "On Sunday, Amy and I visited Ocean Park.",
      "tip": "Always check Days (Sunday), Names (Amy), 'I', Places (Ocean Park) and the final full stop!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "Miss Chan praised Ben for his neat handwriting.",
        "e": "Capital 'Miss Chan', 'Ben' and a crisp full stop at the end."
      },
      {
        "ctx": "Home",
        "s": "My little sister and I baked warm butter biscuits on Saturday.",
        "e": "Capital 'My', 'I' and 'Saturday', ending cleanly with a full stop."
      }
    ],
    "misuse": {
      "bad": "Yesterday i went to the park, it was very sunny.",
      "why": "Two errors! Always capitalise 'I', and do NOT join two full sentences with only a comma — use a full stop ('. It was...')!",
      "zhTip": "記住兩點：第一，英文「我（I）」放喺句中都要大楷；第二，唔好用逗號將兩句完整句子黐埋，中間要落句號或者加 and！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Sentence Rule",
        "question": "Which word ALWAYS needs a capital letter even in the middle of a sentence?",
        "options": [
          "dog",
          "I",
          "park"
        ],
        "answer": 1,
        "explain": "The pronoun 'I' is ALWAYS written with a capital letter!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY sentence with spotless capitals and full stops:",
        "options": [
          "Last friday, leo and i went to Tai Po.",
          "Last Friday, Leo and I visited Victoria Park.",
          "Last Friday, Leo and I visited Victoria Park"
        ],
        "answer": 1,
        "explain": "'Last Friday', 'Leo', 'I', 'Victoria Park' and the final full stop are all accurate!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Fill in the missing full stops to split these two run-on sentences cleanly:",
        "hint": "Put a full stop at the end of Sentence 1 and Sentence 2!",
        "parts": [
          "Our class visited Hong Kong Park on Friday",
          null,
          " We saw colourful parrots there",
          null
        ],
        "answer": [
          ".",
          "."
        ],
        "palette": [
          ".",
          ",",
          "?",
          "!"
        ],
        "explain": "Spot on! 'Our class visited Hong Kong Park on Friday. We saw colourful parrots there.'"
      }
    ]
  },
  {
    "id": "m5-2",
    "module": "mod5",
    "grade": 1,
    "icon": "❓",
    "title": "Question Marks (?)",
    "speakTitle": "Question marks: ending every direct question clearly",
    "preview": "Where is my puppy? · Are you okay?",
    "grammarType": "End Punctuation",
    "essaySlot": "Questions & Story Dialogue",
    "formula": "Question Word (Who / What / Where / When / Why / How / Do / Are / Can) ... + ?",
    "themes": [
      "accident",
      "helping",
      "people_pets"
    ],
    "erTags": [
      "dialogue_punct"
    ],
    "coreRule": "Put a question mark (?) at the end of every sentence that asks something — never a full stop!",
    "meaning": "Question marks signal to the reader to raise their voice at the end and make story conversations lively.",
    "teacherTip": "Look at the first word! Sentences starting with 'Are you...', 'Can I...', 'Where is...' or 'Did you...' need a question mark (?).",
    "zhTip": "見到疑問詞（Who / What / Where / Why / How）或者助動詞開頭（Are you / Can I / Did you），句尾記住一定要落問號（?），唔好漏咗變句號！",
    "punctMagic": {
      "intro": "Tap to compare a Statement (.) with a Question (?)!",
      "variants": [
        {
          "label": "Statement (.)",
          "segments": [
            {
              "t": "You can share my umbrella",
              "hl": false
            },
            {
              "t": ".",
              "hl": true
            }
          ],
          "mood": "Telling a fact or offer ends with a calm full stop (.)."
        },
        {
          "label": "Question (?)",
          "segments": [
            {
              "t": "Can you share your umbrella with me",
              "hl": false
            },
            {
              "t": "?",
              "hl": true
            }
          ],
          "mood": "Asking politely starts with 'Can you...' and ends with a question mark (?)!"
        }
      ]
    },
    "highlightPunct": [
      "?"
    ],
    "beforeAfter": {
      "before": "Are you hurt. Do you need my help.",
      "after": "Are you hurt? May I lend you a helping hand?",
      "tip": "Asking a caring question in a helping story makes your character sound warm and polite!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "Excuse me, may I borrow your green highlighter?",
        "e": "Polite classroom question ending with '?'."
      },
      {
        "ctx": "Home",
        "s": "Have you seen my fluffy orange kitten anywhere?",
        "e": "Starts with 'Have you...' so it ends with '?'."
      }
    ],
    "misuse": {
      "bad": "I asked Mum what we were having for dinner?",
      "why": "Careful! That sentence is TELLING what I asked (indirect speech), NOT asking directly — end it with a full stop (.)!",
      "zhTip": "小心陷阱！I asked Mum what... 係「轉述」我問過媽媽（陳述句），唔係直接發問，所以句尾要用句號（.），唔好用問號！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Question Rule",
        "question": "Which sentence MUST end with a question mark (?)?",
        "options": [
          "The red bus is coming soon",
          "Where did you put your Octopus card",
          "I like eating sweet mangoes"
        ],
        "answer": 1,
        "explain": "It starts with the question word 'Where did you...' so it needs '?'!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY sentence with spotless end punctuation:",
        "options": [
          "Did you drop this blue wallet.",
          "I asked Tom where he lived?",
          "Would you like to sit in my seat?"
        ],
        "answer": 2,
        "explain": "A direct polite question ('Would you like...?') always ends with '?'!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Choose the right end marks for this quick question and answer:",
        "hint": "Sentence 1 asks a question (?); Sentence 2 gives a calm answer (.).",
        "parts": [
          "Excuse me, did you lose this shiny key",
          null,
          " Yes, thank you so much",
          null
        ],
        "answer": [
          "?",
          "."
        ],
        "palette": [
          "?",
          ".",
          ",",
          "!"
        ],
        "explain": "Spot on! 'Excuse me, did you lose this shiny key? Yes, thank you so much.'"
      }
    ]
  },
  {
    "id": "m5-3",
    "module": "mod5",
    "grade": 1,
    "icon": "❗",
    "title": "Exclamation Marks (!)",
    "speakTitle": "Exclamation marks: showing big feelings, surprise and urgent warnings",
    "preview": "Watch out! · What a giant rainbow!",
    "grammarType": "Expressive End Punctuation",
    "essaySlot": "Warnings, Joy & Surprise",
    "formula": "Big Emotion / Urgent Warning / 'What a...!' → End with ONE crisp '!'",
    "themes": [
      "accident",
      "festivals",
      "picnic"
    ],
    "erTags": [
      "dialogue_punct",
      "always_very"
    ],
    "coreRule": "Use an exclamation mark (!) to show sudden surprise, joyful excitement, or an urgent warning — and use ONLY ONE at a time!",
    "meaning": "A well-placed exclamation mark brings energy and feeling to your story without needing extra words.",
    "teacherTip": "Keep it classy! In school compositions, write ONE '!' (NEVER '!!!' or '?!').",
    "zhTip": "感嘆號（!）用嚟表達驚喜、興奮或者緊急警告（例如 Watch out! / What a lovely day!）。記住正式英文作文每次只用「一個」感嘆號，唔好連寫三個（!!!）！",
    "punctMagic": {
      "intro": "Tap to hear the difference between a calm full stop and an exciting '!'!",
      "variants": [
        {
          "label": "Calm (.)",
          "segments": [
            {
              "t": "Look at the fireworks",
              "hl": false
            },
            {
              "t": ".",
              "hl": true
            }
          ],
          "mood": "Sounds quiet and flat."
        },
        {
          "label": "Excited (!)",
          "segments": [
            {
              "t": "Look at those dazzling fireworks",
              "hl": false
            },
            {
              "t": "!",
              "hl": true
            }
          ],
          "mood": "Full of excitement and wonder — perfect for a festival night!"
        },
        {
          "label": "Urgent Warning (!)",
          "segments": [
            {
              "t": "Watch out for that puddle",
              "hl": false
            },
            {
              "t": "!",
              "hl": true
            }
          ],
          "mood": "Sharp, loud and urgent — warns someone right away!"
        }
      ]
    },
    "highlightPunct": [
      "!"
    ],
    "beforeAfter": {
      "before": "Watch out, a bike is coming!!!",
      "after": "Watch out! A speeding bicycle is coming!",
      "tip": "Use ONE crisp '!' after 'Watch out!' instead of messy '!!!'."
    },
    "examples": [
      {
        "ctx": "School",
        "s": "Hooray! Our class won the cleanest classroom award!",
        "e": "Shows bright celebration with crisp single '!' marks."
      },
      {
        "ctx": "Home",
        "s": "What a mouth-watering chocolate cake Grandma baked!",
        "e": "'What a...!' exclamations always finish with '!'."
      }
    ],
    "misuse": {
      "bad": "We won first prize!!!! I was so happy!!!",
      "why": "Too many exclamation marks look messy in exams! Use just ONE '!' where the excitement is strongest.",
      "zhTip": "英文作文唔可以寫四五個感嘆號（!!!!），好似漫畫咁唔夠正式——最激動嗰句放「一個 !」就最有力量！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Exclamation Rule",
        "question": "Which sentence best suits an exclamation mark (!)?",
        "options": [
          "I brushed my teeth at seven o'clock",
          "Stop! The traffic light has turned red",
          "My schoolbag is dark blue"
        ],
        "answer": 1,
        "explain": "An urgent safety warning ('Stop! The traffic light has turned red!') needs '!'!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY cleanly punctuated exam sentence:",
        "options": [
          "What a giant panda it is!!!!",
          "Look out! A cyclist is racing down the path!",
          "Yesterday, I ate noodles!"
        ],
        "answer": 1,
        "explain": "One crisp '!' after 'Look out!' and one at the end of the urgent warning!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Pick the right marks for this surprise moment:",
        "hint": "Put '!' after the excited cry 'Hooray' and at the end of 'What a...!'",
        "parts": [
          "Hooray",
          null,
          " What a bright rainbow across the sky",
          null
        ],
        "answer": [
          "!",
          "!"
        ],
        "palette": [
          "!",
          ".",
          "?",
          ","
        ],
        "explain": "Awesome! 'Hooray! What a bright rainbow across the sky!'"
      }
    ]
  },
  {
    "id": "m5-4",
    "module": "mod5",
    "grade": 2,
    "icon": "🧺",
    "title": "Commas in a List (A, B and C)",
    "speakTitle": "Commas in a list: separating items neatly with A, B and C",
    "preview": "apples, oranges and bananas",
    "grammarType": "List Commas",
    "essaySlot": "Picnic Snacks & Shopping Lists",
    "formula": "Item 1 , Item 2 , Item 3 + and + Last Item! (No comma right before 'and' in HK British style)",
    "themes": [
      "picnic",
      "festivals",
      "environment"
    ],
    "erTags": [
      "dialogue_punct",
      "chinglish_traps"
    ],
    "coreRule": "When listing three or more things, put a comma (,) between items and use 'and' before the last item — never repeat 'and... and... and...'!",
    "meaning": "Clean list commas make your picnic snacks, festival foods and recycling items effortless to read.",
    "teacherTip": "Remember: English uses a regular comma (,) for lists — NEVER the Chinese pause mark (、)!",
    "zhTip": "英文列舉三樣以上物品唔可以用中文頓號（、），亦唔好寫成 apples and oranges and bananas！正確係用逗號隔開，最後一樣前面先放 and（apples, oranges and bananas）。",
    "punctMagic": {
      "intro": "Tap to see how list commas clean up a clumsy 'and... and...' sentence!",
      "variants": [
        {
          "label": "Clumsy Draft ❌",
          "segments": [
            {
              "t": "We packed sandwiches ",
              "hl": false
            },
            {
              "t": "and",
              "hl": true
            },
            {
              "t": " grapes ",
              "hl": false
            },
            {
              "t": "and",
              "hl": true
            },
            {
              "t": " juice ",
              "hl": false
            },
            {
              "t": "and",
              "hl": true
            },
            {
              "t": " biscuits.",
              "hl": false
            }
          ],
          "mood": "Repeating 'and' three times sounds bumpy and repetitive!"
        },
        {
          "label": "Clean List ✅",
          "segments": [
            {
              "t": "We packed sandwiches",
              "hl": false
            },
            {
              "t": ",",
              "hl": true
            },
            {
              "t": " grapes",
              "hl": false
            },
            {
              "t": ",",
              "hl": true
            },
            {
              "t": " juice ",
              "hl": false
            },
            {
              "t": "and",
              "hl": true
            },
            {
              "t": " biscuits.",
              "hl": false
            }
          ],
          "mood": "Neat commas separate the items, with ONE 'and' before the last item!"
        }
      ]
    },
    "highlightPunct": [
      ","
    ],
    "beforeAfter": {
      "before": "We recycled paper and cans and plastic bottles.",
      "after": "We neatly recycled waste paper, aluminium cans and plastic bottles.",
      "tip": "Use the Rule of Three (A, B and C) to make descriptions sound rhythmic and rich!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "Leo packed his textbook, ruler, rubber and colour pencils into his schoolbag.",
        "e": "Crisp British English list ('rubber' and 'colour pencils') with commas + 'and'."
      },
      {
        "ctx": "Home",
        "s": "On Mid-Autumn night, we enjoyed mooncakes, pomelos, starfruit and hot tea.",
        "e": "Crisp 4-item festival list using commas + 'and'."
      }
    ],
    "misuse": {
      "bad": "Mum bought apples, pears, bananas, oranges.",
      "why": "Do not forget 'and' before the final item! Write: 'Mum bought apples, pears, bananas and oranges.'",
      "zhTip": "列舉清單最尾嗰樣嘢前面一定要加 and，唔可以全部都係逗號（apples, pears, bananas and oranges）！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · List Rule",
        "question": "Which sentence punctuates a 4-item picnic list cleanly?",
        "options": [
          "We brought wings, sushi, grapes, juice.",
          "We brought wings, sushi, grapes and juice.",
          "We brought wings and sushi and grapes and juice."
        ],
        "answer": 1,
        "explain": "Commas between the first items and ONE 'and' before the last item!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY mistake-free list sentence:",
        "options": [
          "Our puppy is fluffy, playful, loyal.",
          "In the zoo, we saw pandas, giraffes and playful monkeys.",
          "I like drawing, and painting, and singing."
        ],
        "answer": 1,
        "explain": "'Pandas, giraffes and playful monkeys' uses commas and 'and' cleanly!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Place the missing commas and full stop in this green recycling list:",
        "hint": "Put commas between the first items and a full stop at the end!",
        "parts": [
          "At school, we sort paper",
          null,
          " glass jars",
          null,
          " metal cans and plastic bottles",
          null
        ],
        "answer": [
          ",",
          ",",
          "."
        ],
        "palette": [
          ",",
          ".",
          "?",
          "!"
        ],
        "explain": "Spot on! 'At school, we sort paper, glass jars, metal cans and plastic bottles.'"
      }
    ]
  },
  {
    "id": "m5-5",
    "module": "mod5",
    "grade": 2,
    "icon": "✂️",
    "title": "Contractions with Apostrophe (don't, can't, I'm)",
    "speakTitle": "Contractions with an apostrophe: don't, can't, I'm and let's",
    "preview": "do not → don't · I am → I'm · let us → let's",
    "grammarType": "Apostrophe of Omission",
    "essaySlot": "Natural Story Dialogue",
    "formula": "Put the apostrophe (') EXACTLY where the missing letter(s) disappeared!",
    "themes": [
      "picnic",
      "helping",
      "accident"
    ],
    "erTags": [
      "dialogue_punct",
      "chinglish_traps"
    ],
    "coreRule": "When two words squeeze together in speech (like 'do not' → 'don't'), put an apostrophe (') in the exact spot where letters were dropped!",
    "meaning": "Natural contractions make story dialogues sound like real children talking — just place the apostrophe accurately!",
    "teacherTip": "Watch the trickiest one: 'do not' → 'don't' (the 'o' disappeared, so the apostrophe goes between 'n' and 't', NEVER 'do'nt')!",
    "zhTip": "縮寫撇號（'）一定要擺喺「唔見咗字母嘅位置」！例如 do not 變 don't（唔見咗 o，所以撇號喺 n 同 t 中間，唔係 do'nt）；寫人物對話用縮寫會好自然，但寫正式文章最好用完整字！",
    "punctMagic": {
      "intro": "Tap to see exactly where the apostrophe jumps in when letters vanish!",
      "variants": [
        {
          "label": "do not → don't",
          "segments": [
            {
              "t": "\"Please don",
              "hl": false
            },
            {
              "t": "'",
              "hl": true
            },
            {
              "t": "t run by the pool!\"",
              "hl": false
            }
          ],
          "mood": "The 'o' in 'not' vanished, so the apostrophe sits between 'n' and 't'."
        },
        {
          "label": "let us → let's",
          "segments": [
            {
              "t": "\"Let",
              "hl": false
            },
            {
              "t": "'",
              "hl": true
            },
            {
              "t": "s tidy up the park together!\"",
              "hl": false
            }
          ],
          "mood": "The 'u' in 'us' vanished, so the apostrophe sits between 't' and 's'."
        },
        {
          "label": "I am → I'm",
          "segments": [
            {
              "t": "\"I",
              "hl": false
            },
            {
              "t": "'",
              "hl": true
            },
            {
              "t": "m glad to lend a hand.\"",
              "hl": false
            }
          ],
          "mood": "The 'a' in 'am' vanished, so the apostrophe sits right after 'I'."
        }
      ]
    },
    "highlightPunct": [
      "'"
    ],
    "beforeAfter": {
      "before": "\"Lets help Grandma! She cant carry that heavy bag,\" Tom said.",
      "after": "\"Let's help Grandma! She can't carry that heavy bag,\" Tom said.",
      "tip": "Never forget the apostrophe in 'Let's', 'can't', 'don't' and 'didn't'!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "\"I'm sorry I forgot my ruler today,\" Leo whispered sheepishly.",
        "e": "'I'm' makes spoken dialogue sound warm and natural."
      },
      {
        "ctx": "Home",
        "s": "\"Don't forget to turn off the fan before leaving,\" Dad reminded us.",
        "e": "Apostrophe sits cleanly between 'n' and 't' in 'Don't'."
      }
    ],
    "misuse": {
      "bad": "I did'nt break the flower pot! / Lets go to the beach!",
      "why": "Check the missing letter! In 'did not', the 'o' is missing → 'didn't' (NOT 'did'nt'). And 'Let us' needs an apostrophe → 'Let's'!",
      "zhTip": "兩大常見錯位：didn't 嘅撇號係放喺 n 同 t 中間（唔係 did'nt），同埋「我哋一齊……」係 Let's（唔好漏撇號寫成 Lets）！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Missing Letter",
        "question": "Where does the apostrophe belong when we shorten 'was not'?",
        "options": [
          "was'nt",
          "wasn't",
          "wa'snt"
        ],
        "answer": 1,
        "explain": "The 'o' in 'not' is dropped, so the apostrophe goes between 'n' and 't': 'wasn't'!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY sentence with spotless apostrophes:",
        "options": [
          "Lets share our umbrella so we do'nt get wet!",
          "\"I'm sorry, I didn't see the wet floor!\" Ben cried.",
          "She ca'nt find her lost pencil case."
        ],
        "answer": 1,
        "explain": "'I'm' and 'didn't' both place the apostrophe right where the letter vanished!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Pop the missing apostrophes into these natural dialogue contractions:",
        "hint": "Check where the missing letters vanished in 'Let us' and 'do not'!",
        "parts": [
          "\"Let",
          null,
          "s pick up the litter so we don",
          null,
          "t pollute the beach!\" Amy called."
        ],
        "answer": [
          "'",
          "'"
        ],
        "palette": [
          "'",
          ",",
          ".",
          "\""
        ],
        "explain": "Spot on! '\"Let's pick up the litter so we don't pollute the beach!\" Amy called.'"
      }
    ]
  },
  {
    "id": "m5-6",
    "module": "mod5",
    "grade": 2,
    "icon": "🎒",
    "title": "Possessive Apostrophe (Singular: Tom's bag)",
    "speakTitle": "Possessive apostrophe for one owner: Tom's bag and Mum's smile",
    "preview": "Tom's bag · the puppy's tail · Grandma's scarf",
    "grammarType": "Possessive Apostrophe",
    "essaySlot": "Showing Ownership Clearly",
    "formula": "One Owner + 's + Thing Owned (e.g. Amy's lantern, the dog's bowl)",
    "themes": [
      "people_pets",
      "helping",
      "festivals"
    ],
    "erTags": [
      "dialogue_punct",
      "chinglish_traps"
    ],
    "coreRule": "To show that something belongs to ONE person or animal, add apostrophe + s ('s) to the owner's name!",
    "meaning": "Using 's smoothly ('Grandma's warm smile') sounds far more natural than clumsy 'the smile of Grandma'.",
    "teacherTip": "Remember: do NOT add an apostrophe to plain plurals! Two dogs = 'dogs' (NO apostrophe); one dog's tail = 'the dog's tail'!",
    "zhTip": "表示「某一個人或一隻動物嘅嘢」，喺主人個名後面加 's（例如 Tom's bag、the cat's fur）。記住普通眾數（two dogs / three apples）千祈唔可以亂加撇號！",
    "punctMagic": {
      "intro": "Tap to compare Ownership ('s) with a plain Plural (s)!",
      "variants": [
        {
          "label": "1 Owner ('s)",
          "segments": [
            {
              "t": "I found ",
              "hl": false
            },
            {
              "t": "Leo",
              "hl": false
            },
            {
              "t": "'s",
              "hl": true
            },
            {
              "t": " shiny blue water bottle.",
              "hl": false
            }
          ],
          "mood": "The bottle belongs to ONE boy (Leo) → add 's!"
        },
        {
          "label": "Animal Owner ('s)",
          "segments": [
            {
              "t": "The ",
              "hl": false
            },
            {
              "t": "puppy",
              "hl": false
            },
            {
              "t": "'s",
              "hl": true
            },
            {
              "t": " fluffy tail wagged joyfully.",
              "hl": false
            }
          ],
          "mood": "The tail belongs to ONE puppy → add 's!"
        },
        {
          "label": "Plain Plural (No ')",
          "segments": [
            {
              "t": "Two playful ",
              "hl": false
            },
            {
              "t": "puppies",
              "hl": true
            },
            {
              "t": " chased a red ball.",
              "hl": false
            }
          ],
          "mood": "Just more than one puppy (nothing is owned) → NO apostrophe!"
        }
      ]
    },
    "highlightPunct": [
      "'"
    ],
    "beforeAfter": {
      "before": "I carried the heavy bag of the elderly lady.",
      "after": "I politely carried the elderly lady's heavy shopping bag.",
      "tip": "Use 'the elderly lady's bag' instead of wordy 'the bag of the elderly lady'!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "Chloe returned Sam's lost Octopus card to the school office.",
        "e": "Shows clearly that the card belongs to Sam."
      },
      {
        "ctx": "Home",
        "s": "Mum's homemade dumplings always smell mouth-watering!",
        "e": "Natural, warm ownership with 'Mum's'."
      }
    ],
    "misuse": {
      "bad": "We ate many delicious apple's and mooncake's at Grandma house.",
      "why": "Backwards! Drop apostrophes on plurals ('apples', 'mooncakes'), and ADD 's for ownership ('Grandma's house')!",
      "zhTip": "唔好搞錯位置！眾數（apples / mooncakes）唔使撇號，但「婆婆屋企」要加 's（Grandma's house）！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Ownership Rule",
        "question": "How do we write 'the colourful lantern belonging to Amy'?",
        "options": [
          "Amys colourful lantern",
          "Amy's colourful lantern",
          "Amy colourful lantern's"
        ],
        "answer": 1,
        "explain": "Add 's directly to the owner ('Amy's')!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY sentence with spotless apostrophes:",
        "options": [
          "Ben bought three sweet mango's for Mum.",
          "The little kitten's paws were covered in mud.",
          "I helped pick up Grandpa dropped glasses."
        ],
        "answer": 1,
        "explain": "'The little kitten's paws' shows ownership cleanly (and no apostrophe on plural mangoes)!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Add the missing possessive apostrophes to show ownership:",
        "hint": "Both 'Grandpa' and 'puppy' own something in this sentence!",
        "parts": [
          "Grandpa",
          null,
          "s gentle hands stroked the little puppy",
          null,
          "s soft ears."
        ],
        "answer": [
          "'",
          "'"
        ],
        "palette": [
          "'",
          ",",
          ".",
          "\""
        ],
        "explain": "Spot on! 'Grandpa's gentle hands stroked the little puppy's soft ears.'"
      }
    ]
  },
  {
    "id": "m5-7",
    "module": "mod5",
    "grade": 3,
    "icon": "🤗",
    "title": "Speech Marks Hug the Spoken Words",
    "speakTitle": "Speech marks hug only the exact words spoken aloud",
    "preview": "\"Look at that huge dolphin!\" cheered Mia.",
    "grammarType": "Direct Speech Basics",
    "essaySlot": "Bringing Stories Alive",
    "formula": "\"Exact words spoken aloud\" + speaker tag (NEVER hug 'he said'!)",
    "themes": [
      "picnic",
      "festivals",
      "people_pets"
    ],
    "erTags": [
      "dialogue_punct"
    ],
    "coreRule": "Put opening (\") and closing (\") speech marks ONLY around the exact words that come out of a character's mouth — never around 'Tom said'!",
    "meaning": "Adding 1 or 2 short lines of direct speech instantly brings any 4-picture story to life.",
    "teacherTip": "Imagine a comic speech bubble! Everything INSIDE the speech bubble goes inside speech marks (\"...\"); everything outside does NOT!",
    "zhTip": "想像漫畫入面嘅「對話氣泡」：雙引號（\"...\"）只會攬住角色「親口講出口」嗰幾隻字，千祈唔好連 Tom said 都一齊攬入去，同埋記住有開引號就一定要有閂引號！",
    "punctMagic": {
      "intro": "Tap to see what belongs INSIDE the speech marks vs. OUTSIDE!",
      "variants": [
        {
          "label": "Right Hug ✅",
          "segments": [
            {
              "t": "\"",
              "hl": true
            },
            {
              "t": "Look at that giant panda!",
              "hl": false
            },
            {
              "t": "\"",
              "hl": true
            },
            {
              "t": " cheered Leo.",
              "hl": false
            }
          ],
          "mood": "Only the spoken words are hugged inside speech marks; 'cheered Leo.' stays outside!"
        },
        {
          "label": "Wrong Hug ❌",
          "segments": [
            {
              "t": "\"",
              "hl": true
            },
            {
              "t": "Look at that giant panda! cheered Leo.",
              "hl": false
            },
            {
              "t": "\"",
              "hl": true
            }
          ],
          "mood": "Oops! Leo did NOT say the words 'cheered Leo' aloud — keep that outside!"
        }
      ]
    },
    "highlightPunct": [
      "\"",
      "!",
      "."
    ],
    "beforeAfter": {
      "before": "\"This mango ice cream is delicious! said Emma.\"",
      "after": "\"This mango ice cream is delicious!\" exclaimed Emma.",
      "tip": "Close the speech marks right after the spoken words end, before 'exclaimed Emma'!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "\"Please line up quietly!\" reminded our class monitor.",
        "e": "Speech marks hug only the monitor's spoken words."
      },
      {
        "ctx": "Home",
        "s": "\"Happy Birthday, Grandpa!\" we all shouted cheerfully.",
        "e": "Only 'Happy Birthday, Grandpa!' came out of our mouths."
      }
    ],
    "misuse": {
      "bad": "\"What a shiny lantern! smiled my little sister.",
      "why": "Do not forget the CLOSING speech mark! Always check that speech marks come in pairs: \"...\"!",
      "zhTip": "雙引號一定要成雙成對出現！有開引號（\"）就一定要喺說話完結位放閂引號（\"）！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Speech Bubble Rule",
        "question": "Which words should be hugged inside speech marks in: Ben cheered, Let's fly our kite!?",
        "options": [
          "Ben cheered,",
          "Let's fly our kite!",
          "Ben cheered, Let's fly our kite!"
        ],
        "answer": 1,
        "explain": "Only the exact words Ben spoke aloud ('Let's fly our kite!') go inside speech marks!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY sentence where speech marks hug the exact spoken words:",
        "options": [
          "\"The sunset is breathtaking! whispered Mum.\"",
          "\"The sunset is breathtaking! whispered Mum.",
          "\"The sunset is breathtaking!\" whispered Mum."
        ],
        "answer": 2,
        "explain": "Opening and closing speech marks hug ONLY 'The sunset is breathtaking!'!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Place the opening and closing speech marks around the exact spoken words:",
        "hint": "Hug 'Look at those sparkling stars!' and end the whole sentence with a full stop!",
        "parts": [
          null,
          "Look at those sparkling stars!",
          null,
          " gasped Chloe",
          null
        ],
        "answer": [
          "\"",
          "\"",
          "."
        ],
        "palette": [
          "\"",
          ".",
          ",",
          "!",
          "?"
        ],
        "explain": "Spot on! '\"Look at those sparkling stars!\" gasped Chloe.'"
      }
    ]
  },
  {
    "id": "m5-8",
    "module": "mod5",
    "grade": 3,
    "icon": "💬",
    "title": "Comma Inside Speech Marks",
    "speakTitle": "Comma inside speech marks: Let's share our snacks, Amy said warmly",
    "preview": "\"Let's share our snacks,\" Amy said warmly.",
    "grammarType": "Dialogue Punctuation",
    "essaySlot": "Story Dialogue",
    "formula": "\"Spoken words,\" + speaker + verb. (Comma stays INSIDE!)",
    "themes": [
      "picnic",
      "helping"
    ],
    "erTags": [
      "dialogue_punct"
    ],
    "coreRule": "When a statement ends before 'Amy said', replace the full stop with a COMMA inside the closing speech marks!",
    "meaning": "Accurate dialogue punctuation prevents careless Language mark deductions in every story composition.",
    "teacherTip": "Look at the closing quote: ,\" — comma FIRST, then speech mark!",
    "zhTip": "寫故事人物對話最易扣分位：如果講完一句說話先寫 Amy said，句尾唔可以用句號，要改做逗號，而且逗號一定要放喺下引號「入面」（,\"）！",
    "punctMagic": {
      "intro": "Tap to compare Speaker After vs. Speaker First!",
      "variants": [
        {
          "label": "Speaker After",
          "segments": [
            {
              "t": "\"",
              "hl": true
            },
            {
              "t": "Let's share our snacks",
              "hl": false
            },
            {
              "t": ",\"",
              "hl": true
            },
            {
              "t": " Amy said warmly",
              "hl": false
            },
            {
              "t": ".",
              "hl": true
            }
          ],
          "mood": "The comma sits INSIDE the speech marks, and the full stop goes at the very end."
        },
        {
          "label": "Common Mistake ❌",
          "segments": [
            {
              "t": "\"",
              "hl": true
            },
            {
              "t": "Let's share our snacks",
              "hl": false
            },
            {
              "t": ".\"",
              "hl": true
            },
            {
              "t": " Amy said warmly.",
              "hl": false
            }
          ],
          "mood": "Oops! Never use a full stop before 'Amy said' — swap it for a comma inside!"
        }
      ]
    },
    "highlightPunct": [
      "\"",
      ",",
      "."
    ],
    "beforeAfter": {
      "before": "\"Let's share our snacks\". Amy said.",
      "after": "\"Let's share our snacks,\" Amy said warmly.",
      "tip": "Never put a full stop outside the speech marks before 'Amy said' — use a comma inside!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "\"You can borrow my ruler,\" Sam offered kindly.",
        "e": "Comma inside quotes, full stop at the end."
      },
      {
        "ctx": "Home",
        "s": "\"These egg tarts are still warm,\" Grandpa smiled.",
        "e": "Tuck the comma snugly inside the closing speech marks."
      }
    ],
    "misuse": {
      "bad": "\"I forgot my lunchbox.\" Leo sighed.",
      "why": "Do not use a full stop before 'Leo sighed' — change the full stop to a comma inside the speech marks!",
      "zhTip": "喺 Leo sighed 前面唔可以用句號（.\"），一定要轉成逗號（,\"），因為全句去到 sighed 先至完結！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Dialogue Rule",
        "question": "Where should the comma go in: \"It is a lovely day\" said Grandpa?",
        "options": [
          "Outside the speech marks: \"It is a lovely day\", said Grandpa.",
          "Inside the speech marks: \"It is a lovely day,\" said Grandpa.",
          "No comma is needed at all."
        ],
        "answer": 1,
        "explain": "Always tuck the comma INSIDE the closing speech marks: ,\"!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY sentence with 100% correct dialogue punctuation:",
        "options": [
          "\"Thank you for helping me.\" the old lady said.",
          "\"Thank you for helping me,\" the elderly lady said gratefully.",
          "\"Thank you for helping me\", the old lady said."
        ],
        "answer": 1,
        "explain": "Comma inside the closing speech marks, and full stop at the end!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Tap each slot and fill in the missing dialogue punctuation:",
        "hint": "Speech marks hug the spoken words, comma stays inside, full stop at the end!",
        "parts": [
          null,
          "You can have my umbrella",
          null,
          null,
          " Maya offered kindly",
          null
        ],
        "answer": [
          "\"",
          ",",
          "\"",
          "."
        ],
        "palette": [
          "\"",
          ",",
          ".",
          "?",
          "!"
        ],
        "explain": "Spot on! '\"You can have my umbrella,\" Maya offered kindly.'"
      }
    ]
  },
  {
    "id": "m5-9",
    "module": "mod5",
    "grade": 3,
    "icon": "👉",
    "title": "Speaker First Dialogue",
    "speakTitle": "Speaker first dialogue: Mum smiled and said, Dinner is ready",
    "preview": "Mum smiled and said, \"Dinner is ready.\"",
    "grammarType": "Dialogue Punctuation",
    "essaySlot": "Varied Story Dialogue",
    "formula": "Speaker + Verb , + \"CAPITAL spoken words.\" (Comma BEFORE quote, full stop INSIDE!)",
    "themes": [
      "festivals",
      "helping",
      "people_pets"
    ],
    "erTags": [
      "dialogue_punct",
      "chinglish_traps"
    ],
    "coreRule": "When the speaker comes FIRST, put a comma (,) right after the speech verb, start the spoken words with a CAPITAL letter, and keep the full stop INSIDE the closing quotes!",
    "meaning": "Mixing Speaker-First and Speaker-After dialogues keeps your story rhythm fresh and prevents boring repetition.",
    "teacherTip": "Remember: English uses a COMMA (,) before direct speech ('Mum said, \"...\"') — NOT a Chinese colon (：)!",
    "zhTip": "中英文對話標點最大分別：中文用冒號（媽媽說：「開飯喇。」），但英文講者放前面時係用「逗號」（Mum said, \"Dinner is ready.\"），說話開頭要大楷，句尾標點記得擺喺引號入面！",
    "punctMagic": {
      "intro": "Tap to spot all 4 checkpoints of Speaker-First dialogue!",
      "variants": [
        {
          "label": "Statement",
          "segments": [
            {
              "t": "Mum smiled and said",
              "hl": false
            },
            {
              "t": ", \"",
              "hl": true
            },
            {
              "t": "D",
              "hl": true
            },
            {
              "t": "inner is ready",
              "hl": false
            },
            {
              "t": ".\"",
              "hl": true
            }
          ],
          "mood": "Comma after 'said' → opening quote → Capital 'D' → full stop INSIDE closing quote!"
        },
        {
          "label": "Question",
          "segments": [
            {
              "t": "The policeman asked kindly",
              "hl": false
            },
            {
              "t": ", \"",
              "hl": true
            },
            {
              "t": "W",
              "hl": true
            },
            {
              "t": "here do you live",
              "hl": false
            },
            {
              "t": "?\"",
              "hl": true
            }
          ],
          "mood": "Comma after 'kindly' → Capital 'W' → question mark INSIDE closing quote!"
        }
      ]
    },
    "highlightPunct": [
      "\"",
      ",",
      ".",
      "?"
    ],
    "beforeAfter": {
      "before": "Miss Lee said: \"please turn off the lights\".",
      "after": "Miss Lee reminded us, \"Please turn off the lights.\"",
      "tip": "Swap the colon (:) for a comma (,), capitalise 'Please', and tuck the full stop inside!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "Miss Wong announced cheerfully, \"Our school picnic is next Friday!\"",
        "e": "Comma after 'cheerfully', capital 'Our', exclamation mark inside quotes."
      },
      {
        "ctx": "Home",
        "s": "Grandpa chuckled and replied, \"Egg tarts taste best while they are warm.\"",
        "e": "Smooth speaker-first dialogue with vivid verb 'chuckled'."
      }
    ],
    "misuse": {
      "bad": "Dad said, \"we should recycle these plastic bottles\".",
      "why": "Two fixes! Start spoken words with a CAPITAL ('We'), and tuck the full stop INSIDE the speech marks ('.\"')!",
      "zhTip": "兩個最易失分位：第一，引號入面第一隻英文字一定要大楷（We）；第二，句號要擺喺下引號「入面」（.\"）！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Speaker First Rule",
        "question": "Which punctuation mark goes right after 'whispered' in: Ben whispered ___ \"Look at the squirrel!\"?",
        "options": [
          "a full stop (.)",
          "a comma (,)",
          "a question mark (?)"
        ],
        "answer": 1,
        "explain": "Always put a comma (,) between the speaker tag and the opening speech mark!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY 100% accurately punctuated Speaker-First dialogue:",
        "options": [
          "Amy replied, \"i will help you carry the books.\"",
          "Amy replied, \"I will help you carry the books\".",
          "Amy replied, \"I will help you carry the books.\""
        ],
        "answer": 2,
        "explain": "Comma after 'replied', capital 'I', and full stop tucked INSIDE the closing quotes!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Fill in the missing marks for this Speaker-First dialogue:",
        "hint": "Comma after 'warmly', opening quote, full stop INSIDE, closing quote!",
        "parts": [
          "Grandma smiled warmly",
          null,
          " ",
          null,
          "Thank you for visiting me",
          null,
          null
        ],
        "answer": [
          ",",
          "\"",
          ".",
          "\""
        ],
        "palette": [
          ",",
          "\"",
          ".",
          "?",
          "!"
        ],
        "explain": "Spotless! 'Grandma smiled warmly, \"Thank you for visiting me.\"'"
      }
    ]
  },
  {
    "id": "m5-10",
    "module": "mod5",
    "grade": 3,
    "icon": "📌",
    "title": "Commas After Time & Sequence Starters",
    "speakTitle": "Commas after time and sequence starters: Yesterday morning, First, Finally",
    "preview": "Yesterday morning, ... · First, ... · All of a sudden, ...",
    "grammarType": "Introductory Commas",
    "essaySlot": "Clean Paragraph Openings",
    "formula": "Time / Sequence Starter + , (Pause Comma!) + Main Sentence",
    "themes": [
      "picnic",
      "festivals",
      "accident"
    ],
    "erTags": [
      "dialogue_punct",
      "always_i"
    ],
    "coreRule": "Whenever you start a sentence with a Time phrase ('Yesterday morning,') or Sequence word ('First,', 'Finally,', 'Suddenly,'), place a comma right after it!",
    "meaning": "Introductory commas give your reader a clear breathing pause and keep your sentence structure easy to follow.",
    "teacherTip": "Read the sentence aloud — wherever your voice takes a tiny pause after the opening phrase, drop a comma!",
    "zhTip": "只要句子開頭用咗時間詞（Last Sunday, / Early that morning,）或者次序詞（First, / Next, / Suddenly, / Finally,），後面記住要加一個「換氣逗號」，讀落去先至清晰流暢！",
    "punctMagic": {
      "intro": "Tap to see how the pause comma makes opening phrases crystal clear!",
      "variants": [
        {
          "label": "Time Starter",
          "segments": [
            {
              "t": "Last Saturday morning",
              "hl": false
            },
            {
              "t": ",",
              "hl": true
            },
            {
              "t": " our whole class visited Tai Po Waterfront Park.",
              "hl": false
            }
          ],
          "mood": "The comma marks a clear pause after the opening Time phrase."
        },
        {
          "label": "Sequence Starter",
          "segments": [
            {
              "t": "Finally",
              "hl": false
            },
            {
              "t": ",",
              "hl": true
            },
            {
              "t": " we tidied up our picnic spot neatly.",
              "hl": false
            }
          ],
          "mood": "'First,', 'Next,', 'After that,' and 'Finally,' ALWAYS take a comma!"
        },
        {
          "label": "Drama Starter",
          "segments": [
            {
              "t": "All of a sudden",
              "hl": false
            },
            {
              "t": ",",
              "hl": true
            },
            {
              "t": " thunder rumbled across the sky!",
              "hl": false
            }
          ],
          "mood": "The brief pause builds suspense right before the thunder!"
        }
      ]
    },
    "highlightPunct": [
      ","
    ],
    "beforeAfter": {
      "before": "Yesterday afternoon suddenly dark clouds covered the sky.",
      "after": "Yesterday afternoon, dark clouds suddenly covered the bright sky.",
      "tip": "One clean comma after 'Yesterday afternoon,' makes the opening effortless to read!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "At recess, Jayden helped a Primary 1 pupil tie his loose shoelaces.",
        "e": "Short time starter ('At recess,') + clean comma."
      },
      {
        "ctx": "Home",
        "s": "After dinner, we strolled to Victoria Park with our glowing rabbit lanterns.",
        "e": "Pause comma separates 'After dinner' cleanly from 'we strolled'."
      }
    ],
    "misuse": {
      "bad": "Last Sunday my family, went to Stanley Beach.",
      "why": "Put the comma RIGHT AFTER the starter ('Last Sunday,') — NEVER split the subject ('my family') from its verb ('went')!",
      "zhTip": "逗號要放喺時間詞後面（Last Sunday,），千祈唔好擺喺主角（my family）同動詞（went）中間，會斬斷句子！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Pause Comma",
        "question": "Where does the comma belong in: On Mid-Autumn night our family shared mooncakes?",
        "options": [
          "On Mid-Autumn night, our family shared mooncakes.",
          "On Mid-Autumn night our family, shared mooncakes.",
          "On, Mid-Autumn night our family shared mooncakes."
        ],
        "answer": 0,
        "explain": "Place the comma right at the end of the opening time phrase: 'On Mid-Autumn night,'!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY cleanly punctuated sentence:",
        "options": [
          "First we, washed our hands before lunch.",
          "Before long, the lost puppy wagged its tail joyfully.",
          "Yesterday, morning it rained heavily."
        ],
        "answer": 1,
        "explain": "'Before long,' keeps the whole introductory phrase together before the comma!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Place the missing introductory commas and final full stop:",
        "hint": "Pause after 'Last Friday,' and 'Suddenly,' — finish with a full stop!",
        "parts": [
          "Last Friday",
          null,
          " we hiked up Lion Rock. Suddenly",
          null,
          " a cheeky monkey leapt across the path",
          null
        ],
        "answer": [
          ",",
          ",",
          "."
        ],
        "palette": [
          ",",
          ".",
          "?",
          "!"
        ],
        "explain": "Spot on! 'Last Friday, we hiked up Lion Rock. Suddenly, a cheeky monkey leapt across the path.'"
      }
    ]
  },
  {
    "id": "m5-11",
    "module": "mod5",
    "grade": 4,
    "icon": "📣",
    "title": "Exciting Dialogue: \"Watch out!\" + Vivid Verb",
    "speakTitle": "Exciting dialogue: Watch out, Tom shouted anxiously",
    "preview": "\"Watch out!\" Tom shouted anxiously.",
    "grammarType": "Exclamation & Question Dialogue",
    "essaySlot": "Action Climax",
    "formula": "\"Spoken words!\" / \"Question?\" + Speaker + Vivid Verb + Adverb. (NO extra comma!)",
    "themes": [
      "accident",
      "helping"
    ],
    "erTags": [
      "dialogue_punct",
      "tense_mixup"
    ],
    "coreRule": "When spoken words end with '!' or '?', keep that mark INSIDE the speech marks — do NOT add an extra comma!",
    "meaning": "Combining vivid dialogue punctuation with a strong verb and adverb ('shouted anxiously') brings your climax to life.",
    "teacherTip": "Look closely: '\"Watch out!\" Tom shouted.' — the '!' replaces the comma completely!",
    "zhTip": "如果對話本身用感嘆號（!）或問號（?），直接放喺下引號入面就得，絕對唔需要再加多餘逗號（千祈唔好寫 \"Watch out!\",）！",
    "punctMagic": {
      "intro": "Tap to see how '!' and '?' work cleanly inside speech marks!",
      "variants": [
        {
          "label": "Exclamation (!)",
          "segments": [
            {
              "t": "\"",
              "hl": true
            },
            {
              "t": "Watch out",
              "hl": false
            },
            {
              "t": "!\"",
              "hl": true
            },
            {
              "t": " Tom shouted anxiously",
              "hl": false
            },
            {
              "t": ".",
              "hl": true
            }
          ],
          "mood": "Keep '!' inside the speech marks — no extra comma needed!"
        },
        {
          "label": "Question (?)",
          "segments": [
            {
              "t": "\"",
              "hl": true
            },
            {
              "t": "Are you hurt",
              "hl": false
            },
            {
              "t": "?\"",
              "hl": true
            },
            {
              "t": " Maya asked worriedly",
              "hl": false
            },
            {
              "t": ".",
              "hl": true
            }
          ],
          "mood": "Keep '?' inside the speech marks — again, NO extra comma!"
        }
      ]
    },
    "highlightPunct": [
      "\"",
      "!",
      "?",
      "."
    ],
    "beforeAfter": {
      "before": "\"Watch out\"! Tom said.",
      "after": "\"Watch out!\" Tom shouted anxiously.",
      "tip": "Move '!' inside the speech marks and upgrade 'said' to 'shouted anxiously'."
    },
    "examples": [
      {
        "ctx": "School",
        "s": "\"Hurry up!\" called the PE teacher cheerfully.",
        "e": "'!' stays inside the quotes; no extra comma."
      },
      {
        "ctx": "Home",
        "s": "\"Where is my hamster?\" cried Ethan in panic.",
        "e": "'?' stays inside the quotes, followed by a vivid verb."
      }
    ],
    "misuse": {
      "bad": "\"Are you okay?\", Amy asked.",
      "why": "NEVER put a comma after '?' or '!' in dialogue! Remove the comma: '\"Are you okay?\" Amy asked.'",
      "zhTip": "問號（?）同感嘆號（!）後面千祈唔可以再加逗號（?\", 係錯嘅），直接接 Amy asked 就啱晒！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Punctuation Rule",
        "question": "Which sentence uses '!' correctly in dialogue?",
        "options": [
          "\"Stop right there!\", shouted the security guard.",
          "\"Stop right there!\" shouted the security guard.",
          "\"Stop right there\"! shouted the security guard."
        ],
        "answer": 1,
        "explain": "The exclamation mark sits inside the speech marks with NO extra comma!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY mistake-free question dialogue:",
        "options": [
          "\"Did you drop this wallet?\" Leo asked politely.",
          "\"Did you drop this wallet\"? Leo asked politely.",
          "\"Did you drop this wallet?\", Leo asked politely."
        ],
        "answer": 0,
        "explain": "Keep '?' inside the quotes with NO extra comma!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Fill in the missing marks for this dramatic rescue line:",
        "hint": "Put speech marks around 'Watch out!' — keep '!' inside and end with a full stop!",
        "parts": [
          null,
          "Watch out",
          null,
          null,
          " Tom shouted anxiously",
          null
        ],
        "answer": [
          "\"",
          "!",
          "\"",
          "."
        ],
        "palette": [
          "\"",
          ",",
          ".",
          "?",
          "!"
        ],
        "explain": "Brilliant! '\"Watch out!\" Tom shouted anxiously.'"
      }
    ]
  },
  {
    "id": "m5-12",
    "module": "mod5",
    "grade": 4,
    "icon": "🔡",
    "title": "Lowercase Tags After '!' & '?'",
    "speakTitle": "Lowercase speaker tags after exclamation marks and question marks",
    "preview": "\"Are you okay?\" he asked.  (NOT 'He asked'!)",
    "grammarType": "Dialogue Capitalisation",
    "essaySlot": "Zero-Error Dialogue",
    "formula": "\"Question?\" / \"Warning!\" + small letter 'he / she / they / the boy' (Unless it's a name like Tom!)",
    "themes": [
      "accident",
      "helping",
      "people_pets"
    ],
    "erTags": [
      "dialogue_punct"
    ],
    "coreRule": "Even after '!' or '?' inside speech marks, the sentence has NOT ended yet — so start 'he / she / they / the lady' with a SMALL letter!",
    "meaning": "This tiny capitalisation trick is one of the most frequent hidden deductions in P4–P6 Hong Kong exams.",
    "teacherTip": "Only capitalise the word after closing quotes if it is 'I' or a proper name (e.g. 'Tom', 'Mum', 'Miss Chan')!",
    "zhTip": "極易被扣分嘅隱形細節：對話入面就算用咗問號（?）或感嘆號（!），全句其實仲未完結，所以後面嘅 he / she / the boy 一定要用「細楷」（例如 \"Are you hurt?\" she asked.），除非係人名（Amy / Mum）或者 I 先大楷！",
    "punctMagic": {
      "intro": "Tap to see why 'she' stays lowercase after '?' and '!'!",
      "variants": [
        {
          "label": "Pronoun Tag (Small)",
          "segments": [
            {
              "t": "\"Are you hurt?\" ",
              "hl": false
            },
            {
              "t": "s",
              "hl": true
            },
            {
              "t": "he asked worriedly.",
              "hl": false
            }
          ],
          "mood": "Lowercase 's' in 'she' — because it's still part of the SAME sentence!"
        },
        {
          "label": "Common Noun (Small)",
          "segments": [
            {
              "t": "\"Hold on tight!\" ",
              "hl": false
            },
            {
              "t": "t",
              "hl": true
            },
            {
              "t": "he lifeguard called.",
              "hl": false
            }
          ],
          "mood": "Lowercase 't' in 'the lifeguard'!"
        },
        {
          "label": "Proper Name (Capital)",
          "segments": [
            {
              "t": "\"Hold on tight!\" ",
              "hl": false
            },
            {
              "t": "M",
              "hl": true
            },
            {
              "t": "um called anxiously.",
              "hl": false
            }
          ],
          "mood": "Capital 'M' ONLY because 'Mum' is used as a name!"
        }
      ]
    },
    "highlightPunct": [
      "\"",
      "?",
      "!",
      "."
    ],
    "beforeAfter": {
      "before": "\"Did you see my puppy?\" He cried. \"Look over there!\" The girl pointed.",
      "after": "\"Did you see my puppy?\" he cried. \"Look over there!\" the girl shouted, pointing to the bushes.",
      "tip": "Check every word right after ?\" or !\" — if it's 'he / she / the', make it lowercase!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "\"Who left this umbrella behind?\" asked the prefect politely.",
        "e": "Lowercase 'asked' right after '?'."
      },
      {
        "ctx": "Home",
        "s": "\"What a dreadful mess!\" groaned my brother.",
        "e": "Lowercase 'groaned' right after '!'."
      }
    ],
    "misuse": {
      "bad": "\"Can I help you?\" She asked warmly.",
      "why": "Do NOT capitalise 'she' after a question mark in a dialogue tag! Write lowercase 'she asked warmly.'",
      "zhTip": "記住唔好見親問號就自動寫大楷！呢度係同一句入面嘅對話提示語，所以一定要寫細楷 she asked warmly。"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Tag Capitalisation",
        "question": "Which dialogue sentence uses capitalisation 100% accurately?",
        "options": [
          "\"Stop!\" He shouted loudly.",
          "\"Stop!\" he shouted urgently.",
          "\"Stop!\" He Shouted urgently."
        ],
        "answer": 1,
        "explain": "Use lowercase 'he' after '!\"' because the sentence finishes at 'urgently.'!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY mistake-free dialogue sentence:",
        "options": [
          "\"Where is the MTR exit?\" Asked the tourist.",
          "\"Are you feeling better now?\" she asked gently.",
          "\"What a lovely surprise!\" The grandma beamed."
        ],
        "answer": 1,
        "explain": "Lowercase 'she asked gently.' is 100% accurate!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Complete the punctuation around this polite question (notice lowercase 'he'!):",
        "hint": "Hug 'May I carry that for you?' with speech marks and finish with a full stop!",
        "parts": [
          null,
          "May I carry that for you",
          null,
          null,
          " he offered politely",
          null
        ],
        "answer": [
          "\"",
          "?",
          "\"",
          "."
        ],
        "palette": [
          "\"",
          "?",
          "!",
          ",",
          "."
        ],
        "explain": "Spotless! '\"May I carry that for you?\" he offered politely.'"
      }
    ]
  },
  {
    "id": "m5-13",
    "module": "mod5",
    "grade": 4,
    "icon": "👯",
    "title": "Plural Possessive Apostrophes (boys' / children's)",
    "speakTitle": "Plural possessive apostrophes: the boys' bags and the children's toys",
    "preview": "the boys' bags · my parents' smiles · the children's lanterns",
    "grammarType": "Plural Possessive Apostrophe",
    "essaySlot": "Group & Family Descriptions",
    "formula": "Plural ending in -s → add ' AFTER s (boys')  |  Irregular plural (no -s) → add 's (children's)!",
    "themes": [
      "picnic",
      "festivals",
      "people_pets"
    ],
    "erTags": [
      "dialogue_punct",
      "chinglish_traps"
    ],
    "coreRule": "When MORE THAN ONE owner ends in '-s' (like 'parents' or 'boys'), put the apostrophe AFTER the 's' (parents'). For irregular plurals like 'children' or 'people', add 's (children's)!",
    "meaning": "Plural apostrophes are a classic HK P4–P6 Proofreading and Grammar test question.",
    "teacherTip": "Quick test: ask 'Who owns it?' ONE boy → boy's. TWO boys → boys'. TWO children → children's!",
    "zhTip": "眾數所有格超易記法則：先睇個眾數名詞尾有冇 s——有 s（boys / parents）就將撇號擺喺 s 後面（boys' / parents'）；冇 s 嘅不規則眾數（children / people / men）就照加 's（children's）！",
    "punctMagic": {
      "intro": "Tap to compare 1 owner vs. Plural (-s') vs. Irregular Plural ('s)!",
      "variants": [
        {
          "label": "1 Boy (boy's)",
          "segments": [
            {
              "t": "The ",
              "hl": false
            },
            {
              "t": "boy",
              "hl": false
            },
            {
              "t": "'s",
              "hl": true
            },
            {
              "t": " bicycle was shiny.",
              "hl": false
            }
          ],
          "mood": "ONE boy owns one bicycle → apostrophe BEFORE 's'."
        },
        {
          "label": "2+ Boys (boys')",
          "segments": [
            {
              "t": "The ",
              "hl": false
            },
            {
              "t": "boys",
              "hl": false
            },
            {
              "t": "'",
              "hl": true
            },
            {
              "t": " bicycles were lined up neatly.",
              "hl": false
            }
          ],
          "mood": "SEVERAL boys own the bicycles → apostrophe AFTER 's'!"
        },
        {
          "label": "Children (children's)",
          "segments": [
            {
              "t": "The ",
              "hl": false
            },
            {
              "t": "children",
              "hl": false
            },
            {
              "t": "'s",
              "hl": true
            },
            {
              "t": " glowing lanterns lit up the park.",
              "hl": false
            }
          ],
          "mood": "'Children' is already plural without '-s' → add 's!"
        }
      ]
    },
    "highlightPunct": [
      "'"
    ],
    "beforeAfter": {
      "before": "The childrens eyes sparkled at my parent's anniversary party.",
      "after": "The children's eyes sparkled at my parents' anniversary party.",
      "tip": "'Parents' (Mum + Dad = 2 people) takes parents' — apostrophe AFTER 's'!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "Our teachers' encouraging words boosted the whole class's confidence.",
        "e": "Several teachers → 'teachers'' (apostrophe after 's')."
      },
      {
        "ctx": "Home",
        "s": "I always listen carefully to my parents' wise advice.",
        "e": "Both Mum and Dad → 'my parents' advice'."
      }
    ],
    "misuse": {
      "bad": "The childrens' laughter echoed across the girls's changing room.",
      "why": "Two errors! 'Children' has no 's' → 'children's' (NOT 'childrens''). 'Girls' ends in 's' → 'girls'' (NOT 'girls's')!",
      "zhTip": "記住：唔存在 childrens'（正確係 children's），亦唔好寫 girls's（眾數 s 後面只需加撇號：girls'）！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Plural Owner",
        "question": "Both Mum and Dad were smiling brightly. How do we write 'the smiles of my parents'?",
        "options": [
          "my parent's smiles",
          "my parents' smiles",
          "my parents's smiles"
        ],
        "answer": 1,
        "explain": "'Parents' is plural ending in '-s', so place the apostrophe AFTER the 's': 'my parents' smiles'!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY sentence with spotless plural apostrophes:",
        "options": [
          "The childrens' toys were tidied up neatly.",
          "The pupils' eco-posters decorated the school hall.",
          "My grandparent's flat is in Sha Tin (both Grandma and Grandpa live there)."
        ],
        "answer": 1,
        "explain": "'The pupils' eco-posters' puts the apostrophe right after plural 'pupils'!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Place the apostrophes in the exact spots for 'parents' (plural) and 'children' (irregular plural):",
        "hint": "After 's' for 'parents', and before 's' for 'children'!",
        "parts": [
          "My parents",
          null,
          " cheers filled the hall as the children",
          null,
          "s choir sang beautifully."
        ],
        "answer": [
          "'",
          "'"
        ],
        "palette": [
          "'",
          ",",
          ".",
          "\""
        ],
        "explain": "Spotless! 'My parents' cheers filled the hall as the children's choir sang beautifully.'"
      }
    ]
  },
  {
    "id": "m5-14",
    "module": "mod5",
    "grade": 4,
    "icon": "🐾",
    "title": "It's vs. Its (The #1 Apostrophe Trap!)",
    "speakTitle": "It's versus its: the number one apostrophe trap",
    "preview": "It's = It is / It has  |  Its = Belonging to it (NO apostrophe!)",
    "grammarType": "Confusable Apostrophe",
    "essaySlot": "Pet & Nature Descriptions",
    "formula": "Test with 'It is': Fits? → It's!  Doesn't fit (ownership)? → Its (NO apostrophe)!",
    "themes": [
      "people_pets",
      "environment",
      "picnic"
    ],
    "erTags": [
      "dialogue_punct",
      "chinglish_traps"
    ],
    "coreRule": "'It's' ALWAYS means 'It is' or 'It has'. To show ownership (like a puppy's tail), use 'its' with ZERO apostrophe!",
    "meaning": "This is the single most tested apostrophe trap in Primary 4–6 Proofreading, Grammar and Pet essays!",
    "teacherTip": "The 2-Second Test: read 'It is' out loud! 'The dog wagged IT IS tail' sounds silly → so NO apostrophe ('its tail')!",
    "zhTip": "小學 Proofreading 頭號陷阱：見到 it's / its 唔知點揀？即刻代入「It is」讀一次！講得通先加撇號（It's sunny = It is sunny）；講唔通（「佢條尾」its tail）就絕對唔加撇號！",
    "punctMagic": {
      "intro": "Tap to test 'It's' vs. 'Its' with the 2-Second 'It is' Test!",
      "variants": [
        {
          "label": "It's (= It is)",
          "segments": [
            {
              "t": "It",
              "hl": false
            },
            {
              "t": "'",
              "hl": true
            },
            {
              "t": "s pouring outside today!",
              "hl": false
            }
          ],
          "mood": "'It IS pouring outside' makes total sense → use It's!"
        },
        {
          "label": "Its (Ownership)",
          "segments": [
            {
              "t": "The happy puppy wagged ",
              "hl": false
            },
            {
              "t": "its",
              "hl": true
            },
            {
              "t": " fluffy tail.",
              "hl": false
            }
          ],
          "mood": "'Wagged IT IS tail' sounds silly → ownership needs 'its' with NO apostrophe!"
        }
      ]
    },
    "highlightPunct": [
      "'"
    ],
    "beforeAfter": {
      "before": "Its a cute hamster! Look at it's tiny pink nose.",
      "after": "It's a cute hamster! Look at its tiny pink nose.",
      "tip": "Run the 2-Second Test on EVERY 'its / it's' before handing in your exam paper!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "Our eco-club loves the school garden because its flowers attract colourful butterflies.",
        "e": "'Its flowers' = the garden's flowers (NO apostrophe)."
      },
      {
        "ctx": "Home",
        "s": "It's heartwarming to watch our cat curl up in its cosy basket.",
        "e": "Uses BOTH 'It's' (= It is) and 'its' (belonging to the cat) in one spotless sentence!"
      }
    ],
    "misuse": {
      "bad": "The lost bird flapped it's injured wing sadly.",
      "why": "Test with 'it is': 'flapped IT IS injured wing' is wrong! Ownership takes 'its' with NO apostrophe!",
      "zhTip": "試下代入 it is：flapped it is wing 講唔通！所以「佢隻翼」係 its wing，千祈唔好加撇號！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · 2-Second Test",
        "question": "Choose the right pair: '____ a playful puppy, and ____ fur is as soft as cotton!'",
        "options": [
          "Its ... it's",
          "It's ... its",
          "It's ... it's"
        ],
        "answer": 1,
        "explain": "'It's (= It is) a playful puppy' + 'its (belonging to it) fur'!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY mistake-free English sentence:",
        "options": [
          "The sea turtle swam back to it's ocean home.",
          "Its important to turn off unused lights.",
          "It's amazing how a tiny seed grows into a tree with its roots deep in the soil!"
        ],
        "answer": 2,
        "explain": "'It's (= It is) amazing' + 'its (belonging to the tree) roots' — 100% spotless!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Fix the contraction apostrophe and final exclamation mark (watch out — 'its' needs NO apostrophe!):",
        "hint": "Put an apostrophe in 'It's' (= It is), and '!' at the very end!",
        "parts": [
          "It",
          null,
          "s wonderful to see the rescued turtle swimming back to its ocean home",
          null
        ],
        "answer": [
          "'",
          "!"
        ],
        "palette": [
          "'",
          "!",
          ".",
          ","
        ],
        "explain": "Spotless! 'It's wonderful to see the rescued turtle swimming back to its ocean home!'"
      }
    ]
  },
  {
    "id": "m5-15",
    "module": "mod5",
    "grade": 5,
    "icon": "✂️",
    "title": "Split / Interrupted Dialogue",
    "speakTitle": "Split dialogue: Wait, Ben whispered, someone is coming",
    "preview": "\"Wait,\" Ben whispered, \"someone is coming!\"",
    "grammarType": "Advanced Dialogue Punctuation",
    "essaySlot": "Suspense & Natural Rhythm",
    "formula": "\"Part 1,\" + speaker verb , + \"part 2 (small letter if same sentence!).\"",
    "themes": [
      "accident",
      "helping",
      "picnic"
    ],
    "erTags": [
      "dialogue_punct",
      "always_i"
    ],
    "coreRule": "You can pause a character's sentence in the middle with a speaker tag! Put a comma after the tag, and keep Part 2 lowercase if it continues the SAME sentence.",
    "meaning": "Split dialogue creates dramatic pauses and proves to P5–P6 examiners that you have mastered advanced punctuation.",
    "teacherTip": "Check: does Part 1 finish a full sentence? NO → use a comma after the tag + small letter! YES → use a full stop after the tag + CAPITAL letter!",
    "zhTip": "高小神級「插播式對話」：講到一半插個提示語（例如 \"Wait,\" Ben whispered, \"someone is coming!\"），超有電影懸疑感！記住如果係同一句延續落去，提示語後面落「逗號」＋ 後半句「細楷」；如果係全新一句先落「句號」＋「大楷」！",
    "punctMagic": {
      "intro": "Tap to compare Same Sentence (comma + small) vs. New Sentence (full stop + capital)!",
      "variants": [
        {
          "label": "Same Sentence",
          "segments": [
            {
              "t": "\"",
              "hl": true
            },
            {
              "t": "If we hurry",
              "hl": false
            },
            {
              "t": ",\"",
              "hl": true
            },
            {
              "t": " Dad called",
              "hl": false
            },
            {
              "t": ", \"",
              "hl": true
            },
            {
              "t": "w",
              "hl": true
            },
            {
              "t": "e can catch the ferry",
              "hl": false
            },
            {
              "t": "!\"",
              "hl": true
            }
          ],
          "mood": "'If we hurry, we can catch the ferry!' is ONE sentence → comma after 'called' + lowercase 'w'!"
        },
        {
          "label": "2 Separate Sentences",
          "segments": [
            {
              "t": "\"",
              "hl": true
            },
            {
              "t": "Don't worry",
              "hl": false
            },
            {
              "t": ",\"",
              "hl": true
            },
            {
              "t": " Mum reassured me",
              "hl": false
            },
            {
              "t": ". \"",
              "hl": true
            },
            {
              "t": "W",
              "hl": true
            },
            {
              "t": "e will find your dog",
              "hl": false
            },
            {
              "t": ".\"",
              "hl": true
            }
          ],
          "mood": "'Don't worry.' is already complete → full stop after 'me' + CAPITAL 'W' for sentence 2!"
        }
      ]
    },
    "highlightPunct": [
      "\"",
      ",",
      ".",
      "!"
    ],
    "beforeAfter": {
      "before": "\"Please stay calm, the fireman said, help is on the way!\"",
      "after": "\"Please stay calm,\" the fireman reassured us. \"Help is on the way!\"",
      "tip": "Always close the speech marks around the middle speaker tag so it stays outside the speech bubble!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "\"Although our poster got wet,\" Chloe suggested, \"we can dry it and paint it even brighter!\"",
        "e": "Same sentence split cleanly after the 'Although' clause!"
      },
      {
        "ctx": "Home",
        "s": "\"Shh,\" whispered my brother, \"I think I heard our missing hamster under the sofa!\"",
        "e": "Builds thrilling home suspense with a mid-line whisper."
      }
    ],
    "misuse": {
      "bad": "\"When the rain stops,\" Amy said. \"we will fly our kites.\"",
      "why": "'When the rain stops' is NOT a complete sentence! Put a COMMA after 'said' (not a full stop) so it connects to 'we will fly...'",
      "zhTip": "When the rain stops 仲未完句，所以 Amy said 後面一定要落逗號（,），唔可以落句號（.）！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Split Dialogue Rule",
        "question": "Which sentence splits ONE continuous sentence accurately?",
        "options": [
          "\"If we recycle more,\" Leo explained, \"our city will become cleaner.\"",
          "\"If we recycle more,\" Leo explained. \"Our city will become cleaner.\"",
          "\"If we recycle more, Leo explained, our city will become cleaner.\""
        ],
        "answer": 0,
        "explain": "Comma after 'explained', speech marks closed around the tag, and lowercase 'our'!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY spotless split dialogue sentence:",
        "options": [
          "\"Look out,\" Tom shouted, \"A cyclist is coming!\"",
          "\"Thank goodness,\" sighed Grandma, \"everyone is safe and sound.\"",
          "\"Because it is pouring,\" Mum said. \"take your raincoat.\""
        ],
        "answer": 1,
        "explain": "Comma after 'Grandma' + lowercase 'everyone' continues the sentence seamlessly!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Fill in the missing marks in this suspenseful split dialogue:",
        "hint": "Comma inside first quotes, comma after 'whispered', opening quote, and '!' inside final quotes!",
        "parts": [
          "\"Stay quiet",
          null,
          "\" Ben whispered",
          null,
          " ",
          null,
          "the stray kitten is peeking out",
          null,
          "\""
        ],
        "answer": [
          ",",
          ",",
          "\"",
          "!"
        ],
        "palette": [
          ",",
          "\"",
          "!",
          ".",
          "?"
        ],
        "explain": "Masterful! '\"Stay quiet,\" Ben whispered, \"the stray kitten is peeking out!\"'"
      }
    ]
  },
  {
    "id": "m5-16",
    "module": "mod5",
    "grade": 5,
    "icon": "↩️",
    "title": "New Speaker, New Line",
    "speakTitle": "New speaker, new line: laying out clean conversations",
    "preview": "Every time a NEW person speaks, start a fresh paragraph line!",
    "grammarType": "Dialogue Layout & Flow",
    "essaySlot": "Story Conversations",
    "formula": "Speaker A speaks → New Line (↵) → Speaker B replies!",
    "themes": [
      "helping",
      "accident",
      "festivals"
    ],
    "erTags": [
      "dialogue_punct"
    ],
    "coreRule": "Whenever a DIFFERENT character starts speaking, begin a brand-new line! Never squash two different speakers' quotes side by side in the same paragraph.",
    "meaning": "Clean paragraph layout makes conversations effortless for examiners to follow and boosts your Organisation marks.",
    "teacherTip": "Remember the 4-word mantra: 'New Speaker, New Line!'",
    "zhTip": "寫故事兩個人傾偈最常失分嘅排版位：千祈唔好將阿媽講完嘅引號同主角回應嘅引號黐喺同一行！記住口訣「New Speaker, New Line（換人講嘢即刻開新行）」，老師睇落即刻賞心悅目！",
    "punctMagic": {
      "intro": "Tap to see how 'New Speaker, New Line' clears up a tangled conversation!",
      "variants": [
        {
          "label": "Tangled Block ❌",
          "segments": [
            {
              "t": "\"Are you lost?\" asked Amy. ",
              "hl": false
            },
            {
              "t": "\"Yes, I can't find Mum!\" sobbed the boy.",
              "hl": true
            }
          ],
          "mood": "Two different speakers squashed on the same line — confusing to read!"
        },
        {
          "label": "Clean Layout ✅",
          "segments": [
            {
              "t": "\"Are you lost?\" asked Amy.\n",
              "hl": false
            },
            {
              "t": "↵ ",
              "hl": true
            },
            {
              "t": "\"Yes, I can't find Mum!\" sobbed the little boy.",
              "hl": false
            }
          ],
          "mood": "New line for the little boy — crisp, clean and easy to follow!"
        }
      ]
    },
    "highlightPunct": [
      "\"",
      "?",
      "!",
      "."
    ],
    "beforeAfter": {
      "before": "\"Did you drop this wallet?\" I asked. \"Oh, thank you so much!\" the lady exclaimed.",
      "after": "\"Did you drop this brown wallet?\" I asked politely.\n\"Oh, thank you so much! You're so honest!\" the elderly lady exclaimed gratefully.",
      "tip": "Drop down to a fresh line the moment a second character answers!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "\"Shall we design a recycling poster together?\" suggested Ken. (New line) \"What a brilliant idea!\" replied Mia eagerly.",
        "e": "Ken speaks on Line 1; Mia replies on Line 2."
      },
      {
        "ctx": "Home",
        "s": "\"Have you packed your raincoats?\" Mum called out. (New line) \"Yes, they're right in our backpacks!\" we answered cheerfully.",
        "e": "Clean exchange with expressive verbs ('called out' / 'answered')."
      }
    ],
    "misuse": {
      "bad": "\"Sorry I bumped into you!\" cried Sam. \"That's alright, be careful next time,\" smiled the gentleman. \"I promise I will!\" Sam replied.",
      "why": "Three turns of speech crammed onto one line! Start a fresh line every time the speaker changes (3 speakers = 3 lines).",
      "zhTip": "呢段有三輪對話（Sam → 伯伯 → Sam），應該分開三行寫，每次換人講嘢就要開新行！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Layout Golden Rule",
        "question": "In a story, Ben asks a question, then Miss Chan answers, then Ben says thank you. How many separate lines should this conversation take?",
        "options": [
          "1 single line",
          "2 lines",
          "3 separate lines (one for each change of speaker)"
        ],
        "answer": 2,
        "explain": "New Speaker, New Line! Three speaker changes = three clean lines!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Which rule about dialogue formatting is 100% TRUE?",
        "options": [
          "Put two speakers on the same line to save paper.",
          "Start a new line whenever a different character begins speaking.",
          "Leave out closing speech marks when the next speaker talks."
        ],
        "answer": 1,
        "explain": "'New Speaker, New Line' is the universal rule in British story writing!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Fix the punctuation in this 2-speaker exchange:",
        "hint": "Speaker 1 asks a question (? inside quotes); Speaker 2 answers happily (! inside quotes)!",
        "parts": [
          null,
          "Would you like to share my lantern",
          null,
          "\" asked Lily. ",
          null,
          "Yes, I'd love to",
          null,
          "\" beamed Sam."
        ],
        "answer": [
          "\"",
          "?",
          "\"",
          "!"
        ],
        "palette": [
          "\"",
          "?",
          "!",
          ",",
          "."
        ],
        "explain": "Spotless! '\"Would you like to share my lantern?\" asked Lily.' (New line) '\"Yes, I'd love to!\" beamed Sam.'"
      }
    ]
  },
  {
    "id": "m5-17",
    "module": "mod5",
    "grade": 5,
    "icon": "🌉",
    "title": "Commas with Fronted Clauses (Although..., / Seeing...)",
    "speakTitle": "Commas with fronted clauses: Although it rained, and Seeing the puppy,",
    "preview": "Although it rained, we smiled. · Seeing the smoke, Dad called 999.",
    "grammarType": "Clause Boundary Commas",
    "essaySlot": "Complex Sentences",
    "formula": "Fronted Clause (Although / When / If / Seeing...) + , (Hinge Comma!) + Main Clause!",
    "themes": [
      "accident",
      "environment",
      "helping",
      "picnic"
    ],
    "erTags": [
      "dialogue_punct",
      "always_i"
    ],
    "coreRule": "When a subordinate or participle clause starts your sentence ('Although...', 'If...', 'Hearing...', 'Without hesitation,'), put a HINGE COMMA right before the main subject!",
    "meaning": "The hinge comma prevents long P5–P6 sentences from tangling together and proves strong punctuation control.",
    "teacherTip": "Remember: if the connector moves to the MIDDLE ('We smiled although it rained.'), you usually drop the comma!",
    "zhTip": "高小寫長複句（Although / When / If / Hearing... 開頭），記住喺從句同主句交界處一定要落一個「樞紐逗號」（例如 Hearing the scream, Mum rushed out.）；但如果連接詞擺返中間，就唔使逗號！",
    "punctMagic": {
      "intro": "Tap to see the Hinge Comma appear at the front and vanish in the middle!",
      "variants": [
        {
          "label": "Clause First (Comma ✓)",
          "segments": [
            {
              "t": "Hearing the loud fire alarm",
              "hl": false
            },
            {
              "t": ",",
              "hl": true
            },
            {
              "t": " every pupil walked calmly to the playground.",
              "hl": false
            }
          ],
          "mood": "Fronted '-ing' clause → hinge comma right before 'every pupil'!"
        },
        {
          "label": "Although First (Comma ✓)",
          "segments": [
            {
              "t": "Although the trail was muddy",
              "hl": false
            },
            {
              "t": ",",
              "hl": true
            },
            {
              "t": " we reached the hilltop cheerfully.",
              "hl": false
            }
          ],
          "mood": "'Although' at the front → hinge comma in the middle (and NO 'but'!)."
        },
        {
          "label": "Middle Clause (No Comma)",
          "segments": [
            {
              "t": "We reached the hilltop cheerfully ",
              "hl": false
            },
            {
              "t": "although",
              "hl": true
            },
            {
              "t": " the trail was muddy.",
              "hl": false
            }
          ],
          "mood": "'Although' in the middle → flows straight through with NO comma needed!"
        }
      ]
    },
    "highlightPunct": [
      ","
    ],
    "beforeAfter": {
      "before": "Seeing the elderly lady slip on the wet steps I rushed forward to steady her.",
      "after": "Seeing the elderly lady slip on the wet steps, I rushed forward to steady her.",
      "tip": "Always check every 'Although / When / If / While / Seeing / Hearing' starter for its hinge comma!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "Unless we cut down on paper waste, our school bins will overflow every afternoon.",
        "e": "Hinge comma sits neatly right before 'our school bins'."
      },
      {
        "ctx": "Home",
        "s": "To our immense relief, the lost puppy trotted safely back into the garden.",
        "e": "Hinge comma after 'To our immense relief,'."
      }
    ],
    "misuse": {
      "bad": "Although it was pouring with rain we still walked, to the library.",
      "why": "Wrong comma spot! Move the comma right between the two clauses: 'Although it was pouring with rain, we still walked to the library.'",
      "zhTip": "個逗號放錯位喇！千祈唔好放喺 walked 同 to 中間，要放喺從句完結位置（rain 後面）！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Hinge Comma",
        "question": "Where does the hinge comma belong in: Realising he had left his wallet on the bus Ken turned pale?",
        "options": [
          "Realising, he had left his wallet on the bus Ken turned pale.",
          "Realising he had left his wallet on the bus, Ken turned pale.",
          "Realising he had left his wallet, on the bus Ken turned pale."
        ],
        "answer": 1,
        "explain": "Put the hinge comma right before the main subject 'Ken'!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY cleanly punctuated complex sentence:",
        "options": [
          "If we bring reusable bags we, will protect marine life.",
          "Without hesitation, Maya offered her umbrella to the drenched elderly lady.",
          "Although, the puzzle was tricky Leo solved it patiently."
        ],
        "answer": 1,
        "explain": "The hinge comma sits cleanly right after 'Without hesitation,'!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Place the missing hinge commas and final full stop:",
        "hint": "Drop a hinge comma after the 'Although' clause and after 'Without hesitation'!",
        "parts": [
          "Although thunder boomed overhead",
          null,
          " Dad remained calm. Without hesitation",
          null,
          " he guided us safely indoors",
          null
        ],
        "answer": [
          ",",
          ",",
          "."
        ],
        "palette": [
          ",",
          ".",
          "!",
          "?"
        ],
        "explain": "Spot on! 'Although thunder boomed overhead, Dad remained calm. Without hesitation, he guided us safely indoors.'"
      }
    ]
  },
  {
    "id": "m5-18",
    "module": "mod5",
    "grade": 5,
    "icon": "📋",
    "title": "Colons (:) to Introduce Lists & Explanations",
    "speakTitle": "Colons to introduce neat lists and clear explanations",
    "preview": "We packed three green items: reusable bottles, cloth napkins and metal straws.",
    "grammarType": "Formal Punctuation",
    "essaySlot": "Articles, Speeches & Tips",
    "formula": "Complete Lead-in Sentence + : + Neat List or Key Explanation!",
    "themes": [
      "environment",
      "picnic",
      "festivals"
    ],
    "erTags": [
      "dialogue_punct"
    ],
    "coreRule": "Use a colon (:) after a COMPLETE lead-in sentence to introduce a crisp list, a golden rule, or a big reveal!",
    "meaning": "Colons make P5–P6 environment articles, posters and school reports look super organised and authoritative.",
    "teacherTip": "Golden rule: the words BEFORE a colon must form a complete sentence! Write 'We need three things: A, B and C' — NEVER 'We need: A, B and C'!",
    "zhTip": "冒號（:）喺英文議論文同活動介紹超好用，可以引出清晰清單或者重點解釋！記住一條鐵規：冒號「前面」一定要係完整句子（例如 We packed three items: ...，千祈唔好寫 We packed: ...）！",
    "punctMagic": {
      "intro": "Tap to see the two Band-1 uses of a colon (:)!",
      "variants": [
        {
          "label": "Introduce a List",
          "segments": [
            {
              "t": "Always remember the 3Rs",
              "hl": false
            },
            {
              "t": ":",
              "hl": true
            },
            {
              "t": " reduce, reuse and recycle.",
              "hl": false
            }
          ],
          "mood": "Complete sentence before ':' → crisp 3-word list right after!"
        },
        {
          "label": "Reveal / Explain",
          "segments": [
            {
              "t": "One golden rule kept us safe",
              "hl": false
            },
            {
              "t": ":",
              "hl": true
            },
            {
              "t": " never run on wet pavements.",
              "hl": false
            }
          ],
          "mood": "The colon acts like a drumroll before revealing the key rule!"
        }
      ]
    },
    "highlightPunct": [
      ":",
      ","
    ],
    "beforeAfter": {
      "before": "To save Earth we should do three things and they are saving water and turning off lights and recycling.",
      "after": "To protect our planet, we can start with three simple habits: saving water, switching off lights and recycling paper.",
      "tip": "Use 'three simple habits: A, B and C' in ANY P5–P6 persuasive essay!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "Our class picnic checklist had four essentials: sunhats, water bottles, tissues and rubbish bags.",
        "e": "Complete lead-in ('had four essentials') + colon + neat list."
      },
      {
        "ctx": "Home",
        "s": "Grandpa's dim sum table held all my favourites: shrimp dumplings, barbecue pork buns and crispy egg tarts.",
        "e": "Turns a food list into a sleek, mouth-watering sentence!"
      }
    ],
    "misuse": {
      "bad": "For the hike, we brought: water, hats and sandwiches.",
      "why": "Do NOT place a colon right after a verb like 'brought'! Write 'we brought three essentials: water, hats and sandwiches.' OR drop the colon.",
      "zhTip": "唔可以直接喺動詞 brought 後面加冒號！要嘛補返名詞變成完整句（brought three items: ...），要嘛直接刪走個冒號。"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Colon Rule",
        "question": "Which sentence uses a colon (:) correctly?",
        "options": [
          "Our green club focuses on: saving water and recycling.",
          "Our green club focuses on two main goals: saving water and cutting plastic waste.",
          "Because: we want a cleaner Hong Kong."
        ],
        "answer": 1,
        "explain": "'Our green club focuses on two main goals' is a complete sentence before the colon!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY mistake-free colon sentence:",
        "options": [
          "Mum packed: tuna sandwiches, grapes and biscuits.",
          "There was only one problem: we had forgotten our umbrellas!",
          "My favourite pets are: dogs, cats and rabbits."
        ],
        "answer": 1,
        "explain": "'There was only one problem:' is a complete lead-in before the dramatic reveal!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Complete the colon, list comma and full stop in this green guide:",
        "hint": "Colon after 'three daily habits', comma between items, full stop at the end!",
        "parts": [
          "Every pupil can adopt three daily habits",
          null,
          " bringing reusable bottles",
          null,
          " recycling scrap paper and switching off fans",
          null
        ],
        "answer": [
          ":",
          ",",
          "."
        ],
        "palette": [
          ":",
          ",",
          ".",
          ";",
          "!"
        ],
        "explain": "Band-1 polish! 'Every pupil can adopt three daily habits: bringing reusable bottles, recycling scrap paper and switching off fans.'"
      }
    ]
  },
  {
    "id": "m5-19",
    "module": "mod5",
    "grade": 6,
    "icon": "👀",
    "title": "Ellipsis (...) for Suspense & Hesitation",
    "speakTitle": "Ellipsis: three dots for dramatic suspense and nervous hesitation",
    "preview": "Slowly, I pushed the door open... and gasped!",
    "grammarType": "Dramatic Punctuation",
    "essaySlot": "Suspense & Shy Apologies",
    "formula": "EXACTLY three dots (...) — to build cliffhanger suspense OR show a stammering voice!",
    "themes": [
      "accident",
      "people_pets",
      "helping"
    ],
    "erTags": [
      "dialogue_punct"
    ],
    "coreRule": "Use an ellipsis — ALWAYS exactly THREE dots (...) — to build breath-holding suspense or show a character hesitating nervously in speech!",
    "meaning": "Used once in a story climax, an ellipsis adds real storybook drama and shows P6 mastery of punctuation.",
    "teacherTip": "Never draw 5 or 6 dots ('......') — a proper English ellipsis is ALWAYS strictly THREE dots (...)!",
    "zhTip": "英文省略號（Ellipsis）同中文唔同，英文永遠只係「三點」（...，千祈唔好畫六點 ......）！喺懸疑轉折位或者角色緊張口震講嘢時用一次，即刻充滿故事張力！",
    "punctMagic": {
      "intro": "Tap to see both ways real authors use the 3-dot ellipsis (...)!",
      "variants": [
        {
          "label": "Suspense Reveal",
          "segments": [
            {
              "t": "Cautiously, I peeked behind the bushes",
              "hl": false
            },
            {
              "t": "...",
              "hl": true
            },
            {
              "t": " and spotted our shivering kitten!",
              "hl": false
            }
          ],
          "mood": "Creates a heart-stopping pause right before the big discovery!"
        },
        {
          "label": "Nervous Speech",
          "segments": [
            {
              "t": "\"Mum, I",
              "hl": false
            },
            {
              "t": "...",
              "hl": true
            },
            {
              "t": " I accidentally cracked your favourite teapot,\" Leo stammered.",
              "hl": false
            }
          ],
          "mood": "Shows Leo hesitating nervously before confessing his mistake!"
        }
      ]
    },
    "highlightPunct": [
      "...",
      "\"",
      ",",
      "!"
    ],
    "beforeAfter": {
      "before": "I opened the gift box and saw a cute puppy.",
      "after": "Holding my breath, I slowly lifted the ribboned lid... and gasped as a fluffy puppy blinked up at me!",
      "tip": "Use an ellipsis ONCE at your story's biggest reveal — overuse spoils the magic!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "\"Miss Chan, I... I forgot to bring my homework today,\" Tim whispered, staring at his shoes.",
        "e": "Shows realistic nervous hesitation in dialogue."
      },
      {
        "ctx": "Home",
        "s": "The dark corridor fell silent... until a tiny scratch came from inside the cupboard!",
        "e": "Builds classic mystery-story tension."
      }
    ],
    "misuse": {
      "bad": "Suddenly...... the lights flickered...... and went out......",
      "why": "Two fixes! An English ellipsis is ALWAYS three dots (...), never six, and use it sparingly (once per scene)!",
      "zhTip": "記住兩點：第一，英文省略號係三點（...），唔好畫成中文六點（......）；第二，全篇最多用一兩次喺最緊張嘅位就夠喇！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Ellipsis Count",
        "question": "How many dots make a proper English ellipsis?",
        "options": [
          "Two dots (..)",
          "Exactly three dots (...)",
          "Six dots (......)"
        ],
        "answer": 1,
        "explain": "An English ellipsis is ALWAYS strictly three dots (...)!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY cleanly punctuated suspense sentence:",
        "options": [
          "Slowly, we opened the dusty gate...... and saw a secret garden!",
          "\"I... I am really sorry I broke your mug,\" Ben stammered.",
          "Today... I... went... to... school..."
        ],
        "answer": 1,
        "explain": "Exactly three dots showing Ben's nervous stammer — clean and effective!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Add the 3-dot ellipsis and final exclamation mark for this big reveal:",
        "hint": "Drop '...' right before the surprise reveal and '!' at the end!",
        "parts": [
          "Trembling slightly, I unzipped the lost backpack",
          null,
          " and gasped when I saw my missing gold watch inside",
          null
        ],
        "answer": [
          "...",
          "!"
        ],
        "palette": [
          "...",
          "!",
          ".",
          ",",
          "?"
        ],
        "explain": "Dramatic! 'Trembling slightly, I unzipped the lost backpack... and gasped when I saw my missing gold watch inside!'"
      }
    ]
  },
  {
    "id": "m5-20",
    "module": "mod5",
    "grade": 6,
    "icon": "➖",
    "title": "Hyphens (-) in Compound Adjectives",
    "speakTitle": "Hyphens in compound adjectives: quick-thinking, mouth-watering and five-year-old",
    "preview": "quick-thinking · warm-hearted · mouth-watering · five-year-old",
    "grammarType": "Compound Adjective Hyphens",
    "essaySlot": "Band-1 Descriptions",
    "formula": "Word 1 + - + Word 2 + NOUN (Glue two describing words BEFORE a noun with a hyphen!)",
    "themes": [
      "helping",
      "accident",
      "people_pets",
      "festivals"
    ],
    "erTags": [
      "dialogue_punct",
      "chinglish_traps"
    ],
    "coreRule": "When two or more words team up BEFORE a noun as ONE describing word (like 'a quick-thinking boy' or 'a five-year-old girl'), glue them together with hyphens (-)!",
    "meaning": "Compound adjectives pack vivid power into crisp phrases — and notice: NO '-s' in 'a five-year-old girl'!",
    "teacherTip": "Remember the exam classic: 'She is five years old.' (with 's', no hyphens) vs. 'a five-year-old girl' (hyphens, NO 's' on 'year')!",
    "zhTip": "P6 超高分形容詞用法：兩個字合體放喺名詞前面做一個複合形容詞時，中間要加連字號（-），例如 warm-hearted（熱心腸）、quick-thinking（機智）、single-use plastic（即棄塑膠）！留意「五歲女孩」係 a five-year-old girl（year 唔加 s）！",
    "punctMagic": {
      "intro": "Tap to see how hyphens glue compound adjectives cleanly before a noun!",
      "variants": [
        {
          "label": "Age Before Noun",
          "segments": [
            {
              "t": "A ",
              "hl": false
            },
            {
              "t": "five",
              "hl": false
            },
            {
              "t": "-",
              "hl": true
            },
            {
              "t": "year",
              "hl": false
            },
            {
              "t": "-",
              "hl": true
            },
            {
              "t": "old",
              "hl": false
            },
            {
              "t": " toddler wandered away.",
              "hl": false
            }
          ],
          "mood": "Before a noun ('toddler') → add hyphens and drop the 's' on 'year'!"
        },
        {
          "label": "Character Trait",
          "segments": [
            {
              "t": "The ",
              "hl": false
            },
            {
              "t": "quick",
              "hl": false
            },
            {
              "t": "-",
              "hl": true
            },
            {
              "t": "thinking",
              "hl": false
            },
            {
              "t": " prefect called for help.",
              "hl": false
            }
          ],
          "mood": "'Quick-thinking' glues two words into one Band-1 hero adjective!"
        },
        {
          "label": "Eco Vocabulary",
          "segments": [
            {
              "t": "Cut down on ",
              "hl": false
            },
            {
              "t": "single",
              "hl": false
            },
            {
              "t": "-",
              "hl": true
            },
            {
              "t": "use",
              "hl": false
            },
            {
              "t": " plastic bags.",
              "hl": false
            }
          ],
          "mood": "'Single-use' and 'eco-friendly' are P6 environment superstars!"
        }
      ]
    },
    "highlightPunct": [
      "-"
    ],
    "beforeAfter": {
      "before": "A boy who was seven years old dropped his tasty ice cream, so a kind lady helped him.",
      "after": "A seven-year-old boy dropped his mouth-watering ice cream, so a warm-hearted lady comforted him.",
      "tip": "Compound adjectives ('seven-year-old', 'warm-hearted', 'eco-friendly') make P6 writing concise and dazzling!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "Our eco-friendly school banned single-use plastic straws in the canteen.",
        "e": "Uses BOTH 'eco-friendly' and 'single-use' with crisp hyphens!"
      },
      {
        "ctx": "Home",
        "s": "Grandpa is a kind-hearted, silver-haired gentleman whom everyone adores.",
        "e": "Two hyphenated compound adjectives paint a rich portrait."
      }
    ],
    "misuse": {
      "bad": "We rescued a six-years-old kitten from the busy road.",
      "why": "Drop the 's' on 'year' inside a hyphenated compound adjective! Write: 'a six-year-old' (or 'six-month-old')!",
      "zhTip": "呈分試高頻 Proofreading 題：加咗連字號放喺名詞前面時，year / month / minute 全部用單數唔加 s（a six-year-old boy / a ten-minute walk）！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Compound Hyphen",
        "question": "Choose the ONLY accurate compound adjective phrase:",
        "options": [
          "a ten-minutes walk",
          "a ten-minute walk",
          "a ten minutes-walk"
        ],
        "answer": 1,
        "explain": "Hyphenate 'ten-minute' and keep 'minute' singular before the noun 'walk'!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY mistake-free sentence:",
        "options": [
          "A five-years-old girl was crying beside the MTR gate.",
          "The warm-hearted nurse comforted the frightened toddler.",
          "She is a five-year-old."
        ],
        "answer": 1,
        "explain": "'Warm-hearted nurse' glues two words cleanly before the noun! (And 'five-year-old' drops the 's'.)"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Glue these Band-1 compound adjectives together with hyphens (-):",
        "hint": "Hyphenate 'eco-friendly' and 'well-organised'!",
        "parts": [
          "Our eco",
          null,
          "friendly carnival was a well",
          null,
          "organised event that inspired everyone."
        ],
        "answer": [
          "-",
          "-"
        ],
        "palette": [
          "-",
          ",",
          ":",
          ";",
          "'"
        ],
        "explain": "Polished! 'Our eco-friendly carnival was a well-organised event that inspired everyone.'"
      }
    ]
  },
  {
    "id": "m5-21",
    "module": "mod5",
    "grade": 6,
    "icon": "💎",
    "title": "Semicolons (;) to Link Related Sentences",
    "speakTitle": "Semicolons: linking two closely related complete sentences smoothly",
    "preview": "The storm had passed; a bright rainbow arched over the harbour.",
    "grammarType": "Band-1 Punctuation",
    "essaySlot": "Polished P6 Flow & Contrast",
    "formula": "Complete Sentence 1 + ; + Closely Related Complete Sentence 2 (Small letter after ';'!)",
    "themes": [
      "picnic",
      "environment",
      "helping",
      "festivals"
    ],
    "erTags": [
      "dialogue_punct",
      "chinglish_traps"
    ],
    "coreRule": "Use a semicolon (;) to link two closely connected complete sentences WITHOUT 'and' or 'but' — never use a comma alone (comma splice)!",
    "meaning": "Using ONE accurate semicolon in a Primary 6 composition signals true Band-1 punctuation mastery to examiners.",
    "teacherTip": "Check both sides of ';': BOTH sides must be able to stand alone as full sentences, and start the second side with a SMALL letter!",
    "zhTip": "分號（;）係 P6 呈分試拎滿分嘅「進階加分武器」！當兩句完整句子意思極度緊密（例如對比或緊接結果），唔想用逗號搞成病句（Comma Splice），就可以用分號連起佢哋，記住分號後面用「細楷」開始！",
    "punctMagic": {
      "intro": "Tap to see how a semicolon (;) fixes a comma splice and polishes P6 prose!",
      "variants": [
        {
          "label": "Comma Splice ❌",
          "segments": [
            {
              "t": "The rain finally stopped",
              "hl": false
            },
            {
              "t": ",",
              "hl": true
            },
            {
              "t": " a bright rainbow arched across the sky.",
              "hl": false
            }
          ],
          "mood": "Oops! A comma alone is too weak to hold two full sentences together."
        },
        {
          "label": "Semicolon Fix ✅",
          "segments": [
            {
              "t": "The rain finally stopped",
              "hl": false
            },
            {
              "t": ";",
              "hl": true
            },
            {
              "t": " a bright rainbow arched across the sky.",
              "hl": false
            }
          ],
          "mood": "Strong, smooth and balanced — both sides are complete sentences!"
        },
        {
          "label": "With 'however'",
          "segments": [
            {
              "t": "The hike was exhausting",
              "hl": false
            },
            {
              "t": ";",
              "hl": true
            },
            {
              "t": " however, the view was unforgettable.",
              "hl": false
            }
          ],
          "mood": "'; however,' is a classic Band-1 contrast bridge!"
        }
      ]
    },
    "highlightPunct": [
      ";",
      ","
    ],
    "beforeAfter": {
      "before": "The beach was spotless, we felt deeply proud of our teamwork.",
      "after": "The beach was spotless at last; we felt deeply proud of our teamwork.",
      "tip": "Swap a weak comma between two complete sentences for a crisp semicolon (;)!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "Our choir practised tirelessly for weeks; their effort paid off with first prize!",
        "e": "Links effort directly to reward with Band-1 flow."
      },
      {
        "ctx": "Home",
        "s": "Every drop of water is precious; we must never leave taps running.",
        "e": "Punchy persuasive structure for environment essays."
      }
    ],
    "misuse": {
      "bad": "Although it was raining; we enjoyed our picnic indoors.",
      "why": "'Although it was raining' is NOT a complete sentence! Use a COMMA there (not a semicolon).",
      "zhTip": "記住分號左右兩邊都一定要係「獨立完整句子」！Although it was raining 唔係完整句，只可以用逗號！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Semicolon Rule",
        "question": "Which sentence uses a semicolon (;) with 100% accuracy?",
        "options": [
          "Because the bus was delayed; we arrived late.",
          "The lantern glowed brightly; the whole park shimmered with warmth.",
          "We bought three snacks; apples, grapes and egg tarts."
        ],
        "answer": 1,
        "explain": "Both sides of ';' are closely related complete sentences (lists take a colon ':', not ';')!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY sentence with zero comma-splice or semicolon errors:",
        "options": [
          "The sky darkened, thunder boomed loudly.",
          "The puppy was frightened; however, Maya's gentle voice calmed it down.",
          "Hearing the bell; everyone lined up neatly."
        ],
        "answer": 1,
        "explain": "'; however,' connects two full sentences cleanly with Band-1 precision!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Upgrade this sentence pair with a semicolon (;), a comma and a final full stop:",
        "hint": "Use '; however,' between the two full sentences and end with a full stop!",
        "parts": [
          "The charity walk was exhausting",
          null,
          " however",
          null,
          " every pupil crossed the finish line beaming with pride",
          null
        ],
        "answer": [
          ";",
          ",",
          "."
        ],
        "palette": [
          ";",
          ",",
          ".",
          ":",
          "!"
        ],
        "explain": "Band-1 excellence! 'The charity walk was exhausting; however, every pupil crossed the finish line beaming with pride.'"
      }
    ]
  },
  {
    "id": "m5-22",
    "module": "mod5",
    "grade": 6,
    "icon": "🎬",
    "title": "Dialogue + Action Beat Mastery",
    "speakTitle": "Dialogue plus action beat mastery: replacing said with vivid actions",
    "preview": "\"Don't worry!\" Mia knelt down and offered a tissue.",
    "grammarType": "Band-1 Dialogue Craft",
    "essaySlot": "Novel-Quality Storytelling",
    "formula": "\"Spoken words.\" + Action Beat (Full stop INSIDE quotes + CAPITAL new action sentence!)",
    "themes": [
      "helping",
      "accident",
      "people_pets",
      "festivals"
    ],
    "erTags": [
      "dialogue_punct",
      "always_very"
    ],
    "coreRule": "You don't ALWAYS need 'said / asked'! Follow dialogue with an ACTION BEAT (a full sentence showing what the character DOES) — put a full stop inside the quotes and start the action with a CAPITAL letter!",
    "meaning": "Action beats combine 'Show, Don't Tell' with spotless dialogue punctuation — the ultimate Primary 6 Band-1 finish!",
    "teacherTip": "Compare carefully: '\"Let me help,\" Tom said.' (speech tag → comma!) vs. '\"Let me help.\" Tom picked up the bag.' (action beat → FULL STOP + Capital 'Tom'!)",
    "zhTip": "終極 P6 小說級對話技巧「Action Beat（動作節拍）」：唔使句句都寫 Tom said！可以喺引號入面直接落「句號／感嘆號」，跟住接一句大楷開頭嘅身體動作描寫（例如 \"Let me help.\" Tom knelt down and gathered the rolling oranges.），即刻令對話同畫面融為一體！",
    "punctMagic": {
      "intro": "Tap to compare a Speech Tag (comma) vs. a Novel-Quality Action Beat (full stop)!",
      "variants": [
        {
          "label": "Speech Tag (Comma)",
          "segments": [
            {
              "t": "\"I'm really sorry",
              "hl": false
            },
            {
              "t": ",\"",
              "hl": true
            },
            {
              "t": " Leo ",
              "hl": false
            },
            {
              "t": "apologised",
              "hl": true
            },
            {
              "t": " softly.",
              "hl": false
            }
          ],
          "mood": "'Apologised' is a speaking verb → use a comma inside the quotes."
        },
        {
          "label": "Action Beat (Full Stop)",
          "segments": [
            {
              "t": "\"I'm really sorry",
              "hl": false
            },
            {
              "t": ".\"",
              "hl": true
            },
            {
              "t": " Leo ",
              "hl": false
            },
            {
              "t": "bowed his head",
              "hl": true
            },
            {
              "t": " and stared at his shoes.",
              "hl": false
            }
          ],
          "mood": "'Bowed his head' is an ACTION (not a speaking verb!) → full stop inside quotes + full action sentence!"
        }
      ]
    },
    "highlightPunct": [
      "\"",
      ".",
      "!",
      "?"
    ],
    "beforeAfter": {
      "before": "\"Here is your umbrella,\" Amy said and handed it to the lady.",
      "after": "\"Please take my umbrella!\" Amy pressed the bright yellow umbrella gently into the elderly lady's hands.",
      "tip": "Show what the character's hands, eyes or face do right after their line of dialogue!"
    },
    "examples": [
      {
        "ctx": "School",
        "s": "\"We actually won!\" Chloe leapt into the air and hugged her teammates tightly.",
        "e": "Action beat ('leapt into the air and hugged...') shows pure joy without 'said'!"
      },
      {
        "ctx": "Home",
        "s": "\"Welcome home, everyone.\" Grandma placed a steaming dish of dumplings in the centre of the table.",
        "e": "Full stop inside quotes before Grandma's warm action beat."
      }
    ],
    "misuse": {
      "bad": "\"Don't cry,\" Mia handed the boy a clean tissue.",
      "why": "'Handed' is an ACTION, NOT a speaking verb (you cannot 'hand' words)! Put a FULL STOP inside the quotes: '\"Don't cry.\" Mia handed the boy a clean tissue.'",
      "zhTip": "記住分清「講嘢動詞」同「身體動作」！handed（遞俾佢）同 smiled（微笑）唔係講嘢動詞，對話引號入面要落句號（.\"）或感嘆號（!\"），而唔係逗號！"
    },
    "quiz": [
      {
        "type": "mc",
        "label": "Level 1 · Action Beat Rule",
        "question": "Which sentence punctuates a Dialogue + Action Beat 100% accurately?",
        "options": [
          "\"You're safe now,\" Dad hugged his trembling son tightly.",
          "\"You're safe now.\" Dad hugged his trembling son tightly.",
          "\"You're safe now\". Dad hugged his trembling son tightly."
        ],
        "answer": 1,
        "explain": "'Hugged' is an action beat (not a speaking verb), so use a full stop INSIDE the closing speech marks!"
      },
      {
        "type": "mc",
        "label": "Level 2 · Proofreading Spotter",
        "question": "Spot the ONLY spotless Band-1 dialogue + action sentence:",
        "options": [
          "\"Let's tidy up together,\" Ben picked up a broom eagerly.",
          "\"Watch your step!\" the prefect steadied the slipping boy.",
          "\"Thank you so much!\" The elderly lady patted my hand with tears in her eyes."
        ],
        "answer": 2,
        "explain": "'The elderly lady patted my hand...' is a complete action beat sentence → CAPITAL 'The' after '!\"'!"
      },
      {
        "type": "punct",
        "label": "Level 3 · Punctuation Fixer",
        "prompt": "Master the final challenge! Punctuate this Band-1 Dialogue + Action Beat:",
        "hint": "Hug 'Everything will be fine.' with speech marks (full stop INSIDE!), then finish the action beat with a full stop!",
        "parts": [
          null,
          "Everything will be fine",
          null,
          null,
          " Mum wrapped a warm towel around my shivering shoulders",
          null
        ],
        "answer": [
          "\"",
          ".",
          "\"",
          "."
        ],
        "palette": [
          "\"",
          ".",
          ",",
          "!",
          "?"
        ],
        "explain": "Grand Champion! '\"Everything will be fine.\" Mum wrapped a warm towel around my shivering shoulders.'"
      }
    ]
  }
];
