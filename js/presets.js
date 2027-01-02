/**
 * Preloaded Starter Decks Module
 * 
 * Provides canonical, high-yield starter collections.
 * Specifically: JLPT N5 Kanji Deck (104 characters) strictly designed
 * for kanji recognition without spoiling readings on the front face.
 */

import { generateUUID } from "./utils.js";
import { createDefaultFSRSStats } from "../fsrs.js";
import * as db from "../db.js";
import { loadCardsFromDB } from "./cards.js";
import { showToast } from "./ui.js";
import { setActiveDeckSelection } from "./dashboard.js";
import { cardState } from "./state.js";
import {
  NIHONGO_SHOHO_FOLDER,
  NIHONGO_SHOHO_LESSONS,
  NIHONGO_SHOHO_AUDIT_STATS
} from "./nihongo-shoho-data.js";
import {
  ESSENTIALS_FOLDER,
  ESSENTIALS_DECKS
} from "./essentials-data.js";

export {
  NIHONGO_SHOHO_FOLDER,
  NIHONGO_SHOHO_LESSONS,
  NIHONGO_SHOHO_AUDIT_STATS,
  ESSENTIALS_FOLDER,
  ESSENTIALS_DECKS
};

/**
 * Full Canonical JLPT N5 Kanji Dataset (104 characters)
 * Schema: kanji -> core meaning + 2-3 N5 anchor words + compact metadata + collapsed allReadings
 */
