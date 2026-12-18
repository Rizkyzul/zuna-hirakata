/**
 * Dataset Kana untuk zuna HiraKata.
 * Urutan gojuuon: A, KA, SA, TA, NA, HA, MA, YA, RA, WA, N (46 huruf dasar)
 * Dataset opsional: dakuten/handakuten (25 huruf) dan yoon (33 bunyi majemuk).
 */

export const BASIC_ROWS = ['A', 'KA', 'SA', 'TA', 'NA', 'HA', 'MA', 'YA', 'RA', 'WA', 'N'];
export const DAKUTEN_ROWS = ['GA', 'ZA', 'DA', 'BA', 'PA'];
export const YOON_ROWS = ['KYA', 'SHA', 'CHA', 'NYA', 'HYA', 'MYA', 'RYA', 'GYA', 'JA', 'BYA', 'PYA'];

export const BASIC_KANA = [
  // A
  { id: 'a', romaji: 'a', alt: [], hira: 'あ', kata: 'ア', row: 'A', category: 'basic' },
  { id: 'i', romaji: 'i', alt: [], hira: 'い', kata: 'イ', row: 'A', category: 'basic' },
  { id: 'u', romaji: 'u', alt: [], hira: 'う', kata: 'ウ', row: 'A', category: 'basic' },
  { id: 'e', romaji: 'e', alt: [], hira: 'え', kata: 'エ', row: 'A', category: 'basic' },
  { id: 'o', romaji: 'o', alt: [], hira: 'お', kata: 'オ', row: 'A', category: 'basic' },

  // KA
  { id: 'ka', romaji: 'ka', alt: [], hira: 'か', kata: 'カ', row: 'KA', category: 'basic' },
  { id: 'ki', romaji: 'ki', alt: [], hira: 'き', kata: 'キ', row: 'KA', category: 'basic' },
  { id: 'ku', romaji: 'ku', alt: [], hira: 'く', kata: 'ク', row: 'KA', category: 'basic' },
  { id: 'ke', romaji: 'ke', alt: [], hira: 'け', kata: 'ケ', row: 'KA', category: 'basic' },
  { id: 'ko', romaji: 'ko', alt: [], hira: 'こ', kata: 'コ', row: 'KA', category: 'basic' },

  // SA
  { id: 'sa', romaji: 'sa', alt: [], hira: 'さ', kata: 'サ', row: 'SA', category: 'basic' },
  { id: 'shi', romaji: 'shi', alt: ['si'], hira: 'し', kata: 'シ', row: 'SA', category: 'basic' },
  { id: 'su', romaji: 'su', alt: [], hira: 'す', kata: 'ス', row: 'SA', category: 'basic' },
  { id: 'se', romaji: 'se', alt: [], hira: 'せ', kata: 'セ', row: 'SA', category: 'basic' },
  { id: 'so', romaji: 'so', alt: [], hira: 'そ', kata: 'ソ', row: 'SA', category: 'basic' },

  // TA
  { id: 'ta', romaji: 'ta', alt: [], hira: 'た', kata: 'タ', row: 'TA', category: 'basic' },
  { id: 'chi', romaji: 'chi', alt: ['ti'], hira: 'ち', kata: 'チ', row: 'TA', category: 'basic' },
  { id: 'tsu', romaji: 'tsu', alt: ['tu'], hira: 'つ', kata: 'ツ', row: 'TA', category: 'basic' },
  { id: 'te', romaji: 'te', alt: [], hira: 'て', kata: 'テ', row: 'TA', category: 'basic' },
  { id: 'to', romaji: 'to', alt: [], hira: 'と', kata: 'ト', row: 'TA', category: 'basic' },

  // NA
  { id: 'na', romaji: 'na', alt: [], hira: 'な', kata: 'ナ', row: 'NA', category: 'basic' },
  { id: 'ni', romaji: 'ni', alt: [], hira: 'に', kata: 'ニ', row: 'NA', category: 'basic' },
  { id: 'nu', romaji: 'nu', alt: [], hira: 'ぬ', kata: 'ヌ', row: 'NA', category: 'basic' },
  { id: 'ne', romaji: 'ne', alt: [], hira: 'ね', kata: 'ネ', row: 'NA', category: 'basic' },
  { id: 'no', romaji: 'no', alt: [], hira: 'の', kata: 'ノ', row: 'NA', category: 'basic' },

  // HA
  { id: 'ha', romaji: 'ha', alt: [], hira: 'は', kata: 'ハ', row: 'HA', category: 'basic' },
  { id: 'hi', romaji: 'hi', alt: [], hira: 'ひ', kata: 'ヒ', row: 'HA', category: 'basic' },
  { id: 'fu', romaji: 'fu', alt: ['hu'], hira: 'ふ', kata: 'フ', row: 'HA', category: 'basic' },
  { id: 'he', romaji: 'he', alt: [], hira: 'へ', kata: 'ヘ', row: 'HA', category: 'basic' },
  { id: 'ho', romaji: 'ho', alt: [], hira: 'ほ', kata: 'ホ', row: 'HA', category: 'basic' },

  // MA
  { id: 'ma', romaji: 'ma', alt: [], hira: 'ま', kata: 'マ', row: 'MA', category: 'basic' },
  { id: 'mi', romaji: 'mi', alt: [], hira: 'み', kata: 'ミ', row: 'MA', category: 'basic' },
  { id: 'mu', romaji: 'mu', alt: [], hira: 'む', kata: 'ム', row: 'MA', category: 'basic' },
  { id: 'me', romaji: 'me', alt: [], hira: 'め', kata: 'メ', row: 'MA', category: 'basic' },
  { id: 'mo', romaji: 'mo', alt: [], hira: 'も', kata: 'モ', row: 'MA', category: 'basic' },

  // YA
  { id: 'ya', romaji: 'ya', alt: [], hira: 'や', kata: 'ヤ', row: 'YA', category: 'basic' },
  { id: 'yu', romaji: 'yu', alt: [], hira: 'ゆ', kata: 'ユ', row: 'YA', category: 'basic' },
  { id: 'yo', romaji: 'yo', alt: [], hira: 'よ', kata: 'ヨ', row: 'YA', category: 'basic' },

  // RA
  { id: 'ra', romaji: 'ra', alt: [], hira: 'ら', kata: 'ラ', row: 'RA', category: 'basic' },
  { id: 'ri', romaji: 'ri', alt: [], hira: 'り', kata: 'リ', row: 'RA', category: 'basic' },
  { id: 'ru', romaji: 'ru', alt: [], hira: 'る', kata: 'ル', row: 'RA', category: 'basic' },
  { id: 're', romaji: 're', alt: [], hira: 'れ', kata: 'レ', row: 'RA', category: 'basic' },
  { id: 'ro', romaji: 'ro', alt: [], hira: 'ろ', kata: 'ロ', row: 'RA', category: 'basic' },

  // WA
  { id: 'wa', romaji: 'wa', alt: [], hira: 'わ', kata: 'ワ', row: 'WA', category: 'basic' },
  { id: 'wo', romaji: 'wo', alt: ['o'], hira: 'を', kata: 'ヲ', row: 'WA', category: 'basic' },

  // N
  { id: 'n', romaji: 'n', alt: ['nn'], hira: 'ん', kata: 'ン', row: 'N', category: 'basic' },
];

