import { existsSync, mkdirSync, writeFileSync } from "fs";
import { join } from "path";
import type { KanaEntry, KanaGroup, KanaModifier, KanaType } from "../src/lib/types";

interface RawCell {
  c: string | null;
  r: string | null;
  note_id?: string;
  note_en?: string;
  formula?: string;
  baseChar?: string;
}

interface RawRow {
  row: string;
  group: KanaGroup;
  modifier?: KanaModifier;
  baseRow?: string;
  cells: RawCell[];
}

const SVG_DIR = join(process.cwd(), "public", "svg", "kanji");

function toSvgFilename(char: string): string | undefined {
  if ([...char].length !== 1) return undefined;
  const codePoint = char.codePointAt(0);
  if (codePoint === undefined) return undefined;
  const filename = `${codePoint.toString(16).padStart(5, "0")}.svg`;
  return existsSync(join(SVG_DIR, filename)) ? filename : undefined;
}

const HIRAGANA_ROWS: RawRow[] = [
  // Gojūon (46)
  {
    row: "a",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "あ", r: "a" }, { c: "い", r: "i" }, { c: "う", r: "u" }, { c: "え", r: "e" }, { c: "お", r: "o" },
    ],
  },
  {
    row: "k",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "か", r: "ka" }, { c: "き", r: "ki" }, { c: "く", r: "ku" }, { c: "け", r: "ke" }, { c: "こ", r: "ko" },
    ],
  },
  {
    row: "s",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "さ", r: "sa" }, { c: "し", r: "shi" }, { c: "す", r: "su" }, { c: "せ", r: "se" }, { c: "そ", r: "so" },
    ],
  },
  {
    row: "t",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "た", r: "ta" }, { c: "ち", r: "chi" }, { c: "つ", r: "tsu" }, { c: "て", r: "te" }, { c: "と", r: "to" },
    ],
  },
  {
    row: "n",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "な", r: "na" }, { c: "に", r: "ni" }, { c: "ぬ", r: "nu" }, { c: "ね", r: "ne" }, { c: "の", r: "no" },
    ],
  },
  {
    row: "h",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "は", r: "ha", note_id: "Saat menjadi partikel penanda topik, dibaca \"wa\".", note_en: "Pronounced \"wa\" when used as the topic particle." },
      { c: "ひ", r: "hi" },
      { c: "ふ", r: "fu" },
      { c: "へ", r: "he", note_id: "Saat menjadi partikel arah tujuan, dibaca \"e\".", note_en: "Pronounced \"e\" when used as the direction particle." },
      { c: "ほ", r: "ho" },
    ],
  },
  {
    row: "m",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "ま", r: "ma" }, { c: "み", r: "mi" }, { c: "む", r: "mu" }, { c: "め", r: "me" }, { c: "も", r: "mo" },
    ],
  },
  {
    row: "y",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "や", r: "ya" }, { c: null, r: null }, { c: "ゆ", r: "yu" }, { c: null, r: null }, { c: "よ", r: "yo" },
    ],
  },
  {
    row: "r",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "ら", r: "ra" }, { c: "り", r: "ri" }, { c: "る", r: "ru" }, { c: "れ", r: "re" }, { c: "ろ", r: "ro" },
    ],
  },
  {
    row: "w",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "わ", r: "wa" },
      { c: null, r: null },
      { c: null, r: null },
      { c: null, r: null },
      { c: "を", r: "wo", note_id: "Umumnya dipakai sebagai partikel objek dan dibaca \"o\".", note_en: "Mainly used as the object particle and pronounced \"o\"." },
    ],
  },
  {
    row: "nn",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "ん", r: "n" }, { c: null, r: null }, { c: null, r: null }, { c: null, r: null }, { c: null, r: null },
    ],
  },

  // Dakuten & Handakuten (25)
  {
    row: "g",
    group: "dakuten",
    modifier: "dakuten",
    baseRow: "k",
    cells: [
      { c: "が", r: "ga" }, { c: "ぎ", r: "gi" }, { c: "ぐ", r: "gu" }, { c: "げ", r: "ge" }, { c: "ご", r: "go" },
    ],
  },
  {
    row: "z",
    group: "dakuten",
    modifier: "dakuten",
    baseRow: "s",
    cells: [
      { c: "ざ", r: "za" }, { c: "じ", r: "ji" }, { c: "ず", r: "zu" }, { c: "ぜ", r: "ze" }, { c: "ぞ", r: "zo" },
    ],
  },
  {
    row: "d",
    group: "dakuten",
    modifier: "dakuten",
    baseRow: "t",
    cells: [
      { c: "だ", r: "da" },
      { c: "ぢ", r: "ji", note_id: "Ditulis \"di\" di keyboard. Bunyinya mirip \"ji\" (じ), umumnya muncul dalam kata gabungan.", note_en: "Typed \"di\" on keyboards. Pronounced like \"ji\" (じ), mostly used in compound words." },
      { c: "づ", r: "zu", note_id: "Ditulis \"du\" di keyboard. Bunyinya mirip \"zu\" (ず), umumnya muncul dalam kata gabungan.", note_en: "Typed \"du\" on keyboards. Pronounced like \"zu\" (ず), mostly used in compound words." },
      { c: "で", r: "de" },
      { c: "ど", r: "do" },
    ],
  },
  {
    row: "b",
    group: "dakuten",
    modifier: "dakuten",
    baseRow: "h",
    cells: [
      { c: "ば", r: "ba" }, { c: "び", r: "bi" }, { c: "ぶ", r: "bu" }, { c: "べ", r: "be" }, { c: "ぼ", r: "bo" },
    ],
  },
  {
    row: "p",
    group: "dakuten",
    modifier: "handakuten",
    baseRow: "h",
    cells: [
      { c: "ぱ", r: "pa" }, { c: "ぴ", r: "pi" }, { c: "ぷ", r: "pu" }, { c: "ぺ", r: "pe" }, { c: "ぽ", r: "po" },
    ],
  },

  // Yōon (33)
  {
    row: "ky",
    group: "yoon",
    cells: [
      { c: "きゃ", r: "kya", baseChar: "き", formula: "き + ゃ" },
      { c: "きゅ", r: "kyu", baseChar: "き", formula: "き + ゅ" },
      { c: "きょ", r: "kyo", baseChar: "き", formula: "き + ょ" },
    ],
  },
  {
    row: "sh",
    group: "yoon",
    cells: [
      { c: "しゃ", r: "sha", baseChar: "し", formula: "し + ゃ" },
      { c: "しゅ", r: "shu", baseChar: "し", formula: "し + ゅ" },
      { c: "しょ", r: "sho", baseChar: "し", formula: "し + ょ" },
    ],
  },
  {
    row: "ch",
    group: "yoon",
    cells: [
      { c: "ちゃ", r: "cha", baseChar: "ち", formula: "ち + ゃ" },
      { c: "ちゅ", r: "chu", baseChar: "ち", formula: "ち + ゅ" },
      { c: "ちょ", r: "cho", baseChar: "ち", formula: "ち + ょ" },
    ],
  },
  {
    row: "ny",
    group: "yoon",
    cells: [
      { c: "にゃ", r: "nya", baseChar: "に", formula: "に + ゃ" },
      { c: "にゅ", r: "nyu", baseChar: "に", formula: "に + ゅ" },
      { c: "にょ", r: "nyo", baseChar: "に", formula: "に + ょ" },
    ],
  },
  {
    row: "hy",
    group: "yoon",
    cells: [
      { c: "ひゃ", r: "hya", baseChar: "ひ", formula: "ひ + ゃ" },
      { c: "ひゅ", r: "hyu", baseChar: "ひ", formula: "ひ + ゅ" },
      { c: "ひょ", r: "hyo", baseChar: "ひ", formula: "ひ + ょ" },
    ],
  },
  {
    row: "my",
    group: "yoon",
    cells: [
      { c: "みゃ", r: "mya", baseChar: "み", formula: "み + ゃ" },
      { c: "みゅ", r: "myu", baseChar: "み", formula: "み + ゅ" },
      { c: "みょ", r: "myo", baseChar: "み", formula: "み + ょ" },
    ],
  },
  {
    row: "ry",
    group: "yoon",
    cells: [
      { c: "りゃ", r: "rya", baseChar: "り", formula: "り + ゃ" },
      { c: "りゅ", r: "ryu", baseChar: "り", formula: "り + ゅ" },
      { c: "りょ", r: "ryo", baseChar: "り", formula: "り + ょ" },
    ],
  },
  {
    row: "gy",
    group: "yoon",
    modifier: "dakuten",
    cells: [
      { c: "ぎゃ", r: "gya", baseChar: "ぎ", formula: "ぎ + ゃ" },
      { c: "ぎゅ", r: "gyu", baseChar: "ぎ", formula: "ぎ + ゅ" },
      { c: "ぎょ", r: "gyo", baseChar: "ぎ", formula: "ぎ + ょ" },
    ],
  },
  {
    row: "j",
    group: "yoon",
    modifier: "dakuten",
    cells: [
      { c: "じゃ", r: "ja", baseChar: "じ", formula: "じ + ゃ" },
      { c: "じゅ", r: "ju", baseChar: "じ", formula: "じ + ゅ" },
      { c: "じょ", r: "jo", baseChar: "じ", formula: "じ + ょ" },
    ],
  },
  {
    row: "by",
    group: "yoon",
    modifier: "dakuten",
    cells: [
      { c: "びゃ", r: "bya", baseChar: "び", formula: "び + ゃ" },
      { c: "びゅ", r: "byu", baseChar: "び", formula: "び + ゅ" },
      { c: "びょ", r: "byo", baseChar: "び", formula: "び + ょ" },
    ],
  },
  {
    row: "py",
    group: "yoon",
    modifier: "handakuten",
    cells: [
      { c: "ぴゃ", r: "pya", baseChar: "ぴ", formula: "ぴ + ゃ" },
      { c: "ぴゅ", r: "pyu", baseChar: "ぴ", formula: "ぴ + ゅ" },
      { c: "ぴょ", r: "pyo", baseChar: "ぴ", formula: "ぴ + ょ" },
    ],
  },
];