export const JLPT_N5_KANJI_DECK = [
  {"kanji":"一","meaning":"one","words":[{"word":"一つ","reading":"ひとつ","meaning":"one thing"},{"word":"一月","reading":"いちがつ","meaning":"January"},{"word":"一日","reading":"いちにち","meaning":"one day"}],"radical":"一 (one)","strokes":1,"mnemonic":"A single horizontal line representing the number one.","allReadings":{"on":["イチ","イツ"],"kun":["ひと","ひと.つ"]}},
  {"kanji":"二","meaning":"two","words":[{"word":"二つ","reading":"ふたつ","meaning":"two things"},{"word":"二月","reading":"にがつ","meaning":"February"},{"word":"二時","reading":"にじ","meaning":"2 o'clock"}],"radical":"二 (two)","strokes":2,"mnemonic":"Two horizontal parallel lines representing the number two.","allReadings":{"on":["ニ","ジ"],"kun":["ふた","ふた.つ"]}},
  {"kanji":"三","meaning":"three","words":[{"word":"三つ","reading":"みっつ","meaning":"three things"},{"word":"三人","reading":"さんにん","meaning":"three people"},{"word":"三日月","reading":"みかづき","meaning":"crescent moon"}],"radical":"一 (one)","strokes":3,"mnemonic":"Three horizontal lines stacked representing the number three.","allReadings":{"on":["サン"],"kun":["み","みっ.つ"]}},
  {"kanji":"四","meaning":"four","words":[{"word":"四つ","reading":"よっつ","meaning":"four things"},{"word":"四人","reading":"よにん","meaning":"four people"},{"word":"四月","reading":"しがつ","meaning":"April"}],"radical":"囗 (enclosure)","strokes":5,"mnemonic":"Four curtains hanging inside a window frame.","allReadings":{"on":["シ"],"kun":["よ","よっ.つ","よん"]}},
  {"kanji":"五","meaning":"five","words":[{"word":"五つ","reading":"いつつ","meaning":"five things"},{"word":"五人","reading":"ごにん","meaning":"five people"},{"word":"五月","reading":"ごがつ","meaning":"May"}],"radical":"二 (two)","strokes":4,"mnemonic":"An hourglass shape or five tally points connected together.","allReadings":{"on":["ゴ"],"kun":["いつ","いつ.つ"]}},
  {"kanji":"六","meaning":"six","words":[{"word":"六つ","reading":"むっつ","meaning":"six things"},{"word":"六人","reading":"ろくにん","meaning":"six people"},{"word":"六日","reading":"むいか","meaning":"6th day of the month"}],"radical":"八 (eight)","strokes":4,"mnemonic":"A person with arms and legs out, celebrating the number six.","allReadings":{"on":["ロク"],"kun":["む","むっ.つ","むい"]}},
  {"kanji":"七","meaning":"seven","words":[{"word":"七つ","reading":"ななつ","meaning":"seven things"},{"word":"七月","reading":"しちがつ","meaning":"July"},{"word":"七日","reading":"なのか","meaning":"7th day of the month"}],"radical":"一 (one)","strokes":2,"mnemonic":"An upside-down 7 cut with a horizontal stroke.","allReadings":{"on":["シチ"],"kun":["なな","なな.つ","なの"]}},
  {"kanji":"八","meaning":"eight","words":[{"word":"八つ","reading":"やっつ","meaning":"eight things"},{"word":"八日","reading":"ようか","meaning":"8th day of the month"},{"word":"八百屋","reading":"やおや","meaning":"greengrocer"}],"radical":"八 (eight)","strokes":2,"mnemonic":"Two lines opening outward, widening at the base.","allReadings":{"on":["ハチ"],"kun":["や","やっ.つ","よう"]}},
  {"kanji":"九","meaning":"nine","words":[{"word":"九つ","reading":"ここのつ","meaning":"nine things"},{"word":"九人","reading":"きゅうにん","meaning":"nine people"},{"word":"九月","reading":"くがつ","meaning":"September"}],"radical":"乙 (second)","strokes":2,"mnemonic":"An athlete bending an arm for the 9th inning.","allReadings":{"on":["キュウ","ク"],"kun":["ここの","ここの.つ"]}},
  {"kanji":"十","meaning":"ten","words":[{"word":"十","reading":"とお","meaning":"ten things"},{"word":"十人","reading":"じゅうにん","meaning":"ten people"},{"word":"十月","reading":"じゅうがつ","meaning":"October"}],"radical":"十 (ten)","strokes":2,"mnemonic":"A cross (+) tying two hands together (10 fingers).","allReadings":{"on":["ジュウ","ジッ"],"kun":["とお","と"]}},
  {"kanji":"百","meaning":"hundred","words":[{"word":"百","reading":"ひゃく","meaning":"100"},{"word":"三百","reading":"さんびゃく","meaning":"300"},{"word":"百貨店","reading":"ひゃっかてん","meaning":"department store"}],"radical":"白 (white)","strokes":6,"mnemonic":"One (一) above white (白) = 100 years of age bringing white hair.","allReadings":{"on":["ヒャク","ビャク","ピャク"],"kun":["もも"]}},
  {"kanji":"千","meaning":"thousand","words":[{"word":"千","reading":"せん","meaning":"1,000"},{"word":"三千","reading":"さんぜん","meaning":"3,000"},{"word":"千葉","reading":"ちば","meaning":"Chiba"}],"radical":"十 (ten)","strokes":3,"mnemonic":"A person (亻) with a slash across ten (十) making 1,000.","allReadings":{"on":["セン","ゼン"],"kun":["ち"]}},
  {"kanji":"万","meaning":"ten Thousand","words":[{"word":"一万","reading":"いちまん","meaning":"10,000"},{"word":"万国","reading":"ばんこく","meaning":"all nations"},{"word":"万歳","reading":"ばんざい","meaning":"hurrah (10,000 years of life)"}],"radical":"一 (one)","strokes":3,"mnemonic":"One (一) blade with a wide sweeping reach of 10,000.","allReadings":{"on":["マン","バン"],"kun":["よろず"]}},
  {"kanji":"円","meaning":"yen, circle, round","words":[{"word":"百円","reading":"ひゃくえん","meaning":"100 yen"},{"word":"円い","reading":"まるい","meaning":"round"},{"word":"円高","reading":"えんだか","meaning":"strong yen"}],"radical":"冂 (border)","strokes":4,"mnemonic":"A coin sitting inside an open wallet or cash register.","allReadings":{"on":["エン"],"kun":["まる.い"]}},
  {"kanji":"年","meaning":"year, age","words":[{"word":"今年","reading":"ことし","meaning":"this year"},{"word":"去年","reading":"きょねん","meaning":"last year"},{"word":"来年","reading":"らいねん","meaning":"next year"}],"radical":"干 (dry)","strokes":6,"mnemonic":"A farmer carrying the annual grain harvest on his back.","allReadings":{"on":["ネン"],"kun":["とし"]}},
  {"kanji":"何","meaning":"what, which","words":[{"word":"何","reading":"なに","meaning":"what"},{"word":"何時","reading":"なんじ","meaning":"what time"},{"word":"何人","reading":"なんにん","meaning":"how many people"}],"radical":"亻 (person)","strokes":7,"mnemonic":"A person (亻) carrying something unusual asking: 'What is that?'","allReadings":{"on":["カ"],"kun":["なに","なん"]}},
  {"kanji":"日","meaning":"day, sun, Japan","words":[{"word":"日本","reading":"にほん","meaning":"Japan"},{"word":"毎日","reading":"まいにち","meaning":"every day"},{"word":"日曜日","reading":"にちようび","meaning":"Sunday"}],"radical":"日 (sun)","strokes":4,"mnemonic":"The sun with its radiant core in the center.","allReadings":{"on":["ニチ","ジツ"],"kun":["ひ","-び","-か"]}},
  {"kanji":"月","meaning":"month, moon","words":[{"word":"月曜日","reading":"げつようび","meaning":"Monday"},{"word":"今月","reading":"こんげつ","meaning":"this month"},{"word":"一月","reading":"いちがつ","meaning":"January"}],"radical":"月 (moon)","strokes":4,"mnemonic":"A crescent moon veiled by two passing night clouds.","allReadings":{"on":["ゲツ","ガツ"],"kun":["つき"]}},
  {"kanji":"火","meaning":"fire","words":[{"word":"火曜日","reading":"かようび","meaning":"Tuesday"},{"word":"火事","reading":"かじ","meaning":"a fire"},{"word":"花火","reading":"はなび","meaning":"fireworks"}],"radical":"火 (fire)","strokes":4,"mnemonic":"Sparks and flames leaping upwards into the sky.","allReadings":{"on":["カ"],"kun":["ひ","-び","ほ-"]}},
  {"kanji":"水","meaning":"water","words":[{"word":"水","reading":"みず","meaning":"water"},{"word":"水曜日","reading":"すいようび","meaning":"Wednesday"},{"word":"水泳","reading":"すいえい","meaning":"swimming"}],"radical":"水 (water)","strokes":4,"mnemonic":"A central cascading waterfall with water splashing to both sides.","allReadings":{"on":["スイ"],"kun":["みず"]}},
  {"kanji":"木","meaning":"tree, wood","words":[{"word":"木","reading":"き","meaning":"tree"},{"word":"木曜日","reading":"もくようび","meaning":"Thursday"},{"word":"木造","reading":"もくぞう","meaning":"wooden"}],"radical":"木 (tree)","strokes":4,"mnemonic":"A tree with branches reaching up and roots branching down.","allReadings":{"on":["モク","ボク"],"kun":["き","こ-"]}},
  {"kanji":"金","meaning":"gold, money, metal","words":[{"word":"お金","reading":"おかね","meaning":"money"},{"word":"金曜日","reading":"きんようび","meaning":"Friday"},{"word":"料金","reading":"りょうきん","meaning":"fee / charge"}],"radical":"金 (metal)","strokes":8,"mnemonic":"Gold nuggets resting underground beneath a shelter roof.","allReadings":{"on":["キン","コン"],"kun":["かね","かな-"]}},
  {"kanji":"土","meaning":"earth, soil, ground","words":[{"word":"土","reading":"つち","meaning":"soil / earth"},{"word":"土曜日","reading":"どようび","meaning":"Saturday"},{"word":"土地","reading":"とち","meaning":"land / plot"}],"radical":"土 (earth)","strokes":3,"mnemonic":"A sprout growing upwards out of the flat ground.","allReadings":{"on":["ド","ト"],"kun":["つち"]}},
  {"kanji":"今","meaning":"now, present","words":[{"word":"今","reading":"いま","meaning":"now"},{"word":"今週","reading":"こんしゅう","meaning":"this week"},{"word":"今月","reading":"こんげつ","meaning":"this month"}],"radical":"人 (person)","strokes":4,"mnemonic":"A roof gathering the fleeting moment of the present time.","allReadings":{"on":["コン","キン"],"kun":["いま"]}},
  {"kanji":"時","meaning":"time, hour","words":[{"word":"時間","reading":"じかん","meaning":"time / hours"},{"word":"一時","reading":"いちじ","meaning":"1 o'clock"},{"word":"時々","reading":"ときどき","meaning":"sometimes"}],"radical":"日 (sun)","strokes":10,"mnemonic":"Tracking the sun (日) at the temple (寺) to tell the hour.","allReadings":{"on":["ジ"],"kun":["とき","-どき"]}},
  {"kanji":"分","meaning":"minute, part, understand","words":[{"word":"五分","reading":"ごふん","meaning":"5 minutes"},{"word":"分かる","reading":"わかる","meaning":"to understand"},{"word":"自分","reading":"じぶん","meaning":"oneself"}],"radical":"刀 (knife)","strokes":4,"mnemonic":"A knife (刀) dividing (八) an hour into minutes.","allReadings":{"on":["ブン","フン","ブ"],"kun":["わ.かる","わ.ける"]}},
  {"kanji":"半","meaning":"half, middle","words":[{"word":"半分","reading":"はんぶん","meaning":"half"},{"word":"二時半","reading":"にじはん","meaning":"2:30"},{"word":"半年","reading":"はんとし","meaning":"half a year"}],"radical":"十 (ten)","strokes":5,"mnemonic":"Cutting an object straight down the middle into two halves.","allReadings":{"on":["ハン"],"kun":["なか.ば"]}},
  {"kanji":"毎","meaning":"every","words":[{"word":"毎日","reading":"まいにち","meaning":"every day"},{"word":"毎週","reading":"まいしゅう","meaning":"every week"},{"word":"毎年","reading":"まいとし","meaning":"every year"}],"radical":"毋 (mother)","strokes":6,"mnemonic":"A devoted mother (母) attending to her child every single day.","allReadings":{"on":["マイ"],"kun":["ごと"]}},
  {"kanji":"午","meaning":"noon, sign of the Horse","words":[{"word":"午前","reading":"ごぜん","meaning":"morning / A.M."},{"word":"午後","reading":"ごご","meaning":"afternoon / P.M."},{"word":"正午","reading":"しょうご","meaning":"high noon"}],"radical":"十 (ten)","strokes":4,"mnemonic":"A sundial marker pointing straight up at noon.","allReadings":{"on":["ゴ"],"kun":["うま"]}},
  {"kanji":"前","meaning":"before, front, in Advance","words":[{"word":"前","reading":"まえ","meaning":"front / before"},{"word":"午前","reading":"ごぜん","meaning":"A.M."},{"word":"名前","reading":"なまえ","meaning":"name"}],"radical":"刀 (knife)","strokes":9,"mnemonic":"Stepping forward with legs ahead, trimming the path with a blade.","allReadings":{"on":["ゼン"],"kun":["まえ"]}},
  {"kanji":"後","meaning":"after, behind, later","words":[{"word":"後ろ","reading":"うしろ","meaning":"behind / back"},{"word":"午後","reading":"ごご","meaning":"P.M."},{"word":"後で","reading":"あとで","meaning":"later"}],"radical":"彳 (step)","strokes":9,"mnemonic":"Walking slowly (彳) while silk threads (幺) drag behind.","allReadings":{"on":["ゴ","コウ"],"kun":["のち","うし.ろ","あと"]}},
  {"kanji":"週","meaning":"week","words":[{"word":"今週","reading":"こんしゅう","meaning":"this week"},{"word":"来週","reading":"らいしゅう","meaning":"next week"},{"word":"週末","reading":"しゅうまつ","meaning":"weekend"}],"radical":"辶 (road)","strokes":11,"mnemonic":"Travelling (辶) around a complete lap (周) of 7 days.","allReadings":{"on":["シュウ"],"kun":[]}},
  {"kanji":"間","meaning":"interval, between, space","words":[{"word":"間","reading":"あいだ","meaning":"between / interval"},{"word":"時間","reading":"じかん","meaning":"time"},{"word":"一週間","reading":"いっしゅうかん","meaning":"one week"}],"radical":"門 (gate)","strokes":12,"mnemonic":"Sunlight (日) glowing through the gap between closed gates (門).","allReadings":{"on":["カン","ケン"],"kun":["あいだ","ま"]}},
  {"kanji":"先","meaning":"previous, ahead, future","words":[{"word":"先生","reading":"せんせい","meaning":"teacher"},{"word":"先週","reading":"せんしゅう","meaning":"last week"},{"word":"先","reading":"さき","meaning":"ahead / tip"}],"radical":"儿 (legs)","strokes":6,"mnemonic":"Someone running ahead on quick legs (儿) into the lead.","allReadings":{"on":["セン"],"kun":["さき"]}},
  {"kanji":"人","meaning":"person, human","words":[{"word":"人","reading":"ひと","meaning":"person"},{"word":"日本人","reading":"にほんじん","meaning":"Japanese person"},{"word":"三人","reading":"さんにん","meaning":"three people"}],"radical":"人 (person)","strokes":2,"mnemonic":"A human standing firmly on two supporting legs.","allReadings":{"on":["ジン","ニン"],"kun":["ひと"]}},
  {"kanji":"男","meaning":"man, male","words":[{"word":"男","reading":"おとこ","meaning":"man"},{"word":"男の子","reading":"おとこのこ","meaning":"boy"},{"word":"男性","reading":"だんせい","meaning":"male / man"}],"radical":"田 (rice field)","strokes":7,"mnemonic":"Physical power (力) exerted in the rice fields (田).","allReadings":{"on":["ダン","ナン"],"kun":["おとこ"]}},
  {"kanji":"女","meaning":"woman, female","words":[{"word":"女","reading":"おんな","meaning":"woman"},{"word":"女の子","reading":"おんなのこ","meaning":"girl"},{"word":"女性","reading":"じょせい","meaning":"female / woman"}],"radical":"女 (woman)","strokes":3,"mnemonic":"A woman seated gracefully with arms crossed gently.","allReadings":{"on":["ジョ","ニョ"],"kun":["おんな","め"]}},
  {"kanji":"子","meaning":"child","words":[{"word":"子供","reading":"こども","meaning":"child"},{"word":"男の子","reading":"おとこのこ","meaning":"boy"},{"word":"女の子","reading":"おんなのこ","meaning":"girl"}],"radical":"子 (child)","strokes":3,"mnemonic":"A baby in swaddling clothes waving its arms.","allReadings":{"on":["シ","ス"],"kun":["こ"]}},
  {"kanji":"父","meaning":"father","words":[{"word":"父","reading":"ちち","meaning":"(My) father"},{"word":"お父さん","reading":"おとうさん","meaning":"father"},{"word":"父親","reading":"ちちおや","meaning":"father"}],"radical":"父 (father)","strokes":4,"mnemonic":"The head of the family holding two crossed rods of guidance.","allReadings":{"on":["フ"],"kun":["ちち","とう"]}},
  {"kanji":"母","meaning":"mother","words":[{"word":"母","reading":"はは","meaning":"(My) mother"},{"word":"お母さん","reading":"おかあさん","meaning":"mother"},{"word":"母親","reading":"ははおや","meaning":"mother"}],"radical":"毋 (mother)","strokes":5,"mnemonic":"A mother embracing her child, with two dots of nourishment.","allReadings":{"on":["ボ"],"kun":["はは","かあ"]}},
  {"kanji":"友","meaning":"friend","words":[{"word":"友達","reading":"ともだち","meaning":"friend"},{"word":"友人","reading":"ゆうじん","meaning":"friend"},{"word":"親友","reading":"しんゆう","meaning":"best friend"}],"radical":"又 (again/hand)","strokes":4,"mnemonic":"Two right hands joining together in fellowship.","allReadings":{"on":["ユウ"],"kun":["とも"]}},
  {"kanji":"生","meaning":"life, birth, student","words":[{"word":"先生","reading":"せんせい","meaning":"teacher"},{"word":"学生","reading":"がくせい","meaning":"student"},{"word":"生まれる","reading":"うまれる","meaning":"to be born"}],"radical":"生 (life)","strokes":5,"mnemonic":"A vibrant plant sprout bursting upwards into life.","allReadings":{"on":["セイ","ショウ"],"kun":["う.まれる","い.きる","なま"]}},
  {"kanji":"目","meaning":"eye","words":[{"word":"目","reading":"め","meaning":"eye"},{"word":"一日目","reading":"いちにちめ","meaning":"first day"},{"word":"目的","reading":"もくてき","meaning":"purpose / goal"}],"radical":"目 (eye)","strokes":5,"mnemonic":"An eye rotated vertically with pupil lines inside.","allReadings":{"on":["モク","ボク"],"kun":["め"]}},
  {"kanji":"耳","meaning":"ear","words":[{"word":"耳","reading":"みみ","meaning":"ear"},{"word":"右耳","reading":"みぎみみ","meaning":"right ear"}],"radical":"耳 (ear)","strokes":6,"mnemonic":"The outer curves and ear canal capturing sound.","allReadings":{"on":["ジ"],"kun":["みみ"]}},
  {"kanji":"口","meaning":"mouth, opening","words":[{"word":"口","reading":"くち","meaning":"mouth"},{"word":"入口","reading":"いりぐち","meaning":"entrance"},{"word":"出口","reading":"でぐち","meaning":"exit"}],"radical":"口 (mouth)","strokes":3,"mnemonic":"An open square mouth.","allReadings":{"on":["コウ","ク"],"kun":["くち","ぐち"]}},
  {"kanji":"手","meaning":"hand","words":[{"word":"手","reading":"て","meaning":"hand"},{"word":"上手","reading":"じょうず","meaning":"skillful"},{"word":"下手","reading":"へた","meaning":"unskillful"}],"radical":"手 (hand)","strokes":4,"mnemonic":"An open hand showing four fingers and the palm.","allReadings":{"on":["シュ"],"kun":["て"]}},
  {"kanji":"足","meaning":"foot, leg, sufficient","words":[{"word":"足","reading":"あし","meaning":"foot / leg"},{"word":"足りる","reading":"たりる","meaning":"to be sufficient"},{"word":"一足","reading":"いっそく","meaning":"one pair of shoes"}],"radical":"足 (foot)","strokes":7,"mnemonic":"Knee (口) over a calf and grounded foot (止).","allReadings":{"on":["ソク"],"kun":["あし","た.りる"]}},
  {"kanji":"上","meaning":"above, on, up","words":[{"word":"上","reading":"うえ","meaning":"above / on"},{"word":"上手","reading":"じょうず","meaning":"skillful"},{"word":"上がる","reading":"あがる","meaning":"to go up"}],"radical":"一 (one)","strokes":3,"mnemonic":"A vertical stem pointing upwards above the baseline.","allReadings":{"on":["ジョウ"],"kun":["うえ","あ.がる","のぼ.る"]}},
  {"kanji":"下","meaning":"below, under, down","words":[{"word":"下","reading":"した","meaning":"under"},{"word":"下さい","reading":"ください","meaning":"please"},{"word":"地下鉄","reading":"ちかてつ","meaning":"subway"}],"radical":"一 (one)","strokes":3,"mnemonic":"A vertical stem pointing downwards below the baseline.","allReadings":{"on":["カ","ゲ"],"kun":["した","さ.がる","くだ.る"]}},
  {"kanji":"左","meaning":"left","words":[{"word":"左","reading":"ひだり","meaning":"left"},{"word":"左手","reading":"ひだりて","meaning":"left hand"},{"word":"左側","reading":"ひだりがわ","meaning":"left side"}],"radical":"工 (work)","strokes":5,"mnemonic":"The left hand holding a measuring tool (工).","allReadings":{"on":["サ"],"kun":["ひだり"]}},
  {"kanji":"右","meaning":"right","words":[{"word":"右","reading":"みぎ","meaning":"right"},{"word":"右手","reading":"みぎて","meaning":"right hand"},{"word":"左右","reading":"さゆう","meaning":"left and right"}],"radical":"口 (mouth)","strokes":5,"mnemonic":"The right hand bringing food up to the mouth (口).","allReadings":{"on":["ウ","ユウ"],"kun":["みぎ"]}},
  {"kanji":"中","meaning":"inside, middle, center","words":[{"word":"中","reading":"なか","meaning":"inside / middle"},{"word":"一日中","reading":"いちにちじゅう","meaning":"all day long"},{"word":"中国","reading":"ちゅうごく","meaning":"China"}],"radical":"丨 (line)","strokes":4,"mnemonic":"An arrow piercing right through the bullseye center of a target.","allReadings":{"on":["チュウ"],"kun":["なか"]}},
  {"kanji":"北","meaning":"north","words":[{"word":"北","reading":"きた","meaning":"north"},{"word":"北口","reading":"きたぐち","meaning":"north exit"},{"word":"北海道","reading":"ほっかいどう","meaning":"Hokkaido"}],"radical":"匕 (spoon)","strokes":5,"mnemonic":"Two people huddled back-to-back freezing in the icy north wind.","allReadings":{"on":["ホク"],"kun":["きた"]}},
  {"kanji":"南","meaning":"south","words":[{"word":"南","reading":"みなみ","meaning":"south"},{"word":"南口","reading":"みなみぐち","meaning":"south exit"},{"word":"南極","reading":"なんきょく","meaning":"South Pole"}],"radical":"十 (ten)","strokes":9,"mnemonic":"Lush greenery thriving in the warm southern warmth.","allReadings":{"on":["ナン"],"kun":["みなみ"]}},
  {"kanji":"東","meaning":"east","words":[{"word":"東","reading":"ひがし","meaning":"east"},{"word":"東京","reading":"とうきょう","meaning":"Tokyo"},{"word":"東口","reading":"ひがしぐち","meaning":"east exit"}],"radical":"木 (tree)","strokes":8,"mnemonic":"The morning sun (日) rising behind the branches of a tree (木).","allReadings":{"on":["トウ"],"kun":["ひがし"]}},
  {"kanji":"西","meaning":"west","words":[{"word":"西","reading":"にし","meaning":"west"},{"word":"西口","reading":"にしぐち","meaning":"west exit"},{"word":"東西","reading":"とうざい","meaning":"east and west"}],"radical":"襾 (cover)","strokes":6,"mnemonic":"A bird resting in its nest at sunset in the west.","allReadings":{"on":["セイ","サイ"],"kun":["にし"]}},
  {"kanji":"外","meaning":"outside, foreign","words":[{"word":"外","reading":"そと","meaning":"outside"},{"word":"外国","reading":"がいこく","meaning":"foreign country"},{"word":"外国人","reading":"がいこくじん","meaning":"foreigner"}],"radical":"夕 (evening)","strokes":5,"mnemonic":"Casting divining sticks (卜) outside in the evening (夕).","allReadings":{"on":["ガイ","ゲ"],"kun":["そと","ほか","はず.す"]}},
  {"kanji":"山","meaning":"mountain","words":[{"word":"山","reading":"やま","meaning":"mountain"},{"word":"富士山","reading":"ふじさん","meaning":"Mt. Fuji"},{"word":"火山","reading":"かざん","meaning":"volcano"}],"radical":"山 (mountain)","strokes":3,"mnemonic":"Three peaks of a mountain range towering upwards.","allReadings":{"on":["サン","ザン"],"kun":["やま"]}},
  {"kanji":"川","meaning":"river, stream","words":[{"word":"川","reading":"かわ","meaning":"river"},{"word":"小川","reading":"おがわ","meaning":"brook / stream"},{"word":"川岸","reading":"かわぎし","meaning":"riverbank"}],"radical":"川 (river)","strokes":3,"mnemonic":"Three winding currents of water running between riverbanks.","allReadings":{"on":["セン"],"kun":["かわ","がわ"]}},
  {"kanji":"天","meaning":"heaven, sky","words":[{"word":"天気","reading":"てんき","meaning":"weather"},{"word":"天才","reading":"てんさい","meaning":"genius"},{"word":"天国","reading":"てんごく","meaning":"heaven"}],"radical":"大 (big)","strokes":4,"mnemonic":"A person (大) stretching under the high dome of heaven.","allReadings":{"on":["テン"],"kun":["あまつ"]}},
  {"kanji":"気","meaning":"spirit, energy, mind, air","words":[{"word":"元気","reading":"げんき","meaning":"healthy / energetic"},{"word":"電気","reading":"でんき","meaning":"electricity"},{"word":"天気","reading":"てんき","meaning":"weather"}],"radical":"气 (steam)","strokes":6,"mnemonic":"Steam and vapor rising up, representing vital life energy (Ki).","allReadings":{"on":["キ","ケ"],"kun":[]}},
  {"kanji":"雨","meaning":"rain","words":[{"word":"雨","reading":"あめ","meaning":"rain"},{"word":"大雨","reading":"おおあめ","meaning":"heavy rain"},{"word":"雨天","reading":"うてん","meaning":"rainy weather"}],"radical":"雨 (rain)","strokes":8,"mnemonic":"Rain droplets pouring from clouds down past a windowpane.","allReadings":{"on":["ウ"],"kun":["あめ","あま-"]}},
  {"kanji":"空","meaning":"sky, empty","words":[{"word":"空","reading":"そら","meaning":"sky"},{"word":"空気","reading":"くうき","meaning":"air / atmosphere"},{"word":"空港","reading":"くうこう","meaning":"airport"}],"radical":"穴 (cave)","strokes":8,"mnemonic":"Looking out from a dark cave (穴) into the expansive open sky.","allReadings":{"on":["クウ"],"kun":["そら","あ.く","から"]}},
  {"kanji":"花","meaning":"flower","words":[{"word":"花","reading":"はな","meaning":"flower"},{"word":"花火","reading":"はなび","meaning":"fireworks"},{"word":"花見","reading":"はなみ","meaning":"cherry blossom viewing"}],"radical":"艹 (grass)","strokes":7,"mnemonic":"Plants (艹) transforming (化) into colorful blossoms.","allReadings":{"on":["カ"],"kun":["はな"]}},
  {"kanji":"白","meaning":"white","words":[{"word":"白い","reading":"しろい","meaning":"white"},{"word":"面白い","reading":"おもしろい","meaning":"interesting / fun"},{"word":"白鳥","reading":"はくちょう","meaning":"swan"}],"radical":"白 (white)","strokes":5,"mnemonic":"A clear ray of bright white sunlight.","allReadings":{"on":["ハク","ビャク"],"kun":["しろ","しろ.い"]}},
  {"kanji":"魚","meaning":"fish","words":[{"word":"魚","reading":"さかな","meaning":"fish"},{"word":"金魚","reading":"きんぎょ","meaning":"goldfish"},{"word":"魚屋","reading":"さかなや","meaning":"fishmonger"}],"radical":"魚 (fish)","strokes":11,"mnemonic":"A fish head (ク), scaled body (田), and tail fins (灬).","allReadings":{"on":["ギョ"],"kun":["さかな","うお"]}},
  {"kanji":"行","meaning":"go, act, conduct","words":[{"word":"行く","reading":"いく","meaning":"to go"},{"word":"銀行","reading":"ぎんこう","meaning":"bank"},{"word":"旅行","reading":"りょこう","meaning":"travel"}],"radical":"行 (go)","strokes":6,"mnemonic":"A bustling four-way intersection where pedestrians go.","allReadings":{"on":["コウ","ギョウ"],"kun":["い.く","ゆ.く","おこな.う"]}},
  {"kanji":"来","meaning":"come, next","words":[{"word":"来る","reading":"くる","meaning":"to come"},{"word":"来年","reading":"らいねん","meaning":"next year"},{"word":"来週","reading":"らいしゅう","meaning":"next week"}],"radical":"木 (tree)","strokes":7,"mnemonic":"Ripe grain ears arriving on the stalk for harvest.","allReadings":{"on":["ライ"],"kun":["く.る","きた.る"]}},
  {"kanji":"出","meaning":"exit, leave, take Out","words":[{"word":"出る","reading":"でる","meaning":"to leave / to exit"},{"word":"出口","reading":"でぐち","meaning":"exit"},{"word":"出す","reading":"だす","meaning":"to take out / mail"}],"radical":"凵 (box)","strokes":5,"mnemonic":"Two plant shoots bursting up and exiting from the ground.","allReadings":{"on":["シュツ","スイ"],"kun":["で.る","だ.す"]}},
  {"kanji":"入","meaning":"enter, insert","words":[{"word":"入る","reading":"はいる","meaning":"to enter"},{"word":"入口","reading":"いりぐち","meaning":"entrance"},{"word":"入れる","reading":"いれる","meaning":"to put in"}],"radical":"入 (enter)","strokes":2,"mnemonic":"An arrow pointing inward through an entranceway.","allReadings":{"on":["ニュウ"],"kun":["はい.る","い.れる"]}},
  {"kanji":"食","meaning":"eat, food","words":[{"word":"食べる","reading":"たべる","meaning":"to eat"},{"word":"食事","reading":"しょくじ","meaning":"meal"},{"word":"食べ物","reading":"たべもの","meaning":"food"}],"radical":"食 (food)","strokes":9,"mnemonic":"Gathering under a roof (亼) to eat good (良) food.","allReadings":{"on":["ショク"],"kun":["た.べる","く.う"]}},
  {"kanji":"飲","meaning":"drink","words":[{"word":"飲む","reading":"のむ","meaning":"to drink"},{"word":"飲み物","reading":"のみもの","meaning":"beverage"},{"word":"飲食店","reading":"いんしょくてん","meaning":"restaurant"}],"radical":"食 (food)","strokes":12,"mnemonic":"Opening your mouth wide (欠) to drink liquid nourishment (飠).","allReadings":{"on":["イン"],"kun":["の.む"]}},
  {"kanji":"見","meaning":"see, look, show","words":[{"word":"見る","reading":"みる","meaning":"to see / watch"},{"word":"見せる","reading":"みせる","meaning":"to show"},{"word":"意見","reading":"いけん","meaning":"opinion"}],"radical":"見 (see)","strokes":7,"mnemonic":"A giant observant eye (目) walking forward on two legs (儿).","allReadings":{"on":["ケン"],"kun":["み.る","み.える","み.せる"]}},
  {"kanji":"聞","meaning":"hear, listen, ask","words":[{"word":"聞く","reading":"きく","meaning":"to hear / listen / ask"},{"word":"聞こえる","reading":"きこえる","meaning":"to be audible"},{"word":"新聞","reading":"しんぶん","meaning":"newspaper"}],"radical":"耳 (ear)","strokes":14,"mnemonic":"Pressing your ear (耳) against the wooden door gates (門) to listen.","allReadings":{"on":["ブン","モン"],"kun":["き.く","き.こえる"]}},
  {"kanji":"読","meaning":"read","words":[{"word":"読む","reading":"よむ","meaning":"to read"},{"word":"読書","reading":"どくしょ","meaning":"reading books"}],"radical":"言 (word)","strokes":14,"mnemonic":"Reciting spoken words (言) from a book bought at market (売).","allReadings":{"on":["ドク","トク"],"kun":["よ.む"]}},
  {"kanji":"書","meaning":"write, book","words":[{"word":"書く","reading":"かく","meaning":"to write"},{"word":"辞書","reading":"じしょ","meaning":"dictionary"},{"word":"図書館","reading":"としょかん","meaning":"library"}],"radical":"曰 (say)","strokes":10,"mnemonic":"A hand wielding a calligraphy pen (聿) writing on parchment (日).","allReadings":{"on":["ショ"],"kun":["か.く"]}},
  {"kanji":"話","meaning":"speak, talk, story","words":[{"word":"話す","reading":"はなす","meaning":"to speak / talk"},{"word":"話","reading":"はなし","meaning":"story / conversation"},{"word":"電話","reading":"でんわ","meaning":"telephone"}],"radical":"言 (word)","strokes":13,"mnemonic":"Shaping words (言) with the movement of your tongue (舌).","allReadings":{"on":["ワ"],"kun":["はな.す","はなし"]}},
  {"kanji":"買","meaning":"buy","words":[{"word":"買う","reading":"かう","meaning":"to buy"},{"word":"買い物","reading":"かいもの","meaning":"shopping"},{"word":"売買","reading":"ばいばい","meaning":"buying and selling"}],"radical":"貝 (shell/money)","strokes":12,"mnemonic":"Bringing money shells (貝) to exchange for goods.","allReadings":{"on":["バイ"],"kun":["か.う"]}},
  {"kanji":"会","meaning":"meet, association","words":[{"word":"会う","reading":"あう","meaning":"to meet"},{"word":"会社","reading":"かいしゃ","meaning":"company"},{"word":"会話","reading":"かいわ","meaning":"conversation"}],"radical":"人 (person)","strokes":6,"mnemonic":"People congregating under a common roof to converse.","allReadings":{"on":["カイ","エ"],"kun":["あ.う"]}},
  {"kanji":"休","meaning":"rest, day Off","words":[{"word":"休む","reading":"やすむ","meaning":"to rest"},{"word":"休み","reading":"やすみ","meaning":"break / holiday"},{"word":"休日","reading":"きゅうじつ","meaning":"day off"}],"radical":"亻 (person)","strokes":6,"mnemonic":"A person (亻) relaxing comfortably against a tree (木).","allReadings":{"on":["キュウ"],"kun":["やす.む","やす.まる"]}},
  {"kanji":"言","meaning":"say, word","words":[{"word":"言う","reading":"いう","meaning":"to say"},{"word":"言葉","reading":"ことば","meaning":"word / language"},{"word":"方言","reading":"ほうげん","meaning":"dialect"}],"radical":"言 (word)","strokes":7,"mnemonic":"Vowels and speech waves flowing outward from an open mouth (口).","allReadings":{"on":["ゲン","ゴン"],"kun":["い.う","こと"]}},
  {"kanji":"立","meaning":"stand, establish","words":[{"word":"立つ","reading":"たつ","meaning":"to stand"},{"word":"国立","reading":"こくりつ","meaning":"national"},{"word":"立派","reading":"りっぱ","meaning":"splendid / fine"}],"radical":"立 (stand)","strokes":5,"mnemonic":"A person standing tall and upright on the earth.","allReadings":{"on":["リツ"],"kun":["た.つ","た.てる"]}},
  {"kanji":"本","meaning":"book, origin, main","words":[{"word":"本","reading":"ほん","meaning":"book"},{"word":"日本","reading":"にほん","meaning":"Japan"},{"word":"本当","reading":"ほんとう","meaning":"really / truth"}],"radical":"木 (tree)","strokes":5,"mnemonic":"A line marking the roots/origin of a tree, source of book paper.","allReadings":{"on":["ホン"],"kun":["もと"]}},
  {"kanji":"学","meaning":"study, learning, school","words":[{"word":"学生","reading":"がくせい","meaning":"student"},{"word":"大学","reading":"だいがく","meaning":"university"},{"word":"学校","reading":"がっこう","meaning":"school"}],"radical":"子 (child)","strokes":8,"mnemonic":"A child (子) under a roof acquiring enlightenment.","allReadings":{"on":["ガク"],"kun":["まな.ぶ"]}},
  {"kanji":"校","meaning":"school, exam","words":[{"word":"学校","reading":"がっこう","meaning":"school"},{"word":"高校","reading":"こうこう","meaning":"high school"},{"word":"小学校","reading":"しょうがっこう","meaning":"elementary school"}],"radical":"木 (tree)","strokes":10,"mnemonic":"A wooden hall (木) where students exchange (交) thoughts.","allReadings":{"on":["コウ"],"kun":[]}},
  {"kanji":"名","meaning":"name, reputation","words":[{"word":"名前","reading":"なまえ","meaning":"name"},{"word":"有名","reading":"ゆうめい","meaning":"famous"},{"word":"名刺","reading":"めいし","meaning":"business card"}],"radical":"口 (mouth)","strokes":6,"mnemonic":"Calling your name aloud (口) in the dim evening (夕).","allReadings":{"on":["メイ","ミョウ"],"kun":["な"]}},
  {"kanji":"語","meaning":"language, word, tell","words":[{"word":"日本語","reading":"にほんご","meaning":"Japanese language"},{"word":"英語","reading":"えいご","meaning":"English"},{"word":"単語","reading":"たんご","meaning":"vocabulary"}],"radical":"言 (word)","strokes":14,"mnemonic":"Words (言) spoken by the speaker (吾) to share language.","allReadings":{"on":["ゴ"],"kun":["かた.る"]}},
  {"kanji":"国","meaning":"country, nation","words":[{"word":"国","reading":"くに","meaning":"country"},{"word":"外国","reading":"がいこく","meaning":"foreign country"},{"word":"中国","reading":"ちゅうごく","meaning":"China"}],"radical":"囗 (border)","strokes":8,"mnemonic":"A precious jewel (玉) protected within sovereign borders (囗).","allReadings":{"on":["コク"],"kun":["くに"]}},
  {"kanji":"道","meaning":"road, way, street, path","words":[{"word":"道","reading":"みち","meaning":"road / way"},{"word":"水道","reading":"すいどう","meaning":"water service"},{"word":"茶道","reading":"さどう","meaning":"tea ceremony"}],"radical":"辶 (movement)","strokes":12,"mnemonic":"Marching forward (辶) keeping your head (首) on the true way.","allReadings":{"on":["ドウ","トウ"],"kun":["みち"]}},
  {"kanji":"駅","meaning":"train Station","words":[{"word":"駅","reading":"えき","meaning":"station"},{"word":"駅前","reading":"えきまえ","meaning":"in front of the station"},{"word":"駅員","reading":"えきいん","meaning":"station attendant"}],"radical":"馬 (horse)","strokes":14,"mnemonic":"Where travel horses (馬) were once changed at relay posts.","allReadings":{"on":["エキ"],"kun":[]}},
  {"kanji":"社","meaning":"company, shrine, society","words":[{"word":"会社","reading":"かいしゃ","meaning":"company"},{"word":"神社","reading":"じんじゃ","meaning":"Shinto shrine"},{"word":"社会","reading":"しゃかい","meaning":"society"}],"radical":"礻 (altar)","strokes":7,"mnemonic":"A communal altar (礻) raised upon sacred earth (土).","allReadings":{"on":["シャ"],"kun":["やしろ"]}},
  {"kanji":"店","meaning":"shop, store","words":[{"word":"店","reading":"みせ","meaning":"shop"},{"word":"店員","reading":"てんいん","meaning":"shop assistant"},{"word":"喫茶店","reading":"きっさてん","meaning":"coffee shop"}],"radical":"广 (building)","strokes":8,"mnemonic":"Goods placed for sale (占) inside a sheltered building (广).","allReadings":{"on":["テン"],"kun":["みせ"]}},
  {"kanji":"員","meaning":"member, employee","words":[{"word":"会社員","reading":"かいしゃいん","meaning":"company employee"},{"word":"店員","reading":"てんいん","meaning":"clerk"},{"word":"全員","reading":"ぜんいん","meaning":"everyone"}],"radical":"口 (mouth)","strokes":10,"mnemonic":"A mouth (口) earning shells / pay (貝) as an organization member.","allReadings":{"on":["イン"],"kun":[]}},
  {"kanji":"車","meaning":"car, vehicle, wheel","words":[{"word":"車","reading":"くるま","meaning":"car"},{"word":"電車","reading":"でんしゃ","meaning":"electric train"},{"word":"自動車","reading":"じどうしゃ","meaning":"automobile"}],"radical":"車 (cart)","strokes":7,"mnemonic":"A horse-drawn carriage or car viewed from above.","allReadings":{"on":["シャ"],"kun":["くるま"]}},
  {"kanji":"電","meaning":"electricity","words":[{"word":"電気","reading":"でんき","meaning":"electricity / light"},{"word":"電車","reading":"でんしゃ","meaning":"train"},{"word":"電話","reading":"でんわ","meaning":"telephone"}],"radical":"雨 (rain)","strokes":13,"mnemonic":"Storm clouds (雨) releasing lightning energy (申) from above.","allReadings":{"on":["デン"],"kun":[]}},
  {"kanji":"大","meaning":"big, large","words":[{"word":"大きい","reading":"おおきい","meaning":"big"},{"word":"大学","reading":"だいがく","meaning":"university"},{"word":"大変","reading":"たいへん","meaning":"very / difficult"}],"radical":"大 (big)","strokes":3,"mnemonic":"A person with arms and legs spread out wide to show greatness.","allReadings":{"on":["ダイ","タイ"],"kun":["おお","おお.きい"]}},
  {"kanji":"小","meaning":"small, little","words":[{"word":"小さい","reading":"ちいさい","meaning":"small"},{"word":"小学校","reading":"しょうがっこう","meaning":"elementary school"},{"word":"小川","reading":"おがわ","meaning":"stream"}],"radical":"小 (small)","strokes":3,"mnemonic":"A tiny drop split into even smaller specks.","allReadings":{"on":["ショウ"],"kun":["ちい.さい","こ-","お-"]}},
  {"kanji":"高","meaning":"tall, high, expensive","words":[{"word":"高い","reading":"たかい","meaning":"high / expensive"},{"word":"高校","reading":"こうこう","meaning":"high school"},{"word":"円高","reading":"えんだか","meaning":"strong yen"}],"radical":"高 (tall)","strokes":10,"mnemonic":"A multi-tiered castle tower with an elevated gate.","allReadings":{"on":["コウ"],"kun":["たか.い","たか.まる"]}},
  {"kanji":"安","meaning":"cheap, peaceful, safe","words":[{"word":"安い","reading":"やすい","meaning":"cheap"},{"word":"安心","reading":"あんしん","meaning":"peace of mind"},{"word":"安全","reading":"あんぜん","meaning":"safety"}],"radical":"女 (woman)","strokes":6,"mnemonic":"A woman (女) resting securely in tranquility under her roof (宀).","allReadings":{"on":["アン"],"kun":["やす.い"]}},
  {"kanji":"新","meaning":"new, fresh","words":[{"word":"新しい","reading":"あたらしい","meaning":"new"},{"word":"新聞","reading":"しんぶん","meaning":"newspaper"},{"word":"新幹線","reading":"しんかんせん","meaning":"Shinkansen"}],"radical":"斤 (axe)","strokes":13,"mnemonic":"Felling fresh new timber (木) in the forest using an axe (斤).","allReadings":{"on":["シン"],"kun":["あたら.しい","あら.た"]}},
  {"kanji":"古","meaning":"old, ancient","words":[{"word":"古い","reading":"ふるい","meaning":"old"},{"word":"中古","reading":"ちゅうこ","meaning":"secondhand"},{"word":"古代","reading":"こだい","meaning":"ancient times"}],"radical":"口 (mouth)","strokes":5,"mnemonic":"Legends told across ten (十) generations of mouths (口).","allReadings":{"on":["コ"],"kun":["ふる.い","ふる.す"]}},
  {"kanji":"長","meaning":"long, leader, senior","words":[{"word":"長い","reading":"ながい","meaning":"long"},{"word":"社長","reading":"しゃちょう","meaning":"company president"},{"word":"校長","reading":"こうちょう","meaning":"school principal"}],"radical":"長 (long)","strokes":8,"mnemonic":"An elder with long hair holding a leadership staff.","allReadings":{"on":["チョウ"],"kun":["なが.い"]}},
  {"kanji":"多","meaning":"many, much, frequent","words":[{"word":"多い","reading":"おおい","meaning":"many / much"},{"word":"多分","reading":"たぶん","meaning":"probably"},{"word":"多少","reading":"たしょう","meaning":"more or less"}],"radical":"夕 (evening)","strokes":6,"mnemonic":"Multiple crescent moons (夕) stacked, counting many nights.","allReadings":{"on":["タ"],"kun":["おお.い"]}},
  {"kanji":"少","meaning":"few, little","words":[{"word":"少し","reading":"すこし","meaning":"a little"},{"word":"少ない","reading":"すくない","meaning":"few"},{"word":"少年","reading":"しょうねん","meaning":"boy / youth"}],"radical":"小 (small)","strokes":4,"mnemonic":"Small (小) with a slice cut off, leaving very few remaining.","allReadings":{"on":["ショウ"],"kun":["すく.ない","すこ.し"]}}
];