export const DAKUTEN_KANA = [
  // GA
  { id: 'ga', romaji: 'ga', alt: [], hira: 'が', kata: 'ガ', row: 'GA', category: 'dakuten' },
  { id: 'gi', romaji: 'gi', alt: [], hira: 'ぎ', kata: 'ギ', row: 'GA', category: 'dakuten' },
  { id: 'gu', romaji: 'gu', alt: [], hira: 'ぐ', kata: 'グ', row: 'GA', category: 'dakuten' },
  { id: 'ge', romaji: 'ge', alt: [], hira: 'げ', kata: 'ゲ', row: 'GA', category: 'dakuten' },
  { id: 'go', romaji: 'go', alt: [], hira: 'ご', kata: 'ゴ', row: 'GA', category: 'dakuten' },

  // ZA
  { id: 'za', romaji: 'za', alt: [], hira: 'ざ', kata: 'ザ', row: 'ZA', category: 'dakuten' },
  { id: 'ji', romaji: 'ji', alt: ['zi'], hira: 'じ', kata: 'ジ', row: 'ZA', category: 'dakuten' },
  { id: 'zu', romaji: 'zu', alt: [], hira: 'ず', kata: 'ズ', row: 'ZA', category: 'dakuten' },
  { id: 'ze', romaji: 'ze', alt: [], hira: 'ぜ', kata: 'ゼ', row: 'ZA', category: 'dakuten' },
  { id: 'zo', romaji: 'zo', alt: [], hira: 'ぞ', kata: 'ゾ', row: 'ZA', category: 'dakuten' },

  // DA
  { id: 'da', romaji: 'da', alt: [], hira: 'だ', kata: 'ダ', row: 'DA', category: 'dakuten' },
  { id: 'dji', romaji: 'ji', alt: ['di', 'dji', 'zi'], hira: 'ぢ', kata: 'ヂ', row: 'DA', category: 'dakuten' },
  { id: 'dzu', romaji: 'zu', alt: ['du', 'dzu'], hira: 'づ', kata: 'ヅ', row: 'DA', category: 'dakuten' },
  { id: 'de', romaji: 'de', alt: [], hira: 'で', kata: 'デ', row: 'DA', category: 'dakuten' },
  { id: 'do', romaji: 'do', alt: [], hira: 'ど', kata: 'ド', row: 'DA', category: 'dakuten' },

  // BA
  { id: 'ba', romaji: 'ba', alt: [], hira: 'ば', kata: 'バ', row: 'BA', category: 'dakuten' },
  { id: 'bi', romaji: 'bi', alt: [], hira: 'び', kata: 'ビ', row: 'BA', category: 'dakuten' },
  { id: 'bu', romaji: 'bu', alt: [], hira: 'ぶ', kata: 'ブ', row: 'BA', category: 'dakuten' },
  { id: 'be', romaji: 'be', alt: [], hira: 'べ', kata: 'ベ', row: 'BA', category: 'dakuten' },
  { id: 'bo', romaji: 'bo', alt: [], hira: 'ぼ', kata: 'ボ', row: 'BA', category: 'dakuten' },

  // PA
  { id: 'pa', romaji: 'pa', alt: [], hira: 'ぱ', kata: 'パ', row: 'PA', category: 'dakuten' },
  { id: 'pi', romaji: 'pi', alt: [], hira: 'ぴ', kata: 'ピ', row: 'PA', category: 'dakuten' },
  { id: 'pu', romaji: 'pu', alt: [], hira: 'ぷ', kata: 'プ', row: 'PA', category: 'dakuten' },
  { id: 'pe', romaji: 'pe', alt: [], hira: 'ぺ', kata: 'ペ', row: 'PA', category: 'dakuten' },
  { id: 'po', romaji: 'po', alt: [], hira: 'ぽ', kata: 'ポ', row: 'PA', category: 'dakuten' },
];

export const YOON_KANA = [
  // KYA
  { id: 'kya', romaji: 'kya', alt: [], hira: 'きゃ', kata: 'キャ', row: 'KYA', category: 'yoon' },
  { id: 'kyu', romaji: 'kyu', alt: [], hira: 'きゅ', kata: 'キュ', row: 'KYA', category: 'yoon' },
  { id: 'kyo', romaji: 'kyo', alt: [], hira: 'きょ', kata: 'キョ', row: 'KYA', category: 'yoon' },

  // SHA
  { id: 'sha', romaji: 'sha', alt: ['sya'], hira: 'しゃ', kata: 'シャ', row: 'SHA', category: 'yoon' },
  { id: 'shu', romaji: 'shu', alt: ['syu'], hira: 'しゅ', kata: 'シュ', row: 'SHA', category: 'yoon' },
  { id: 'sho', romaji: 'sho', alt: ['syo'], hira: 'しょ', kata: 'ショ', row: 'SHA', category: 'yoon' },

  // CHA
  { id: 'cha', romaji: 'cha', alt: ['tya', 'cya'], hira: 'ちゃ', kata: 'チャ', row: 'CHA', category: 'yoon' },
  { id: 'chu', romaji: 'chu', alt: ['tyu', 'cyu'], hira: 'ちゅ', kata: 'チュ', row: 'CHA', category: 'yoon' },
  { id: 'cho', romaji: 'cho', alt: ['tyo', 'cyo'], hira: 'ちょ', kata: 'チョ', row: 'CHA', category: 'yoon' },

  // NYA
  { id: 'nya', romaji: 'nya', alt: [], hira: 'にゃ', kata: 'ニャ', row: 'NYA', category: 'yoon' },
  { id: 'nyu', romaji: 'nyu', alt: [], hira: 'にゅ', kata: 'ニュ', row: 'NYA', category: 'yoon' },
  { id: 'nyo', romaji: 'nyo', alt: [], hira: 'にょ', kata: 'ニョ', row: 'NYA', category: 'yoon' },

  // HYA
  { id: 'hya', romaji: 'hya', alt: [], hira: 'ひゃ', kata: 'ヒャ', row: 'HYA', category: 'yoon' },
  { id: 'hyu', romaji: 'hyu', alt: [], hira: 'ひゅ', kata: 'ヒュ', row: 'HYA', category: 'yoon' },
  { id: 'hyo', romaji: 'hyo', alt: [], hira: 'ひょ', kata: 'ヒョ', row: 'HYA', category: 'yoon' },

  // MYA
  { id: 'mya', romaji: 'mya', alt: [], hira: 'みゃ', kata: 'ミャ', row: 'MYA', category: 'yoon' },
  { id: 'myu', romaji: 'myu', alt: [], hira: 'みゅ', kata: 'ミュ', row: 'MYA', category: 'yoon' },
  { id: 'myo', romaji: 'myo', alt: [], hira: 'みょ', kata: 'ミョ', row: 'MYA', category: 'yoon' },

  // RYA
  { id: 'rya', romaji: 'rya', alt: [], hira: 'りゃ', kata: 'リャ', row: 'RYA', category: 'yoon' },
  { id: 'ryu', romaji: 'ryu', alt: [], hira: 'りゅ', kata: 'リュ', row: 'RYA', category: 'yoon' },
  { id: 'ryo', romaji: 'ryo', alt: [], hira: 'りょ', kata: 'リョ', row: 'RYA', category: 'yoon' },

  // GYA
  { id: 'gya', romaji: 'gya', alt: [], hira: 'ぎゃ', kata: 'ギャ', row: 'GYA', category: 'yoon' },
  { id: 'gyu', romaji: 'gyu', alt: [], hira: 'ぎゅ', kata: 'ギュ', row: 'GYA', category: 'yoon' },
  { id: 'gyo', romaji: 'gyo', alt: [], hira: 'ぎょ', kata: 'ギョ', row: 'GYA', category: 'yoon' },

  // JA
  { id: 'ja', romaji: 'ja', alt: ['jya', 'zya'], hira: 'じゃ', kata: 'ジャ', row: 'JA', category: 'yoon' },
  { id: 'ju', romaji: 'ju', alt: ['jyu', 'zyu'], hira: 'じゅ', kata: 'ジュ', row: 'JA', category: 'yoon' },
  { id: 'jo', romaji: 'jo', alt: ['jyo', 'zyo'], hira: 'じょ', kata: 'ジョ', row: 'JA', category: 'yoon' },

  // BYA
  { id: 'bya', romaji: 'bya', alt: [], hira: 'びゃ', kata: 'ビャ', row: 'BYA', category: 'yoon' },
  { id: 'byu', romaji: 'byu', alt: [], hira: 'びゅ', kata: 'ビュ', row: 'BYA', category: 'yoon' },
  { id: 'byo', romaji: 'byo', alt: [], hira: 'びょ', kata: 'ビョ', row: 'BYA', category: 'yoon' },

  // PYA
  { id: 'pya', romaji: 'pya', alt: [], hira: 'ぴゃ', kata: 'ピャ', row: 'PYA', category: 'yoon' },
  { id: 'pyu', romaji: 'pyu', alt: [], hira: 'ぴゅ', kata: 'ピュ', row: 'PYA', category: 'yoon' },
  { id: 'pyo', romaji: 'pyo', alt: [], hira: 'ぴょ', kata: 'ピョ', row: 'PYA', category: 'yoon' },
];

