/**
 * Essentials — Focused closed-set & contrast drills separated from textbook chapters.
 * Each card keeps the usage/register rule in `note` (rendered in the answer note slot).
 */

export const ESSENTIALS_FOLDER = "Essentials";

export const ESSENTIALS_DECKS = [
  {
    id: "kosoado",
    deckName: "Ko-So-A-Do · Demonstratives",
    subtitle: "Fill-in-the-blank contrast drills",
    cards: [
      {
        id: "kosoado-kore",
        front: "___ は ペンです。",
        sub: "This is a pen",
        answer: "これ",
        reading: "これ",
        note: "Standalone pronoun — cannot be placed directly before a noun."
      },
      {
        id: "kosoado-sore",
        front: "___ は ペンです。",
        sub: "That is a pen (near listener)",
        answer: "それ",
        reading: "それ",
        note: "Standalone pronoun — refers to something close to the listener."
      },
      {
        id: "kosoado-are",
        front: "___ は ペンです。",
        sub: "That over there is a pen",
        answer: "あれ",
        reading: "あれ",
        note: "Standalone pronoun — refers to something far from both speaker and listener."
      },
      {
        id: "kosoado-dore",
        front: "___ ですか。",
        sub: "Which one is it? (3+ items)",
        answer: "どれ",
        reading: "どれ",
        note: "Standalone question word for three or more choices (use どちら for two)."
      },
      {
        id: "kosoado-kono",
        front: "___ ペン",
        sub: "this pen",
        answer: "この",
        reading: "この",
        note: "Must be followed by a noun — never use これ before a noun."
      },
      {
        id: "kosoado-sono",
        front: "___ ペン",
        sub: "that pen (near listener)",
        answer: "その",
        reading: "その",
        note: "Must be followed by a noun — near the listener."
      },
      {
        id: "kosoado-ano",
        front: "___ ペン",
        sub: "that pen over there",
        answer: "あの",
        reading: "あの",
        note: "Must be followed by a noun — far from both speaker and listener."
      },
      {
        id: "kosoado-dono",
        front: "___ ペン",
        sub: "which pen?",
        answer: "どの",
        reading: "どの",
        note: "Must be followed by a noun — asks which one among three or more."
      },
      {
        id: "kosoado-koko",
        front: "___ は トイレです。",
        sub: "Here is the restroom",
        answer: "ここ",
        reading: "ここ",
        note: "Place word — where the speaker is located."
      },
      {
        id: "kosoado-soko",
        front: "___ は トイレです。",
        sub: "There is the restroom (near you)",
        answer: "そこ",
        reading: "そこ",
        note: "Place word — where the listener is located."
      },
      {
        id: "kosoado-asoko",
        front: "___ は トイレです。",
        sub: "Over there is the restroom",
        answer: "あそこ",
        reading: "あそこ",
        note: "Place word — far from both speaker and listener."
      },
      {
        id: "kosoado-doko",
        front: "トイレは ___ ですか。",
        sub: "Where is the restroom?",
        answer: "どこ",
        reading: "どこ",
        note: "Standard place question word (use どちら for polite speech)."
      },
      {
        id: "kosoado-kochira",
        front: "___ へ どうぞ。",
        sub: "This way, please (polite)",
        answer: "こちら",
        reading: "こちら",
        note: "Polite direction, place, or introducing someone near you."
      },
      {
        id: "kosoado-sochira",
        front: "___ は やまださんです。",
        sub: "That person with you is Yamada (polite)",
        answer: "そちら",
        reading: "そちら",
        note: "Polite direction, place, or person near the listener."
      },
      {
        id: "kosoado-achira",
        front: "___ の でぐち",
        sub: "that exit over there (polite)",
        answer: "あちら",
        reading: "あちら",
        note: "Polite direction or place far from both speaker and listener."
      },
      {
        id: "kosoado-dochira",
        front: "___ から きましたか。",
        sub: "Where are you from? (polite)",
        answer: "どちら",
        reading: "どちら",
        note: "Polite form of どこ — also means \"which of two?\""
      }
    ]
  },
  {
    id: "days",
    deckName: "Days of the Week",
    subtitle: "Closed 8-card weekday set",
    cards: [
      { id: "days-mon", front: "月曜日", reading: "げつようび", meaning: "Monday", note: "月 (moon) — start of the work week." },
      { id: "days-tue", front: "火曜日", reading: "かようび", meaning: "Tuesday", note: "火 (fire)." },
      { id: "days-wed", front: "水曜日", reading: "すいようび", meaning: "Wednesday", note: "水 (water)." },
      { id: "days-thu", front: "木曜日", reading: "もくようび", meaning: "Thursday", note: "木 (tree / wood)." },
      { id: "days-fri", front: "金曜日", reading: "きんようび", meaning: "Friday", note: "金 (gold / money)." },
      { id: "days-sat", front: "土曜日", reading: "どようび", meaning: "Saturday", note: "土 (earth / soil)." },
      { id: "days-sun", front: "日曜日", reading: "にちようび", meaning: "Sunday", note: "日 (sun)." },
      { id: "days-what", front: "何曜日", reading: "なんようび", meaning: "What day of the week?", note: "Question word — pair with です/ですか to ask the weekday." }
    ]
  },
  {
    id: "greetings",
    deckName: "Casual & Polite Greetings",
    subtitle: "Everyday phrases with register rules",
    cards: [
      { id: "greet-ohayo", front: "おはよう", reading: "おはよう", meaning: "Good morning", note: "Casual — use with friends & family; add ございます before ~10 AM for polite." },
      { id: "greet-ohayo-p", front: "おはようございます", reading: "おはようございます", meaning: "Good morning (polite)", note: "Polite — use before ~10 AM with teachers, coworkers, or elders." },
      { id: "greet-konnichiwa", front: "こんにちは", reading: "こんにちは", meaning: "Hello / Good afternoon", note: "Standard daytime greeting (~10 AM until sunset). Ends with は, read わ." },
      { id: "greet-konbanwa", front: "こんばんは", reading: "こんばんは", meaning: "Good evening", note: "Standard greeting after sunset. Ends with は, read わ." },
      { id: "greet-arigato", front: "ありがとう", reading: "ありがとう", meaning: "Thanks", note: "Casual — use with close friends or younger people." },
      { id: "greet-arigato-p", front: "ありがとうございます", reading: "ありがとうございます", meaning: "Thank you (polite)", note: "Polite — safe in shops, at work, or with strangers." },
      { id: "greet-jamata", front: "じゃ、また", reading: "じゃ、また", meaning: "See you later", note: "Casual parting phrase among friends." },
      { id: "greet-shitsurei", front: "失礼します", reading: "しつれいします", meaning: "Excuse me / Goodbye", note: "Polite — when entering a room, leaving work early, or ending a call." },
      { id: "greet-oyasumi", front: "おやすみ", reading: "おやすみ", meaning: "Good night", note: "Casual — add なさい (おやすみなさい) for polite." },
      { id: "greet-itadakimasu", front: "いただきます", reading: "いただきます", meaning: "Said before eating", note: "Set phrase before a meal — literally \"I humbly receive.\"" },
      { id: "greet-gochisousama", front: "ごちそうさまでした", reading: "ごちそうさまでした", meaning: "Said after eating", note: "Thanks the cook or host after finishing a meal." },
      { id: "greet-otsukare", front: "お疲れ様です", reading: "おつかれさまです", meaning: "Good work / Thanks for your effort", note: "Everyday polite greeting or parting phrase at work or school." }
    ]
  },
  {
    id: "counters",
    deckName: "Essential Counters (1–10)",
    subtitle: "Native つ counter & irregular people counters",
    cards: [
      { id: "cnt-1", front: "一つ", reading: "ひとつ", meaning: "1 item", note: "Generic native counter (つ) — works for almost any object from 1 to 10." },
      { id: "cnt-2", front: "二つ", reading: "ふたつ", meaning: "2 items", note: "Generic native counter." },
      { id: "cnt-3", front: "三つ", reading: "みっつ", meaning: "3 items", note: "Small っ pause — mittsu." },
      { id: "cnt-4", front: "四つ", reading: "よっつ", meaning: "4 items", note: "Small っ pause — yottsu (never しつ)." },
      { id: "cnt-5", front: "五つ", reading: "いつつ", meaning: "5 items", note: "Generic native counter." },
      { id: "cnt-6", front: "六つ", reading: "むっつ", meaning: "6 items", note: "Small っ pause — muttsu." },
      { id: "cnt-7", front: "七つ", reading: "ななつ", meaning: "7 items", note: "Uses なな (not しち)." },
      { id: "cnt-8", front: "八つ", reading: "やっつ", meaning: "8 items", note: "Small っ pause — yattsu." },
      { id: "cnt-9", front: "九つ", reading: "ここのつ", meaning: "9 items", note: "Generic native counter." },
      { id: "cnt-10", front: "十", reading: "とお", meaning: "10 items", note: "No つ at 10 — just とお." },
      { id: "cnt-p1", front: "一人", reading: "ひとり", meaning: "1 person", note: "Irregular people counter (never いちにん)." },
      { id: "cnt-p2", front: "二人", reading: "ふたり", meaning: "2 people", note: "Irregular people counter (never ににん)." },
      { id: "cnt-p3", front: "三人", reading: "さんにん", meaning: "3 people", note: "From 3 onward use number + にん (watch 4 = よにん, not しにん)." }
    ]
  }
];