export const STARTER_FOLDER = "Japanese";
export const STARTER_DECK = "JLPT N5 Kanji";

/**
 * Loads the complete JLPT N5 Kanji deck into IndexedDB.
 * Safe and idempotent: Won't create duplicate cards if they already exist.
 * 
 * @param {Object} [options]
 * @param {boolean} [options.notify=true]
 * @returns {Promise<number>} Number of cards inserted
 */

/**
 * Builds a single FSRS-ready card object from a structured JLPT N5 Kanji entry.
 * Keeps front/back/description populated for search, browser, analytics, and sync compatibility.
 */
export function buildN5KanjiCardRecord(item, now = Date.now()) {
  const wordsHtml = (item.words || [])
    .map(w => `• ${w.word} (${w.reading}) — ${w.meaning}`)
    .join("<br>");
  const description = [
    `<strong>Radical:</strong> ${item.radical} • ${item.strokes} ${item.strokes === 1 ? "stroke" : "strokes"}`,
    `<strong>Mnemonic:</strong> ${item.mnemonic}`,
    wordsHtml ? `<br><strong>Examples:</strong><br>${wordsHtml}` : ""
  ].filter(Boolean).join("<br>");

  return {
    id: `preset-jlpt-n5-${item.kanji.codePointAt(0).toString(16)}`,
    front: item.kanji,
    sub: undefined,
    back: item.meaning,
    description,
    kanji: item.kanji,
    meaning: item.meaning,
    words: item.words.map(w => ({ ...w })),
    radical: item.radical,
    strokes: item.strokes,
    mnemonic: item.mnemonic,
    allReadings: {
      on: [...(item.allReadings?.on || [])],
      kun: [...(item.allReadings?.kun || [])]
    },
    folder: STARTER_FOLDER,
    deck: STARTER_DECK,
    fsrs_stats: createDefaultFSRSStats(),
    last_modified: now
  };
}