export const ALL_KANA = [...BASIC_KANA, ...DAKUTEN_KANA, ...YOON_KANA];

export const KANA_BY_ID = Object.fromEntries(ALL_KANA.map((item) => [item.id, item]));

/**
 * Pasangan/kelompok kana yang mirip bentuknya untuk distraktor Mode 2 (Bunyi -> Huruf).
 * Mencakup wajib: シ/ツ, ソ/ン, ぬ/め, ね/れ/わ, さ/き.
 */
export const SIMILAR_IDS_BY_SCRIPT = {
  hira: {
    a: ['o', 'no', 'nu'],
    i: ['ri', 'ko', 'hi'],
    u: ['tsu', 'ra', 'fu'],
    e: ['n', 'so', 'ro'],
    o: ['a', 'su', 'mu'],
    ka: ['ya', 'wa', 'ri'],
    ki: ['sa', 'chi', 'ra'],
    ku: ['he', 'shi', 'tsu'],
    ke: ['ha', 'ni', 'ho'],
    ko: ['i', 'ni', 'ro'],
    sa: ['ki', 'chi', 'ra'],
    shi: ['tsu', 'ku', 'ri'],
    su: ['o', 'mu', 'a'],
    se: ['sa', 'ka', 'te'],
    so: ['ro', 'ru', 'e'],
    ta: ['na', 'ni', 'ko'],
    chi: ['ra', 'sa', 'ki'],
    tsu: ['shi', 'u', 'no'],
    te: ['to', 'tsu', 'so'],
    to: ['te', 'hi', 'ko'],
    na: ['ta', 'ha', 'ho'],
    ni: ['ko', 'ke', 'ha'],
    nu: ['me', 'ne', 'wa'],
    ne: ['re', 'wa', 'nu'],
    no: ['me', 'nu', 'a'],
    ha: ['ho', 'ma', 'ke'],
    hi: ['u', 'to', 'i'],
    fu: ['u', 'tsu', 'ra'],
    he: ['ku', 'shi', 'i'],
    ho: ['ha', 'ma', 'yo'],
    ma: ['ho', 'ha', 'yo'],
    mi: ['su', 'ru', 'ro'],
    mu: ['su', 'o', 'me'],
    me: ['nu', 'no', 'wa'],
    mo: ['ma', 'ki', 'ho'],
    ya: ['ka', 'yu', 'yo'],
    yu: ['ya', 'me', 'no'],
    yo: ['ma', 'ho', 'ya'],
    ra: ['chi', 'u', 'ro'],
    ri: ['i', 'shi', 'ke'],
    ru: ['ro', 'so', 'e'],
    re: ['ne', 'wa', 'me'],
    ro: ['ru', 'so', 'e'],
    wa: ['ne', 're', 'nu'],
    wo: ['te', 'chi', 'a'],
    n: ['e', 'so', 'ri'],
  },
  kata: {
    a: ['ma', 'ya', 'fu'],
    i: ['to', 'ri', 'no'],
    u: ['wa', 'fu', 'ku'],
    e: ['ko', 'ro', 'yu'],
    o: ['ho', 'ne', 'a'],
    ka: ['ya', 'ku', 'ta'],
    ki: ['sa', 'mo', 'chi'],
    ku: ['wa', 'fu', 'ke'],
    ke: ['ku', 'ta', 'na'],
    ko: ['ro', 'yu', 'yo'],
    sa: ['ki', 'se', 'tsu'],
    shi: ['tsu', 'so', 'n'],
    su: ['nu', 'fu', 'ma'],
    se: ['sa', 'ya', 'hi'],
    so: ['n', 'shi', 'tsu'],
    ta: ['ku', 'na', 'ke'],
    chi: ['te', 'ki', 'mo'],
    tsu: ['shi', 'so', 'n'],
    te: ['chi', 'ni', 'mo'],
    to: ['i', 're', 'hi'],
    na: ['me', 'no', 'ta'],
    ni: ['ko', 'mi', 'hi'],
    nu: ['su', 'me', 'fu'],
    ne: ['ho', 'o', 'ma'],
    no: ['me', 'na', 'shi'],
    ha: ['ru', 're', 'n'],
    hi: ['ni', 'se', 'e'],
    fu: ['wa', 'u', 'ku'],
    he: ['ku', 'shi', 'no'],
    ho: ['ne', 'o', 'ha'],
    ma: ['a', 'fu', 'su'],
    mi: ['ni', 'ko', 'mu'],
    mu: ['ma', 'ro', 'yo'],
    me: ['no', 'na', 'nu'],
    mo: ['ki', 'te', 'chi'],
    ya: ['se', 'ka', 'a'],
    yu: ['ko', 'yo', 'ro'],
    yo: ['ko', 'yu', 'ro'],
    ra: ['fu', 'wa', 'u'],
    ri: ['i', 're', 'ru'],
    ru: ['re', 'ha', 'ro'],
    re: ['ru', 'to', 'ha'],
    ro: ['ko', 'yo', 'yu'],
    wa: ['u', 'fu', 'ku'],
    wo: ['fu', 'wa', 'ra'],
    n: ['so', 'shi', 'tsu'],
  },
};

/**
 * Toleransi homofon umum dari Web Speech API (lang: 'ja-JP').
 * Mudah diperluas: tambahkan pasangan '<kanji/kata>': '<romaji>'.
 */