const KATAKANA_ROWS: RawRow[] = [
  // Gojūon (46)
  {
    row: "a",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "ア", r: "a" }, { c: "イ", r: "i" }, { c: "ウ", r: "u" }, { c: "エ", r: "e" }, { c: "オ", r: "o" },
    ],
  },
  {
    row: "k",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "カ", r: "ka" }, { c: "キ", r: "ki" }, { c: "ク", r: "ku" }, { c: "ケ", r: "ke" }, { c: "コ", r: "ko" },
    ],
  },
  {
    row: "s",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "サ", r: "sa" }, { c: "シ", r: "shi" }, { c: "ス", r: "su" }, { c: "セ", r: "se" }, { c: "ソ", r: "so" },
    ],
  },
  {
    row: "t",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "タ", r: "ta" }, { c: "チ", r: "chi" }, { c: "ツ", r: "tsu" }, { c: "テ", r: "te" }, { c: "ト", r: "to" },
    ],
  },
  {
    row: "n",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "ナ", r: "na" }, { c: "ニ", r: "ni" }, { c: "ヌ", r: "nu" }, { c: "ネ", r: "ne" }, { c: "ノ", r: "no" },
    ],
  },
  {
    row: "h",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "ハ", r: "ha" }, { c: "ヒ", r: "hi" }, { c: "フ", r: "fu" }, { c: "ヘ", r: "he" }, { c: "ホ", r: "ho" },
    ],
  },
  {
    row: "m",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "マ", r: "ma" }, { c: "ミ", r: "mi" }, { c: "ム", r: "mu" }, { c: "メ", r: "me" }, { c: "モ", r: "mo" },
    ],
  },
  {
    row: "y",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "ヤ", r: "ya" }, { c: null, r: null }, { c: "ユ", r: "yu" }, { c: null, r: null }, { c: "ヨ", r: "yo" },
    ],
  },
  {
    row: "r",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "ラ", r: "ra" }, { c: "リ", r: "ri" }, { c: "ル", r: "ru" }, { c: "レ", r: "re" }, { c: "ロ", r: "ro" },
    ],
  },
  {
    row: "w",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "ワ", r: "wa" },
      { c: null, r: null },
      { c: null, r: null },
      { c: null, r: null },
      { c: "ヲ", r: "wo", note_id: "Biasanya dibaca \"o\".", note_en: "Usually pronounced \"o\"." },
    ],
  },
  {
    row: "nn",
    group: "gojuon",
    modifier: "base",
    cells: [
      { c: "ン", r: "n" }, { c: null, r: null }, { c: null, r: null }, { c: null, r: null }, { c: null, r: null },
    ],
  },

  // Dakuten & Handakuten (25)
  {
    row: "g",
    group: "dakuten",
    modifier: "dakuten",
    baseRow: "k",
    cells: [
      { c: "ガ", r: "ga" }, { c: "ギ", r: "gi" }, { c: "グ", r: "gu" }, { c: "ゲ", r: "ge" }, { c: "ゴ", r: "go" },
    ],
  },
  {
    row: "z",
    group: "dakuten",
    modifier: "dakuten",
    baseRow: "s",
    cells: [
      { c: "ザ", r: "za" }, { c: "ジ", r: "ji" }, { c: "ズ", r: "zu" }, { c: "ゼ", r: "ze" }, { c: "ゾ", r: "zo" },
    ],
  },
  {
    row: "d",
    group: "dakuten",
    modifier: "dakuten",
    baseRow: "t",
    cells: [
      { c: "ダ", r: "da" },
      { c: "ヂ", r: "ji", note_id: "Ditulis \"di\" di keyboard. Bunyinya mirip \"ji\" (ジ).", note_en: "Typed \"di\" on keyboards. Pronounced like \"ji\" (ジ)." },
      { c: "ヅ", r: "zu", note_id: "Ditulis \"du\" di keyboard. Bunyinya mirip \"zu\" (ズ).", note_en: "Typed \"du\" on keyboards. Pronounced like \"zu\" (ズ)." },
      { c: "デ", r: "de" },
      { c: "ド", r: "do" },
    ],
  },
  {
    row: "b",
    group: "dakuten",
    modifier: "dakuten",
    baseRow: "h",
    cells: [
      { c: "バ", r: "ba" }, { c: "ビ", r: "bi" }, { c: "ブ", r: "bu" }, { c: "ベ", r: "be" }, { c: "ボ", r: "bo" },
    ],
  },
  {
    row: "p",
    group: "dakuten",
    modifier: "handakuten",
    baseRow: "h",
    cells: [
      { c: "パ", r: "pa" }, { c: "ピ", r: "pi" }, { c: "プ", r: "pu" }, { c: "ペ", r: "pe" }, { c: "ポ", r: "po" },
    ],
  },

  // Yōon (33)
  {
    row: "ky",
    group: "yoon",
    cells: [
      { c: "キャ", r: "kya", baseChar: "キ", formula: "キ + ャ" },
      { c: "キュ", r: "kyu", baseChar: "キ", formula: "キ + ュ" },
      { c: "キョ", r: "kyo", baseChar: "キ", formula: "キ + ョ" },
    ],
  },
  {
    row: "sh",
    group: "yoon",
    cells: [
      { c: "シャ", r: "sha", baseChar: "シ", formula: "シ + ャ" },
      { c: "シュ", r: "shu", baseChar: "シ", formula: "シ + ュ" },
      { c: "ショ", r: "sho", baseChar: "シ", formula: "シ + ョ" },
    ],
  },
  {
    row: "ch",
    group: "yoon",
    cells: [
      { c: "チャ", r: "cha", baseChar: "チ", formula: "チ + ャ" },
      { c: "チュ", r: "chu", baseChar: "チ", formula: "チ + ュ" },
      { c: "チョ", r: "cho", baseChar: "チ", formula: "チ + ョ" },
    ],
  },
  {
    row: "ny",
    group: "yoon",
    cells: [
      { c: "ニャ", r: "nya", baseChar: "ニ", formula: "ニ + ャ" },
      { c: "ニュ", r: "nyu", baseChar: "ニ", formula: "ニ + ュ" },
      { c: "ニョ", r: "nyo", baseChar: "ニ", formula: "ニ + ョ" },
    ],
  },
  {
    row: "hy",
    group: "yoon",
    cells: [
      { c: "ヒャ", r: "hya", baseChar: "ヒ", formula: "ヒ + ャ" },
      { c: "ヒュ", r: "hyu", baseChar: "ヒ", formula: "ヒ + ュ" },
      { c: "ヒョ", r: "hyo", baseChar: "ヒ", formula: "ヒ + ョ" },
    ],
  },
  {
    row: "my",
    group: "yoon",
    cells: [
      { c: "ミャ", r: "mya", baseChar: "ミ", formula: "ミ + ャ" },
      { c: "ミュ", r: "myu", baseChar: "ミ", formula: "ミ + ュ" },
      { c: "ミョ", r: "myo", baseChar: "ミ", formula: "ミ + ョ" },
    ],
  },
  {
    row: "ry",
    group: "yoon",
    cells: [
      { c: "リャ", r: "rya", baseChar: "リ", formula: "リ + ャ" },
      { c: "リュ", r: "ryu", baseChar: "リ", formula: "リ + ュ" },
      { c: "リョ", r: "ryo", baseChar: "リ", formula: "リ + ョ" },
    ],
  },
  {
    row: "gy",
    group: "yoon",
    modifier: "dakuten",
    cells: [
      { c: "ギャ", r: "gya", baseChar: "ギ", formula: "ギ + ャ" },
      { c: "ギュ", r: "gyu", baseChar: "ギ", formula: "ギ + ュ" },
      { c: "ギョ", r: "gyo", baseChar: "ギ", formula: "ギ + ョ" },
    ],
  },
  {
    row: "j",
    group: "yoon",
    modifier: "dakuten",
    cells: [
      { c: "ジャ", r: "ja", baseChar: "ジ", formula: "ジ + ャ" },
      { c: "ジュ", r: "ju", baseChar: "ジ", formula: "ジ + ュ" },
      { c: "ジョ", r: "jo", baseChar: "ジ", formula: "ジ + ョ" },
    ],
  },
  {
    row: "by",
    group: "yoon",
    modifier: "dakuten",
    cells: [
      { c: "ビャ", r: "bya", baseChar: "ビ", formula: "ビ + ャ" },
      { c: "ビュ", r: "byu", baseChar: "ビ", formula: "ビ + ュ" },
      { c: "ビョ", r: "byo", baseChar: "ビ", formula: "ビ + ョ" },
    ],
  },
  {
    row: "py",
    group: "yoon",
    modifier: "handakuten",
    cells: [
      { c: "ピャ", r: "pya", baseChar: "ピ", formula: "ピ + ャ" },
      { c: "ピュ", r: "pyu", baseChar: "ピ", formula: "ピ + ュ" },
      { c: "ピョ", r: "pyo", baseChar: "ピ", formula: "ピ + ョ" },
    ],
  },

  // Extended Katakana — foreign loanword sounds (29)
  {
    row: "v_ext",
    group: "extended",
    modifier: "dakuten",
    cells: [
      { c: "ヴァ", r: "va", baseChar: "ヴ", formula: "ヴ + ァ", note_id: "Bunyi V untuk kata serapan asing (contoh: ヴァイオリン).", note_en: "V sound for loanwords (e.g. ヴァイオリン, violin)." },
      { c: "ヴィ", r: "vi", baseChar: "ヴ", formula: "ヴ + ィ", note_id: "Bunyi V untuk kata serapan asing (contoh: ヴィラ).", note_en: "V sound for loanwords (e.g. ヴィラ, villa)." },
      { c: "ヴ", r: "vu", baseChar: "ウ", formula: "ウ + ゛", note_id: "Huruf ウ ditambah tenten (゛) untuk bunyi \"vu\".", note_en: "ウ with tenten (゛) representing the \"vu\" sound." },
      { c: "ヴェ", r: "ve", baseChar: "ヴ", formula: "ヴ + ェ" },
      { c: "ヴォ", r: "vo", baseChar: "ヴ", formula: "ヴ + ォ" },
    ],
  },
  {
    row: "f_ext",
    group: "extended",
    cells: [
      { c: "ファ", r: "fa", baseChar: "フ", formula: "フ + ァ" },
      { c: "フィ", r: "fi", baseChar: "フ", formula: "フ + ィ" },
      { c: null, r: null },
      { c: "フェ", r: "fe", baseChar: "フ", formula: "フ + ェ" },
      { c: "フォ", r: "fo", baseChar: "フ", formula: "フ + ォ" },
    ],
  },
  {
    row: "ts_ext",
    group: "extended",
    cells: [
      { c: "ツァ", r: "tsa", baseChar: "ツ", formula: "ツ + ァ" },
      { c: "ツィ", r: "tsi", baseChar: "ツ", formula: "ツ + ィ" },
      { c: null, r: null },
      { c: "ツェ", r: "tse", baseChar: "ツ", formula: "ツ + ェ" },
      { c: "ツォ", r: "tso", baseChar: "ツ", formula: "ツ + ォ" },
    ],
  },
  {
    row: "w_ext",
    group: "extended",
    cells: [
      { c: null, r: null },
      { c: "ウィ", r: "wi", baseChar: "ウ", formula: "ウ + ィ" },
      { c: null, r: null },
      { c: "ウェ", r: "we", baseChar: "ウ", formula: "ウ + ェ" },
      { c: "ウォ", r: "wo", baseChar: "ウ", formula: "ウ + ォ" },
    ],
  },
  {
    row: "td_ext",
    group: "extended",
    cells: [
      { c: "ティ", r: "ti", baseChar: "テ", formula: "テ + ィ", note_id: "Contoh: パーティー (pesta / party).", note_en: "Example: パーティー (party)." },
      { c: "トゥ", r: "tu", baseChar: "ト", formula: "ト + ゥ" },
      { c: "ディ", r: "di", baseChar: "デ", formula: "デ + ィ", note_id: "Contoh: ディズニー (Disney).", note_en: "Example: ディズニー (Disney)." },
      { c: "ドゥ", r: "du", baseChar: "ド", formula: "ド + ゥ" },
      { c: "イェ", r: "ye", baseChar: "イ", formula: "イ + ェ" },
    ],
  },
  {
    row: "sjc_ext",
    group: "extended",
    cells: [
      { c: "シェ", r: "she", baseChar: "シ", formula: "シ + ェ", note_id: "Contoh: シェア (share).", note_en: "Example: シェア (share)." },
      { c: "ジェ", r: "je", baseChar: "ジ", formula: "ジ + ェ", note_id: "Contoh: プロジェクト (project).", note_en: "Example: プロジェクト (project)." },
      { c: "チェ", r: "che", baseChar: "チ", formula: "チ + ェ", note_id: "Contoh: チェック (check).", note_en: "Example: チェック (check)." },
      { c: "デュ", r: "dyu", baseChar: "デ", formula: "デ + ュ" },
      { c: "フュ", r: "fyu", baseChar: "フ", formula: "フ + ュ" },
    ],
  },
  {
    row: "kw_ext",
    group: "extended",
    cells: [
      { c: "クァ", r: "kwa", baseChar: "ク", formula: "ク + ァ" },
      { c: "クィ", r: "kwi", baseChar: "ク", formula: "ク + ィ" },
      { c: "クェ", r: "kwe", baseChar: "ク", formula: "ク + ェ" },
      { c: "クォ", r: "kwo", baseChar: "ク", formula: "ク + ォ" },
      { c: null, r: null },
    ],
  },
];