export async function loadN5KanjiDeck({ notify = true } = {}) {
  try {
    const existingCards = await db.getCards();
    const existingKanjiFronts = new Set(
      existingCards
        .filter(c => !c.deleted && (c.folder || "").trim().toLowerCase() === STARTER_FOLDER.toLowerCase())
        .map(c => (c.front || "").trim())
    );

    const now = Date.now();
    const newCards = [];

    for (const item of JLPT_N5_KANJI_DECK) {
      if (!existingKanjiFronts.has(item.kanji.trim())) {
        newCards.push(buildN5KanjiCardRecord(item, now));
      }
    }

    if (newCards.length > 0) {
      await db.saveCards(newCards);
    }

    await loadCardsFromDB();
    setActiveDeckSelection(`deck:${STARTER_FOLDER} / ${STARTER_DECK}`);

    if (notify) {
      if (newCards.length > 0) {
        showToast(`Loaded ${newCards.length} JLPT N5 Kanji cards!`, "success");
      } else {
        showToast(`JLPT N5 Kanji deck is already up to date (${JLPT_N5_KANJI_DECK.length} cards)`, "info");
      }
    }

    return newCards.length;
  } catch (err) {
    console.error("Failed to load JLPT N5 Kanji deck:", err);
    if (notify) showToast("Failed to load JLPT N5 Kanji deck", "error");
    throw err;
  }
}

