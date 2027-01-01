/**
 * 『日本語初歩』 (Nihongo Shoho) — Audited Lesson-by-Lesson Vocabulary (Lessons 1–34)
 *
 * Extracted verbatim from the scanned textbook's `◎ あたらしい ことば` / `◎ 新しい 言葉`
 * sections (учебник/006.png–302.png), deduplicated across lessons, and audited for
 * modern Japanese usefulness. Notes and examples are included with restraint — only
 * where they teach something genuinely non-obvious.
 *
 * Full audit log (including every skipped outdated/rare word): docs/nihongo-shoho-audit.md
 */

export const NIHONGO_SHOHO_FOLDER = "Nihongo Shoho";

export const NIHONGO_SHOHO_AUDIT_STATS = {
  "lessonCount": 34,
  "totalKept": 935,
  "totalCore": 723,
  "totalUseful": 212,
  "totalSkipped": 135,
  "skipByCategory": {
    "rare_low_roi": 60,
    "grammar": 29,
    "obsolete": 19,
    "proper_name": 16,
    "duplicate": 6,
    "interjection": 3,
    "country_set": 1,
    "sfx": 1
  },
  "jlptBreakdown": {
    "N3": 21,
    "N4": 322,
    "N5": 592
  }
};

export const NIHONGO_SHOHO_LESSONS = [
  {
    "lesson": 1,
    "deckName": "Lesson 01 · Introductions & Basics",
    "titleJp": "わたしは がくせいです",
    "titleEn": "Introductions & Basics",
    "coreCount": 24,
    "usefulCount": 6,
    "keptCount": 30,
    "skippedCount": 9,
    "words": [
      {
        "front": "日本語",
        "reading": "にほんご",
        "meaning": "Japanese language",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "英語",
        "reading": "えいご",
        "meaning": "English language",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "先生",
        "reading": "せんせい",
        "meaning": "Teacher / doctor / master (respectful title)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Respectful title for teachers, doctors, lawyers, and politicians. Never use 先生 for yourself — use 教師 (きょうし) or 医者 (いしゃ) instead."
      },
      {
        "front": "学生",
        "reading": "がくせい",
        "meaning": "student",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "人",
        "reading": "ひと",
        "meaning": "person, people",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "方",
        "reading": "かた",
        "meaning": "person (polite)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite form of 人",
        "example": {
          "jp": "あの方はどなたですか。",
          "reading": "あのかたはどなたですか。",
          "en": "Who is that person? (polite)"
        }
      },
      {
        "front": "男",
        "reading": "おとこ",
        "meaning": "man, male",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "女",
        "reading": "おんな",
        "meaning": "woman, female",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "日本",
        "reading": "にほん",
        "meaning": "Japan",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Also read にっぽん in formal contexts"
      },
      {
        "front": "中国",
        "reading": "ちゅうごく",
        "meaning": "China",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "アメリカ",
        "reading": "アメリカ",
        "meaning": "United States, America",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "イギリス",
        "reading": "イギリス",
        "meaning": "United Kingdom, Britain",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "フランス",
        "reading": "フランス",
        "meaning": "France",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "オーストラリア",
        "reading": "オーストラリア",
        "meaning": "Australia",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "私",
        "reading": "わたし",
        "meaning": "I, me (neutral polite)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Standard polite self-reference for any gender. Often omitted completely when context already makes 'I' clear."
      },
      {
        "front": "あなた",
        "reading": "あなた",
        "meaning": "You (avoid when name is known)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Can sound distant or blunt directly to someone. Prefer Name + さん or a title/role (like 先生) whenever known.",
        "example": {
          "jp": "あなたの名前は何ですか。",
          "reading": "あなたのなまえはなんですか。",
          "en": "What is your name? (use 〜さん when known)"
        }
      },
      {
        "front": "だれ",
        "reading": "だれ",
        "meaning": "who",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "どなた",
        "reading": "どなた",
        "meaning": "who (polite)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite form of だれ"
      },
      {
        "front": "この",
        "reading": "この",
        "meaning": "this (+ noun)",
        "pos": "adnominal",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "その",
        "reading": "その",
        "meaning": "that (+ noun)",
        "pos": "adnominal",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "あの",
        "reading": "あの",
        "meaning": "that over there (+ noun)",
        "pos": "adnominal",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "どの",
        "reading": "どの",
        "meaning": "which (+ noun)",
        "pos": "adnominal",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "はい",
        "reading": "はい",
        "meaning": "Yes / I'm listening / understood",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Often signals 'I hear you' or 'got it' (backchanneling) rather than strong agreement — don't always interpret はい as an emphatic 'yes, I agree'."
      },
      {
        "front": "いいえ",
        "reading": "いいえ",
        "meaning": "No / not at all / don't mention it",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Beyond 'no', also used to humbly deflect compliments or thanks. For refusals, Japanese usually softens with ちょっと… or いえ、結構です instead of a flat いいえ."
      },
      {
        "front": "こんにちは",
        "reading": "こんにちは",
        "meaning": "Hello / good afternoon (daytime)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Written with は, pronounced wa. Used during daytime with acquaintances, strangers, or colleagues — rarely with close family or friends. Not used early morning or after dusk."
      },
      {
        "front": "はじめまして",
        "reading": "はじめまして",
        "meaning": "How do you do (first meeting only)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Lit. 'for the first time'. Only used at the very start of your first-ever meeting with someone — never with someone you have met before, and never at the end of a conversation. Pair with your name, then close with よろしくお願いします.",
        "example": {
          "jp": "はじめまして、たなかです。",
          "reading": "はじめまして、たなかです。",
          "en": "How do you do (first time meeting), I'm Tanaka."
        }
      },
      {
        "front": "どうぞよろしく",
        "reading": "どうぞよろしく",
        "meaning": "Please look favorably on me (I'm counting on you)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Often mistranslated as 'pleased to meet you', but that is too narrow. Used whenever starting a relationship, asking a favor, or counting on someone (not only first meetings). Full polite form: どうぞよろしくお願いします. どうぞよろしく alone is softer/more casual.",
        "example": {
          "jp": "これからどうぞよろしくお願いします。",
          "reading": "これからどうぞよろしくおねがいします。",
          "en": "I look forward to your support from here on."
        }
      },
      {
        "front": "〜人（国籍）",
        "reading": "〜じん",
        "meaning": "nationality suffix (e.g. 日本人)",
        "pos": "suffix",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "〜さん",
        "reading": "〜さん",
        "meaning": "Mr. / Ms. (polite name suffix)",
        "pos": "suffix",
        "jlpt": "N5",
        "priority": "core",
        "note": "Gender-neutral polite suffix for someone else's name. Never attach 〜さん to your own name or to family/in-group members when speaking to outsiders."
      },
      {
        "front": "〜語",
        "reading": "〜ご",
        "meaning": "language suffix (e.g. 日本語)",
        "pos": "suffix",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      }
    ]
  },
  {
    "lesson": 2,
    "deckName": "Lesson 02 · Everyday Objects & Demonstratives",
    "titleJp": "これは つくえです",
    "titleEn": "Everyday Objects & Demonstratives",
    "coreCount": 23,
    "usefulCount": 5,
    "keptCount": 28,
    "skippedCount": 2,
    "words": [
      {
        "front": "机",
        "reading": "つくえ",
        "meaning": "desk",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "いす",
        "reading": "いす",
        "meaning": "chair",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "電気",
        "reading": "でんき",
        "meaning": "electricity; electric light",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "本",
        "reading": "ほん",
        "meaning": "book",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "鉛筆",
        "reading": "えんぴつ",
        "meaning": "pencil",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "新聞",
        "reading": "しんぶん",
        "meaning": "newspaper",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "時計",
        "reading": "とけい",
        "meaning": "clock, watch",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "靴",
        "reading": "くつ",
        "meaning": "shoes",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "家",
        "reading": "うち",
        "meaning": "home, house",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "うち (one's home) / いえ (physical building)",
        "example": {
          "jp": "今、家に帰ります。",
          "reading": "いま、うちにかえります。",
          "en": "I am going home now."
        }
      },
      {
        "front": "電車",
        "reading": "でんしゃ",
        "meaning": "train",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "傘",
        "reading": "かさ",
        "meaning": "umbrella",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "帽子",
        "reading": "ぼうし",
        "meaning": "hat, cap",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "車",
        "reading": "くるま",
        "meaning": "car, automobile",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Modern speech prefers 車 over book's じどうしゃ",
        "example": {
          "jp": "車で駅まで行きます。",
          "reading": "くるまでえきまでいきます。",
          "en": "I go to the station by car."
        }
      },
      {
        "front": "かばん",
        "reading": "かばん",
        "meaning": "bag, briefcase",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "靴下",
        "reading": "くつした",
        "meaning": "socks",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ネクタイ",
        "reading": "ネクタイ",
        "meaning": "necktie",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "スリッパ",
        "reading": "スリッパ",
        "meaning": "slippers",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "眼鏡",
        "reading": "めがね",
        "meaning": "glasses, eyeglasses",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "シャツ",
        "reading": "シャツ",
        "meaning": "shirt",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "上着",
        "reading": "うわぎ",
        "meaning": "jacket, coat, outerwear",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "ズボン",
        "reading": "ズボン",
        "meaning": "trousers, pants",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "スカート",
        "reading": "スカート",
        "meaning": "skirt",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "サンダル",
        "reading": "サンダル",
        "meaning": "sandals",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "これ",
        "reading": "これ",
        "meaning": "this one (near speaker)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Kosoado set: speaker's zone (near me). Stand-alone pronoun — use この + noun before a noun."
      },
      {
        "front": "それ",
        "reading": "それ",
        "meaning": "that one (near listener)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Kosoado set: listener's zone (near you), or something just mentioned. Stand-alone — use その + noun before a noun."
      },
      {
        "front": "あれ",
        "reading": "あれ",
        "meaning": "that one over there",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Kosoado set: away from both speaker and listener, or a shared memory. Stand-alone — use あの + noun before a noun."
      },
      {
        "front": "どれ",
        "reading": "どれ",
        "meaning": "which one (of 3+)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "何",
        "reading": "なん",
        "meaning": "what",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Read なに or なん depending on following sound"
      }
    ]
  },
  {
    "lesson": 3,
    "deckName": "Lesson 03 · Locations, Rooms & Existence",
    "titleJp": "ここに でんわ が あります",
    "titleEn": "Locations, Rooms & Existence",
    "coreCount": 29,
    "usefulCount": 7,
    "keptCount": 36,
    "skippedCount": 4,
    "words": [
      {
        "front": "電話",
        "reading": "でんわ",
        "meaning": "telephone, phone call",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "あとで電話をかけます。",
          "reading": "あとででんわをかけます。",
          "en": "I'll call you later."
        }
      },
      {
        "front": "テレビ",
        "reading": "テレビ",
        "meaning": "television, TV",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ベッド",
        "reading": "ベッド",
        "meaning": "bed",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "部屋",
        "reading": "へや",
        "meaning": "room",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "台所",
        "reading": "だいどころ",
        "meaning": "kitchen",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Modern speech also uses キッチン"
      },
      {
        "front": "冷蔵庫",
        "reading": "れいぞうこ",
        "meaning": "refrigerator",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "中",
        "reading": "なか",
        "meaning": "inside, middle",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "上",
        "reading": "うえ",
        "meaning": "on, above, top",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "下",
        "reading": "した",
        "meaning": "under, below, bottom",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "そば",
        "reading": "そば",
        "meaning": "beside, near",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "",
        "example": {
          "jp": "駅は銀行のそばにあります。",
          "reading": "えきはぎんこうのそばにあります。",
          "en": "The station is next to the bank."
        }
      },
      {
        "front": "向こう",
        "reading": "むこう",
        "meaning": "across, opposite side, over there",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "野菜",
        "reading": "やさい",
        "meaning": "vegetables",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "果物",
        "reading": "くだもの",
        "meaning": "fruit",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "牛乳",
        "reading": "ぎゅうにゅう",
        "meaning": "milk",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "卵",
        "reading": "たまご",
        "meaning": "egg",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ご飯",
        "reading": "ごはん",
        "meaning": "cooked rice; meal",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "病院",
        "reading": "びょういん",
        "meaning": "hospital",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "工場",
        "reading": "こうじょう",
        "meaning": "factory",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "学校",
        "reading": "がっこう",
        "meaning": "school",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "教室",
        "reading": "きょうしつ",
        "meaning": "classroom",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "駅",
        "reading": "えき",
        "meaning": "train station",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "郵便局",
        "reading": "ゆうびんきょく",
        "meaning": "post office",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "山",
        "reading": "やま",
        "meaning": "mountain",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "川",
        "reading": "かわ",
        "meaning": "river",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "はさみ",
        "reading": "はさみ",
        "meaning": "scissors",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "ナイフ",
        "reading": "ナイフ",
        "meaning": "knife",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "ノート",
        "reading": "ノート",
        "meaning": "notebook",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "消しゴム",
        "reading": "けしゴム",
        "meaning": "eraser",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "紙",
        "reading": "かみ",
        "meaning": "paper",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ここ",
        "reading": "ここ",
        "meaning": "here",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "そこ",
        "reading": "そこ",
        "meaning": "there",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "あそこ",
        "reading": "あそこ",
        "meaning": "over there",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "どこ",
        "reading": "どこ",
        "meaning": "where",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ある",
        "reading": "ある",
        "meaning": "to exist (inanimate), to have",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "机の上に本があります。",
          "reading": "つくえのうえにほんがあります。",
          "en": "There is a book on the desk. (inanimate)"
        }
      },
      {
        "front": "何も",
        "reading": "なにも",
        "meaning": "nothing (+ negative)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "With negative",
        "example": {
          "jp": "冷蔵庫に何もありません。",
          "reading": "れいぞうこになにもありません。",
          "en": "There is nothing in the fridge."
        }
      },
      {
        "front": "何か",
        "reading": "なにか",
        "meaning": "something",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      }
    ]
  },
  {
    "lesson": 4,
    "deckName": "Lesson 04 · People, Animals & Buildings",
    "titleJp": "あそこに 人が います",
    "titleEn": "People, Animals & Buildings",
    "coreCount": 22,
    "usefulCount": 4,
    "keptCount": 26,
    "skippedCount": 5,
    "words": [
      {
        "front": "後ろ",
        "reading": "うしろ",
        "meaning": "behind, back",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "前",
        "reading": "まえ",
        "meaning": "in front of; before",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "庭",
        "reading": "にわ",
        "meaning": "garden, yard",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "木",
        "reading": "き",
        "meaning": "tree, wood",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "池",
        "reading": "いけ",
        "meaning": "pond",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "鳥",
        "reading": "とり",
        "meaning": "bird",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "魚",
        "reading": "さかな",
        "meaning": "fish",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "犬",
        "reading": "いぬ",
        "meaning": "dog",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "猫",
        "reading": "ねこ",
        "meaning": "cat",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "建物",
        "reading": "たてもの",
        "meaning": "building",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "図書館",
        "reading": "としょかん",
        "meaning": "library",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "トイレ",
        "reading": "トイレ",
        "meaning": "restroom, toilet",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "事務室",
        "reading": "じむしつ",
        "meaning": "office",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "門",
        "reading": "もん",
        "meaning": "gate",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "東",
        "reading": "ひがし",
        "meaning": "east",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "西",
        "reading": "にし",
        "meaning": "west",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "南",
        "reading": "みなみ",
        "meaning": "south",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "北",
        "reading": "きた",
        "meaning": "north",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "どちら",
        "reading": "どちら",
        "meaning": "which way; which one (polite)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite counterpart to どこ/どれ. Used for direction, choosing between two items, or politely asking someone's name/country/company."
      },
      {
        "front": "こちら",
        "reading": "こちら",
        "meaning": "this way; this person (polite)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite counterpart to ここ/これ. Used for direction, polite choices, and introducing people ('this is Mr. Tanaka')."
      },
      {
        "front": "そちら",
        "reading": "そちら",
        "meaning": "that way (polite)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite counterpart to そこ/それ. Used for listener's direction, company, or the other party on the phone."
      },
      {
        "front": "あちら",
        "reading": "あちら",
        "meaning": "that way over there (polite)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "いる",
        "reading": "いる",
        "meaning": "to exist (animate: people, animals)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "庭に猫がいます。",
          "reading": "にわにねこがいます。",
          "en": "There is a cat in the garden. (animate)"
        }
      },
      {
        "front": "どこか",
        "reading": "どこか",
        "meaning": "somewhere",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "どこにも",
        "reading": "どこにも",
        "meaning": "nowhere (+ negative)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "With negative",
        "example": {
          "jp": "鍵がどこにもありません。",
          "reading": "かぎがどこにもありません。",
          "en": "My keys aren't anywhere."
        }
      },
      {
        "front": "だれか",
        "reading": "だれか",
        "meaning": "someone",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "More natural than book's どなたか"
      }
    ]
  },
  {
    "lesson": 5,
    "deckName": "Lesson 05 · Counting, Colors & Quantities",
    "titleJp": "あかい りんごは いくつ ありますか",
    "titleEn": "Counting, Colors & Quantities",
    "coreCount": 24,
    "usefulCount": 12,
    "keptCount": 36,
    "skippedCount": 6,
    "words": [
      {
        "front": "りんご",
        "reading": "りんご",
        "meaning": "apple",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "みかん",
        "reading": "みかん",
        "meaning": "mandarin orange",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "バナナ",
        "reading": "バナナ",
        "meaning": "banana",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "子ども",
        "reading": "こども",
        "meaning": "child, children",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "一人",
        "reading": "ひとり",
        "meaning": "one person; alone",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "一人で日本へ行きました。",
          "reading": "ひとりでにほんへいきました。",
          "en": "I went to Japan alone."
        }
      },
      {
        "front": "二人",
        "reading": "ふたり",
        "meaning": "two people",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "みんな",
        "reading": "みんな",
        "meaning": "everyone, everybody",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "小学校",
        "reading": "しょうがっこう",
        "meaning": "elementary school",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "生徒",
        "reading": "せいと",
        "meaning": "pupil, student (middle/high school)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "皿",
        "reading": "さら",
        "meaning": "plate, dish",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "茶碗",
        "reading": "ちゃわん",
        "meaning": "rice bowl",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "はがき",
        "reading": "はがき",
        "meaning": "postcard",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "封筒",
        "reading": "ふうとう",
        "meaning": "envelope",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "切手",
        "reading": "きって",
        "meaning": "postage stamp",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "ハンカチ",
        "reading": "ハンカチ",
        "meaning": "handkerchief",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "自転車",
        "reading": "じてんしゃ",
        "meaning": "bicycle",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "カメラ",
        "reading": "カメラ",
        "meaning": "camera",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "雑誌",
        "reading": "ざっし",
        "meaning": "magazine",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "瓶",
        "reading": "びん",
        "meaning": "bottle",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "虫",
        "reading": "むし",
        "meaning": "insect, bug",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "いくつ",
        "reading": "いくつ",
        "meaning": "how many; how old",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "赤い",
        "reading": "あかい",
        "meaning": "red",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "青い",
        "reading": "あおい",
        "meaning": "blue, green (traffic light)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "白い",
        "reading": "しろい",
        "meaning": "white",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "黒い",
        "reading": "くろい",
        "meaning": "black",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "黄色い",
        "reading": "きいろい",
        "meaning": "yellow",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "たくさん",
        "reading": "たくさん",
        "meaning": "a lot, many, much",
        "pos": "adv/noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "少し",
        "reading": "すこし",
        "meaning": "a little, a few",
        "pos": "adv/noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "日本語が少し分かります。",
          "reading": "にほんごがすこしわかります。",
          "en": "I understand a little Japanese."
        }
      },
      {
        "front": "大勢",
        "reading": "おおぜい",
        "meaning": "many people, a crowd",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "useful",
        "note": "",
        "example": {
          "jp": "公園に大勢の人がいます。",
          "reading": "こうえんにおおぜいのひとがいます。",
          "en": "There are many people in the park."
        }
      },
      {
        "front": "そう",
        "reading": "そう",
        "meaning": "so, that way",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "〜人（人数）",
        "reading": "〜にん",
        "meaning": "counter for people (3+)",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "1=ひとり, 2=ふたり, 4=よにん"
      },
      {
        "front": "〜枚",
        "reading": "〜まい",
        "meaning": "counter for flat objects",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "〜台",
        "reading": "〜だい",
        "meaning": "counter for machines/vehicles",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "〜冊",
        "reading": "〜さつ",
        "meaning": "counter for books/notebooks",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "〜本",
        "reading": "〜ほん",
        "meaning": "counter for long cylindrical items",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "ぼん / ぽん on 1, 3, 6, 8, 10"
      },
      {
        "front": "〜匹",
        "reading": "〜ひき",
        "meaning": "counter for small animals",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "びき / ぴき on 1, 3, 6, 8, 10"
      }
    ]
  },
  {
    "lesson": 6,
    "deckName": "Lesson 06 · Shopping, Prices & Adjectives",
    "titleJp": "ばらの 花は 一本 いくらですか",
    "titleEn": "Shopping, Prices & Adjectives",
    "coreCount": 26,
    "usefulCount": 5,
    "keptCount": 31,
    "skippedCount": 7,
    "words": [
      {
        "front": "花",
        "reading": "はな",
        "meaning": "flower",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "庭にきれいな花が咲いています。",
          "reading": "にわにきれいなはながさいています。",
          "en": "Pretty flowers are blooming in the garden."
        }
      },
      {
        "front": "店",
        "reading": "みせ",
        "meaning": "shop, store",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "お金",
        "reading": "おかね",
        "meaning": "money",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "百",
        "reading": "ひゃく",
        "meaning": "hundred (100)",
        "pos": "number",
        "jlpt": "N5",
        "priority": "core",
        "note": "300=さんびゃく, 600=ろっぴゃく, 800=はっぴゃく"
      },
      {
        "front": "千",
        "reading": "せん",
        "meaning": "thousand (1,000)",
        "pos": "number",
        "jlpt": "N5",
        "priority": "core",
        "note": "3000=さんぜん, 8000=はっせん"
      },
      {
        "front": "一万",
        "reading": "いちまん",
        "meaning": "ten thousand (10,000)",
        "pos": "number",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ボールペン",
        "reading": "ボールペン",
        "meaning": "ballpoint pen",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "本屋",
        "reading": "ほんや",
        "meaning": "bookstore",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "薬",
        "reading": "くすり",
        "meaning": "medicine",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "毎晩、薬を飲みます。",
          "reading": "まいばん、くすりをのみます。",
          "en": "I take medicine every night."
        }
      },
      {
        "front": "薬局",
        "reading": "やっきょく",
        "meaning": "pharmacy, drugstore",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Modern speech prefers 薬局 over book's くすりや"
      },
      {
        "front": "水",
        "reading": "みず",
        "meaning": "cold water",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "お湯",
        "reading": "おゆ",
        "meaning": "hot water",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Hot water (cold water: 水)",
        "example": {
          "jp": "お湯を沸かしてください。",
          "reading": "おゆをわかしてください。",
          "en": "Please boil some water."
        }
      },
      {
        "front": "いくら",
        "reading": "いくら",
        "meaning": "how much (price)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "大きい",
        "reading": "おおきい",
        "meaning": "big, large",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "小さい",
        "reading": "ちいさい",
        "meaning": "small, little",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "高い",
        "reading": "たかい",
        "meaning": "expensive; tall, high",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "このかばんは高いです。",
          "reading": "このかばんはたかいです。",
          "en": "This bag is expensive. (also 'tall')"
        }
      },
      {
        "front": "安い",
        "reading": "やすい",
        "meaning": "cheap, inexpensive",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "長い",
        "reading": "ながい",
        "meaning": "long",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "短い",
        "reading": "みじかい",
        "meaning": "short (length)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "太い",
        "reading": "ふとい",
        "meaning": "thick, fat (cylindrical)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "細い",
        "reading": "ほそい",
        "meaning": "thin, slender",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "冷たい",
        "reading": "つめたい",
        "meaning": "cold (to the touch / drinks)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Touch / drinks (weather: 寒い)",
        "example": {
          "jp": "冷たい水が飲みたいです。",
          "reading": "つめたいみずがのみたいです。",
          "en": "I want to drink cold water. (touch)"
        }
      },
      {
        "front": "熱い",
        "reading": "あつい",
        "meaning": "hot (to the touch / drinks)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Touch / drinks (weather: 暑い)",
        "example": {
          "jp": "このお茶は熱いです。",
          "reading": "このおちゃはあついです。",
          "en": "This tea is hot. (touch/drinks)"
        }
      },
      {
        "front": "きれい",
        "reading": "きれい",
        "meaning": "clean; pretty, beautiful",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Ends in い, but conjugates as な-adj",
        "example": {
          "jp": "きれいな花ですね。",
          "reading": "きれいなはなですね。",
          "en": "What a pretty flower! (na-adj)"
        }
      },
      {
        "front": "丈夫",
        "reading": "じょうぶ",
        "meaning": "strong, sturdy, durable",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "useful",
        "note": "",
        "example": {
          "jp": "この靴は丈夫です。",
          "reading": "このくつはじょうぶです。",
          "en": "These shoes are sturdy."
        }
      },
      {
        "front": "買う",
        "reading": "かう",
        "meaning": "to buy",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ください",
        "reading": "ください",
        "meaning": "Please give me / polite request",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Lit. 'lower to me' (honorific). Use with を to request items (水をください) or with 〜て for actions. More direct than お願いします for ordering/buying."
      },
      {
        "front": "全部",
        "reading": "ぜんぶ",
        "meaning": "all, everything, in total",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ありがとうございます",
        "reading": "ありがとうございます",
        "meaning": "Thank you very much (present/ongoing)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Present tense for something happening now or general thanks; switch to past ありがとうございました once a favor, meal, or service has finished."
      },
      {
        "front": "それでは",
        "reading": "それでは",
        "meaning": "well then",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "〜円",
        "reading": "〜えん",
        "meaning": "Japanese yen",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      }
    ]
  },
  {
    "lesson": 7,
    "deckName": "Lesson 07 · Calendar, Dates, Seasons & Motion",
    "titleJp": "あなたは あした どこへ いきますか",
    "titleEn": "Calendar, Dates, Seasons & Motion",
    "coreCount": 33,
    "usefulCount": 2,
    "keptCount": 35,
    "skippedCount": 3,
    "words": [
      {
        "front": "今日",
        "reading": "きょう",
        "meaning": "today",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "明日",
        "reading": "あした",
        "meaning": "tomorrow",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "あさって",
        "reading": "あさって",
        "meaning": "day after tomorrow",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "昨日",
        "reading": "きのう",
        "meaning": "yesterday",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "おととい",
        "reading": "おととい",
        "meaning": "day before yesterday",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "今月",
        "reading": "こんげつ",
        "meaning": "this month",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "来月",
        "reading": "らいげつ",
        "meaning": "next month",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "先月",
        "reading": "せんげつ",
        "meaning": "last month",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "今年",
        "reading": "ことし",
        "meaning": "this year",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "一年",
        "reading": "いちねん",
        "meaning": "one year",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "一か月",
        "reading": "いっかげつ",
        "meaning": "one month (duration)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "一週間",
        "reading": "いっしゅうかん",
        "meaning": "one week",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "一日",
        "reading": "いちにち",
        "meaning": "one day (duration)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Duration (1st of month is ついたち)"
      },
      {
        "front": "誕生日",
        "reading": "たんじょうび",
        "meaning": "birthday",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "国",
        "reading": "くに",
        "meaning": "country; hometown",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "大学",
        "reading": "だいがく",
        "meaning": "university, college",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "銀行",
        "reading": "ぎんこう",
        "meaning": "bank",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "大使館",
        "reading": "たいしかん",
        "meaning": "embassy",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "ホテル",
        "reading": "ホテル",
        "meaning": "hotel",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "アパート",
        "reading": "アパート",
        "meaning": "apartment (low-rise)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Low-rise apartment (high-rise: マンション)"
      },
      {
        "front": "春",
        "reading": "はる",
        "meaning": "spring",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "夏",
        "reading": "なつ",
        "meaning": "summer",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "秋",
        "reading": "あき",
        "meaning": "autumn, fall",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "冬",
        "reading": "ふゆ",
        "meaning": "winter",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "いつ",
        "reading": "いつ",
        "meaning": "when",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "暖かい",
        "reading": "あたたかい",
        "meaning": "warm (weather)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "暑い",
        "reading": "あつい",
        "meaning": "hot (weather)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Weather (touch / drinks: 熱い)",
        "example": {
          "jp": "今日はとても暑いです。",
          "reading": "きょうはとてもあついです。",
          "en": "It's very hot today. (weather)"
        }
      },
      {
        "front": "涼しい",
        "reading": "すずしい",
        "meaning": "cool (weather)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "寒い",
        "reading": "さむい",
        "meaning": "cold (weather)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Weather (touch / drinks: 冷たい)",
        "example": {
          "jp": "冬はとても寒いです。",
          "reading": "ふゆはとてもさむいです。",
          "en": "Winter is very cold. (weather)"
        }
      },
      {
        "front": "行く",
        "reading": "いく",
        "meaning": "to go",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "明日、京都へ行きます。",
          "reading": "あした、きょうとへいきます。",
          "en": "I'm going to Kyoto tomorrow."
        }
      },
      {
        "front": "来る",
        "reading": "くる",
        "meaning": "to come",
        "pos": "verb-kuru",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "友だちが家に来ます。",
          "reading": "ともだちがうちにきます。",
          "en": "My friend is coming to my house."
        }
      },
      {
        "front": "入る",
        "reading": "はいる",
        "meaning": "to enter, go into",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Godan -ru verb (takes に)",
        "example": {
          "jp": "部屋に入ってください。",
          "reading": "へやにはいってください。",
          "en": "Please come into the room. (takes に)"
        }
      },
      {
        "front": "始まる",
        "reading": "はじまる",
        "meaning": "to begin, start (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "授業は九時に始まります。",
          "reading": "じゅぎょうはくじにはじまります。",
          "en": "Class starts at nine. (intr.)"
        }
      },
      {
        "front": "生まれる",
        "reading": "うまれる",
        "meaning": "to be born",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "〜歳",
        "reading": "〜さい",
        "meaning": "years old (age counter)",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "20 years old = はたち"
      }
    ]
  },
  {
    "lesson": 8,
    "deckName": "Lesson 08 · Days of Week, Hobbies & Core Verbs",
    "titleJp": "日よう日には なにを しますか",
    "titleEn": "Days of Week, Hobbies & Core Verbs",
    "coreCount": 37,
    "usefulCount": 6,
    "keptCount": 43,
    "skippedCount": 5,
    "words": [
      {
        "front": "毎日",
        "reading": "まいにち",
        "meaning": "every day",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "仕事",
        "reading": "しごと",
        "meaning": "work, job",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "勉強",
        "reading": "べんきょう",
        "meaning": "study",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "毎日、日本語を勉強します。",
          "reading": "まいにち、にほんごをべんきょうします。",
          "en": "I study Japanese every day."
        }
      },
      {
        "front": "公園",
        "reading": "こうえん",
        "meaning": "park",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "運動",
        "reading": "うんどう",
        "meaning": "exercise, sports",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "散歩",
        "reading": "さんぽ",
        "meaning": "a walk, stroll",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "朝、公園を散歩します。",
          "reading": "あさ、こうえんをさんぽします。",
          "en": "I take a walk in the park in the morning."
        }
      },
      {
        "front": "掃除",
        "reading": "そうじ",
        "meaning": "cleaning",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "洗濯",
        "reading": "せんたく",
        "meaning": "laundry",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "買い物",
        "reading": "かいもの",
        "meaning": "shopping",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "手紙",
        "reading": "てがみ",
        "meaning": "letter",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "歌",
        "reading": "うた",
        "meaning": "song",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ピアノ",
        "reading": "ピアノ",
        "meaning": "piano",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "パン",
        "reading": "パン",
        "meaning": "bread",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "お茶",
        "reading": "おちゃ",
        "meaning": "tea (especially green tea)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "お菓子",
        "reading": "おかし",
        "meaning": "sweets, snacks, candy",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "どう",
        "reading": "どう",
        "meaning": "how",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "どんな",
        "reading": "どんな",
        "meaning": "what kind of (+ noun)",
        "pos": "adnominal",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "難しい",
        "reading": "むずかしい",
        "meaning": "difficult, hard",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "面白い",
        "reading": "おもしろい",
        "meaning": "interesting, funny",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "忙しい",
        "reading": "いそがしい",
        "meaning": "busy",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "楽しい",
        "reading": "たのしい",
        "meaning": "fun, enjoyable",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "広い",
        "reading": "ひろい",
        "meaning": "wide, spacious",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "狭い",
        "reading": "せまい",
        "meaning": "narrow, cramped",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "低い",
        "reading": "ひくい",
        "meaning": "low, short (height)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "新しい",
        "reading": "あたらしい",
        "meaning": "new",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "古い",
        "reading": "ふるい",
        "meaning": "old (things, not people)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "おいしい",
        "reading": "おいしい",
        "meaning": "delicious, tasty",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "まずい",
        "reading": "まずい",
        "meaning": "bad-tasting; awkward",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Blunt — use lightly"
      },
      {
        "front": "厚い",
        "reading": "あつい",
        "meaning": "thick (books, clothes)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Thickness (temperature: 熱い/暑い)",
        "example": {
          "jp": "これは厚い本です。",
          "reading": "これはあついほんです。",
          "en": "This is a thick book."
        }
      },
      {
        "front": "薄い",
        "reading": "うすい",
        "meaning": "thin; light (flavor/color)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "useful",
        "note": "",
        "example": {
          "jp": "このコーヒーは薄いです。",
          "reading": "このコーヒーはうすいです。",
          "en": "This coffee is weak/thin."
        }
      },
      {
        "front": "する",
        "reading": "する",
        "meaning": "to do",
        "pos": "verb-suru",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "読む",
        "reading": "よむ",
        "meaning": "to read",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "書く",
        "reading": "かく",
        "meaning": "to write, draw",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "見る",
        "reading": "みる",
        "meaning": "to see, look, watch",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "聞く",
        "reading": "きく",
        "meaning": "to listen, hear; to ask",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "先生に質問を聞きます。",
          "reading": "せんせいにしつもんをききます。",
          "en": "I ask the teacher a question. (also 'listen')"
        }
      },
      {
        "front": "弾く",
        "reading": "ひく",
        "meaning": "to play (stringed/keyboard instrument)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "useful",
        "note": "",
        "example": {
          "jp": "姉はピアノが弾けます。",
          "reading": "あねはピアノがひけます。",
          "en": "My older sister can play the piano."
        }
      },
      {
        "front": "歌う",
        "reading": "うたう",
        "meaning": "to sing",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "食べる",
        "reading": "たべる",
        "meaning": "to eat",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "飲む",
        "reading": "のむ",
        "meaning": "to drink; take (medicine)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "朝ごはんのあとで薬を飲みます。",
          "reading": "あさごはんのあとでくすりをのみます。",
          "en": "I take medicine after breakfast."
        }
      },
      {
        "front": "大変",
        "reading": "たいへん",
        "meaning": "very; tough, hard",
        "pos": "adv/na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "日本の生活は大変ですが、楽しいです。",
          "reading": "にほんのせいかつはたいへんですが、たのしいです。",
          "en": "Life in Japan is tough, but fun."
        }
      },
      {
        "front": "あまり",
        "reading": "あまり",
        "meaning": "not very (+ negative)",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Always with negative",
        "example": {
          "jp": "この映画はあまり面白くないです。",
          "reading": "このえいがはあまりおもしろくないです。",
          "en": "This movie isn't very interesting. (+ neg.)"
        }
      },
      {
        "front": "しかし",
        "reading": "しかし",
        "meaning": "however, but",
        "pos": "conj",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "どこへも",
        "reading": "どこへも",
        "meaning": "nowhere (direction, + neg.)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "With negative",
        "example": {
          "jp": "日曜日はどこへも行きません。",
          "reading": "にちようびはどこへもいきません。",
          "en": "I'm not going anywhere on Sunday."
        }
      }
    ]
  },
  {
    "lesson": 9,
    "deckName": "Lesson 09 · Time, Daily Routine & Transit",
    "titleJp": "わたしは あさ 早く おきます",
    "titleEn": "Time, Daily Routine & Transit",
    "coreCount": 41,
    "usefulCount": 4,
    "keptCount": 45,
    "skippedCount": 3,
    "words": [
      {
        "front": "朝",
        "reading": "あさ",
        "meaning": "morning",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "今",
        "reading": "いま",
        "meaning": "now",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "夜",
        "reading": "よる",
        "meaning": "night, evening",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "毎朝",
        "reading": "まいあさ",
        "meaning": "every morning",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "毎晩",
        "reading": "まいばん",
        "meaning": "every evening, every night",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "今朝",
        "reading": "けさ",
        "meaning": "this morning",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ゆうべ",
        "reading": "ゆうべ",
        "meaning": "last night",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "午前",
        "reading": "ごぜん",
        "meaning": "morning, A.M.",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "午後",
        "reading": "ごご",
        "meaning": "afternoon, P.M.",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "昼休み",
        "reading": "ひるやすみ",
        "meaning": "lunch break",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "授業",
        "reading": "じゅぎょう",
        "meaning": "class, lesson",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "バス",
        "reading": "バス",
        "meaning": "bus",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "飛行機",
        "reading": "ひこうき",
        "meaning": "airplane",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "会社",
        "reading": "かいしゃ",
        "meaning": "company, office",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "色",
        "reading": "いろ",
        "meaning": "color",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "大人",
        "reading": "おとな",
        "meaning": "adult",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "病気",
        "reading": "びょうき",
        "meaning": "illness, sickness",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "体",
        "reading": "からだ",
        "meaning": "body",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "町",
        "reading": "まち",
        "meaning": "town, city",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "音",
        "reading": "おと",
        "meaning": "sound, noise",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "半年",
        "reading": "はんとし",
        "meaning": "half a year",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "どのぐらい",
        "reading": "どのぐらい",
        "meaning": "how long / how much",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "早い",
        "reading": "はやい",
        "meaning": "early",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Early (fast: 速い)",
        "example": {
          "jp": "今日は早く起きました。",
          "reading": "きょうははやくおきました。",
          "en": "I woke up early today."
        }
      },
      {
        "front": "遅い",
        "reading": "おそい",
        "meaning": "late; slow",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "昨日、帰るのが遅かったです。",
          "reading": "きのう、かえるのがおそかったです。",
          "en": "I got home late yesterday."
        }
      },
      {
        "front": "暗い",
        "reading": "くらい",
        "meaning": "dark",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "汚い",
        "reading": "きたない",
        "meaning": "dirty",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "寂しい",
        "reading": "さびしい",
        "meaning": "lonely",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "元気",
        "reading": "げんき",
        "meaning": "healthy, energetic, fine",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "お元気ですか。",
          "reading": "おげんきですか。",
          "en": "How are you?"
        }
      },
      {
        "front": "にぎやか",
        "reading": "にぎやか",
        "meaning": "lively, bustling",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "新宿はとてもにぎやかです。",
          "reading": "しんじゅくはとてもにぎやかです。",
          "en": "Shinjuku is very lively."
        }
      },
      {
        "front": "静か",
        "reading": "しずか",
        "meaning": "quiet",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "図書館は静かです。",
          "reading": "としょかんはしずかです。",
          "en": "The library is quiet."
        }
      },
      {
        "front": "起きる",
        "reading": "おきる",
        "meaning": "to wake up, get up",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "寝る",
        "reading": "ねる",
        "meaning": "to sleep, go to bed",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "終わる",
        "reading": "おわる",
        "meaning": "to end, finish",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "なる",
        "reading": "なる",
        "meaning": "to become",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "かかる",
        "reading": "かかる",
        "meaning": "to take (time, money)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "家から駅まで十分かかります。",
          "reading": "うちからえきまでじゅっぷんかかります。",
          "en": "It takes 10 minutes from home to the station."
        }
      },
      {
        "front": "歩く",
        "reading": "あるく",
        "meaning": "to walk",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "帰る",
        "reading": "かえる",
        "meaning": "to return home, go back",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Godan -ru verb (かえります, かえって)",
        "example": {
          "jp": "六時に家へ帰ります。",
          "reading": "ろくじにうちへかえります。",
          "en": "I go home at six. (godan -ru)"
        }
      },
      {
        "front": "待つ",
        "reading": "まつ",
        "meaning": "to wait",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "もう",
        "reading": "もう",
        "meaning": "already; no longer",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "もう昼ごはんを食べましたか。",
          "reading": "もうひるごはんをたべましたか。",
          "en": "Have you eaten lunch already?"
        }
      },
      {
        "front": "まだ",
        "reading": "まだ",
        "meaning": "still; not yet (+ neg.)",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "With negative: 'not yet'",
        "example": {
          "jp": "まだ宿題が終わっていません。",
          "reading": "まだしゅくだいがおわっていません。",
          "en": "I haven't finished my homework yet."
        }
      },
      {
        "front": "〜時",
        "reading": "〜じ",
        "meaning": "o'clock (time counter)",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "4=よじ, 7=しちじ, 9=くじ"
      },
      {
        "front": "〜分",
        "reading": "〜ふん",
        "meaning": "minutes (counter)",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "っぷん on 1, 3, 4, 6, 8, 10"
      },
      {
        "front": "〜時間",
        "reading": "〜じかん",
        "meaning": "hours (duration)",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "〜秒",
        "reading": "〜びょう",
        "meaning": "seconds (counter)",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "〜ごろ",
        "reading": "〜ごろ",
        "meaning": "around (approximate time)",
        "pos": "suffix",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      }
    ]
  },
  {
    "lesson": 10,
    "deckName": "Lesson 10 · Weather, Seasons & Comparisons",
    "titleJp": "きのうは あつかったです",
    "titleEn": "Weather, Seasons & Comparisons",
    "coreCount": 22,
    "usefulCount": 6,
    "keptCount": 28,
    "skippedCount": 4,
    "words": [
      {
        "front": "天気",
        "reading": "てんき",
        "meaning": "weather",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "雨",
        "reading": "あめ",
        "meaning": "rain",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "雪",
        "reading": "ゆき",
        "meaning": "snow",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "風",
        "reading": "かぜ",
        "meaning": "wind",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "空",
        "reading": "そら",
        "meaning": "sky",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "雷",
        "reading": "かみなり",
        "meaning": "thunder, lightning",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "気候",
        "reading": "きこう",
        "meaning": "climate",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "季節",
        "reading": "きせつ",
        "meaning": "season",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "月",
        "reading": "つき",
        "meaning": "moon; month",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "同じ",
        "reading": "おなじ",
        "meaning": "same",
        "pos": "noun/adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "私と彼は同じ年です。",
          "reading": "わたしとかれはおなじとしです。",
          "en": "He and I are the same age."
        }
      },
      {
        "front": "都会",
        "reading": "とかい",
        "meaning": "big city, urban area",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "所",
        "reading": "ところ",
        "meaning": "place",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "食べ物",
        "reading": "たべもの",
        "meaning": "food",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "住所",
        "reading": "じゅうしょ",
        "meaning": "address",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "桜",
        "reading": "さくら",
        "meaning": "cherry blossom, sakura",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "物",
        "reading": "もの",
        "meaning": "thing, object (concrete)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "テーブル",
        "reading": "テーブル",
        "meaning": "table",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "いい",
        "reading": "いい",
        "meaning": "good",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Conjugates from よい (よかった, よくない)"
      },
      {
        "front": "悪い",
        "reading": "わるい",
        "meaning": "bad",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "降る",
        "reading": "ふる",
        "meaning": "to fall (rain, snow)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "明日は雨が降るでしょう。",
          "reading": "あしたはあめがふるでしょう。",
          "en": "It will probably rain tomorrow."
        }
      },
      {
        "front": "やむ",
        "reading": "やむ",
        "meaning": "to stop (rain, snow, wind)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "",
        "example": {
          "jp": "やっと雨がやみました。",
          "reading": "やっとあめがやみました。",
          "en": "The rain has finally stopped."
        }
      },
      {
        "front": "晴れる",
        "reading": "はれる",
        "meaning": "to clear up, be sunny",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "曇る",
        "reading": "くもる",
        "meaning": "to become cloudy",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "吹く",
        "reading": "ふく",
        "meaning": "to blow (wind)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "useful",
        "note": "",
        "example": {
          "jp": "今日は強い風が吹いています。",
          "reading": "きょうはつよいかぜがふいています。",
          "en": "A strong wind is blowing today."
        }
      },
      {
        "front": "違う",
        "reading": "ちがう",
        "meaning": "to differ, be wrong",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "いいえ、それは違います。",
          "reading": "いいえ、それはちがいます。",
          "en": "No, that's wrong / different."
        }
      },
      {
        "front": "多分",
        "reading": "たぶん",
        "meaning": "probably, maybe",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "一番",
        "reading": "いちばん",
        "meaning": "most, number one, best",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "夏で一番好きなのは海です。",
          "reading": "なつでいちばんすきなのはうみです。",
          "en": "What I like most about summer is the beach."
        }
      },
      {
        "front": "〜中",
        "reading": "〜じゅう",
        "meaning": "all throughout (一年中)",
        "pos": "suffix",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      }
    ]
  },
  {
    "lesson": 11,
    "deckName": "Lesson 11 · Travel, Leisure & Purpose",
    "titleJp": "日本へ べんきょうに 行きます",
    "titleEn": "Travel, Leisure & Purpose",
    "coreCount": 29,
    "usefulCount": 4,
    "keptCount": 33,
    "skippedCount": 4,
    "words": [
      {
        "front": "父",
        "reading": "ちち",
        "meaning": "father (humble, my own)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "My own father (others': お父さん)"
      },
      {
        "front": "お父さん",
        "reading": "おとうさん",
        "meaning": "father (polite, someone else's)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Someone else's father (own: 父)"
      },
      {
        "front": "友達",
        "reading": "ともだち",
        "meaning": "friend",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "先輩",
        "reading": "せんぱい",
        "meaning": "senior (school/work)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "話",
        "reading": "はなし",
        "meaning": "story, talk, conversation",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "文学",
        "reading": "ぶんがく",
        "meaning": "literature",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "工業",
        "reading": "こうぎょう",
        "meaning": "industry, manufacturing",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "技術",
        "reading": "ぎじゅつ",
        "meaning": "technology, technical skill",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "見物",
        "reading": "けんぶつ",
        "meaning": "sightseeing",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "旅行",
        "reading": "りょこう",
        "meaning": "trip, travel",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "外国",
        "reading": "がいこく",
        "meaning": "foreign country",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "デパート",
        "reading": "デパート",
        "meaning": "department store",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "森",
        "reading": "もり",
        "meaning": "forest",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "海",
        "reading": "うみ",
        "meaning": "sea, ocean, beach",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "田舎",
        "reading": "いなか",
        "meaning": "countryside, hometown",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "自分",
        "reading": "じぶん",
        "meaning": "oneself",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "映画",
        "reading": "えいが",
        "meaning": "movie, film",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "映画館",
        "reading": "えいがかん",
        "meaning": "movie theater, cinema",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "音楽",
        "reading": "おんがく",
        "meaning": "music",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "レストラン",
        "reading": "レストラン",
        "meaning": "restaurant",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "手",
        "reading": "て",
        "meaning": "hand, arm",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "忘れ物",
        "reading": "わすれもの",
        "meaning": "lost/forgotten item",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "習う",
        "reading": "ならう",
        "meaning": "to learn (from someone)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "先生に日本語を習っています。",
          "reading": "せんせいににほんごをならっています。",
          "en": "I'm learning Japanese from a teacher."
        }
      },
      {
        "front": "遊ぶ",
        "reading": "あそぶ",
        "meaning": "to play, hang out",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "泳ぐ",
        "reading": "およぐ",
        "meaning": "to swim",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "働く",
        "reading": "はたらく",
        "meaning": "to work",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "泊まる",
        "reading": "とまる",
        "meaning": "to stay overnight",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Takes に",
        "example": {
          "jp": "京都のホテルに泊まります。",
          "reading": "きょうとのホテルにとまります。",
          "en": "I'll stay at a hotel in Kyoto. (takes に)"
        }
      },
      {
        "front": "出す",
        "reading": "だす",
        "meaning": "to take out; hand in; send (mail)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "レポートを明日出します。",
          "reading": "レポートをあしただします。",
          "en": "I'll hand in the report tomorrow. (tr.)"
        }
      },
      {
        "front": "洗う",
        "reading": "あらう",
        "meaning": "to wash",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "取る",
        "reading": "とる",
        "meaning": "to take, get",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "戻る",
        "reading": "もどる",
        "meaning": "to return, go back",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "出かける",
        "reading": "でかける",
        "meaning": "to go out",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "一緒",
        "reading": "いっしょ",
        "meaning": "together",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      }
    ]
  },
  {
    "lesson": 12,
    "deckName": "Lesson 12 · Transit, Meetings & Everyday Verbs",
    "titleJp": "あれは どこへ 行く バスですか",
    "titleEn": "Transit, Meetings & Everyday Verbs",
    "coreCount": 21,
    "usefulCount": 8,
    "keptCount": 29,
    "skippedCount": 5,
    "words": [
      {
        "front": "約束",
        "reading": "やくそく",
        "meaning": "promise, appointment",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "喫茶店",
        "reading": "きっさてん",
        "meaning": "coffee shop, cafe",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "停留所",
        "reading": "ていりゅうじょ",
        "meaning": "bus stop",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Usually shortened to バス停 today"
      },
      {
        "front": "反対",
        "reading": "はんたい",
        "meaning": "opposite; opposition",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "質問",
        "reading": "しつもん",
        "meaning": "question",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "結婚",
        "reading": "けっこん",
        "meaning": "marriage",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "けんか",
        "reading": "けんか",
        "meaning": "quarrel, fight, argument",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "競争",
        "reading": "きょうそう",
        "meaning": "competition, race",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "母",
        "reading": "はは",
        "meaning": "mother (humble, my own)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "My own mother (others': お母さん)"
      },
      {
        "front": "相談",
        "reading": "そうだん",
        "meaning": "consultation, discussion",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "荷物",
        "reading": "にもつ",
        "meaning": "luggage, baggage, parcel",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "切符",
        "reading": "きっぷ",
        "meaning": "ticket (train/bus)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "着物",
        "reading": "きもの",
        "meaning": "kimono, traditional clothing",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "鍋",
        "reading": "なべ",
        "meaning": "pot, pan; hot pot",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "近い",
        "reading": "ちかい",
        "meaning": "near, close",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "遠い",
        "reading": "とおい",
        "meaning": "far, distant",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "会う",
        "reading": "あう",
        "meaning": "to meet (a person)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes に",
        "example": {
          "jp": "駅で友だちに会います。",
          "reading": "えきでともだちにあいます。",
          "en": "I'm meeting a friend at the station. (takes に)"
        }
      },
      {
        "front": "出る",
        "reading": "でる",
        "meaning": "to leave, exit; appear",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes を for departure point",
        "example": {
          "jp": "八時に家を出ます。",
          "reading": "はちじにうちをでます。",
          "en": "I leave the house at eight. (takes を)"
        }
      },
      {
        "front": "乗る",
        "reading": "のる",
        "meaning": "to ride, board",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes に",
        "example": {
          "jp": "毎朝、電車に乗ります。",
          "reading": "まいあさ、でんしゃにのります。",
          "en": "I take the train every morning. (takes に)"
        }
      },
      {
        "front": "降りる",
        "reading": "おりる",
        "meaning": "to get off, disembark",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes を",
        "example": {
          "jp": "次の駅で降ります。",
          "reading": "つぎのえきでおります。",
          "en": "I'll get off at the next station. (usually を/で)"
        }
      },
      {
        "front": "止まる",
        "reading": "とまる",
        "meaning": "to stop (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "バスが前に止まります。",
          "reading": "バスがまえにとまります。",
          "en": "The bus stops in front. (intr.)"
        }
      },
      {
        "front": "教える",
        "reading": "おしえる",
        "meaning": "to teach, tell, inform",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "道を教えてください。",
          "reading": "みちをおしえてください。",
          "en": "Please tell me the way."
        }
      },
      {
        "front": "話す",
        "reading": "はなす",
        "meaning": "to speak, talk",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "話し合う",
        "reading": "はなしあう",
        "meaning": "to discuss together",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "切る",
        "reading": "きる",
        "meaning": "to cut; hang up (phone)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Godan -ru verb (vs 着る ichidan)",
        "example": {
          "jp": "電話を切ってから寝ました。",
          "reading": "でんわをきってからねました。",
          "en": "I hung up the phone and went to sleep. (godan -ru)"
        }
      },
      {
        "front": "運ぶ",
        "reading": "はこぶ",
        "meaning": "to carry, transport",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "売る",
        "reading": "うる",
        "meaning": "to sell",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "先に",
        "reading": "さきに",
        "meaning": "first, ahead",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ええ",
        "reading": "ええ",
        "meaning": "yes (casual-polite)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      }
    ]
  },
  {
    "lesson": 13,
    "deckName": "Lesson 13 · Morning Routine, Body & Language",
    "titleJp": "何時に うちを 出て、学校へ 来ますか",
    "titleEn": "Morning Routine, Body & Language",
    "coreCount": 34,
    "usefulCount": 12,
    "keptCount": 46,
    "skippedCount": 4,
    "words": [
      {
        "front": "歯",
        "reading": "は",
        "meaning": "tooth, teeth",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "寝る前に歯を磨きます。",
          "reading": "ねるまえにはをみがきます。",
          "en": "I brush my teeth before bed."
        }
      },
      {
        "front": "顔",
        "reading": "かお",
        "meaning": "face",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "朝ごはん",
        "reading": "あさごはん",
        "meaning": "breakfast",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "晩ごはん",
        "reading": "ばんごはん",
        "meaning": "dinner, supper",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "お風呂",
        "reading": "おふろ",
        "meaning": "bath",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "タクシー",
        "reading": "タクシー",
        "meaning": "taxi",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "留学生",
        "reading": "りゅうがくせい",
        "meaning": "international student",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "足",
        "reading": "あし",
        "meaning": "foot, leg",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "鏡",
        "reading": "かがみ",
        "meaning": "mirror",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "箸",
        "reading": "はし",
        "meaning": "chopsticks",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pitch differs from 橋 (bridge)",
        "example": {
          "jp": "日本では箸で食べます。",
          "reading": "にほんでははしでたべます。",
          "en": "In Japan, people eat with chopsticks."
        }
      },
      {
        "front": "辞書",
        "reading": "じしょ",
        "meaning": "dictionary",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "分からない言葉を辞書で引きます。",
          "reading": "わからないことばをじしょでひきます。",
          "en": "I look up unknown words in a dictionary."
        }
      },
      {
        "front": "ひらがな",
        "reading": "ひらがな",
        "meaning": "hiragana syllabary",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "かたかな",
        "reading": "かたかな",
        "meaning": "katakana syllabary",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "漢字",
        "reading": "かんじ",
        "meaning": "kanji characters",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "左",
        "reading": "ひだり",
        "meaning": "left",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "右",
        "reading": "みぎ",
        "meaning": "right",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "洋服",
        "reading": "ようふく",
        "meaning": "Western clothes, clothes",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "風邪",
        "reading": "かぜ",
        "meaning": "a cold (illness)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "風邪を引いてしまいました。",
          "reading": "かぜをひいてしまいました。",
          "en": "I caught a cold."
        }
      },
      {
        "front": "けが",
        "reading": "けが",
        "meaning": "injury, wound",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "ニュース",
        "reading": "ニュース",
        "meaning": "news",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "写真",
        "reading": "しゃしん",
        "meaning": "photograph, photo",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "試合",
        "reading": "しあい",
        "meaning": "match, game",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "名前",
        "reading": "なまえ",
        "meaning": "name",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "先週",
        "reading": "せんしゅう",
        "meaning": "last week",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "磨く",
        "reading": "みがく",
        "meaning": "to brush (teeth), polish",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "休む",
        "reading": "やすむ",
        "meaning": "to rest, be absent",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "開く",
        "reading": "ひらく",
        "meaning": "to open (book, event)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "",
        "example": {
          "jp": "ドアが自動で開きます。",
          "reading": "ドアがじどうであきます。",
          "en": "The door opens automatically. (intr.)"
        }
      },
      {
        "front": "上げる",
        "reading": "あげる",
        "meaning": "to raise (hand); give",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "使う",
        "reading": "つかう",
        "meaning": "to use",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "引く",
        "reading": "ひく",
        "meaning": "to pull; look up (dict.); catch (cold)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "風邪を引かないようにしてください。",
          "reading": "かぜをひかないようにしてください。",
          "en": "Please be careful not to catch a cold."
        }
      },
      {
        "front": "直す",
        "reading": "なおす",
        "meaning": "to fix, repair, correct",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "パソコンを直してもらいました。",
          "reading": "パソコンをなおしてもらいました。",
          "en": "I had my computer fixed. (tr.)"
        }
      },
      {
        "front": "下げる",
        "reading": "さげる",
        "meaning": "to lower (trans.)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "脱ぐ",
        "reading": "ぬぐ",
        "meaning": "to take off (clothes, shoes)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "家では靴を脱ぎます。",
          "reading": "うちではくつをぬぎます。",
          "en": "You take off your shoes inside the house."
        }
      },
      {
        "front": "疲れる",
        "reading": "つかれる",
        "meaning": "to get tired",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "汚れる",
        "reading": "よごれる",
        "meaning": "to get dirty",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "驚く",
        "reading": "おどろく",
        "meaning": "to be surprised",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "死ぬ",
        "reading": "しぬ",
        "meaning": "to die",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Only -ぬ godan verb"
      },
      {
        "front": "勝つ",
        "reading": "かつ",
        "meaning": "to win",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "もらう",
        "reading": "もらう",
        "meaning": "to receive",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "友だちにプレゼントをもらいました。",
          "reading": "ともだちにプレゼントをもらいました。",
          "en": "I received a present from a friend."
        }
      },
      {
        "front": "喜ぶ",
        "reading": "よろこぶ",
        "meaning": "to be glad, rejoice",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "盗む",
        "reading": "ぬすむ",
        "meaning": "to steal",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "いつも",
        "reading": "いつも",
        "meaning": "always",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "さっき",
        "reading": "さっき",
        "meaning": "a little while ago",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "さっき、田中さんから電話がありました。",
          "reading": "さっき、たなかさんからでんわがありました。",
          "en": "Tanaka called a little while ago."
        }
      },
      {
        "front": "そして",
        "reading": "そして",
        "meaning": "and then",
        "pos": "conj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "それから",
        "reading": "それから",
        "meaning": "after that, and also",
        "pos": "conj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "それで",
        "reading": "それで",
        "meaning": "so, because of that",
        "pos": "conj",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      }
    ]
  },
  {
    "lesson": 14,
    "deckName": "Lesson 14 · Requests, Classroom & Daily Actions",
    "titleJp": "この 本を かして ください",
    "titleEn": "Requests, Classroom & Daily Actions",
    "coreCount": 31,
    "usefulCount": 5,
    "keptCount": 36,
    "skippedCount": 5,
    "words": [
      {
        "front": "数学",
        "reading": "すうがく",
        "meaning": "mathematics",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "棚",
        "reading": "たな",
        "meaning": "shelf",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "曜日",
        "reading": "ようび",
        "meaning": "day of the week",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "番号",
        "reading": "ばんごう",
        "meaning": "number (phone, seat, etc.)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "クラス",
        "reading": "クラス",
        "meaning": "class",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "来週",
        "reading": "らいしゅう",
        "meaning": "next week",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ほか",
        "reading": "ほか",
        "meaning": "other, another",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "窓",
        "reading": "まど",
        "meaning": "window",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "医者",
        "reading": "いしゃ",
        "meaning": "doctor, physician",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "駐車場",
        "reading": "ちゅうしゃじょう",
        "meaning": "parking lot",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "野球",
        "reading": "やきゅう",
        "meaning": "baseball",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "味",
        "reading": "あじ",
        "meaning": "taste, flavor",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "濃い",
        "reading": "こい",
        "meaning": "thick, strong (taste/color)",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "明るい",
        "reading": "あかるい",
        "meaning": "bright; cheerful",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "甘い",
        "reading": "あまい",
        "meaning": "sweet",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "辛い",
        "reading": "からい",
        "meaning": "spicy, hot",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "借りる",
        "reading": "かりる",
        "meaning": "to borrow, rent",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "図書館で本を借りました。",
          "reading": "としょかんでほんをかりました。",
          "en": "I borrowed a book from the library."
        }
      },
      {
        "front": "貸す",
        "reading": "かす",
        "meaning": "to lend",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "ペンを貸してもらえますか。",
          "reading": "ペンをかしてもらえますか。",
          "en": "Could you lend me a pen?"
        }
      },
      {
        "front": "見せる",
        "reading": "みせる",
        "meaning": "to show",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "返す",
        "reading": "かえす",
        "meaning": "to return (an item)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Return an item (go home: 帰る)",
        "example": {
          "jp": "明日、この本を返します。",
          "reading": "あした、このほんをかえします。",
          "en": "I'll return this book tomorrow. (item)"
        }
      },
      {
        "front": "分かる",
        "reading": "わかる",
        "meaning": "to understand",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes が",
        "example": {
          "jp": "意味がよく分かりました。",
          "reading": "いみがよくわかりました。",
          "en": "I understood the meaning well. (takes が)"
        }
      },
      {
        "front": "開ける",
        "reading": "あける",
        "meaning": "to open (transitive)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "暑いから窓を開けましょう。",
          "reading": "あついからまどをあけましょう。",
          "en": "It's hot, so let's open the window. (tr.)"
        }
      },
      {
        "front": "つける",
        "reading": "つける",
        "meaning": "to turn on (light/device)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "暗いので電気をつけます。",
          "reading": "くらいのででんきをつけます。",
          "en": "It's dark, so I'll turn on the light. (tr.)"
        }
      },
      {
        "front": "手伝う",
        "reading": "てつだう",
        "meaning": "to help, assist",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "片付ける",
        "reading": "かたづける",
        "meaning": "to tidy up, put away",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "週末に部屋を片付けます。",
          "reading": "しゅうまつにへやをかたづけます。",
          "en": "I'll tidy up my room on the weekend."
        }
      },
      {
        "front": "持つ",
        "reading": "もつ",
        "meaning": "to hold, carry, have",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "捨てる",
        "reading": "すてる",
        "meaning": "to throw away",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "呼ぶ",
        "reading": "よぶ",
        "meaning": "to call, invite",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "止める",
        "reading": "とめる",
        "meaning": "to stop (transitive), park",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "ここに車を止めないでください。",
          "reading": "ここにくるまをとめないでください。",
          "en": "Please don't park your car here. (tr.)"
        }
      },
      {
        "front": "やる",
        "reading": "やる",
        "meaning": "to do (casual)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "置く",
        "reading": "おく",
        "meaning": "to put, place",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ちょっと",
        "reading": "ちょっと",
        "meaning": "A little / one moment / (soft refusal)",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Literally 'a little', but often used to (1) get attention, (2) ask for a moment, or (3) gently decline (今日はちょっと…) without saying a blunt いいえ.",
        "example": {
          "jp": "ちょっと待ってください。",
          "reading": "ちょっとまってください。",
          "en": "Please wait a moment."
        }
      },
      {
        "front": "まず",
        "reading": "まず",
        "meaning": "first of all",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "すみません",
        "reading": "すみません",
        "meaning": "Excuse me / I'm sorry / thank you (for trouble)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Multi-purpose social softener: (1) getting attention, (2) light apology, or (3) thanking someone for going out of their way. Lighter than ごめんなさい for personal faults; use 申し訳ありません for serious apologies."
      },
      {
        "front": "お願いします",
        "reading": "おねがいします",
        "meaning": "Please (polite request / entrusting)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Lit. 'I humbly make a request'. Softer and more polite than ください when asking a favor, service, or entrusting something to someone."
      },
      {
        "front": "失礼します",
        "reading": "しつれいします",
        "meaning": "Excuse me (entering, leaving, interrupting)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Lit. 'I commit a rudeness'. Used when entering/leaving a room or office, hanging up a call, or interrupting politely. Use past 失礼しました afterward.",
        "example": {
          "jp": "お先に失礼します。",
          "reading": "おさきにしつれいします。",
          "en": "Excuse me for leaving first."
        }
      }
    ]
  },
  {
    "lesson": 15,
    "deckName": "Lesson 15 · Greetings, Quoting & Communication",
    "titleJp": "えいごで 何と 言いますか",
    "titleEn": "Greetings, Quoting & Communication",
    "coreCount": 21,
    "usefulCount": 6,
    "keptCount": 27,
    "skippedCount": 5,
    "words": [
      {
        "front": "時",
        "reading": "とき",
        "meaning": "time, when",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "あいさつ",
        "reading": "あいさつ",
        "meaning": "greeting",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "昼間",
        "reading": "ひるま",
        "meaning": "daytime",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "返事",
        "reading": "へんじ",
        "meaning": "reply, answer",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "牛",
        "reading": "うし",
        "meaning": "cow, cattle",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "豚",
        "reading": "ぶた",
        "meaning": "pig",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "言う",
        "reading": "いう",
        "meaning": "to say, tell",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "これは日本語で何と言いますか。",
          "reading": "これはにほんごでなんといいますか。",
          "en": "How do you say this in Japanese?"
        }
      },
      {
        "front": "知る",
        "reading": "しる",
        "meaning": "to know, get to know",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Use 知っている for 'know'",
        "example": {
          "jp": "その店を知っていますか。",
          "reading": "そのみせをしっていますか。",
          "en": "Do you know that shop? (use 知っている)"
        }
      },
      {
        "front": "別れる",
        "reading": "わかれる",
        "meaning": "to part, break up",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "頼む",
        "reading": "たのむ",
        "meaning": "to ask a favor, request",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "友だちに手伝いを頼みました。",
          "reading": "ともだちにてつだいをたのみました。",
          "en": "I asked a friend for help."
        }
      },
      {
        "front": "答える",
        "reading": "こたえる",
        "meaning": "to answer, reply",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "謝る",
        "reading": "あやまる",
        "meaning": "to apologize",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "もっと",
        "reading": "もっと",
        "meaning": "more",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ゆっくり",
        "reading": "ゆっくり",
        "meaning": "slowly; leisurely",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "よく",
        "reading": "よく",
        "meaning": "well; often",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "また",
        "reading": "また",
        "meaning": "again",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "初めて",
        "reading": "はじめて",
        "meaning": "for the first time",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "おはようございます",
        "reading": "おはようございます",
        "meaning": "Good morning (polite; start of shift)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Casual form おはよう is only for close friends/family. In some workplaces it is used as the first greeting of the day even in the afternoon."
      },
      {
        "front": "こんばんは",
        "reading": "こんばんは",
        "meaning": "Good evening (after dark)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Written with は, pronounced wa. Used after sunset with acquaintances or strangers — rarely with close family or friends at home."
      },
      {
        "front": "おやすみなさい",
        "reading": "おやすみなさい",
        "meaning": "good night",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "さようなら",
        "reading": "さようなら",
        "meaning": "Farewell / goodbye (long or formal parting)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Heavier than casual 'bye' — implies a long, formal, or permanent parting (or teacher-to-student dismissal). For everyday partings, use じゃあね, またね, or 失礼します."
      },
      {
        "front": "どういたしまして",
        "reading": "どういたしまして",
        "meaning": "You're welcome (formal/textbook)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Correct but can sound stiff in casual speech. Natives more often say いえいえ ('no, not at all'), こちらこそ ('likewise'), or とんでもないです."
      },
      {
        "front": "ごめんなさい",
        "reading": "ごめんなさい",
        "meaning": "I'm sorry (personal apology)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Warmer and more personal than すみません, used with friends/family for a real mistake. Too casual for bosses, clients, or strangers (use すみません / 申し訳ありません)."
      },
      {
        "front": "いただきます",
        "reading": "いただきます",
        "meaning": "Before eating/drinking (gratitude phrase)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Lit. 'I humbly receive'. Expresses gratitude for the meal and everyone who prepared it. Said before eating/drinking."
      },
      {
        "front": "ごちそうさま",
        "reading": "ごちそうさま",
        "meaning": "After eating/drinking (gratitude phrase)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Lit. 'it was a feast'. Expresses gratitude after finishing a meal. Add でした (ごちそうさまでした) to be polite to hosts or staff."
      },
      {
        "front": "行ってまいります",
        "reading": "いってまいります",
        "meaning": "I'm heading out (polite, leaving home/office)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Humble polite form of 行ってきます. Signals you are leaving home/work and will return. Casual/family version: 行ってきます (reply: 行ってらっしゃい)."
      },
      {
        "front": "ただいま",
        "reading": "ただいま",
        "meaning": "I'm back (returning home/office)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Short for ただいま戻りました ('I have just returned'). Said when arriving back at your own home or base (reply: おかえり / おかえりなさい)."
      }
    ]
  },
  {
    "lesson": 16,
    "deckName": "Lesson 16 · Progressive State, Family & Jobs",
    "titleJp": "雨が ふって います",
    "titleEn": "Progressive State, Family & Jobs",
    "coreCount": 17,
    "usefulCount": 6,
    "keptCount": 23,
    "skippedCount": 3,
    "words": [
      {
        "front": "食堂",
        "reading": "しょくどう",
        "meaning": "cafeteria, dining hall",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "食事",
        "reading": "しょくじ",
        "meaning": "meal",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "シャワー",
        "reading": "シャワー",
        "meaning": "shower",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "社長",
        "reading": "しゃちょう",
        "meaning": "company president, CEO",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "お母さん",
        "reading": "おかあさん",
        "meaning": "mother (polite)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Someone else's mother (own: 母)"
      },
      {
        "front": "お兄さん",
        "reading": "おにいさん",
        "meaning": "older brother (polite)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Someone else's older brother (own: 兄)"
      },
      {
        "front": "兄",
        "reading": "あに",
        "meaning": "older brother (humble)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "My own older brother (others': お兄さん)"
      },
      {
        "front": "お姉さん",
        "reading": "おねえさん",
        "meaning": "older sister (polite)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Someone else's older sister (own: 姉)"
      },
      {
        "front": "姉",
        "reading": "あね",
        "meaning": "older sister (humble)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "My own older sister (others': お姉さん)"
      },
      {
        "front": "弟",
        "reading": "おとうと",
        "meaning": "younger brother",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "妹",
        "reading": "いもうと",
        "meaning": "younger sister",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "研究",
        "reading": "けんきゅう",
        "meaning": "research",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "政府",
        "reading": "せいふ",
        "meaning": "government",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "中学校",
        "reading": "ちゅうがっこう",
        "meaning": "junior high / middle school",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "高校",
        "reading": "こうこう",
        "meaning": "high school",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "校長",
        "reading": "こうちょう",
        "meaning": "school principal",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "看護師",
        "reading": "かんごし",
        "meaning": "nurse",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": "Modern term (replaces book's outdated かんごふ)"
      },
      {
        "front": "さす",
        "reading": "さす",
        "meaning": "to hold up (an umbrella)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "useful",
        "note": "",
        "example": {
          "jp": "雨だから傘をさします。",
          "reading": "あめだからかさをさします。",
          "en": "I'll use an umbrella because it's raining."
        }
      },
      {
        "front": "浴びる",
        "reading": "あびる",
        "meaning": "to take (a shower)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "朝、シャワーを浴びます。",
          "reading": "あさ、シャワーをあびます。",
          "en": "I take a shower in the morning."
        }
      },
      {
        "front": "立つ",
        "reading": "たつ",
        "meaning": "to stand up",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "勤める",
        "reading": "つとめる",
        "meaning": "to work for (a company)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Takes に",
        "example": {
          "jp": "兄は銀行に勤めています。",
          "reading": "あにはぎんこうにつとめています。",
          "en": "My older brother works at a bank. (takes に)"
        }
      },
      {
        "front": "走る",
        "reading": "はしる",
        "meaning": "to run",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Godan -ru verb",
        "example": {
          "jp": "毎朝、公園を走ります。",
          "reading": "まいあさ、こうえんをはしります。",
          "en": "I run in the park every morning. (godan -ru)"
        }
      },
      {
        "front": "飛ぶ",
        "reading": "とぶ",
        "meaning": "to fly, jump",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      }
    ]
  },
  {
    "lesson": 17,
    "deckName": "Lesson 17 · Clothing, Wearing Verbs & Nature",
    "titleJp": "ラタナーさんは 白い くつを はいて います",
    "titleEn": "Clothing, Wearing Verbs & Nature",
    "coreCount": 6,
    "usefulCount": 11,
    "keptCount": 17,
    "skippedCount": 2,
    "words": [
      {
        "front": "茶色",
        "reading": "ちゃいろ",
        "meaning": "brown",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "服装",
        "reading": "ふくそう",
        "meaning": "clothing, attire",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "セーター",
        "reading": "セーター",
        "meaning": "sweater",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "奥さん",
        "reading": "おくさん",
        "meaning": "wife (someone else's, polite)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Someone else's wife (own: 妻)"
      },
      {
        "front": "マフラー",
        "reading": "マフラー",
        "meaning": "scarf",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "指輪",
        "reading": "ゆびわ",
        "meaning": "ring (jewelry)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "手袋",
        "reading": "てぶくろ",
        "meaning": "gloves",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "星",
        "reading": "ほし",
        "meaning": "star",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "草",
        "reading": "くさ",
        "meaning": "grass",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "はく",
        "reading": "はく",
        "meaning": "to put on/wear (lower body, shoes)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Lower body / feet",
        "example": {
          "jp": "新しい靴をはいて行きます。",
          "reading": "あたらしいくつをはいていきます。",
          "en": "I'll wear my new shoes. (lower body/feet)"
        }
      },
      {
        "front": "着る",
        "reading": "きる",
        "meaning": "to put on/wear (upper body)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Upper body",
        "example": {
          "jp": "寒いのでコートを着ます。",
          "reading": "さむいのでコートをきます。",
          "en": "I'll put on a coat because it's cold. (upper body)"
        }
      },
      {
        "front": "締める",
        "reading": "しめる",
        "meaning": "to tie (necktie), fasten (belt)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Necktie / belt",
        "example": {
          "jp": "ネクタイを締めます。",
          "reading": "ネクタイをしめます。",
          "en": "I put on / tie a necktie."
        }
      },
      {
        "front": "かぶる",
        "reading": "かぶる",
        "meaning": "to put on/wear (on head)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Head (hats, helmets)",
        "example": {
          "jp": "夏は帽子をかぶります。",
          "reading": "なつはぼうしをかぶります。",
          "en": "I wear a hat in summer. (head)"
        }
      },
      {
        "front": "巻く",
        "reading": "まく",
        "meaning": "to wrap, wind (scarf)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Scarf / wrap",
        "example": {
          "jp": "寒いのでマフラーを巻きます。",
          "reading": "さむいのでマフラーをまきます。",
          "en": "I'll wrap a scarf around my neck."
        }
      },
      {
        "front": "光る",
        "reading": "ひかる",
        "meaning": "to shine, glitter",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "咲く",
        "reading": "さく",
        "meaning": "to bloom",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "生える",
        "reading": "はえる",
        "meaning": "to grow (plants, hair)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      }
    ]
  },
  {
    "lesson": 18,
    "deckName": "Lesson 18 · Room State & Transitive/Intransitive Pairs",
    "titleJp": "かべに 地図が はって あります",
    "titleEn": "Room State & Transitive/Intransitive Pairs",
    "coreCount": 17,
    "usefulCount": 8,
    "keptCount": 25,
    "skippedCount": 5,
    "words": [
      {
        "front": "壁",
        "reading": "かべ",
        "meaning": "wall",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "地図",
        "reading": "ちず",
        "meaning": "map",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "カレンダー",
        "reading": "カレンダー",
        "meaning": "calendar",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "カーテン",
        "reading": "カーテン",
        "meaning": "curtain",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "引き出し",
        "reading": "ひきだし",
        "meaning": "drawer",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "出入り口",
        "reading": "でいりぐち",
        "meaning": "entrance and exit",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "鍵",
        "reading": "かぎ",
        "meaning": "key, lock",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "出かける前に鍵をかけます。",
          "reading": "でかけるまえにかぎをかけます。",
          "en": "I lock the door before going out."
        }
      },
      {
        "front": "火",
        "reading": "ひ",
        "meaning": "fire, flame",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ガラス",
        "reading": "ガラス",
        "meaning": "glass (material)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "ポケット",
        "reading": "ポケット",
        "meaning": "pocket",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "大切",
        "reading": "たいせつ",
        "meaning": "important, precious",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "貼る",
        "reading": "はる",
        "meaning": "to stick, paste, put up",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "壁に地図を貼っています。",
          "reading": "かべにちずをはっています。",
          "en": "I have a map put up on the wall."
        }
      },
      {
        "front": "閉める",
        "reading": "しめる",
        "meaning": "to close, shut (transitive)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "ドアを閉めてください。",
          "reading": "ドアをしめてください。",
          "en": "Please close the door. (tr.)"
        }
      },
      {
        "front": "閉まる",
        "reading": "しまる",
        "meaning": "to close (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "店が八時に閉まります。",
          "reading": "みせがはちじにしまります。",
          "en": "The store closes at eight. (intr.)"
        }
      },
      {
        "front": "消す",
        "reading": "けす",
        "meaning": "to turn off, erase (transitive)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "寝る前に電気を消します。",
          "reading": "ねるまえにでんきをけします。",
          "en": "I turn off the light before sleeping. (tr.)"
        }
      },
      {
        "front": "消える",
        "reading": "きえる",
        "meaning": "to go out, disappear (intransitive)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "急に電気が消えました。",
          "reading": "きゅうにでんきがきえました。",
          "en": "The light suddenly went out. (intr.)"
        }
      },
      {
        "front": "つく",
        "reading": "つく",
        "meaning": "to turn on (light, intransitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "電気がついています。",
          "reading": "でんきがついています。",
          "en": "The light is on. (intr.)"
        }
      },
      {
        "front": "入れる",
        "reading": "いれる",
        "meaning": "to put in (transitive)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "かばんに財布を入れます。",
          "reading": "かばんにさいふをいれます。",
          "en": "I put my wallet in my bag. (tr.)"
        }
      },
      {
        "front": "かける",
        "reading": "かける",
        "meaning": "to hang; lock; wear (glasses)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "眼鏡をかけるとよく見えます。",
          "reading": "めがねをかけるとよくみえます。",
          "en": "I can see well when I wear glasses."
        }
      },
      {
        "front": "しまう",
        "reading": "しまう",
        "meaning": "to put away, store",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "飾る",
        "reading": "かざる",
        "meaning": "to decorate, display",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "割れる",
        "reading": "われる",
        "meaning": "to break, crack (intransitive)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "",
        "example": {
          "jp": "コップが床で割れました。",
          "reading": "コップがゆかでわれました。",
          "en": "The cup broke on the floor. (intr.)"
        }
      },
      {
        "front": "割る",
        "reading": "わる",
        "meaning": "to break, split; divide (transitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "",
        "example": {
          "jp": "卵を二つ割ってください。",
          "reading": "たまごをふたつわってください。",
          "en": "Please crack two eggs. (tr.)"
        }
      },
      {
        "front": "並ぶ",
        "reading": "ならぶ",
        "meaning": "to line up (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "店の前に人が並んでいます。",
          "reading": "みせのまえにひとがならんでいます。",
          "en": "People are lining up in front of the shop. (intr.)"
        }
      },
      {
        "front": "並べる",
        "reading": "ならべる",
        "meaning": "to arrange, line up (transitive)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "テーブルに皿を並べます。",
          "reading": "テーブルにさらをならべます。",
          "en": "I arrange the plates on the table. (tr.)"
        }
      }
    ]
  },
  {
    "lesson": 19,
    "deckName": "Lesson 19 · Intentions, Careers & Goals",
    "titleJp": "日本へ 行こうと 思って います",
    "titleEn": "Intentions, Careers & Goals",
    "coreCount": 7,
    "usefulCount": 3,
    "keptCount": 10,
    "skippedCount": 5,
    "words": [
      {
        "front": "つもり",
        "reading": "つもり",
        "meaning": "intention, plan to",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "来月、日本へ行くつもりです。",
          "reading": "らいげつ、にほんへいくつもりです。",
          "en": "I plan to go to Japan next month."
        }
      },
      {
        "front": "将来",
        "reading": "しょうらい",
        "meaning": "future (career/life)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "試験",
        "reading": "しけん",
        "meaning": "exam, test",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "銀行員",
        "reading": "ぎんこういん",
        "meaning": "bank employee",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "音楽家",
        "reading": "おんがくか",
        "meaning": "musician",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "大学院",
        "reading": "だいがくいん",
        "meaning": "graduate school",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "思う",
        "reading": "おもう",
        "meaning": "to think, feel",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "これはいいアイデアだと思います。",
          "reading": "これはいいアイデアだとおもいます。",
          "en": "I think this is a good idea."
        }
      },
      {
        "front": "考える",
        "reading": "かんがえる",
        "meaning": "to think over, consider",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "受ける",
        "reading": "うける",
        "meaning": "to take (an exam), receive",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "来週、JLPTの試験を受けます。",
          "reading": "らいしゅう、JLPTのしけんをうけます。",
          "en": "I'm taking the JLPT exam next week."
        }
      },
      {
        "front": "負ける",
        "reading": "まける",
        "meaning": "to lose, be defeated",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      }
    ]
  },
  {
    "lesson": 20,
    "deckName": "Lesson 20 · Cooking, Ingredients & Memory Verbs",
    "titleJp": "にくと やさいで りょうりを 作ります",
    "titleEn": "Cooking, Ingredients & Memory Verbs",
    "coreCount": 26,
    "usefulCount": 9,
    "keptCount": 35,
    "skippedCount": 6,
    "words": [
      {
        "front": "肉",
        "reading": "にく",
        "meaning": "meat",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "料理",
        "reading": "りょうり",
        "meaning": "cooking, dish, cuisine",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "におい",
        "reading": "におい",
        "meaning": "smell, scent, odor",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "しょうゆ",
        "reading": "しょうゆ",
        "meaning": "soy sauce",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "塩",
        "reading": "しお",
        "meaning": "salt",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "砂糖",
        "reading": "さとう",
        "meaning": "sugar",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "豆腐",
        "reading": "とうふ",
        "meaning": "tofu",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "味噌汁",
        "reading": "みそしる",
        "meaning": "miso soup",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "袋",
        "reading": "ふくろ",
        "meaning": "bag, sack",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "米",
        "reading": "こめ",
        "meaning": "uncooked rice",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Uncooked rice (cooked: ご飯)"
      },
      {
        "front": "お酒",
        "reading": "おさけ",
        "meaning": "alcohol, sake",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "いちご",
        "reading": "いちご",
        "meaning": "strawberry",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "ぶどう",
        "reading": "ぶどう",
        "meaning": "grapes",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "バター",
        "reading": "バター",
        "meaning": "butter",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "声",
        "reading": "こえ",
        "meaning": "voice",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Voice (inanimate sound: 音)"
      },
      {
        "front": "作文",
        "reading": "さくぶん",
        "meaning": "essay, composition",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "宿題",
        "reading": "しゅくだい",
        "meaning": "homework",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "せっけん",
        "reading": "せっけん",
        "meaning": "soap",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "重い",
        "reading": "おもい",
        "meaning": "heavy",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "多い",
        "reading": "おおい",
        "meaning": "many, much",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "少ない",
        "reading": "すくない",
        "meaning": "few, little",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "おかしい",
        "reading": "おかしい",
        "meaning": "funny, strange, weird",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "この機械の音がちょっとおかしいです。",
          "reading": "このきかいのおとがちょっとおかしいです。",
          "en": "This machine sounds a bit strange. (also 'funny')"
        }
      },
      {
        "front": "残念",
        "reading": "ざんねん",
        "meaning": "regrettable, disappointing",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "行けなくて残念です。",
          "reading": "いけなくてざんねんです。",
          "en": "It's a shame I can't go."
        }
      },
      {
        "front": "いや",
        "reading": "いや",
        "meaning": "unpleasant, disagreeable",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "作る",
        "reading": "つくる",
        "meaning": "to make, cook, produce",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "できる",
        "reading": "できる",
        "meaning": "to be able to; be made/completed",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "残る",
        "reading": "のこる",
        "meaning": "to remain, be left over",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "料理がまだ残っています。",
          "reading": "りょうりがまだのこっています。",
          "en": "There is still food left over."
        }
      },
      {
        "front": "落とす",
        "reading": "おとす",
        "meaning": "to drop, lose (transitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "道で財布を落としました。",
          "reading": "みちでさいふをおとしました。",
          "en": "I dropped my wallet on the street. (tr.)"
        }
      },
      {
        "front": "拾う",
        "reading": "ひろう",
        "meaning": "to pick up",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "覚える",
        "reading": "おぼえる",
        "meaning": "to memorize, remember",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "忘れる",
        "reading": "わすれる",
        "meaning": "to forget",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "笑う",
        "reading": "わらう",
        "meaning": "to laugh, smile",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "とても",
        "reading": "とても",
        "meaning": "very",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "つい",
        "reading": "つい",
        "meaning": "unintentionally, accidentally",
        "pos": "adv",
        "jlpt": "N3",
        "priority": "useful",
        "note": "",
        "example": {
          "jp": "おいしくて、つい食べすぎました。",
          "reading": "おいしくて、ついたべすぎました。",
          "en": "It was so good I accidentally ate too much."
        }
      },
      {
        "front": "うっかり",
        "reading": "うっかり",
        "meaning": "carelessly, by mistake",
        "pos": "adv",
        "jlpt": "N3",
        "priority": "useful",
        "note": "",
        "example": {
          "jp": "うっかり約束を忘れてしまいました。",
          "reading": "うっかりやくそくをわすれてしまいました。",
          "en": "I carelessly forgot my appointment."
        }
      }
    ]
  },
  {
    "lesson": 21,
    "deckName": "Lesson 21 · Weather Forecast, People & Emotions",
    "titleJp": "きょうは 雨が ふるそうです",
    "titleEn": "Weather Forecast, People & Emotions",
    "coreCount": 26,
    "usefulCount": 6,
    "keptCount": 32,
    "skippedCount": 3,
    "words": [
      {
        "front": "外",
        "reading": "そと",
        "meaning": "outside",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "天気予報",
        "reading": "てんきよほう",
        "meaning": "weather forecast",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "気温",
        "reading": "きおん",
        "meaning": "air temperature",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "夕方",
        "reading": "ゆうがた",
        "meaning": "early evening, dusk",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "両親",
        "reading": "りょうしん",
        "meaning": "both parents",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "兄弟",
        "reading": "きょうだい",
        "meaning": "siblings",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "生活",
        "reading": "せいかつ",
        "meaning": "daily life, living",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "彼",
        "reading": "かれ",
        "meaning": "he; boyfriend",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Ambiguous: means either 'he' or 'boyfriend' depending on context. Avoid using for someone present or a superior — use name + さん instead."
      },
      {
        "front": "彼女",
        "reading": "かのじょ",
        "meaning": "she; girlfriend",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Ambiguous: means either 'she' or 'girlfriend' depending on context. Avoid using for someone present — use name + さん instead."
      },
      {
        "front": "船",
        "reading": "ふね",
        "meaning": "ship, boat",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "台風",
        "reading": "たいふう",
        "meaning": "typhoon",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "火事",
        "reading": "かじ",
        "meaning": "fire (conflagration)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "問題",
        "reading": "もんだい",
        "meaning": "problem, question",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "答え",
        "reading": "こたえ",
        "meaning": "answer",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "地震",
        "reading": "じしん",
        "meaning": "earthquake",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "お祭り",
        "reading": "おまつり",
        "meaning": "festival",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "目",
        "reading": "め",
        "meaning": "eye",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "嬉しい",
        "reading": "うれしい",
        "meaning": "happy, glad",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "危ない",
        "reading": "あぶない",
        "meaning": "dangerous",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "優しい",
        "reading": "やさしい",
        "meaning": "kind, gentle; easy",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "正しい",
        "reading": "ただしい",
        "meaning": "correct, right",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "悲しい",
        "reading": "かなしい",
        "meaning": "sad",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "親切",
        "reading": "しんせつ",
        "meaning": "kind, helpful",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "まじめ",
        "reading": "まじめ",
        "meaning": "serious, earnest",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "有名",
        "reading": "ゆうめい",
        "meaning": "famous",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "na-adj"
      },
      {
        "front": "続く",
        "reading": "つづく",
        "meaning": "to continue (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "雨が一週間続いています。",
          "reading": "あめがいっしゅうかんつづいています。",
          "en": "It has been raining for a week. (intr.)"
        }
      },
      {
        "front": "下がる",
        "reading": "さがる",
        "meaning": "to go down, drop (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "明日は気温が下がるそうです。",
          "reading": "あしたはきおんがさがるそうです。",
          "en": "I hear the temperature will drop tomorrow. (intr.)"
        }
      },
      {
        "front": "倒れる",
        "reading": "たおれる",
        "meaning": "to collapse, fall over",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "建てる",
        "reading": "たてる",
        "meaning": "to build",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "やめる",
        "reading": "やめる",
        "meaning": "to quit, stop, resign",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "来月、会社をやめます。",
          "reading": "らいげつ、かいしゃをやめます。",
          "en": "I'm quitting my job next month."
        }
      },
      {
        "front": "泣く",
        "reading": "なく",
        "meaning": "to cry, weep",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "相変わらず",
        "reading": "あいかわらず",
        "meaning": "as usual, as ever",
        "pos": "adv",
        "jlpt": "N3",
        "priority": "useful",
        "note": ""
      }
    ]
  },
  {
    "lesson": 22,
    "deckName": "Lesson 22 · Likes, Desires & Hobbies",
    "titleJp": "わたしは スポーツが すきです",
    "titleEn": "Likes, Desires & Hobbies",
    "coreCount": 13,
    "usefulCount": 1,
    "keptCount": 14,
    "skippedCount": 4,
    "words": [
      {
        "front": "スポーツ",
        "reading": "スポーツ",
        "meaning": "sports",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "絵",
        "reading": "え",
        "meaning": "picture, drawing, painting",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "練習",
        "reading": "れんしゅう",
        "meaning": "practice",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "時間",
        "reading": "じかん",
        "meaning": "time",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "コーヒー",
        "reading": "コーヒー",
        "meaning": "coffee",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ビール",
        "reading": "ビール",
        "meaning": "beer",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "チョコレート",
        "reading": "チョコレート",
        "meaning": "chocolate",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "ほしい",
        "reading": "ほしい",
        "meaning": "to want (something)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes が",
        "example": {
          "jp": "新しいパソコンがほしいです。",
          "reading": "あたらしいパソコンがほしいです。",
          "en": "I want a new computer. (takes が)"
        }
      },
      {
        "front": "好き",
        "reading": "すき",
        "meaning": "to like, fond of",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes が",
        "example": {
          "jp": "私は日本のラーメンが好きです。",
          "reading": "わたしはにほんのラーメンがすきです。",
          "en": "I like Japanese ramen. (takes が)"
        }
      },
      {
        "front": "大好き",
        "reading": "だいすき",
        "meaning": "to love, like very much",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes が"
      },
      {
        "front": "嫌い",
        "reading": "きらい",
        "meaning": "to dislike, hate",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "na-adj (takes が); softer: 苦手",
        "example": {
          "jp": "辛い食べ物が嫌いです。",
          "reading": "からいたべものがきらいです。",
          "en": "I dislike spicy food. (takes が)"
        }
      },
      {
        "front": "自由",
        "reading": "じゆう",
        "meaning": "freedom, free",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "集める",
        "reading": "あつめる",
        "meaning": "to collect, gather (transitive)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "古い切手を集めています。",
          "reading": "ふるいきってをあつめています。",
          "en": "I collect old stamps. (tr.)"
        }
      },
      {
        "front": "例えば",
        "reading": "たとえば",
        "meaning": "for example",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      }
    ]
  },
  {
    "lesson": 23,
    "deckName": "Lesson 23 · Abilities, Skills & Perception",
    "titleJp": "あなたは 日本語が 話せますか",
    "titleEn": "Abilities, Skills & Perception",
    "coreCount": 13,
    "usefulCount": 3,
    "keptCount": 16,
    "skippedCount": 3,
    "words": [
      {
        "front": "中国語",
        "reading": "ちゅうごくご",
        "meaning": "Chinese language",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "言葉",
        "reading": "ことば",
        "meaning": "word, language",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "隣",
        "reading": "となり",
        "meaning": "next door, beside",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "会話",
        "reading": "かいわ",
        "meaning": "conversation",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "水泳",
        "reading": "すいえい",
        "meaning": "swimming",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "運転",
        "reading": "うんてん",
        "meaning": "driving",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ラーメン",
        "reading": "ラーメン",
        "meaning": "ramen noodles",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "耳",
        "reading": "みみ",
        "meaning": "ear",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "口",
        "reading": "くち",
        "meaning": "mouth",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "飲み物",
        "reading": "のみもの",
        "meaning": "drink, beverage",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "上手",
        "reading": "じょうず",
        "meaning": "skillful, good at",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Avoid using about yourself",
        "example": {
          "jp": "日本語が上手ですね。",
          "reading": "にほんごがじょうずですね。",
          "en": "Your Japanese is really good! (takes が)"
        }
      },
      {
        "front": "下手",
        "reading": "へた",
        "meaning": "unskillful, bad at",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "私は歌が下手です。",
          "reading": "わたしはうたがへたです。",
          "en": "I'm bad at singing. (takes が)"
        }
      },
      {
        "front": "調べる",
        "reading": "しらべる",
        "meaning": "to look up, check, investigate",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "聞こえる",
        "reading": "きこえる",
        "meaning": "to be audible, can hear",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Involuntary hearing (takes が)",
        "example": {
          "jp": "外から音楽が聞こえます。",
          "reading": "そとからおんがくがきこえます。",
          "en": "I can hear music from outside. (takes が)"
        }
      },
      {
        "front": "見える",
        "reading": "みえる",
        "meaning": "to be visible, can see",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Involuntary sight (takes が)",
        "example": {
          "jp": "ここから山が見えます。",
          "reading": "ここからやまがみえます。",
          "en": "You can see the mountain from here. (takes が)"
        }
      },
      {
        "front": "だいたい",
        "reading": "だいたい",
        "meaning": "mostly, approximately",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      }
    ]
  },
  {
    "lesson": 24,
    "deckName": "Lesson 24 · Family, Body & Health Conditions",
    "titleJp": "兄は 子どもが 二人 あります",
    "titleEn": "Family, Body & Health Conditions",
    "coreCount": 17,
    "usefulCount": 8,
    "keptCount": 25,
    "skippedCount": 3,
    "words": [
      {
        "front": "家族",
        "reading": "かぞく",
        "meaning": "family",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "背",
        "reading": "せい",
        "meaning": "height (stature)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "独身",
        "reading": "どくしん",
        "meaning": "single, unmarried",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "恋人",
        "reading": "こいびと",
        "meaning": "lover, boyfriend/girlfriend",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "妻",
        "reading": "つま",
        "meaning": "wife (humble, my own)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "My own wife (others': 奥さん)"
      },
      {
        "front": "夫",
        "reading": "おっと",
        "meaning": "husband (humble, my own)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "My own husband (others': ご主人)"
      },
      {
        "front": "ご主人",
        "reading": "ごしゅじん",
        "meaning": "husband (polite, someone else's)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Someone else's husband (own: 夫)"
      },
      {
        "front": "暇",
        "reading": "ひま",
        "meaning": "free time, not busy",
        "pos": "na-adj/noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "おなか",
        "reading": "おなか",
        "meaning": "stomach, belly",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "おなかがすきました。",
          "reading": "おなかがすきました。",
          "en": "I'm hungry."
        }
      },
      {
        "front": "のど",
        "reading": "のど",
        "meaning": "throat",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "のどが渇きました。",
          "reading": "のどがかわきました。",
          "en": "I'm thirsty."
        }
      },
      {
        "front": "熱",
        "reading": "ねつ",
        "meaning": "fever, heat",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "少し熱があるようです。",
          "reading": "すこしねつがあるようです。",
          "en": "It seems I have a slight fever."
        }
      },
      {
        "front": "顔色",
        "reading": "かおいろ",
        "meaning": "complexion, facial color",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "首",
        "reading": "くび",
        "meaning": "neck",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "鼻",
        "reading": "はな",
        "meaning": "nose",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pitch differs from 花 (flower)",
        "example": {
          "jp": "鼻が痛いです。",
          "reading": "はながいたいです。",
          "en": "My nose hurts. (pitch differs from 花)"
        }
      },
      {
        "front": "髪",
        "reading": "かみ",
        "meaning": "hair (on head)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "体重",
        "reading": "たいじゅう",
        "meaning": "body weight",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "氷",
        "reading": "こおり",
        "meaning": "ice",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "形",
        "reading": "かたち",
        "meaning": "shape, form",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "痛い",
        "reading": "いたい",
        "meaning": "painful, hurts",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "頭が痛いです。",
          "reading": "あたまがいたいです。",
          "en": "I have a headache."
        }
      },
      {
        "front": "かわいい",
        "reading": "かわいい",
        "meaning": "cute, adorable",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "探す",
        "reading": "さがす",
        "meaning": "to look for, search",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "渇く",
        "reading": "かわく",
        "meaning": "to become thirsty",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "すく",
        "reading": "すく",
        "meaning": "to become empty/hungry",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "計る",
        "reading": "はかる",
        "meaning": "to measure, weigh",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "お大事に",
        "reading": "おだいじに",
        "meaning": "Get well soon / take care (illness or injury)",
        "pos": "expression",
        "jlpt": "N4",
        "priority": "core",
        "note": "Specifically for someone who is sick or injured — not a general 'take care' farewell. Add してください for extra politeness.",
        "example": {
          "jp": "風邪ですか。お大事に。",
          "reading": "かぜですか。おだいじに。",
          "en": "A cold? Please take care / get well soon."
        }
      }
    ]
  },
  {
    "lesson": 25,
    "deckName": "Lesson 25 · Comparisons, Culture & Trends",
    "titleJp": "発音は 日本語の ほうが やさしいです",
    "titleEn": "Comparisons, Culture & Trends",
    "coreCount": 11,
    "usefulCount": 9,
    "keptCount": 20,
    "skippedCount": 3,
    "words": [
      {
        "front": "発音",
        "reading": "はつおん",
        "meaning": "pronunciation",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "文法",
        "reading": "ぶんぽう",
        "meaning": "grammar",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "数",
        "reading": "かず",
        "meaning": "number, count",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "豚肉",
        "reading": "ぶたにく",
        "meaning": "pork",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "牛肉",
        "reading": "ぎゅうにく",
        "meaning": "beef",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "人口",
        "reading": "じんこう",
        "meaning": "population",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "左側",
        "reading": "ひだりがわ",
        "meaning": "left side",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "右側",
        "reading": "みぎがわ",
        "meaning": "right side",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "村",
        "reading": "むら",
        "meaning": "village",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "動物",
        "reading": "どうぶつ",
        "meaning": "animal",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "値段",
        "reading": "ねだん",
        "meaning": "price",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "土地",
        "reading": "とち",
        "meaning": "land, plot",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "てんぷら",
        "reading": "てんぷら",
        "meaning": "tempura",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "サッカー",
        "reading": "サッカー",
        "meaning": "soccer, football",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "強い",
        "reading": "つよい",
        "meaning": "strong",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "盛ん",
        "reading": "さかん",
        "meaning": "popular, thriving, flourishing",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "増える",
        "reading": "ふえる",
        "meaning": "to increase (intransitive)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "日本に来る外国人が増えています。",
          "reading": "にほんにくるがいこくじんがふえています。",
          "en": "The number of foreigners coming to Japan is increasing."
        }
      },
      {
        "front": "最近",
        "reading": "さいきん",
        "meaning": "recently, lately",
        "pos": "adv/noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "最近、とても忙しいです。",
          "reading": "さいきん、とてもいそがしいです。",
          "en": "I've been very busy lately."
        }
      },
      {
        "front": "一度",
        "reading": "いちど",
        "meaning": "once, one time",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ずいぶん",
        "reading": "ずいぶん",
        "meaning": "considerably, quite",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      }
    ]
  },
  {
    "lesson": 26,
    "deckName": "Lesson 26 · Permissions, Directions & Rules",
    "titleJp": "写真を とっても いいですか",
    "titleEn": "Permissions, Directions & Rules",
    "coreCount": 23,
    "usefulCount": 3,
    "keptCount": 26,
    "skippedCount": 3,
    "words": [
      {
        "front": "美術館",
        "reading": "びじゅつかん",
        "meaning": "art museum",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "道",
        "reading": "みち",
        "meaning": "road, street, way",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "角",
        "reading": "かど",
        "meaning": "street corner",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "次の角を右に曲がってください。",
          "reading": "つぎのかどをみぎにまがってください。",
          "en": "Please turn right at the next corner."
        }
      },
      {
        "front": "橋",
        "reading": "はし",
        "meaning": "bridge",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pitch differs from 箸 (chopsticks)",
        "example": {
          "jp": "あの橋を渡ってください。",
          "reading": "あのはしをわたってください。",
          "en": "Please cross that bridge."
        }
      },
      {
        "front": "注意",
        "reading": "ちゅうい",
        "meaning": "caution, warning, attention",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "階段",
        "reading": "かいだん",
        "meaning": "stairs, staircase",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "入り口",
        "reading": "いりぐち",
        "meaning": "entrance",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "線路",
        "reading": "せんろ",
        "meaning": "railway track",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "坂",
        "reading": "さか",
        "meaning": "slope, hill",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "規則",
        "reading": "きそく",
        "meaning": "rule, regulation",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ボタン",
        "reading": "ボタン",
        "meaning": "button",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "まっすぐ",
        "reading": "まっすぐ",
        "meaning": "straight ahead",
        "pos": "na-adj/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "撮る",
        "reading": "とる",
        "meaning": "to take (a photo)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "ここで写真を撮ってもいいですか。",
          "reading": "ここでしゃしんをとってもいいですか。",
          "en": "May I take a photo here?"
        }
      },
      {
        "front": "通る",
        "reading": "とおる",
        "meaning": "to pass through, go along",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "曲がる",
        "reading": "まがる",
        "meaning": "to turn, bend",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "渡る",
        "reading": "わたる",
        "meaning": "to cross (bridge, street)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "橋を渡ってまっすぐ行ってください。",
          "reading": "はしをわたってまっすぐいってください。",
          "en": "Cross the bridge and go straight."
        }
      },
      {
        "front": "込む",
        "reading": "こむ",
        "meaning": "to be crowded",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "朝の電車はいつも込んでいます。",
          "reading": "あさのでんしゃはいつもこんでいます。",
          "en": "Morning trains are always crowded."
        }
      },
      {
        "front": "上がる",
        "reading": "あがる",
        "meaning": "to go up, rise",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "登る",
        "reading": "のぼる",
        "meaning": "to climb (mountain, stairs)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "守る",
        "reading": "まもる",
        "meaning": "to obey (rules), protect",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "交通の規則を守りましょう。",
          "reading": "こうつうのきそくをまもりましょう。",
          "en": "Let's obey the traffic rules."
        }
      },
      {
        "front": "押す",
        "reading": "おす",
        "meaning": "to push, press",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "過ぎる",
        "reading": "すぎる",
        "meaning": "to pass, exceed",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ぜひ",
        "reading": "ぜひ",
        "meaning": "by all means, definitely",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "ぜひまた遊びに来てください。",
          "reading": "ぜひまたあそびにきてください。",
          "en": "Please definitely come visit again."
        }
      },
      {
        "front": "なかなか",
        "reading": "なかなか",
        "meaning": "not easily (+ neg.); quite",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "Often with negative ('not easily')",
        "example": {
          "jp": "漢字がなかなか覚えられません。",
          "reading": "かんじがなかなかおぼえられません。",
          "en": "I just can't seem to memorize kanji. (+ neg.)"
        }
      },
      {
        "front": "そろそろ",
        "reading": "そろそろ",
        "meaning": "soon, about time to",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "そろそろ帰る時間です。",
          "reading": "そろそろかえるじかんです。",
          "en": "It's about time to head home."
        }
      },
      {
        "front": "じゃあ",
        "reading": "じゃあ",
        "meaning": "well then (casual)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      }
    ]
  },
  {
    "lesson": 27,
    "deckName": "Lesson 27 · Reasons, Punctuality & Commuting",
    "titleJp": "時間が ないから 急いで ください",
    "titleEn": "Reasons, Punctuality & Commuting",
    "coreCount": 15,
    "usefulCount": 5,
    "keptCount": 20,
    "skippedCount": 2,
    "words": [
      {
        "front": "用事",
        "reading": "ようじ",
        "meaning": "errand, business to attend to",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "朝寝坊",
        "reading": "あさねぼう",
        "meaning": "oversleeping",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "目覚まし時計",
        "reading": "めざましどけい",
        "meaning": "alarm clock",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "邪魔",
        "reading": "じゃま",
        "meaning": "hindrance, nuisance",
        "pos": "na-adj/noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "お邪魔します。",
          "reading": "おじゃまします。",
          "en": "Pardon the intrusion. (entering someone's home)"
        }
      },
      {
        "front": "席",
        "reading": "せき",
        "meaning": "seat",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "寮",
        "reading": "りょう",
        "meaning": "dormitory",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "気持ち",
        "reading": "きもち",
        "meaning": "feeling, mood",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "気",
        "reading": "き",
        "meaning": "spirit, mind, attention",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "車の運転に気をつけてください。",
          "reading": "くるまのうんてんにきをつけてください。",
          "en": "Please be careful when driving."
        }
      },
      {
        "front": "事故",
        "reading": "じこ",
        "meaning": "accident",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "地下鉄",
        "reading": "ちかてつ",
        "meaning": "subway, metro",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "どうして",
        "reading": "どうして",
        "meaning": "why",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "急ぐ",
        "reading": "いそぐ",
        "meaning": "to hurry",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "集まる",
        "reading": "あつまる",
        "meaning": "to gather (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "九時に駅前で集まります。",
          "reading": "くじにえきまえであつまります。",
          "en": "We'll gather in front of the station at nine. (intr.)"
        }
      },
      {
        "front": "滑る",
        "reading": "すべる",
        "meaning": "to slip, slide",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "足りる",
        "reading": "たりる",
        "meaning": "to be enough, suffice",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "時間が足りませんでした。",
          "reading": "じかんがたりませんでした。",
          "en": "There wasn't enough time."
        }
      },
      {
        "front": "遅れる",
        "reading": "おくれる",
        "meaning": "to be late",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "電車が遅れて、授業に遅れました。",
          "reading": "でんしゃがおくれて、じゅぎょうにおくれました。",
          "en": "The train was delayed, so I was late to class."
        }
      },
      {
        "front": "すぐ",
        "reading": "すぐ",
        "meaning": "immediately, soon",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "急に",
        "reading": "きゅうに",
        "meaning": "suddenly",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "一生懸命",
        "reading": "いっしょうけんめい",
        "meaning": "with all one's might, hard",
        "pos": "adv/na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "さあ",
        "reading": "さあ",
        "meaning": "come on, well",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      }
    ]
  },
  {
    "lesson": 28,
    "deckName": "Lesson 28 · Hospital, Guessing & Life Events",
    "titleJp": "だれか 来たようです",
    "titleEn": "Hospital, Guessing & Life Events",
    "coreCount": 20,
    "usefulCount": 6,
    "keptCount": 26,
    "skippedCount": 3,
    "words": [
      {
        "front": "入院",
        "reading": "にゅういん",
        "meaning": "hospitalization",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "退院",
        "reading": "たいいん",
        "meaning": "leaving the hospital",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "お見舞い",
        "reading": "おみまい",
        "meaning": "visiting a sick person",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "具合",
        "reading": "ぐあい",
        "meaning": "condition (health, machine)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "普通",
        "reading": "ふつう",
        "meaning": "normal, ordinary; local train",
        "pos": "na-adj/noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "間違い",
        "reading": "まちがい",
        "meaning": "mistake, error",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "今度",
        "reading": "こんど",
        "meaning": "this time; next time",
        "pos": "noun/adv",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ドア",
        "reading": "ドア",
        "meaning": "door",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "去年",
        "reading": "きょねん",
        "meaning": "last year",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "来年",
        "reading": "らいねん",
        "meaning": "next year",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "出口",
        "reading": "でぐち",
        "meaning": "exit",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "入学式",
        "reading": "にゅうがくしき",
        "meaning": "school entrance ceremony",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "卒業式",
        "reading": "そつぎょうしき",
        "meaning": "graduation ceremony",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "こんな",
        "reading": "こんな",
        "meaning": "this kind of (+ noun)",
        "pos": "adnominal",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "そんな",
        "reading": "そんな",
        "meaning": "that kind of (+ noun)",
        "pos": "adnominal",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "あんな",
        "reading": "あんな",
        "meaning": "that kind of (over there)",
        "pos": "adnominal",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "やせる",
        "reading": "やせる",
        "meaning": "to lose weight, get thin",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "眠れる",
        "reading": "ねむれる",
        "meaning": "to be able to sleep",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "住む",
        "reading": "すむ",
        "meaning": "to live, reside",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "逃げる",
        "reading": "にげる",
        "meaning": "to run away, escape",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "だいぶ",
        "reading": "だいぶ",
        "meaning": "considerably, quite a bit",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "確か",
        "reading": "たしか",
        "meaning": "if I remember correctly; certain",
        "pos": "adv/na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "確か、彼は大阪出身です。",
          "reading": "たしか、かれはおおさかしゅっしんです。",
          "en": "If I recall correctly, he's from Osaka."
        }
      },
      {
        "front": "後で",
        "reading": "あとで",
        "meaning": "later",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "お邪魔します",
        "reading": "おじゃまします",
        "meaning": "Pardon the intrusion (entering someone's space)",
        "pos": "expression",
        "jlpt": "N4",
        "priority": "core",
        "note": "Lit. 'I am about to disturb you'. Said when entering someone else's home, room, or office. Say お邪魔しました when leaving."
      },
      {
        "front": "いかがですか",
        "reading": "いかがですか",
        "meaning": "how about ~? / how is ~? (polite)",
        "pos": "expression",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "〜階",
        "reading": "〜かい",
        "meaning": "floor/story counter",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "3階 = さんがい"
      }
    ]
  },
  {
    "lesson": 29,
    "deckName": "Lesson 29 · Giving, Receiving & Social Events",
    "titleJp": "わたしは ネクタイを もらいました",
    "titleEn": "Giving, Receiving & Social Events",
    "coreCount": 13,
    "usefulCount": 5,
    "keptCount": 18,
    "skippedCount": 3,
    "words": [
      {
        "front": "結婚式",
        "reading": "けっこんしき",
        "meaning": "wedding ceremony",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "贈り物",
        "reading": "おくりもの",
        "meaning": "gift, present",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "記念",
        "reading": "きねん",
        "meaning": "commemoration, memory",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "ため",
        "reading": "ため",
        "meaning": "for the sake of; because of",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "腕時計",
        "reading": "うでどけい",
        "meaning": "wristwatch",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "案内",
        "reading": "あんない",
        "meaning": "guidance, showing around",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "招待",
        "reading": "しょうたい",
        "meaning": "invitation",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "紹介",
        "reading": "しょうかい",
        "meaning": "introduction",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "あげる",
        "reading": "あげる",
        "meaning": "to give (to others)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "友だちに誕生日プレゼントをあげました。",
          "reading": "ともだちにたんじょうびプレゼントをあげました。",
          "en": "I gave my friend a birthday present."
        }
      },
      {
        "front": "くれる",
        "reading": "くれる",
        "meaning": "to give (to me/in-group)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "母が私に時計をくれました。",
          "reading": "ははがわたしにとけいをくれました。",
          "en": "My mother gave me a watch."
        }
      },
      {
        "front": "くださる",
        "reading": "くださる",
        "meaning": "to give (to me, honorific)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Honorific (give to me)",
        "example": {
          "jp": "先生が辞書をくださいました。",
          "reading": "せんせいがじしょをくださいました。",
          "en": "The teacher kindly gave me a dictionary. (hon.)"
        }
      },
      {
        "front": "いただく",
        "reading": "いただく",
        "meaning": "to receive (humble)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Humble (receive)",
        "example": {
          "jp": "部長にお土産をいただきました。",
          "reading": "ぶちょうにおみやげをいただきました。",
          "en": "I received a souvenir from the manager. (humble)"
        }
      },
      {
        "front": "送る",
        "reading": "おくる",
        "meaning": "to send; escort",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "助かる",
        "reading": "たすかる",
        "meaning": "to be helped, saved",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "手伝ってくれて、本当に助かります。",
          "reading": "てつだってくれて、ほんとうにたすかります。",
          "en": "Thanks for helping—that really saves me!"
        }
      },
      {
        "front": "助ける",
        "reading": "たすける",
        "meaning": "to help, save, rescue",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "連れて行く",
        "reading": "つれていく",
        "meaning": "to take (a person) along",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Take a person (items: 持っていく)",
        "example": {
          "jp": "駅まで友だちを連れて行きます。",
          "reading": "えきまでともだちをつれていきます。",
          "en": "I'll take my friend to the station. (people)"
        }
      },
      {
        "front": "困る",
        "reading": "こまる",
        "meaning": "to be troubled, in trouble",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "いろいろ",
        "reading": "いろいろ",
        "meaning": "various, all kinds of",
        "pos": "adv/na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      }
    ]
  },
  {
    "lesson": 30,
    "deckName": "Lesson 30 · Causative, Training & Explanations",
    "titleJp": "選手に 練習を させます",
    "titleEn": "Causative, Training & Explanations",
    "coreCount": 19,
    "usefulCount": 7,
    "keptCount": 26,
    "skippedCount": 2,
    "words": [
      {
        "front": "優勝",
        "reading": "ゆうしょう",
        "meaning": "championship, victory",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "休憩",
        "reading": "きゅうけい",
        "meaning": "break, rest",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "説明",
        "reading": "せつめい",
        "meaning": "explanation",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "実際",
        "reading": "じっさい",
        "meaning": "reality, actual practice",
        "pos": "noun/adv",
        "jlpt": "N3",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "意味",
        "reading": "いみ",
        "meaning": "meaning",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "意見",
        "reading": "いけん",
        "meaning": "opinion",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "レポート",
        "reading": "レポート",
        "meaning": "report, paper",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "床",
        "reading": "ゆか",
        "meaning": "floor",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "最初",
        "reading": "さいしょ",
        "meaning": "first, beginning",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "厳しい",
        "reading": "きびしい",
        "meaning": "strict, severe, harsh",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "つらい",
        "reading": "つらい",
        "meaning": "painful, tough, hard",
        "pos": "i-adj",
        "jlpt": "N3",
        "priority": "core",
        "note": ""
      },
      {
        "front": "簡単",
        "reading": "かんたん",
        "meaning": "easy, simple",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "座る",
        "reading": "すわる",
        "meaning": "to sit down",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "動かす",
        "reading": "うごかす",
        "meaning": "to move (transitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "繰り返す",
        "reading": "くりかえす",
        "meaning": "to repeat",
        "pos": "verb-godan",
        "jlpt": "N3",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "慣れる",
        "reading": "なれる",
        "meaning": "to get used to",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Takes に",
        "example": {
          "jp": "日本の生活にだんだん慣れました。",
          "reading": "にほんのせいかつにだんだんなれました。",
          "en": "I gradually got used to life in Japan. (takes に)"
        }
      },
      {
        "front": "選ぶ",
        "reading": "えらぶ",
        "meaning": "to choose, select",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "閉じる",
        "reading": "とじる",
        "meaning": "to close (eyes, book)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Books / eyes (doors / windows: 閉める)",
        "example": {
          "jp": "本を閉じてください。",
          "reading": "ほんをとじてください。",
          "en": "Please close your book. (books/eyes)"
        }
      },
      {
        "front": "怒る",
        "reading": "おこる",
        "meaning": "to get angry",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "びっくりする",
        "reading": "びっくりする",
        "meaning": "to be surprised",
        "pos": "verb-suru",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "次に",
        "reading": "つぎに",
        "meaning": "next",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "たいてい",
        "reading": "たいてい",
        "meaning": "usually, mostly",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "たまに",
        "reading": "たまに",
        "meaning": "occasionally, once in a while",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "だんだん",
        "reading": "だんだん",
        "meaning": "gradually, little by little",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "決して",
        "reading": "けっして",
        "meaning": "never (+ negative)",
        "pos": "adv",
        "jlpt": "N3",
        "priority": "useful",
        "note": "Always with negative",
        "example": {
          "jp": "決して忘れることはありません。",
          "reading": "けっしてわすれることはありません。",
          "en": "I will never forget it. (+ neg.)"
        }
      },
      {
        "front": "おめでとうございます",
        "reading": "おめでとうございます",
        "meaning": "Congratulations (major milestone/holiday)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "For major events (birthday, wedding, graduation, New Year, promotion) — not casual 'nice job'. Drop ございます with close friends (おめでとう)."
      }
    ]
  },
  {
    "lesson": 31,
    "deckName": "Lesson 31 · Passive Voice, Troubles & Society",
    "titleJp": "さいふを ぬすまれました",
    "titleEn": "Passive Voice, Troubles & Society",
    "coreCount": 15,
    "usefulCount": 11,
    "keptCount": 26,
    "skippedCount": 3,
    "words": [
      {
        "front": "財布",
        "reading": "さいふ",
        "meaning": "wallet, purse",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "駅員",
        "reading": "えきいん",
        "meaning": "station attendant",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "警察",
        "reading": "けいさつ",
        "meaning": "police",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "連絡",
        "reading": "れんらく",
        "meaning": "contact, notification",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "途中",
        "reading": "とちゅう",
        "meaning": "on the way, halfway",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "泥棒",
        "reading": "どろぼう",
        "meaning": "thief, burglar",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "尊敬",
        "reading": "そんけい",
        "meaning": "respect",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "番組",
        "reading": "ばんぐみ",
        "meaning": "TV/radio program",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "世界",
        "reading": "せかい",
        "meaning": "world",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "利用",
        "reading": "りよう",
        "meaning": "use, utilization",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "心",
        "reading": "こころ",
        "meaning": "heart, mind",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "毎月",
        "reading": "まいつき",
        "meaning": "every month",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "機械",
        "reading": "きかい",
        "meaning": "machine",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Homophone: 機会 (opportunity)",
        "example": {
          "jp": "この機械の使い方が分かりません。",
          "reading": "このきかいのつかいかたがわかりません。",
          "en": "I don't know how to use this machine."
        }
      },
      {
        "front": "若い",
        "reading": "わかい",
        "meaning": "young",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ない",
        "reading": "ない",
        "meaning": "not exist, missing",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "気の毒",
        "reading": "きのどく",
        "meaning": "unfortunate, pitiful",
        "pos": "na-adj",
        "jlpt": "N3",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "しかる",
        "reading": "しかる",
        "meaning": "to scold",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "壊す",
        "reading": "こわす",
        "meaning": "to break (transitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "うっかり時計を壊してしまいました。",
          "reading": "うっかりとけいをこわしてしまいました。",
          "en": "I accidentally broke my watch. (tr.)"
        }
      },
      {
        "front": "ほめる",
        "reading": "ほめる",
        "meaning": "to praise",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "踏む",
        "reading": "ふむ",
        "meaning": "to step on",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "捕まえる",
        "reading": "つかまえる",
        "meaning": "to catch, arrest",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "いじめる",
        "reading": "いじめる",
        "meaning": "to bully, tease",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "愛する",
        "reading": "あいする",
        "meaning": "to love",
        "pos": "verb-suru",
        "jlpt": "N3",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "行う",
        "reading": "おこなう",
        "meaning": "to carry out, hold (event)",
        "pos": "verb-godan",
        "jlpt": "N3",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "明日、会議を行います。",
          "reading": "あした、かいぎをおこないます。",
          "en": "We will hold a meeting tomorrow."
        }
      },
      {
        "front": "やっと",
        "reading": "やっと",
        "meaning": "finally, at last",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "やっと駅に着きました。",
          "reading": "やっとえきにつきました。",
          "en": "We finally arrived at the station."
        }
      },
      {
        "front": "ところが",
        "reading": "ところが",
        "meaning": "however, yet",
        "pos": "conj",
        "jlpt": "N3",
        "priority": "useful",
        "note": ""
      }
    ]
  },
  {
    "lesson": 32,
    "deckName": "Lesson 32 · Conditionals, Travel Planning & Costs",
    "titleJp": "お金が あれば 行きたいです",
    "titleEn": "Conditionals, Travel Planning & Costs",
    "coreCount": 20,
    "usefulCount": 7,
    "keptCount": 27,
    "skippedCount": 2,
    "words": [
      {
        "front": "景色",
        "reading": "けしき",
        "meaning": "scenery, view",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "海岸",
        "reading": "かいがん",
        "meaning": "coast, seashore",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "夏休み",
        "reading": "なつやすみ",
        "meaning": "summer vacation",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "機会",
        "reading": "きかい",
        "meaning": "opportunity, chance",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Homophone: 機械 (machine)",
        "example": {
          "jp": "また話す機会があれば嬉しいです。",
          "reading": "またはなすきかいがあればうれしいです。",
          "en": "I'd be glad if we have a chance to talk again."
        }
      },
      {
        "front": "費用",
        "reading": "ひよう",
        "meaning": "cost, expense",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "旅館",
        "reading": "りょかん",
        "meaning": "traditional Japanese inn",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "交通費",
        "reading": "こうつうひ",
        "meaning": "transportation expenses",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "お土産",
        "reading": "おみやげ",
        "meaning": "souvenir",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "予約",
        "reading": "よやく",
        "meaning": "reservation, booking",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "例",
        "reading": "れい",
        "meaning": "example",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "お金持ち",
        "reading": "おかねもち",
        "meaning": "rich person, wealthy",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "駅前",
        "reading": "えきまえ",
        "meaning": "in front of the station",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "女性",
        "reading": "じょせい",
        "meaning": "woman, female",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "男性",
        "reading": "だんせい",
        "meaning": "man, male",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "お客",
        "reading": "おきゃく",
        "meaning": "guest, customer",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "無理",
        "reading": "むり",
        "meaning": "impossible; unreasonable",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "無理をしないでくださいね。",
          "reading": "むりをしないでくださいね。",
          "en": "Please don't overdo it."
        }
      },
      {
        "front": "要る",
        "reading": "いる",
        "meaning": "to need (takes が)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Godan -ru verb (takes が)",
        "example": {
          "jp": "この旅行には十万円要ります。",
          "reading": "このりょこうにはじゅうまんえんいります。",
          "en": "This trip requires 100,000 yen. (godan -ru, takes が)"
        }
      },
      {
        "front": "過ごす",
        "reading": "すごす",
        "meaning": "to spend (time)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "太る",
        "reading": "ふとる",
        "meaning": "to gain weight",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "育つ",
        "reading": "そだつ",
        "meaning": "to grow up (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "伝える",
        "reading": "つたえる",
        "meaning": "to convey, tell, pass on",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "先生によろしく伝えてください。",
          "reading": "せんせいによろしくつたえてください。",
          "en": "Please give my regards to the teacher."
        }
      },
      {
        "front": "着く",
        "reading": "つく",
        "meaning": "to arrive",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "踊る",
        "reading": "おどる",
        "meaning": "to dance",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "間違える",
        "reading": "まちがえる",
        "meaning": "to make a mistake",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "もし",
        "reading": "もし",
        "meaning": "if (supposition)",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "〜以下",
        "reading": "〜いか",
        "meaning": "or less, below",
        "pos": "suffix",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "〜以上",
        "reading": "〜いじょう",
        "meaning": "or more, above",
        "pos": "suffix",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      }
    ]
  },
  {
    "lesson": 33,
    "deckName": "Lesson 33 · Keigo: Honorific & Humble Japanese",
    "titleJp": "先生は けさの 新聞を お読みに なりましたか",
    "titleEn": "Keigo: Honorific & Humble Japanese",
    "coreCount": 17,
    "usefulCount": 4,
    "keptCount": 21,
    "skippedCount": 4,
    "words": [
      {
        "front": "お願い",
        "reading": "おねがい",
        "meaning": "request, favor",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "エレベーター",
        "reading": "エレベーター",
        "meaning": "elevator",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ロビー",
        "reading": "ロビー",
        "meaning": "lobby",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "久しぶり",
        "reading": "ひさしぶり",
        "meaning": "first time in a while",
        "pos": "noun/na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "お久しぶりですね。元気でしたか。",
          "reading": "おひさしぶりですね。げんきでしたか。",
          "en": "Long time no see! Have you been well?"
        }
      },
      {
        "front": "昨年",
        "reading": "さくねん",
        "meaning": "last year (formal)",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "ご存じ",
        "reading": "ごぞんじ",
        "meaning": "knowing (honorific)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Honorific (know)",
        "example": {
          "jp": "このお店をご存じですか。",
          "reading": "このおみせをごぞんじですか。",
          "en": "Do you know this shop? (honorific)"
        }
      },
      {
        "front": "楽",
        "reading": "らく",
        "meaning": "comfortable, easy",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "いらっしゃる",
        "reading": "いらっしゃる",
        "meaning": "to be/go/come (honorific)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Honorific (be / go / come)",
        "example": {
          "jp": "田中先生はいらっしゃいますか。",
          "reading": "たなかせんせいはいらっしゃいますか。",
          "en": "Is Professor Tanaka here? (honorific)"
        }
      },
      {
        "front": "おっしゃる",
        "reading": "おっしゃる",
        "meaning": "to say (honorific)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Honorific (say)",
        "example": {
          "jp": "先生はそうおっしゃいました。",
          "reading": "せんせいはそうおっしゃいました。",
          "en": "The teacher said so. (honorific)"
        }
      },
      {
        "front": "召し上がる",
        "reading": "めしあがる",
        "meaning": "to eat/drink (honorific)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Honorific (eat / drink)",
        "example": {
          "jp": "どうぞ、ゆっくり召し上がってください。",
          "reading": "どうぞ、ゆっくりめしあがってください。",
          "en": "Please enjoy your meal. (honorific)"
        }
      },
      {
        "front": "なさる",
        "reading": "なさる",
        "meaning": "to do (honorific)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Honorific (do)",
        "example": {
          "jp": "明日、どうなさいますか。",
          "reading": "あした、どうなさいますか。",
          "en": "What will you do tomorrow? (honorific)"
        }
      },
      {
        "front": "ご覧になる",
        "reading": "ごらんになる",
        "meaning": "to see/look (honorific)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Honorific (see / look)",
        "example": {
          "jp": "もうこの映画をご覧になりましたか。",
          "reading": "もうこのえいがをごらんになりましたか。",
          "en": "Have you seen this movie already? (honorific)"
        }
      },
      {
        "front": "まいる",
        "reading": "まいる",
        "meaning": "to go/come (humble)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Humble (go / come)",
        "example": {
          "jp": "すぐそちらへまいります。",
          "reading": "すぐそちらへまいります。",
          "en": "I will head over right away. (humble)"
        }
      },
      {
        "front": "いたす",
        "reading": "いたす",
        "meaning": "to do (humble)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Humble (do)",
        "example": {
          "jp": "私が説明いたします。",
          "reading": "わたしがせつめいいたします。",
          "en": "I will explain it. (humble)"
        }
      },
      {
        "front": "申す",
        "reading": "もうす",
        "meaning": "to say / be named (humble)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Humble (say / be named)",
        "example": {
          "jp": "田中と申します。",
          "reading": "たなかともうします。",
          "en": "My name is Tanaka. (humble)"
        }
      },
      {
        "front": "おる",
        "reading": "おる",
        "meaning": "to be (humble)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Humble (be)",
        "example": {
          "jp": "今、駅におります。",
          "reading": "いま、えきにおります。",
          "en": "I am at the station now. (humble)"
        }
      },
      {
        "front": "亡くなる",
        "reading": "なくなる",
        "meaning": "to pass away (polite)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Polite euphemism for 死ぬ"
      },
      {
        "front": "見送る",
        "reading": "みおくる",
        "meaning": "to see off (at station/airport)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "先ほど",
        "reading": "さきほど",
        "meaning": "a short while ago (polite)",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "Polite form of さっき",
        "example": {
          "jp": "先ほど、メールを送りました。",
          "reading": "さきほど、メールをおくりました。",
          "en": "I sent the email a short while ago. (polite)"
        }
      },
      {
        "front": "いらっしゃいませ",
        "reading": "いらっしゃいませ",
        "meaning": "Welcome (staff to customer)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Used exclusively by shop/restaurant staff greeting customers — customers don't say it back (just nod). For friends visiting home, use いらっしゃい or ようこそ."
      },
      {
        "front": "〜様",
        "reading": "〜さま",
        "meaning": "formal honorific suffix",
        "pos": "suffix",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      }
    ]
  },
  {
    "lesson": 34,
    "deckName": "Lesson 34 · Casual Speech & Farewells",
    "titleJp": "君は 何に する",
    "titleEn": "Casual Speech & Farewells",
    "coreCount": 11,
    "usefulCount": 8,
    "keptCount": 19,
    "skippedCount": 5,
    "words": [
      {
        "front": "君",
        "reading": "きみ",
        "meaning": "you (casual, peer/junior)",
        "pos": "pronoun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Mainly used by men or seniors to peers/juniors"
      },
      {
        "front": "ぼく",
        "reading": "ぼく",
        "meaning": "I, me (casual, male)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Casual male 'I'"
      },
      {
        "front": "出発",
        "reading": "しゅっぱつ",
        "meaning": "departure",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "空港",
        "reading": "くうこう",
        "meaning": "airport",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "港",
        "reading": "みなと",
        "meaning": "port, harbor",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "用意",
        "reading": "ようい",
        "meaning": "preparation",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "世話",
        "reading": "せわ",
        "meaning": "care, looking after",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "",
        "example": {
          "jp": "いつもお世話になっております。",
          "reading": "いつもおせわになっております。",
          "en": "Thank you for your continued support."
        }
      },
      {
        "front": "お勘定",
        "reading": "おかんじょう",
        "meaning": "bill, check (restaurant)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "お会計 (おかいけい) is also very common today"
      },
      {
        "front": "周り",
        "reading": "まわり",
        "meaning": "surroundings, around",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "間",
        "reading": "あいだ",
        "meaning": "between; interval, time",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "ジュース",
        "reading": "ジュース",
        "meaning": "juice",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "アイスクリーム",
        "reading": "アイスクリーム",
        "meaning": "ice cream",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "払う",
        "reading": "はらう",
        "meaning": "to pay",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": ""
      },
      {
        "front": "本当に",
        "reading": "ほんとうに",
        "meaning": "really, truly",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "わざわざ",
        "reading": "わざわざ",
        "meaning": "going out of one's way to",
        "pos": "adv",
        "jlpt": "N3",
        "priority": "useful",
        "note": ""
      },
      {
        "front": "うん",
        "reading": "うん",
        "meaning": "yeah, yep (casual)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": ""
      },
      {
        "front": "かしこまりました",
        "reading": "かしこまりました",
        "meaning": "Certainly, right away (formal keigo)",
        "pos": "expression",
        "jlpt": "N3",
        "priority": "core",
        "note": "Humble keigo used by staff or juniors confirming a customer's/superior's request. Too stiff with friends or equals (use わかりました).",
        "example": {
          "jp": "かしこまりました。すぐにお持ちします。",
          "reading": "かしこまりました。すぐにおもちします。",
          "en": "Certainly. I'll bring it right away."
        }
      },
      {
        "front": "お待たせいたしました",
        "reading": "おまたせいたしました",
        "meaning": "thank you for waiting (keigo)",
        "pos": "expression",
        "jlpt": "N4",
        "priority": "core",
        "note": "",
        "example": {
          "jp": "お待たせいたしました。どうぞこちらへ。",
          "reading": "おまたせいたしました。どうぞこちらへ。",
          "en": "Thank you for waiting. Right this way."
        }
      },
      {
        "front": "お元気で",
        "reading": "おげんきで",
        "meaning": "Stay well / take care (long farewell)",
        "pos": "expression",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Warm farewell when parting for a long time or permanently (moving away, graduating). Don't use if you'll see them again soon."
      }
    ]
  }
];