export const JA_HOMOPHONES = {
  // Vokal A
  あ: 'a', 亜: 'a', 阿: 'a',
  い: 'i', 胃: 'i', 意: 'i', 異: 'i', 井: 'i', 位: 'i',
  う: 'u', 鵜: 'u', 卯: 'u',
  え: 'e', 絵: 'e', 枝: 'e', 柄: 'e', 会: 'e', 江: 'e',
  お: 'o', 尾: 'o', 悪: 'o', 緒: 'o', 小: 'o',
  // KA
  か: 'ka', 蚊: 'ka', 香: 'ka', 課: 'ka', 科: 'ka', 下: 'ka', 花: 'ka',
  き: 'ki', 木: 'ki', 気: 'ki', 期: 'ki', 機: 'ki', 黄: 'ki',
  く: 'ku', 九: 'ku', 苦: 'ku', 区: 'ku', 句: 'ku',
  け: 'ke', 毛: 'ke', 家: 'ke', 計: 'ke',
  こ: 'ko', 子: 'ko', 粉: 'ko', 弧: 'ko', 古: 'ko', 個: 'ko', 戸: 'ko',
  // SA
  さ: 'sa', 差: 'sa', 佐: 'sa', 左: 'sa',
  し: 'shi', 死: 'shi', 詩: 'shi', 氏: 'shi', 市: 'shi', 四: 'shi', 師: 'shi', 士: 'shi',
  す: 'su', 酢: 'su', 巣: 'su', 素: 'su',
  せ: 'se', 背: 'se', 瀬: 'se', 世: 'se',
  そ: 'so', 祖: 'so', 素: 'so', 曽: 'so',
  // TA
  た: 'ta', 田: 'ta', 他: 'ta', 多: 'ta',
  ち: 'chi', 血: 'chi', 地: 'chi', 知: 'chi', 千: 'chi',
  つ: 'tsu', 津: 'tsu', 都: 'tsu',
  て: 'te', 手: 'te',
  と: 'to', 戸: 'to', 途: 'to', 斗: 'to', 党: 'to', 十: 'to',
  // NA
  な: 'na', 名: 'na', 菜: 'na',
  に: 'ni', 二: 'ni', 荷: 'ni', 似: 'ni',
  ぬ: 'nu', ヌ: 'nu',
  ね: 'ne', 根: 'ne', 音: 'ne', 値: 'ne', 寝: 'ne',
  の: 'no', 野: 'no', 能: 'no',
  // HA
  は: 'ha', 歯: 'ha', 葉: 'ha', 刃: 'ha', 派: 'ha', 端: 'ha',
  ひ: 'hi', 火: 'hi', 日: 'hi', 非: 'hi', 比: 'hi', 灯: 'hi', 陽: 'hi',
  ふ: 'fu', 不: 'fu', 府: 'fu', 歩: 'fu', 譜: 'fu',
  へ: 'he', 辺: 'he', 屁: 'he', へぇ: 'he',
  ほ: 'ho', 帆: 'ho', 穂: 'ho', 歩: 'ho',
  // MA
  ま: 'ma', 間: 'ma', 魔: 'ma', 真: 'ma',
  み: 'mi', 実: 'mi', 身: 'mi', 見: 'mi', 三: 'mi', 美: 'mi',
  む: 'mu', 無: 'mu', 六: 'mu',
  め: 'me', 目: 'me', 芽: 'me', 眼: 'me', 女: 'me',
  も: 'mo', 藻: 'mo', 喪: 'mo',
  // YA
  や: 'ya', 矢: 'ya', 屋: 'ya', 夜: 'ya', 八: 'ya',
  ゆ: 'yu', 湯: 'yu', 由: 'yu', 柚: 'yu',
  よ: 'yo', 世: 'yo', 夜: 'yo', 代: 'yo', 四: 'yo',
  // RA
  ら: 'ra', 螺: 'ra', 等: 'ra',
  り: 'ri', 利: 'ri', 理: 'ri', 里: 'ri', 梨: 'ri',
  る: 'ru', 流: 'ru', 留: 'ru',
  れ: 're', 礼: 're', 例: 're', 霊: 're', 零: 're',
  ろ: 'ro', 炉: 'ro', 路: 'ro', 露: 'ro',
  // WA / WO / N
  わ: 'wa', 和: 'wa', 輪: 'wa', 羽: 'wa', 話: 'wa',
  を: 'wo', 尾: 'wo', 雄: 'wo',
  ん: 'n', うん: 'n', 運: 'n', 恩: 'n',
  // Dakuten umum
  が: 'ga', 蛾: 'ga', 我: 'ga', 芽: 'ga',
  ぎ: 'gi', 義: 'gi', 技: 'gi', 儀: 'gi',
  ぐ: 'gu', 具: 'gu', 愚: 'gu',
  げ: 'ge', 下: 'ge',
  ご: 'go', 五: 'go', 語: 'go', 後: 'go', 期: 'go',
  ざ: 'za', 座: 'za',
  じ: 'ji', 字: 'ji', 時: 'ji', 次: 'ji', 地: 'ji', 痔: 'ji',
  ず: 'zu', 図: 'zu', 頭: 'zu',
  ぜ: 'ze', 是: 'ze',
  ぞ: 'zo', 象: 'zo',
  だ: 'da', 打: 'da',
  で: 'de', 出: 'de',
  ど: 'do', 度: 'do', 銅: 'do', 土: 'do',
  ば: 'ba', 場: 'ba', 馬: 'ba', 婆: 'ba',
  び: 'bi', 美: 'bi', 微: 'bi',
  ぶ: 'bu', 部: 'bu', 武: 'bu', 分: 'bu',
  べ: 'be', べ: 'be',
  ぼ: 'bo', 母: 'bo', 墓: 'bo',
  ぱ: 'pa', パー: 'pa',
  // Yoon umum
  ちゃ: 'cha', 茶: 'cha',
  しゃ: 'sha', 社: 'sha', 者: 'sha', 車: 'sha',
  しゅ: 'shu', 種: 'shu', 主: 'shu', 酒: 'shu', 手: 'shu',
  しょ: 'sho', 書: 'sho', 署: 'sho', 所: 'sho', 諸: 'sho',
  じゃ: 'ja', 蛇: 'ja', じゃぁ: 'ja',
  じゅ: 'ju', 十: 'ju', 樹: 'ju',
  じょ: 'jo', 女: 'jo', 序: 'jo', 情: 'jo',
};

/**
 * Variasi ejaan / transkripsi suara bahasa Indonesia (opsional ketika lang='id-ID').
 */
export const ID_PHONETIC_ALIASES = {
  a: ['aa', 'ah'],
  i: ['ii', 'ih'],
  u: ['uu', 'uh'],
  e: ['ee', 'eh'],
  o: ['oo', 'oh'],
  shi: ['si', 'syi', 'sih'],
  chi: ['ti', 'ci', 'cih'],
  tsu: ['tu', 'cu', 'su', 'cuh'],
  fu: ['hu', 'fuh'],
  wo: ['o', 'woh'],
  n: ['nn', 'en', 'em', 'ng', 'mm'],
  sha: ['sya', 'sa'],
  shu: ['syu'],
  sho: ['syo'],
  cha: ['ca', 'tya', 'cya'],
  chu: ['cu', 'tyu', 'cyu'],
  cho: ['co', 'tyo', 'cyo'],
  ja: ['jya', 'zya'],
  ju: ['jyu', 'zyu'],
  jo: ['jyo', 'zyo'],
};

export function getAvailableRows({ includeDakuten = false, includeYoon = false } = {}) {
  const rows = [...BASIC_ROWS];
  if (includeDakuten) rows.push(...DAKUTEN_ROWS);
  if (includeYoon) rows.push(...YOON_ROWS);
  return rows;
}

export function getDataset({ includeDakuten = false, includeYoon = false } = {}) {
  const list = [...BASIC_KANA];
  if (includeDakuten) list.push(...DAKUTEN_KANA);
  if (includeYoon) list.push(...YOON_KANA);
  return list;
}

export const TWIN_KANA_IDS = [
  'shi', 'tsu', 'so', 'n',
  'nu', 'me', 'ne', 're', 'wa',
  'sa', 'ki', 'ku', 'fu', 'u',
  'chi', 'ra', 'ha', 'ho', 'ma',
  'ru', 'ro', 'ko', 'yu', 'yo',
  'a', 'o', 'i', 'ri',
];

export function getKanaPool({
  levelRow = 'TA',
  levelMode = 'cumulative', // 'cumulative' | 'single' | 'custom' | 'twins' | 'favorites'
  customRows = [],
  favorites = [],
  includeDakuten = false,
  includeYoon = false,
} = {}) {
  const dataset = getDataset({ includeDakuten, includeYoon });
  const rows = getAvailableRows({ includeDakuten, includeYoon });

  if (levelMode === 'twins') {
    const twinSet = new Set(TWIN_KANA_IDS);
    return BASIC_KANA.filter((item) => twinSet.has(item.id));
  }

  if (levelMode === 'favorites') {
    const favSet = new Set(favorites || []);
    const matched = ALL_KANA.filter((item) => favSet.has(item.id));
    return matched.length > 0 ? matched : BASIC_KANA.slice(0, 5);
  }

  if (levelMode === 'custom') {
    const rowSet = new Set((customRows || []).filter((r) => rows.includes(r)));
    if (rowSet.size === 0) return BASIC_KANA.slice(0, 5);
    return dataset.filter((item) => rowSet.has(item.row));
  }

  if (!rows.includes(levelRow)) {
    return BASIC_KANA;
  }

  if (levelMode === 'single') {
    return dataset.filter((item) => item.row === levelRow);
  }

  const endIndex = rows.indexOf(levelRow);
  const activeRows = new Set(rows.slice(0, endIndex + 1));
  return dataset.filter((item) => activeRows.has(item.row));
}

export function getLevelLabel(pool, options = {}) {
  if (options.levelMode === 'twins') return 'Huruf Kembar';
  if (options.levelMode === 'favorites') return `Favorit (${options.favorites?.length || pool?.length || 0})`;
  if (options.levelMode === 'custom' && Array.isArray(options.customRows) && options.customRows.length > 0) {
    if (options.customRows.length <= 3) return options.customRows.join(' · ');
    return `${options.customRows.length} baris`;
  }
  if (!pool || pool.length === 0) return 'A';
  const first = pool[0].romaji.toUpperCase();
  const last = pool[pool.length - 1].romaji.toUpperCase();
  if (first === last) return first;
  return `${first} – ${last}`;
}