/**
 * Builds a single FSRS-ready card for a Nihongo Shoho vocabulary entry.
 * Front contains strictly the target Japanese word (no kana spoiler).
 */
function buildShohoCard(lesson, word, index, now) {
  const paddedLesson = String(lesson.lesson).padStart(2, "0");
  const hasKanji = word.front && word.reading && word.front !== word.reading && /[\u4e00-\u9fff]/.test(word.front);
  const jpWithFurigana = hasKanji
    ? `<ruby>${word.front}<rt>${word.reading}</rt></ruby>`
    : (word.reading || word.front);
  const cleanNote = word.note && !/^In book:/i.test(word.note.trim()) ? word.note.trim() : "";
  const exampleLine = word.example
    ? `<strong>Example:</strong> ${word.example.jp}<br>${word.example.reading}<br><em>${word.example.en}</em>`
    : "";
  const description = [cleanNote, exampleLine].filter(Boolean).join("<br><br>");

  return {
    id: `preset-ns-l${paddedLesson}-${index + 1}`,
    front: word.front,
    sub: undefined,
    back: `${word.meaning}<br>${jpWithFurigana}`,
    description,
    folder: NIHONGO_SHOHO_FOLDER,
    deck: lesson.deckName,
    suspended: true,
    fsrs_stats: createDefaultFSRSStats(),
    last_modified: now
  };
}