function expandRows(rows: RawRow[], type: KanaType): KanaEntry[] {
  const baseRowByKey = new Map<string, RawCell[]>();
  for (const row of rows) {
    if (row.group === "gojuon") {
      baseRowByKey.set(row.row, row.cells);
    }
  }

  const out: KanaEntry[] = [];
  for (const row of rows) {
    const parentCells = row.baseRow ? baseRowByKey.get(row.baseRow) : undefined;
    row.cells.forEach((cell, col) => {
      if (!cell.c || !cell.r) return;
      const derivedBaseChar = cell.baseChar ?? parentCells?.[col]?.c ?? undefined;
      const svgFile = toSvgFilename(cell.c);
      const entry: KanaEntry = {
        character: cell.c,
        romaji: cell.r,
        type,
        group: row.group,
        row: row.row,
        col,
      };
      if (row.modifier) entry.modifier = row.modifier;
      if (derivedBaseChar) entry.baseChar = derivedBaseChar;
      if (svgFile) entry.svgFile = svgFile;
      if (cell.formula) entry.formula = cell.formula;
      if (cell.note_id) entry.note_id = cell.note_id;
      if (cell.note_en) entry.note_en = cell.note_en;
      out.push(entry);
    });
  }
  return out;
}

function generate() {
  const hiragana = expandRows(HIRAGANA_ROWS, "hiragana");
  const katakana = expandRows(KATAKANA_ROWS, "katakana");
  const entries = [...hiragana, ...katakana];

  const dir = join(process.cwd(), "src", "data", "kana");
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, "kana.json");
  writeFileSync(outPath, JSON.stringify(entries, null, 2), "utf-8");

  const count = (list: KanaEntry[], group: KanaGroup) =>
    list.filter((e) => e.group === group).length;
  console.log(
    `✓ Seeded ${entries.length} Kana entries (Hiragana: ${hiragana.length} [gojuon=${count(hiragana, "gojuon")}, dakuten=${count(hiragana, "dakuten")}, yoon=${count(hiragana, "yoon")}], Katakana: ${katakana.length} [gojuon=${count(katakana, "gojuon")}, dakuten=${count(katakana, "dakuten")}, yoon=${count(katakana, "yoon")}, extended=${count(katakana, "extended")}])`
  );
}

generate();