export function getKanaById(id) {
  return KANA_BY_ID[id] || null;
}

/**
 * Bangun daftar variasi ejaan romaji otomatis untuk kata/kombinasi multi-kana
 * (mis. "sushi" -> ["susi"], "kutsu" -> ["kutu"], "ashita" -> ["asita"]).
 */
export function buildWordRomajiAlts(items, maxVariants = 16) {
  const variants = new Set(['']);
  for (const item of items) {
    const opts = [item.romaji, ...(item.alt || [])];
    const next = new Set();
    for (const prefix of variants) {
      for (const opt of opts) {
        if (next.size < maxVariants) {
          next.add(prefix + opt);
        }
      }
    }
    variants.clear();
    for (const v of next) variants.add(v);
  }
  const canonical = items.map((i) => i.romaji).join('');
  variants.delete(canonical);
  return Array.from(variants);
}

function makeWord(charIds, meaning, preferredScript = null) {
  const items = charIds.map((id) => KANA_BY_ID[id]).filter(Boolean);
  if (items.length !== charIds.length || items.length < 2) return null;
  const hira = items.map((i) => i.hira).join('');
  const kata = items.map((i) => i.kata).join('');
  const romaji = items.map((i) => i.romaji).join('');
  const alt = buildWordRomajiAlts(items);
  return {
    id: `word-${charIds.join('-')}`,
    isWord: true,
    charIds,
    romaji,
    alt,
    hira,
    kata,
    row: items[items.length - 1].row,
    category: 'word',
    meaning,
    preferredScript, // opsional: 'hira' | 'kata' | null
  };
}

/**
 * Kosakata Jepang asli untuk latihan 2–4 huruf sesuai level yang sudah dipelajari.
 */
export const KANA_WORDS = [
  // Level 1 (A – O)
  makeWord(['a', 'i'], 'cinta'),
  makeWord(['a', 'o'], 'biru'),
  makeWord(['i', 'e'], 'rumah'),
  makeWord(['u', 'e'], 'atas'),
  makeWord(['a', 'u'], 'bertemu'),
  makeWord(['i', 'i'], 'bagus'),
  makeWord(['o', 'i'], 'keponakan'),

  // Level 2 (+ KA)
  makeWord(['a', 'ka'], 'merah'),
  makeWord(['a', 'ki'], 'musim gugur'),
  makeWord(['e', 'ki'], 'stasiun'),
  makeWord(['i', 'ke'], 'kolam'),
  makeWord(['ka', 'o'], 'wajah'),
  makeWord(['ko', 'e'], 'suara'),
  makeWord(['i', 'ku'], 'pergi'),
  makeWord(['ko', 'ko'], 'di sini'),
  makeWord(['ka', 'ki'], 'kesemek'),
  makeWord(['ku', 'i'], 'pasak'),

  // Level 3 (+ SA)
  makeWord(['a', 'sa'], 'pagi'),
  makeWord(['i', 'su'], 'kursi'),
  makeWord(['u', 'shi'], 'sapi'),
  makeWord(['ka', 'sa'], 'payung'),
  makeWord(['su', 'shi'], 'sushi'),
  makeWord(['so', 'ko'], 'di situ'),
  makeWord(['se', 'ki'], 'kursi / batuk'),
  makeWord(['sa', 'ke'], 'sake / salmon'),
  makeWord(['a', 'shi'], 'kaki'),
  makeWord(['ki', 'su'], 'ciuman', 'kata'),

  // Level 4 (+ TA)
  makeWord(['a', 'shi', 'ta'], 'besok'),
  makeWord(['ku', 'tsu'], 'sepatu'),
  makeWord(['so', 'to'], 'luar'),
  makeWord(['ta', 'ko'], 'gurita'),
  makeWord(['te', 'tsu'], 'besi'),
  makeWord(['i', 'chi'], 'satu'),
  makeWord(['ku', 'chi'], 'mulut'),
  makeWord(['ka', 'ta'], 'bahu / bentuk'),
  makeWord(['to', 'ke', 'i'], 'jam'),
  makeWord(['te', 'ki'], 'lawan'),
  makeWord(['ta', 'te'], 'perisai'),
  makeWord(['chi', 'ka'], 'bawah tanah'),

  // Level 5 (+ NA)
  makeWord(['i', 'nu'], 'anjing'),
  makeWord(['ne', 'ko'], 'kucing'),
  makeWord(['na', 'tsu'], 'musim panas'),
  makeWord(['ni', 'shi'], 'barat'),
  makeWord(['sa', 'ka', 'na'], 'ikan'),
  makeWord(['ki', 'no', 'ko'], 'jamur'),
  makeWord(['na', 'ni'], 'apa'),
  makeWord(['a', 'ni'], 'kakak laki-laki'),
  makeWord(['te', 'ni', 'su'], 'tenis', 'kata'),
  makeWord(['ta', 'ne'], 'benih'),

  // Level 6 (+ HA)
  makeWord(['ha', 'na'], 'bunga / hidung'),
  makeWord(['hi', 'to'], 'orang'),
  makeWord(['fu', 'ne'], 'kapal'),
  makeWord(['ho', 'shi'], 'bintang'),
  makeWord(['hi', 'fu'], 'kulit'),
  makeWord(['ha', 'shi'], 'sumpit / jembatan'),
  makeWord(['he', 'so'], 'pusar'),
  makeWord(['ho', 'ka'], 'lainnya'),
  makeWord(['shi', 'ta'], 'bawah'),
  makeWord(['he', 'ta'], 'kurang mahir'),

  // Level 7 (+ MA)
  makeWord(['a', 'me'], 'hujan'),
  makeWord(['u', 'mi'], 'laut'),
  makeWord(['ma', 'chi'], 'kota'),
  makeWord(['mi', 'mi'], 'telinga'),
  makeWord(['mo', 'mo'], 'persik'),
  makeWord(['mu', 'shi'], 'serangga'),
  makeWord(['ka', 'me'], 'kura-kura'),
  makeWord(['ko', 'me'], 'beras'),
  makeWord(['ta', 'ma', 'go'], 'telur'),
  makeWord(['no', 'mi'], 'minum'),
  makeWord(['ha', 'ma'], 'pantai'),
  makeWord(['ma', 'to'], 'target'),

  // Level 8 (+ YA, RA)
  makeWord(['ya', 'ma'], 'gunung'),
  makeWord(['yu', 'ki'], 'salju'),
  makeWord(['yo', 'ru'], 'malam'),
  makeWord(['so', 'ra'], 'langit'),
  makeWord(['ku', 'ru', 'ma'], 'mobil'),
  makeWord(['sa', 'ku', 'ra'], 'sakura'),
  makeWord(['ka', 'me', 'ra'], 'kamera', 'kata'),
  makeWord(['to', 'ra'], 'harimau'),
  makeWord(['fu', 'yu'], 'musim dingin'),
  makeWord(['hi', 'ro', 'i'], 'luas'),
  makeWord(['ku', 'ro'], 'hitam'),
  makeWord(['shi', 'ro'], 'putih'),
  makeWord(['ya', 'su', 'mi'], 'libur'),
  makeWord(['to', 'ri'], 'burung'),

  // Level 9 (+ WA, WO, N)
  makeWord(['ka', 'wa'], 'sungai'),
  makeWord(['wa', 'ni'], 'buaya'),
  makeWord(['ho', 'n'], 'buku'),
  makeWord(['se', 'n'], 'seribu'),
  makeWord(['ki', 'n'], 'emas'),
  makeWord(['sa', 'n'], 'tiga'),
  makeWord(['mi', 'ka', 'n'], 'jeruk'),
  makeWord(['re', 'mo', 'n'], 'lemon', 'kata'),
  makeWord(['me', 'ro', 'n'], 'melon', 'kata'),
  makeWord(['wa', 'ta', 'shi'], 'saya'),
  makeWord(['wa', 'na'], 'perangkap'),
  makeWord(['ki', 'wa'], 'tepi'),

  // Level 10 (+ Dakuten & Yoon)
  makeWord(['ka', 'gi'], 'kunci'),
  makeWord(['mi', 'zu'], 'air'),
  makeWord(['ga', 'ku'], 'belajar'),
  makeWord(['de', 'n', 'sha'], 'kereta'),
  makeWord(['te', 're', 'bi'], 'televisi', 'kata'),
  makeWord(['ba', 'su'], 'bus', 'kata'),
  makeWord(['pa', 'n'], 'roti', 'kata'),
  makeWord(['fu', 'ji'], 'Gunung Fuji'),
  makeWord(['da', 'i', 'ga', 'ku'], 'universitas'),
  makeWord(['o', 'cha'], 'teh hijau'),
  makeWord(['sha', 'shi', 'n'], 'foto'),
  makeWord(['ji', 'ka', 'n'], 'waktu'),
  makeWord(['to', 'mo', 'da', 'chi'], 'teman'),
  makeWord(['ko', 'do', 'mo'], 'anak'),
  makeWord(['ba', 'na', 'na'], 'pisang', 'kata'),
  makeWord(['ju', 'n', 'bi'], 'persiapan'),
  makeWord(['ryo', 'ko', 'u'], 'wisata'),
  makeWord(['gya', 'ku'], 'kebalikan'),
].filter(Boolean);