/**
 * Loads a single Nihongo Shoho lesson set into IndexedDB (idempotent).
 * @param {number} lessonNumber 1–34
 * @param {Object} [options]
 * @param {'all'|'core'} [options.priority='all']
 * @param {boolean} [options.notify=true]
 * @returns {Promise<number>} Number of new cards inserted
 */
export async function loadNihongoShohoLesson(lessonNumber, { priority = "all", notify = true } = {}) {
  const lesson = NIHONGO_SHOHO_LESSONS.find(item => item.lesson === Number(lessonNumber));
  if (!lesson) throw new Error(`Nihongo Shoho lesson ${lessonNumber} not found.`);

  const selected = priority === "core"
    ? lesson.words.filter(word => word.priority === "core")
    : lesson.words;

  const existingCards = await db.getCards();
  const existingIds = new Set(existingCards.filter(c => !c.deleted).map(c => c.id));
  const now = Date.now();
  const newCards = [];

  selected.forEach((word, index) => {
    const card = buildShohoCard(lesson, word, index, now);
    if (!existingIds.has(card.id)) newCards.push(card);
  });

  if (newCards.length > 0) {
    await db.saveCards(newCards);
  }

  await loadCardsFromDB();
  setActiveDeckSelection(`deck:${NIHONGO_SHOHO_FOLDER} / ${lesson.deckName}`);

  if (notify) {
    if (newCards.length > 0) {
      showToast(`Loaded ${newCards.length} cards for ${lesson.deckName}`, "success");
    } else {
      showToast(`${lesson.deckName} is already loaded`, "info");
    }
  }

  return newCards.length;
}

