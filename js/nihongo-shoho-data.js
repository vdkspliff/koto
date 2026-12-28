/**
 * 『日本語初歩』 (Nihongo Shoho) — Audited Lesson-by-Lesson Vocabulary (Lessons 1–34)
 *
 * Extracted verbatim from the scanned textbook's `◎ あたらしい ことば` / `◎ 新しい 言葉`
 * sections (учебник/006.png–302.png), deduplicated across lessons, and audited for
 * modern Japanese usefulness.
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
        "note": "In book: にほんご"
      },
      {
        "front": "英語",
        "reading": "えいご",
        "meaning": "English language",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: えいご"
      },
      {
        "front": "先生",
        "reading": "せんせい",
        "meaning": "teacher, instructor; doctor",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: せんせい"
      },
      {
        "front": "学生",
        "reading": "がくせい",
        "meaning": "student",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: がくせい"
      },
      {
        "front": "人",
        "reading": "ひと",
        "meaning": "person, people",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ひと"
      },
      {
        "front": "方",
        "reading": "かた",
        "meaning": "person (polite)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite equivalent of 人; e.g. この方"
      },
      {
        "front": "男",
        "reading": "おとこ",
        "meaning": "man, male",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Often used as 男の人 / 男の子"
      },
      {
        "front": "女",
        "reading": "おんな",
        "meaning": "woman, female",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Often used as 女の人 / 女の子"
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
        "note": "Common country name"
      },
      {
        "front": "アメリカ",
        "reading": "アメリカ",
        "meaning": "United States, America",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Common country name"
      },
      {
        "front": "イギリス",
        "reading": "イギリス",
        "meaning": "United Kingdom, Britain",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Common country name"
      },
      {
        "front": "フランス",
        "reading": "フランス",
        "meaning": "France",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Common country name"
      },
      {
        "front": "オーストラリア",
        "reading": "オーストラリア",
        "meaning": "Australia",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Common country name"
      },
      {
        "front": "私",
        "reading": "わたし",
        "meaning": "I, me",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Neutral polite first-person pronoun"
      },
      {
        "front": "あなた",
        "reading": "あなた",
        "meaning": "you",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Avoid overuse; Japanese usually uses name + さん"
      },
      {
        "front": "だれ",
        "reading": "だれ",
        "meaning": "who",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Plain 'who'; kanji 誰"
      },
      {
        "front": "どなた",
        "reading": "どなた",
        "meaning": "who (polite)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite equivalent of だれ"
      },
      {
        "front": "この",
        "reading": "この",
        "meaning": "this (+ noun)",
        "pos": "adnominal",
        "jlpt": "N5",
        "priority": "core",
        "note": "Ko-so-a-do demonstrative (near speaker)"
      },
      {
        "front": "その",
        "reading": "その",
        "meaning": "that (+ noun)",
        "pos": "adnominal",
        "jlpt": "N5",
        "priority": "core",
        "note": "Ko-so-a-do demonstrative (near listener)"
      },
      {
        "front": "あの",
        "reading": "あの",
        "meaning": "that over there (+ noun)",
        "pos": "adnominal",
        "jlpt": "N5",
        "priority": "core",
        "note": "Ko-so-a-do demonstrative (far from both)"
      },
      {
        "front": "どの",
        "reading": "どの",
        "meaning": "which (+ noun)",
        "pos": "adnominal",
        "jlpt": "N5",
        "priority": "core",
        "note": "Ko-so-a-do question modifier"
      },
      {
        "front": "はい",
        "reading": "はい",
        "meaning": "yes",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite affirmative"
      },
      {
        "front": "いいえ",
        "reading": "いいえ",
        "meaning": "no",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite negative"
      },
      {
        "front": "こんにちは",
        "reading": "こんにちは",
        "meaning": "hello, good afternoon",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Written with は, pronounced wa"
      },
      {
        "front": "はじめまして",
        "reading": "はじめまして",
        "meaning": "nice to meet you",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Used only on first meeting"
      },
      {
        "front": "どうぞよろしく",
        "reading": "どうぞよろしく",
        "meaning": "pleased to meet you",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Short for どうぞよろしくお願いします"
      },
      {
        "front": "〜人（国籍）",
        "reading": "〜じん",
        "meaning": "nationality suffix (e.g. 日本人)",
        "pos": "suffix",
        "jlpt": "N5",
        "priority": "core",
        "note": "Attach to country name"
      },
      {
        "front": "〜さん",
        "reading": "〜さん",
        "meaning": "Mr./Ms. polite name suffix",
        "pos": "suffix",
        "jlpt": "N5",
        "priority": "core",
        "note": "Standard respectful title"
      },
      {
        "front": "〜語",
        "reading": "〜ご",
        "meaning": "language suffix (e.g. 日本語)",
        "pos": "suffix",
        "jlpt": "N5",
        "priority": "core",
        "note": "Attach to country name"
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
        "note": "In book: つくえ"
      },
      {
        "front": "いす",
        "reading": "いす",
        "meaning": "chair",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Usually written in kana (kanji 椅子)"
      },
      {
        "front": "電気",
        "reading": "でんき",
        "meaning": "electricity; electric light",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: でんき"
      },
      {
        "front": "本",
        "reading": "ほん",
        "meaning": "book",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ほん"
      },
      {
        "front": "鉛筆",
        "reading": "えんぴつ",
        "meaning": "pencil",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: えんぴつ"
      },
      {
        "front": "新聞",
        "reading": "しんぶん",
        "meaning": "newspaper",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: しんぶん"
      },
      {
        "front": "時計",
        "reading": "とけい",
        "meaning": "clock, watch",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: とけい"
      },
      {
        "front": "靴",
        "reading": "くつ",
        "meaning": "shoes",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: くつ"
      },
      {
        "front": "家",
        "reading": "うち",
        "meaning": "home, house",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Reads うち for one's own home, いえ for physical house"
      },
      {
        "front": "電車",
        "reading": "でんしゃ",
        "meaning": "train",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: でんしゃ"
      },
      {
        "front": "傘",
        "reading": "かさ",
        "meaning": "umbrella",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: かさ"
      },
      {
        "front": "帽子",
        "reading": "ぼうし",
        "meaning": "hat, cap",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ぼうし"
      },
      {
        "front": "車",
        "reading": "くるま",
        "meaning": "car, automobile",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Book uses じどうしゃ; modern speech strongly prefers 車 (くるま)"
      },
      {
        "front": "かばん",
        "reading": "かばん",
        "meaning": "bag, briefcase",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Usually kana in everyday writing"
      },
      {
        "front": "靴下",
        "reading": "くつした",
        "meaning": "socks",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: くつした"
      },
      {
        "front": "ネクタイ",
        "reading": "ネクタイ",
        "meaning": "necktie",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Loanword"
      },
      {
        "front": "スリッパ",
        "reading": "スリッパ",
        "meaning": "slippers",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Essential for Japanese homes"
      },
      {
        "front": "眼鏡",
        "reading": "めがね",
        "meaning": "glasses, eyeglasses",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Often written in kana: めがね"
      },
      {
        "front": "シャツ",
        "reading": "シャツ",
        "meaning": "shirt",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "上着",
        "reading": "うわぎ",
        "meaning": "jacket, coat, outerwear",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: うわぎ"
      },
      {
        "front": "ズボン",
        "reading": "ズボン",
        "meaning": "trousers, pants",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Also パンツ in modern fashion"
      },
      {
        "front": "スカート",
        "reading": "スカート",
        "meaning": "skirt",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Loanword"
      },
      {
        "front": "サンダル",
        "reading": "サンダル",
        "meaning": "sandals",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Loanword"
      },
      {
        "front": "これ",
        "reading": "これ",
        "meaning": "this one (near speaker)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Standalone demonstrative"
      },
      {
        "front": "それ",
        "reading": "それ",
        "meaning": "that one (near listener)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Standalone demonstrative"
      },
      {
        "front": "あれ",
        "reading": "あれ",
        "meaning": "that one over there",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Standalone demonstrative"
      },
      {
        "front": "どれ",
        "reading": "どれ",
        "meaning": "which one (of 3+)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Standalone question pronoun"
      },
      {
        "front": "何",
        "reading": "なん",
        "meaning": "what",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Also read なに depending on following sound"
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
        "note": "In book: でんわ; 電話をかける = make a call"
      },
      {
        "front": "テレビ",
        "reading": "テレビ",
        "meaning": "television, TV",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Everyday loanword"
      },
      {
        "front": "ベッド",
        "reading": "ベッド",
        "meaning": "bed",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Everyday loanword"
      },
      {
        "front": "部屋",
        "reading": "へや",
        "meaning": "room",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: へや"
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
        "note": "In book: れいぞうこ"
      },
      {
        "front": "中",
        "reading": "なか",
        "meaning": "inside, middle",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Spatial noun"
      },
      {
        "front": "上",
        "reading": "うえ",
        "meaning": "on, above, top",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Spatial noun"
      },
      {
        "front": "下",
        "reading": "した",
        "meaning": "under, below, bottom",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Spatial noun"
      },
      {
        "front": "そば",
        "reading": "そば",
        "meaning": "beside, near",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Also 近く (ちかく) in modern speech"
      },
      {
        "front": "向こう",
        "reading": "むこう",
        "meaning": "across, opposite side, over there",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: むこう"
      },
      {
        "front": "野菜",
        "reading": "やさい",
        "meaning": "vegetables",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: やさい"
      },
      {
        "front": "果物",
        "reading": "くだもの",
        "meaning": "fruit",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: くだもの"
      },
      {
        "front": "牛乳",
        "reading": "ぎゅうにゅう",
        "meaning": "milk",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ぎゅうにゅう"
      },
      {
        "front": "卵",
        "reading": "たまご",
        "meaning": "egg",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: たまご"
      },
      {
        "front": "ご飯",
        "reading": "ごはん",
        "meaning": "cooked rice; meal",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ごはん"
      },
      {
        "front": "病院",
        "reading": "びょういん",
        "meaning": "hospital",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: びょういん"
      },
      {
        "front": "工場",
        "reading": "こうじょう",
        "meaning": "factory",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: こうじょう"
      },
      {
        "front": "学校",
        "reading": "がっこう",
        "meaning": "school",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: がっこう"
      },
      {
        "front": "教室",
        "reading": "きょうしつ",
        "meaning": "classroom",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: きょうしつ"
      },
      {
        "front": "駅",
        "reading": "えき",
        "meaning": "train station",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: えき"
      },
      {
        "front": "郵便局",
        "reading": "ゆうびんきょく",
        "meaning": "post office",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ゆうびんきょく"
      },
      {
        "front": "山",
        "reading": "やま",
        "meaning": "mountain",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Basic geography"
      },
      {
        "front": "川",
        "reading": "かわ",
        "meaning": "river",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Basic geography"
      },
      {
        "front": "はさみ",
        "reading": "はさみ",
        "meaning": "scissors",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Usually written in kana"
      },
      {
        "front": "ナイフ",
        "reading": "ナイフ",
        "meaning": "knife",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Loanword"
      },
      {
        "front": "ノート",
        "reading": "ノート",
        "meaning": "notebook",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "消しゴム",
        "reading": "けしゴム",
        "meaning": "eraser",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: けしゴム"
      },
      {
        "front": "紙",
        "reading": "かみ",
        "meaning": "paper",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: かみ"
      },
      {
        "front": "ここ",
        "reading": "ここ",
        "meaning": "here",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Near speaker"
      },
      {
        "front": "そこ",
        "reading": "そこ",
        "meaning": "there",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Near listener"
      },
      {
        "front": "あそこ",
        "reading": "あそこ",
        "meaning": "over there",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Far from both"
      },
      {
        "front": "どこ",
        "reading": "どこ",
        "meaning": "where",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Question word"
      },
      {
        "front": "ある",
        "reading": "ある",
        "meaning": "to exist (inanimate), to have",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite form: あります"
      },
      {
        "front": "何も",
        "reading": "なにも",
        "meaning": "nothing (+ negative)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "e.g. 何もありません"
      },
      {
        "front": "何か",
        "reading": "なにか",
        "meaning": "something",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "e.g. 何かありますか"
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
        "note": "Spatial noun"
      },
      {
        "front": "前",
        "reading": "まえ",
        "meaning": "in front of; before",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Spatial noun"
      },
      {
        "front": "庭",
        "reading": "にわ",
        "meaning": "garden, yard",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: にわ"
      },
      {
        "front": "木",
        "reading": "き",
        "meaning": "tree, wood",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Basic noun"
      },
      {
        "front": "池",
        "reading": "いけ",
        "meaning": "pond",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: いけ"
      },
      {
        "front": "鳥",
        "reading": "とり",
        "meaning": "bird",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: とり"
      },
      {
        "front": "魚",
        "reading": "さかな",
        "meaning": "fish",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: さかな"
      },
      {
        "front": "犬",
        "reading": "いぬ",
        "meaning": "dog",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: いぬ"
      },
      {
        "front": "猫",
        "reading": "ねこ",
        "meaning": "cat",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ねこ"
      },
      {
        "front": "建物",
        "reading": "たてもの",
        "meaning": "building",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: たてもの"
      },
      {
        "front": "図書館",
        "reading": "としょかん",
        "meaning": "library",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: としょかん"
      },
      {
        "front": "トイレ",
        "reading": "トイレ",
        "meaning": "restroom, toilet",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Everyday loanword"
      },
      {
        "front": "事務室",
        "reading": "じむしつ",
        "meaning": "office",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "School/work admin office"
      },
      {
        "front": "門",
        "reading": "もん",
        "meaning": "gate",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "e.g. 学校の前/門"
      },
      {
        "front": "東",
        "reading": "ひがし",
        "meaning": "east",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Compass direction"
      },
      {
        "front": "西",
        "reading": "にし",
        "meaning": "west",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Compass direction"
      },
      {
        "front": "南",
        "reading": "みなみ",
        "meaning": "south",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Compass direction"
      },
      {
        "front": "北",
        "reading": "きた",
        "meaning": "north",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Compass direction"
      },
      {
        "front": "どちら",
        "reading": "どちら",
        "meaning": "which way; which one (polite)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite direction/choice"
      },
      {
        "front": "こちら",
        "reading": "こちら",
        "meaning": "this way; this person (polite)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite ko-so-a-do"
      },
      {
        "front": "そちら",
        "reading": "そちら",
        "meaning": "that way (polite)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite ko-so-a-do"
      },
      {
        "front": "あちら",
        "reading": "あちら",
        "meaning": "that way over there (polite)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite ko-so-a-do"
      },
      {
        "front": "いる",
        "reading": "いる",
        "meaning": "to exist (animate: people, animals)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite form: います"
      },
      {
        "front": "どこか",
        "reading": "どこか",
        "meaning": "somewhere",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "e.g. どこかにあります"
      },
      {
        "front": "どこにも",
        "reading": "どこにも",
        "meaning": "nowhere (+ negative)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "e.g. どこにもいません"
      },
      {
        "front": "だれか",
        "reading": "だれか",
        "meaning": "someone",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Book uses polite どなたか; だれか is far more common"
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
        "note": "Usually written in kana"
      },
      {
        "front": "みかん",
        "reading": "みかん",
        "meaning": "mandarin orange",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Very common fruit in Japan"
      },
      {
        "front": "バナナ",
        "reading": "バナナ",
        "meaning": "banana",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Loanword"
      },
      {
        "front": "子ども",
        "reading": "こども",
        "meaning": "child, children",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Preferred modern orthography (子 + ども)"
      },
      {
        "front": "一人",
        "reading": "ひとり",
        "meaning": "one person; alone",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Irregular native counter"
      },
      {
        "front": "二人",
        "reading": "ふたり",
        "meaning": "two people",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Irregular native counter"
      },
      {
        "front": "みんな",
        "reading": "みんな",
        "meaning": "everyone, everybody",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Casual/everyday; polite みなさん"
      },
      {
        "front": "小学校",
        "reading": "しょうがっこう",
        "meaning": "elementary school",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: しょうがっこう"
      },
      {
        "front": "生徒",
        "reading": "せいと",
        "meaning": "pupil, student (middle/high school)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: せいと"
      },
      {
        "front": "皿",
        "reading": "さら",
        "meaning": "plate, dish",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: さら"
      },
      {
        "front": "茶碗",
        "reading": "ちゃわん",
        "meaning": "rice bowl",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Common tableware in Japan"
      },
      {
        "front": "はがき",
        "reading": "はがき",
        "meaning": "postcard",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Kanji 葉書"
      },
      {
        "front": "封筒",
        "reading": "ふうとう",
        "meaning": "envelope",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: ふうとう"
      },
      {
        "front": "切手",
        "reading": "きって",
        "meaning": "postage stamp",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: きって"
      },
      {
        "front": "ハンカチ",
        "reading": "ハンカチ",
        "meaning": "handkerchief",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Widely carried in Japan"
      },
      {
        "front": "自転車",
        "reading": "じてんしゃ",
        "meaning": "bicycle",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: じてんしゃ"
      },
      {
        "front": "カメラ",
        "reading": "カメラ",
        "meaning": "camera",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "雑誌",
        "reading": "ざっし",
        "meaning": "magazine",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ざっし"
      },
      {
        "front": "瓶",
        "reading": "びん",
        "meaning": "bottle",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Often written in kana: びん"
      },
      {
        "front": "虫",
        "reading": "むし",
        "meaning": "insect, bug",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: むし"
      },
      {
        "front": "いくつ",
        "reading": "いくつ",
        "meaning": "how many; how old",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Used with native counters つ"
      },
      {
        "front": "赤い",
        "reading": "あかい",
        "meaning": "red",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: あかい"
      },
      {
        "front": "青い",
        "reading": "あおい",
        "meaning": "blue, green (traffic light)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Used for traffic lights & vegetation too"
      },
      {
        "front": "白い",
        "reading": "しろい",
        "meaning": "white",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: しろい"
      },
      {
        "front": "黒い",
        "reading": "くろい",
        "meaning": "black",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: くろい"
      },
      {
        "front": "黄色い",
        "reading": "きいろい",
        "meaning": "yellow",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: きいろい"
      },
      {
        "front": "たくさん",
        "reading": "たくさん",
        "meaning": "a lot, many, much",
        "pos": "adv/noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "High frequency quantifier"
      },
      {
        "front": "少し",
        "reading": "すこし",
        "meaning": "a little, a few",
        "pos": "adv/noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: すこし"
      },
      {
        "front": "大勢",
        "reading": "おおぜい",
        "meaning": "many people, a crowd",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Used only for people"
      },
      {
        "front": "そう",
        "reading": "そう",
        "meaning": "so, that way",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "e.g. そうです"
      },
      {
        "front": "〜人（人数）",
        "reading": "〜にん",
        "meaning": "counter for people (3+)",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "Note: 1=ひとり, 2=ふたり, 4=よにん"
      },
      {
        "front": "〜枚",
        "reading": "〜まい",
        "meaning": "counter for flat objects",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "Paper, shirts, plates, tickets"
      },
      {
        "front": "〜台",
        "reading": "〜だい",
        "meaning": "counter for machines/vehicles",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "Cars, bikes, TVs, computers"
      },
      {
        "front": "〜冊",
        "reading": "〜さつ",
        "meaning": "counter for books/notebooks",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ～さつ"
      },
      {
        "front": "〜本",
        "reading": "〜ほん",
        "meaning": "counter for long cylindrical items",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pens, bottles, umbrellas, trains (ぼん/ぽん)"
      },
      {
        "front": "〜匹",
        "reading": "〜ひき",
        "meaning": "counter for small animals",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "Cats, dogs, fish, bugs (びき/ぴき)"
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
        "note": "In book: はな"
      },
      {
        "front": "店",
        "reading": "みせ",
        "meaning": "shop, store",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite: お店"
      },
      {
        "front": "お金",
        "reading": "おかね",
        "meaning": "money",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Almost always with お-"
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
        "note": "Japanese groups big numbers by 10,000"
      },
      {
        "front": "ボールペン",
        "reading": "ボールペン",
        "meaning": "ballpoint pen",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Everyday stationery"
      },
      {
        "front": "本屋",
        "reading": "ほんや",
        "meaning": "bookstore",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "〜屋 = shop selling X"
      },
      {
        "front": "薬",
        "reading": "くすり",
        "meaning": "medicine",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Take medicine = 薬を飲む"
      },
      {
        "front": "薬局",
        "reading": "やっきょく",
        "meaning": "pharmacy, drugstore",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Book uses くすりや; modern speech prefers 薬局 / ドラッグストア"
      },
      {
        "front": "水",
        "reading": "みず",
        "meaning": "cold water",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 水"
      },
      {
        "front": "お湯",
        "reading": "おゆ",
        "meaning": "hot water",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Contrasts with 水 (cold water)"
      },
      {
        "front": "いくら",
        "reading": "いくら",
        "meaning": "how much (price)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Essential shopping phrase"
      },
      {
        "front": "大きい",
        "reading": "おおきい",
        "meaning": "big, large",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 大きい"
      },
      {
        "front": "小さい",
        "reading": "ちいさい",
        "meaning": "small, little",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 小さい"
      },
      {
        "front": "高い",
        "reading": "たかい",
        "meaning": "expensive; tall, high",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 安い (price) / 低い (height)"
      },
      {
        "front": "安い",
        "reading": "やすい",
        "meaning": "cheap, inexpensive",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: やすい"
      },
      {
        "front": "長い",
        "reading": "ながい",
        "meaning": "long",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ながい"
      },
      {
        "front": "短い",
        "reading": "みじかい",
        "meaning": "short (length)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: みじかい"
      },
      {
        "front": "太い",
        "reading": "ふとい",
        "meaning": "thick, fat (cylindrical)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Opposite: 細い"
      },
      {
        "front": "細い",
        "reading": "ほそい",
        "meaning": "thin, slender",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Opposite: 太い"
      },
      {
        "front": "冷たい",
        "reading": "つめたい",
        "meaning": "cold (to the touch / drinks)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Contrasts with 寒い (weather)"
      },
      {
        "front": "熱い",
        "reading": "あつい",
        "meaning": "hot (to the touch / drinks)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Contrasts with 暑い (weather)"
      },
      {
        "front": "きれい",
        "reading": "きれい",
        "meaning": "clean; pretty, beautiful",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Ends in い but conjugates as な-adjective!"
      },
      {
        "front": "丈夫",
        "reading": "じょうぶ",
        "meaning": "strong, sturdy, durable",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Also means healthy"
      },
      {
        "front": "買う",
        "reading": "かう",
        "meaning": "to buy",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite: かいます"
      },
      {
        "front": "ください",
        "reading": "ください",
        "meaning": "please give me",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "〜をください"
      },
      {
        "front": "全部",
        "reading": "ぜんぶ",
        "meaning": "all, everything, in total",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "e.g. 全部で千円"
      },
      {
        "front": "ありがとうございます",
        "reading": "ありがとうございます",
        "meaning": "thank you very much",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite everyday gratitude"
      },
      {
        "front": "それでは",
        "reading": "それでは",
        "meaning": "well then",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Spoken casual: じゃあ"
      },
      {
        "front": "〜円",
        "reading": "〜えん",
        "meaning": "Japanese yen",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "Currency counter"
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
        "note": "Irregular reading (今日)"
      },
      {
        "front": "明日",
        "reading": "あした",
        "meaning": "tomorrow",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Formal reading: あす"
      },
      {
        "front": "あさって",
        "reading": "あさって",
        "meaning": "day after tomorrow",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: あさって"
      },
      {
        "front": "昨日",
        "reading": "きのう",
        "meaning": "yesterday",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Irregular reading"
      },
      {
        "front": "おととい",
        "reading": "おととい",
        "meaning": "day before yesterday",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: おととい"
      },
      {
        "front": "今月",
        "reading": "こんげつ",
        "meaning": "this month",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: こんげつ"
      },
      {
        "front": "来月",
        "reading": "らいげつ",
        "meaning": "next month",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: らいげつ"
      },
      {
        "front": "先月",
        "reading": "せんげつ",
        "meaning": "last month",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: せんげつ"
      },
      {
        "front": "今年",
        "reading": "ことし",
        "meaning": "this year",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ことし"
      },
      {
        "front": "一年",
        "reading": "いちねん",
        "meaning": "one year",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Duration"
      },
      {
        "front": "一か月",
        "reading": "いっかげつ",
        "meaning": "one month (duration)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Duration counter 〜か月"
      },
      {
        "front": "一週間",
        "reading": "いっしゅうかん",
        "meaning": "one week",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Duration counter 〜週間"
      },
      {
        "front": "一日",
        "reading": "いちにち",
        "meaning": "one day (duration)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Contrasts with ついたち (1st of month)"
      },
      {
        "front": "誕生日",
        "reading": "たんじょうび",
        "meaning": "birthday",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: たんじょうび"
      },
      {
        "front": "国",
        "reading": "くに",
        "meaning": "country; hometown",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: くに"
      },
      {
        "front": "大学",
        "reading": "だいがく",
        "meaning": "university, college",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 大学"
      },
      {
        "front": "銀行",
        "reading": "ぎんこう",
        "meaning": "bank",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ぎんこう"
      },
      {
        "front": "大使館",
        "reading": "たいしかん",
        "meaning": "embassy",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: たいしかん"
      },
      {
        "front": "ホテル",
        "reading": "ホテル",
        "meaning": "hotel",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "アパート",
        "reading": "アパート",
        "meaning": "apartment (low-rise)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Modern high-rise is マンション"
      },
      {
        "front": "春",
        "reading": "はる",
        "meaning": "spring",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: はる"
      },
      {
        "front": "夏",
        "reading": "なつ",
        "meaning": "summer",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: なつ"
      },
      {
        "front": "秋",
        "reading": "あき",
        "meaning": "autumn, fall",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: あき"
      },
      {
        "front": "冬",
        "reading": "ふゆ",
        "meaning": "winter",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ふゆ"
      },
      {
        "front": "いつ",
        "reading": "いつ",
        "meaning": "when",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "No に needed after いつ"
      },
      {
        "front": "暖かい",
        "reading": "あたたかい",
        "meaning": "warm (weather)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Warm food/drinks use 温かい"
      },
      {
        "front": "暑い",
        "reading": "あつい",
        "meaning": "hot (weather)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Contrasts with 熱い (touch)"
      },
      {
        "front": "涼しい",
        "reading": "すずしい",
        "meaning": "cool (weather)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: すずしい"
      },
      {
        "front": "寒い",
        "reading": "さむい",
        "meaning": "cold (weather)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Contrasts with 冷たい (touch)"
      },
      {
        "front": "行く",
        "reading": "いく",
        "meaning": "to go",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite: いきます"
      },
      {
        "front": "来る",
        "reading": "くる",
        "meaning": "to come",
        "pos": "verb-kuru",
        "jlpt": "N5",
        "priority": "core",
        "note": "Irregular verb; polite: きます"
      },
      {
        "front": "入る",
        "reading": "はいる",
        "meaning": "to enter, go into",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Godan -ru verb (not ichidan!)"
      },
      {
        "front": "始まる",
        "reading": "はじまる",
        "meaning": "to begin, start (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pair: 始める (transitive)"
      },
      {
        "front": "生まれる",
        "reading": "うまれる",
        "meaning": "to be born",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 生まれる"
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
        "note": "In book: 毎日"
      },
      {
        "front": "仕事",
        "reading": "しごと",
        "meaning": "work, job",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: しごと"
      },
      {
        "front": "勉強",
        "reading": "べんきょう",
        "meaning": "study",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "勉強する = to study"
      },
      {
        "front": "公園",
        "reading": "こうえん",
        "meaning": "park",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: こうえん"
      },
      {
        "front": "運動",
        "reading": "うんどう",
        "meaning": "exercise, sports",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "運動する = to exercise"
      },
      {
        "front": "散歩",
        "reading": "さんぽ",
        "meaning": "a walk, stroll",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "散歩する = to take a walk"
      },
      {
        "front": "掃除",
        "reading": "そうじ",
        "meaning": "cleaning",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "掃除する = to clean"
      },
      {
        "front": "洗濯",
        "reading": "せんたく",
        "meaning": "laundry",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "洗濯する = to do laundry"
      },
      {
        "front": "買い物",
        "reading": "かいもの",
        "meaning": "shopping",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "買い物する = to shop"
      },
      {
        "front": "手紙",
        "reading": "てがみ",
        "meaning": "letter",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: てがみ"
      },
      {
        "front": "歌",
        "reading": "うた",
        "meaning": "song",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: うた"
      },
      {
        "front": "ピアノ",
        "reading": "ピアノ",
        "meaning": "piano",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Plays with 弾く (ひく)"
      },
      {
        "front": "パン",
        "reading": "パン",
        "meaning": "bread",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "From Portuguese pão"
      },
      {
        "front": "お茶",
        "reading": "おちゃ",
        "meaning": "tea (especially green tea)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Almost always with お-"
      },
      {
        "front": "お菓子",
        "reading": "おかし",
        "meaning": "sweets, snacks, candy",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: (お)かし"
      },
      {
        "front": "どう",
        "reading": "どう",
        "meaning": "how",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "e.g. どうですか = how is it?"
      },
      {
        "front": "どんな",
        "reading": "どんな",
        "meaning": "what kind of (+ noun)",
        "pos": "adnominal",
        "jlpt": "N5",
        "priority": "core",
        "note": "Asks for description"
      },
      {
        "front": "難しい",
        "reading": "むずかしい",
        "meaning": "difficult, hard",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: むずかしい"
      },
      {
        "front": "面白い",
        "reading": "おもしろい",
        "meaning": "interesting, funny",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: おもしろい"
      },
      {
        "front": "忙しい",
        "reading": "いそがしい",
        "meaning": "busy",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: いそがしい"
      },
      {
        "front": "楽しい",
        "reading": "たのしい",
        "meaning": "fun, enjoyable",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: たのしい"
      },
      {
        "front": "広い",
        "reading": "ひろい",
        "meaning": "wide, spacious",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 狭い"
      },
      {
        "front": "狭い",
        "reading": "せまい",
        "meaning": "narrow, cramped",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 広い"
      },
      {
        "front": "低い",
        "reading": "ひくい",
        "meaning": "low, short (height)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 高い"
      },
      {
        "front": "新しい",
        "reading": "あたらしい",
        "meaning": "new",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 古い"
      },
      {
        "front": "古い",
        "reading": "ふるい",
        "meaning": "old (things, not people)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 新しい"
      },
      {
        "front": "おいしい",
        "reading": "おいしい",
        "meaning": "delicious, tasty",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Usually written in kana"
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
        "note": "Opposite: 薄い"
      },
      {
        "front": "薄い",
        "reading": "うすい",
        "meaning": "thin; light (flavor/color)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Opposite: 厚い / 濃い"
      },
      {
        "front": "する",
        "reading": "する",
        "meaning": "to do",
        "pos": "verb-suru",
        "jlpt": "N5",
        "priority": "core",
        "note": "Irregular verb; polite: します"
      },
      {
        "front": "読む",
        "reading": "よむ",
        "meaning": "to read",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite: よみます"
      },
      {
        "front": "書く",
        "reading": "かく",
        "meaning": "to write, draw",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite: かきます"
      },
      {
        "front": "見る",
        "reading": "みる",
        "meaning": "to see, look, watch",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite: みます"
      },
      {
        "front": "聞く",
        "reading": "きく",
        "meaning": "to listen, hear; to ask",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Dual meaning: listen & ask"
      },
      {
        "front": "弾く",
        "reading": "ひく",
        "meaning": "to play (stringed/keyboard instrument)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "useful",
        "note": "e.g. ピアノを弾く"
      },
      {
        "front": "歌う",
        "reading": "うたう",
        "meaning": "to sing",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite: うたいます"
      },
      {
        "front": "食べる",
        "reading": "たべる",
        "meaning": "to eat",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite: たべます"
      },
      {
        "front": "飲む",
        "reading": "のむ",
        "meaning": "to drink; take (medicine)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite: のみます"
      },
      {
        "front": "大変",
        "reading": "たいへん",
        "meaning": "very; tough, hard",
        "pos": "adv/na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Common adverb & na-adj"
      },
      {
        "front": "あまり",
        "reading": "あまり",
        "meaning": "not very (+ negative)",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "e.g. あまり難しくない"
      },
      {
        "front": "しかし",
        "reading": "しかし",
        "meaning": "however, but",
        "pos": "conj",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Written/formal; spoken: でも"
      },
      {
        "front": "どこへも",
        "reading": "どこへも",
        "meaning": "nowhere (direction, + neg.)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Also どこにも"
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
        "note": "In book: あさ"
      },
      {
        "front": "今",
        "reading": "いま",
        "meaning": "now",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 今"
      },
      {
        "front": "夜",
        "reading": "よる",
        "meaning": "night, evening",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: よる"
      },
      {
        "front": "毎朝",
        "reading": "まいあさ",
        "meaning": "every morning",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 毎あさ"
      },
      {
        "front": "毎晩",
        "reading": "まいばん",
        "meaning": "every evening, every night",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 毎ばん"
      },
      {
        "front": "今朝",
        "reading": "けさ",
        "meaning": "this morning",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Irregular reading"
      },
      {
        "front": "ゆうべ",
        "reading": "ゆうべ",
        "meaning": "last night",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Modern speech also uses 昨夜 / 昨日の夜"
      },
      {
        "front": "午前",
        "reading": "ごぜん",
        "meaning": "morning, A.M.",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ごぜん"
      },
      {
        "front": "午後",
        "reading": "ごご",
        "meaning": "afternoon, P.M.",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ごご"
      },
      {
        "front": "昼休み",
        "reading": "ひるやすみ",
        "meaning": "lunch break",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ひるやすみ"
      },
      {
        "front": "授業",
        "reading": "じゅぎょう",
        "meaning": "class, lesson",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: じゅぎょう"
      },
      {
        "front": "バス",
        "reading": "バス",
        "meaning": "bus",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "飛行機",
        "reading": "ひこうき",
        "meaning": "airplane",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ひこうき"
      },
      {
        "front": "会社",
        "reading": "かいしゃ",
        "meaning": "company, office",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: かいしゃ"
      },
      {
        "front": "色",
        "reading": "いろ",
        "meaning": "color",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: いろ"
      },
      {
        "front": "大人",
        "reading": "おとな",
        "meaning": "adult",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Irregular reading"
      },
      {
        "front": "病気",
        "reading": "びょうき",
        "meaning": "illness, sickness",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: びょうき"
      },
      {
        "front": "体",
        "reading": "からだ",
        "meaning": "body",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: からだ"
      },
      {
        "front": "町",
        "reading": "まち",
        "meaning": "town, city",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Also 街"
      },
      {
        "front": "音",
        "reading": "おと",
        "meaning": "sound, noise",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: おと"
      },
      {
        "front": "半年",
        "reading": "はんとし",
        "meaning": "half a year",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 半年"
      },
      {
        "front": "どのぐらい",
        "reading": "どのぐらい",
        "meaning": "how long / how much",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Also どれくらい"
      },
      {
        "front": "早い",
        "reading": "はやい",
        "meaning": "early",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Fast is written 速い"
      },
      {
        "front": "遅い",
        "reading": "おそい",
        "meaning": "late; slow",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: おそい"
      },
      {
        "front": "暗い",
        "reading": "くらい",
        "meaning": "dark",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 明るい"
      },
      {
        "front": "汚い",
        "reading": "きたない",
        "meaning": "dirty",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: きれい"
      },
      {
        "front": "寂しい",
        "reading": "さびしい",
        "meaning": "lonely",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Also pronounced さみしい"
      },
      {
        "front": "元気",
        "reading": "げんき",
        "meaning": "healthy, energetic, fine",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "お元気ですか"
      },
      {
        "front": "にぎやか",
        "reading": "にぎやか",
        "meaning": "lively, bustling",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 静か"
      },
      {
        "front": "静か",
        "reading": "しずか",
        "meaning": "quiet",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: にぎやか"
      },
      {
        "front": "起きる",
        "reading": "おきる",
        "meaning": "to wake up, get up",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: おきる"
      },
      {
        "front": "寝る",
        "reading": "ねる",
        "meaning": "to sleep, go to bed",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ねる"
      },
      {
        "front": "終わる",
        "reading": "おわる",
        "meaning": "to end, finish",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pair: 終える (transitive)"
      },
      {
        "front": "なる",
        "reading": "なる",
        "meaning": "to become",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "〜になる / 〜くなる"
      },
      {
        "front": "かかる",
        "reading": "かかる",
        "meaning": "to take (time, money)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "e.g. 十分かかります"
      },
      {
        "front": "歩く",
        "reading": "あるく",
        "meaning": "to walk",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Te-form: 歩いて"
      },
      {
        "front": "帰る",
        "reading": "かえる",
        "meaning": "to return home, go back",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Godan -ru verb!"
      },
      {
        "front": "待つ",
        "reading": "まつ",
        "meaning": "to wait",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Te-form: 待って"
      },
      {
        "front": "もう",
        "reading": "もう",
        "meaning": "already; no longer",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pairs with まだ"
      },
      {
        "front": "まだ",
        "reading": "まだ",
        "meaning": "still; not yet (+ neg.)",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pairs with もう"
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
        "note": "Changes to ぷん on 1,3,4,6,8,10"
      },
      {
        "front": "〜時間",
        "reading": "〜じかん",
        "meaning": "hours (duration)",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "core",
        "note": "Duration vs point in time 〜時"
      },
      {
        "front": "〜秒",
        "reading": "〜びょう",
        "meaning": "seconds (counter)",
        "pos": "counter",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: ～びょう"
      },
      {
        "front": "〜ごろ",
        "reading": "〜ごろ",
        "meaning": "around (approximate time)",
        "pos": "suffix",
        "jlpt": "N5",
        "priority": "core",
        "note": "Time points only (contrasts with ぐらい)"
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
        "note": "In book: 天気"
      },
      {
        "front": "雨",
        "reading": "あめ",
        "meaning": "rain",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "雨が降る = it rains"
      },
      {
        "front": "雪",
        "reading": "ゆき",
        "meaning": "snow",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "雪が降る = it snows"
      },
      {
        "front": "風",
        "reading": "かぜ",
        "meaning": "wind",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "風が吹く = wind blows"
      },
      {
        "front": "空",
        "reading": "そら",
        "meaning": "sky",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 空"
      },
      {
        "front": "雷",
        "reading": "かみなり",
        "meaning": "thunder, lightning",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "雷が鳴る"
      },
      {
        "front": "気候",
        "reading": "きこう",
        "meaning": "climate",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: きこう"
      },
      {
        "front": "季節",
        "reading": "きせつ",
        "meaning": "season",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: きせつ"
      },
      {
        "front": "月",
        "reading": "つき",
        "meaning": "moon; month",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 月"
      },
      {
        "front": "同じ",
        "reading": "おなじ",
        "meaning": "same",
        "pos": "noun/adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "〜と同じ"
      },
      {
        "front": "都会",
        "reading": "とかい",
        "meaning": "big city, urban area",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Opposite: 田舎"
      },
      {
        "front": "所",
        "reading": "ところ",
        "meaning": "place",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Often written in kana: ところ"
      },
      {
        "front": "食べ物",
        "reading": "たべもの",
        "meaning": "food",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: たべもの"
      },
      {
        "front": "住所",
        "reading": "じゅうしょ",
        "meaning": "address",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: じゅうしょ"
      },
      {
        "front": "桜",
        "reading": "さくら",
        "meaning": "cherry blossom, sakura",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: さくら"
      },
      {
        "front": "物",
        "reading": "もの",
        "meaning": "thing, object (concrete)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Contrasts with こと (abstract)"
      },
      {
        "front": "テーブル",
        "reading": "テーブル",
        "meaning": "table",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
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
        "note": "In book: わるい"
      },
      {
        "front": "降る",
        "reading": "ふる",
        "meaning": "to fall (rain, snow)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "雨が降る / 雪が降る"
      },
      {
        "front": "やむ",
        "reading": "やむ",
        "meaning": "to stop (rain, snow, wind)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "雨がやむ"
      },
      {
        "front": "晴れる",
        "reading": "はれる",
        "meaning": "to clear up, be sunny",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: はれる"
      },
      {
        "front": "曇る",
        "reading": "くもる",
        "meaning": "to become cloudy",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: くもる"
      },
      {
        "front": "吹く",
        "reading": "ふく",
        "meaning": "to blow (wind)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "useful",
        "note": "風が吹く"
      },
      {
        "front": "違う",
        "reading": "ちがう",
        "meaning": "to differ, be wrong",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ちがう"
      },
      {
        "front": "多分",
        "reading": "たぶん",
        "meaning": "probably, maybe",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Often pairs with でしょう"
      },
      {
        "front": "一番",
        "reading": "いちばん",
        "meaning": "most, number one, best",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Superlative marker"
      },
      {
        "front": "〜中",
        "reading": "〜じゅう",
        "meaning": "all throughout (一年中)",
        "pos": "suffix",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Whole period/place"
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
        "note": "Others' father: お父さん"
      },
      {
        "front": "お父さん",
        "reading": "おとうさん",
        "meaning": "father (polite, someone else's)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Also used to address one's own dad"
      },
      {
        "front": "友達",
        "reading": "ともだち",
        "meaning": "friend",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 友だち"
      },
      {
        "front": "先輩",
        "reading": "せんぱい",
        "meaning": "senior (school/work)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Core Japanese social concept"
      },
      {
        "front": "話",
        "reading": "はなし",
        "meaning": "story, talk, conversation",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 話"
      },
      {
        "front": "文学",
        "reading": "ぶんがく",
        "meaning": "literature",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 文学"
      },
      {
        "front": "工業",
        "reading": "こうぎょう",
        "meaning": "industry, manufacturing",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 工業"
      },
      {
        "front": "技術",
        "reading": "ぎじゅつ",
        "meaning": "technology, technical skill",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: ぎじゅつ"
      },
      {
        "front": "見物",
        "reading": "けんぶつ",
        "meaning": "sightseeing",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Also 観光 (かんこう) is very common today"
      },
      {
        "front": "旅行",
        "reading": "りょこう",
        "meaning": "trip, travel",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "旅行する = to travel"
      },
      {
        "front": "外国",
        "reading": "がいこく",
        "meaning": "foreign country",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 外国"
      },
      {
        "front": "デパート",
        "reading": "デパート",
        "meaning": "department store",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "森",
        "reading": "もり",
        "meaning": "forest",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: 森"
      },
      {
        "front": "海",
        "reading": "うみ",
        "meaning": "sea, ocean, beach",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 海"
      },
      {
        "front": "田舎",
        "reading": "いなか",
        "meaning": "countryside, hometown",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Opposite: 都会"
      },
      {
        "front": "自分",
        "reading": "じぶん",
        "meaning": "oneself",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: じぶん"
      },
      {
        "front": "映画",
        "reading": "えいが",
        "meaning": "movie, film",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: えいが"
      },
      {
        "front": "映画館",
        "reading": "えいがかん",
        "meaning": "movie theater, cinema",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: えいがかん"
      },
      {
        "front": "音楽",
        "reading": "おんがく",
        "meaning": "music",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: おんがく"
      },
      {
        "front": "レストラン",
        "reading": "レストラン",
        "meaning": "restaurant",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "手",
        "reading": "て",
        "meaning": "hand, arm",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 手"
      },
      {
        "front": "忘れ物",
        "reading": "わすれもの",
        "meaning": "lost/forgotten item",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Very practical in Japan"
      },
      {
        "front": "習う",
        "reading": "ならう",
        "meaning": "to learn (from someone)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ならう"
      },
      {
        "front": "遊ぶ",
        "reading": "あそぶ",
        "meaning": "to play, hang out",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: あそぶ"
      },
      {
        "front": "泳ぐ",
        "reading": "およぐ",
        "meaning": "to swim",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: およぐ"
      },
      {
        "front": "働く",
        "reading": "はたらく",
        "meaning": "to work",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: はたらく"
      },
      {
        "front": "泊まる",
        "reading": "とまる",
        "meaning": "to stay overnight",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "e.g. ホテルに泊まる"
      },
      {
        "front": "出す",
        "reading": "だす",
        "meaning": "to take out; hand in; send (mail)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Transitive pair of 出る"
      },
      {
        "front": "洗う",
        "reading": "あらう",
        "meaning": "to wash",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: あらう"
      },
      {
        "front": "取る",
        "reading": "とる",
        "meaning": "to take, get",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: とる"
      },
      {
        "front": "戻る",
        "reading": "もどる",
        "meaning": "to return, go back",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: もどる"
      },
      {
        "front": "出かける",
        "reading": "でかける",
        "meaning": "to go out",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 出かける"
      },
      {
        "front": "一緒",
        "reading": "いっしょ",
        "meaning": "together",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "一緒に〜する"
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
        "note": "In book: やくそく"
      },
      {
        "front": "喫茶店",
        "reading": "きっさてん",
        "meaning": "coffee shop, cafe",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Classic cafe; modern speech also uses カフェ"
      },
      {
        "front": "停留所",
        "reading": "ていりゅうじょ",
        "meaning": "bus stop",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Usually shortened to バス停 (バスてい) today"
      },
      {
        "front": "反対",
        "reading": "はんたい",
        "meaning": "opposite; opposition",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: はんたい"
      },
      {
        "front": "質問",
        "reading": "しつもん",
        "meaning": "question",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "質問する = to ask a question"
      },
      {
        "front": "結婚",
        "reading": "けっこん",
        "meaning": "marriage",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "結婚する = to get married"
      },
      {
        "front": "けんか",
        "reading": "けんか",
        "meaning": "quarrel, fight, argument",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "けんかする"
      },
      {
        "front": "競争",
        "reading": "きょうそう",
        "meaning": "competition, race",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: きょうそう"
      },
      {
        "front": "母",
        "reading": "はは",
        "meaning": "mother (humble, my own)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Others' mother: お母さん"
      },
      {
        "front": "相談",
        "reading": "そうだん",
        "meaning": "consultation, discussion",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "相談する = to consult"
      },
      {
        "front": "荷物",
        "reading": "にもつ",
        "meaning": "luggage, baggage, parcel",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: にもつ"
      },
      {
        "front": "切符",
        "reading": "きっぷ",
        "meaning": "ticket (train/bus)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: きっぷ"
      },
      {
        "front": "着物",
        "reading": "きもの",
        "meaning": "kimono, traditional clothing",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Cultural staple"
      },
      {
        "front": "鍋",
        "reading": "なべ",
        "meaning": "pot, pan; hot pot",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: なべ"
      },
      {
        "front": "近い",
        "reading": "ちかい",
        "meaning": "near, close",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 遠い"
      },
      {
        "front": "遠い",
        "reading": "とおい",
        "meaning": "far, distant",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 近い"
      },
      {
        "front": "会う",
        "reading": "あう",
        "meaning": "to meet (a person)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes particle に: 友達に会う"
      },
      {
        "front": "出る",
        "reading": "でる",
        "meaning": "to leave, exit; appear",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes を for departure: 家を出る"
      },
      {
        "front": "乗る",
        "reading": "のる",
        "meaning": "to ride, board",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes に: バスに乗る"
      },
      {
        "front": "降りる",
        "reading": "おりる",
        "meaning": "to get off, disembark",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes を: バスを降りる"
      },
      {
        "front": "止まる",
        "reading": "とまる",
        "meaning": "to stop (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pair: 止める (transitive)"
      },
      {
        "front": "教える",
        "reading": "おしえる",
        "meaning": "to teach, tell, inform",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: おしえる"
      },
      {
        "front": "話す",
        "reading": "はなす",
        "meaning": "to speak, talk",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 話す"
      },
      {
        "front": "話し合う",
        "reading": "はなしあう",
        "meaning": "to discuss together",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 話しあう"
      },
      {
        "front": "切る",
        "reading": "きる",
        "meaning": "to cut; hang up (phone)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Godan -ru verb!"
      },
      {
        "front": "運ぶ",
        "reading": "はこぶ",
        "meaning": "to carry, transport",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: はこぶ"
      },
      {
        "front": "売る",
        "reading": "うる",
        "meaning": "to sell",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 買う"
      },
      {
        "front": "先に",
        "reading": "さきに",
        "meaning": "first, ahead",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "お先に失礼します"
      },
      {
        "front": "ええ",
        "reading": "ええ",
        "meaning": "yes (casual-polite)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Softer than はい in conversation"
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
        "note": "歯を磨く = brush teeth"
      },
      {
        "front": "顔",
        "reading": "かお",
        "meaning": "face",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: かお"
      },
      {
        "front": "朝ごはん",
        "reading": "あさごはん",
        "meaning": "breakfast",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Also 朝食 (ちょうしょく)"
      },
      {
        "front": "晩ごはん",
        "reading": "ばんごはん",
        "meaning": "dinner, supper",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Also 夕食 (ゆうしょく)"
      },
      {
        "front": "お風呂",
        "reading": "おふろ",
        "meaning": "bath",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "お風呂に入る = take a bath"
      },
      {
        "front": "タクシー",
        "reading": "タクシー",
        "meaning": "taxi",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "留学生",
        "reading": "りゅうがくせい",
        "meaning": "international student",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: りゅうがくせい"
      },
      {
        "front": "足",
        "reading": "あし",
        "meaning": "foot, leg",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 足"
      },
      {
        "front": "鏡",
        "reading": "かがみ",
        "meaning": "mirror",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: かがみ"
      },
      {
        "front": "箸",
        "reading": "はし",
        "meaning": "chopsticks",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Watch pitch vs 橋 (bridge)"
      },
      {
        "front": "辞書",
        "reading": "じしょ",
        "meaning": "dictionary",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "辞書を引く = look up in dictionary"
      },
      {
        "front": "ひらがな",
        "reading": "ひらがな",
        "meaning": "hiragana syllabary",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ひらがな"
      },
      {
        "front": "かたかな",
        "reading": "かたかな",
        "meaning": "katakana syllabary",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: かたかな"
      },
      {
        "front": "漢字",
        "reading": "かんじ",
        "meaning": "kanji characters",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: かんじ"
      },
      {
        "front": "左",
        "reading": "ひだり",
        "meaning": "left",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 右"
      },
      {
        "front": "右",
        "reading": "みぎ",
        "meaning": "right",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 左"
      },
      {
        "front": "洋服",
        "reading": "ようふく",
        "meaning": "Western clothes, clothes",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Opposite: 和服/着物"
      },
      {
        "front": "風邪",
        "reading": "かぜ",
        "meaning": "a cold (illness)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "風邪を引く = catch a cold"
      },
      {
        "front": "けが",
        "reading": "けが",
        "meaning": "injury, wound",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "けがをする = get injured"
      },
      {
        "front": "ニュース",
        "reading": "ニュース",
        "meaning": "news",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "写真",
        "reading": "しゃしん",
        "meaning": "photograph, photo",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "写真を撮る = take a photo"
      },
      {
        "front": "試合",
        "reading": "しあい",
        "meaning": "match, game",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: しあい"
      },
      {
        "front": "名前",
        "reading": "なまえ",
        "meaning": "name",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 名前"
      },
      {
        "front": "先週",
        "reading": "せんしゅう",
        "meaning": "last week",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: せんしゅう"
      },
      {
        "front": "磨く",
        "reading": "みがく",
        "meaning": "to brush (teeth), polish",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "歯を磨く = brush teeth"
      },
      {
        "front": "休む",
        "reading": "やすむ",
        "meaning": "to rest, be absent",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 休む"
      },
      {
        "front": "開く",
        "reading": "ひらく",
        "meaning": "to open (book, event)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Also あく (door opens)"
      },
      {
        "front": "上げる",
        "reading": "あげる",
        "meaning": "to raise (hand); give",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "手を上げる = raise hand"
      },
      {
        "front": "使う",
        "reading": "つかう",
        "meaning": "to use",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: つかう"
      },
      {
        "front": "引く",
        "reading": "ひく",
        "meaning": "to pull; look up (dict.); catch (cold)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Very versatile verb"
      },
      {
        "front": "直す",
        "reading": "なおす",
        "meaning": "to fix, repair, correct",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Pair: 直る (intransitive)"
      },
      {
        "front": "下げる",
        "reading": "さげる",
        "meaning": "to lower (trans.)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Pair: 下がる (intransitive)"
      },
      {
        "front": "脱ぐ",
        "reading": "ぬぐ",
        "meaning": "to take off (clothes, shoes)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 着る/はく"
      },
      {
        "front": "疲れる",
        "reading": "つかれる",
        "meaning": "to get tired",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: つかれる"
      },
      {
        "front": "汚れる",
        "reading": "よごれる",
        "meaning": "to get dirty",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: よごれる"
      },
      {
        "front": "驚く",
        "reading": "おどろく",
        "meaning": "to be surprised",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Also びっくりする in speech"
      },
      {
        "front": "死ぬ",
        "reading": "しぬ",
        "meaning": "to die",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Only -ぬ godan verb in Japanese"
      },
      {
        "front": "勝つ",
        "reading": "かつ",
        "meaning": "to win",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Opposite: 負ける"
      },
      {
        "front": "もらう",
        "reading": "もらう",
        "meaning": "to receive",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Giving/receiving triad"
      },
      {
        "front": "喜ぶ",
        "reading": "よろこぶ",
        "meaning": "to be glad, rejoice",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: よろこぶ"
      },
      {
        "front": "盗む",
        "reading": "ぬすむ",
        "meaning": "to steal",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: ぬすむ"
      },
      {
        "front": "いつも",
        "reading": "いつも",
        "meaning": "always",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "High frequency adverb"
      },
      {
        "front": "さっき",
        "reading": "さっき",
        "meaning": "a little while ago",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "Polite: 先ほど"
      },
      {
        "front": "そして",
        "reading": "そして",
        "meaning": "and then",
        "pos": "conj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Connects sentences"
      },
      {
        "front": "それから",
        "reading": "それから",
        "meaning": "after that, and also",
        "pos": "conj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Connects sentences"
      },
      {
        "front": "それで",
        "reading": "それで",
        "meaning": "so, because of that",
        "pos": "conj",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: それで"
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
        "note": "In book: 数学"
      },
      {
        "front": "棚",
        "reading": "たな",
        "meaning": "shelf",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: たな"
      },
      {
        "front": "曜日",
        "reading": "ようび",
        "meaning": "day of the week",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: よう日"
      },
      {
        "front": "番号",
        "reading": "ばんごう",
        "meaning": "number (phone, seat, etc.)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "電話番号 = phone number"
      },
      {
        "front": "クラス",
        "reading": "クラス",
        "meaning": "class",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "来週",
        "reading": "らいしゅう",
        "meaning": "next week",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: らいしゅう"
      },
      {
        "front": "ほか",
        "reading": "ほか",
        "meaning": "other, another",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Kanji 他/外"
      },
      {
        "front": "窓",
        "reading": "まど",
        "meaning": "window",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: まど"
      },
      {
        "front": "医者",
        "reading": "いしゃ",
        "meaning": "doctor, physician",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: いしゃ"
      },
      {
        "front": "駐車場",
        "reading": "ちゅうしゃじょう",
        "meaning": "parking lot",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: ちゅうしゃ場"
      },
      {
        "front": "野球",
        "reading": "やきゅう",
        "meaning": "baseball",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Japan's classic sport"
      },
      {
        "front": "味",
        "reading": "あじ",
        "meaning": "taste, flavor",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: あじ"
      },
      {
        "front": "濃い",
        "reading": "こい",
        "meaning": "thick, strong (taste/color)",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Opposite: 薄い"
      },
      {
        "front": "明るい",
        "reading": "あかるい",
        "meaning": "bright; cheerful",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 暗い"
      },
      {
        "front": "甘い",
        "reading": "あまい",
        "meaning": "sweet",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: あまい"
      },
      {
        "front": "辛い",
        "reading": "からい",
        "meaning": "spicy, hot",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: からい"
      },
      {
        "front": "借りる",
        "reading": "かりる",
        "meaning": "to borrow, rent",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 貸す"
      },
      {
        "front": "貸す",
        "reading": "かす",
        "meaning": "to lend",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 借りる"
      },
      {
        "front": "見せる",
        "reading": "みせる",
        "meaning": "to show",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 見せる"
      },
      {
        "front": "返す",
        "reading": "かえす",
        "meaning": "to return (an item)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "vs 帰る (go home)"
      },
      {
        "front": "分かる",
        "reading": "わかる",
        "meaning": "to understand",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes が: 日本語が分かる"
      },
      {
        "front": "開ける",
        "reading": "あける",
        "meaning": "to open (transitive)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pair: 開く (intransitive)"
      },
      {
        "front": "つける",
        "reading": "つける",
        "meaning": "to turn on (light/device)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pair: つく (intransitive)"
      },
      {
        "front": "手伝う",
        "reading": "てつだう",
        "meaning": "to help, assist",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: てつだう"
      },
      {
        "front": "片付ける",
        "reading": "かたづける",
        "meaning": "to tidy up, put away",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: かたづける"
      },
      {
        "front": "持つ",
        "reading": "もつ",
        "meaning": "to hold, carry, have",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "持っている = own/have"
      },
      {
        "front": "捨てる",
        "reading": "すてる",
        "meaning": "to throw away",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: すてる"
      },
      {
        "front": "呼ぶ",
        "reading": "よぶ",
        "meaning": "to call, invite",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: よぶ"
      },
      {
        "front": "止める",
        "reading": "とめる",
        "meaning": "to stop (transitive), park",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pair: 止まる (intransitive)"
      },
      {
        "front": "やる",
        "reading": "やる",
        "meaning": "to do (casual)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Casual equivalent of する"
      },
      {
        "front": "置く",
        "reading": "おく",
        "meaning": "to put, place",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: おく"
      },
      {
        "front": "ちょっと",
        "reading": "ちょっと",
        "meaning": "a little; excuse me",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Essential polite softener"
      },
      {
        "front": "まず",
        "reading": "まず",
        "meaning": "first of all",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: まず"
      },
      {
        "front": "すみません",
        "reading": "すみません",
        "meaning": "excuse me, I'm sorry",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "All-purpose apology/attention-getter"
      },
      {
        "front": "お願いします",
        "reading": "おねがいします",
        "meaning": "please",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite request"
      },
      {
        "front": "失礼します",
        "reading": "しつれいします",
        "meaning": "excuse me (entering/leaving)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Workplace/classroom staple"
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
        "note": "In book: (おきた)時"
      },
      {
        "front": "あいさつ",
        "reading": "あいさつ",
        "meaning": "greeting",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Kanji 挨拶"
      },
      {
        "front": "昼間",
        "reading": "ひるま",
        "meaning": "daytime",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 昼間"
      },
      {
        "front": "返事",
        "reading": "へんじ",
        "meaning": "reply, answer",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: へんじ"
      },
      {
        "front": "牛",
        "reading": "うし",
        "meaning": "cow, cattle",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "牛肉 = beef"
      },
      {
        "front": "豚",
        "reading": "ぶた",
        "meaning": "pig",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "豚肉 = pork"
      },
      {
        "front": "言う",
        "reading": "いう",
        "meaning": "to say, tell",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Quotation marker と + 言う"
      },
      {
        "front": "知る",
        "reading": "しる",
        "meaning": "to know, get to know",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "State: 知っている / 知らない"
      },
      {
        "front": "別れる",
        "reading": "わかれる",
        "meaning": "to part, break up",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: わかれる"
      },
      {
        "front": "頼む",
        "reading": "たのむ",
        "meaning": "to ask a favor, request",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: たのむ"
      },
      {
        "front": "答える",
        "reading": "こたえる",
        "meaning": "to answer, reply",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 答える"
      },
      {
        "front": "謝る",
        "reading": "あやまる",
        "meaning": "to apologize",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: あやまる"
      },
      {
        "front": "もっと",
        "reading": "もっと",
        "meaning": "more",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: もっと"
      },
      {
        "front": "ゆっくり",
        "reading": "ゆっくり",
        "meaning": "slowly; leisurely",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "ゆっくり話してください"
      },
      {
        "front": "よく",
        "reading": "よく",
        "meaning": "well; often",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Adverb form of いい/よい"
      },
      {
        "front": "また",
        "reading": "また",
        "meaning": "again",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "また明日 = see you tomorrow"
      },
      {
        "front": "初めて",
        "reading": "はじめて",
        "meaning": "for the first time",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: はじめて"
      },
      {
        "front": "おはようございます",
        "reading": "おはようございます",
        "meaning": "good morning (polite)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Casual: おはよう"
      },
      {
        "front": "こんばんは",
        "reading": "こんばんは",
        "meaning": "good evening",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Written with は, pronounced wa"
      },
      {
        "front": "おやすみなさい",
        "reading": "おやすみなさい",
        "meaning": "good night",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Casual: おやすみ"
      },
      {
        "front": "さようなら",
        "reading": "さようなら",
        "meaning": "goodbye",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Formal/long-term farewell"
      },
      {
        "front": "どういたしまして",
        "reading": "どういたしまして",
        "meaning": "you're welcome",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Polite response to thanks"
      },
      {
        "front": "ごめんなさい",
        "reading": "ごめんなさい",
        "meaning": "I'm sorry (casual-polite)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Casual: ごめん"
      },
      {
        "front": "いただきます",
        "reading": "いただきます",
        "meaning": "thank you for the meal (before)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Essential Japanese custom"
      },
      {
        "front": "ごちそうさま",
        "reading": "ごちそうさま",
        "meaning": "thank you for the meal (after)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite: ごちそうさまでした"
      },
      {
        "front": "行ってまいります",
        "reading": "いってまいります",
        "meaning": "I'm heading out (polite)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Everyday casual: 行ってきます"
      },
      {
        "front": "ただいま",
        "reading": "ただいま",
        "meaning": "I'm home",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Response: おかえりなさい"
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
        "note": "In book: しょくどう"
      },
      {
        "front": "食事",
        "reading": "しょくじ",
        "meaning": "meal",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "食事する = to have a meal"
      },
      {
        "front": "シャワー",
        "reading": "シャワー",
        "meaning": "shower",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "シャワーを浴びる = take a shower"
      },
      {
        "front": "社長",
        "reading": "しゃちょう",
        "meaning": "company president, CEO",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 社長"
      },
      {
        "front": "お母さん",
        "reading": "おかあさん",
        "meaning": "mother (polite)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Own humble form: 母"
      },
      {
        "front": "お兄さん",
        "reading": "おにいさん",
        "meaning": "older brother (polite)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Own humble form: 兄"
      },
      {
        "front": "兄",
        "reading": "あに",
        "meaning": "older brother (humble)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 兄"
      },
      {
        "front": "お姉さん",
        "reading": "おねえさん",
        "meaning": "older sister (polite)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Own humble form: 姉"
      },
      {
        "front": "姉",
        "reading": "あね",
        "meaning": "older sister (humble)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 姉"
      },
      {
        "front": "弟",
        "reading": "おとうと",
        "meaning": "younger brother",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 弟"
      },
      {
        "front": "妹",
        "reading": "いもうと",
        "meaning": "younger sister",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 妹"
      },
      {
        "front": "研究",
        "reading": "けんきゅう",
        "meaning": "research",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "研究する = to research"
      },
      {
        "front": "政府",
        "reading": "せいふ",
        "meaning": "government",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": "In book: せいふ"
      },
      {
        "front": "中学校",
        "reading": "ちゅうがっこう",
        "meaning": "junior high / middle school",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 中学校"
      },
      {
        "front": "高校",
        "reading": "こうこう",
        "meaning": "high school",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Short for 高等学校"
      },
      {
        "front": "校長",
        "reading": "こうちょう",
        "meaning": "school principal",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 校長"
      },
      {
        "front": "看護師",
        "reading": "かんごし",
        "meaning": "nurse",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": "Book uses outdated gendered かんごふ (看護婦); modern term is 看護師!"
      },
      {
        "front": "さす",
        "reading": "さす",
        "meaning": "to hold up (an umbrella)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "useful",
        "note": "傘をさす"
      },
      {
        "front": "浴びる",
        "reading": "あびる",
        "meaning": "to take (a shower)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "シャワーを浴びる"
      },
      {
        "front": "立つ",
        "reading": "たつ",
        "meaning": "to stand up",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 立つ"
      },
      {
        "front": "勤める",
        "reading": "つとめる",
        "meaning": "to work for (a company)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Takes に: 銀行に勤めている"
      },
      {
        "front": "走る",
        "reading": "はしる",
        "meaning": "to run",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Godan -ru verb!"
      },
      {
        "front": "飛ぶ",
        "reading": "とぶ",
        "meaning": "to fly, jump",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: とぶ"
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
        "note": "In book: 茶色"
      },
      {
        "front": "服装",
        "reading": "ふくそう",
        "meaning": "clothing, attire",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": "In book: ふくそう"
      },
      {
        "front": "セーター",
        "reading": "セーター",
        "meaning": "sweater",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Loanword"
      },
      {
        "front": "奥さん",
        "reading": "おくさん",
        "meaning": "wife (someone else's, polite)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Own wife: 妻 (つま)"
      },
      {
        "front": "マフラー",
        "reading": "マフラー",
        "meaning": "scarf",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Loanword (muffler)"
      },
      {
        "front": "指輪",
        "reading": "ゆびわ",
        "meaning": "ring (jewelry)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: ゆびわ"
      },
      {
        "front": "手袋",
        "reading": "てぶくろ",
        "meaning": "gloves",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: てぶくろ"
      },
      {
        "front": "星",
        "reading": "ほし",
        "meaning": "star",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 星"
      },
      {
        "front": "草",
        "reading": "くさ",
        "meaning": "grass",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 草"
      },
      {
        "front": "はく",
        "reading": "はく",
        "meaning": "to put on/wear (lower body, shoes)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Shoes, pants, skirts, socks"
      },
      {
        "front": "着る",
        "reading": "きる",
        "meaning": "to put on/wear (upper body)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Shirts, jackets, coats"
      },
      {
        "front": "締める",
        "reading": "しめる",
        "meaning": "to tie (necktie), fasten (belt)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "ネクタイを締める"
      },
      {
        "front": "かぶる",
        "reading": "かぶる",
        "meaning": "to put on/wear (on head)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Hat, cap, helmet"
      },
      {
        "front": "巻く",
        "reading": "まく",
        "meaning": "to wrap, wind (scarf)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "マフラーを巻く"
      },
      {
        "front": "光る",
        "reading": "ひかる",
        "meaning": "to shine, glitter",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 光る"
      },
      {
        "front": "咲く",
        "reading": "さく",
        "meaning": "to bloom",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "花が咲く"
      },
      {
        "front": "生える",
        "reading": "はえる",
        "meaning": "to grow (plants, hair)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "草が生える"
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
        "note": "In book: かべ"
      },
      {
        "front": "地図",
        "reading": "ちず",
        "meaning": "map",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 地図"
      },
      {
        "front": "カレンダー",
        "reading": "カレンダー",
        "meaning": "calendar",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "カーテン",
        "reading": "カーテン",
        "meaning": "curtain",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Loanword"
      },
      {
        "front": "引き出し",
        "reading": "ひきだし",
        "meaning": "drawer",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 引き出し"
      },
      {
        "front": "出入り口",
        "reading": "でいりぐち",
        "meaning": "entrance and exit",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Also 入口 / 出口"
      },
      {
        "front": "鍵",
        "reading": "かぎ",
        "meaning": "key, lock",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "鍵をかける = to lock"
      },
      {
        "front": "火",
        "reading": "ひ",
        "meaning": "fire, flame",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 火"
      },
      {
        "front": "ガラス",
        "reading": "ガラス",
        "meaning": "glass (material)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Loanword"
      },
      {
        "front": "ポケット",
        "reading": "ポケット",
        "meaning": "pocket",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "大切",
        "reading": "たいせつ",
        "meaning": "important, precious",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: たいせつ(な)"
      },
      {
        "front": "貼る",
        "reading": "はる",
        "meaning": "to stick, paste, put up",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "地図を貼る"
      },
      {
        "front": "閉める",
        "reading": "しめる",
        "meaning": "to close, shut (transitive)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pair: 閉まる (intransitive)"
      },
      {
        "front": "閉まる",
        "reading": "しまる",
        "meaning": "to close (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Pair: 閉める (transitive)"
      },
      {
        "front": "消す",
        "reading": "けす",
        "meaning": "to turn off, erase (transitive)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pair: 消える (intransitive)"
      },
      {
        "front": "消える",
        "reading": "きえる",
        "meaning": "to go out, disappear (intransitive)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Pair: 消す (transitive)"
      },
      {
        "front": "つく",
        "reading": "つく",
        "meaning": "to turn on (light, intransitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Pair: つける (transitive)"
      },
      {
        "front": "入れる",
        "reading": "いれる",
        "meaning": "to put in (transitive)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pair: 入る (intransitive)"
      },
      {
        "front": "かける",
        "reading": "かける",
        "meaning": "to hang; lock; wear (glasses)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Very versatile verb"
      },
      {
        "front": "しまう",
        "reading": "しまう",
        "meaning": "to put away, store",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: しまう"
      },
      {
        "front": "飾る",
        "reading": "かざる",
        "meaning": "to decorate, display",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: かざる"
      },
      {
        "front": "割れる",
        "reading": "われる",
        "meaning": "to break, crack (intransitive)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Pair: 割る (transitive)"
      },
      {
        "front": "割る",
        "reading": "わる",
        "meaning": "to break, split; divide (transitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Pair: 割れる (intransitive)"
      },
      {
        "front": "並ぶ",
        "reading": "ならぶ",
        "meaning": "to line up (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pair: 並べる (transitive)"
      },
      {
        "front": "並べる",
        "reading": "ならべる",
        "meaning": "to arrange, line up (transitive)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Pair: 並ぶ (intransitive)"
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
        "note": "行くつもりです"
      },
      {
        "front": "将来",
        "reading": "しょうらい",
        "meaning": "future (career/life)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: しょうらい"
      },
      {
        "front": "試験",
        "reading": "しけん",
        "meaning": "exam, test",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "試験を受ける = take an exam"
      },
      {
        "front": "銀行員",
        "reading": "ぎんこういん",
        "meaning": "bank employee",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: 銀行員"
      },
      {
        "front": "音楽家",
        "reading": "おんがくか",
        "meaning": "musician",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "〜家 = specialist/artist"
      },
      {
        "front": "大学院",
        "reading": "だいがくいん",
        "meaning": "graduate school",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 大学院"
      },
      {
        "front": "思う",
        "reading": "おもう",
        "meaning": "to think, feel",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "〜と思う"
      },
      {
        "front": "考える",
        "reading": "かんがえる",
        "meaning": "to think over, consider",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 考える"
      },
      {
        "front": "受ける",
        "reading": "うける",
        "meaning": "to take (an exam), receive",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "試験を受ける"
      },
      {
        "front": "負ける",
        "reading": "まける",
        "meaning": "to lose, be defeated",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Opposite: 勝つ"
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
        "note": "In book: にく"
      },
      {
        "front": "料理",
        "reading": "りょうり",
        "meaning": "cooking, dish, cuisine",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "料理を作る"
      },
      {
        "front": "におい",
        "reading": "におい",
        "meaning": "smell, scent, odor",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: におい"
      },
      {
        "front": "しょうゆ",
        "reading": "しょうゆ",
        "meaning": "soy sauce",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Kanji 醤油"
      },
      {
        "front": "塩",
        "reading": "しお",
        "meaning": "salt",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: しお"
      },
      {
        "front": "砂糖",
        "reading": "さとう",
        "meaning": "sugar",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: さとう"
      },
      {
        "front": "豆腐",
        "reading": "とうふ",
        "meaning": "tofu",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: とうふ"
      },
      {
        "front": "味噌汁",
        "reading": "みそしる",
        "meaning": "miso soup",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Japanese staple"
      },
      {
        "front": "袋",
        "reading": "ふくろ",
        "meaning": "bag, sack",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "レジ袋 = plastic shopping bag"
      },
      {
        "front": "米",
        "reading": "こめ",
        "meaning": "uncooked rice",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Cooked rice = ご飯"
      },
      {
        "front": "お酒",
        "reading": "おさけ",
        "meaning": "alcohol, sake",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: さけ"
      },
      {
        "front": "いちご",
        "reading": "いちご",
        "meaning": "strawberry",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Usually kana"
      },
      {
        "front": "ぶどう",
        "reading": "ぶどう",
        "meaning": "grapes",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Usually kana"
      },
      {
        "front": "バター",
        "reading": "バター",
        "meaning": "butter",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Loanword"
      },
      {
        "front": "声",
        "reading": "こえ",
        "meaning": "voice",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "vs 音 (sound)"
      },
      {
        "front": "作文",
        "reading": "さくぶん",
        "meaning": "essay, composition",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: 作文"
      },
      {
        "front": "宿題",
        "reading": "しゅくだい",
        "meaning": "homework",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: しゅくだい"
      },
      {
        "front": "せっけん",
        "reading": "せっけん",
        "meaning": "soap",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Kanji 石鹸"
      },
      {
        "front": "重い",
        "reading": "おもい",
        "meaning": "heavy",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 軽い"
      },
      {
        "front": "多い",
        "reading": "おおい",
        "meaning": "many, much",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 多い"
      },
      {
        "front": "少ない",
        "reading": "すくない",
        "meaning": "few, little",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 少ない"
      },
      {
        "front": "おかしい",
        "reading": "おかしい",
        "meaning": "funny, strange, weird",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "Very common in speech"
      },
      {
        "front": "残念",
        "reading": "ざんねん",
        "meaning": "regrettable, disappointing",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "残念ですね"
      },
      {
        "front": "いや",
        "reading": "いや",
        "meaning": "unpleasant, disagreeable",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "Also casual 'no'"
      },
      {
        "front": "作る",
        "reading": "つくる",
        "meaning": "to make, cook, produce",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 作る"
      },
      {
        "front": "できる",
        "reading": "できる",
        "meaning": "to be able to; be made/completed",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Very high frequency"
      },
      {
        "front": "残る",
        "reading": "のこる",
        "meaning": "to remain, be left over",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: のこる"
      },
      {
        "front": "落とす",
        "reading": "おとす",
        "meaning": "to drop, lose (transitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Pair: 落ちる (intransitive)"
      },
      {
        "front": "拾う",
        "reading": "ひろう",
        "meaning": "to pick up",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: ひろう"
      },
      {
        "front": "覚える",
        "reading": "おぼえる",
        "meaning": "to memorize, remember",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: おぼえる"
      },
      {
        "front": "忘れる",
        "reading": "わすれる",
        "meaning": "to forget",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: わすれる"
      },
      {
        "front": "笑う",
        "reading": "わらう",
        "meaning": "to laugh, smile",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: わらう"
      },
      {
        "front": "とても",
        "reading": "とても",
        "meaning": "very",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "High frequency adverb"
      },
      {
        "front": "つい",
        "reading": "つい",
        "meaning": "unintentionally, accidentally",
        "pos": "adv",
        "jlpt": "N3",
        "priority": "useful",
        "note": "Often with 〜てしまう"
      },
      {
        "front": "うっかり",
        "reading": "うっかり",
        "meaning": "carelessly, by mistake",
        "pos": "adv",
        "jlpt": "N3",
        "priority": "useful",
        "note": "In book: うっかり"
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
        "note": "Opposite: 中"
      },
      {
        "front": "天気予報",
        "reading": "てんきよほう",
        "meaning": "weather forecast",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 天気よほう"
      },
      {
        "front": "気温",
        "reading": "きおん",
        "meaning": "air temperature",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 気温"
      },
      {
        "front": "夕方",
        "reading": "ゆうがた",
        "meaning": "early evening, dusk",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 夕方"
      },
      {
        "front": "両親",
        "reading": "りょうしん",
        "meaning": "both parents",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 両親"
      },
      {
        "front": "兄弟",
        "reading": "きょうだい",
        "meaning": "siblings",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 兄弟"
      },
      {
        "front": "生活",
        "reading": "せいかつ",
        "meaning": "daily life, living",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 生活"
      },
      {
        "front": "彼",
        "reading": "かれ",
        "meaning": "he; boyfriend",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: かれ"
      },
      {
        "front": "彼女",
        "reading": "かのじょ",
        "meaning": "she; girlfriend",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: かのじょ"
      },
      {
        "front": "船",
        "reading": "ふね",
        "meaning": "ship, boat",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 船"
      },
      {
        "front": "台風",
        "reading": "たいふう",
        "meaning": "typhoon",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Very common in Japan"
      },
      {
        "front": "火事",
        "reading": "かじ",
        "meaning": "fire (conflagration)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 火事"
      },
      {
        "front": "問題",
        "reading": "もんだい",
        "meaning": "problem, question",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: もんだい"
      },
      {
        "front": "答え",
        "reading": "こたえ",
        "meaning": "answer",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Verb: 答える"
      },
      {
        "front": "地震",
        "reading": "じしん",
        "meaning": "earthquake",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Essential safety word in Japan"
      },
      {
        "front": "お祭り",
        "reading": "おまつり",
        "meaning": "festival",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: (お)まつり"
      },
      {
        "front": "目",
        "reading": "め",
        "meaning": "eye",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 目"
      },
      {
        "front": "嬉しい",
        "reading": "うれしい",
        "meaning": "happy, glad",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: うれしい"
      },
      {
        "front": "危ない",
        "reading": "あぶない",
        "meaning": "dangerous",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: あぶない"
      },
      {
        "front": "優しい",
        "reading": "やさしい",
        "meaning": "kind, gentle; easy",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "Easy is also written 易しい"
      },
      {
        "front": "正しい",
        "reading": "ただしい",
        "meaning": "correct, right",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 正しい"
      },
      {
        "front": "悲しい",
        "reading": "かなしい",
        "meaning": "sad",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: かなしい"
      },
      {
        "front": "親切",
        "reading": "しんせつ",
        "meaning": "kind, helpful",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: しんせつ(な)"
      },
      {
        "front": "まじめ",
        "reading": "まじめ",
        "meaning": "serious, earnest",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: まじめ(な)"
      },
      {
        "front": "有名",
        "reading": "ゆうめい",
        "meaning": "famous",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Ends in い-looking? No, na-adj!"
      },
      {
        "front": "続く",
        "reading": "つづく",
        "meaning": "to continue (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Pair: 続ける (transitive)"
      },
      {
        "front": "下がる",
        "reading": "さがる",
        "meaning": "to go down, drop (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Pair: 下げる (transitive)"
      },
      {
        "front": "倒れる",
        "reading": "たおれる",
        "meaning": "to collapse, fall over",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: たおれる"
      },
      {
        "front": "建てる",
        "reading": "たてる",
        "meaning": "to build",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: (家を)たてる"
      },
      {
        "front": "やめる",
        "reading": "やめる",
        "meaning": "to quit, stop, resign",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "仕事/たばこをやめる"
      },
      {
        "front": "泣く",
        "reading": "なく",
        "meaning": "to cry, weep",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: なく"
      },
      {
        "front": "相変わらず",
        "reading": "あいかわらず",
        "meaning": "as usual, as ever",
        "pos": "adv",
        "jlpt": "N3",
        "priority": "useful",
        "note": "Natural conversational phrase"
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
        "note": "Loanword"
      },
      {
        "front": "絵",
        "reading": "え",
        "meaning": "picture, drawing, painting",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 絵"
      },
      {
        "front": "練習",
        "reading": "れんしゅう",
        "meaning": "practice",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "練習する = to practice"
      },
      {
        "front": "時間",
        "reading": "じかん",
        "meaning": "time",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 時間"
      },
      {
        "front": "コーヒー",
        "reading": "コーヒー",
        "meaning": "coffee",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "ビール",
        "reading": "ビール",
        "meaning": "beer",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "チョコレート",
        "reading": "チョコレート",
        "meaning": "chocolate",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Loanword"
      },
      {
        "front": "ほしい",
        "reading": "ほしい",
        "meaning": "to want (something)",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes が: 時間がほしい"
      },
      {
        "front": "好き",
        "reading": "すき",
        "meaning": "to like, fond of",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes が: スポーツが好き"
      },
      {
        "front": "大好き",
        "reading": "だいすき",
        "meaning": "to love, like very much",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 大すき(な)"
      },
      {
        "front": "嫌い",
        "reading": "きらい",
        "meaning": "to dislike, hate",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Takes が; softer: 苦手 (にがて)"
      },
      {
        "front": "自由",
        "reading": "じゆう",
        "meaning": "freedom, free",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 自由(な)"
      },
      {
        "front": "集める",
        "reading": "あつめる",
        "meaning": "to collect, gather (transitive)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Pair: 集まる (intransitive)"
      },
      {
        "front": "例えば",
        "reading": "たとえば",
        "meaning": "for example",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: たとえば"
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
        "note": "In book: 中国語"
      },
      {
        "front": "言葉",
        "reading": "ことば",
        "meaning": "word, language",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 言葉"
      },
      {
        "front": "隣",
        "reading": "となり",
        "meaning": "next door, beside",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Same-category adjacency"
      },
      {
        "front": "会話",
        "reading": "かいわ",
        "meaning": "conversation",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 会話"
      },
      {
        "front": "水泳",
        "reading": "すいえい",
        "meaning": "swimming",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 水泳"
      },
      {
        "front": "運転",
        "reading": "うんてん",
        "meaning": "driving",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "運転する = to drive"
      },
      {
        "front": "ラーメン",
        "reading": "ラーメン",
        "meaning": "ramen noodles",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Everyday food word"
      },
      {
        "front": "耳",
        "reading": "みみ",
        "meaning": "ear",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 耳"
      },
      {
        "front": "口",
        "reading": "くち",
        "meaning": "mouth",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 口"
      },
      {
        "front": "飲み物",
        "reading": "のみもの",
        "meaning": "drink, beverage",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 飲み物"
      },
      {
        "front": "上手",
        "reading": "じょうず",
        "meaning": "skillful, good at",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Avoid calling yourself 上手 (use modest tone)"
      },
      {
        "front": "下手",
        "reading": "へた",
        "meaning": "unskillful, bad at",
        "pos": "na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Also 苦手 (にがて) is softer"
      },
      {
        "front": "調べる",
        "reading": "しらべる",
        "meaning": "to look up, check, investigate",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 調べる"
      },
      {
        "front": "聞こえる",
        "reading": "きこえる",
        "meaning": "to be audible, can hear",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Involuntary hearing (takes が)"
      },
      {
        "front": "見える",
        "reading": "みえる",
        "meaning": "to be visible, can see",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Involuntary sight (takes が)"
      },
      {
        "front": "だいたい",
        "reading": "だいたい",
        "meaning": "mostly, approximately",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "Very common adverb"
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
        "note": "In book: 家族"
      },
      {
        "front": "背",
        "reading": "せい",
        "meaning": "height (stature)",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Usually せが高い/低い (せ is more standard than せい)"
      },
      {
        "front": "独身",
        "reading": "どくしん",
        "meaning": "single, unmarried",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: どくしん"
      },
      {
        "front": "恋人",
        "reading": "こいびと",
        "meaning": "lover, boyfriend/girlfriend",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Modern speech often uses 彼氏/彼女"
      },
      {
        "front": "妻",
        "reading": "つま",
        "meaning": "wife (humble, my own)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: つま"
      },
      {
        "front": "夫",
        "reading": "おっと",
        "meaning": "husband (humble, my own)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: おっと"
      },
      {
        "front": "ご主人",
        "reading": "ごしゅじん",
        "meaning": "husband (polite, someone else's)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Note: increasingly neutral 旦那さん/夫 used too"
      },
      {
        "front": "暇",
        "reading": "ひま",
        "meaning": "free time, not busy",
        "pos": "na-adj/noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 忙しい"
      },
      {
        "front": "おなか",
        "reading": "おなか",
        "meaning": "stomach, belly",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "おなかがすく = get hungry"
      },
      {
        "front": "のど",
        "reading": "のど",
        "meaning": "throat",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "のどが渇く = get thirsty"
      },
      {
        "front": "熱",
        "reading": "ねつ",
        "meaning": "fever, heat",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "熱がある = have a fever"
      },
      {
        "front": "顔色",
        "reading": "かおいろ",
        "meaning": "complexion, facial color",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 顔色"
      },
      {
        "front": "首",
        "reading": "くび",
        "meaning": "neck",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Also means fired (クビ)"
      },
      {
        "front": "鼻",
        "reading": "はな",
        "meaning": "nose",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Watch pitch vs 花 (flower)"
      },
      {
        "front": "髪",
        "reading": "かみ",
        "meaning": "hair (on head)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Also 髪の毛"
      },
      {
        "front": "体重",
        "reading": "たいじゅう",
        "meaning": "body weight",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 体重"
      },
      {
        "front": "氷",
        "reading": "こおり",
        "meaning": "ice",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 氷"
      },
      {
        "front": "形",
        "reading": "かたち",
        "meaning": "shape, form",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 形"
      },
      {
        "front": "痛い",
        "reading": "いたい",
        "meaning": "painful, hurts",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Essential medical word"
      },
      {
        "front": "かわいい",
        "reading": "かわいい",
        "meaning": "cute, adorable",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Everywhere in modern Japanese"
      },
      {
        "front": "探す",
        "reading": "さがす",
        "meaning": "to look for, search",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: さがす"
      },
      {
        "front": "渇く",
        "reading": "かわく",
        "meaning": "to become thirsty",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "のどが渇く"
      },
      {
        "front": "すく",
        "reading": "すく",
        "meaning": "to become empty/hungry",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "おなかがすく"
      },
      {
        "front": "計る",
        "reading": "はかる",
        "meaning": "to measure, weigh",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Temperature/weight"
      },
      {
        "front": "お大事に",
        "reading": "おだいじに",
        "meaning": "get well soon, take care",
        "pos": "expression",
        "jlpt": "N4",
        "priority": "core",
        "note": "Said to someone sick/injured"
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
        "note": "In book: 発音"
      },
      {
        "front": "文法",
        "reading": "ぶんぽう",
        "meaning": "grammar",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 文法"
      },
      {
        "front": "数",
        "reading": "かず",
        "meaning": "number, count",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 数"
      },
      {
        "front": "豚肉",
        "reading": "ぶたにく",
        "meaning": "pork",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: ぶた肉"
      },
      {
        "front": "牛肉",
        "reading": "ぎゅうにく",
        "meaning": "beef",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 牛肉"
      },
      {
        "front": "人口",
        "reading": "じんこう",
        "meaning": "population",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 人口"
      },
      {
        "front": "左側",
        "reading": "ひだりがわ",
        "meaning": "left side",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 左側"
      },
      {
        "front": "右側",
        "reading": "みぎがわ",
        "meaning": "right side",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 右側"
      },
      {
        "front": "村",
        "reading": "むら",
        "meaning": "village",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: 村"
      },
      {
        "front": "動物",
        "reading": "どうぶつ",
        "meaning": "animal",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 動物"
      },
      {
        "front": "値段",
        "reading": "ねだん",
        "meaning": "price",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: ねだん"
      },
      {
        "front": "土地",
        "reading": "とち",
        "meaning": "land, plot",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": "In book: 土地"
      },
      {
        "front": "てんぷら",
        "reading": "てんぷら",
        "meaning": "tempura",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Famous Japanese dish"
      },
      {
        "front": "サッカー",
        "reading": "サッカー",
        "meaning": "soccer, football",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Loanword"
      },
      {
        "front": "強い",
        "reading": "つよい",
        "meaning": "strong",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 弱い"
      },
      {
        "front": "盛ん",
        "reading": "さかん",
        "meaning": "popular, thriving, flourishing",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: さかん(な)"
      },
      {
        "front": "増える",
        "reading": "ふえる",
        "meaning": "to increase (intransitive)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Opposite: 減る"
      },
      {
        "front": "最近",
        "reading": "さいきん",
        "meaning": "recently, lately",
        "pos": "adv/noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Very high frequency"
      },
      {
        "front": "一度",
        "reading": "いちど",
        "meaning": "once, one time",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 一度"
      },
      {
        "front": "ずいぶん",
        "reading": "ずいぶん",
        "meaning": "considerably, quite",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: ずいぶん"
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
        "note": "In book: 美術館"
      },
      {
        "front": "道",
        "reading": "みち",
        "meaning": "road, street, way",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 道"
      },
      {
        "front": "角",
        "reading": "かど",
        "meaning": "street corner",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "角を曲がる = turn at the corner"
      },
      {
        "front": "橋",
        "reading": "はし",
        "meaning": "bridge",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Watch pitch vs 箸 (chopsticks)"
      },
      {
        "front": "注意",
        "reading": "ちゅうい",
        "meaning": "caution, warning, attention",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "注意する = be careful"
      },
      {
        "front": "階段",
        "reading": "かいだん",
        "meaning": "stairs, staircase",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: かいだん"
      },
      {
        "front": "入り口",
        "reading": "いりぐち",
        "meaning": "entrance",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 出口"
      },
      {
        "front": "線路",
        "reading": "せんろ",
        "meaning": "railway track",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 線路"
      },
      {
        "front": "坂",
        "reading": "さか",
        "meaning": "slope, hill",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: さか"
      },
      {
        "front": "規則",
        "reading": "きそく",
        "meaning": "rule, regulation",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: きそく"
      },
      {
        "front": "ボタン",
        "reading": "ボタン",
        "meaning": "button",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "まっすぐ",
        "reading": "まっすぐ",
        "meaning": "straight ahead",
        "pos": "na-adj/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Essential direction word"
      },
      {
        "front": "撮る",
        "reading": "とる",
        "meaning": "to take (a photo)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "写真を撮る"
      },
      {
        "front": "通る",
        "reading": "とおる",
        "meaning": "to pass through, go along",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 通る"
      },
      {
        "front": "曲がる",
        "reading": "まがる",
        "meaning": "to turn, bend",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "右に曲がる = turn right"
      },
      {
        "front": "渡る",
        "reading": "わたる",
        "meaning": "to cross (bridge, street)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "橋を渡る"
      },
      {
        "front": "込む",
        "reading": "こむ",
        "meaning": "to be crowded",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "電車が込んでいる (also written 混む)"
      },
      {
        "front": "上がる",
        "reading": "あがる",
        "meaning": "to go up, rise",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 上がる"
      },
      {
        "front": "登る",
        "reading": "のぼる",
        "meaning": "to climb (mountain, stairs)",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "山に登る"
      },
      {
        "front": "守る",
        "reading": "まもる",
        "meaning": "to obey (rules), protect",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "規則を守る"
      },
      {
        "front": "押す",
        "reading": "おす",
        "meaning": "to push, press",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 引く"
      },
      {
        "front": "過ぎる",
        "reading": "すぎる",
        "meaning": "to pass, exceed",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: すぎる"
      },
      {
        "front": "ぜひ",
        "reading": "ぜひ",
        "meaning": "by all means, definitely",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "Very common natural adverb"
      },
      {
        "front": "なかなか",
        "reading": "なかなか",
        "meaning": "not easily (+ neg.); quite",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: なかなか"
      },
      {
        "front": "そろそろ",
        "reading": "そろそろ",
        "meaning": "soon, about time to",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "そろそろ行きます"
      },
      {
        "front": "じゃあ",
        "reading": "じゃあ",
        "meaning": "well then (casual)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Polite: それでは"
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
        "note": "In book: 用事"
      },
      {
        "front": "朝寝坊",
        "reading": "あさねぼう",
        "meaning": "oversleeping",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 朝ねぼう"
      },
      {
        "front": "目覚まし時計",
        "reading": "めざましどけい",
        "meaning": "alarm clock",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: めざましどけい"
      },
      {
        "front": "邪魔",
        "reading": "じゃま",
        "meaning": "hindrance, nuisance",
        "pos": "na-adj/noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "お邪魔します = pardon the intrusion"
      },
      {
        "front": "席",
        "reading": "せき",
        "meaning": "seat",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 席"
      },
      {
        "front": "寮",
        "reading": "りょう",
        "meaning": "dormitory",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: りょう"
      },
      {
        "front": "気持ち",
        "reading": "きもち",
        "meaning": "feeling, mood",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 気持ち"
      },
      {
        "front": "気",
        "reading": "き",
        "meaning": "spirit, mind, attention",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "気をつける = be careful"
      },
      {
        "front": "事故",
        "reading": "じこ",
        "meaning": "accident",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "交通事故 = traffic accident"
      },
      {
        "front": "地下鉄",
        "reading": "ちかてつ",
        "meaning": "subway, metro",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 地下鉄"
      },
      {
        "front": "どうして",
        "reading": "どうして",
        "meaning": "why",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Casual equivalent: なんで"
      },
      {
        "front": "急ぐ",
        "reading": "いそぐ",
        "meaning": "to hurry",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "急いでください"
      },
      {
        "front": "集まる",
        "reading": "あつまる",
        "meaning": "to gather (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Pair: 集める (transitive)"
      },
      {
        "front": "滑る",
        "reading": "すべる",
        "meaning": "to slip, slide",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: すべる"
      },
      {
        "front": "足りる",
        "reading": "たりる",
        "meaning": "to be enough, suffice",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: たりる"
      },
      {
        "front": "遅れる",
        "reading": "おくれる",
        "meaning": "to be late",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "電車に遅れる"
      },
      {
        "front": "すぐ",
        "reading": "すぐ",
        "meaning": "immediately, soon",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: すぐ"
      },
      {
        "front": "急に",
        "reading": "きゅうに",
        "meaning": "suddenly",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 急に"
      },
      {
        "front": "一生懸命",
        "reading": "いっしょうけんめい",
        "meaning": "with all one's might, hard",
        "pos": "adv/na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: いっしょうけんめい(に)"
      },
      {
        "front": "さあ",
        "reading": "さあ",
        "meaning": "come on, well",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "useful",
        "note": "In book: さあ"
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
        "note": "入院する = be hospitalized"
      },
      {
        "front": "退院",
        "reading": "たいいん",
        "meaning": "leaving the hospital",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Opposite: 入院"
      },
      {
        "front": "お見舞い",
        "reading": "おみまい",
        "meaning": "visiting a sick person",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Cultural custom in Japan"
      },
      {
        "front": "具合",
        "reading": "ぐあい",
        "meaning": "condition (health, machine)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "具合が悪い = feel sick"
      },
      {
        "front": "普通",
        "reading": "ふつう",
        "meaning": "normal, ordinary; local train",
        "pos": "na-adj/noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Very high frequency"
      },
      {
        "front": "間違い",
        "reading": "まちがい",
        "meaning": "mistake, error",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Verb: 間違える"
      },
      {
        "front": "今度",
        "reading": "こんど",
        "meaning": "this time; next time",
        "pos": "noun/adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 今度"
      },
      {
        "front": "ドア",
        "reading": "ドア",
        "meaning": "door",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "去年",
        "reading": "きょねん",
        "meaning": "last year",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 去年"
      },
      {
        "front": "来年",
        "reading": "らいねん",
        "meaning": "next year",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 来年"
      },
      {
        "front": "出口",
        "reading": "でぐち",
        "meaning": "exit",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Opposite: 入り口"
      },
      {
        "front": "入学式",
        "reading": "にゅうがくしき",
        "meaning": "school entrance ceremony",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Key April event in Japan"
      },
      {
        "front": "卒業式",
        "reading": "そつぎょうしき",
        "meaning": "graduation ceremony",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Key March event in Japan"
      },
      {
        "front": "こんな",
        "reading": "こんな",
        "meaning": "this kind of (+ noun)",
        "pos": "adnominal",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: こんな"
      },
      {
        "front": "そんな",
        "reading": "そんな",
        "meaning": "that kind of (+ noun)",
        "pos": "adnominal",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: そんな"
      },
      {
        "front": "あんな",
        "reading": "あんな",
        "meaning": "that kind of (over there)",
        "pos": "adnominal",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: あんな"
      },
      {
        "front": "やせる",
        "reading": "やせる",
        "meaning": "to lose weight, get thin",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Opposite: 太る"
      },
      {
        "front": "眠れる",
        "reading": "ねむれる",
        "meaning": "to be able to sleep",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Potential of 眠る"
      },
      {
        "front": "住む",
        "reading": "すむ",
        "meaning": "to live, reside",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "東京に住んでいる"
      },
      {
        "front": "逃げる",
        "reading": "にげる",
        "meaning": "to run away, escape",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: にげる"
      },
      {
        "front": "だいぶ",
        "reading": "だいぶ",
        "meaning": "considerably, quite a bit",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: だいぶ"
      },
      {
        "front": "確か",
        "reading": "たしか",
        "meaning": "if I remember correctly; certain",
        "pos": "adv/na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: たしか"
      },
      {
        "front": "後で",
        "reading": "あとで",
        "meaning": "later",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: あとで"
      },
      {
        "front": "お邪魔します",
        "reading": "おじゃまします",
        "meaning": "pardon me (entering a home)",
        "pos": "expression",
        "jlpt": "N4",
        "priority": "core",
        "note": "Essential Japanese etiquette"
      },
      {
        "front": "いかがですか",
        "reading": "いかがですか",
        "meaning": "how about ~? / how is ~? (polite)",
        "pos": "expression",
        "jlpt": "N4",
        "priority": "core",
        "note": "Polite form of どうですか"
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
        "note": "In book: 結婚式"
      },
      {
        "front": "贈り物",
        "reading": "おくりもの",
        "meaning": "gift, present",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Also プレゼント"
      },
      {
        "front": "記念",
        "reading": "きねん",
        "meaning": "commemoration, memory",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "記念写真 = souvenir photo"
      },
      {
        "front": "ため",
        "reading": "ため",
        "meaning": "for the sake of; because of",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "〜のために"
      },
      {
        "front": "腕時計",
        "reading": "うでどけい",
        "meaning": "wristwatch",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: うでどけい"
      },
      {
        "front": "案内",
        "reading": "あんない",
        "meaning": "guidance, showing around",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "案内する"
      },
      {
        "front": "招待",
        "reading": "しょうたい",
        "meaning": "invitation",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "招待する"
      },
      {
        "front": "紹介",
        "reading": "しょうかい",
        "meaning": "introduction",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "紹介する"
      },
      {
        "front": "あげる",
        "reading": "あげる",
        "meaning": "to give (to others)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Giving/receiving triad"
      },
      {
        "front": "くれる",
        "reading": "くれる",
        "meaning": "to give (to me/in-group)",
        "pos": "verb-ichidan",
        "jlpt": "N5",
        "priority": "core",
        "note": "Giving/receiving triad"
      },
      {
        "front": "くださる",
        "reading": "くださる",
        "meaning": "to give (to me, honorific)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Honorific of くれる"
      },
      {
        "front": "いただく",
        "reading": "いただく",
        "meaning": "to receive (humble)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Humble of もらう"
      },
      {
        "front": "送る",
        "reading": "おくる",
        "meaning": "to send; escort",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 送る"
      },
      {
        "front": "助かる",
        "reading": "たすかる",
        "meaning": "to be helped, saved",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "助かります = that really helps!"
      },
      {
        "front": "助ける",
        "reading": "たすける",
        "meaning": "to help, save, rescue",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Pair: 助かる"
      },
      {
        "front": "連れて行く",
        "reading": "つれていく",
        "meaning": "to take (a person) along",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "vs 持っていく (for things)"
      },
      {
        "front": "困る",
        "reading": "こまる",
        "meaning": "to be troubled, in trouble",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: こまる"
      },
      {
        "front": "いろいろ",
        "reading": "いろいろ",
        "meaning": "various, all kinds of",
        "pos": "adv/na-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: いろいろ"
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
        "note": "In book: ゆうしょう"
      },
      {
        "front": "休憩",
        "reading": "きゅうけい",
        "meaning": "break, rest",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "休憩する = take a break"
      },
      {
        "front": "説明",
        "reading": "せつめい",
        "meaning": "explanation",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "説明する = explain"
      },
      {
        "front": "実際",
        "reading": "じっさい",
        "meaning": "reality, actual practice",
        "pos": "noun/adv",
        "jlpt": "N3",
        "priority": "useful",
        "note": "In book: じっさい"
      },
      {
        "front": "意味",
        "reading": "いみ",
        "meaning": "meaning",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 意味"
      },
      {
        "front": "意見",
        "reading": "いけん",
        "meaning": "opinion",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 意見"
      },
      {
        "front": "レポート",
        "reading": "レポート",
        "meaning": "report, paper",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Loanword"
      },
      {
        "front": "床",
        "reading": "ゆか",
        "meaning": "floor",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: ゆか"
      },
      {
        "front": "最初",
        "reading": "さいしょ",
        "meaning": "first, beginning",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Opposite: 最後"
      },
      {
        "front": "厳しい",
        "reading": "きびしい",
        "meaning": "strict, severe, harsh",
        "pos": "i-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: きびしい"
      },
      {
        "front": "つらい",
        "reading": "つらい",
        "meaning": "painful, tough, hard",
        "pos": "i-adj",
        "jlpt": "N3",
        "priority": "core",
        "note": "In book: つらい"
      },
      {
        "front": "簡単",
        "reading": "かんたん",
        "meaning": "easy, simple",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "Opposite: 難しい"
      },
      {
        "front": "座る",
        "reading": "すわる",
        "meaning": "to sit down",
        "pos": "verb-godan",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: すわる"
      },
      {
        "front": "動かす",
        "reading": "うごかす",
        "meaning": "to move (transitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Pair: 動く (intransitive)"
      },
      {
        "front": "繰り返す",
        "reading": "くりかえす",
        "meaning": "to repeat",
        "pos": "verb-godan",
        "jlpt": "N3",
        "priority": "useful",
        "note": "In book: くりかえす"
      },
      {
        "front": "慣れる",
        "reading": "なれる",
        "meaning": "to get used to",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Takes に: 生活に慣れる"
      },
      {
        "front": "選ぶ",
        "reading": "えらぶ",
        "meaning": "to choose, select",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 選ぶ"
      },
      {
        "front": "閉じる",
        "reading": "とじる",
        "meaning": "to close (eyes, book)",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "vs 閉める (door/window)"
      },
      {
        "front": "怒る",
        "reading": "おこる",
        "meaning": "to get angry",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: おこる"
      },
      {
        "front": "びっくりする",
        "reading": "びっくりする",
        "meaning": "to be surprised",
        "pos": "verb-suru",
        "jlpt": "N4",
        "priority": "core",
        "note": "Everyday spoken equivalent of 驚く"
      },
      {
        "front": "次に",
        "reading": "つぎに",
        "meaning": "next",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 次に"
      },
      {
        "front": "たいてい",
        "reading": "たいてい",
        "meaning": "usually, mostly",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: たいてい"
      },
      {
        "front": "たまに",
        "reading": "たまに",
        "meaning": "occasionally, once in a while",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: たまに"
      },
      {
        "front": "だんだん",
        "reading": "だんだん",
        "meaning": "gradually, little by little",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: だんだん"
      },
      {
        "front": "決して",
        "reading": "けっして",
        "meaning": "never (+ negative)",
        "pos": "adv",
        "jlpt": "N3",
        "priority": "useful",
        "note": "In book: けっして"
      },
      {
        "front": "おめでとうございます",
        "reading": "おめでとうございます",
        "meaning": "congratulations (polite)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Casual: おめでとう"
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
        "note": "In book: さいふ"
      },
      {
        "front": "駅員",
        "reading": "えきいん",
        "meaning": "station attendant",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 駅員"
      },
      {
        "front": "警察",
        "reading": "けいさつ",
        "meaning": "police",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: けいさつ"
      },
      {
        "front": "連絡",
        "reading": "れんらく",
        "meaning": "contact, notification",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "連絡する = get in touch"
      },
      {
        "front": "途中",
        "reading": "とちゅう",
        "meaning": "on the way, halfway",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: とちゅう"
      },
      {
        "front": "泥棒",
        "reading": "どろぼう",
        "meaning": "thief, burglar",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: どろぼう"
      },
      {
        "front": "尊敬",
        "reading": "そんけい",
        "meaning": "respect",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": "尊敬する = respect"
      },
      {
        "front": "番組",
        "reading": "ばんぐみ",
        "meaning": "TV/radio program",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 番組"
      },
      {
        "front": "世界",
        "reading": "せかい",
        "meaning": "world",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 世界"
      },
      {
        "front": "利用",
        "reading": "りよう",
        "meaning": "use, utilization",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "利用する = make use of"
      },
      {
        "front": "心",
        "reading": "こころ",
        "meaning": "heart, mind",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 心"
      },
      {
        "front": "毎月",
        "reading": "まいつき",
        "meaning": "every month",
        "pos": "noun/adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 毎月"
      },
      {
        "front": "機械",
        "reading": "きかい",
        "meaning": "machine",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 機械"
      },
      {
        "front": "若い",
        "reading": "わかい",
        "meaning": "young",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: わかい"
      },
      {
        "front": "ない",
        "reading": "ない",
        "meaning": "not exist, missing",
        "pos": "i-adj",
        "jlpt": "N5",
        "priority": "core",
        "note": "切符がない"
      },
      {
        "front": "気の毒",
        "reading": "きのどく",
        "meaning": "unfortunate, pitiful",
        "pos": "na-adj",
        "jlpt": "N3",
        "priority": "useful",
        "note": "お気の毒に"
      },
      {
        "front": "しかる",
        "reading": "しかる",
        "meaning": "to scold",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: しかる"
      },
      {
        "front": "壊す",
        "reading": "こわす",
        "meaning": "to break (transitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Pair: 壊れる (intransitive)"
      },
      {
        "front": "ほめる",
        "reading": "ほめる",
        "meaning": "to praise",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: ほめる"
      },
      {
        "front": "踏む",
        "reading": "ふむ",
        "meaning": "to step on",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: ふむ"
      },
      {
        "front": "捕まえる",
        "reading": "つかまえる",
        "meaning": "to catch, arrest",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: つかまえる"
      },
      {
        "front": "いじめる",
        "reading": "いじめる",
        "meaning": "to bully, tease",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: いじめる"
      },
      {
        "front": "愛する",
        "reading": "あいする",
        "meaning": "to love",
        "pos": "verb-suru",
        "jlpt": "N3",
        "priority": "useful",
        "note": "In book: あいす"
      },
      {
        "front": "行う",
        "reading": "おこなう",
        "meaning": "to carry out, hold (event)",
        "pos": "verb-godan",
        "jlpt": "N3",
        "priority": "core",
        "note": "Formal equivalent of する"
      },
      {
        "front": "やっと",
        "reading": "やっと",
        "meaning": "finally, at last",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: やっと"
      },
      {
        "front": "ところが",
        "reading": "ところが",
        "meaning": "however, yet",
        "pos": "conj",
        "jlpt": "N3",
        "priority": "useful",
        "note": "In book: ところが"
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
        "note": "In book: けしき"
      },
      {
        "front": "海岸",
        "reading": "かいがん",
        "meaning": "coast, seashore",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 海岸"
      },
      {
        "front": "夏休み",
        "reading": "なつやすみ",
        "meaning": "summer vacation",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "In book: 夏休み"
      },
      {
        "front": "機会",
        "reading": "きかい",
        "meaning": "opportunity, chance",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Watch homophone 機械 (machine)"
      },
      {
        "front": "費用",
        "reading": "ひよう",
        "meaning": "cost, expense",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": "In book: 費用"
      },
      {
        "front": "旅館",
        "reading": "りょかん",
        "meaning": "traditional Japanese inn",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 旅館"
      },
      {
        "front": "交通費",
        "reading": "こうつうひ",
        "meaning": "transportation expenses",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 交通費"
      },
      {
        "front": "お土産",
        "reading": "おみやげ",
        "meaning": "souvenir",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: (お)みやげ"
      },
      {
        "front": "予約",
        "reading": "よやく",
        "meaning": "reservation, booking",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "予約する = make a reservation"
      },
      {
        "front": "例",
        "reading": "れい",
        "meaning": "example",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "例えば = for example"
      },
      {
        "front": "お金持ち",
        "reading": "おかねもち",
        "meaning": "rich person, wealthy",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: (お)金持ち"
      },
      {
        "front": "駅前",
        "reading": "えきまえ",
        "meaning": "in front of the station",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Very common location word"
      },
      {
        "front": "女性",
        "reading": "じょせい",
        "meaning": "woman, female",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Polite/neutral term"
      },
      {
        "front": "男性",
        "reading": "だんせい",
        "meaning": "man, male",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Polite/neutral term"
      },
      {
        "front": "お客",
        "reading": "おきゃく",
        "meaning": "guest, customer",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "Polite: お客様"
      },
      {
        "front": "無理",
        "reading": "むり",
        "meaning": "impossible; unreasonable",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "無理をしないで = don't overdo it"
      },
      {
        "front": "要る",
        "reading": "いる",
        "meaning": "to need (takes が)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Godan -ru verb! (not ichidan)"
      },
      {
        "front": "過ごす",
        "reading": "すごす",
        "meaning": "to spend (time)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: すごす"
      },
      {
        "front": "太る",
        "reading": "ふとる",
        "meaning": "to gain weight",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Opposite: やせる"
      },
      {
        "front": "育つ",
        "reading": "そだつ",
        "meaning": "to grow up (intransitive)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 育つ"
      },
      {
        "front": "伝える",
        "reading": "つたえる",
        "meaning": "to convey, tell, pass on",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 伝える"
      },
      {
        "front": "着く",
        "reading": "つく",
        "meaning": "to arrive",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "駅に着く"
      },
      {
        "front": "踊る",
        "reading": "おどる",
        "meaning": "to dance",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: おどる"
      },
      {
        "front": "間違える",
        "reading": "まちがえる",
        "meaning": "to make a mistake",
        "pos": "verb-ichidan",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: まちがえる"
      },
      {
        "front": "もし",
        "reading": "もし",
        "meaning": "if (supposition)",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "Pairs with たら/ば"
      },
      {
        "front": "〜以下",
        "reading": "〜いか",
        "meaning": "or less, below",
        "pos": "suffix",
        "jlpt": "N4",
        "priority": "core",
        "note": "Inclusive boundary"
      },
      {
        "front": "〜以上",
        "reading": "〜いじょう",
        "meaning": "or more, above",
        "pos": "suffix",
        "jlpt": "N4",
        "priority": "core",
        "note": "Inclusive boundary"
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
        "note": "In book: （お）願い"
      },
      {
        "front": "エレベーター",
        "reading": "エレベーター",
        "meaning": "elevator",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Loanword"
      },
      {
        "front": "ロビー",
        "reading": "ロビー",
        "meaning": "lobby",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Loanword"
      },
      {
        "front": "久しぶり",
        "reading": "ひさしぶり",
        "meaning": "first time in a while",
        "pos": "noun/na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "久しぶりですね = long time no see"
      },
      {
        "front": "昨年",
        "reading": "さくねん",
        "meaning": "last year (formal)",
        "pos": "noun",
        "jlpt": "N3",
        "priority": "useful",
        "note": "Spoken casual: 去年"
      },
      {
        "front": "ご存じ",
        "reading": "ごぞんじ",
        "meaning": "knowing (honorific)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "ご存じですか = do you know?"
      },
      {
        "front": "楽",
        "reading": "らく",
        "meaning": "comfortable, easy",
        "pos": "na-adj",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 楽（な）"
      },
      {
        "front": "いらっしゃる",
        "reading": "いらっしゃる",
        "meaning": "to be/go/come (honorific)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Core keigo verb"
      },
      {
        "front": "おっしゃる",
        "reading": "おっしゃる",
        "meaning": "to say (honorific)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Core keigo verb"
      },
      {
        "front": "召し上がる",
        "reading": "めしあがる",
        "meaning": "to eat/drink (honorific)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Core keigo verb"
      },
      {
        "front": "なさる",
        "reading": "なさる",
        "meaning": "to do (honorific)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Core keigo verb"
      },
      {
        "front": "ご覧になる",
        "reading": "ごらんになる",
        "meaning": "to see/look (honorific)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Core keigo verb"
      },
      {
        "front": "まいる",
        "reading": "まいる",
        "meaning": "to go/come (humble)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Core humble verb"
      },
      {
        "front": "いたす",
        "reading": "いたす",
        "meaning": "to do (humble)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "Core humble verb"
      },
      {
        "front": "申す",
        "reading": "もうす",
        "meaning": "to say / be named (humble)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "〜と申します"
      },
      {
        "front": "おる",
        "reading": "おる",
        "meaning": "to be (humble)",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "〜しております"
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
        "note": "In book: 見送る"
      },
      {
        "front": "先ほど",
        "reading": "さきほど",
        "meaning": "a short while ago (polite)",
        "pos": "adv",
        "jlpt": "N4",
        "priority": "core",
        "note": "Casual: さっき"
      },
      {
        "front": "いらっしゃいませ",
        "reading": "いらっしゃいませ",
        "meaning": "welcome (to a shop/restaurant)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Heard everywhere in Japan"
      },
      {
        "front": "〜様",
        "reading": "〜さま",
        "meaning": "formal honorific suffix",
        "pos": "suffix",
        "jlpt": "N4",
        "priority": "core",
        "note": "Customers, letters, formal speech"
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
        "note": "Used mainly by men or seniors"
      },
      {
        "front": "ぼく",
        "reading": "ぼく",
        "meaning": "I, me (casual, male)",
        "pos": "pronoun",
        "jlpt": "N5",
        "priority": "core",
        "note": "Common masculine pronoun"
      },
      {
        "front": "出発",
        "reading": "しゅっぱつ",
        "meaning": "departure",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "出発する = depart"
      },
      {
        "front": "空港",
        "reading": "くうこう",
        "meaning": "airport",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 空港"
      },
      {
        "front": "港",
        "reading": "みなと",
        "meaning": "port, harbor",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "In book: 港"
      },
      {
        "front": "用意",
        "reading": "ようい",
        "meaning": "preparation",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "用意する = prepare"
      },
      {
        "front": "世話",
        "reading": "せわ",
        "meaning": "care, looking after",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "お世話になりました = thank you for your help"
      },
      {
        "front": "お勘定",
        "reading": "おかんじょう",
        "meaning": "bill, check (restaurant)",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Also お会計 (おかいけい) is very common today"
      },
      {
        "front": "周り",
        "reading": "まわり",
        "meaning": "surroundings, around",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: まわり"
      },
      {
        "front": "間",
        "reading": "あいだ",
        "meaning": "between; interval, time",
        "pos": "noun",
        "jlpt": "N4",
        "priority": "core",
        "note": "In book: 間"
      },
      {
        "front": "ジュース",
        "reading": "ジュース",
        "meaning": "juice",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Loanword"
      },
      {
        "front": "アイスクリーム",
        "reading": "アイスクリーム",
        "meaning": "ice cream",
        "pos": "noun",
        "jlpt": "N5",
        "priority": "useful",
        "note": "Often shortened to アイス"
      },
      {
        "front": "払う",
        "reading": "はらう",
        "meaning": "to pay",
        "pos": "verb-godan",
        "jlpt": "N4",
        "priority": "core",
        "note": "お金を払う"
      },
      {
        "front": "本当に",
        "reading": "ほんとうに",
        "meaning": "really, truly",
        "pos": "adv",
        "jlpt": "N5",
        "priority": "core",
        "note": "Spoken casual: ほんとに"
      },
      {
        "front": "わざわざ",
        "reading": "わざわざ",
        "meaning": "going out of one's way to",
        "pos": "adv",
        "jlpt": "N3",
        "priority": "useful",
        "note": "Very natural in polite thanks"
      },
      {
        "front": "うん",
        "reading": "うん",
        "meaning": "yeah, yep (casual)",
        "pos": "expression",
        "jlpt": "N5",
        "priority": "core",
        "note": "Casual はい"
      },
      {
        "front": "かしこまりました",
        "reading": "かしこまりました",
        "meaning": "certainly, understood (keigo)",
        "pos": "expression",
        "jlpt": "N3",
        "priority": "core",
        "note": "Heard constantly from staff in Japan"
      },
      {
        "front": "お待たせいたしました",
        "reading": "おまたせいたしました",
        "meaning": "thank you for waiting (keigo)",
        "pos": "expression",
        "jlpt": "N4",
        "priority": "core",
        "note": "Heard constantly in service/work"
      },
      {
        "front": "お元気で",
        "reading": "おげんきで",
        "meaning": "take care, stay well (farewell)",
        "pos": "expression",
        "jlpt": "N4",
        "priority": "useful",
        "note": "Said when parting for a long time"
      }
    ]
  }
];