// Bersihkan duplikat id kata jika ada
const seenWordIds = new Set();
export const UNIQUE_KANA_WORDS = KANA_WORDS.filter((w) => {
  if (seenWordIds.has(w.id)) return false;
  seenWordIds.add(w.id);
  return true;
});

/**
 * Ambil seluruh kosakata asli yang SEMUA hurufnya tersedia pada pool aktif.
 */
export function getWordsForPool(pool = []) {
  const activeIds = new Set(pool.map((item) => item.id));
  return UNIQUE_KANA_WORDS.filter((word) => word.charIds.every((id) => activeIds.has(id)));
}

/**
 * Frasa sehari-hari & aturan bacaan khusus (sokuon っ, vokal panjang ー/おう/えい, partikel は/へ/を).
 */
export const PHRASES_AND_RULES = [
  // Frasa sehari-hari
  {
    id: 'phr-ohayou',
    isWord: true,
    isPhrase: true,
    charIds: ['o', 'ha', 'yo', 'u'],
    hira: 'おはよう',
    kata: 'オハヨウ',
    romaji: 'ohayou',
    alt: ['ohayo'],
    meaning: 'selamat pagi',
    ruleTag: 'Frasa · Vokal panjang',
    ruleNote: 'Akhiran おう dibaca sebagai vokal "o" panjang.',
    preferredScript: 'hira',
  },
  {
    id: 'phr-konnichiwa',
    isWord: true,
    isPhrase: true,
    charIds: ['ko', 'n', 'ni', 'chi', 'ha'],
    hira: 'こんにちは',
    kata: 'コンニチハ',
    romaji: 'konnichiwa',
    alt: ['konnichiha', 'konnitiwa'],
    meaning: 'halo / selamat siang',
    ruleTag: 'Partikel は → wa',
    ruleNote: 'Huruf は di akhir sapaan ini dibaca "wa", bukan "ha".',
    preferredScript: 'hira',
  },
  {
    id: 'phr-arigatou',
    isWord: true,
    isPhrase: true,
    charIds: ['a', 'ri', 'ga', 'to', 'u'],
    hira: 'ありがとう',
    kata: 'アリガトウ',
    romaji: 'arigatou',
    alt: ['arigato'],
    meaning: 'terima kasih',
    ruleTag: 'Frasa · Vokal panjang',
    ruleNote: 'Akhiran とう dibaca "tō" (o panjang).',
    preferredScript: 'hira',
  },
  {
    id: 'phr-sumimasen',
    isWord: true,
    isPhrase: true,
    charIds: ['su', 'mi', 'ma', 'se', 'n'],
    hira: 'すみません',
    kata: 'スミマセン',
    romaji: 'sumimasen',
    alt: ['sumimasenn'],
    meaning: 'permisi / maaf',
    ruleTag: 'Frasa sehari-hari',
    ruleNote: 'Sapaan sopan untuk meminta maaf atau memanggil.',
    preferredScript: 'hira',
  },
  {
    id: 'phr-oishii',
    isWord: true,
    isPhrase: true,
    charIds: ['o', 'i', 'shi', 'i'],
    hira: 'おいしい',
    kata: 'オイシイ',
    romaji: 'oishii',
    alt: ['oishi', 'oisii'],
    meaning: 'enak',
    ruleTag: 'Vokal panjang い',
    ruleNote: 'Dua い berurutan dibaca memanjang ("oishī").',
    preferredScript: 'hira',
  },
  {
    id: 'phr-genki',
    isWord: true,
    isPhrase: true,
    charIds: ['ge', 'n', 'ki'],
    hira: 'げんき',
    kata: 'ゲンキ',
    romaji: 'genki',
    alt: ['gennki'],
    meaning: 'sehat / bersemangat',
    ruleTag: 'Frasa sehari-hari',
    ruleNote: 'Sering dipakai dalam "おげんきですか" (apa kabar?).',
    preferredScript: 'hira',
  },
  {
    id: 'phr-oyasumi',
    isWord: true,
    isPhrase: true,
    charIds: ['o', 'ya', 'su', 'mi'],
    hira: 'おやすみ',
    kata: 'オヤスミ',
    romaji: 'oyasumi',
    alt: [],
    meaning: 'selamat tidur',
    ruleTag: 'Frasa sehari-hari',
    ruleNote: 'Versi sopannya: おやすみなさい.',
    preferredScript: 'hira',
  },
  // Aturan Sokuon (っ / ッ — konsonan ganda)
  {
    id: 'rule-kitte',
    isWord: true,
    isPhrase: true,
    charIds: ['ki', 'tsu', 'te'],
    hira: 'きって',
    kata: 'キッテ',
    romaji: 'kitte',
    alt: [],
    meaning: 'prangko',
    ruleTag: 'Sokuon (っ)',
    ruleNote: 'っ kecil menggandakan konsonan berikutnya: て → tte.',
    preferredScript: 'hira',
  },
  {
    id: 'rule-zasshi',
    isWord: true,
    isPhrase: true,
    charIds: ['za', 'tsu', 'shi'],
    hira: 'ざっし',
    kata: 'ザッシ',
    romaji: 'zasshi',
    alt: ['zassi'],
    meaning: 'majalah',
    ruleTag: 'Sokuon (っ)',
    ruleNote: 'っ kecil menahan bunyi "s" sebelum し: zasshi.',
    preferredScript: 'hira',
  },
  {
    id: 'rule-gakkou',
    isWord: true,
    isPhrase: true,
    charIds: ['ga', 'tsu', 'ko', 'u'],
    hira: 'がっこう',
    kata: 'ガッコウ',
    romaji: 'gakkou',
    alt: ['gakko'],
    meaning: 'sekolah',
    ruleTag: 'Sokuon (っ) + Panjang',
    ruleNote: 'っ kecil menggandakan "k", dan こう dibaca "kō" panjang.',
    preferredScript: 'hira',
  },
  {
    id: 'rule-kippu',
    isWord: true,
    isPhrase: true,
    charIds: ['ki', 'tsu', 'pu'],
    hira: 'きっぷ',
    kata: 'キップ',
    romaji: 'kippu',
    alt: [],
    meaning: 'tiket',
    ruleTag: 'Sokuon (っ)',
    ruleNote: 'っ kecil menggandakan "p": きっぷ → kippu.',
    preferredScript: 'hira',
  },
  {
    id: 'rule-kappu',
    isWord: true,
    isPhrase: true,
    charIds: ['ka', 'tsu', 'pu'],
    hira: 'かっぷ',
    kata: 'カップ',
    romaji: 'kappu',
    alt: ['cup'],
    meaning: 'cangkir / cup',
    ruleTag: 'Sokuon Katakana (ッ)',
    ruleNote: 'ッ kecil di Katakana menggandakan konsonan: カップ → kappu.',
    preferredScript: 'kata',
  },
  // Vokal panjang (ー / おう / えい)
  {
    id: 'rule-ramen',
    isWord: true,
    isPhrase: true,
    charIds: ['ra', 'me', 'n'],
    hira: 'らーめん',
    kata: 'ラーメン',
    romaji: 'raamen',
    alt: ['ramen', 'raamenn'],
    meaning: 'ramen',
    ruleTag: 'Vokal Panjang (ー)',
    ruleNote: 'Tanda ー di Katakana memanjangkan vokal sebelumnya: ラ → rā.',
    preferredScript: 'kata',
  },
  {
    id: 'rule-koohii',
    isWord: true,
    isPhrase: true,
    charIds: ['ko', 'hi'],
    hira: 'こーひー',
    kata: 'コーヒー',
    romaji: 'koohii',
    alt: ['kohi', 'koohi', 'coffee'],
    meaning: 'kopi',
    ruleTag: 'Vokal Panjang (ー)',
    ruleNote: 'Dua tanda ー memanjangkan "o" dan "i": kōhī.',
    preferredScript: 'kata',
  },
  {
    id: 'rule-sensei',
    isWord: true,
    isPhrase: true,
    charIds: ['se', 'n', 'se', 'i'],
    hira: 'せんせい',
    kata: 'センセイ',
    romaji: 'sensei',
    alt: ['sensee'],
    meaning: 'guru / dosen',
    ruleTag: 'Vokal Panjang (えい)',
    ruleNote: 'Kombinasi えい biasanya dibaca "ē" (e panjang): sensē.',
    preferredScript: 'hira',
  },
  {
    id: 'rule-toukyou',
    isWord: true,
    isPhrase: true,
    charIds: ['to', 'u', 'kyo', 'u'],
    hira: 'とうきょう',
    kata: 'トウキョウ',
    romaji: 'toukyou',
    alt: ['tokyo', 'tokyou', 'toukyo'],
    meaning: 'Tokyo',
    ruleTag: 'Vokal Panjang (おう)',
    ruleNote: 'Dua suku kata おう dibaca panjang: tōkyō.',
    preferredScript: 'hira',
  },
  {
    id: 'rule-keeki',
    isWord: true,
    isPhrase: true,
    charIds: ['ke', 'ki'],
    hira: 'けーき',
    kata: 'ケーキ',
    romaji: 'keeki',
    alt: ['keki', 'cake'],
    meaning: 'kue',
    ruleTag: 'Vokal Panjang (ー)',
    ruleNote: 'Tanda ー memanjangkan bunyi "e": kēki.',
    preferredScript: 'kata',
  },
  // Partikel khusus
  {
    id: 'rule-mizu-wo',
    isWord: true,
    isPhrase: true,
    charIds: ['mi', 'zu', 'wo'],
    hira: 'みずを',
    kata: 'ミズヲ',
    romaji: 'mizuwo',
    alt: ['mizuo'],
    meaning: '(objek) air',
    ruleTag: 'Partikel を → o',
    ruleNote: 'Sebagai partikel objek, を selalu dibaca "o".',
    preferredScript: 'hira',
  },
  {
    id: 'rule-eki-he',
    isWord: true,
    isPhrase: true,
    charIds: ['e', 'ki', 'he'],
    hira: 'えきへ',
    kata: 'エキヘ',
    romaji: 'ekie',
    alt: ['ekihe'],
    meaning: 'ke stasiun',
    ruleTag: 'Partikel へ → e',
    ruleNote: 'Sebagai partikel arah ("ke"), へ dibaca "e", bukan "he".',
    preferredScript: 'hira',
  },
  {
    id: 'rule-watashi-wa',
    isWord: true,
    isPhrase: true,
    charIds: ['wa', 'ta', 'shi', 'ha'],
    hira: 'わたしは',
    kata: 'ワタシハ',
    romaji: 'watashiwa',
    alt: ['watashiha', 'watasiwa'],
    meaning: 'saya (topik)',
    ruleTag: 'Partikel は → wa',
    ruleNote: 'Sebagai partikel topik kalimat, は selalu dibaca "wa".',
    preferredScript: 'hira',
  },
];