/**
 * Loads all 34 audited Nihongo Shoho lessons into IndexedDB (idempotent).
 * @param {Object} [options]
 * @param {'all'|'core'} [options.priority='all']
 * @param {boolean} [options.notify=true]
 * @returns {Promise<number>} Number of new cards inserted
 */
export async function loadAllNihongoShohoLessons({ priority = "all", notify = true } = {}) {
  const existingCards = await db.getCards();
  const existingIds = new Set(existingCards.filter(c => !c.deleted).map(c => c.id));
  const now = Date.now();
  const newCards = [];

  for (const lesson of NIHONGO_SHOHO_LESSONS) {
    const selected = priority === "core"
      ? lesson.words.filter(word => word.priority === "core")
      : lesson.words;

    selected.forEach((word, index) => {
      const card = buildShohoCard(lesson, word, index, now);
      if (!existingIds.has(card.id)) newCards.push(card);
    });
  }

  if (newCards.length > 0) {
    await db.saveCards(newCards);
  }

  await loadCardsFromDB();
  setActiveDeckSelection(`folder:${NIHONGO_SHOHO_FOLDER}`);

  if (notify) {
    const scopeLabel = priority === "core" ? "core " : "";
    if (newCards.length > 0) {
      showToast(`Loaded ${newCards.length} ${scopeLabel}Nihongo Shoho cards across 34 lessons!`, "success");
    } else {
      showToast(`Nihongo Shoho (${scopeLabel}Lessons 1–34) is already up to date`, "info");
    }
  }

  return newCards.length;
}

function buildEssentialsCard(deck, item, now) {
  const isCloze = Boolean(item.answer);
  if (isCloze) {
    return {
      id: `preset-ess-${item.id}`,
      front: item.front,
      sub: item.sub || undefined,
      back: item.answer,
      description: item.note || "",
      folder: ESSENTIALS_FOLDER,
      deck: deck.deckName,
      suspended: true,
      fsrs_stats: createDefaultFSRSStats(),
      last_modified: now
    };
  }

  const hasKanji = item.front && item.reading && item.front !== item.reading && /[\u4e00-\u9fff]/.test(item.front);
  const jpWithFurigana = hasKanji
    ? `<ruby>${item.front}<rt>${item.reading}</rt></ruby>`
    : (item.reading || item.front);

  return {
    id: `preset-ess-${item.id}`,
    front: item.front,
    sub: undefined,
    back: `${item.meaning}<br>${jpWithFurigana}`,
    description: item.note || "",
    folder: ESSENTIALS_FOLDER,
    deck: deck.deckName,
    suspended: true,
    fsrs_stats: createDefaultFSRSStats(),
    last_modified: now
  };
}

/**
 * Loads all curated Essentials decks into IndexedDB (idempotent).
 */
export async function loadEssentialsDecks({ notify = true } = {}) {
  const existingCards = await db.getCards();
  const existingIds = new Set(existingCards.filter(c => !c.deleted).map(c => c.id));
  const now = Date.now();
  const newCards = [];

  for (const deck of ESSENTIALS_DECKS) {
    for (const item of deck.cards) {
      const card = buildEssentialsCard(deck, item, now);
      if (!existingIds.has(card.id)) newCards.push(card);
    }
  }

  if (newCards.length > 0) {
    await db.saveCards(newCards);
  }

  await loadCardsFromDB();
  setActiveDeckSelection(`folder:${ESSENTIALS_FOLDER}`);

  if (notify) {
    if (newCards.length > 0) {
      showToast(`Loaded ${newCards.length} Essentials cards across ${ESSENTIALS_DECKS.length} decks`, "success");
    } else {
      showToast("Essentials decks are already up to date", "info");
    }
  }

  return newCards.length;
}

/**
 * Check on startup and seed default starter decks once (N5 Kanji on empty DB,
 * plus Nihongo Shoho Lessons 1–34 and Essentials for both new and existing installs).
 */
export async function checkAndSeedStarterDecks() {
  const now = Date.now();
  const n5Cards = JLPT_N5_KANJI_DECK.map(item => buildN5KanjiCardRecord(item, now));
  const shohoCards = [];
  for (const lesson of NIHONGO_SHOHO_LESSONS) {
    lesson.words.forEach((word, index) => {
      shohoCards.push(buildShohoCard(lesson, word, index, now));
    });
  }
  const essentialsCards = [];
  for (const deck of ESSENTIALS_DECKS) {
    for (const item of deck.cards) {
      essentialsCards.push(buildEssentialsCard(deck, item, now));
    }
  }

  const seededN5 = await db.seedStarterOnce(n5Cards);
  const seededShoho = await db.seedCollectionOnce("nihongo-shoho-seeded-v1", shohoCards);
  const seededEssentials = await db.seedCollectionOnce("essentials-seeded-v1", essentialsCards);

  // Keep unreviewed Nihongo Shoho cards in Practice Mode and sync card descriptions
  // to the latest restrained notes/examples without resetting user progress.
  const n5ById = new Map(n5Cards.map(c => [c.id, c]));
  const shohoById = new Map(shohoCards.map(c => [c.id, c]));
  const existing = await db.getCards();
  const toUpdate = [];
  for (const card of existing) {
    if (card.deleted || !card.id.startsWith("preset-jlpt-n5-")) continue;
    const latest = n5ById.get(card.id);
    if (!latest) continue;
    const needsKanjiMigration =
      !Array.isArray(card.words) ||
      !card.allReadings ||
      card.back !== latest.back ||
      card.meaning !== latest.meaning ||
      JSON.stringify(card.words) !== JSON.stringify(latest.words);
    if (needsKanjiMigration) {
      toUpdate.push({
        ...card,
        front: latest.front,
        back: latest.back,
        description: latest.description,
        kanji: latest.kanji,
        meaning: latest.meaning,
        words: latest.words,
        radical: latest.radical,
        strokes: latest.strokes,
        mnemonic: latest.mnemonic,
        allReadings: latest.allReadings,
        last_modified: now
      });
    }
  }
  for (const card of existing) {
    if (card.deleted || !card.id.startsWith("preset-ns-")) continue;
    const latest = shohoById.get(card.id);
    const shouldPause = !card.suspended && !card.fsrs_stats?.repetitions && !card.fsrs_stats?.last_review;
    const needsDescSync = latest && (card.description || "") !== (latest.description || "");
    const needsBackSync = latest && (card.back || "") !== (latest.back || "");
    if (shouldPause || needsDescSync || needsBackSync) {
      toUpdate.push({
        ...card,
        ...(shouldPause ? { suspended: true } : {}),
        ...(needsDescSync ? { description: latest.description } : {}),
        ...(needsBackSync ? { back: latest.back } : {}),
        ...((needsDescSync || needsBackSync) ? { last_modified: now } : {})
      });
    }
  }
  if (toUpdate.length > 0) {
    await db.saveCards(toUpdate);
  }

  if (seededN5 || seededShoho || seededEssentials || toUpdate.length > 0) {
    await loadCardsFromDB();
    if (seededN5) {
      setActiveDeckSelection(`deck:${STARTER_FOLDER} / ${STARTER_DECK}`);
      showToast(`Preloaded ${seededN5} N5 Kanji + ${seededShoho} Nihongo Shoho + ${seededEssentials} Essentials cards`, "success");
    } else if (seededShoho) {
      showToast(`Added ${seededShoho} Nihongo Shoho cards to Library — learn in Practice mode first!`, "success");
    } else if (seededEssentials) {
      showToast(`Added ${seededEssentials} Essentials drill cards to Library`, "success");
    }
  }
}