/**
 * Jumlah goresan & panduan arah menulis untuk 46 huruf dasar (Hiragana & Katakana).
 */
export const STROKE_HINTS = {
  a: { hira: [3, '1) Garis datar atas. 2) Lengkung vertikal ke bawah. 3) Lingkaran menyilang.'], kata: [2, '1) Garis miring atas ke kanan lalu menekuk ke kiri bawah. 2) Goresan melengkung turun di tengah.'] },
  i: { hira: [2, '1) Lengkung kiri turun lalu mencentang ke atas. 2) Lengkung pendek kanan.'], kata: [2, '1) Miring ke kiri bawah. 2) Garis lurus turun dari tengah.'] },
  u: { hira: [2, '1) Goresan pendek miring di atas. 2) Lengkung lebar dari kiri ke bawah.'], kata: [3, '1) Titik atas. 2) Garis kiri pendek. 3) Atap melengkung ke kanan bawah.'] },
  e: { hira: [2, '1) Goresan kecil atas. 2) Tarik mendatar, miring turun, lalu naik melengkung.'], kata: [3, '1) Garis datar atas. 2) Batang tengah turun. 3) Garis datar bawah lebih lebar.'] },
  o: { hira: [3, '1) Garis datar kiri. 2) Turun lalu melingkar ke kanan. 3) Titik kecil kanan atas.'], kata: [3, '1) Garis datar atas. 2) Batang vertikal kanan + kait. 3) Garis diagonal ke kiri bawah.'] },
  ka: { hira: [3, '1) Lengkung kanan dengan kait. 2) Garis diagonal menembus. 3) Goresan pendek kanan.'], kata: [2, '1) Garis datar berbelok turun + kait kiri. 2) Miring panjang dari atas ke kiri bawah.'] },
  ki: { hira: [4, '1–2) Dua garis datar paralel. 3) Diagonal turun. 4) Lengkung bawah.'], kata: [3, '1–2) Dua garis datar (atas lebih pendek). 3) Diagonal memotong keduanya.'] },
  ku: { hira: [1, '1) Satu goresan membentuk sudut "<" dari kanan atas ke kiri lalu ke kanan bawah.'], kata: [2, '1) Miring pendek kiri atas. 2) Datar pendek lalu melengkung panjang ke kiri bawah.'] },
  ke: { hira: [3, '1) Vertikal kiri + kait. 2) Garis datar kanan. 3) Vertikal kanan melengkung ke kiri.'], kata: [3, '1) Miring kiri. 2) Datar pendek. 3) Miring panjang ke kiri bawah dari tengah.'] },
  ko: { hira: [2, '1) Lengkung atas pendek ke kanan. 2) Lengkung bawah terbuka ke atas.'], kata: [2, '1) Datar atas berbelok turun lurus. 2) Datar bawah menutup (tidak menyentuh kanan).'] },
  sa: { hira: [3, '1) SATU garis datar atas. 2) Diagonal turun. 3) Lengkung bawah.'], kata: [3, '1) Datar atas. 2) Vertikal pendek kiri. 3) Vertikal kanan melengkung ke kiri bawah.'] },
  shi: { hira: [1, '1) Satu goresan turun lurus lalu melengkung naik lebar ke kanan (seperti pancing).'], kata: [3, '1–2) Dua titik pendek MENDATAR di kiri. 3) Tarik NAIK dari kiri bawah ke kanan atas!'] },
  su: { hira: [2, '1) Garis datar atas. 2) Turun lurus, buat simpul kecil di kiri, lalu turun.'], kata: [2, '1) Datar berbelok diagonal ke kiri bawah. 2) Garis pendek kanan dari tengah.'] },
  se: { hira: [3, '1) Datar panjang. 2) Vertikal kanan pendek. 3) Vertikal kiri berbelok datar kanan.'], kata: [2, '1) Datar panjang lalu sedikit kait turun. 2) Vertikal kiri berbelok datar ke kanan.'] },
  so: { hira: [1, '1) Satu goresan zig-zag dari atas membentuk huruf Z lalu melengkung lembut di bawah.'], kata: [2, '1) Titik kiri agak TEGAK. 2) Tarik TURUN dari kanan atas ke kiri bawah!'] },
  ta: { hira: [4, '1) Datar pendek. 2) Miring panjang kiri. 3) Datar kecil kanan. 4) Lengkung bawah kanan.'], kata: [3, '1) Miring kiri. 2) Datar lalu melengkung turun. 3) Garis pendek menyilang di tengah.'] },
  chi: { hira: [2, '1) Datar pendek atas. 2) Miring turun sedikit lalu melingkar lebar ke kanan bawah.'], kata: [3, '1) Miring tipis atas kanan→kiri. 2) Datar tengah. 3) Vertikal melengkung ke kiri bawah.'] },
  tsu: { hira: [1, '1) Satu lengkung lebar ke kanan lalu memutar ke bawah kiri.'], kata: [3, '1–2) Dua titik pendek agak TEGAK di atas. 3) Tarik TURUN dari kanan atas ke kiri bawah!'] },
  te: { hira: [1, '1) Datar atas ke kanan lalu berbelok melengkung C ke bawah kanan.'], kata: [3, '1) Datar atas pendek. 2) Datar tengah panjang. 3) Vertikal melengkung ke kiri bawah.'] },
  to: { hira: [2, '1) Miring pendek kiri atas. 2) Lengkung melingkar lebar dari kanan atas.'], kata: [2, '1) Vertikal lurus dari atas ke bawah. 2) Goresan pendek ke kanan bawah dari tengah.'] },
  na: { hira: [4, '1) Datar kiri. 2) Miring turun kiri. 3) Titik kanan atas. 4) Turun lalu simpul kecil.'], kata: [2, '1) Garis datar panjang. 2) Vertikal tengah melengkung lembut ke kiri bawah.'] },
  ni: { hira: [3, '1) Vertikal kiri + kait. 2) Datar pendek kanan atas. 3) Lengkung kanan bawah.'], kata: [2, '1) Datar atas lebih pendek. 2) Datar bawah lebih panjang.'] },
  nu: { hira: [2, '1) Diagonal kiri melengkung. 2) Lingkaran kanan berujung SIMPUL kecil.'], kata: [2, '1) Datar lalu diagonal turun ke kiri bawah. 2) Garis miring memotong di tengah.'] },
  ne: { hira: [2, '1) Vertikal kiri. 2) Zig-zag lalu naik, turun melengkung dengan SIMPUL kecil.'], kata: [4, '1) Titik atas. 2) Datar berbelok diagonal kiri. 3) Vertikal tengah. 4) Garis kanan bawah.'] },
  no: { hira: [1, '1) Satu goresan diagonal turun lalu melingkar lebar memutar ke kanan bawah.'], kata: [1, '1) Satu goresan diagonal melengkung mulus dari kanan atas ke kiri bawah.'] },
  ha: { hira: [3, '1) Vertikal kiri + kait. 2) Datar kanan. 3) Vertikal kanan berujung SIMPUL kecil.'], kata: [2, '1) Miring pendek ke kiri bawah. 2) Miring ke kanan bawah.'] },
  hi: { hira: [1, '1) Satu goresan datar, turun melengkung U lebar, lalu turun di kanan.'], kata: [2, '1) Datar pendek dari kanan ke kiri. 2) Vertikal kiri berbelok datar kanan.'] },
  fu: { hira: [4, '1) Titik atas. 2) Lengkung tengah. 3) Titik kiri. 4) Titik kanan.'], kata: [1, '1) Satu goresan datar atas lalu melengkung turun tajam ke kiri bawah.'] },
  he: { hira: [1, '1) Naik sedikit dari kiri lalu turun panjang ke kanan membentuk gunung.'], kata: [1, '1) Satu goresan naik pendek lalu turun panjang tajam ke kanan.'] },
  ho: { hira: [4, '1) Vertikal kiri. 2–3) DUA garis datar kanan. 4) Vertikal kanan berujung simpul.'], kata: [4, '1) Datar tengah. 2) Vertikal tengah + kait. 3) Titik kiri. 4) Titik kanan.'] },
  ma: { hira: [3, '1) Datar atas lebih panjang. 2) Datar bawah. 3) Vertikal menembus + simpul bawah.'], kata: [2, '1) Datar atas lalu miring tajam ke kiri. 2) Goresan pendek kanan bawah.'] },
  mi: { hira: [2, '1) Datar lalu melengkung membuat simpul bawah ke kanan. 2) Diagonal pendek kanan.'], kata: [3, '1–3) Tiga goresan miring paralel dari kiri atas ke kanan bawah (paling bawah terpanjang).'] },
  mu: { hira: [3, '1) Datar pendek. 2) Turun, simpul kecil, tarik kanan lalu naik. 3) Titik kanan atas.'], kata: [2, '1) Diagonal kiri panjang berbelok datar kanan. 2) Goresan pendek menutup kanan.'] },
  me: { hira: [2, '1) Diagonal pendek kiri. 2) Lingkaran mulus lebar TANPA simpul di kanan.'], kata: [2, '1) Miring panjang kanan atas→kiri bawah. 2) Goresan pendek menyilang dari kiri.'] },
  mo: { hira: [3, '1) Lengkung J dari atas ke bawah kanan. 2–3) Dua garis datar memotong.'], kata: [3, '1) Datar atas. 2) Datar tengah lebih lebar. 3) Vertikal tengah berbelok datar kanan.'] },
  ya: { hira: [3, '1) Lengkung lebar kanan. 2) Titik miring kanan atas. 3) Diagonal kiri panjang.'], kata: [2, '1) Datar miring ke atas lalu berbelok tajam kiri bawah. 2) Diagonal panjang memotong.'] },
  yu: { hira: [2, '1) Vertikal melengkung ke kanan memutar besar. 2) Diagonal panjang memotong bawah.'], kata: [2, '1) Datar lalu vertikal turun di kanan. 2) Datar bawah panjang menyentuh ujung.'] },
  yo: { hira: [2, '1) Datar pendek kanan. 2) Vertikal turun membentuk simpul kecil mendatar ke kanan.'], kata: [3, '1) Datar atas berbelok turun kanan. 2) Datar tengah. 3) Datar bawah.'] },
  ra: { hira: [2, '1) Titik atas. 2) Lengkung turun sedikit lalu memutar bulat ke kanan bawah.'], kata: [2, '1) Datar atas pendek. 2) Datar bawah lalu melengkung turun ke kiri bawah.'] },
  ri: { hira: [2, '1) Vertikal kiri + kait halus. 2) Vertikal kanan melengkung turun ke kiri.'], kata: [2, '1) Vertikal pendek kiri. 2) Vertikal kanan lebih panjang melengkung ke kiri.'] },
  ru: { hira: [1, '1) Datar zig-zag lalu melingkar kanan diakhiri SIMPUL kecil tertutup.'], kata: [2, '1) Miring ke kiri bawah. 2) Vertikal kanan berbelok melengkung naik tajam ke kanan.'] },
  re: { hira: [2, '1) Vertikal kiri. 2) Zig-zag lalu naik, turun MELENGKUNG KELUAR ke kanan.'], kata: [1, '1) Vertikal turun lalu melengkung panjang naik ke kanan atas.'] },
  ro: { hira: [1, '1) Seperti る tetapi ujung bawah dibiarkan TERBUKA tanpa simpul.'], kata: [3, '1) Vertikal kiri. 2) Datar atas lalu vertikal kanan. 3) Datar bawah menutup kotak.'] },
  wa: { hira: [2, '1) Vertikal kiri. 2) Zig-zag lalu naik, melengkung LEBAR seperti lingkaran terbuka.'], kata: [2, '1) Vertikal pendek kiri atas. 2) Datar atas lalu melengkung panjang ke kiri bawah.'] },
  wo: { hira: [3, '1) Datar pendek. 2) Miring turun, lengkung kanan, turun. 3) Lengkung bawah C.'], kata: [3, '1) Datar atas. 2) Datar tengah. 3) Diagonal turun dari kanan atas ke kiri bawah.'] },
  n: { hira: [1, '1) Diagonal turun, pantul naik lembut seperti huruf "h" kecil.'], kata: [2, '1) Titik kiri agak MENDATAR. 2) Tarik NAIK dari kiri bawah ke kanan atas!'] },
};
