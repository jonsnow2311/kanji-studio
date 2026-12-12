import { CharacterItem } from '../types';

export const CURRICULUM: CharacterItem[] = [
  // ==================== HIRAGANA (ALL 46 BASIC CHARACTERS) ====================
  // --- VOWELS (A-ROW) ---
  {
    id: 'h-a',
    track: 'hiragana',
    category: 'basic',
    char: 'あ',
    romaji: 'a',
    strokes: 3,
    mnemonic: 'An Apple with a stem on top and a looping peel around it.',
    extras: [
      { label: 'Small Vowel (Sutegana)', badge: 'Small', items: [{ char: 'ぁ', romaji: 'a (small)', note: 'Used in foreign sounds like ふぁ (fa)' }] },
      { label: 'Long Vowel Rule', badge: 'Long', items: [{ char: 'ああ', romaji: 'aa', note: 'Double あ extends the "a" sound for 2 beats' }] }
    ],
    relatedWords: [
      { jp: 'あさ', reading: 'asa', meaning: 'Morning', highlight: 'あ' },
      { jp: 'あめ', reading: 'ame', meaning: 'Rain / Candy', highlight: 'あ' },
      { jp: 'おかあさん', reading: 'okaasan', meaning: 'Mother (Long vowel)', highlight: 'あ' }
    ]
  },
  {
    id: 'h-i',
    track: 'hiragana',
    category: 'basic',
    char: 'い',
    romaji: 'i',
    strokes: 2,
    mnemonic: 'Two eels swimming side by side — left one slightly longer.',
    extras: [
      { label: 'Small Vowel', badge: 'Small', items: [{ char: 'ぃ', romaji: 'i (small)', note: 'Used in てぃ (ti) or ふぃ (fi)' }] },
      { label: 'Long Vowel Rule', badge: 'Long', items: [{ char: 'いい', romaji: 'ii', note: 'Double い extends the "i" sound' }] }
    ],
    relatedWords: [
      { jp: 'いぬ', reading: 'inu', meaning: 'Dog', highlight: 'い' },
      { jp: 'いいえ', reading: 'iie', meaning: 'No (Long い)', highlight: 'いい' },
      { jp: 'おいしい', reading: 'oishii', meaning: 'Delicious', highlight: 'い' }
    ]
  },
  {
    id: 'h-u',
    track: 'hiragana',
    category: 'basic',
    char: 'う',
    romaji: 'u',
    strokes: 2,
    mnemonic: 'A boxer bending backward saying "Ooh!" after a punch.',
    extras: [
      { label: 'Small Vowel', badge: 'Small', items: [{ char: 'ぅ', romaji: 'u (small)', note: 'Used in とぅ (tu)' }] },
      { label: 'Long Vowel Rule', badge: 'Long', items: [{ char: 'うう', romaji: 'uu', note: 'Also elongates -o column syllables (e.g., とう = tō)' }] }
    ],
    relatedWords: [
      { jp: 'うみ', reading: 'umi', meaning: 'Sea / Ocean', highlight: 'う' },
      { jp: 'くうき', reading: 'kuuki', meaning: 'Air / Atmosphere', highlight: 'う' },
      { jp: 'ありがとう', reading: 'arigatou', meaning: 'Thank you (Long o via う)', highlight: 'う' }
    ]
  },
  {
    id: 'h-e',
    track: 'hiragana',
    category: 'basic',
    char: 'え',
    romaji: 'e',
    strokes: 2,
    mnemonic: 'An exotic bird with a crest on its head.',
    extras: [
      { label: 'Small Vowel', badge: 'Small', items: [{ char: 'ぇ', romaji: 'e (small)', note: 'Used in ちぇ (che) / しぇ (she)' }] },
      { label: 'Long Vowel Rule', badge: 'Long', items: [{ char: 'ええ / えい', romaji: 'ee / ei', note: 'ええ or えい both lengthen the "e" vowel' }] }
    ],
    relatedWords: [
      { jp: 'えき', reading: 'eki', meaning: 'Train station', highlight: 'え' },
      { jp: 'ええ', reading: 'ee', meaning: 'Yes (polite/conversational)', highlight: 'ええ' },
      { jp: 'せんせい', reading: 'sensei', meaning: 'Teacher', highlight: 'い' }
    ]
  },
  {
    id: 'h-o',
    track: 'hiragana',
    category: 'basic',
    char: 'お',
    romaji: 'o',
    strokes: 3,
    mnemonic: 'A golfer swinging a club with a ball flying to the top-right.',
    extras: [
      { label: 'Small Vowel', badge: 'Small', items: [{ char: 'ぉ', romaji: 'o (small)', note: 'Used in ふぉ (fo)' }] },
      { label: 'Long Vowel Rule', badge: 'Long', items: [{ char: 'おう / おお', romaji: 'ou / oo', note: 'Usually spelled おう, sometimes おお (おおきい)' }] }
    ],
    relatedWords: [
      { jp: 'おちゃ', reading: 'ocha', meaning: 'Green tea', highlight: 'お' },
      { jp: 'おおきい', reading: 'ookii', meaning: 'Big (Long お)', highlight: 'おお' },
      { jp: 'おとこ', reading: 'otoko', meaning: 'Man', highlight: 'お' }
    ]
  },

  // --- K-ROW ---
  {
    id: 'h-ka',
    track: 'hiragana',
    category: 'basic',
    char: 'か',
    romaji: 'ka',
    strokes: 3,
    mnemonic: 'A sharp blade cutting with a dot on the right.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'が', romaji: 'ga', note: 'k → g voiced sound' }] },
      { label: 'Small / Contracted', badge: 'Small', items: [{ char: 'きゃ / ぎゃ', romaji: 'kya / gya', note: 'Combined with き/ぎ + small ゃ' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'かあ / があ', romaji: 'kaa / gaa', note: 'Extended with あ' }] }
    ],
    relatedWords: [
      { jp: 'かさ', reading: 'kasa', meaning: 'Umbrella', highlight: 'か' },
      { jp: 'がっこう', reading: 'gakkou', meaning: 'School (Dakuten が)', highlight: 'が' },
      { jp: 'かぞく', reading: 'kazoku', meaning: 'Family', highlight: 'か' }
    ]
  },
  {
    id: 'h-ki',
    track: 'hiragana',
    category: 'basic',
    char: 'き',
    romaji: 'ki',
    strokes: 4,
    mnemonic: 'An old-fashioned skeleton key with two teeth.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ぎ', romaji: 'gi', note: 'Hard "g" as in "give"' }] },
      { label: 'Small Yōon Glides', badge: 'Small', items: [
        { char: 'きゃ / ぎゃ', romaji: 'kya / gya' },
        { char: 'きゅ / ぎゅ', romaji: 'kyu / gyu' },
        { char: 'きょ / ぎょ', romaji: 'kyo / gyo' }
      ]},
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'きい / きゅう', romaji: 'kii / kyuu', note: 'ぎゅうにゅう (milk)' }] }
    ],
    relatedWords: [
      { jp: 'きって', reading: 'kitte', meaning: 'Postage stamp', highlight: 'き' },
      { jp: 'ぎんこう', reading: 'ginkou', meaning: 'Bank (Dakuten ぎ)', highlight: 'ぎ' },
      { jp: 'きょう', reading: 'kyou', meaning: 'Today (Small ょ + Long う)', highlight: 'きょ' }
    ]
  },
  {
    id: 'h-ku',
    track: 'hiragana',
    category: 'basic',
    char: 'く',
    romaji: 'ku',
    strokes: 1,
    mnemonic: 'The beak of a cuckoo bird saying "ku".',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ぐ', romaji: 'gu', note: 'Voiced "gu"' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'くう / ぐう', romaji: 'kuu / guu', note: 'くうこう (airport)' }] }
    ],
    relatedWords: [
      { jp: 'くるま', reading: 'kuruma', meaning: 'Car', highlight: 'く' },
      { jp: 'ぐあい', reading: 'guai', meaning: 'Condition / Health (Dakuten ぐ)', highlight: 'ぐ' },
      { jp: 'くつ', reading: 'kutsu', meaning: 'Shoes', highlight: 'く' }
    ]
  },
  {
    id: 'h-ke',
    track: 'hiragana',
    category: 'basic',
    char: 'け',
    romaji: 'ke',
    strokes: 3,
    mnemonic: 'A wooden keg of sake with a vertical stave.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'げ', romaji: 'ge', note: 'Hard "ge" as in "get"' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'けい / げい', romaji: 'kei / gei', note: 'とけい (watch/clock)' }] }
    ],
    relatedWords: [
      { jp: 'けさ', reading: 'kesa', meaning: 'This morning', highlight: 'け' },
      { jp: 'げんき', reading: 'genki', meaning: 'Energetic / Healthy (Dakuten げ)', highlight: 'げ' },
      { jp: 'とけい', reading: 'tokei', meaning: 'Clock / Watch', highlight: 'け' }
    ]
  },
  {
    id: 'h-ko',
    track: 'hiragana',
    category: 'basic',
    char: 'こ',
    romaji: 'ko',
    strokes: 2,
    mnemonic: 'Two koi fish swimming horizontally.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ご', romaji: 'go', note: 'Voiced "go"' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'こう / ごう', romaji: 'kou / gou', note: 'こうえん (park)' }] }
    ],
    relatedWords: [
      { jp: 'こども', reading: 'kodomo', meaning: 'Child', highlight: 'こ' },
      { jp: 'ごはん', reading: 'gohan', meaning: 'Cooked rice / Meal (Dakuten ご)', highlight: 'ご' },
      { jp: 'こうえん', reading: 'kouen', meaning: 'Park (Long vowel こう)', highlight: 'こう' }
    ]
  },

  // --- S-ROW ---
  {
    id: 'h-sa',
    track: 'hiragana',
    category: 'basic',
    char: 'さ',
    romaji: 'sa',
    strokes: 3,
    mnemonic: 'A samurai sword crossing a curved smile.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ざ', romaji: 'za', note: 's → z voiced sound' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'さあ / ざあ', romaji: 'saa / zaa', note: 'さあ (well then...)' }] }
    ],
    relatedWords: [
      { jp: 'さかな', reading: 'sakana', meaning: 'Fish', highlight: 'さ' },
      { jp: 'ざっし', reading: 'zasshi', meaning: 'Magazine (Dakuten ざ)', highlight: 'ざ' },
      { jp: 'さむい', reading: 'samui', meaning: 'Cold (weather)', highlight: 'さ' }
    ]
  },
  {
    id: 'h-shi',
    track: 'hiragana',
    category: 'basic',
    char: 'し',
    romaji: 'shi',
    strokes: 1,
    mnemonic: 'A fishing hook dipping down and curving right.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'じ', romaji: 'ji', note: 'Pronounced "ji"' }] },
      { label: 'Small Yōon Glides', badge: 'Small', items: [
        { char: 'しゃ / じゃ', romaji: 'sha / ja' },
        { char: 'しゅ / じゅ', romaji: 'shu / ju' },
        { char: 'しょ / じょ', romaji: 'sho / jo' }
      ]},
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'しい / じゅう', romaji: 'shii / juu', note: 'じゅう (ten)' }] }
    ],
    relatedWords: [
      { jp: 'しごと', reading: 'shigoto', meaning: 'Work / Job', highlight: 'し' },
      { jp: 'じかん', reading: 'jikan', meaning: 'Time (Dakuten じ)', highlight: 'じ' },
      { jp: 'しゃしん', reading: 'shashin', meaning: 'Photograph (Small ゃ)', highlight: 'しゃ' }
    ]
  },
  {
    id: 'h-su',
    track: 'hiragana',
    category: 'basic',
    char: 'す',
    romaji: 'su',
    strokes: 2,
    mnemonic: 'A swing looping around and dropping straight down.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ず', romaji: 'zu', note: 'Voiced "zu"' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'すう / ずう', romaji: 'suu / zuu', note: 'すうじ (number)' }] }
    ],
    relatedWords: [
      { jp: 'すし', reading: 'sushi', meaning: 'Sushi', highlight: 'す' },
      { jp: 'ちず', reading: 'chizu', meaning: 'Map (Dakuten ず)', highlight: 'ず' },
      { jp: 'すうがく', reading: 'suugaku', meaning: 'Mathematics (Long すう)', highlight: 'すう' }
    ]
  },
  {
    id: 'h-se',
    track: 'hiragana',
    category: 'basic',
    char: 'せ',
    romaji: 'se',
    strokes: 3,
    mnemonic: 'A mouth saying something.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ぜ', romaji: 'ze', note: 'Voiced "ze"' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'せい / ぜい', romaji: 'sei / zei', note: 'せいかつ (daily life)' }] }
    ],
    relatedWords: [
      { jp: 'せかい', reading: 'sekai', meaning: 'World', highlight: 'せ' },
      { jp: 'ぜんぶ', reading: 'zenbu', meaning: 'All / Everything (Dakuten ぜ)', highlight: 'ぜ' }
    ]
  },
  {
    id: 'h-so',
    track: 'hiragana',
    category: 'basic',
    char: 'そ',
    romaji: 'so',
    strokes: 1,
    mnemonic: 'A zigzag sewing stitch.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ぞ', romaji: 'zo', note: 'Voiced "zo"' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'そう / ぞう', romaji: 'sou / zou', note: 'ぞう (elephant)' }] }
    ],
    relatedWords: [
      { jp: 'そら', reading: 'sora', meaning: 'Sky', highlight: 'そ' },
      { jp: 'ぞう', reading: 'zou', meaning: 'Elephant (Dakuten ぞ + Long)', highlight: 'ぞう' }
    ]
  },

  // --- T-ROW ---
  {
    id: 'h-ta',
    track: 'hiragana',
    category: 'basic',
    char: 'た',
    romaji: 'ta',
    strokes: 4,
    mnemonic: 'Looks just like the English letters "t" and "a" side by side!',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'だ', romaji: 'da', note: 't → d voiced sound (e.g. だいがく)' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'たあ / だあ', romaji: 'taa / daa', note: 'Extended with あ' }] }
    ],
    relatedWords: [
      { jp: 'たべる', reading: 'taberu', meaning: 'To eat', highlight: 'た' },
      { jp: 'だいがく', reading: 'daigaku', meaning: 'University (Dakuten だ)', highlight: 'だ' },
      { jp: 'ともだち', reading: 'tomodachi', meaning: 'Friend (Dakuten だ)', highlight: 'だ' }
    ]
  },
  {
    id: 'h-chi',
    track: 'hiragana',
    category: 'basic',
    char: 'ち',
    romaji: 'chi',
    strokes: 2,
    mnemonic: 'A cheerleader doing a high kick (looks like the number 5).',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ぢ', romaji: 'ji / dji', note: 'Rare; mostly in compound words like はなぢ' }] },
      { label: 'Small Yōon Glides', badge: 'Small', items: [
        { char: 'ちゃ', romaji: 'cha' },
        { char: 'ちゅ', romaji: 'chu' },
        { char: 'ちょ', romaji: 'cho' }
      ]},
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'ちい / ちゅう', romaji: 'chii / chuu', note: 'ちゅうごく (China)' }] }
    ],
    relatedWords: [
      { jp: 'ちいさい', reading: 'chiisai', meaning: 'Small (Long ちい)', highlight: 'ちい' },
      { jp: 'おちゃ', reading: 'ocha', meaning: 'Tea (Small ゃ)', highlight: 'ちゃ' },
      { jp: 'ちょっと', reading: 'chotto', meaning: 'A little bit (Small ょ + っ)', highlight: 'ちょ' }
    ]
  },
  {
    id: 'h-tsu',
    track: 'hiragana',
    category: 'basic',
    char: 'つ',
    romaji: 'tsu',
    strokes: 1,
    mnemonic: 'A huge tsunami wave curling over.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'づ', romaji: 'zu / dzu', note: 'Used in つづく (to continue)' }] },
      { label: 'Small Sokuon (Geminate)', badge: 'Small っ', items: [{ char: 'っ', romaji: '(double consonant)', note: 'Doubles next consonant: きって (kitte)' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'つう', romaji: 'tsuu', note: 'ふつう (normal/ordinary)' }] }
    ],
    relatedWords: [
      { jp: 'つくえ', reading: 'tsukue', meaning: 'Desk', highlight: 'つ' },
      { jp: 'きっぷ', reading: 'kippu', meaning: 'Ticket (Small っ)', highlight: 'っ' },
      { jp: 'つづく', reading: 'tsuzuku', meaning: 'To continue (Dakuten づ)', highlight: 'づ' }
    ]
  },
  {
    id: 'h-te',
    track: 'hiragana',
    category: 'basic',
    char: 'て',
    romaji: 'te',
    strokes: 1,
    mnemonic: 'A dog’s tail wagging underneath a horizontal bar.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'で', romaji: 'de', note: 't → d voiced sound (でんしゃ)' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'てい / でい', romaji: 'tei / dei', note: 'ていねい (polite)' }] }
    ],
    relatedWords: [
      { jp: 'てがみ', reading: 'tegami', meaning: 'Letter', highlight: 'て' },
      { jp: 'でんしゃ', reading: 'densha', meaning: 'Train (Dakuten で)', highlight: 'で' },
      { jp: 'てんき', reading: 'tenki', meaning: 'Weather', highlight: 'て' }
    ]
  },
  {
    id: 'h-to',
    track: 'hiragana',
    category: 'basic',
    char: 'と',
    romaji: 'to',
    strokes: 2,
    mnemonic: 'A thorn stuck in a big toe.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ど', romaji: 'do', note: 'Voiced "do" (どようび)' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'とう / どう', romaji: 'tou / dou', note: 'とうきょう (Tokyo)' }] }
    ],
    relatedWords: [
      { jp: 'とり', reading: 'tori', meaning: 'Bird', highlight: 'と' },
      { jp: 'まど', reading: 'mado', meaning: 'Window (Dakuten ど)', highlight: 'ど' },
      { jp: 'とうきょう', reading: 'toukyou', meaning: 'Tokyo (Long とう)', highlight: 'とう' }
    ]
  },

  // --- N-ROW ---
  {
    id: 'h-na',
    track: 'hiragana',
    category: 'basic',
    char: 'な',
    romaji: 'na',
    strokes: 4,
    mnemonic: 'A nun kneeling before a cross — "Na-men".',
    extras: [
      { label: 'Long Vowel Rule', badge: 'Long', items: [{ char: 'なあ', romaji: 'naa', note: 'Extended with あ (なあに = what?)' }] }
    ],
    relatedWords: [
      { jp: 'なまえ', reading: 'namae', meaning: 'Name', highlight: 'な' },
      { jp: 'なつ', reading: 'natsu', meaning: 'Summer', highlight: 'な' },
      { jp: 'さかな', reading: 'sakana', meaning: 'Fish', highlight: 'な' }
    ]
  },
  {
    id: 'h-ni',
    track: 'hiragana',
    category: 'basic',
    char: 'に',
    romaji: 'ni',
    strokes: 3,
    mnemonic: 'A kneecap on the left next to two horizontal bars.',
    extras: [
      { label: 'Small Yōon Glides', badge: 'Small', items: [
        { char: 'にゃ', romaji: 'nya', note: 'Cat sound: にゃん (meow)' },
        { char: 'にゅ', romaji: 'nyu', note: 'ぎゅうにゅう (milk)' },
        { char: 'にょ', romaji: 'nyo' }
      ]},
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'にい / にゅう', romaji: 'nii / nyuu', note: 'おにいさん (older brother)' }] }
    ],
    relatedWords: [
      { jp: 'にく', reading: 'niku', meaning: 'Meat', highlight: 'に' },
      { jp: 'おにいさん', reading: 'oniisan', meaning: 'Older brother (Long にい)', highlight: 'にい' },
      { jp: 'ぎゅうにゅう', reading: 'gyuunyuu', meaning: 'Milk (Small ゅ + Long う)', highlight: 'にゅう' }
    ]
  },
  {
    id: 'h-nu',
    track: 'hiragana',
    category: 'basic',
    char: 'ぬ',
    romaji: 'nu',
    strokes: 2,
    mnemonic: 'Chopsticks swirling a loop of noodles.',
    extras: [
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'ぬう', romaji: 'nuu', note: 'ぬう (to sew)' }] }
    ],
    relatedWords: [
      { jp: 'いぬ', reading: 'inu', meaning: 'Dog', highlight: 'ぬ' },
      { jp: 'ぬの', reading: 'nuno', meaning: 'Cloth / Fabric', highlight: 'ぬ' }
    ]
  },
  {
    id: 'h-ne',
    track: 'hiragana',
    category: 'basic',
    char: 'ね',
    romaji: 'ne',
    strokes: 2,
    mnemonic: 'Nelly the cat curled up with a tail loop.',
    extras: [
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'ねえ / ねい', romaji: 'nee / nei', note: 'おねえさん (older sister)' }] }
    ],
    relatedWords: [
      { jp: 'ねこ', reading: 'neko', meaning: 'Cat', highlight: 'ね' },
      { jp: 'おねえさん', reading: 'oneesan', meaning: 'Older sister (Long ねえ)', highlight: 'ねえ' },
      { jp: 'ねる', reading: 'neru', meaning: 'To sleep', highlight: 'ね' }
    ]
  },
  {
    id: 'h-no',
    track: 'hiragana',
    category: 'basic',
    char: 'の',
    romaji: 'no',
    strokes: 1,
    mnemonic: 'A classic "No Entry" slash inside a circle.',
    extras: [
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'のう', romaji: 'nou', note: 'きのう (yesterday)' }] }
    ],
    relatedWords: [
      { jp: 'のみもの', reading: 'nomimono', meaning: 'Drink / Beverage', highlight: 'の' },
      { jp: 'きのう', reading: 'kinou', meaning: 'Yesterday (Long のう)', highlight: 'のう' }
    ]
  },

  // --- H-ROW ---
  {
    id: 'h-ha',
    track: 'hiragana',
    category: 'basic',
    char: 'は',
    romaji: 'ha',
    strokes: 3,
    mnemonic: 'Looks like the letter "H" next to a lowercase "a" — "Ha!"',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ば', romaji: 'ba', note: 'h → b voiced sound' }] },
      { label: 'Handakuten (Semi-voiced)', badge: 'Handakuten ゜', items: [{ char: 'ぱ', romaji: 'pa', note: 'h → p crisp pop sound' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'はあ / ばあ / ぱあ', romaji: 'haa / baa / paa', note: 'おばあさん (grandmother)' }] }
    ],
    relatedWords: [
      { jp: 'はな', reading: 'hana', meaning: 'Flower / Nose', highlight: 'は' },
      { jp: 'かばん', reading: 'kaban', meaning: 'Bag (Dakuten ば)', highlight: 'ば' },
      { jp: 'いっぱい', reading: 'ippai', meaning: 'Full / A lot (Handakuten ぱ)', highlight: 'ぱ' }
    ]
  },
  {
    id: 'h-hi',
    track: 'hiragana',
    category: 'basic',
    char: 'ひ',
    romaji: 'hi',
    strokes: 1,
    mnemonic: 'A big smiling mouth grinning "Hee-hee!"',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'び', romaji: 'bi', note: 'Voiced "bi"' }] },
      { label: 'Handakuten (Semi-voiced)', badge: 'Handakuten ゜', items: [{ char: 'ぴ', romaji: 'pi', note: 'Crisp "pi"' }] },
      { label: 'Small Yōon Glides', badge: 'Small', items: [
        { char: 'ひゃ / びゃ / ぴゃ', romaji: 'hya / bya / pya' },
        { char: 'ひゅ / びゅ / ぴゅ', romaji: 'hyu / byu / pyu' },
        { char: 'ひょ / びょ / ぴょ', romaji: 'hyo / byo / pyo' }
      ]}
    ],
    relatedWords: [
      { jp: 'ひと', reading: 'hito', meaning: 'Person', highlight: 'ひ' },
      { jp: 'びょういん', reading: 'byouin', meaning: 'Hospital (Dakuten び + Small ょ)', highlight: 'びょ' },
      { jp: 'えんぴつ', reading: 'enpitsu', meaning: 'Pencil (Handakuten ぴ)', highlight: 'ぴ' }
    ]
  },
  {
    id: 'h-fu',
    track: 'hiragana',
    category: 'basic',
    char: 'ふ',
    romaji: 'fu',
    strokes: 4,
    mnemonic: 'Mount Fuji with wisps of cloud on either side.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ぶ', romaji: 'bu', note: 'Voiced "bu"' }] },
      { label: 'Handakuten (Semi-voiced)', badge: 'Handakuten ゜', items: [{ char: 'ぷ', romaji: 'pu', note: 'Crisp "pu"' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'ふう / ぶう / ぷう', romaji: 'fuu / buu / puu', note: 'ふうとう (envelope)' }] }
    ],
    relatedWords: [
      { jp: 'ふゆ', reading: 'fuyu', meaning: 'Winter', highlight: 'ふ' },
      { jp: 'ぶたにく', reading: 'butaniku', meaning: 'Pork (Dakuten ぶ)', highlight: 'ぶ' },
      { jp: 'てんぷら', reading: 'tenpura', meaning: 'Tempura (Handakuten ぷ)', highlight: 'ぷ' }
    ]
  },
  {
    id: 'h-he',
    track: 'hiragana',
    category: 'basic',
    char: 'へ',
    romaji: 'he',
    strokes: 1,
    mnemonic: 'Pointing up toward Heaven like a mountain peak.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'べ', romaji: 'be', note: 'Voiced "be"' }] },
      { label: 'Handakuten (Semi-voiced)', badge: 'Handakuten ゜', items: [{ char: 'ぺ', romaji: 'pe', note: 'Crisp "pe"' }] }
    ],
    relatedWords: [
      { jp: 'へや', reading: 'heya', meaning: 'Room', highlight: 'へ' },
      { jp: 'べんきょう', reading: 'benkyou', meaning: 'Study (Dakuten べ)', highlight: 'べ' },
      { jp: 'ぺこぺこ', reading: 'pekopeko', meaning: 'Starving / Hungry (Handakuten ぺ)', highlight: 'ぺ' }
    ]
  },
  {
    id: 'h-ho',
    track: 'hiragana',
    category: 'basic',
    char: 'ほ',
    romaji: 'ho',
    strokes: 4,
    mnemonic: 'Like は with a roof on top — Santa saying "Ho ho ho!"',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ぼ', romaji: 'bo', note: 'Voiced "bo"' }] },
      { label: 'Handakuten (Semi-voiced)', badge: 'Handakuten ゜', items: [{ char: 'ぽ', romaji: 'po', note: 'Crisp "po"' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'ほう / ぼう / ぽう', romaji: 'hou / bou / pou', note: 'ぼうし (hat)' }] }
    ],
    relatedWords: [
      { jp: 'ほん', reading: 'hon', meaning: 'Book', highlight: 'ほ' },
      { jp: 'ぼうし', reading: 'boushi', meaning: 'Hat (Dakuten ぼ + Long)', highlight: 'ぼう' },
      { jp: 'さんぽ', reading: 'sanpo', meaning: 'Stroll / Walk (Handakuten ぽ)', highlight: 'ぽ' }
    ]
  },

  // --- M-ROW ---
  {
    id: 'h-ma',
    track: 'hiragana',
    category: 'basic',
    char: 'ま',
    romaji: 'ma',
    strokes: 3,
    mnemonic: 'A mama holding a baby across two horizontal arms.',
    extras: [
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'まあ', romaji: 'maa', note: 'Extended with あ' }] }
    ],
    relatedWords: [
      { jp: 'まち', reading: 'machi', meaning: 'Town / City', highlight: 'ま' },
      { jp: 'まど', reading: 'mado', meaning: 'Window', highlight: 'ま' },
      { jp: 'なまえ', reading: 'namae', meaning: 'Name', highlight: 'ま' }
    ]
  },
  {
    id: 'h-mi',
    track: 'hiragana',
    category: 'basic',
    char: 'み',
    romaji: 'mi',
    strokes: 2,
    mnemonic: 'Looks like the number 21 — "Who turned 21? Me!"',
    extras: [
      { label: 'Small Yōon Glides', badge: 'Small', items: [
        { char: 'みゃ', romaji: 'mya' },
        { char: 'みゅ', romaji: 'myu' },
        { char: 'みょ', romaji: 'myo', note: 'みょうじ (surname)' }
      ]}
    ],
    relatedWords: [
      { jp: 'みず', reading: 'mizu', meaning: 'Water', highlight: 'み' },
      { jp: 'みみ', reading: 'mimi', meaning: 'Ear', highlight: 'み' },
      { jp: 'みせ', reading: 'mise', meaning: 'Shop / Store', highlight: 'み' }
    ]
  },
  {
    id: 'h-mu',
    track: 'hiragana',
    category: 'basic',
    char: 'む',
    romaji: 'mu',
    strokes: 3,
    mnemonic: 'A cow’s face saying "Mooo!" with a tail flick.',
    extras: [
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'むう', romaji: 'muu', note: 'Extended with う' }] }
    ],
    relatedWords: [
      { jp: 'むし', reading: 'mushi', meaning: 'Insect / Bug', highlight: 'む' },
      { jp: 'むずかしい', reading: 'muzukashii', meaning: 'Difficult', highlight: 'む' }
    ]
  },
  {
    id: 'h-me',
    track: 'hiragana',
    category: 'basic',
    char: 'め',
    romaji: 'me',
    strokes: 2,
    mnemonic: 'An oval eye (め literally means "eye" in Japanese!).',
    extras: [
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'めい', romaji: 'mei', note: 'ゆうめい (famous)' }] }
    ],
    relatedWords: [
      { jp: 'め', reading: 'me', meaning: 'Eye', highlight: 'め' },
      { jp: 'あめ', reading: 'ame', meaning: 'Rain / Candy', highlight: 'め' },
      { jp: 'ゆうめい', reading: 'yuumei', meaning: 'Famous (Long めい)', highlight: 'めい' }
    ]
  },
  {
    id: 'h-mo',
    track: 'hiragana',
    category: 'basic',
    char: 'も',
    romaji: 'mo',
    strokes: 3,
    mnemonic: 'A fishhook with two worms — catching "more" fish.',
    extras: [
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'もう', romaji: 'mou', note: 'もうすぐ (soon)' }] }
    ],
    relatedWords: [
      { jp: 'もり', reading: 'mori', meaning: 'Forest', highlight: 'も' },
      { jp: 'もの', reading: 'mono', meaning: 'Thing / Object', highlight: 'も' },
      { jp: 'もう', reading: 'mou', meaning: 'Already / More (Long もう)', highlight: 'もう' }
    ]
  },

  // --- Y-ROW ---
  {
    id: 'h-ya',
    track: 'hiragana',
    category: 'basic',
    char: 'や',
    romaji: 'ya',
    strokes: 3,
    mnemonic: 'A yak’s head with horns and a curved snout.',
    extras: [
      { label: 'Small Yōon Glide Form', badge: 'Small ゃ', items: [{ char: 'ゃ', romaji: '-ya', note: 'Shrinks after -i kana: きゃ (kya), しゃ (sha), ちゃ (cha)' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'やあ', romaji: 'yaa', note: 'やあ (Hey!)' }] }
    ],
    relatedWords: [
      { jp: 'やま', reading: 'yama', meaning: 'Mountain', highlight: 'や' },
      { jp: 'やさい', reading: 'yasai', meaning: 'Vegetables', highlight: 'や' },
      { jp: 'おちゃ', reading: 'ocha', meaning: 'Tea (Uses small ゃ)', highlight: 'ちゃ' }
    ]
  },
  {
    id: 'h-yu',
    track: 'hiragana',
    category: 'basic',
    char: 'ゆ',
    romaji: 'yu',
    strokes: 2,
    mnemonic: 'A tropical fish swimming in hot spring water (ゆ = hot water).',
    extras: [
      { label: 'Small Yōon Glide Form', badge: 'Small ゅ', items: [{ char: 'ゅ', romaji: '-yu', note: 'Shrinks after -i kana: きゅ (kyu), しゅ (shu), ちゅ (chu)' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'ゆう', romaji: 'yuu', note: 'ゆうびんきょく (post office)' }] }
    ],
    relatedWords: [
      { jp: 'ゆき', reading: 'yuki', meaning: 'Snow', highlight: 'ゆ' },
      { jp: 'ゆめ', reading: 'yume', meaning: 'Dream', highlight: 'ゆ' },
      { jp: 'ゆうめい', reading: 'yuumei', meaning: 'Famous (Long ゆう)', highlight: 'ゆう' }
    ]
  },
  {
    id: 'h-yo',
    track: 'hiragana',
    category: 'basic',
    char: 'よ',
    romaji: 'yo',
    strokes: 2,
    mnemonic: 'A yo-yo dangling from a finger.',
    extras: [
      { label: 'Small Yōon Glide Form', badge: 'Small ょ', items: [{ char: 'ょ', romaji: '-yo', note: 'Shrinks after -i kana: きょ (kyo), しょ (sho), ちょ (cho)' }] },
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'よう', romaji: 'you', note: 'ようこそ (welcome)' }] }
    ],
    relatedWords: [
      { jp: 'よる', reading: 'yoru', meaning: 'Night', highlight: 'よ' },
      { jp: 'よむ', reading: 'yomu', meaning: 'To read', highlight: 'よ' },
      { jp: 'きょう', reading: 'kyou', meaning: 'Today (Small ょ + Long う)', highlight: 'きょ' }
    ]
  },

  // --- R-ROW ---
  {
    id: 'h-ra',
    track: 'hiragana',
    category: 'basic',
    char: 'ら',
    romaji: 'ra',
    strokes: 2,
    mnemonic: 'A rabbit sitting with ears perked up.',
    extras: [
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'らあ', romaji: 'raa', note: 'Extended with あ' }] }
    ],
    relatedWords: [
      { jp: 'らいねん', reading: 'rainen', meaning: 'Next year', highlight: 'ら' },
      { jp: 'さくら', reading: 'sakura', meaning: 'Cherry blossom', highlight: 'ら' }
    ]
  },
  {
    id: 'h-ri',
    track: 'hiragana',
    category: 'basic',
    char: 'り',
    romaji: 'ri',
    strokes: 2,
    mnemonic: 'Two reeds swaying in a river.',
    extras: [
      { label: 'Small Yōon Glides', badge: 'Small', items: [
        { char: 'りゃ', romaji: 'rya', note: 'りゃくご (abbreviation)' },
        { char: 'りゅ', romaji: 'ryu', note: 'りゅうがくせい (exchange student)' },
        { char: 'りょ', romaji: 'ryo', note: 'りょこう (travel)' }
      ]}
    ],
    relatedWords: [
      { jp: 'りんご', reading: 'ringo', meaning: 'Apple', highlight: 'り' },
      { jp: 'りょこう', reading: 'ryokou', meaning: 'Travel / Trip (Small ょ)', highlight: 'りょ' },
      { jp: 'りょうり', reading: 'ryouri', meaning: 'Cooking / Cuisine', highlight: 'り' }
    ]
  },
  {
    id: 'h-ru',
    track: 'hiragana',
    category: 'basic',
    char: 'る',
    romaji: 'ru',
    strokes: 1,
    mnemonic: 'A loop at the bottom — like ろ holding a ruby.',
    extras: [
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'るう', romaji: 'ruu', note: 'Extended with う' }] }
    ],
    relatedWords: [
      { jp: 'くるま', reading: 'kuruma', meaning: 'Car', highlight: 'る' },
      { jp: 'はる', reading: 'haru', meaning: 'Spring', highlight: 'る' },
      { jp: 'みる', reading: 'miru', meaning: 'To see / watch', highlight: 'る' }
    ]
  },
  {
    id: 'h-re',
    track: 'hiragana',
    category: 'basic',
    char: 'れ',
    romaji: 're',
    strokes: 2,
    mnemonic: 'A reindeer kicking its back leg out.',
    extras: [
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'れい', romaji: 'rei', note: 'れいぞうこ (refrigerator)' }] }
    ],
    relatedWords: [
      { jp: 'れきし', reading: 'rekishi', meaning: 'History', highlight: 'れ' },
      { jp: 'きれい', reading: 'kirei', meaning: 'Pretty / Clean (Long れい)', highlight: 'れい' }
    ]
  },
  {
    id: 'h-ro',
    track: 'hiragana',
    category: 'basic',
    char: 'ろ',
    romaji: 'ro',
    strokes: 1,
    mnemonic: 'Just like る, but robbed of its ruby loop at the end!',
    extras: [
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'ろう', romaji: 'rou', note: 'ろうか (hallway)' }] }
    ],
    relatedWords: [
      { jp: 'ろく', reading: 'roku', meaning: 'Six (6)', highlight: 'ろ' },
      { jp: 'しろい', reading: 'shiroi', meaning: 'White', highlight: 'ろ' }
    ]
  },

  // --- W-ROW & N ---
  {
    id: 'h-wa',
    track: 'hiragana',
    category: 'basic',
    char: 'わ',
    romaji: 'wa',
    strokes: 2,
    mnemonic: 'A white swan with a curved wing.',
    extras: [
      { label: 'Long Vowel', badge: 'Long', items: [{ char: 'わあ', romaji: 'waa', note: 'わあ (Wow!)' }] }
    ],
    relatedWords: [
      { jp: 'わたし', reading: 'watashi', meaning: 'I / Me', highlight: 'わ' },
      { jp: 'でんわ', reading: 'denwa', meaning: 'Telephone', highlight: 'わ' }
    ]
  },
  {
    id: 'h-wo',
    track: 'hiragana',
    category: 'basic',
    char: 'を',
    romaji: 'wo (o)',
    strokes: 3,
    mnemonic: 'Someone saying "Whoa!" while stepping over a hurdle. Used exclusively as the object particle.',
    extras: [
      { label: 'Grammar Particle Rule', badge: 'Particle', items: [{ char: '〜を', romaji: 'o', note: 'Pronounced "o" in modern speech; marks direct object' }] }
    ],
    relatedWords: [
      { jp: 'みずをのむ', reading: 'mizu o nomu', meaning: 'To drink water', highlight: 'を' },
      { jp: 'ほんをよむ', reading: 'hon o yomu', meaning: 'To read a book', highlight: 'を' }
    ]
  },
  {
    id: 'h-n',
    track: 'hiragana',
    category: 'basic',
    char: 'ん',
    romaji: 'n',
    strokes: 1,
    mnemonic: 'Looks just like a cursive lowercase "n"!',
    extras: [
      { label: 'Syllabic Mora Rule', badge: 'Special', items: [{ char: 'ん', romaji: 'n / m', note: 'Takes 1 full beat; sounds like "m" before b/p/m (e.g. しんぶん)' }] }
    ],
    relatedWords: [
      { jp: 'にほん', reading: 'nihon', meaning: 'Japan', highlight: 'ん' },
      { jp: 'しんぶん', reading: 'shinbun', meaning: 'Newspaper', highlight: 'ん' },
      { jp: 'てんき', reading: 'tenki', meaning: 'Weather', highlight: 'ん' }
    ]
  },

  // ==================== KATAKANA (ALL 46 BASIC CHARACTERS) ====================
  // --- VOWELS (A-ROW) ---
  {
    id: 'k-a',
    track: 'katakana',
    category: 'basic',
    char: 'ア',
    romaji: 'a',
    strokes: 2,
    mnemonic: 'An Axe blade angled to the left.',
    extras: [
      { label: 'Small Vowel', badge: 'Small', items: [{ char: 'ァ', romaji: 'a (small)', note: 'Used in ファ (fa) / ヴァ (va)' }] },
      { label: 'Long Vowel Mark (Chōonpu)', badge: 'Long ー', items: [{ char: 'アー', romaji: 'aa', note: 'Katakana uses ー to extend any vowel!' }] }
    ],
    relatedWords: [
      { jp: 'アメリカ', reading: 'Amerika', meaning: 'America', highlight: 'ア' },
      { jp: 'アイス', reading: 'aisu', meaning: 'Ice cream', highlight: 'ア' },
      { jp: 'アート', reading: 'aato', meaning: 'Art (Long mark ー)', highlight: 'アー' }
    ]
  },
  {
    id: 'k-i',
    track: 'katakana',
    category: 'basic',
    char: 'イ',
    romaji: 'i',
    strokes: 2,
    mnemonic: 'An Easel standing upright.',
    extras: [
      { label: 'Small Vowel', badge: 'Small', items: [{ char: 'ィ', romaji: 'i (small)', note: 'Used in ティ (ti) / フィ (fi)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'イー', romaji: 'ii', note: 'イーメール (email)' }] }
    ],
    relatedWords: [
      { jp: 'インド', reading: 'Indo', meaning: 'India', highlight: 'イ' },
      { jp: 'トイレ', reading: 'toire', meaning: 'Restroom', highlight: 'イ' }
    ]
  },
  {
    id: 'k-u',
    track: 'katakana',
    category: 'basic',
    char: 'ウ',
    romaji: 'u',
    strokes: 3,
    mnemonic: 'Angular version of Hiragana う with a flat top.',
    extras: [
      { label: 'Dakuten (Special V-sound)', badge: 'Dakuten ゛', items: [{ char: 'ヴ', romaji: 'vu', note: 'Used for foreign "v" sounds like ヴァイオリン' }] },
      { label: 'Small Vowel', badge: 'Small', items: [{ char: 'ゥ', romaji: 'u (small)', note: 'Used in トゥ (tu)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ウー', romaji: 'uu', note: 'ウーロンちゃ (Oolong tea)' }] }
    ],
    relatedWords: [
      { jp: 'ウイルス', reading: 'uirusu', meaning: 'Virus', highlight: 'ウ' },
      { jp: 'ヴァイオリン', reading: 'vaiorin', meaning: 'Violin (Dakuten ヴ)', highlight: 'ヴ' }
    ]
  },
  {
    id: 'k-e',
    track: 'katakana',
    category: 'basic',
    char: 'エ',
    romaji: 'e',
    strokes: 3,
    mnemonic: 'An Elevator shaft or engineering I-beam.',
    extras: [
      { label: 'Small Vowel', badge: 'Small', items: [{ char: 'ェ', romaji: 'e (small)', note: 'Used in チェ (che) / シェ (she)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'エー', romaji: 'ee', note: 'エース (ace)' }] }
    ],
    relatedWords: [
      { jp: 'エレベーター', reading: 'erebeetaa', meaning: 'Elevator (Long ー)', highlight: 'エ' },
      { jp: 'エアコン', reading: 'eakon', meaning: 'Air conditioner', highlight: 'エ' }
    ]
  },
  {
    id: 'k-o',
    track: 'katakana',
    category: 'basic',
    char: 'オ',
    romaji: 'o',
    strokes: 3,
    mnemonic: 'An Opera singer throwing arms out.',
    extras: [
      { label: 'Small Vowel', badge: 'Small', items: [{ char: 'ォ', romaji: 'o (small)', note: 'Used in フォ (fo) / ウォ (wo)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'オー', romaji: 'oo', note: 'オーストラリア (Australia)' }] }
    ],
    relatedWords: [
      { jp: 'オレンジ', reading: 'orenji', meaning: 'Orange', highlight: 'オ' },
      { jp: 'オーディオ', reading: 'oodio', meaning: 'Audio (Long ー)', highlight: 'オー' }
    ]
  },

  // --- K-ROW ---
  {
    id: 'k-ka',
    track: 'katakana',
    category: 'basic',
    char: 'カ',
    romaji: 'ka',
    strokes: 2,
    mnemonic: 'Sharp angular version of Hiragana か (without the dot).',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ガ', romaji: 'ga', note: 'k → g voiced sound' }] },
      { label: 'Small / Contracted', badge: 'Small', items: [{ char: 'キャ / ギャ', romaji: 'kya / gya' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'カー / ガー', romaji: 'kaa / gaa', note: 'カード (card)' }] }
    ],
    relatedWords: [
      { jp: 'カメラ', reading: 'kamera', meaning: 'Camera', highlight: 'カ' },
      { jp: 'ガラス', reading: 'garasu', meaning: 'Glass (Dakuten ガ)', highlight: 'ガ' },
      { jp: 'カード', reading: 'kaado', meaning: 'Card (Long ー)', highlight: 'カー' }
    ]
  },
  {
    id: 'k-ki',
    track: 'katakana',
    category: 'basic',
    char: 'キ',
    romaji: 'ki',
    strokes: 3,
    mnemonic: 'Top half of the Hiragana key き.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ギ', romaji: 'gi', note: 'Hard "gi" (ギター)' }] },
      { label: 'Small Yōon Glides', badge: 'Small', items: [
        { char: 'キャ / ギャ', romaji: 'kya / gya' },
        { char: 'キュ / ギュ', romaji: 'kyu / gyu' },
        { char: 'キョ / ギョ', romaji: 'kyo / gyo' }
      ]},
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'キー / ギー', romaji: 'kii / gii', note: 'キーボード (keyboard)' }] }
    ],
    relatedWords: [
      { jp: 'キーボード', reading: 'kiiboodo', meaning: 'Keyboard (Long ー)', highlight: 'キー' },
      { jp: 'ギター', reading: 'gitaa', meaning: 'Guitar (Dakuten ギ)', highlight: 'ギ' }
    ]
  },
  {
    id: 'k-ku',
    track: 'katakana',
    category: 'basic',
    char: 'ク',
    romaji: 'ku',
    strokes: 2,
    mnemonic: 'A cook’s tall chef hat.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'グ', romaji: 'gu', note: 'Voiced "gu" (グループ)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'クー / グー', romaji: 'kuu / guu', note: 'クーラー (cooler/AC)' }] }
    ],
    relatedWords: [
      { jp: 'クラス', reading: 'kurasu', meaning: 'Class', highlight: 'ク' },
      { jp: 'グループ', reading: 'guruupu', meaning: 'Group (Dakuten グ + Long)', highlight: 'グルー' }
    ]
  },
  {
    id: 'k-ke',
    track: 'katakana',
    category: 'basic',
    char: 'ケ',
    romaji: 'ke',
    strokes: 3,
    mnemonic: 'Looks like the letter "K" leaning slightly.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ゲ', romaji: 'ge', note: 'Hard "ge" (ゲーム)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ケー / ゲー', romaji: 'kee / gee', note: 'ケーキ (cake)' }] }
    ],
    relatedWords: [
      { jp: 'ケーキ', reading: 'keeki', meaning: 'Cake (Long ー)', highlight: 'ケー' },
      { jp: 'ゲーム', reading: 'geemu', meaning: 'Game (Dakuten ゲ + Long)', highlight: 'ゲー' }
    ]
  },
  {
    id: 'k-ko',
    track: 'katakana',
    category: 'basic',
    char: 'コ',
    romaji: 'ko',
    strokes: 2,
    mnemonic: 'Two corners of a square.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ゴ', romaji: 'go', note: 'Voiced "go" (ゴルフ)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'コー / ゴー', romaji: 'koo / goo', note: 'コーヒー (coffee)' }] }
    ],
    relatedWords: [
      { jp: 'コーヒー', reading: 'koohii', meaning: 'Coffee (Long ー)', highlight: 'コー' },
      { jp: 'ゴルフ', reading: 'gorufu', meaning: 'Golf (Dakuten ゴ)', highlight: 'ゴ' }
    ]
  },

  // --- S-ROW ---
  {
    id: 'k-sa',
    track: 'katakana',
    category: 'basic',
    char: 'サ',
    romaji: 'sa',
    strokes: 3,
    mnemonic: 'Two plants sprouting in a garden (salad = サラダ).',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ザ', romaji: 'za', note: 'Voiced "za"' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'サー / ザー', romaji: 'saa / zaa', note: 'サービス (service)' }] }
    ],
    relatedWords: [
      { jp: 'サラダ', reading: 'sarada', meaning: 'Salad', highlight: 'サ' },
      { jp: 'ピザ', reading: 'piza', meaning: 'Pizza (Dakuten ザ)', highlight: 'ザ' },
      { jp: 'サッカー', reading: 'sakkaa', meaning: 'Soccer / Football', highlight: 'サ' }
    ]
  },
  {
    id: 'k-shi',
    track: 'katakana',
    category: 'basic',
    char: 'シ',
    romaji: 'shi',
    strokes: 3,
    mnemonic: 'A smiley face winking — strokes sweep UPWARD from bottom-left (unlike ツ).',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ジ', romaji: 'ji', note: 'Voiced "ji" (ジーンズ)' }] },
      { label: 'Small Yōon Glides', badge: 'Small', items: [
        { char: 'シャ / ジャ', romaji: 'sha / ja' },
        { char: 'シュ / ジュ', romaji: 'shu / ju' },
        { char: 'ショ / ジョ', romaji: 'sho / jo' }
      ]},
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'シー / ジー', romaji: 'shii / jii', note: 'シート (seat / sheet)' }] }
    ],
    relatedWords: [
      { jp: 'シャツ', reading: 'shatsu', meaning: 'Shirt (Small ャ)', highlight: 'シャ' },
      { jp: 'ジュース', reading: 'juusu', meaning: 'Juice (Dakuten ジ + Small ュ)', highlight: 'ジュー' },
      { jp: 'タクシー', reading: 'takushii', meaning: 'Taxi (Long ー)', highlight: 'シー' }
    ]
  },
  {
    id: 'k-su',
    track: 'katakana',
    category: 'basic',
    char: 'ス',
    romaji: 'su',
    strokes: 2,
    mnemonic: 'A skier zooming down a slope.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ズ', romaji: 'zu', note: 'Voiced "zu" (チーズ)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'スー / ズー', romaji: 'suu / zuu', note: 'スーパー (supermarket)' }] }
    ],
    relatedWords: [
      { jp: 'スポーツ', reading: 'supootsu', meaning: 'Sports', highlight: 'ス' },
      { jp: 'チーズ', reading: 'chiizu', meaning: 'Cheese (Dakuten ズ)', highlight: 'ズ' },
      { jp: 'スープ', reading: 'suupu', meaning: 'Soup (Long ー)', highlight: 'スー' }
    ]
  },
  {
    id: 'k-se',
    track: 'katakana',
    category: 'basic',
    char: 'セ',
    romaji: 'se',
    strokes: 2,
    mnemonic: 'Angular version of Hiragana せ without the vertical bar.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ゼ', romaji: 'ze', note: 'Voiced "ze" (ゼロ)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'セー / ゼー', romaji: 'see / zee', note: 'セーター (sweater)' }] }
    ],
    relatedWords: [
      { jp: 'セーター', reading: 'seetaa', meaning: 'Sweater (Long ー)', highlight: 'セー' },
      { jp: 'ゼロ', reading: 'zero', meaning: 'Zero (Dakuten ゼ)', highlight: 'ゼ' }
    ]
  },
  {
    id: 'k-so',
    track: 'katakana',
    category: 'basic',
    char: 'ソ',
    romaji: 'so',
    strokes: 2,
    mnemonic: 'One needle and thread — strokes angle DOWNWARD (unlike ン).',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ゾ', romaji: 'zo', note: 'Voiced "zo"' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ソー / ゾー', romaji: 'soo / zoo', note: 'ソース (sauce)' }] }
    ],
    relatedWords: [
      { jp: 'ソファー', reading: 'sofaa', meaning: 'Sofa', highlight: 'ソ' },
      { jp: 'ソース', reading: 'soosu', meaning: 'Sauce (Long ー)', highlight: 'ソー' }
    ]
  },

  // --- T-ROW ---
  {
    id: 'k-ta',
    track: 'katakana',
    category: 'basic',
    char: 'タ',
    romaji: 'ta',
    strokes: 3,
    mnemonic: 'A tablet or tag hanging down.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ダ', romaji: 'da', note: 'Voiced "da" (ダンス)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ター / ダー', romaji: 'taa / daa', note: 'タクシー (taxi)' }] }
    ],
    relatedWords: [
      { jp: 'タクシー', reading: 'takushii', meaning: 'Taxi', highlight: 'タ' },
      { jp: 'ダンス', reading: 'dansu', meaning: 'Dance (Dakuten ダ)', highlight: 'ダ' }
    ]
  },
  {
    id: 'k-chi',
    track: 'katakana',
    category: 'basic',
    char: 'チ',
    romaji: 'chi',
    strokes: 3,
    mnemonic: 'A cheerleader holding pom-poms.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ヂ', romaji: 'ji / dji', note: 'Rare voiced form' }] },
      { label: 'Small Yōon Glides', badge: 'Small', items: [
        { char: 'チャ', romaji: 'cha', note: 'チャンス (chance)' },
        { char: 'チュ', romaji: 'chu', note: 'チューリップ (tulip)' },
        { char: 'チョ', romaji: 'cho', note: 'チョコレート (chocolate)' }
      ]},
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'チー', romaji: 'chii', note: 'チーム (team)' }] }
    ],
    relatedWords: [
      { jp: 'チケット', reading: 'chiketto', meaning: 'Ticket', highlight: 'チ' },
      { jp: 'チョコレート', reading: 'chokoreeto', meaning: 'Chocolate (Small ョ)', highlight: 'チョ' },
      { jp: 'チーム', reading: 'chiimu', meaning: 'Team (Long ー)', highlight: 'チー' }
    ]
  },
  {
    id: 'k-tsu',
    track: 'katakana',
    category: 'basic',
    char: 'ツ',
    romaji: 'tsu',
    strokes: 3,
    mnemonic: 'Two droplets falling DOWNWARD into a bowl (strokes go top-to-bottom, unlike シ).',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ヅ', romaji: 'zu', note: 'Rare voiced form' }] },
      { label: 'Small Sokuon (Geminate)', badge: 'Small ッ', items: [{ char: 'ッ', romaji: '(double consonant)', note: 'Doubles next consonant: カップ (kappu)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ツー', romaji: 'tsuu', note: 'ツアー (tour)' }] }
    ],
    relatedWords: [
      { jp: 'ツアー', reading: 'tsuaa', meaning: 'Tour (Long ー)', highlight: 'ツー' },
      { jp: 'カップ', reading: 'kappu', meaning: 'Cup (Small ッ)', highlight: 'ッ' },
      { jp: 'シャツ', reading: 'shatsu', meaning: 'Shirt', highlight: 'ツ' }
    ]
  },
  {
    id: 'k-te',
    track: 'katakana',
    category: 'basic',
    char: 'テ',
    romaji: 'te',
    strokes: 3,
    mnemonic: 'A telephone pole with two crossbars.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'デ', romaji: 'de', note: 'Voiced "de" (デパート)' }] },
      { label: 'Small Vowel Combo', badge: 'Small', items: [{ char: 'ティ / ディ', romaji: 'ti / di', note: 'パーティー (party), ディナー (dinner)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'テー / デー', romaji: 'tee / dee', note: 'テーブル (table)' }] }
    ],
    relatedWords: [
      { jp: 'テレビ', reading: 'terebi', meaning: 'Television', highlight: 'テ' },
      { jp: 'デパート', reading: 'depaato', meaning: 'Department store (Dakuten デ)', highlight: 'デ' },
      { jp: 'テーブル', reading: 'teeburu', meaning: 'Table (Long ー)', highlight: 'テー' }
    ]
  },
  {
    id: 'k-to',
    track: 'katakana',
    category: 'basic',
    char: 'ト',
    romaji: 'to',
    strokes: 2,
    mnemonic: 'A totem pole with a branch sticking right.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ド', romaji: 'do', note: 'Voiced "do" (ドア)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'トー / ドー', romaji: 'too / doo', note: 'トースト (toast)' }] }
    ],
    relatedWords: [
      { jp: 'トマト', reading: 'tomato', meaning: 'Tomato', highlight: 'ト' },
      { jp: 'ドア', reading: 'doa', meaning: 'Door (Dakuten ド)', highlight: 'ド' },
      { jp: 'ノート', reading: 'nooto', meaning: 'Notebook', highlight: 'ト' }
    ]
  },

  // --- N-ROW ---
  {
    id: 'k-na',
    track: 'katakana',
    category: 'basic',
    char: 'ナ',
    romaji: 'na',
    strokes: 2,
    mnemonic: 'A sharp knife blade crossing a handle.',
    extras: [
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ナー', romaji: 'naa', note: 'ナース (nurse)' }] }
    ],
    relatedWords: [
      { jp: 'ナイフ', reading: 'naifu', meaning: 'Knife', highlight: 'ナ' },
      { jp: 'バナナ', reading: 'banana', meaning: 'Banana', highlight: 'ナ' }
    ]
  },
  {
    id: 'k-ni',
    track: 'katakana',
    category: 'basic',
    char: 'ニ',
    romaji: 'ni',
    strokes: 2,
    mnemonic: 'Two needles (also identical to the Kanji 二 for two!).',
    extras: [
      { label: 'Small Yōon Glides', badge: 'Small', items: [
        { char: 'ニャ', romaji: 'nya' },
        { char: 'ニュ', romaji: 'nyu', note: 'ニュース (news)' },
        { char: 'ニョ', romaji: 'nyo' }
      ]},
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ニー', romaji: 'nii', note: 'スニーカー (sneakers)' }] }
    ],
    relatedWords: [
      { jp: 'ニュース', reading: 'nyuusu', meaning: 'News (Small ュ + Long ー)', highlight: 'ニュー' },
      { jp: 'テニス', reading: 'tenisu', meaning: 'Tennis', highlight: 'ニ' }
    ]
  },
  {
    id: 'k-nu',
    track: 'katakana',
    category: 'basic',
    char: 'ヌ',
    romaji: 'nu',
    strokes: 2,
    mnemonic: 'Chopsticks picking up a single noodle.',
    extras: [
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ヌー', romaji: 'nuu', note: 'ヌードル (noodle)' }] }
    ],
    relatedWords: [
      { jp: 'ヌードル', reading: 'nuudoru', meaning: 'Noodle (Long ー)', highlight: 'ヌー' },
      { jp: 'カヌー', reading: 'kanuu', meaning: 'Canoe', highlight: 'ヌー' }
    ]
  },
  {
    id: 'k-ne',
    track: 'katakana',
    category: 'basic',
    char: 'ネ',
    romaji: 'ne',
    strokes: 4,
    mnemonic: 'A necktie hanging from a collar.',
    extras: [
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ネー', romaji: 'nee', note: 'ネーミング (naming)' }] }
    ],
    relatedWords: [
      { jp: 'ネクタイ', reading: 'nekutai', meaning: 'Necktie', highlight: 'ネ' },
      { jp: 'インターネット', reading: 'intaanetto', meaning: 'Internet', highlight: 'ネ' }
    ]
  },
  {
    id: 'k-no',
    track: 'katakana',
    category: 'basic',
    char: 'ノ',
    romaji: 'no',
    strokes: 1,
    mnemonic: 'Just the diagonal slash from Hiragana の.',
    extras: [
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ノー', romaji: 'noo', note: 'ノート (notebook)' }] }
    ],
    relatedWords: [
      { jp: 'ノート', reading: 'nooto', meaning: 'Notebook (Long ー)', highlight: 'ノー' },
      { jp: 'ピアノ', reading: 'piano', meaning: 'Piano', highlight: 'ノ' }
    ]
  },

  // --- H-ROW ---
  {
    id: 'k-ha',
    track: 'katakana',
    category: 'basic',
    char: 'ハ',
    romaji: 'ha',
    strokes: 2,
    mnemonic: 'Two halves of a roof — "Ha!"',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'バ', romaji: 'ba', note: 'Voiced "ba" (バス)' }] },
      { label: 'Handakuten (Semi-voiced)', badge: 'Handakuten ゜', items: [{ char: 'パ', romaji: 'pa', note: 'Crisp "pa" (パン)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ハー / バー / パー', romaji: 'haa / baa / paa', note: 'パーティー (party)' }] }
    ],
    relatedWords: [
      { jp: 'ハンバーガー', reading: 'hanbaagaa', meaning: 'Hamburger (Dakuten バ)', highlight: 'バ' },
      { jp: 'パソコン', reading: 'pasokon', meaning: 'Personal Computer (Handakuten パ)', highlight: 'パ' },
      { jp: 'バス', reading: 'basu', meaning: 'Bus (Dakuten バ)', highlight: 'バ' }
    ]
  },
  {
    id: 'k-hi',
    track: 'katakana',
    category: 'basic',
    char: 'ヒ',
    romaji: 'hi',
    strokes: 2,
    mnemonic: 'A heel of a shoe.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ビ', romaji: 'bi', note: 'Voiced "bi" (ビール)' }] },
      { label: 'Handakuten (Semi-voiced)', badge: 'Handakuten ゜', items: [{ char: 'ピ', romaji: 'pi', note: 'Crisp "pi" (ピザ)' }] },
      { label: 'Small Yōon Glides', badge: 'Small', items: [
        { char: 'ヒャ / ビャ / ピャ', romaji: 'hya / bya / pya' },
        { char: 'ヒュ / ビュ / ピュ', romaji: 'hyu / byu / pyu', note: 'コンピュータ (computer)' },
        { char: 'ヒョ / ビョ / ピョ', romaji: 'hyo / byo / pyo' }
      ]}
    ],
    relatedWords: [
      { jp: 'コーヒー', reading: 'koohii', meaning: 'Coffee (Long ー)', highlight: 'ヒー' },
      { jp: 'ビール', reading: 'biiru', meaning: 'Beer (Dakuten ビ + Long)', highlight: 'ビー' },
      { jp: 'ピアノ', reading: 'piano', meaning: 'Piano (Handakuten ピ)', highlight: 'ピ' }
    ]
  },
  {
    id: 'k-fu',
    track: 'katakana',
    category: 'basic',
    char: 'フ',
    romaji: 'fu',
    strokes: 1,
    mnemonic: 'A flag flapping to the left.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ブ', romaji: 'bu', note: 'Voiced "bu" (ブログ)' }] },
      { label: 'Handakuten (Semi-voiced)', badge: 'Handakuten ゜', items: [{ char: 'プ', romaji: 'pu', note: 'Crisp "pu" (プール)' }] },
      { label: 'Small Vowel Combos', badge: 'Small', items: [{ char: 'ファ / フィ / フェ / フォ', romaji: 'fa / fi / fe / fo', note: 'ファイル (file), フォーク (fork)' }] }
    ],
    relatedWords: [
      { jp: 'フォーク', reading: 'fooku', meaning: 'Fork (Small ォ + Long)', highlight: 'フォー' },
      { jp: 'ブログ', reading: 'burogu', meaning: 'Blog (Dakuten ブ)', highlight: 'ブ' },
      { jp: 'プール', reading: 'puuru', meaning: 'Swimming pool (Handakuten プ)', highlight: 'プー' }
    ]
  },
  {
    id: 'k-he',
    track: 'katakana',
    category: 'basic',
    char: 'ヘ',
    romaji: 'he',
    strokes: 1,
    mnemonic: 'Identical to Hiragana へ — pointing to Heaven!',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ベ', romaji: 'be', note: 'Voiced "be" (ベッド)' }] },
      { label: 'Handakuten (Semi-voiced)', badge: 'Handakuten ゜', items: [{ char: 'ペ', romaji: 'pe', note: 'Crisp "pe" (ペン)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ヘー / ベー / ペー', romaji: 'hee / bee / pee', note: 'ページ (page)' }] }
    ],
    relatedWords: [
      { jp: 'ヘルメット', reading: 'herumetto', meaning: 'Helmet', highlight: 'ヘ' },
      { jp: 'ベッド', reading: 'beddo', meaning: 'Bed (Dakuten ベ)', highlight: 'ベ' },
      { jp: 'ペン', reading: 'pen', meaning: 'Pen (Handakuten ペ)', highlight: 'ペ' }
    ]
  },
  {
    id: 'k-ho',
    track: 'katakana',
    category: 'basic',
    char: 'ホ',
    romaji: 'ho',
    strokes: 4,
    mnemonic: 'A holy cross with rays shining on both sides.',
    extras: [
      { label: 'Dakuten (Voiced)', badge: 'Dakuten ゛', items: [{ char: 'ボ', romaji: 'bo', note: 'Voiced "bo" (ボール)' }] },
      { label: 'Handakuten (Semi-voiced)', badge: 'Handakuten ゜', items: [{ char: 'ポ', romaji: 'po', note: 'Crisp "po" (ポスト)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ホー / ボー / ポー', romaji: 'hoo / boo / poo', note: 'ホーム (home / platform)' }] }
    ],
    relatedWords: [
      { jp: 'ホテル', reading: 'hoteru', meaning: 'Hotel', highlight: 'ホ' },
      { jp: 'ボール', reading: 'booru', meaning: 'Ball (Dakuten ボ + Long)', highlight: 'ボー' },
      { jp: 'ポスト', reading: 'posuto', meaning: 'Postbox / Mail (Handakuten ポ)', highlight: 'ポ' }
    ]
  },

  // --- M-ROW ---
  {
    id: 'k-ma',
    track: 'katakana',
    category: 'basic',
    char: 'マ',
    romaji: 'ma',
    strokes: 2,
    mnemonic: 'A manta ray gliding smoothly.',
    extras: [
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'マー', romaji: 'maa', note: 'スーパーマーケット (supermarket)' }] }
    ],
    relatedWords: [
      { jp: 'マスク', reading: 'masuku', meaning: 'Mask', highlight: 'マ' },
      { jp: 'スマホ', reading: 'sumaho', meaning: 'Smartphone', highlight: 'マ' }
    ]
  },
  {
    id: 'k-mi',
    track: 'katakana',
    category: 'basic',
    char: 'ミ',
    romaji: 'mi',
    strokes: 3,
    mnemonic: 'Three missile streaks flying diagonally.',
    extras: [
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ミー', romaji: 'mii', note: 'ミーティング (meeting)' }] }
    ],
    relatedWords: [
      { jp: 'ミルク', reading: 'miruku', meaning: 'Milk', highlight: 'ミ' },
      { jp: 'ミーティング', reading: 'miitingu', meaning: 'Meeting (Long ー)', highlight: 'ミー' }
    ]
  },
  {
    id: 'k-mu',
    track: 'katakana',
    category: 'basic',
    char: 'ム',
    romaji: 'mu',
    strokes: 2,
    mnemonic: 'A muscular flexed arm.',
    extras: [
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ムー', romaji: 'muu', note: 'ムード (mood)' }] }
    ],
    relatedWords: [
      { jp: 'ゲーム', reading: 'geemu', meaning: 'Game', highlight: 'ム' },
      { jp: 'チーム', reading: 'chiimu', meaning: 'Team', highlight: 'ム' }
    ]
  },
  {
    id: 'k-me',
    track: 'katakana',
    category: 'basic',
    char: 'メ',
    romaji: 'me',
    strokes: 2,
    mnemonic: 'An X-mark over a closed eye.',
    extras: [
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'メー', romaji: 'mee', note: 'メール (email)' }] }
    ],
    relatedWords: [
      { jp: 'メール', reading: 'meeru', meaning: 'Email (Long ー)', highlight: 'メー' },
      { jp: 'メニュー', reading: 'menyuu', meaning: 'Menu', highlight: 'メ' }
    ]
  },
  {
    id: 'k-mo',
    track: 'katakana',
    category: 'basic',
    char: 'モ',
    romaji: 'mo',
    strokes: 3,
    mnemonic: 'Angular version of Hiragana も.',
    extras: [
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'モー', romaji: 'moo', note: 'モーター (motor)' }] }
    ],
    relatedWords: [
      { jp: 'メモ', reading: 'memo', meaning: 'Memo / Note', highlight: 'モ' },
      { jp: 'モニター', reading: 'monitaa', meaning: 'Monitor', highlight: 'モ' }
    ]
  },

  // --- Y-ROW ---
  {
    id: 'k-ya',
    track: 'katakana',
    category: 'basic',
    char: 'ヤ',
    romaji: 'ya',
    strokes: 2,
    mnemonic: 'Sharp angular version of Hiragana や.',
    extras: [
      { label: 'Small Yōon Glide Form', badge: 'Small ャ', items: [{ char: 'ャ', romaji: '-ya', note: 'Shrinks after -i kana: キャ (kya), シャ (sha), チャ (cha)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ヤー', romaji: 'yaa', note: 'タイヤ (tire)' }] }
    ],
    relatedWords: [
      { jp: 'タイヤ', reading: 'taiya', meaning: 'Tire', highlight: 'ヤ' },
      { jp: 'シャツ', reading: 'shatsu', meaning: 'Shirt (Uses small ャ)', highlight: 'シャ' }
    ]
  },
  {
    id: 'k-yu',
    track: 'katakana',
    category: 'basic',
    char: 'ユ',
    romaji: 'yu',
    strokes: 2,
    mnemonic: 'A U-boat periscope rising above water.',
    extras: [
      { label: 'Small Yōon Glide Form', badge: 'Small ュ', items: [{ char: 'ュ', romaji: '-yu', note: 'Shrinks after -i kana: キュ (kyu), シュ (shu), ニュ (nyu)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ユー', romaji: 'yuu', note: 'ユーザー (user)' }] }
    ],
    relatedWords: [
      { jp: 'ユーザー', reading: 'yuuzaa', meaning: 'User (Long ー)', highlight: 'ユー' },
      { jp: 'メニュー', reading: 'menyuu', meaning: 'Menu (Uses small ュ)', highlight: 'ニュ' }
    ]
  },
  {
    id: 'k-yo',
    track: 'katakana',
    category: 'basic',
    char: 'ヨ',
    romaji: 'yo',
    strokes: 3,
    mnemonic: 'A yoga mat rolled sideways (looks like a backwards E).',
    extras: [
      { label: 'Small Yōon Glide Form', badge: 'Small ョ', items: [{ char: 'ョ', romaji: '-yo', note: 'Shrinks after -i kana: キョ (kyo), ショ (sho), チョ (cho)' }] },
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ヨー', romaji: 'yoo', note: 'ヨーグルト (yogurt)' }] }
    ],
    relatedWords: [
      { jp: 'ヨーグルト', reading: 'yooguruto', meaning: 'Yogurt (Long ー)', highlight: 'ヨー' },
      { jp: 'チョコレート', reading: 'chokoreeto', meaning: 'Chocolate (Uses small ョ)', highlight: 'チョ' }
    ]
  },

  // --- R-ROW ---
  {
    id: 'k-ra',
    track: 'katakana',
    category: 'basic',
    char: 'ラ',
    romaji: 'ra',
    strokes: 2,
    mnemonic: 'A rocking chair tipping back.',
    extras: [
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ラー', romaji: 'raa', note: 'ラーメン (ramen)' }] }
    ],
    relatedWords: [
      { jp: 'ラーメン', reading: 'raamen', meaning: 'Ramen noodles (Long ー)', highlight: 'ラー' },
      { jp: 'ラジオ', reading: 'rajio', meaning: 'Radio', highlight: 'ラ' }
    ]
  },
  {
    id: 'k-ri',
    track: 'katakana',
    category: 'basic',
    char: 'リ',
    romaji: 'ri',
    strokes: 2,
    mnemonic: 'Almost identical to Hiragana り — two reeds.',
    extras: [
      { label: 'Small Yōon Glides', badge: 'Small', items: [
        { char: 'リャ', romaji: 'rya' },
        { char: 'リュ', romaji: 'ryu' },
        { char: 'リョ', romaji: 'ryo' }
      ]},
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'リー', romaji: 'rii', note: 'リーダー (leader)' }] }
    ],
    relatedWords: [
      { jp: 'リスト', reading: 'risuto', meaning: 'List', highlight: 'リ' },
      { jp: 'アプリ', reading: 'apuri', meaning: 'App / Application', highlight: 'リ' }
    ]
  },
  {
    id: 'k-ru',
    track: 'katakana',
    category: 'basic',
    char: 'ル',
    romaji: 'ru',
    strokes: 2,
    mnemonic: 'Two tree roots spreading out.',
    extras: [
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ルー', romaji: 'ruu', note: 'ルール (rule)' }] }
    ],
    relatedWords: [
      { jp: 'ルール', reading: 'ruuru', meaning: 'Rule (Long ー)', highlight: 'ルー' },
      { jp: 'ホテル', reading: 'hoteru', meaning: 'Hotel', highlight: 'ル' }
    ]
  },
  {
    id: 'k-re',
    track: 'katakana',
    category: 'basic',
    char: 'レ',
    romaji: 're',
    strokes: 1,
    mnemonic: 'Right half of ル — a razor sharp angle.',
    extras: [
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'レー', romaji: 'ree', note: 'レコード (record)' }] }
    ],
    relatedWords: [
      { jp: 'レモン', reading: 'remon', meaning: 'Lemon', highlight: 'レ' },
      { jp: 'レストラン', reading: 'resutoran', meaning: 'Restaurant', highlight: 'レ' }
    ]
  },
  {
    id: 'k-ro',
    track: 'katakana',
    category: 'basic',
    char: 'ロ',
    romaji: 'ro',
    strokes: 3,
    mnemonic: 'A square robot mouth.',
    extras: [
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ロー', romaji: 'roo', note: 'ロード (road / load)' }] }
    ],
    relatedWords: [
      { jp: 'ロボット', reading: 'robotto', meaning: 'Robot', highlight: 'ロ' },
      { jp: 'ログイン', reading: 'roguin', meaning: 'Log in', highlight: 'ロ' }
    ]
  },

  // --- W-ROW & N ---
  {
    id: 'k-wa',
    track: 'katakana',
    category: 'basic',
    char: 'ワ',
    romaji: 'wa',
    strokes: 2,
    mnemonic: 'A wine glass without the stem.',
    extras: [
      { label: 'Long Vowel Mark', badge: 'Long ー', items: [{ char: 'ワー', romaji: 'waa', note: 'ワーク (work)' }] }
    ],
    relatedWords: [
      { jp: 'ワイン', reading: 'wain', meaning: 'Wine', highlight: 'ワ' },
      { jp: 'ワイヤレス', reading: 'waiyaresu', meaning: 'Wireless', highlight: 'ワ' }
    ]
  },
  {
    id: 'k-wo',
    track: 'katakana',
    category: 'basic',
    char: 'ヲ',
    romaji: 'wo (o)',
    strokes: 3,
    mnemonic: 'Rarely used in modern Katakana except stylized titles.',
    extras: [
      { label: 'Usage Note', badge: 'Rare', items: [{ char: 'ヲ', romaji: 'o', note: 'Katakana equivalent of particle を' }] }
    ],
    relatedWords: [
      { jp: 'ヲタク', reading: 'otaku', meaning: 'Otaku (stylized spelling)', highlight: 'ヲ' }
    ]
  },
  {
    id: 'k-n',
    track: 'katakana',
    category: 'basic',
    char: 'ン',
    romaji: 'n',
    strokes: 2,
    mnemonic: 'One eye winking — bottom stroke sweeps UPWARD from bottom-left (unlike ソ).',
    extras: [
      { label: 'Syllabic Mora Rule', badge: 'Special', items: [{ char: 'ン', romaji: 'n / m', note: 'Takes 1 full beat; sounds like "m" before b/p/m (e.g. ハンバーガー)' }] }
    ],
    relatedWords: [
      { jp: 'パン', reading: 'pan', meaning: 'Bread', highlight: 'ン' },
      { jp: 'エアコン', reading: 'eakon', meaning: 'Air conditioner', highlight: 'ン' },
      { jp: 'パソコン', reading: 'pasokon', meaning: 'PC / Laptop', highlight: 'ン' }
    ]
  },

  // ==================== KANJI (JLPT N5 & N4 — 130 CHARACTERS) ====================
  {
    id: 'kj-1',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '一',
    romaji: 'ichi / hito(tsu)',
    meaning: 'One',
    onyomi: 'イチ (ichi)',
    kunyomi: 'ひと-つ (hito-tsu)',
    strokes: 1,
    mnemonic: 'A single horizontal finger held out — One.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'イチ', romaji: 'ichi', note: 'Used in 一月 (January)' }, { char: 'ひとつ', romaji: 'hitotsu', note: 'Native counter for one item' }] }, { label: 'Small っ Rule', badge: 'Phonetic', items: [{ char: '一回 (いっかい)', romaji: 'ikkai', note: 'Triggers small っ before k/s/t/p' }] }],
    relatedWords: [{ jp: '一月', reading: 'いちがつ (ichigatsu)', meaning: 'January', highlight: '一' }, { jp: '一人', reading: 'ひとり (hitori)', meaning: 'One person / Alone', highlight: '一' }, { jp: '一回', reading: 'いっかい (ikkai)', meaning: 'Once / One time', highlight: '一' }]
  },
  {
    id: 'kj-2',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '二',
    romaji: 'ni / futa(tsu)',
    meaning: 'Two',
    onyomi: 'ニ (ni)',
    kunyomi: 'ふた-つ (futa-tsu)',
    strokes: 2,
    mnemonic: 'Two horizontal lines — shorter on top, longer on bottom.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'ニ', romaji: 'ni', note: 'Used in 二月 (February)' }, { char: 'ふたつ', romaji: 'futatsu', note: 'Two items' }] }],
    relatedWords: [{ jp: '二月', reading: 'にがつ (nigatsu)', meaning: 'February', highlight: '二' }, { jp: '二人', reading: 'ふたり (futari)', meaning: 'Two people', highlight: '二' }]
  },
  {
    id: 'kj-3',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '三',
    romaji: 'san / mit(tsu)',
    meaning: 'Three',
    onyomi: 'サン (san)',
    kunyomi: 'みっ-つ (mit-tsu)',
    strokes: 3,
    mnemonic: 'Three horizontal bars stacked neatly.',
    extras: [{ label: 'Readings & Small っ', badge: 'Readings', items: [{ char: 'サン', romaji: 'san', note: 'Used in 三月 (March)' }, { char: 'みっつ', romaji: 'mittsu', note: 'Includes small っ (sokuon)' }] }],
    relatedWords: [{ jp: '三月', reading: 'さんがつ (sangatsu)', meaning: 'March', highlight: '三' }, { jp: '三つ', reading: 'みっつ (mittsu)', meaning: 'Three things', highlight: '三' }]
  },
  {
    id: 'kj-4',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '四',
    romaji: 'shi / yon / yot(tsu)',
    meaning: 'Four',
    onyomi: 'シ (shi)',
    kunyomi: 'よん / よっ-つ (yon / yot-tsu)',
    strokes: 5,
    mnemonic: 'A window box with two curtains inside — four corners.',
    extras: [{ label: 'Readings & Small っ', badge: 'Readings', items: [{ char: 'シ / よん', romaji: 'shi / yon', note: "四月 (shigatsu = April), 四時 (yoji = 4 o'clock)" }, { char: 'よっつ', romaji: 'yottsu', note: 'Uses small っ (sokuon)' }] }],
    relatedWords: [{ jp: '四月', reading: 'しがつ (shigatsu)', meaning: 'April', highlight: '四' }, { jp: '四つ', reading: 'よっつ (yottsu)', meaning: 'Four items', highlight: '四' }]
  },
  {
    id: 'kj-5',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '五',
    romaji: 'go / itsu(tsu)',
    meaning: 'Five',
    onyomi: 'ゴ (go)',
    kunyomi: 'いつ-つ (itsu-tsu)',
    strokes: 4,
    mnemonic: 'Looks like the numeral 5 squared off.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ゴ (go)', romaji: 'Five', note: 'Always voiced ゴ in Sino-Japanese compounds' }] }],
    relatedWords: [{ jp: '五月', reading: 'ごがつ (gogatsu)', meaning: 'May', highlight: '五' }, { jp: '五つ', reading: 'いつつ (itsutsu)', meaning: 'Five items', highlight: '五' }]
  },
  {
    id: 'kj-6',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '六',
    romaji: 'roku / mut(tsu)',
    meaning: 'Six',
    onyomi: 'ロク (roku)',
    kunyomi: 'むっ-つ (mut-tsu)',
    strokes: 4,
    mnemonic: 'A lid on top with two legs standing underneath — six.',
    extras: [{ label: 'Small っ Rule', badge: 'Phonetic', items: [{ char: '六百 (ろっぴゃく)', romaji: 'roppyaku', note: 'Triggers small っ + handakuten ぴゃ' }] }],
    relatedWords: [{ jp: '六月', reading: 'ろくがつ (rokugatsu)', meaning: 'June', highlight: '六' }, { jp: '六つ', reading: 'むっつ (muttsu)', meaning: 'Six items', highlight: '六' }]
  },
  {
    id: 'kj-7',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '七',
    romaji: 'shichi / nana(tsu)',
    meaning: 'Seven',
    onyomi: 'シチ (shichi)',
    kunyomi: 'なな-つ (nana-tsu)',
    strokes: 2,
    mnemonic: 'An upside-down number 7 crossed in the middle.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'シチ / なな', romaji: 'shichi / nana', note: '七月 (shichigatsu = July), 七時 (shichiji)' }] }],
    relatedWords: [{ jp: '七月', reading: 'しちがつ (shichigatsu)', meaning: 'July', highlight: '七' }, { jp: '七つ', reading: 'ななつ (nanatsu)', meaning: 'Seven items', highlight: '七' }]
  },
  {
    id: 'kj-8',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '八',
    romaji: 'hachi / yat(tsu)',
    meaning: 'Eight',
    onyomi: 'ハチ (hachi)',
    kunyomi: 'やっ-つ (yat-tsu)',
    strokes: 2,
    mnemonic: 'Two strokes spreading wide like an inverted V — eight.',
    extras: [{ label: 'Small っ Rule', badge: 'Phonetic', items: [{ char: '八百 (はっぴゃく)', romaji: 'happyaku', note: 'Triggers small っ + handakuten ぴゃ' }] }],
    relatedWords: [{ jp: '八月', reading: 'はちがつ (hachigatsu)', meaning: 'August', highlight: '八' }, { jp: '八つ', reading: 'やっつ (yattsu)', meaning: 'Eight items', highlight: '八' }]
  },
  {
    id: 'kj-9',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '九',
    romaji: 'kyuu / ku / kokono(tsu)',
    meaning: 'Nine',
    onyomi: 'キュウ / ク (kyuu / ku)',
    kunyomi: 'ここの-つ (kokono-tsu)',
    strokes: 2,
    mnemonic: "Looks like a bent arm or lowercase 'n' with a hook — nine.",
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'キュウ', romaji: 'kyuu', note: 'Long ゅう sound in 九つ / 九月 (kugatsu)' }] }],
    relatedWords: [{ jp: '九月', reading: 'くがつ (kugatsu)', meaning: 'September', highlight: '九' }, { jp: '九つ', reading: 'ここのつ (kokonotsu)', meaning: 'Nine items', highlight: '九' }]
  },
  {
    id: 'kj-10',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '十',
    romaji: 'juu / too',
    meaning: 'Ten',
    onyomi: 'ジュウ (juu)',
    kunyomi: 'とお (too)',
    strokes: 2,
    mnemonic: 'A plus sign (+) representing all ten fingers crossed.',
    extras: [{ label: 'Dakuten + Long Vowel', badge: 'Dakuten + Long', items: [{ char: 'ジュウ', romaji: 'juu', note: 'Voiced じ + small ゅ + long う' }] }],
    relatedWords: [{ jp: '十月', reading: 'じゅうがつ (juugatsu)', meaning: 'October', highlight: '十' }, { jp: '十分', reading: 'じゅっぷん (juppun)', meaning: 'Ten minutes', highlight: '十' }]
  },
  {
    id: 'kj-100',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '百',
    romaji: 'hyaku',
    meaning: 'Hundred',
    onyomi: 'ヒャク (hyaku)',
    kunyomi: 'もも (momo)',
    strokes: 6,
    mnemonic: 'One (一) over white (白) — one hundred.',
    extras: [{ label: 'Dakuten & Handakuten Shifts', badge: 'Dakuten / Handakuten', items: [{ char: '三百 (さんびゃく)', romaji: 'sanbyaku', note: 'Voices to びゃ after ん' }, { char: '六百 (ろっぴゃく)', romaji: 'roppyaku', note: 'Shifts to っぴゃ' }] }],
    relatedWords: [{ jp: '百円', reading: 'ひゃくえん (hyakuen)', meaning: '100 Yen', highlight: '百' }, { jp: '三百', reading: 'さんびゃく (sanbyaku)', meaning: '300', highlight: '百' }]
  },
  {
    id: 'kj-1000',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '千',
    romaji: 'sen / chi',
    meaning: 'Thousand',
    onyomi: 'セン (sen)',
    kunyomi: 'ち (chi)',
    strokes: 3,
    mnemonic: 'Ten (十) with a diagonal slash on top — one thousand.',
    extras: [{ label: 'Dakuten Rendaku', badge: 'Dakuten ゛', items: [{ char: '三千 (さんぜん)', romaji: 'sanzen', note: 'Voices to ぜん after ん' }] }],
    relatedWords: [{ jp: '千円', reading: 'せんえん (senen)', meaning: '1,000 Yen', highlight: '千' }, { jp: '三千', reading: 'さんぜん (sanzen)', meaning: '3,000', highlight: '千' }]
  },
  {
    id: 'kj-10000',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '万',
    romaji: 'man / ban',
    meaning: 'Ten Thousand',
    onyomi: 'マン / バン (man / ban)',
    kunyomi: 'よろず (yorozu)',
    strokes: 3,
    mnemonic: 'Japanese counts large numbers in units of 10,000 (1 man).',
    extras: [{ label: 'Dakuten Variant', badge: 'Dakuten ゛', items: [{ char: 'バン', romaji: 'ban', note: 'Used in 万歳 (banzai) / 万国' }] }],
    relatedWords: [{ jp: '一万円', reading: 'いちまんえん (ichimanen)', meaning: '10,000 Yen', highlight: '万' }, { jp: '百万', reading: 'ひゃくまん (hyakuman)', meaning: 'One million', highlight: '万' }]
  },
  {
    id: 'kj-yen',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '円',
    romaji: 'en / maru(i)',
    meaning: 'Yen / Circle',
    onyomi: 'エン (en)',
    kunyomi: 'まる-い (maru-i)',
    strokes: 4,
    mnemonic: 'A round coin frame — Japanese Yen and roundness.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'エン', romaji: 'en', note: 'Currency unit: 百円 (100 yen)' }, { char: 'まるい', romaji: 'marui', note: 'Round / circular' }] }],
    relatedWords: [{ jp: '百円', reading: 'ひゃくえん (hyakuen)', meaning: '100 Yen', highlight: '円' }, { jp: '円い', reading: 'まるい (marui)', meaning: 'Round', highlight: '円' }]
  },
  {
    id: 'kj-sun',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '日',
    romaji: 'nichi / hi',
    meaning: 'Day / Sun',
    onyomi: 'ニチ / ジツ (nichi / jitsu)',
    kunyomi: 'ひ / -び / -か (hi / -bi / -ka)',
    strokes: 4,
    mnemonic: 'A window frame framing the bright sun.',
    extras: [{ label: 'Dakuten Rendaku Shift', badge: 'Dakuten ゛', items: [{ char: '〜び (-bi)', romaji: 'hi → bi', note: 'Voices to び in 日曜日 (nichiyōbi)' }] }, { label: 'Long Vowel Compound', badge: 'Long', items: [{ char: '日曜日', romaji: 'にちようび (nichiyoubi)', note: 'Sunday — long よう sound' }] }],
    relatedWords: [{ jp: '日本', reading: 'にほん (nihon)', meaning: 'Japan', highlight: '日' }, { jp: '日曜日', reading: 'にちようび (nichiyoubi)', meaning: 'Sunday', highlight: '日' }, { jp: '毎日', reading: 'まいにち (mainichi)', meaning: 'Every day', highlight: '日' }]
  },
  {
    id: 'kj-moon',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '月',
    romaji: 'getsu / tsuki',
    meaning: 'Moon / Month',
    onyomi: 'ゲツ / ガツ (getsu / gatsu)',
    kunyomi: 'つき (tsuki)',
    strokes: 4,
    mnemonic: 'A crescent moon with two horizontal cloud bars inside.',
    extras: [{ label: "Dakuten in Both On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ゲツ / ガツ', romaji: 'getsu / gatsu', note: '月曜日 (Monday), 一月 (January)' }] }],
    relatedWords: [{ jp: '月曜日', reading: 'げつようび (getsuyoubi)', meaning: 'Monday', highlight: '月' }, { jp: '今月', reading: 'こんげつ (kongetsu)', meaning: 'This month', highlight: '月' }]
  },
  {
    id: 'kj-fire',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '火',
    romaji: 'ka / hi',
    meaning: 'Fire',
    onyomi: 'カ (ka)',
    kunyomi: 'ひ / -び (hi / -bi)',
    strokes: 4,
    mnemonic: 'A person waving arms with sparks flying off both sides.',
    extras: [{ label: 'Dakuten Rendaku Shift', badge: 'Dakuten ゛', items: [{ char: '花火 (はなび)', romaji: 'hanabi', note: 'hi → bi in fireworks' }] }],
    relatedWords: [{ jp: '火曜日', reading: 'かようび (kayoubi)', meaning: 'Tuesday', highlight: '火' }, { jp: '花火', reading: 'はなび (hanabi)', meaning: 'Fireworks', highlight: '火' }]
  },
  {
    id: 'kj-water',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '水',
    romaji: 'sui / mizu',
    meaning: 'Water',
    onyomi: 'スイ (sui)',
    kunyomi: 'みず (mizu)',
    strokes: 4,
    mnemonic: 'A central river stream with splashes on left and right.',
    extras: [{ label: "Dakuten in Kun'yomi", badge: 'Dakuten ゛', items: [{ char: 'みず (mizu)', romaji: 'Water', note: 'Uses voiced ず' }] }],
    relatedWords: [{ jp: '水', reading: 'みず (mizu)', meaning: 'Water', highlight: '水' }, { jp: '水曜日', reading: 'すいようび (suiyoubi)', meaning: 'Wednesday', highlight: '水' }]
  },
  {
    id: 'kj-tree',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '木',
    romaji: 'moku / ki',
    meaning: 'Tree / Wood',
    onyomi: 'モク / ボク (moku / boku)',
    kunyomi: 'き / こ- (ki / ko-)',
    strokes: 4,
    mnemonic: 'A tree trunk with branches and roots spreading out.',
    extras: [{ label: "Dakuten On'yomi Variant", badge: 'Dakuten ゛', items: [{ char: 'ボク (boku)', romaji: 'Wood / Timber', note: 'Voiced variant of モク' }] }],
    relatedWords: [{ jp: '木曜日', reading: 'もくようび (mokuyoubi)', meaning: 'Thursday', highlight: '木' }, { jp: '木', reading: 'き (ki)', meaning: 'Tree', highlight: '木' }]
  },
  {
    id: 'kj-gold',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '金',
    romaji: 'kin / kane',
    meaning: 'Gold / Money / Friday',
    onyomi: 'キン / コン (kin / kon)',
    kunyomi: 'かね / かな- (kane / kana-)',
    strokes: 8,
    mnemonic: 'A roof over a mine with two gold nuggets glinting inside.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'キン', romaji: 'kin', note: '金曜日 (kinyōbi = Friday)' }, { char: 'おかね', romaji: 'okane', note: 'Money' }] }],
    relatedWords: [{ jp: '金曜日', reading: 'きんようび (kinyoubi)', meaning: 'Friday', highlight: '金' }, { jp: 'お金', reading: 'おかね (okane)', meaning: 'Money', highlight: '金' }]
  },
  {
    id: 'kj-earth',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '土',
    romaji: 'do / tsuchi',
    meaning: 'Earth / Soil / Saturday',
    onyomi: 'ド / ト (do / to)',
    kunyomi: 'つち (tsuchi)',
    strokes: 3,
    mnemonic: 'A cross planted into the ground.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ド (do)', romaji: 'Saturday / Soil', note: '土曜日 (doyōbi = Saturday)' }] }],
    relatedWords: [{ jp: '土曜日', reading: 'どようび (doyoubi)', meaning: 'Saturday', highlight: '土' }, { jp: '土', reading: 'つち (tsuchi)', meaning: 'Soil / Earth', highlight: '土' }]
  },
  {
    id: 'kj-year',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '年',
    romaji: 'nen / toshi',
    meaning: 'Year',
    onyomi: 'ネン (nen)',
    kunyomi: 'とし (toshi)',
    strokes: 6,
    mnemonic: 'Grain stalks harvested once a year.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'ネン', romaji: 'nen', note: '今年 (kotoshi), 来年 (rainen)' }, { char: 'とし', romaji: 'toshi', note: 'Year / Age' }] }],
    relatedWords: [{ jp: '来年', reading: 'らいねん (rainen)', meaning: 'Next year', highlight: '年' }, { jp: '今年', reading: 'ことし (kotoshi)', meaning: 'This year', highlight: '年' }, { jp: '去年', reading: 'きょねん (kyonen)', meaning: 'Last year', highlight: '年' }]
  },
  {
    id: 'kj-time',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '時',
    romaji: 'ji / toki',
    meaning: 'Time / Hour',
    onyomi: 'ジ (ji)',
    kunyomi: 'とき (toki)',
    strokes: 10,
    mnemonic: 'Sun (日) + temple (寺) — monks measuring time by the sun.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ジ (ji)', romaji: "O'clock / Hour", note: "一時 (ichiji = 1 o'clock), 時間 (jikan = time)" }] }],
    relatedWords: [{ jp: '時間', reading: 'じかん (jikan)', meaning: 'Time / Hour', highlight: '時' }, { jp: '何時', reading: 'なんじ (nanji)', meaning: 'What time?', highlight: '時' }, { jp: '時々', reading: 'ときどき (tokidoki)', meaning: 'Sometimes', highlight: '時' }]
  },
  {
    id: 'kj-minute',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '分',
    romaji: 'fun / pun / wa(karu)',
    meaning: 'Minute / Part / Understand',
    onyomi: 'フン / ブン / プン (fun / bun / pun)',
    kunyomi: 'わ-かる / わ-ける (wa-karu)',
    strokes: 4,
    mnemonic: 'A knife (刀) dividing something into eight (八) parts.',
    extras: [{ label: 'Dakuten & Handakuten', badge: 'Dakuten / Handakuten', items: [{ char: '〜ぷん (-pun)', romaji: '1, 3, 4, 6, 8, 10 min', note: '一分 (ippun), 三分 (sanpun)' }, { char: 'じぶん', romaji: 'jibun', note: 'Myself (Dakuten ぶ)' }] }],
    relatedWords: [{ jp: '五分', reading: 'ごふん (gofun)', meaning: 'Five minutes', highlight: '分' }, { jp: '分かる', reading: 'わかる (wakaru)', meaning: 'To understand', highlight: '分' }, { jp: '自分', reading: 'じぶん (jibun)', meaning: 'Oneself', highlight: '分' }]
  },
  {
    id: 'kj-half',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '半',
    romaji: 'han / naka(ba)',
    meaning: 'Half',
    onyomi: 'ハン (han)',
    kunyomi: 'なか-ば (naka-ba)',
    strokes: 5,
    mnemonic: 'Dividing an object right down the center into two halves.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'ハン', romaji: 'han', note: '三時半 (3:30), 半分 (hanbun = half)' }] }],
    relatedWords: [{ jp: '半分', reading: 'はんぶん (hanbun)', meaning: 'Half', highlight: '半' }, { jp: '三時半', reading: 'さんじはん (sanji han)', meaning: '3:30', highlight: '半' }]
  },
  {
    id: 'kj-now',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '今',
    romaji: 'kon / kin / ima',
    meaning: 'Now',
    onyomi: 'コン / キン (kon / kin)',
    kunyomi: 'いま (ima)',
    strokes: 4,
    mnemonic: 'A roof covering the present moment — right now.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'いま', romaji: 'ima', note: 'Now' }, { char: 'コン', romaji: 'kon', note: '今週 (konshū = this week), 今月 (kongetsu)' }] }],
    relatedWords: [{ jp: '今', reading: 'いま (ima)', meaning: 'Now', highlight: '今' }, { jp: '今日', reading: 'きょう (kyou)', meaning: 'Today', highlight: '今' }, { jp: '今週', reading: 'こんしゅう (konshuu)', meaning: 'This week', highlight: '今' }]
  },
  {
    id: 'kj-before',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '前',
    romaji: 'zen / mae',
    meaning: 'Before / Front',
    onyomi: 'ゼン (zen)',
    kunyomi: 'まえ (mae)',
    strokes: 9,
    mnemonic: 'Moon and knife trimmed in front before moving forward.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ゼン (zen)', romaji: 'Before / AM', note: '午前 (gozen = AM), 名前 (namae = name)' }] }],
    relatedWords: [{ jp: '名前', reading: 'なまえ (namae)', meaning: 'Name', highlight: '前' }, { jp: '午前', reading: 'ごぜん (gozen)', meaning: 'Morning / AM', highlight: '前' }, { jp: '前', reading: 'まえ (mae)', meaning: 'In front / Before', highlight: '前' }]
  },
  {
    id: 'kj-after',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '後',
    romaji: 'go / kou / ushi(ro) / ato',
    meaning: 'After / Behind',
    onyomi: 'ゴ / コウ (go / kou)',
    kunyomi: 'うし-ろ / あと (ushi-ro / ato)',
    strokes: 9,
    mnemonic: 'Walking slowly behind trailing threads.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ゴ (go)', romaji: 'After / PM', note: '午後 (gogo = PM), 最後 (saigo = last)' }] }],
    relatedWords: [{ jp: '午後', reading: 'ごご (gogo)', meaning: 'Afternoon / PM', highlight: '後' }, { jp: '後ろ', reading: 'うしろ (ushiro)', meaning: 'Behind', highlight: '後' }, { jp: '後で', reading: 'あとで (atode)', meaning: 'Later', highlight: '後' }]
  },
  {
    id: 'kj-every',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '毎',
    romaji: 'mai',
    meaning: 'Every',
    onyomi: 'マイ (mai)',
    kunyomi: 'ごと (goto)',
    strokes: 6,
    mnemonic: 'Mother (母) with a sprout on top — every single day.',
    extras: [{ label: 'Long Vowel Compounds', badge: 'Long', items: [{ char: '毎日', romaji: 'mainichi', note: 'Every day' }, { char: '毎週', romaji: 'maishuu', note: 'Every week (Long しゅう)' }] }],
    relatedWords: [{ jp: '毎日', reading: 'まいにち (mainichi)', meaning: 'Every day', highlight: '毎' }, { jp: '毎週', reading: 'まいしゅう (maishuu)', meaning: 'Every week', highlight: '毎' }, { jp: '毎年', reading: 'まいとし (maitoshi)', meaning: 'Every year', highlight: '毎' }]
  },
  {
    id: 'kj-week',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '週',
    romaji: 'shuu',
    meaning: 'Week',
    onyomi: 'シュウ (shuu)',
    kunyomi: '—',
    strokes: 11,
    mnemonic: 'Moving (辶) around a full cycle (周) — one week.',
    extras: [{ label: 'Small ゅ + Long Vowel', badge: 'Small + Long', items: [{ char: 'シュウ', romaji: 'shuu', note: 'し + small ゅ + long う' }] }],
    relatedWords: [{ jp: '今週', reading: 'こんしゅう (konshuu)', meaning: 'This week', highlight: '週' }, { jp: '来週', reading: 'らいしゅう (raishuu)', meaning: 'Next week', highlight: '週' }, { jp: '週末', reading: 'しゅうまつ (shuumatsu)', meaning: 'Weekend', highlight: '週' }]
  },
  {
    id: 'kj-person',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '人',
    romaji: 'jin / nin / hito',
    meaning: 'Person',
    onyomi: 'ジン / ニン (jin / nin)',
    kunyomi: 'ひと (hito)',
    strokes: 2,
    mnemonic: 'A person walking with two legs striding forward.',
    extras: [{ label: "Dakuten On'yomi (Nationality)", badge: 'Dakuten ゛', items: [{ char: '〜じん (-jin)', romaji: 'Nationality', note: '日本人 (nihonjin), インド人 (indojin)' }] }],
    relatedWords: [{ jp: '人', reading: 'ひと (hito)', meaning: 'Person', highlight: '人' }, { jp: '日本人', reading: 'にほんじん (nihonjin)', meaning: 'Japanese person', highlight: '人' }, { jp: '三人', reading: 'さんにん (sannin)', meaning: 'Three people', highlight: '人' }]
  },
  {
    id: 'kj-man',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '男',
    romaji: 'dan / nan / otoko',
    meaning: 'Man / Male',
    onyomi: 'ダン / ナン (dan / nan)',
    kunyomi: 'おとこ (otoko)',
    strokes: 7,
    mnemonic: 'Strength (力) working in the rice field (田) — man.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ダン (dan)', romaji: 'Male', note: '男性 (dansei = man/male)' }] }],
    relatedWords: [{ jp: '男の人', reading: 'おとこのひと (otoko no hito)', meaning: 'Man', highlight: '男' }, { jp: '男子', reading: 'だんし (danshi)', meaning: 'Boy / Male', highlight: '男' }]
  },
  {
    id: 'kj-woman',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '女',
    romaji: 'jo / nyo / onna',
    meaning: 'Woman / Female',
    onyomi: 'ジョ / ニョ (jo / nyo)',
    kunyomi: 'おんな (onna)',
    strokes: 3,
    mnemonic: 'A graceful kneeling figure — woman.',
    extras: [{ label: 'Dakuten + Small ょ', badge: 'Dakuten + Small', items: [{ char: 'ジョ (jo)', romaji: 'Female', note: '女性 (josei = woman/female), 彼女 (kanojo = she)' }] }],
    relatedWords: [{ jp: '女の人', reading: 'おんなのひと (onna no hito)', meaning: 'Woman', highlight: '女' }, { jp: '彼女', reading: 'かのじょ (kanojo)', meaning: 'She / Girlfriend', highlight: '女' }]
  },
  {
    id: 'kj-child',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '子',
    romaji: 'shi / su / ko',
    meaning: 'Child',
    onyomi: 'シ / ス (shi / su)',
    kunyomi: 'こ (ko)',
    strokes: 3,
    mnemonic: 'A baby wrapped in swaddling clothes with outstretched arms.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'こ', romaji: 'ko', note: '子ども (kodomo = child), 女の子 (girl)' }] }],
    relatedWords: [{ jp: '子ども', reading: 'こども (kodomo)', meaning: 'Child', highlight: '子' }, { jp: '男の子', reading: 'おとこのこ (otoko no ko)', meaning: 'Boy', highlight: '子' }]
  },
  {
    id: 'kj-father',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '父',
    romaji: 'fu / chichi',
    meaning: 'Father',
    onyomi: 'フ (fu)',
    kunyomi: 'ちち (chichi)',
    strokes: 4,
    mnemonic: 'Two crossed axes held by a father.',
    extras: [{ label: 'Long Vowel Polite Form', badge: 'Long', items: [{ char: 'お父さん', romaji: 'おとうさん (otousan)', note: 'Father (polite — long とう)' }] }],
    relatedWords: [{ jp: '父', reading: 'ちち (chichi)', meaning: 'My father', highlight: '父' }, { jp: 'お父さん', reading: 'おとうさん (otousan)', meaning: 'Father (polite)', highlight: '父' }]
  },
  {
    id: 'kj-mother',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '母',
    romaji: 'bo / haha',
    meaning: 'Mother',
    onyomi: 'ボ (bo)',
    kunyomi: 'はは (haha)',
    strokes: 5,
    mnemonic: 'A mother cradling a child.',
    extras: [{ label: 'Dakuten & Long Vowel', badge: 'Dakuten + Long', items: [{ char: 'ボ (bo)', romaji: 'Mother', note: '母国 (bokoku = motherland)' }, { char: 'お母さん', romaji: 'おかあさん (okaasan)', note: 'Mother (long かあ)' }] }],
    relatedWords: [{ jp: '母', reading: 'はは (haha)', meaning: 'My mother', highlight: '母' }, { jp: 'お母さん', reading: 'おかあさん (okaasan)', meaning: 'Mother (polite)', highlight: '母' }]
  },
  {
    id: 'kj-friend',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '友',
    romaji: 'yuu / tomo',
    meaning: 'Friend',
    onyomi: 'ユウ (yuu)',
    kunyomi: 'とも (tomo)',
    strokes: 4,
    mnemonic: 'Two hands reaching out to clasp in friendship.',
    extras: [{ label: 'Dakuten & Long Vowel', badge: 'Dakuten + Long', items: [{ char: '友だち', romaji: 'ともだち (tomodachi)', note: 'Dakuten だ' }, { char: '友人', romaji: 'ゆうじん (yuujin)', note: 'Long ゆう' }] }],
    relatedWords: [{ jp: '友だち', reading: 'ともだち (tomodachi)', meaning: 'Friend', highlight: '友' }, { jp: '友人', reading: 'ゆうじん (yuujin)', meaning: 'Friend (formal)', highlight: '友' }]
  },
  {
    id: 'kj-mountain',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '山',
    romaji: 'san / yama',
    meaning: 'Mountain',
    onyomi: 'サン (san)',
    kunyomi: 'やま (yama)',
    strokes: 3,
    mnemonic: 'Three mountain peaks — tall central peak flanked by two smaller ones.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'やま', romaji: 'yama', note: 'Mountain' }, { char: '〜さん', romaji: '-san', note: '富士山 (Fujisan = Mount Fuji)' }] }],
    relatedWords: [{ jp: '山', reading: 'やま (yama)', meaning: 'Mountain', highlight: '山' }, { jp: '富士山', reading: 'ふじさん (fujisan)', meaning: 'Mount Fuji', highlight: '山' }]
  },
  {
    id: 'kj-river',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '川',
    romaji: 'sen / kawa',
    meaning: 'River',
    onyomi: 'セン (sen)',
    kunyomi: 'かわ / -がわ (kawa / -gawa)',
    strokes: 3,
    mnemonic: 'Three flowing streams of water.',
    extras: [{ label: 'Dakuten Rendaku Shift', badge: 'Dakuten ゛', items: [{ char: '〜がわ (-gawa)', romaji: 'kawa → gawa', note: 'Voices to がわ in river names' }] }],
    relatedWords: [{ jp: '川', reading: 'かわ (kawa)', meaning: 'River', highlight: '川' }, { jp: '山川', reading: 'やまかわ (yamakawa)', meaning: 'Mountains and rivers', highlight: '川' }]
  },
  {
    id: 'kj-ricefield',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '田',
    romaji: 'den / ta',
    meaning: 'Rice Field',
    onyomi: 'デン (den)',
    kunyomi: 'た / -だ (ta / -da)',
    strokes: 5,
    mnemonic: 'An irrigated rice paddy divided into four squares.',
    extras: [{ label: "Dakuten On'yomi & Rendaku", badge: 'Dakuten ゛', items: [{ char: 'デン / 〜だ', romaji: 'den / -da', note: '山田 (Yamada), 田中 (Tanaka)' }] }],
    relatedWords: [{ jp: '田中さん', reading: 'たなかさん (Tanaka-san)', meaning: 'Mr./Ms. Tanaka', highlight: '田' }, { jp: '山田さん', reading: 'やまださん (Yamada-san)', meaning: 'Mr./Ms. Yamada', highlight: '田' }]
  },
  {
    id: 'kj-sky',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '空',
    romaji: 'kuu / sora / a(ku)',
    meaning: 'Sky / Empty',
    onyomi: 'クウ (kuu)',
    kunyomi: 'そら / あ-く / から (sora / a-ku)',
    strokes: 8,
    mnemonic: 'A cave/dome (穴) crafted (工) high above — the sky.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'クウ', romaji: 'kuu', note: '空港 (kuukou = airport), 空気 (kuuki = air)' }] }],
    relatedWords: [{ jp: '空', reading: 'そら (sora)', meaning: 'Sky', highlight: '空' }, { jp: '空港', reading: 'くうこう (kuukou)', meaning: 'Airport', highlight: '空' }, { jp: '空気', reading: 'くうき (kuuki)', meaning: 'Air', highlight: '空' }]
  },
  {
    id: 'kj-rain',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '雨',
    romaji: 'u / ame',
    meaning: 'Rain',
    onyomi: 'ウ (u)',
    kunyomi: 'あめ / あま- (ame / ama-)',
    strokes: 8,
    mnemonic: 'Raindrops falling beneath a cloud and window frame.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'あめ', romaji: 'ame', note: 'Rain' }, { char: 'ウ', romaji: 'u', note: '大雨 (ooame = heavy rain)' }] }],
    relatedWords: [{ jp: '雨', reading: 'あめ (ame)', meaning: 'Rain', highlight: '雨' }, { jp: '大雨', reading: 'おおあめ (ooame)', meaning: 'Heavy rain', highlight: '雨' }]
  },
  {
    id: 'kj-electricity',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '電',
    romaji: 'den',
    meaning: 'Electricity',
    onyomi: 'デン (den)',
    kunyomi: '—',
    strokes: 13,
    mnemonic: 'Rain clouds (雨) flashing lightning below.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'デン', romaji: 'den', note: '電車 (densha = train), 電話 (denwa = phone)' }] }],
    relatedWords: [{ jp: '電車', reading: 'でんしゃ (densha)', meaning: 'Train', highlight: '電' }, { jp: '電話', reading: 'でんわ (denwa)', meaning: 'Telephone', highlight: '電' }, { jp: '電気', reading: 'でんき (denki)', meaning: 'Electricity / Light', highlight: '電' }]
  },
  {
    id: 'kj-car',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '車',
    romaji: 'sha / kuruma',
    meaning: 'Car / Vehicle',
    onyomi: 'シャ (sha)',
    kunyomi: 'くるま (kuruma)',
    strokes: 7,
    mnemonic: 'Top-down view of a wheeled cart with an axle.',
    extras: [{ label: "Small ゃ On'yomi", badge: 'Small ゃ', items: [{ char: 'シャ', romaji: 'sha', note: '電車 (densha), 自動車 (jidousha)' }] }],
    relatedWords: [{ jp: '車', reading: 'くるま (kuruma)', meaning: 'Car', highlight: '車' }, { jp: '電車', reading: 'でんしゃ (densha)', meaning: 'Train', highlight: '車' }, { jp: '自転車', reading: 'じてんしゃ (jitensha)', meaning: 'Bicycle', highlight: '車' }]
  },
  {
    id: 'kj-station',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '駅',
    romaji: 'eki',
    meaning: 'Train Station',
    onyomi: 'エキ (eki)',
    kunyomi: '—',
    strokes: 14,
    mnemonic: 'Horse relay post (馬) where travelers stop — station.',
    extras: [{ label: 'Readings', badge: "On'yomi", items: [{ char: 'エキ', romaji: 'eki', note: '東京駅 (Toukyou-eki = Tokyo Station)' }] }],
    relatedWords: [{ jp: '駅', reading: 'えき (eki)', meaning: 'Station', highlight: '駅' }, { jp: '駅前', reading: 'えきまえ (ekimae)', meaning: 'In front of the station', highlight: '駅' }]
  },
  {
    id: 'kj-big',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '大',
    romaji: 'dai / tai / oo(kii)',
    meaning: 'Big / Large',
    onyomi: 'ダイ / タイ (dai / tai)',
    kunyomi: 'おお-きい (oo-kii)',
    strokes: 3,
    mnemonic: 'A person (人) stretching both arms wide to show something BIG!',
    extras: [{ label: "Dakuten On'yomi & Long Vowel", badge: 'Dakuten + Long', items: [{ char: 'ダイ', romaji: 'dai', note: '大学 (daigaku = university)' }, { char: 'おおきい', romaji: 'ookii', note: 'Long おお vowel' }] }],
    relatedWords: [{ jp: '大きい', reading: 'おおきい (ookii)', meaning: 'Big / Large', highlight: '大' }, { jp: '大学', reading: 'だいがく (daigaku)', meaning: 'University', highlight: '大' }, { jp: '大人', reading: 'おとな (otona)', meaning: 'Adult', highlight: '大' }]
  },
  {
    id: 'kj-small',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '小',
    romaji: 'shou / chii(sai) / ko',
    meaning: 'Small / Little',
    onyomi: 'ショウ (shou)',
    kunyomi: 'ちい-さい / こ- (chii-sai / ko-)',
    strokes: 3,
    mnemonic: 'A vertical line dividing tiny grains on left and right.',
    extras: [{ label: 'Small ょ + Long Vowel', badge: 'Small + Long', items: [{ char: 'ショウ', romaji: 'shou', note: '小学校 (shougakkou = elementary school)' }] }],
    relatedWords: [{ jp: '小さい', reading: 'ちいさい (chiisai)', meaning: 'Small', highlight: '小' }, { jp: '小学校', reading: 'しょうがっこう (shougakkou)', meaning: 'Elementary school', highlight: '小' }]
  },
  {
    id: 'kj-high',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '高',
    romaji: 'kou / taka(i)',
    meaning: 'Tall / High / Expensive',
    onyomi: 'コウ (kou)',
    kunyomi: 'たか-い (taka-i)',
    strokes: 10,
    mnemonic: 'A tall watchtower with a pitched roof and gates.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'コウ', romaji: 'kou', note: '高校 (koukou = high school)' }] }],
    relatedWords: [{ jp: '高い', reading: 'たかい (takai)', meaning: 'Tall / Expensive', highlight: '高' }, { jp: '高校', reading: 'こうこう (koukou)', meaning: 'High school', highlight: '高' }]
  },
  {
    id: 'kj-cheap',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '安',
    romaji: 'an / yasu(i)',
    meaning: 'Cheap / Safe / Peaceful',
    onyomi: 'アン (an)',
    kunyomi: 'やす-い (yasu-i)',
    strokes: 6,
    mnemonic: 'A woman (女) under a roof (宀) — safe and affordable.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'やすい', romaji: 'yasui', note: 'Cheap / Inexpensive' }, { char: 'アン', romaji: 'an', note: '安全 (anzen = safe), 安心 (anshin = relief)' }] }],
    relatedWords: [{ jp: '安い', reading: 'やすい (yasui)', meaning: 'Cheap', highlight: '安' }, { jp: '安全', reading: 'あんぜん (anzen)', meaning: 'Safety', highlight: '安' }]
  },
  {
    id: 'kj-new',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '新',
    romaji: 'shin / atara(shii)',
    meaning: 'New',
    onyomi: 'シン (shin)',
    kunyomi: 'あたら-しい (atara-shii)',
    strokes: 13,
    mnemonic: 'Cutting fresh wood (木) with an axe (斤) — brand new.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'あたらしい', romaji: 'atarashii', note: 'New' }, { char: 'シン', romaji: 'shin', note: '新聞 (shinbun = newspaper)' }] }],
    relatedWords: [{ jp: '新しい', reading: 'あたらしい (atarashii)', meaning: 'New', highlight: '新' }, { jp: '新聞', reading: 'しんぶん (shinbun)', meaning: 'Newspaper', highlight: '新' }]
  },
  {
    id: 'kj-old',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '古',
    romaji: 'ko / furu(i)',
    meaning: 'Old',
    onyomi: 'コ (ko)',
    kunyomi: 'ふる-い (furu-i)',
    strokes: 5,
    mnemonic: 'Passed down through ten (十) mouths (口) — old.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'ふるい', romaji: 'furui', note: 'Old (things)' }, { char: 'コ', romaji: 'ko', note: '中古 (chuuko = secondhand)' }] }],
    relatedWords: [{ jp: '古い', reading: 'ふるい (furui)', meaning: 'Old', highlight: '古' }, { jp: '中古', reading: 'ちゅうこ (chuuko)', meaning: 'Secondhand / Used', highlight: '古' }]
  },
  {
    id: 'kj-many',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '多',
    romaji: 'ta / oo(i)',
    meaning: 'Many / Much',
    onyomi: 'タ (ta)',
    kunyomi: 'おお-い (oo-i)',
    strokes: 6,
    mnemonic: 'Two evenings (夕) stacked together — many.',
    extras: [{ label: "Long Vowel Kun'yomi", badge: 'Long', items: [{ char: '多い', romaji: 'おおい (ooi)', note: 'Many / Abundant (long おお)' }] }],
    relatedWords: [{ jp: '多い', reading: 'おおい (ooi)', meaning: 'Many', highlight: '多' }, { jp: '多分', reading: 'たぶん (tabun)', meaning: 'Probably / Maybe', highlight: '多' }]
  },
  {
    id: 'kj-few',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '少',
    romaji: 'shou / suku(nai) / suko(shi)',
    meaning: 'Few / A Little',
    onyomi: 'ショウ (shou)',
    kunyomi: 'すく-ない / すこ-し (suku-nai)',
    strokes: 4,
    mnemonic: 'Small (小) with a slice taken off — a little bit.',
    extras: [{ label: 'Small ょ + Long Vowel', badge: 'Small + Long', items: [{ char: 'ショウ', romaji: 'shou', note: '少年 (shounen = boy), 少し (sukoshi = a little)' }] }],
    relatedWords: [{ jp: '少し', reading: 'すこし (sukoshi)', meaning: 'A little', highlight: '少' }, { jp: '少ない', reading: 'すくない (sukunai)', meaning: 'Few / Scarce', highlight: '少' }]
  },
  {
    id: 'kj-long',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '長',
    romaji: 'chou / naga(i)',
    meaning: 'Long / Leader',
    onyomi: 'チョウ (chou)',
    kunyomi: 'なが-い (naga-i)',
    strokes: 8,
    mnemonic: 'Long flowing hair tied with a pin.',
    extras: [{ label: 'Small ょ + Long Vowel', badge: 'Small + Long', items: [{ char: 'チョウ', romaji: 'chou', note: '社長 (shachou = company president)' }] }],
    relatedWords: [{ jp: '長い', reading: 'ながい (nagai)', meaning: 'Long', highlight: '長' }, { jp: '社長', reading: 'しゃちょう (shachou)', meaning: 'Company president', highlight: '長' }]
  },
  {
    id: 'kj-white',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '白',
    romaji: 'haku / byaku / shiro(i)',
    meaning: 'White',
    onyomi: 'ハク / ビャク (haku / byaku)',
    kunyomi: 'しろ-い (shiro-i)',
    strokes: 5,
    mnemonic: 'A ray of white sunlight beaming from the sun.',
    extras: [{ label: 'Dakuten + Small ゃ', badge: 'Dakuten + Small', items: [{ char: 'ビャク', romaji: 'byaku', note: 'Used in 明白 / 白夜' }] }],
    relatedWords: [{ jp: '白い', reading: 'しろい (shiroi)', meaning: 'White', highlight: '白' }, { jp: '白', reading: 'しろ (shiro)', meaning: 'White color', highlight: '白' }]
  },
  {
    id: 'kj-up',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '上',
    romaji: 'jou / ue / a(garu) / nobo(ru)',
    meaning: 'Up / Above',
    onyomi: 'ジョウ / ショウ (jou / shou)',
    kunyomi: 'うえ / あ-がる (ue / a-garu)',
    strokes: 3,
    mnemonic: 'A flag pointing UP above the baseline.',
    extras: [{ label: 'Dakuten + Small ょ + Long', badge: 'Dakuten + Long', items: [{ char: 'ジョウ', romaji: 'jou', note: '上手 (jouzu = skilled)' }] }],
    relatedWords: [{ jp: '上', reading: 'うえ (ue)', meaning: 'Above / Up', highlight: '上' }, { jp: '上手', reading: 'じょうず (jouzu)', meaning: 'Good at / Skilled', highlight: '上' }]
  },
  {
    id: 'kj-down',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '下',
    romaji: 'ka / ge / shita / sa(garu)',
    meaning: 'Down / Below',
    onyomi: 'カ / ゲ (ka / ge)',
    kunyomi: 'した / さ-がる / くだ-さい',
    strokes: 3,
    mnemonic: 'A sign pointing DOWN below the top line.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ゲ (ge)', romaji: 'Lower / Down', note: '地下鉄 (chikatetsu = subway)' }] }],
    relatedWords: [{ jp: '下', reading: 'した (shita)', meaning: 'Below / Down', highlight: '下' }, { jp: '下さい', reading: 'ください (kudasai)', meaning: 'Please give me', highlight: '下' }, { jp: '地下鉄', reading: 'ちかてつ (chikatetsu)', meaning: 'Subway', highlight: '下' }]
  },
  {
    id: 'kj-middle',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '中',
    romaji: 'chuu / naka',
    meaning: 'Inside / Middle / China',
    onyomi: 'チュウ (chuu)',
    kunyomi: 'なか (naka)',
    strokes: 4,
    mnemonic: 'A vertical arrow piercing the exact center of a box.',
    extras: [{ label: 'Small ゅ + Long Vowel', badge: 'Small + Long', items: [{ char: 'チュウ', romaji: 'chuu', note: '中国 (Chuugoku = China), 一日中 (all day)' }] }],
    relatedWords: [{ jp: '中', reading: 'なか (naka)', meaning: 'Inside', highlight: '中' }, { jp: '中国', reading: 'ちゅうごく (chuugoku)', meaning: 'China', highlight: '中' }, { jp: '中学校', reading: 'ちゅうがっこう (chuugakkou)', meaning: 'Junior high school', highlight: '中' }]
  },
  {
    id: 'kj-right',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '右',
    romaji: 'u / yuu / migi',
    meaning: 'Right',
    onyomi: 'ウ / ユウ (u / yuu)',
    kunyomi: 'みぎ (migi)',
    strokes: 5,
    mnemonic: 'A hand reaching toward the mouth (口) — right hand.',
    extras: [{ label: "Dakuten in Kun'yomi", badge: 'Dakuten ゛', items: [{ char: 'みぎ (migi)', romaji: 'Right side', note: 'Uses voiced ぎ' }] }],
    relatedWords: [{ jp: '右', reading: 'みぎ (migi)', meaning: 'Right', highlight: '右' }, { jp: '右手', reading: 'みぎて (migite)', meaning: 'Right hand', highlight: '右' }]
  },
  {
    id: 'kj-left',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '左',
    romaji: 'sa / hidari',
    meaning: 'Left',
    onyomi: 'サ (sa)',
    kunyomi: 'ひだり (hidari)',
    strokes: 5,
    mnemonic: "A hand holding a carpenter's square (エ) — left hand.",
    extras: [{ label: "Dakuten in Kun'yomi", badge: 'Dakuten ゛', items: [{ char: 'ひだり (hidari)', romaji: 'Left side', note: 'Uses voiced だ' }] }],
    relatedWords: [{ jp: '左', reading: 'ひだり (hidari)', meaning: 'Left', highlight: '左' }, { jp: '左手', reading: 'ひだりて (hidarite)', meaning: 'Left hand', highlight: '左' }]
  },
  {
    id: 'kj-north',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '北',
    romaji: 'hoku / kita',
    meaning: 'North',
    onyomi: 'ホク (hoku)',
    kunyomi: 'きた (kita)',
    strokes: 5,
    mnemonic: 'Two people sitting back-to-back against the cold north wind.',
    extras: [{ label: 'Small っ Rule', badge: 'Phonetic', items: [{ char: '北海道 (ほっかいどう)', romaji: 'Hokkaidou', note: 'Triggers small っ before か' }] }],
    relatedWords: [{ jp: '北', reading: 'きた (kita)', meaning: 'North', highlight: '北' }, { jp: '北海道', reading: 'ほっかいどう (Hokkaidou)', meaning: 'Hokkaido', highlight: '北' }]
  },
  {
    id: 'kj-south',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '南',
    romaji: 'nan / minami',
    meaning: 'South',
    onyomi: 'ナン (nan)',
    kunyomi: 'みなみ (minami)',
    strokes: 9,
    mnemonic: 'Warm plants thriving inside a southern enclosure.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'みなみ / ナン', romaji: 'minami / nan', note: '南口 (minamiguchi = South exit)' }] }],
    relatedWords: [{ jp: '南', reading: 'みなみ (minami)', meaning: 'South', highlight: '南' }, { jp: '南口', reading: 'みなみぐち (minamiguchi)', meaning: 'South exit', highlight: '南' }]
  },
  {
    id: 'kj-east',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '東',
    romaji: 'tou / higashi',
    meaning: 'East',
    onyomi: 'トウ (tou)',
    kunyomi: 'ひがし (higashi)',
    strokes: 8,
    mnemonic: 'The sun (日) rising behind a tree (木) in the east.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'トウ', romaji: 'tou', note: '東京 (Toukyou = Tokyo)' }] }],
    relatedWords: [{ jp: '東京', reading: 'とうきょう (Toukyou)', meaning: 'Tokyo', highlight: '東' }, { jp: '東', reading: 'ひがし (higashi)', meaning: 'East', highlight: '東' }]
  },
  {
    id: 'kj-west',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '西',
    romaji: 'sei / sai / nishi',
    meaning: 'West',
    onyomi: 'セイ / サイ (sei / sai)',
    kunyomi: 'にし (nishi)',
    strokes: 6,
    mnemonic: 'A bird settling into its nest as the sun sets in the west.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'にし / セイ', romaji: 'nishi / sei', note: '関西 (Kansai), 西口 (Nishiguchi)' }] }],
    relatedWords: [{ jp: '西', reading: 'にし (nishi)', meaning: 'West', highlight: '西' }, { jp: '関西', reading: 'かんさい (Kansai)', meaning: 'Kansai region', highlight: '西' }]
  },
  {
    id: 'kj-mouth',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '口',
    romaji: 'kou / ku / kuchi',
    meaning: 'Mouth / Entrance',
    onyomi: 'コウ / ク (kou / ku)',
    kunyomi: 'くち / -ぐち (kuchi / -guchi)',
    strokes: 3,
    mnemonic: 'A wide-open square mouth.',
    extras: [{ label: 'Dakuten Rendaku Shift', badge: 'Dakuten ゛', items: [{ char: '〜ぐち (-guchi)', romaji: 'kuchi → guchi', note: 'Voices to ぐち in 入口 (iriguchi = entrance)' }] }],
    relatedWords: [{ jp: '口', reading: 'くち (kuchi)', meaning: 'Mouth', highlight: '口' }, { jp: '入口', reading: 'いりぐち (iriguchi)', meaning: 'Entrance', highlight: '口' }, { jp: '出口', reading: 'でぐち (deguchi)', meaning: 'Exit', highlight: '口' }]
  },
  {
    id: 'kj-eye',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '目',
    romaji: 'moku / boku / me',
    meaning: 'Eye',
    onyomi: 'モク / ボク (moku / boku)',
    kunyomi: 'め (me)',
    strokes: 5,
    mnemonic: 'An eye rotated vertically with two iris lines.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'め', romaji: 'me', note: 'Eye' }, { char: 'モク', romaji: 'moku', note: '目的 (mokuteki = purpose)' }] }],
    relatedWords: [{ jp: '目', reading: 'め (me)', meaning: 'Eye', highlight: '目' }, { jp: '一つ目', reading: 'ひとつめ (hitotsume)', meaning: 'First item', highlight: '目' }]
  },
  {
    id: 'kj-ear',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '耳',
    romaji: 'ji / mimi',
    meaning: 'Ear',
    onyomi: 'ジ (ji)',
    kunyomi: 'みみ (mimi)',
    strokes: 6,
    mnemonic: 'Outline of an outer ear and inner ear canal.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ジ (ji)', romaji: 'Ear', note: '耳鼻科 (jibika = ENT clinic)' }] }],
    relatedWords: [{ jp: '耳', reading: 'みみ (mimi)', meaning: 'Ear', highlight: '耳' }]
  },
  {
    id: 'kj-hand',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '手',
    romaji: 'shu / te',
    meaning: 'Hand',
    onyomi: 'シュ (shu)',
    kunyomi: 'て (te)',
    strokes: 4,
    mnemonic: 'Fingers and palm lines of a hand.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'て', romaji: 'te', note: '手紙 (tegami = letter), 上手 (jouzu = skilled)' }] }],
    relatedWords: [{ jp: '手', reading: 'て (te)', meaning: 'Hand', highlight: '手' }, { jp: '手紙', reading: 'てがみ (tegami)', meaning: 'Letter', highlight: '手' }, { jp: '切手', reading: 'きって (kitte)', meaning: 'Postage stamp', highlight: '手' }]
  },
  {
    id: 'kj-foot',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '足',
    romaji: 'soku / ashi / ta(riru)',
    meaning: 'Foot / Leg / Enough',
    onyomi: 'ソク (soku)',
    kunyomi: 'あし / た-りる (ashi / ta-riru)',
    strokes: 7,
    mnemonic: 'A kneecap (口) above a striding leg and foot.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'あし', romaji: 'ashi', note: 'Foot / Leg' }, { char: 'たりる', romaji: 'tariru', note: 'To be enough' }] }],
    relatedWords: [{ jp: '足', reading: 'あし (ashi)', meaning: 'Foot / Leg', highlight: '足' }, { jp: '足りる', reading: 'たりる (tariru)', meaning: 'To be sufficient', highlight: '足' }]
  },
  {
    id: 'kj-see',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '見',
    romaji: 'ken / mi(ru)',
    meaning: 'See / Look',
    onyomi: 'ケン (ken)',
    kunyomi: 'み-る (mi-ru)',
    strokes: 7,
    mnemonic: 'A big eye (目) walking on two legs to look around.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'みる', romaji: 'miru', note: 'To see / watch' }, { char: 'ケン', romaji: 'ken', note: '見学 (kengaku = field trip)' }] }],
    relatedWords: [{ jp: '見る', reading: 'みる (miru)', meaning: 'To see / watch', highlight: '見' }, { jp: '見せる', reading: 'みせる (miseru)', meaning: 'To show', highlight: '見' }]
  },
  {
    id: 'kj-hear',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '聞',
    romaji: 'bun / mon / ki(ku)',
    meaning: 'Hear / Listen / Ask',
    onyomi: 'ブン / モン (bun / mon)',
    kunyomi: 'き-く (ki-ku)',
    strokes: 14,
    mnemonic: 'An ear (耳) listening at a gate (門).',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ブン (bun)', romaji: 'Hear / News', note: '新聞 (shinbun = newspaper)' }] }],
    relatedWords: [{ jp: '聞く', reading: 'きく (kiku)', meaning: 'To listen / ask', highlight: '聞' }, { jp: '新聞', reading: 'しんぶん (shinbun)', meaning: 'Newspaper', highlight: '聞' }]
  },
  {
    id: 'kj-speak',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '話',
    romaji: 'wa / hana(su) / hanashi',
    meaning: 'Speak / Talk / Story',
    onyomi: 'ワ (wa)',
    kunyomi: 'はな-す / はなし (hana-su)',
    strokes: 13,
    mnemonic: 'Words (言) spoken with the tongue (舌).',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'はなす', romaji: 'hanasu', note: 'To speak' }, { char: 'ワ', romaji: 'wa', note: '電話 (denwa = phone), 会話 (kaiwa = conversation)' }] }],
    relatedWords: [{ jp: '話す', reading: 'はなす (hanasu)', meaning: 'To speak', highlight: '話' }, { jp: '電話', reading: 'でんわ (denwa)', meaning: 'Telephone', highlight: '話' }, { jp: '会話', reading: 'かいわ (kaiwa)', meaning: 'Conversation', highlight: '話' }]
  },
  {
    id: 'kj-read',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '読',
    romaji: 'doku / toku / yo(mu)',
    meaning: 'Read',
    onyomi: 'ドク / トク (doku / toku)',
    kunyomi: 'よ-む (yo-mu)',
    strokes: 14,
    mnemonic: 'Words (言) sold (売) in books to read.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ドク (doku)', romaji: 'Reading', note: '読書 (dokusho = reading books)' }] }],
    relatedWords: [{ jp: '読む', reading: 'よむ (yomu)', meaning: 'To read', highlight: '読' }, { jp: '読書', reading: 'どくしょ (dokusho)', meaning: 'Reading', highlight: '読' }]
  },
  {
    id: 'kj-write',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '書',
    romaji: 'sho / ka(ku)',
    meaning: 'Write / Book',
    onyomi: 'ショ (sho)',
    kunyomi: 'か-く (ka-ku)',
    strokes: 10,
    mnemonic: 'A brush hand writing lines on paper.',
    extras: [{ label: "Small ょ On'yomi", badge: 'Small ょ', items: [{ char: 'ショ', romaji: 'sho', note: '辞書 (jisho = dictionary), 図書館 (library)' }] }],
    relatedWords: [{ jp: '書く', reading: 'かく (kaku)', meaning: 'To write', highlight: '書' }, { jp: '辞書', reading: 'じしょ (jisho)', meaning: 'Dictionary', highlight: '書' }, { jp: '図書館', reading: 'としょかん (toshokan)', meaning: 'Library', highlight: '書' }]
  },
  {
    id: 'kj-eat',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '食',
    romaji: 'shoku / ta(beru)',
    meaning: 'Eat / Meal / Food',
    onyomi: 'ショク (shoku)',
    kunyomi: 'た-べる (ta-beru)',
    strokes: 9,
    mnemonic: 'A roof over a bowl of delicious food.',
    extras: [{ label: "Small ょ On'yomi", badge: 'Small ょ', items: [{ char: 'ショク', romaji: 'shoku', note: '食事 (shokuji = meal), 食堂 (cafeteria)' }] }],
    relatedWords: [{ jp: '食べる', reading: 'たべる (taberu)', meaning: 'To eat', highlight: '食' }, { jp: '食べ物', reading: 'たべもの (tabemono)', meaning: 'Food', highlight: '食' }, { jp: '食事', reading: 'しょくじ (shokuji)', meaning: 'Meal', highlight: '食' }]
  },
  {
    id: 'kj-drink',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '飲',
    romaji: 'in / no(mu)',
    meaning: 'Drink',
    onyomi: 'イン (in)',
    kunyomi: 'の-む (no-mu)',
    strokes: 12,
    mnemonic: 'Food/liquid radical (飠) + person opening mouth (欠) to drink.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'のむ', romaji: 'nomu', note: 'To drink' }, { char: 'イン', romaji: 'in', note: '飲食店 (inshokuten = restaurant)' }] }],
    relatedWords: [{ jp: '飲む', reading: 'のむ (nomu)', meaning: 'To drink', highlight: '飲' }, { jp: '飲み物', reading: 'のみもの (nomimono)', meaning: 'Beverage / Drink', highlight: '飲' }]
  },
  {
    id: 'kj-buy',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '買',
    romaji: 'bai / ka(u)',
    meaning: 'Buy',
    onyomi: 'バイ (bai)',
    kunyomi: 'か-う (ka-u)',
    strokes: 12,
    mnemonic: 'A net (罒) over shell money (貝) — buying goods.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'バイ (bai)', romaji: 'Buy / Trade', note: '売買 (baibai = buying and selling)' }] }],
    relatedWords: [{ jp: '買う', reading: 'かう (kau)', meaning: 'To buy', highlight: '買' }, { jp: '買い物', reading: 'かいもの (kaimono)', meaning: 'Shopping', highlight: '買' }]
  },
  {
    id: 'kj-go',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '行',
    romaji: 'kou / gyou / i(ku) / okona(u)',
    meaning: 'Go / Conduct / Line',
    onyomi: 'コウ / ギョウ (kou / gyou)',
    kunyomi: 'い-く / おこな-う (i-ku)',
    strokes: 6,
    mnemonic: 'Crossroads of streets where people go.',
    extras: [{ label: 'Dakuten + Small ょ', badge: 'Dakuten + Small', items: [{ char: 'ギョウ', romaji: 'gyou', note: '銀行 (ginkou = bank), 旅行 (ryokou = travel)' }] }],
    relatedWords: [{ jp: '行く', reading: 'いく (iku)', meaning: 'To go', highlight: '行' }, { jp: '銀行', reading: 'ぎんこう (ginkou)', meaning: 'Bank', highlight: '行' }, { jp: '旅行', reading: 'りょこう (ryokou)', meaning: 'Travel', highlight: '行' }]
  },
  {
    id: 'kj-come',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '来',
    romaji: 'rai / ku(ru) / ki(masu)',
    meaning: 'Come / Next',
    onyomi: 'ライ (rai)',
    kunyomi: 'く-る / き-ます (ku-ru)',
    strokes: 7,
    mnemonic: 'Wheat stalks arriving at harvest — come / next.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'くる / きます', romaji: 'kuru / kimasu', note: 'To come' }, { char: 'ライ', romaji: 'rai', note: '来週 (raishuu = next week), 来年 (rainen)' }] }],
    relatedWords: [{ jp: '来る', reading: 'くる (kuru)', meaning: 'To come', highlight: '来' }, { jp: '来週', reading: 'らいしゅう (raishuu)', meaning: 'Next week', highlight: '来' }, { jp: '来年', reading: 'らいねん (rainen)', meaning: 'Next year', highlight: '来' }]
  },
  {
    id: 'kj-return',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '帰',
    romaji: 'ki / kae(ru)',
    meaning: 'Return Home',
    onyomi: 'キ (ki)',
    kunyomi: 'かえ-る (kae-ru)',
    strokes: 10,
    mnemonic: 'Sweeping up with a broom when returning home.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'かえる', romaji: 'kaeru', note: 'To go home / return' }, { char: 'キ', romaji: 'ki', note: "帰国 (kikoku = returning to one's country)" }] }],
    relatedWords: [{ jp: '帰る', reading: 'かえる (kaeru)', meaning: 'To return home', highlight: '帰' }, { jp: '帰国', reading: 'きこく (kikoku)', meaning: 'Return to home country', highlight: '帰' }]
  },
  {
    id: 'kj-enter',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '入',
    romaji: 'nyuu / hai(ru) / i(reru)',
    meaning: 'Enter / Put In',
    onyomi: 'ニュウ (nyuu)',
    kunyomi: 'はい-る / い-れる (hai-ru)',
    strokes: 2,
    mnemonic: 'A tent flap opening inward — enter.',
    extras: [{ label: 'Small ゅ + Long Vowel', badge: 'Small + Long', items: [{ char: 'ニュウ', romaji: 'nyuu', note: '入学 (nyuugaku = school enrollment)' }] }],
    relatedWords: [{ jp: '入る', reading: 'はいる (hairu)', meaning: 'To enter', highlight: '入' }, { jp: '入口', reading: 'いりぐち (iriguchi)', meaning: 'Entrance', highlight: '入' }, { jp: '入れる', reading: 'いれる (ireru)', meaning: 'To insert / put in', highlight: '入' }]
  },
  {
    id: 'kj-exit',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '出',
    romaji: 'shutsu / de(ru) / da(su)',
    meaning: 'Exit / Go Out / Take Out',
    onyomi: 'シュツ (shutsu)',
    kunyomi: 'で-る / だ-す (de-ru)',
    strokes: 5,
    mnemonic: 'Two mountains emerging one out of the other.',
    extras: [{ label: "Dakuten in Kun'yomi", badge: 'Dakuten ゛', items: [{ char: 'でる / だす', romaji: 'deru / dasu', note: 'Starts with voiced で / だ' }] }],
    relatedWords: [{ jp: '出る', reading: 'でる (deru)', meaning: 'To leave / go out', highlight: '出' }, { jp: '出口', reading: 'でぐち (deguchi)', meaning: 'Exit', highlight: '出' }, { jp: '出す', reading: 'だす (dasu)', meaning: 'To take out / submit', highlight: '出' }]
  },
  {
    id: 'kj-learn',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '学',
    romaji: 'gaku / mana(bu)',
    meaning: 'Study / Learning / School',
    onyomi: 'ガク (gaku)',
    kunyomi: 'まな-ぶ (mana-bu)',
    strokes: 8,
    mnemonic: 'A child (子) under a bright school roof.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ガク', romaji: 'gaku', note: '学生 (gakusei = student), 大学 (daigaku)' }] }],
    relatedWords: [{ jp: '学生', reading: 'がくせい (gakusei)', meaning: 'Student', highlight: '学' }, { jp: '大学', reading: 'だいがく (daigaku)', meaning: 'University', highlight: '学' }, { jp: '学校', reading: 'がっこう (gakkou)', meaning: 'School', highlight: '学' }]
  },
  {
    id: 'kj-school',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '校',
    romaji: 'kou',
    meaning: 'School',
    onyomi: 'コウ (kou)',
    kunyomi: '—',
    strokes: 10,
    mnemonic: 'Wooden (木) beams crossed (交) to build a school.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'コウ', romaji: 'kou', note: '学校 (gakkou), 高校 (koukou)' }] }],
    relatedWords: [{ jp: '学校', reading: 'がっこう (gakkou)', meaning: 'School', highlight: '校' }, { jp: '高校生', reading: 'こうこうせい (koukousei)', meaning: 'High school student', highlight: '校' }]
  },
  {
    id: 'kj-life',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '生',
    romaji: 'sei / shou / i(kiru) / u(mareru)',
    meaning: 'Life / Birth / Student',
    onyomi: 'セイ / ショウ (sei / shou)',
    kunyomi: 'い-きる / う-まれる / なま',
    strokes: 5,
    mnemonic: 'A fresh plant sprouting from the soil — life.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'セイ', romaji: 'sei', note: '先生 (sensei = teacher), 学生 (student)' }, { char: 'うまれる', romaji: 'umareru', note: 'To be born' }] }],
    relatedWords: [{ jp: '先生', reading: 'せんせい (sensei)', meaning: 'Teacher', highlight: '生' }, { jp: '学生', reading: 'がくせい (gakusei)', meaning: 'Student', highlight: '生' }, { jp: '生まれる', reading: 'うまれる (umareru)', meaning: 'To be born', highlight: '生' }]
  },
  {
    id: 'kj-ahead',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '先',
    romaji: 'sen / saki',
    meaning: 'Previous / Ahead / Tip',
    onyomi: 'セン (sen)',
    kunyomi: 'さき (saki)',
    strokes: 6,
    mnemonic: 'Feet stepping forward ahead of the line.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'セン', romaji: 'sen', note: '先生 (sensei), 先週 (senshuu = last week)' }] }],
    relatedWords: [{ jp: '先生', reading: 'せんせい (sensei)', meaning: 'Teacher', highlight: '先' }, { jp: '先週', reading: 'せんしゅう (senshuu)', meaning: 'Last week', highlight: '先' }, { jp: '先に', reading: 'さきに (sakini)', meaning: 'Ahead / First', highlight: '先' }]
  },
  {
    id: 'kj-country',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '国',
    romaji: 'koku / kuni',
    meaning: 'Country',
    onyomi: 'コク (koku)',
    kunyomi: 'くに / -ぐに (kuni / -guni)',
    strokes: 8,
    mnemonic: 'A jewel (玉) protected inside walled borders (囗) — a nation.',
    extras: [{ label: 'Dakuten Rendaku Shift', badge: 'Dakuten ゛', items: [{ char: '〜ごく / 〜ぐに', romaji: '-goku / -guni', note: '外国 (gaikoku = foreign country), 中国 (chuugoku)' }] }],
    relatedWords: [{ jp: '国', reading: 'くに (kuni)', meaning: 'Country', highlight: '国' }, { jp: '外国', reading: 'がいこく (gaikoku)', meaning: 'Foreign country', highlight: '国' }, { jp: '外国人', reading: 'がいこくじん (gaikokujin)', meaning: 'Foreigner', highlight: '国' }]
  },
  {
    id: 'kj-language',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '語',
    romaji: 'go / kata(ru)',
    meaning: 'Language / Word',
    onyomi: 'ゴ (go)',
    kunyomi: 'かた-る (kata-ru)',
    strokes: 14,
    mnemonic: 'Words (言) spoken by five (五) mouths (口) — a language.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ゴ (go)', romaji: 'Language suffix', note: '日本語 (nihongo), 英語 (eigo)' }] }],
    relatedWords: [{ jp: '日本語', reading: 'にほんご (nihongo)', meaning: 'Japanese language', highlight: '語' }, { jp: '英語', reading: 'えいご (eigo)', meaning: 'English language', highlight: '語' }]
  },
  {
    id: 'kj-book',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '本',
    romaji: 'hon / moto',
    meaning: 'Book / Origin / Japan',
    onyomi: 'ホン (hon)',
    kunyomi: 'もと (moto)',
    strokes: 5,
    mnemonic: 'A tree (木) with a mark at its root/origin — book / origin.',
    extras: [{ label: 'Dakuten & Handakuten', badge: 'Dakuten / Handakuten', items: [{ char: '〜ぼん / 〜ぽん', romaji: '-bon / -pon', note: '三本 (sanbon), 一本 (ippon)' }] }],
    relatedWords: [{ jp: '本', reading: 'ほん (hon)', meaning: 'Book', highlight: '本' }, { jp: '日本', reading: 'にほん (nihon)', meaning: 'Japan', highlight: '本' }, { jp: '本屋', reading: 'ほんや (honya)', meaning: 'Bookstore', highlight: '本' }]
  },
  {
    id: 'kj-what',
    track: 'kanji',
    category: 'kanji_n5',
    jlptLevel: 'N5',
    char: '何',
    romaji: 'ka / nani / nan',
    meaning: 'What',
    onyomi: 'カ (ka)',
    kunyomi: 'なに / なん (nani / nan)',
    strokes: 7,
    mnemonic: 'A person (亻) carrying a question — what?',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'なに / なん', romaji: 'nani / nan', note: '何時 (nanji = what time), 何人 (nannin)' }] }],
    relatedWords: [{ jp: '何', reading: 'なに (nani)', meaning: 'What', highlight: '何' }, { jp: '何時', reading: 'なんじ (nanji)', meaning: 'What time?', highlight: '何' }, { jp: '何人', reading: 'なんにん (nannin)', meaning: 'How many people?', highlight: '何' }]
  },
  {
    id: 'kj-n4-meet',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '会',
    romaji: 'kai / e / a(u)',
    meaning: 'Meet / Society / Company',
    onyomi: 'カイ / エ (kai / e)',
    kunyomi: 'あ-う (a-u)',
    strokes: 6,
    mnemonic: 'People gathering under a roof to meet.',
    extras: [{ label: 'Dakuten Compound', badge: 'Dakuten ゛', items: [{ char: '会社 (かいしゃ)', romaji: 'kaisha', note: 'Company' }, { char: '会話 (かいわ)', romaji: 'kaiwa', note: 'Conversation' }] }],
    relatedWords: [{ jp: '会う', reading: 'あう (au)', meaning: 'To meet', highlight: '会' }, { jp: '会社', reading: 'かいしゃ (kaisha)', meaning: 'Company / Office', highlight: '会' }, { jp: '会議', reading: 'かいぎ (kaigi)', meaning: 'Meeting', highlight: '会' }]
  },
  {
    id: 'kj-n4-company',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '社',
    romaji: 'sha / yashiro',
    meaning: 'Company / Shrine',
    onyomi: 'シャ (sha)',
    kunyomi: 'やしろ (yashiro)',
    strokes: 7,
    mnemonic: 'Altar (礻) of the land (土) — community shrine / company.',
    extras: [{ label: "Small ゃ On'yomi", badge: 'Small ゃ', items: [{ char: 'シャ', romaji: 'sha', note: '会社員 (kaishain = company employee), 社会 (society)' }] }],
    relatedWords: [{ jp: '会社', reading: 'かいしゃ (kaisha)', meaning: 'Company', highlight: '社' }, { jp: '社員', reading: 'しゃいん (shain)', meaning: 'Employee', highlight: '社' }, { jp: '神社', reading: 'じんじゃ (jinja)', meaning: 'Shinto shrine', highlight: '社' }]
  },
  {
    id: 'kj-n4-work',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '働',
    romaji: 'dou / hatara(ku)',
    meaning: 'Work / Labor',
    onyomi: 'ドウ (dou)',
    kunyomi: 'はたら-く (hatara-ku)',
    strokes: 13,
    mnemonic: 'A person (亻) moving (動) to work.',
    extras: [{ label: 'Dakuten Long Vowel', badge: 'Dakuten + Long', items: [{ char: 'ドウ', romaji: 'dou', note: '労働 (roudou = labor)' }] }],
    relatedWords: [{ jp: '働く', reading: 'はたらく (hataraku)', meaning: 'To work', highlight: '働' }, { jp: '働き方', reading: 'はたらきかた (hatarakikata)', meaning: 'Way of working', highlight: '働' }]
  },
  {
    id: 'kj-n4-make',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '作',
    romaji: 'saku / sa / tsuku(ru)',
    meaning: 'Make / Create',
    onyomi: 'サク / サ (saku / sa)',
    kunyomi: 'つく-る (tsuku-ru)',
    strokes: 7,
    mnemonic: 'A person (亻) crafting tools — to make.',
    extras: [{ label: 'Small っ Rule', badge: 'Phonetic', items: [{ char: '作家 (さっか)', romaji: 'sakka', note: 'Author (triggers small っ)' }] }],
    relatedWords: [{ jp: '作る', reading: 'つくる (tsukuru)', meaning: 'To make / cook', highlight: '作' }, { jp: '作文', reading: 'さくぶん (sakubun)', meaning: 'Essay / Composition', highlight: '作' }]
  },
  {
    id: 'kj-n4-use',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '使',
    romaji: 'shi / tsuka(u)',
    meaning: 'Use',
    onyomi: 'シ (shi)',
    kunyomi: 'つか-う (tsuka-u)',
    strokes: 8,
    mnemonic: 'A person (亻) sending an envoy — to use.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'つかう', romaji: 'tsukau', note: 'To use' }, { char: 'シ', romaji: 'shi', note: '大使館 (taishikan = embassy)' }] }],
    relatedWords: [{ jp: '使う', reading: 'つかう (tsukau)', meaning: 'To use', highlight: '使' }, { jp: '使い方', reading: 'つかいかた (tsukaikata)', meaning: 'How to use', highlight: '使' }]
  },
  {
    id: 'kj-n4-think',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '思',
    romaji: 'shi / omo(u)',
    meaning: 'Think / Feel',
    onyomi: 'シ (shi)',
    kunyomi: 'おも-う (omo-u)',
    strokes: 9,
    mnemonic: 'Brain (田) connected to the heart (心) — thinking.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'おもう', romaji: 'omou', note: 'To think' }, { char: 'おもいだす', romaji: 'omoidasu', note: 'To remember / recall' }] }],
    relatedWords: [{ jp: '思う', reading: 'おもう (omou)', meaning: 'To think', highlight: '思' }, { jp: '思い出す', reading: 'おもいだす (omoidasu)', meaning: 'To recall', highlight: '思' }]
  },
  {
    id: 'kj-n4-know',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '知',
    romaji: 'chi / shi(ru)',
    meaning: 'Know',
    onyomi: 'チ (chi)',
    kunyomi: 'し-る (shi-ru)',
    strokes: 8,
    mnemonic: 'Speaking (口) as straight as an arrow (矢) — knowledge.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'しる', romaji: 'shiru', note: 'To know' }, { char: 'チ', romaji: 'chi', note: '知識 (chishiki = knowledge)' }] }],
    relatedWords: [{ jp: '知る', reading: 'しる (shiru)', meaning: 'To know', highlight: '知' }, { jp: '知り合い', reading: 'しりあい (shiriai)', meaning: 'Acquaintance', highlight: '知' }]
  },
  {
    id: 'kj-n4-teach',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '教',
    romaji: 'kyou / oshi(eru)',
    meaning: 'Teach / Education',
    onyomi: 'キョウ (kyou)',
    kunyomi: 'おし-える (oshi-eru)',
    strokes: 11,
    mnemonic: 'Guiding a child (子) with lessons — to teach.',
    extras: [{ label: 'Small ょ + Long Vowel', badge: 'Small + Long', items: [{ char: 'キョウ', romaji: 'kyou', note: '教室 (kyoushitsu = classroom), 教科書 (textbook)' }] }],
    relatedWords: [{ jp: '教える', reading: 'おしえる (oshieru)', meaning: 'To teach / tell', highlight: '教' }, { jp: '教室', reading: 'きょうしつ (kyoushitsu)', meaning: 'Classroom', highlight: '教' }, { jp: '教科書', reading: 'きょうかしょ (kyoukasho)', meaning: 'Textbook', highlight: '教' }]
  },
  {
    id: 'kj-n4-study',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '勉',
    romaji: 'ben / tsuto(meru)',
    meaning: 'Diligence / Study',
    onyomi: 'ベン (ben)',
    kunyomi: 'つと-める (tsuto-meru)',
    strokes: 10,
    mnemonic: 'Exerting strength (力) to master a subject.',
    extras: [{ label: 'Dakuten + Small ょ + Long', badge: 'Dakuten + Long', items: [{ char: '勉強 (べんきょう)', romaji: 'benkyou', note: 'Study (べ + きょ + う)' }] }],
    relatedWords: [{ jp: '勉強', reading: 'べんきょう (benkyou)', meaning: 'Study', highlight: '勉' }, { jp: '勉強する', reading: 'べんきょうする (benkyou suru)', meaning: 'To study', highlight: '勉' }]
  },
  {
    id: 'kj-n4-strong',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '強',
    romaji: 'kyou / gou / tsuyo(i)',
    meaning: 'Strong / Force',
    onyomi: 'キョウ / ゴウ (kyou / gou)',
    kunyomi: 'つよ-い (tsuyo-i)',
    strokes: 11,
    mnemonic: 'A bow (弓) stretched with tough sinew — strong.',
    extras: [{ label: 'Small ょ + Long Vowel', badge: 'Small + Long', items: [{ char: 'キョウ', romaji: 'kyou', note: '勉強 (benkyou = study), 強い (tsuyoi = strong)' }] }],
    relatedWords: [{ jp: '強い', reading: 'つよい (tsuyoi)', meaning: 'Strong', highlight: '強' }, { jp: '勉強', reading: 'べんきょう (benkyou)', meaning: 'Study', highlight: '強' }]
  },
  {
    id: 'kj-n4-question',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '問',
    romaji: 'mon / to(u)',
    meaning: 'Question / Problem',
    onyomi: 'モン (mon)',
    kunyomi: 'と-う (to-u)',
    strokes: 11,
    mnemonic: 'A mouth (口) asking at the gate (門) — a question.',
    extras: [{ label: 'Dakuten Compound', badge: 'Dakuten ゛', items: [{ char: '問題 (もんだい)', romaji: 'mondai', note: 'Problem / Question (Dakuten だ)' }] }],
    relatedWords: [{ jp: '問題', reading: 'もんだい (mondai)', meaning: 'Problem / Question', highlight: '問' }, { jp: '質問', reading: 'しつもん (shitsumon)', meaning: 'Question', highlight: '問' }]
  },
  {
    id: 'kj-n4-topic',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '題',
    romaji: 'dai',
    meaning: 'Topic / Title / Problem',
    onyomi: 'ダイ (dai)',
    kunyomi: '—',
    strokes: 18,
    mnemonic: 'The main heading/page (頁) of a subject.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ダイ', romaji: 'dai', note: '宿題 (shukudai = homework), 問題 (mondai)' }] }],
    relatedWords: [{ jp: '宿題', reading: 'しゅくだい (shukudai)', meaning: 'Homework', highlight: '題' }, { jp: '問題', reading: 'もんだい (mondai)', meaning: 'Problem', highlight: '題' }]
  },
  {
    id: 'kj-n4-test',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '試',
    romaji: 'shi / kokoro(miru) / tame(su)',
    meaning: 'Test / Try',
    onyomi: 'シ (shi)',
    kunyomi: 'こころ-みる / ため-す',
    strokes: 13,
    mnemonic: 'Words (言) put to the test (式).',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'シ', romaji: 'shi', note: '試験 (shiken = exam), 試合 (shiai = match)' }] }],
    relatedWords: [{ jp: '試験', reading: 'しけん (shiken)', meaning: 'Exam / Test', highlight: '試' }, { jp: '試す', reading: 'ためす (tamesu)', meaning: 'To try out', highlight: '試' }]
  },
  {
    id: 'kj-n4-exam',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '験',
    romaji: 'ken / gen',
    meaning: 'Test / Experience / Effect',
    onyomi: 'ケン / ゲン (ken / gen)',
    kunyomi: '—',
    strokes: 18,
    mnemonic: 'A thorough inspection — exam / experience.',
    extras: [{ label: 'Dakuten Variant', badge: 'Dakuten ゛', items: [{ char: 'ケン / ゲン', romaji: 'ken / gen', note: '試験 (shiken = exam), 経験 (keiken = experience)' }] }],
    relatedWords: [{ jp: '試験', reading: 'しけん (shiken)', meaning: 'Exam', highlight: '験' }, { jp: '経験', reading: 'けいけん (keiken)', meaning: 'Experience', highlight: '験' }]
  },
  {
    id: 'kj-n4-house',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '家',
    romaji: 'ka / ke / ie / uchi',
    meaning: 'House / Home / Family',
    onyomi: 'カ / ケ (ka / ke)',
    kunyomi: 'いえ / うち (ie / uchi)',
    strokes: 10,
    mnemonic: 'A pig (豕) under a roof (宀) — ancient symbol of a household.',
    extras: [{ label: 'Dakuten Compound', badge: 'Dakuten ゛', items: [{ char: '家族 (かぞく)', romaji: 'kazoku', note: 'Family (Dakuten ぞ)' }] }],
    relatedWords: [{ jp: '家', reading: 'いえ (ie)', meaning: 'House', highlight: '家' }, { jp: '家族', reading: 'かぞく (kazoku)', meaning: 'Family', highlight: '家' }, { jp: '作家', reading: 'さっか (sakka)', meaning: 'Author', highlight: '家' }]
  },
  {
    id: 'kj-n4-room',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '室',
    romaji: 'shitsu / muro',
    meaning: 'Room',
    onyomi: 'シツ (shitsu)',
    kunyomi: 'むろ (muro)',
    strokes: 9,
    mnemonic: 'Arriving (至) under a roof (宀) — a room.',
    extras: [{ label: 'Readings', badge: "On'yomi", items: [{ char: 'シツ', romaji: 'shitsu', note: '教室 (kyoushitsu = classroom), 会議室 (meeting room)' }] }],
    relatedWords: [{ jp: '教室', reading: 'きょうしつ (kyoushitsu)', meaning: 'Classroom', highlight: '室' }, { jp: '会議室', reading: 'かいぎしつ (kaigishitsu)', meaning: 'Conference room', highlight: '室' }]
  },
  {
    id: 'kj-n4-shop',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '店',
    romaji: 'ten / mise',
    meaning: 'Shop / Store',
    onyomi: 'テン (ten)',
    kunyomi: 'みせ (mise)',
    strokes: 8,
    mnemonic: 'A covered stall (广) occupying (占) a street corner — a shop.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'みせ / テン', romaji: 'mise / ten', note: '店員 (tenin = shop clerk), 喫茶店 (cafe)' }] }],
    relatedWords: [{ jp: '店', reading: 'みせ (mise)', meaning: 'Shop / Store', highlight: '店' }, { jp: '店員', reading: 'てんいん (tenin)', meaning: 'Store clerk', highlight: '店' }, { jp: '本店', reading: 'ほんてん (honten)', meaning: 'Main store', highlight: '店' }]
  },
  {
    id: 'kj-n4-hospital',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '病',
    romaji: 'byou / hei / ya(mu)',
    meaning: 'Illness / Sick',
    onyomi: 'ビョウ / ヘイ (byou / hei)',
    kunyomi: 'や-む / やまい (ya-mu)',
    strokes: 10,
    mnemonic: 'Resting inside a sickbed shelter (疒).',
    extras: [{ label: 'Dakuten + Small ょ + Long', badge: 'Dakuten + Long', items: [{ char: 'ビョウ', romaji: 'byou', note: '病院 (byouin = hospital), 病気 (byouki = illness)' }] }],
    relatedWords: [{ jp: '病院', reading: 'びょういん (byouin)', meaning: 'Hospital', highlight: '病' }, { jp: '病気', reading: 'びょうき (byouki)', meaning: 'Illness / Sickness', highlight: '病' }]
  },
  {
    id: 'kj-n4-institution',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '院',
    romaji: 'in',
    meaning: 'Institution / Hospital',
    onyomi: 'イン (in)',
    kunyomi: '—',
    strokes: 10,
    mnemonic: 'A walled compound/hall — institution.',
    extras: [{ label: 'Readings', badge: "On'yomi", items: [{ char: 'イン', romaji: 'in', note: '病院 (byouin = hospital), 大学院 (grad school)' }] }],
    relatedWords: [{ jp: '病院', reading: 'びょういん (byouin)', meaning: 'Hospital', highlight: '院' }, { jp: '大学院', reading: 'だいがくいん (daigakuin)', meaning: 'Graduate school', highlight: '院' }]
  },
  {
    id: 'kj-n4-medicine',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '薬',
    romaji: 'yaku / kusuri',
    meaning: 'Medicine / Drug',
    onyomi: 'ヤク (yaku)',
    kunyomi: 'くすり (kusuri)',
    strokes: 16,
    mnemonic: 'Healing herbs (艹) that bring comfort (楽) — medicine.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'くすり / ヤク', romaji: 'kusuri / yaku', note: '薬局 (yakkyoku = pharmacy)' }] }],
    relatedWords: [{ jp: '薬', reading: 'くすり (kusuri)', meaning: 'Medicine', highlight: '薬' }, { jp: '薬局', reading: 'やっきょく (yakkyoku)', meaning: 'Pharmacy', highlight: '薬' }]
  },
  {
    id: 'kj-n4-trip',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '旅',
    romaji: 'ryo / tabi',
    meaning: 'Travel / Trip',
    onyomi: 'リョ (ryo)',
    kunyomi: 'たび (tabi)',
    strokes: 10,
    mnemonic: 'People gathered under a banner setting out on a journey.',
    extras: [{ label: "Small ょ On'yomi", badge: 'Small ょ', items: [{ char: 'リョ', romaji: 'ryo', note: '旅行 (ryokou = travel), 旅館 (ryokan = inn)' }] }],
    relatedWords: [{ jp: '旅行', reading: 'りょこう (ryokou)', meaning: 'Travel / Trip', highlight: '旅' }, { jp: '旅館', reading: 'りょかん (ryokan)', meaning: 'Traditional Japanese inn', highlight: '旅' }]
  },
  {
    id: 'kj-n4-map',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '図',
    romaji: 'zu / to / haka(ru)',
    meaning: 'Map / Drawing / Plan',
    onyomi: 'ズ / ト (zu / to)',
    kunyomi: 'はか-る (haka-ru)',
    strokes: 7,
    mnemonic: 'Boundaries and landmarks sketched inside a frame.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ズ (zu)', romaji: 'Map / Diagram', note: '地図 (chizu = map), 図書館 (toshokan = library)' }] }],
    relatedWords: [{ jp: '地図', reading: 'ちず (chizu)', meaning: 'Map', highlight: '図' }, { jp: '図書館', reading: 'としょかん (toshokan)', meaning: 'Library', highlight: '図' }]
  },
  {
    id: 'kj-n4-hall',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '館',
    romaji: 'kan / yakata',
    meaning: 'Public Building / Hall',
    onyomi: 'カン (kan)',
    kunyomi: 'やかた (yakata)',
    strokes: 16,
    mnemonic: 'A grand hall offering food and shelter.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'カン', romaji: 'kan', note: '映画館 (eigakan = cinema), 美術館 (art museum)' }] }],
    relatedWords: [{ jp: '映画館', reading: 'えいがかん (eigakan)', meaning: 'Movie theater', highlight: '館' }, { jp: '図書館', reading: 'としょかん (toshokan)', meaning: 'Library', highlight: '館' }]
  },
  {
    id: 'kj-n4-movie',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '映',
    romaji: 'ei / utsu(ru) / utsu(su)',
    meaning: 'Project / Reflect / Movie',
    onyomi: 'エイ (ei)',
    kunyomi: 'うつ-る / うつ-す',
    strokes: 9,
    mnemonic: 'Sunlight (日) shining onto a central screen — projection.',
    extras: [{ label: 'Long Vowel Compound', badge: 'Long', items: [{ char: '映画', romaji: 'えいが (eiga)', note: 'Movie (long えい + dakuten が)' }] }],
    relatedWords: [{ jp: '映画', reading: 'えいが (eiga)', meaning: 'Movie', highlight: '映' }, { jp: '映画館', reading: 'えいがかん (eigakan)', meaning: 'Cinema', highlight: '映' }]
  },
  {
    id: 'kj-n4-picture',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '画',
    romaji: 'ga / kaku',
    meaning: 'Picture / Stroke / Plan',
    onyomi: 'ガ / カク (ga / kaku)',
    kunyomi: '—',
    strokes: 8,
    mnemonic: 'A framed field sketched with brush strokes.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ガ (ga)', romaji: 'Picture', note: '映画 (eiga = movie), 計画 (keikaku = plan)' }] }],
    relatedWords: [{ jp: '映画', reading: 'えいが (eiga)', meaning: 'Movie', highlight: '画' }, { jp: '計画', reading: 'けいかく (keikaku)', meaning: 'Plan / Schedule', highlight: '画' }]
  },
  {
    id: 'kj-n4-music',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '音',
    romaji: 'on / in / oto / ne',
    meaning: 'Sound / Noise',
    onyomi: 'オン / イン (on / in)',
    kunyomi: 'おと / ね (oto / ne)',
    strokes: 9,
    mnemonic: 'Standing (立) over a speaking mouth (日) — sound.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'おと / オン', romaji: 'oto / on', note: '音楽 (ongaku = music), 発音 (hatsuon = pronunciation)' }] }],
    relatedWords: [{ jp: '音楽', reading: 'おんがく (ongaku)', meaning: 'Music', highlight: '音' }, { jp: '音', reading: 'おと (oto)', meaning: 'Sound', highlight: '音' }, { jp: '発音', reading: 'はつおん (hatsuon)', meaning: 'Pronunciation', highlight: '音' }]
  },
  {
    id: 'kj-n4-fun',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '楽',
    romaji: 'gaku / raku / tano(shii)',
    meaning: 'Fun / Comfortable / Music',
    onyomi: 'ガク / ラク (gaku / raku)',
    kunyomi: 'たの-しい (tano-shii)',
    strokes: 13,
    mnemonic: 'Bells and drums on a wooden stand — music and enjoyment.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ガク / ラク', romaji: 'gaku / raku', note: '音楽 (ongaku = music), 楽しい (tanoshii = fun)' }] }],
    relatedWords: [{ jp: '楽しい', reading: 'たのしい (tanoshii)', meaning: 'Fun / Enjoyable', highlight: '楽' }, { jp: '音楽', reading: 'おんがく (ongaku)', meaning: 'Music', highlight: '楽' }, { jp: '楽', reading: 'らく (raku)', meaning: 'Comfortable / Easy', highlight: '楽' }]
  },
  {
    id: 'kj-n4-song',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '歌',
    romaji: 'ka / uta / uta(u)',
    meaning: 'Song / Sing',
    onyomi: 'カ (ka)',
    kunyomi: 'うた / うた-う (uta / uta-u)',
    strokes: 14,
    mnemonic: 'Opening the mouth (欠) to sing lyrical melodies.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'うた / カ', romaji: 'uta / ka', note: '歌手 (kashu = singer), 歌う (utau = to sing)' }] }],
    relatedWords: [{ jp: '歌', reading: 'うた (uta)', meaning: 'Song', highlight: '歌' }, { jp: '歌う', reading: 'うたう (utau)', meaning: 'To sing', highlight: '歌' }, { jp: '歌手', reading: 'かしゅ (kashu)', meaning: 'Singer', highlight: '歌' }]
  },
  {
    id: 'kj-n4-same',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '同',
    romaji: 'dou / ona(ji)',
    meaning: 'Same / Identical',
    onyomi: 'ドウ (dou)',
    kunyomi: 'おな-じ (ona-ji)',
    strokes: 6,
    mnemonic: 'Everyone speaking with one (一) mouth (口) under the same roof.',
    extras: [{ label: 'Dakuten Long Vowel', badge: 'Dakuten + Long', items: [{ char: 'ドウ', romaji: 'dou', note: '同時 (douji = simultaneous), 同じ (onaji = same)' }] }],
    relatedWords: [{ jp: '同じ', reading: 'おなじ (onaji)', meaning: 'Same', highlight: '同' }, { jp: '同時', reading: 'どうじ (douji)', meaning: 'At the same time', highlight: '同' }]
  },
  {
    id: 'kj-n4-different',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '違',
    romaji: 'i / chiga(u) / chiga(eru)',
    meaning: 'Differ / Mistake',
    onyomi: 'イ (i)',
    kunyomi: 'ちが-う / ちが-える',
    strokes: 13,
    mnemonic: 'Walking (辶) in diverging directions — different.',
    extras: [{ label: "Dakuten in Kun'yomi", badge: 'Dakuten ゛', items: [{ char: 'ちがう', romaji: 'chigau', note: 'To differ / be wrong (voiced が)' }] }],
    relatedWords: [{ jp: '違う', reading: 'ちがう (chigau)', meaning: 'To be different / wrong', highlight: '違' }, { jp: '間違い', reading: 'まちがい (machigai)', meaning: 'Mistake', highlight: '違' }]
  },
  {
    id: 'kj-n4-convenient',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '便',
    romaji: 'ben / bin / tayo(ri)',
    meaning: 'Convenient / Mail / Flight',
    onyomi: 'ベン / ビン (ben / bin)',
    kunyomi: 'たよ-り (tayo-ri)',
    strokes: 9,
    mnemonic: 'A person (亻) making things easier and more convenient.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ベン / ビン', romaji: 'ben / bin', note: '便利 (benri = convenient), 郵便局 (post office)' }] }],
    relatedWords: [{ jp: '便利', reading: 'べんり (benri)', meaning: 'Convenient', highlight: '便' }, { jp: '郵便局', reading: 'ゆうびんきょく (yuubinkyoku)', meaning: 'Post office', highlight: '便' }]
  },
  {
    id: 'kj-n4-important',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '大切',
    romaji: 'taisetsu (大 + 切)',
    meaning: 'Important / Precious',
    onyomi: 'セツ / サイ (setsu / sai)',
    kunyomi: 'き-る / たいせつ',
    strokes: 4,
    mnemonic: 'Character 切 (Cut / Urgent): a knife (刀) cutting seven (七) parts.',
    extras: [{ label: 'Small っ Rule', badge: 'Phonetic', items: [{ char: '切手 (きって)', romaji: 'kitte', note: 'Stamp (small っ)' }, { char: '親切 (しんせつ)', romaji: 'shinsetsu', note: 'Kind' }] }],
    relatedWords: [{ jp: '大切', reading: 'たいせつ (taisetsu)', meaning: 'Important', highlight: '大切' }, { jp: '親切', reading: 'しんせつ (shinsetsu)', meaning: 'Kind', highlight: '大切' }, { jp: '切る', reading: 'きる (kiru)', meaning: 'To cut', highlight: '大切' }]
  },
  {
    id: 'kj-n4-heart',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '心',
    romaji: 'shin / kokoro',
    meaning: 'Heart / Mind / Spirit',
    onyomi: 'シン (shin)',
    kunyomi: 'こころ (kokoro)',
    strokes: 4,
    mnemonic: 'A beating heart with three droplets around it.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'こころ / シン', romaji: 'kokoro / shin', note: '安心 (anshin = relief), 心配 (shinpai = worry)' }] }],
    relatedWords: [{ jp: '心', reading: 'こころ (kokoro)', meaning: 'Heart / Mind', highlight: '心' }, { jp: '安心', reading: 'あんしん (anshin)', meaning: 'Relief / Peace of mind', highlight: '心' }, { jp: '心配', reading: 'しんぱい (shinpai)', meaning: 'Worry', highlight: '心' }]
  },
  {
    id: 'kj-n4-body',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '体',
    romaji: 'tai / tei / karada',
    meaning: 'Body',
    onyomi: 'タイ / テイ (tai / tei)',
    kunyomi: 'からだ (karada)',
    strokes: 7,
    mnemonic: 'A person (亻) + root/book (本) — the physical body.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'からだ / タイ', romaji: 'karada / tai', note: '体調 (taichou = physical condition)' }] }],
    relatedWords: [{ jp: '体', reading: 'からだ (karada)', meaning: 'Body', highlight: '体' }, { jp: '体重', reading: 'たいじゅう (taijuu)', meaning: 'Body weight', highlight: '体' }]
  },
  {
    id: 'kj-n4-head',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '頭',
    romaji: 'tou / zu / atama',
    meaning: 'Head / Top',
    onyomi: 'トウ / ズ / ト (tou / zu / to)',
    kunyomi: 'あたま / かしら',
    strokes: 16,
    mnemonic: 'Beans/vessel (豆) + page/head (頁) — the head.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ズ (zu)', romaji: 'Head', note: '頭痛 (zutsuu = headache)' }] }],
    relatedWords: [{ jp: '頭', reading: 'あたま (atama)', meaning: 'Head', highlight: '頭' }, { jp: '頭がいい', reading: 'あたまがいい (atama ga ii)', meaning: 'Smart / Clever', highlight: '頭' }]
  },
  {
    id: 'kj-n4-face',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '顔',
    romaji: 'gan / kao',
    meaning: 'Face',
    onyomi: 'ガン (gan)',
    kunyomi: 'かお (kao)',
    strokes: 18,
    mnemonic: 'Forehead and features on the head (頁) — face.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ガン (gan)', romaji: 'Face', note: '洗顔 (sengan = washing face)' }] }],
    relatedWords: [{ jp: '顔', reading: 'かお (kao)', meaning: 'Face', highlight: '顔' }, { jp: '笑顔', reading: 'えがお (egao)', meaning: 'Smiling face', highlight: '顔' }]
  },
  {
    id: 'kj-n4-voice',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '声',
    romaji: 'sei / shou / koe',
    meaning: 'Voice',
    onyomi: 'セイ / ショウ (sei / shou)',
    kunyomi: 'こえ (koe)',
    strokes: 7,
    mnemonic: "Sound echoing out — a person's voice.",
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'こえ / セイ', romaji: 'koe / sei', note: '大声 (oogoe = loud voice), 声優 (seiyuu = voice actor)' }] }],
    relatedWords: [{ jp: '声', reading: 'こえ (koe)', meaning: 'Voice', highlight: '声' }, { jp: '大声', reading: 'おおごえ (oogoe)', meaning: 'Loud voice', highlight: '声' }]
  },
  {
    id: 'kj-n4-weather',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '天',
    romaji: 'ten / ame / ama',
    meaning: 'Heaven / Sky / Weather',
    onyomi: 'テン (ten)',
    kunyomi: 'あめ / あま-',
    strokes: 4,
    mnemonic: 'Above a big (大) person lies the heavens.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'テン', romaji: 'ten', note: '天気 (tenki = weather), 天国 (tengoku = heaven)' }] }],
    relatedWords: [{ jp: '天気', reading: 'てんき (tenki)', meaning: 'Weather', highlight: '天' }, { jp: '天気予報', reading: 'てんきよほう (tenkiyohou)', meaning: 'Weather forecast', highlight: '天' }]
  },
  {
    id: 'kj-n4-spirit',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '気',
    romaji: 'ki / ke',
    meaning: 'Spirit / Air / Mood',
    onyomi: 'キ / ケ (ki / ke)',
    kunyomi: '—',
    strokes: 6,
    mnemonic: 'Rising steam/energy vapors — spirit and atmosphere.',
    extras: [{ label: 'Dakuten Compound', badge: 'Dakuten ゛', items: [{ char: '元気 (げんき)', romaji: 'genki', note: 'Healthy / Energetic (Dakuten げ)' }] }],
    relatedWords: [{ jp: '元気', reading: 'げんき (genki)', meaning: 'Healthy / Energetic', highlight: '気' }, { jp: '天気', reading: 'てんき (tenki)', meaning: 'Weather', highlight: '気' }, { jp: '人気', reading: 'にんき (ninki)', meaning: 'Popular', highlight: '気' }]
  },
  {
    id: 'kj-n4-wind',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '風',
    romaji: 'fuu / fu / kaze',
    meaning: 'Wind / Style',
    onyomi: 'フウ / フ (fuu / fu)',
    kunyomi: 'かぜ / かざ- (kaze)',
    strokes: 9,
    mnemonic: 'Wind blowing inside a sail.',
    extras: [{ label: 'Dakuten & Long Vowel', badge: 'Dakuten + Long', items: [{ char: 'かぜ', romaji: 'kaze', note: 'Wind / Cold' }, { char: 'フウ', romaji: 'fuu', note: '台風 (taifuu = typhoon)' }] }],
    relatedWords: [{ jp: '風', reading: 'かぜ (kaze)', meaning: 'Wind', highlight: '風' }, { jp: '風邪', reading: 'かぜ (kaze)', meaning: 'Cold (illness)', highlight: '風' }, { jp: '台風', reading: 'たいふう (taifuu)', meaning: 'Typhoon', highlight: '風' }]
  },
  {
    id: 'kj-n4-sea',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '海',
    romaji: 'kai / umi',
    meaning: 'Sea / Ocean',
    onyomi: 'カイ (kai)',
    kunyomi: 'うみ (umi)',
    strokes: 9,
    mnemonic: 'Water drops (氵) every (毎) wave — the ocean.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'うみ / カイ', romaji: 'umi / kai', note: '海外 (kaigai = overseas)' }] }],
    relatedWords: [{ jp: '海', reading: 'うみ (umi)', meaning: 'Sea / Ocean', highlight: '海' }, { jp: '海外', reading: 'かいがい (kaigai)', meaning: 'Overseas / Abroad', highlight: '海' }]
  },
  {
    id: 'kj-n4-pond',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '池',
    romaji: 'chi / ike',
    meaning: 'Pond',
    onyomi: 'チ (chi)',
    kunyomi: 'いけ (ike)',
    strokes: 6,
    mnemonic: 'Water (氵) collected in a basin — a pond.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'いけ / チ', romaji: 'ike / chi', note: '電池 (denchi = battery)' }] }],
    relatedWords: [{ jp: '池', reading: 'いけ (ike)', meaning: 'Pond', highlight: '池' }, { jp: '電池', reading: 'でんち (denchi)', meaning: 'Battery', highlight: '池' }]
  },
  {
    id: 'kj-n4-town',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '町',
    romaji: 'chou / machi',
    meaning: 'Town / District',
    onyomi: 'チョウ (chou)',
    kunyomi: 'まち (machi)',
    strokes: 7,
    mnemonic: 'Rice fields (田) laid out along street blocks (丁) — town.',
    extras: [{ label: 'Small ょ + Long Vowel', badge: 'Small + Long', items: [{ char: 'チョウ', romaji: 'chou', note: '町長 (chouchou = town mayor)' }] }],
    relatedWords: [{ jp: '町', reading: 'まち (machi)', meaning: 'Town', highlight: '町' }, { jp: '下町', reading: 'したまち (shitamachi)', meaning: 'Downtown / Old town', highlight: '町' }]
  },
  {
    id: 'kj-n4-world',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '世',
    romaji: 'sei / se / yo',
    meaning: 'World / Generation',
    onyomi: 'セイ / セ (sei / se)',
    kunyomi: 'よ (yo)',
    strokes: 5,
    mnemonic: 'Three decades (三十) linked together — a generation / world.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'セ / セイ', romaji: 'se / sei', note: '世界 (sekai = world), お世話 (osewa = care)' }] }],
    relatedWords: [{ jp: '世界', reading: 'せかい (sekai)', meaning: 'World', highlight: '世' }, { jp: '世紀', reading: 'せいき (seiki)', meaning: 'Century', highlight: '世' }]
  },
  {
    id: 'kj-n4-boundary',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '界',
    romaji: 'kai',
    meaning: 'World / Boundary',
    onyomi: 'カイ (kai)',
    kunyomi: '—',
    strokes: 9,
    mnemonic: 'Fields (田) divided by boundaries — realm / world.',
    extras: [{ label: 'Readings', badge: "On'yomi", items: [{ char: 'カイ', romaji: 'kai', note: '世界 (sekai = world), 限界 (genkai = limit)' }] }],
    relatedWords: [{ jp: '世界', reading: 'せかい (sekai)', meaning: 'World', highlight: '界' }, { jp: '業界', reading: 'ぎょうかい (gyoukai)', meaning: 'Industry', highlight: '界' }]
  },
  {
    id: 'kj-n4-capital',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '京',
    romaji: 'kyou / kei',
    meaning: 'Capital',
    onyomi: 'キョウ / ケイ (kyou / kei)',
    kunyomi: 'みやこ (miyako)',
    strokes: 8,
    mnemonic: 'A grand capital tower rising above the city.',
    extras: [{ label: 'Small ょ + Long Vowel', badge: 'Small + Long', items: [{ char: 'キョウ', romaji: 'kyou', note: '東京 (Toukyou), 京都 (Kyouto)' }] }],
    relatedWords: [{ jp: '東京', reading: 'とうきょう (Toukyou)', meaning: 'Tokyo', highlight: '京' }, { jp: '京都', reading: 'きょうと (Kyouto)', meaning: 'Kyoto', highlight: '京' }]
  },
  {
    id: 'kj-n4-metropolis',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '都',
    romaji: 'to / tsu / miyako',
    meaning: 'Metropolis / Capital',
    onyomi: 'ト / ツ (to / tsu)',
    kunyomi: 'みやこ (miyako)',
    strokes: 11,
    mnemonic: 'A great city wall around the capital.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'ト / ツ', romaji: 'to / tsu', note: '東京都 (Toukyou-to), 都合 (tsugou = convenience)' }] }],
    relatedWords: [{ jp: '京都', reading: 'きょうと (Kyouto)', meaning: 'Kyoto', highlight: '都' }, { jp: '都合', reading: 'つごう (tsugou)', meaning: 'Convenience / Schedule', highlight: '都' }]
  },
  {
    id: 'kj-n4-way',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '道',
    romaji: 'dou / tou / michi',
    meaning: 'Road / Way / Path',
    onyomi: 'ドウ / トウ (dou / tou)',
    kunyomi: 'みち (michi)',
    strokes: 12,
    mnemonic: "Walking (辶) forward with one's head/neck (首) — a road.",
    extras: [{ label: 'Dakuten Long Vowel', badge: 'Dakuten + Long', items: [{ char: 'ドウ', romaji: 'dou', note: '柔道 (juudou), 北海道 (Hokkaidou)' }] }],
    relatedWords: [{ jp: '道', reading: 'みち (michi)', meaning: 'Road / Street', highlight: '道' }, { jp: '水道', reading: 'すいどう (suidou)', meaning: 'Water supply', highlight: '道' }]
  },
  {
    id: 'kj-n4-pass',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '通',
    romaji: 'tsuu / tsu / too(ru) / kayo(u)',
    meaning: 'Pass Through / Commute',
    onyomi: 'ツウ / ツ (tsuu / tsu)',
    kunyomi: 'とお-る / かよ-う',
    strokes: 10,
    mnemonic: 'Moving (辶) smoothly through a corridor — commuting.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'ツウ', romaji: 'tsuu', note: '交通 (koutsuu = traffic), 通勤 (tsuukin = commute)' }] }],
    relatedWords: [{ jp: '通る', reading: 'とおる (tooru)', meaning: 'To pass through', highlight: '通' }, { jp: '通う', reading: 'かよう (kayou)', meaning: 'To commute', highlight: '通' }, { jp: '普通', reading: 'ふつう (futsuu)', meaning: 'Normal / Local train', highlight: '通' }]
  },
  {
    id: 'kj-n4-move',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '動',
    romaji: 'dou / ugo(ku) / ugo(kasu)',
    meaning: 'Move / Motion',
    onyomi: 'ドウ (dou)',
    kunyomi: 'うご-く / うご-かす',
    strokes: 11,
    mnemonic: 'Heavy (重) force (力) putting things in motion.',
    extras: [{ label: 'Dakuten Long Vowel', badge: 'Dakuten + Long', items: [{ char: 'ドウ', romaji: 'dou', note: '自動車 (jidousha = car), 動物 (doubutsu = animal)' }] }],
    relatedWords: [{ jp: '動く', reading: 'うごく (ugoku)', meaning: 'To move', highlight: '動' }, { jp: '動物', reading: 'どうぶつ (doubutsu)', meaning: 'Animal', highlight: '動' }, { jp: '運動', reading: 'うんどう (undou)', meaning: 'Exercise', highlight: '動' }]
  },
  {
    id: 'kj-n4-stop',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '止',
    romaji: 'shi / to(maru) / to(meru)',
    meaning: 'Stop',
    onyomi: 'シ (shi)',
    kunyomi: 'と-まる / と-める',
    strokes: 4,
    mnemonic: 'A footprint planted firmly to stop.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'とまる / とめる', romaji: 'tomaru / tomeru', note: 'To stop' }, { char: 'シ', romaji: 'shi', note: '中止 (chuushi = cancellation)' }] }],
    relatedWords: [{ jp: '止まる', reading: 'とまる (tomaru)', meaning: 'To stop', highlight: '止' }, { jp: '中止', reading: 'ちゅうし (chuushi)', meaning: 'Cancellation', highlight: '止' }]
  },
  {
    id: 'kj-n4-walk',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '歩',
    romaji: 'ho / bu / fu / aru(ku)',
    meaning: 'Walk / Step',
    onyomi: 'ホ / ブ / フ (ho / bu / fu)',
    kunyomi: 'ある-く / あゆ-む',
    strokes: 8,
    mnemonic: 'Stop (止) and step forward — walking.',
    extras: [{ label: 'Handakuten Compound', badge: 'Handakuten ゜', items: [{ char: '散歩 (さんぽ)', romaji: 'sanpo', note: 'Stroll / Walk (Handakuten ぽ)' }] }],
    relatedWords: [{ jp: '歩く', reading: 'あるく (aruku)', meaning: 'To walk', highlight: '歩' }, { jp: '散歩', reading: 'さんぽ (sanpo)', meaning: 'Walk / Stroll', highlight: '歩' }]
  },
  {
    id: 'kj-n4-run',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '走',
    romaji: 'sou / hashi(ru)',
    meaning: 'Run',
    onyomi: 'ソウ (sou)',
    kunyomi: 'はし-る (hashi-ru)',
    strokes: 7,
    mnemonic: 'Earth (土) kicking up under running legs.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'ソウ', romaji: 'sou', note: '競走 (kyousou = race)' }] }],
    relatedWords: [{ jp: '走る', reading: 'はしる (hashiru)', meaning: 'To run', highlight: '走' }, { jp: '疾走', reading: 'しっそう (shissou)', meaning: 'Sprint', highlight: '走' }]
  },
  {
    id: 'kj-n4-wait',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '待',
    romaji: 'tai / ma(tsu)',
    meaning: 'Wait',
    onyomi: 'タイ (tai)',
    kunyomi: 'ま-つ (ma-tsu)',
    strokes: 9,
    mnemonic: 'Standing (彳) by the temple (寺) waiting for someone.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'まつ / タイ', romaji: 'matsu / tai', note: '招待 (shoutai = invitation)' }] }],
    relatedWords: [{ jp: '待つ', reading: 'まつ (matsu)', meaning: 'To wait', highlight: '待' }, { jp: '招待', reading: 'しょうたい (shoutai)', meaning: 'Invitation', highlight: '待' }]
  },
  {
    id: 'kj-n4-hold',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '持',
    romaji: 'ji / mo(tsu)',
    meaning: 'Hold / Have / Possess',
    onyomi: 'ジ (ji)',
    kunyomi: 'も-つ (mo-tsu)',
    strokes: 9,
    mnemonic: 'A hand (扌) holding onto something.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ジ (ji)', romaji: 'Hold', note: '気持ち (kimochi = feeling), 維持 (iji = maintenance)' }] }],
    relatedWords: [{ jp: '持つ', reading: 'もつ (motsu)', meaning: 'To hold / have', highlight: '持' }, { jp: '気持ち', reading: 'きもち (kimochi)', meaning: 'Feeling / Mood', highlight: '持' }, { jp: 'お金持ち', reading: 'おかねもち (okanemochi)', meaning: 'Rich person', highlight: '持' }]
  },
  {
    id: 'kj-n4-send',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '送',
    romaji: 'sou / oku(ru)',
    meaning: 'Send / See Off',
    onyomi: 'ソウ (sou)',
    kunyomi: 'おく-る (oku-ru)',
    strokes: 9,
    mnemonic: 'Moving (辶) a gift along its path — to send.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'ソウ', romaji: 'sou', note: '送料 (souryou = shipping fee), 送信 (soushin = transmit)' }] }],
    relatedWords: [{ jp: '送る', reading: 'おくる (okuru)', meaning: 'To send', highlight: '送' }, { jp: '見送る', reading: 'みおくる (miokuru)', meaning: 'To see someone off', highlight: '送' }]
  },
  {
    id: 'kj-n4-open',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '開',
    romaji: 'kai / a(ku) / a(keru) / hira(ku)',
    meaning: 'Open',
    onyomi: 'カイ (kai)',
    kunyomi: 'あ-く / あ-ける / ひら-く',
    strokes: 12,
    mnemonic: 'Two hands lifting the bar off a gate (門) to open it.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'あける / ひらく', romaji: 'akeru / hiraku', note: 'To open' }, { char: 'カイ', romaji: 'kai', note: '開始 (kaishi = start)' }] }],
    relatedWords: [{ jp: '開ける', reading: 'あける (akeru)', meaning: 'To open', highlight: '開' }, { jp: '開く', reading: 'ひらく (hiraku)', meaning: 'To open / hold an event', highlight: '開' }]
  },
  {
    id: 'kj-n4-close',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '閉',
    romaji: 'hei / shi(maru) / shi(meru)',
    meaning: 'Close / Shut',
    onyomi: 'ヘイ (hei)',
    kunyomi: 'し-まる / し-める / と-じる',
    strokes: 11,
    mnemonic: 'Fastening a bolt across a gate (門) to close it.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'ヘイ', romaji: 'hei', note: '閉店 (heiten = closing a shop)' }] }],
    relatedWords: [{ jp: '閉める', reading: 'しめる (shimeru)', meaning: 'To close', highlight: '閉' }, { jp: '閉まる', reading: 'しまる (shimaru)', meaning: 'To be closed', highlight: '閉' }]
  },
  {
    id: 'kj-n4-begin',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '始',
    romaji: 'shi / haji(meru) / haji(maru)',
    meaning: 'Begin / Start',
    onyomi: 'シ (shi)',
    kunyomi: 'はじ-める / はじ-まる',
    strokes: 8,
    mnemonic: 'A woman (女) + platform (台) — beginning a new endeavor.',
    extras: [{ label: "Dakuten in Kun'yomi", badge: 'Dakuten ゛', items: [{ char: 'はじめる', romaji: 'hajimeru', note: 'To start (voiced じ)' }] }],
    relatedWords: [{ jp: '始める', reading: 'はじめる (hajimeru)', meaning: 'To start (something)', highlight: '始' }, { jp: '始まる', reading: 'はじまる (hajimaru)', meaning: 'To begin', highlight: '始' }]
  },
  {
    id: 'kj-n4-end',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '終',
    romaji: 'shuu / o(waru) / o(eru)',
    meaning: 'End / Finish',
    onyomi: 'シュウ (shuu)',
    kunyomi: 'お-わる / お-える (o-waru)',
    strokes: 11,
    mnemonic: 'Tying off the final knot of a thread (糸) in winter (冬).',
    extras: [{ label: 'Small ゅ + Long Vowel', badge: 'Small + Long', items: [{ char: 'シュウ', romaji: 'shuu', note: '最終 (saishuu = last/final), 終了 (end)' }] }],
    relatedWords: [{ jp: '終わる', reading: 'おわる (owaru)', meaning: 'To end / finish', highlight: '終' }, { jp: '最終', reading: 'さいしゅう (saishuu)', meaning: 'Last / Final', highlight: '終' }]
  },
  {
    id: 'kj-n4-early',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '早',
    romaji: 'sou / sa / haya(i)',
    meaning: 'Early / Fast',
    onyomi: 'ソウ / サ (sou / sa)',
    kunyomi: 'はや-い (haya-i)',
    strokes: 6,
    mnemonic: 'The sun (日) rising early over the horizon (十).',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'ソウ', romaji: 'sou', note: '早朝 (souchou = early morning), 早速 (sassoku)' }] }],
    relatedWords: [{ jp: '早い', reading: 'はやい (hayai)', meaning: 'Early / Fast', highlight: '早' }, { jp: '早朝', reading: 'そうちょう (souchou)', meaning: 'Early morning', highlight: '早' }]
  },
  {
    id: 'kj-n4-bright',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '明',
    romaji: 'mei / myou / aka(rui)',
    meaning: 'Bright / Clear / Next',
    onyomi: 'メイ / ミョウ (mei / myou)',
    kunyomi: 'あか-るい / あ-ける',
    strokes: 8,
    mnemonic: 'Sun (日) and moon (月) shining together — bright!',
    extras: [{ label: 'Long Vowel & Small ょ', badge: 'Long / Small', items: [{ char: 'メイ / ミョウ', romaji: 'mei / myou', note: '説明 (setsumei = explanation), 明日 (ashita)' }] }],
    relatedWords: [{ jp: '明るい', reading: 'あかるい (akarui)', meaning: 'Bright / Cheerful', highlight: '明' }, { jp: '明日', reading: 'あした (ashita)', meaning: 'Tomorrow', highlight: '明' }, { jp: '説明', reading: 'せつめい (setsumei)', meaning: 'Explanation', highlight: '明' }]
  },
  {
    id: 'kj-n4-dark',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '暗',
    romaji: 'an / kura(i)',
    meaning: 'Dark',
    onyomi: 'アン (an)',
    kunyomi: 'くら-い (kura-i)',
    strokes: 13,
    mnemonic: 'Sun (日) covered by heavy sound/clouds — dark.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'くらい / アン', romaji: 'kurai / an', note: '暗記 (anki = memorization)' }] }],
    relatedWords: [{ jp: '暗い', reading: 'くらい (kurai)', meaning: 'Dark', highlight: '暗' }, { jp: '暗記', reading: 'あんき (anki)', meaning: 'Memorization', highlight: '暗' }]
  },
  {
    id: 'kj-n4-near',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '近',
    romaji: 'kin / chika(i)',
    meaning: 'Near / Close',
    onyomi: 'キン (kin)',
    kunyomi: 'ちか-い (chika-i)',
    strokes: 7,
    mnemonic: 'Walking (辶) a short axe-throw away — nearby.',
    extras: [{ label: 'Dakuten Rendaku', badge: 'Dakuten ゛', items: [{ char: '近所 (きんじょ)', romaji: 'kinjo', note: 'Neighborhood (Dakuten じょ)' }] }],
    relatedWords: [{ jp: '近い', reading: 'ちかい (chikai)', meaning: 'Near / Close', highlight: '近' }, { jp: '最近', reading: 'さいきん (saikin)', meaning: 'Recently', highlight: '近' }, { jp: '近所', reading: 'きんじょ (kinjo)', meaning: 'Neighborhood', highlight: '近' }]
  },
  {
    id: 'kj-n4-far',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '遠',
    romaji: 'en / on / too(i)',
    meaning: 'Far / Distant',
    onyomi: 'エン / オン (en / on)',
    kunyomi: 'とお-い (too-i)',
    strokes: 13,
    mnemonic: 'Walking (辶) a long distance away — far.',
    extras: [{ label: "Long Vowel Kun'yomi", badge: 'Long', items: [{ char: '遠い', romaji: 'とおい (tooi)', note: 'Far (long とお)' }] }],
    relatedWords: [{ jp: '遠い', reading: 'とおい (tooi)', meaning: 'Far / Distant', highlight: '遠' }, { jp: '遠慮', reading: 'えんりょ (enryo)', meaning: 'Reserve / Hesitation', highlight: '遠' }]
  },
  {
    id: 'kj-n4-fast',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '速',
    romaji: 'soku / haya(i)',
    meaning: 'Fast / Quick / Speed',
    onyomi: 'ソク (soku)',
    kunyomi: 'はや-い (haya-i)',
    strokes: 10,
    mnemonic: 'Moving (辶) swiftly like a bundle of arrows — fast.',
    extras: [{ label: 'Small っ Rule', badge: 'Phonetic', items: [{ char: '早速 (さっそく)', romaji: 'sassoku', note: 'Immediately (small っ)' }] }],
    relatedWords: [{ jp: '速い', reading: 'はやい (hayai)', meaning: 'Fast / Quick', highlight: '速' }, { jp: '速度', reading: 'そくど (sokudo)', meaning: 'Speed', highlight: '速' }]
  },
  {
    id: 'kj-n4-slow',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '遅',
    romaji: 'chi / oku(reru) / oso(i)',
    meaning: 'Slow / Late',
    onyomi: 'チ (chi)',
    kunyomi: 'おく-れる / oso-i (oso-i)',
    strokes: 12,
    mnemonic: 'Walking (辶) slowly behind a rhinoceros — late.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'おそい / おくれる', romaji: 'osoi / okureru', note: 'Slow / To be late' }] }],
    relatedWords: [{ jp: '遅い', reading: 'おそい (osoi)', meaning: 'Slow / Late', highlight: '遅' }, { jp: '遅れる', reading: 'おくれる (okureru)', meaning: 'To be late', highlight: '遅' }]
  },
  {
    id: 'kj-n4-heavy',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '重',
    romaji: 'juu / chou / omo(i) / kasa(neru)',
    meaning: 'Heavy / Important / Stack',
    onyomi: 'ジュウ / チョウ (juu / chou)',
    kunyomi: 'おも-い / かさ-ねる',
    strokes: 9,
    mnemonic: 'Layers stacked heavily one atop another.',
    extras: [{ label: 'Dakuten + Small ゅ + Long', badge: 'Dakuten + Long', items: [{ char: 'ジュウ', romaji: 'juu', note: '重要 (juuyou = important), 体重 (body weight)' }] }],
    relatedWords: [{ jp: '重い', reading: 'おもい (omoi)', meaning: 'Heavy', highlight: '重' }, { jp: '重要', reading: 'じゅうよう (juuyou)', meaning: 'Important', highlight: '重' }]
  },
  {
    id: 'kj-n4-light',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '軽',
    romaji: 'kei / karu(i)',
    meaning: 'Light (Weight)',
    onyomi: 'ケイ (kei)',
    kunyomi: 'かる-い (karu-i)',
    strokes: 12,
    mnemonic: 'A nimble light cart (車) — lightweight.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'ケイ', romaji: 'kei', note: '気軽 (kigaru = lighthearted)' }] }],
    relatedWords: [{ jp: '軽い', reading: 'かるい (karui)', meaning: 'Light (not heavy)', highlight: '軽' }, { jp: '気軽', reading: 'きがる (kigaru)', meaning: 'Carefree / Casual', highlight: '軽' }]
  },
  {
    id: 'kj-n4-hot',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '暑',
    romaji: 'sho / atsu(i)',
    meaning: 'Hot (Weather)',
    onyomi: 'ショ (sho)',
    kunyomi: 'あつ-い (atsu-i)',
    strokes: 12,
    mnemonic: 'The sun (日) blazing down — hot weather.',
    extras: [{ label: "Small ょ On'yomi", badge: 'Small ょ', items: [{ char: 'ショ', romaji: 'sho', note: '猛暑 (mousho = extreme heat)' }] }],
    relatedWords: [{ jp: '暑い', reading: 'あつい (atsui)', meaning: 'Hot (weather)', highlight: '暑' }]
  },
  {
    id: 'kj-n4-cold',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '寒',
    romaji: 'kan / samu(i)',
    meaning: 'Cold (Weather)',
    onyomi: 'カン (kan)',
    kunyomi: 'さむ-い (samu-i)',
    strokes: 12,
    mnemonic: 'Huddling under a roof (宀) with ice below — cold weather.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'さむい / カン', romaji: 'samui / kan', note: '寒気 (samuke = chill)' }] }],
    relatedWords: [{ jp: '寒い', reading: 'さむい (samui)', meaning: 'Cold (weather)', highlight: '寒' }]
  },
  {
    id: 'kj-n4-meaning',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '意',
    romaji: 'i',
    meaning: 'Meaning / Mind / Idea',
    onyomi: 'イ (i)',
    kunyomi: '—',
    strokes: 13,
    mnemonic: 'Sound (音) rising from the heart (心) — meaning / intention.',
    extras: [{ label: 'Dakuten Compound', badge: 'Dakuten ゛', items: [{ char: '意味 (いみ)', romaji: 'imi', note: 'Meaning' }, { char: '意見 (いけん)', romaji: 'iken', note: 'Opinion' }] }],
    relatedWords: [{ jp: '意味', reading: 'いみ (imi)', meaning: 'Meaning', highlight: '意' }, { jp: '意見', reading: 'いけん (iken)', meaning: 'Opinion', highlight: '意' }, { jp: '注意', reading: 'ちゅうい (chuui)', meaning: 'Caution / Attention', highlight: '意' }]
  },
  {
    id: 'kj-n4-taste',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '味',
    romaji: 'mi / aji',
    meaning: 'Taste / Flavor',
    onyomi: 'ミ (mi)',
    kunyomi: 'あじ (aji)',
    strokes: 8,
    mnemonic: 'A mouth (口) savoring flavors — taste.',
    extras: [{ label: "Dakuten in Kun'yomi", badge: 'Dakuten ゛', items: [{ char: 'あじ', romaji: 'aji', note: 'Taste / Flavor (voiced じ)' }] }],
    relatedWords: [{ jp: '味', reading: 'あじ (aji)', meaning: 'Taste / Flavor', highlight: '味' }, { jp: '意味', reading: 'いみ (imi)', meaning: 'Meaning', highlight: '味' }, { jp: '趣味', reading: 'しゅみ (shumi)', meaning: 'Hobby', highlight: '味' }]
  }
,
  {
    id: 'kj-n4-spring',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '春',
    romaji: 'shun / haru',
    meaning: 'Spring',
    onyomi: 'シュン (shun)',
    kunyomi: 'はる (haru)',
    strokes: 9,
    mnemonic: 'Three people (三) under the sun (日) enjoying spring.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'はる / シュン', romaji: 'haru / shun', note: '春休み (haruyasumi = spring break), 青春 (seishun)' }] }],
    relatedWords: [{ jp: '春', reading: 'はる (haru)', meaning: 'Spring', highlight: '春' }, { jp: '春休み', reading: 'はるやすみ (haruyasumi)', meaning: 'Spring vacation', highlight: '春' }]
  },
  {
    id: 'kj-n4-summer',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '夏',
    romaji: 'ka / ge / natsu',
    meaning: 'Summer',
    onyomi: 'カ / ゲ (ka / ge)',
    kunyomi: 'なつ (natsu)',
    strokes: 10,
    mnemonic: 'Walking slowly under the blazing summer sun.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'なつ / カ', romaji: 'natsu / ka', note: '夏休み (natsuyasumi = summer vacation)' }] }],
    relatedWords: [{ jp: '夏', reading: 'なつ (natsu)', meaning: 'Summer', highlight: '夏' }, { jp: '夏休み', reading: 'なつやすみ (natsuyasumi)', meaning: 'Summer vacation', highlight: '夏' }]
  },
  {
    id: 'kj-n4-autumn',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '秋',
    romaji: 'shuu / aki',
    meaning: 'Autumn / Fall',
    onyomi: 'シュウ (shuu)',
    kunyomi: 'あき (aki)',
    strokes: 9,
    mnemonic: 'Grain (禾) glowing golden like fire (火) in autumn.',
    extras: [{ label: 'Small ゅ + Long Vowel', badge: 'Small + Long', items: [{ char: 'シュウ', romaji: 'shuu', note: '秋分 (shuubun = autumn equinox)' }] }],
    relatedWords: [{ jp: '秋', reading: 'あき (aki)', meaning: 'Autumn / Fall', highlight: '秋' }, { jp: '秋分', reading: 'しゅうぶん (shuubun)', meaning: 'Autumnal equinox', highlight: '秋' }]
  },
  {
    id: 'kj-n4-winter',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '冬',
    romaji: 'tou / fuyu',
    meaning: 'Winter',
    onyomi: 'トウ (tou)',
    kunyomi: 'ふゆ (fuyu)',
    strokes: 5,
    mnemonic: 'Ice droplets (冫) hanging at the end of the year — winter.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'トウ', romaji: 'tou', note: '冬休み (fuyuyasumi), 冬眠 (toumin = hibernation)' }] }],
    relatedWords: [{ jp: '冬', reading: 'ふゆ (fuyu)', meaning: 'Winter', highlight: '冬' }, { jp: '冬休み', reading: 'ふゆやすみ (fuyuyasumi)', meaning: 'Winter vacation', highlight: '冬' }]
  },
  {
    id: 'kj-n4-morning',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '朝',
    romaji: 'chou / asa',
    meaning: 'Morning',
    onyomi: 'チョウ (chou)',
    kunyomi: 'あさ (asa)',
    strokes: 12,
    mnemonic: 'Sun rising through mist while the moon (月) fades — morning.',
    extras: [{ label: 'Small ょ + Long Vowel', badge: 'Small + Long', items: [{ char: 'チョウ', romaji: 'chou', note: '朝食 (choushoku = breakfast), 今朝 (kesa = this morning)' }] }],
    relatedWords: [{ jp: '朝', reading: 'あさ (asa)', meaning: 'Morning', highlight: '朝' }, { jp: '朝食', reading: 'ちょうしょく (choushoku)', meaning: 'Breakfast', highlight: '朝' }, { jp: '今朝', reading: 'けさ (kesa)', meaning: 'This morning', highlight: '朝' }]
  },
  {
    id: 'kj-n4-noon',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '昼',
    romaji: 'chuu / hiru',
    meaning: 'Daytime / Noon',
    onyomi: 'チュウ (chuu)',
    kunyomi: 'ひる (hiru)',
    strokes: 9,
    mnemonic: 'The sun (日) high above the ruler line — midday.',
    extras: [{ label: 'Small ゅ + Long Vowel', badge: 'Small + Long', items: [{ char: 'チュウ', romaji: 'chuu', note: '昼食 (chuushoku = lunch), 昼休み (hiruyasumi)' }] }],
    relatedWords: [{ jp: '昼', reading: 'ひる (hiru)', meaning: 'Noon / Daytime', highlight: '昼' }, { jp: '昼ご飯', reading: 'ひるごはん (hirugohan)', meaning: 'Lunch', highlight: '昼' }]
  },
  {
    id: 'kj-n4-evening',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '夕',
    romaji: 'seki / yuu',
    meaning: 'Evening',
    onyomi: 'セキ (seki)',
    kunyomi: 'ゆう (yuu)',
    strokes: 3,
    mnemonic: 'A crescent moon appearing at dusk — evening.',
    extras: [{ label: "Long Vowel Kun'yomi", badge: 'Long', items: [{ char: 'ゆう', romaji: 'yuu', note: '夕方 (yuugata = evening), 夕食 (yuushoku = dinner)' }] }],
    relatedWords: [{ jp: '夕方', reading: 'ゆうがた (yuugata)', meaning: 'Evening', highlight: '夕' }, { jp: '夕食', reading: 'ゆうしょく (yuushoku)', meaning: 'Dinner', highlight: '夕' }]
  },
  {
    id: 'kj-n4-night',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '夜',
    romaji: 'ya / yoru / yo',
    meaning: 'Night',
    onyomi: 'ヤ (ya)',
    kunyomi: 'よる / よ (yoru / yo)',
    strokes: 8,
    mnemonic: 'A person resting under a roof as the evening moon rises — night.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'よる / ヤ', romaji: 'yoru / ya', note: '今夜 (konya = tonight), 夜中 (yonaka = midnight)' }] }],
    relatedWords: [{ jp: '夜', reading: 'よる (yoru)', meaning: 'Night', highlight: '夜' }, { jp: '今夜', reading: 'こんや (konya)', meaning: 'Tonight', highlight: '夜' }]
  },
  {
    id: 'kj-n4-weekday',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '曜',
    romaji: 'you',
    meaning: 'Day of the Week',
    onyomi: 'ヨウ (you)',
    kunyomi: '—',
    strokes: 18,
    mnemonic: 'Sun (日) + wings (羽) + bird (隹) — shining day of the week.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'ヨウ', romaji: 'you', note: '日曜日 (nichiyoubi), 何曜日 (nanyoubi)' }] }],
    relatedWords: [{ jp: '曜日', reading: 'ようび (youbi)', meaning: 'Day of the week', highlight: '曜' }, { jp: '何曜日', reading: 'なんようび (nanyoubi)', meaning: 'What day of the week?', highlight: '曜' }]
  },
  {
    id: 'kj-n4-direction',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '方',
    romaji: 'hou / kata / -gata',
    meaning: 'Direction / Person / Way',
    onyomi: 'ホウ (hou)',
    kunyomi: 'かた / -がた (kata / -gata)',
    strokes: 4,
    mnemonic: 'A compass pointer showing direction.',
    extras: [{ label: 'Dakuten Rendaku & Long Vowel', badge: 'Dakuten + Long', items: [{ char: 'ホウ / 〜がた', romaji: 'hou / -gata', note: '夕方 (yuugata), 読み方 (yomikata = how to read)' }] }],
    relatedWords: [{ jp: '読み方', reading: 'よみかた (yomikata)', meaning: 'How to read', highlight: '方' }, { jp: '両方', reading: 'りょうほう (ryouhou)', meaning: 'Both', highlight: '方' }]
  },
  {
    id: 'kj-n4-place',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '所',
    romaji: 'sho / tokoro',
    meaning: 'Place',
    onyomi: 'ショ (sho)',
    kunyomi: 'ところ / -どころ',
    strokes: 8,
    mnemonic: 'Door (戸) + axe (斤) marking a specific spot — place.',
    extras: [{ label: 'Dakuten Rendaku & Small ょ', badge: 'Dakuten + Small', items: [{ char: 'ショ / 〜じょ', romaji: 'sho / -jo', note: '場所 (basho = place), 近所 (kinjo = neighborhood)' }] }],
    relatedWords: [{ jp: '場所', reading: 'ばしょ (basho)', meaning: 'Place / Location', highlight: '所' }, { jp: '台所', reading: 'だいどころ (daidokoro)', meaning: 'Kitchen', highlight: '所' }]
  },
  {
    id: 'kj-n4-field',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '場',
    romaji: 'jou / ba',
    meaning: 'Place / Location / Field',
    onyomi: 'ジョウ (jou)',
    kunyomi: 'ば (ba)',
    strokes: 12,
    mnemonic: 'Earth (土) warmed by the rising sun — open ground / venue.',
    extras: [{ label: 'Dakuten + Small ょ + Long', badge: 'Dakuten + Long', items: [{ char: 'ジョウ', romaji: 'jou', note: '工場 (koujou = factory), 会場 (kaijou = venue)' }] }],
    relatedWords: [{ jp: '場所', reading: 'ばしょ (basho)', meaning: 'Place', highlight: '場' }, { jp: '会場', reading: 'かいじょう (kaijou)', meaning: 'Venue / Hall', highlight: '場' }]
  },
  {
    id: 'kj-n4-gate',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '門',
    romaji: 'mon / kado',
    meaning: 'Gate',
    onyomi: 'モン (mon)',
    kunyomi: 'かど (kado)',
    strokes: 8,
    mnemonic: 'Two swinging double doors of a traditional gate.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'モン', romaji: 'mon', note: '専門 (senmon = specialty/major), 校門 (school gate)' }] }],
    relatedWords: [{ jp: '専門', reading: 'せんもん (senmon)', meaning: 'Specialty / Major', highlight: '門' }, { jp: '門', reading: 'もん (mon)', meaning: 'Gate', highlight: '門' }]
  },
  {
    id: 'kj-n4-bridge',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '橋',
    romaji: 'kyou / hashi',
    meaning: 'Bridge',
    onyomi: 'キョウ (kyou)',
    kunyomi: 'はし / -ばし (hashi / -bashi)',
    strokes: 16,
    mnemonic: 'A tall (高) wooden (木) structure spanning a river — bridge.',
    extras: [{ label: 'Dakuten Rendaku & Small ょ', badge: 'Dakuten + Small', items: [{ char: 'キョウ / 〜ばし', romaji: 'kyou / -bashi', note: '日本橋 (Nihonbashi)' }] }],
    relatedWords: [{ jp: '橋', reading: 'はし (hashi)', meaning: 'Bridge', highlight: '橋' }, { jp: '日本橋', reading: 'にほんばし (Nihonbashi)', meaning: 'Nihonbashi', highlight: '橋' }]
  },
  {
    id: 'kj-n4-street',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '丁',
    romaji: 'chou / tei',
    meaning: 'Street Block / Counter',
    onyomi: 'チョウ / テイ (chou / tei)',
    kunyomi: 'ひのと (hinoto)',
    strokes: 2,
    mnemonic: 'A T-junction street corner.',
    extras: [{ label: 'Small ょ + Long Vowel', badge: 'Small + Long', items: [{ char: 'チョウ', romaji: 'chou', note: '一丁目 (icchoume = 1st block), 丁寧 (teinei = polite)' }] }],
    relatedWords: [{ jp: '一丁目', reading: 'いっちょうめ (icchoume)', meaning: '1st city block', highlight: '丁' }, { jp: '丁寧', reading: 'ていねい (teinei)', meaning: 'Polite', highlight: '丁' }]
  },
  {
    id: 'kj-n4-district',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '区',
    romaji: 'ku',
    meaning: 'Ward / District',
    onyomi: 'ク (ku)',
    kunyomi: '—',
    strokes: 4,
    mnemonic: 'An enclosed zone divided into sections — city ward.',
    extras: [{ label: 'Readings', badge: "On'yomi", items: [{ char: 'ク', romaji: 'ku', note: '渋谷区 (Shibuya-ku), 区別 (kubetsu = distinction)' }] }],
    relatedWords: [{ jp: '区', reading: 'く (ku)', meaning: 'Ward / District', highlight: '区' }, { jp: '区別', reading: 'くべつ (kubetsu)', meaning: 'Distinction', highlight: '区' }]
  },
  {
    id: 'kj-n4-prefecture',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '県',
    romaji: 'ken',
    meaning: 'Prefecture',
    onyomi: 'ケン (ken)',
    kunyomi: '—',
    strokes: 9,
    mnemonic: 'Eye (目) looking over regional territory — prefecture.',
    extras: [{ label: 'Readings', badge: "On'yomi", items: [{ char: 'ケン', romaji: 'ken', note: '神奈川県 (Kanagawa-ken), 県内 (kennai)' }] }],
    relatedWords: [{ jp: '県', reading: 'けん (ken)', meaning: 'Prefecture', highlight: '県' }, { jp: '県立', reading: 'けんりつ (kenritsu)', meaning: 'Prefectural', highlight: '県' }]
  },
  {
    id: 'kj-n4-city',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '市',
    romaji: 'shi / ichi',
    meaning: 'City / Market',
    onyomi: 'シ (shi)',
    kunyomi: 'いち (ichi)',
    strokes: 5,
    mnemonic: 'A marketplace banner flying over a city.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'シ / いち', romaji: 'shi / ichi', note: '大阪市 (Osaka City), 市場 (ichiba = market)' }] }],
    relatedWords: [{ jp: '市', reading: 'し (shi)', meaning: 'City', highlight: '市' }, { jp: '市場', reading: 'いちば (ichiba)', meaning: 'Market', highlight: '市' }]
  },
  {
    id: 'kj-n4-village',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '村',
    romaji: 'son / mura',
    meaning: 'Village',
    onyomi: 'ソン (son)',
    kunyomi: 'むら (mura)',
    strokes: 7,
    mnemonic: 'Trees (木) measured out (寸) around a rural settlement — village.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'むら / ソン', romaji: 'mura / son', note: '村長 (sonchou = village head)' }] }],
    relatedWords: [{ jp: '村', reading: 'むら (mura)', meaning: 'Village', highlight: '村' }, { jp: '山村', reading: 'さんそん (sanson)', meaning: 'Mountain village', highlight: '村' }]
  },
  {
    id: 'kj-n4-forest',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '森',
    romaji: 'shin / mori',
    meaning: 'Forest',
    onyomi: 'シン (shin)',
    kunyomi: 'もり (mori)',
    strokes: 12,
    mnemonic: 'Three trees (木) growing together — a dense forest.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'もり / シン', romaji: 'mori / shin', note: '森林 (shinrin = forest/woods)' }] }],
    relatedWords: [{ jp: '森', reading: 'もり (mori)', meaning: 'Forest', highlight: '森' }, { jp: '森林', reading: 'しんりん (shinrin)', meaning: 'Forest / Woods', highlight: '森' }]
  },
  {
    id: 'kj-n4-woods',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '林',
    romaji: 'rin / hayashi',
    meaning: 'Woods / Grove',
    onyomi: 'リン (rin)',
    kunyomi: 'はやし (hayashi)',
    strokes: 8,
    mnemonic: 'Two trees (木) side by side — a grove of woods.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'はやし / リン', romaji: 'hayashi / rin', note: '小林 (Kobayashi)' }] }],
    relatedWords: [{ jp: '林', reading: 'はやし (hayashi)', meaning: 'Woods / Grove', highlight: '林' }, { jp: '小林さん', reading: 'こばやしさん (Kobayashi-san)', meaning: 'Mr./Ms. Kobayashi', highlight: '林' }]
  },
  {
    id: 'kj-n4-flower',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '花',
    romaji: 'ka / ke / hana',
    meaning: 'Flower',
    onyomi: 'カ / ケ (ka / ke)',
    kunyomi: 'はな (hana)',
    strokes: 7,
    mnemonic: 'Grass/plant radical (艹) transforming (化) into a bloom — flower.',
    extras: [{ label: 'Dakuten Compound', badge: 'Dakuten ゛', items: [{ char: '花火 (はなび)', romaji: 'hanabi', note: 'Fireworks (hi → bi)' }] }],
    relatedWords: [{ jp: '花', reading: 'はな (hana)', meaning: 'Flower', highlight: '花' }, { jp: '花見', reading: 'はなみ (hanami)', meaning: 'Cherry blossom viewing', highlight: '花' }, { jp: '花火', reading: 'はなび (hanabi)', meaning: 'Fireworks', highlight: '花' }]
  },
  {
    id: 'kj-n4-grass',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '草',
    romaji: 'sou / kusa',
    meaning: 'Grass / Herb',
    onyomi: 'ソウ (sou)',
    kunyomi: 'くさ (kusa)',
    strokes: 9,
    mnemonic: 'Plants (艹) growing early (早) in the meadow — grass.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'ソウ', romaji: 'sou', note: '雑草 (zassou = weeds)' }] }],
    relatedWords: [{ jp: '草', reading: 'くさ (kusa)', meaning: 'Grass', highlight: '草' }, { jp: '雑草', reading: 'ざっそう (zassou)', meaning: 'Weeds', highlight: '草' }]
  },
  {
    id: 'kj-n4-tea',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '茶',
    romaji: 'cha / sa',
    meaning: 'Tea',
    onyomi: 'チャ / サ (cha / sa)',
    kunyomi: '—',
    strokes: 9,
    mnemonic: 'Tea leaves (艹) gathered under a roof over a tea tree.',
    extras: [{ label: 'Small ゃ & Small っ', badge: 'Small Kana', items: [{ char: 'チャ / サ', romaji: 'cha / sa', note: 'お茶 (ocha), 喫茶店 (kissaten = cafe)' }] }],
    relatedWords: [{ jp: 'お茶', reading: 'おちゃ (ocha)', meaning: 'Green tea', highlight: '茶' }, { jp: '喫茶店', reading: 'きっさてん (kissaten)', meaning: 'Coffee shop / Cafe', highlight: '茶' }]
  },
  {
    id: 'kj-n4-meat',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '肉',
    romaji: 'niku',
    meaning: 'Meat',
    onyomi: 'ニク (niku)',
    kunyomi: '—',
    strokes: 6,
    mnemonic: 'Slices of meat hanging inside a butcher frame.',
    extras: [{ label: 'Readings', badge: "On'yomi", items: [{ char: 'ニク', romaji: 'niku', note: '牛肉 (gyuuniku = beef), 豚肉 (butaniku = pork)' }] }],
    relatedWords: [{ jp: '肉', reading: 'にく (niku)', meaning: 'Meat', highlight: '肉' }, { jp: '牛肉', reading: 'ぎゅうにく (gyuuniku)', meaning: 'Beef', highlight: '肉' }, { jp: '鶏肉', reading: 'とりにく (toriniku)', meaning: 'Chicken', highlight: '肉' }]
  },
  {
    id: 'kj-n4-fish',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '魚',
    romaji: 'gyo / sakana / uo',
    meaning: 'Fish',
    onyomi: 'ギョ (gyo)',
    kunyomi: 'さかな / うお (sakana / uo)',
    strokes: 11,
    mnemonic: 'A fish with a head, scaly body, and tail fins.',
    extras: [{ label: 'Dakuten + Small ょ', badge: 'Dakuten + Small', items: [{ char: 'ギョ', romaji: 'gyo', note: '金魚 (kingyo = goldfish)' }] }],
    relatedWords: [{ jp: '魚', reading: 'さかな (sakana)', meaning: 'Fish', highlight: '魚' }, { jp: '金魚', reading: 'きんぎょ (kingyo)', meaning: 'Goldfish', highlight: '魚' }]
  },
  {
    id: 'kj-n4-bird',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '鳥',
    romaji: 'chou / tori',
    meaning: 'Bird',
    onyomi: 'チョウ (chou)',
    kunyomi: 'とり (tori)',
    strokes: 11,
    mnemonic: 'A bird with a crest, eye, wing feathers, and feet.',
    extras: [{ label: 'Small ょ + Long Vowel', badge: 'Small + Long', items: [{ char: 'チョウ', romaji: 'chou', note: '白鳥 (hakuchou = swan), 焼き鳥 (yakitori)' }] }],
    relatedWords: [{ jp: '鳥', reading: 'とり (tori)', meaning: 'Bird', highlight: '鳥' }, { jp: '焼き鳥', reading: 'やきとり (yakitori)', meaning: 'Grilled chicken skewers', highlight: '鳥' }]
  },
  {
    id: 'kj-n4-dog',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '犬',
    romaji: 'ken / inu',
    meaning: 'Dog',
    onyomi: 'ケン (ken)',
    kunyomi: 'いぬ (inu)',
    strokes: 4,
    mnemonic: 'Big (大) with a wagging ear/dot — a loyal dog.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'いぬ / ケン', romaji: 'inu / ken', note: '子犬 (koinu = puppy), 番犬 (banken = watchdog)' }] }],
    relatedWords: [{ jp: '犬', reading: 'いぬ (inu)', meaning: 'Dog', highlight: '犬' }, { jp: '子犬', reading: 'こいぬ (koinu)', meaning: 'Puppy', highlight: '犬' }]
  },
  {
    id: 'kj-n4-cow',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '牛',
    romaji: 'gyuu / ushi',
    meaning: 'Cow / Cattle',
    onyomi: 'ギュウ (gyuu)',
    kunyomi: 'うし (ushi)',
    strokes: 4,
    mnemonic: "A cow's head with horns sticking up and out.",
    extras: [{ label: 'Dakuten + Small ゅ + Long', badge: 'Dakuten + Long', items: [{ char: 'ギュウ', romaji: 'gyuu', note: '牛乳 (gyuunyuu = milk), 牛肉 (gyuuniku = beef)' }] }],
    relatedWords: [{ jp: '牛', reading: 'うし (ushi)', meaning: 'Cow', highlight: '牛' }, { jp: '牛乳', reading: 'ぎゅうにゅう (gyuunyuu)', meaning: 'Milk', highlight: '牛' }]
  },
  {
    id: 'kj-n4-horse',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '馬',
    romaji: 'ba / uma',
    meaning: 'Horse',
    onyomi: 'バ (ba)',
    kunyomi: 'うま / ま (uma / ma)',
    strokes: 10,
    mnemonic: 'A horse with flowing mane and four legs.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'バ (ba)', romaji: 'Horse', note: '馬車 (basha = horse carriage), 乗馬 (jouba = horseback riding)' }] }],
    relatedWords: [{ jp: '馬', reading: 'うま (uma)', meaning: 'Horse', highlight: '馬' }, { jp: '乗馬', reading: 'じょうば (jouba)', meaning: 'Horse riding', highlight: '馬' }]
  },
  {
    id: 'kj-n4-cook',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '料',
    romaji: 'ryou',
    meaning: 'Fee / Material / Cuisine',
    onyomi: 'リョウ (ryou)',
    kunyomi: '—',
    strokes: 10,
    mnemonic: 'Measuring rice (米) with a ladle (斗) — cooking / fee.',
    extras: [{ label: 'Small ょ + Long Vowel', badge: 'Small + Long', items: [{ char: 'リョウ', romaji: 'ryou', note: '料理 (ryouri = cooking), 料金 (ryoukin = fee)' }] }],
    relatedWords: [{ jp: '料理', reading: 'りょうり (ryouri)', meaning: 'Cooking / Dish', highlight: '料' }, { jp: '料金', reading: 'りょうきん (ryoukin)', meaning: 'Fee / Charge', highlight: '料' }]
  },
  {
    id: 'kj-n4-reason',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '理',
    romaji: 'ri / kotowari',
    meaning: 'Logic / Reason / Manage',
    onyomi: 'リ (ri)',
    kunyomi: 'ことわり (kotowari)',
    strokes: 11,
    mnemonic: 'Polishing a jewel (王) along its natural grain (里) — logic.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'リ', romaji: 'ri', note: '料理 (ryouri = cooking), 無理 (muri = impossible)' }] }],
    relatedWords: [{ jp: '料理', reading: 'りょうり (ryouri)', meaning: 'Cooking', highlight: '理' }, { jp: '無理', reading: 'むり (muri)', meaning: 'Impossible / Unreasonable', highlight: '理' }, { jp: '理由', reading: 'りゆう (riyuu)', meaning: 'Reason', highlight: '理' }]
  },
  {
    id: 'kj-n4-rice',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '飯',
    romaji: 'han / meshi',
    meaning: 'Meal / Cooked Rice',
    onyomi: 'ハン (han)',
    kunyomi: 'めし (meshi)',
    strokes: 12,
    mnemonic: 'Food (飠) + anti/return (反) — daily rice meal.',
    extras: [{ label: 'Dakuten Rendaku', badge: 'Dakuten ゛', items: [{ char: 'ご飯 (ごはん)', romaji: 'gohan', note: 'Rice / Meal (Dakuten ご)' }] }],
    relatedWords: [{ jp: 'ご飯', reading: 'ごはん (gohan)', meaning: 'Cooked rice / Meal', highlight: '飯' }, { jp: '朝ご飯', reading: 'あさごはん (asagohan)', meaning: 'Breakfast', highlight: '飯' }]
  },
  {
    id: 'kj-n4-alcohol',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '酒',
    romaji: 'shu / sake / saka-',
    meaning: 'Sake / Alcohol',
    onyomi: 'シュ (shu)',
    kunyomi: 'さけ / さか- (sake)',
    strokes: 10,
    mnemonic: 'Water/liquid (氵) fermented in a jar (酉) — sake.',
    extras: [{ label: "Small ゅ On'yomi", badge: 'Small ゅ', items: [{ char: 'シュ', romaji: 'shu', note: '日本酒 (nihonshu = Japanese sake), 居酒屋 (izakaya)' }] }],
    relatedWords: [{ jp: 'お酒', reading: 'おさけ (osake)', meaning: 'Alcohol / Sake', highlight: '酒' }, { jp: '居酒屋', reading: 'いざかや (izakaya)', meaning: 'Japanese pub', highlight: '酒' }]
  },
  {
    id: 'kj-n4-thing',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '物',
    romaji: 'butsu / motsu / mono',
    meaning: 'Thing / Object',
    onyomi: 'ブツ / モツ (butsu / motsu)',
    kunyomi: 'もの (mono)',
    strokes: 8,
    mnemonic: 'An ox (牛) and flag (勿) — physical objects and goods.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ブツ (butsu)', romaji: 'Object / Creature', note: '動物 (doubutsu = animal), 荷物 (nimotsu = luggage)' }] }],
    relatedWords: [{ jp: '食べ物', reading: 'たべもの (tabemono)', meaning: 'Food', highlight: '物' }, { jp: '買い物', reading: 'かいもの (kaimono)', meaning: 'Shopping', highlight: '物' }, { jp: '荷物', reading: 'にもつ (nimotsu)', meaning: 'Luggage', highlight: '物' }]
  },
  {
    id: 'kj-n4-matter',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '事',
    romaji: 'ji / zu / koto',
    meaning: 'Matter / Thing / Work',
    onyomi: 'ジ / ズ (ji / zu)',
    kunyomi: 'こと (koto)',
    strokes: 8,
    mnemonic: 'A hand holding a writing brush recording affairs.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ジ (ji)', romaji: 'Affair / Work', note: '仕事 (shigoto = job), 食事 (shokuji = meal), 火事 (kaji = fire)' }] }],
    relatedWords: [{ jp: '仕事', reading: 'しごと (shigoto)', meaning: 'Work / Job', highlight: '事' }, { jp: '食事', reading: 'しょくじ (shokuji)', meaning: 'Meal', highlight: '事' }, { jp: '大事', reading: 'だいじ (daiji)', meaning: 'Important', highlight: '事' }]
  },
  {
    id: 'kj-n4-serve',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '仕',
    romaji: 'shi / ji / tsuka(eru)',
    meaning: 'Serve / Do / Work',
    onyomi: 'シ / ジ (shi / ji)',
    kunyomi: 'つか-える (tsuka-eru)',
    strokes: 5,
    mnemonic: 'A person (亻) serving as an official (士).',
    extras: [{ label: 'Dakuten Rendaku', badge: 'Dakuten ゛', items: [{ char: '仕事 (しごと)', romaji: 'shigoto', note: 'Work / Job (koto → goto)' }] }],
    relatedWords: [{ jp: '仕事', reading: 'しごと (shigoto)', meaning: 'Work / Job', highlight: '仕' }, { jp: '仕方', reading: 'しかた (shikata)', meaning: 'Method / Way', highlight: '仕' }]
  },
  {
    id: 'kj-n4-article',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '品',
    romaji: 'hin / hon / shina',
    meaning: 'Goods / Article / Quality',
    onyomi: 'ヒン / ホン (hin / hon)',
    kunyomi: 'しな (shina)',
    strokes: 9,
    mnemonic: 'Three stacked boxes (口) of merchandise — goods.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'しな / ヒン', romaji: 'shina / hin', note: '商品 (shouhin = product), 品物 (shinamono = goods)' }] }],
    relatedWords: [{ jp: '商品', reading: 'しょうひん (shouhin)', meaning: 'Product / Merchandise', highlight: '品' }, { jp: '品物', reading: 'しなもの (shinamono)', meaning: 'Goods / Articles', highlight: '品' }]
  },
  {
    id: 'kj-n4-price',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '代',
    romaji: 'dai / tai / ka(waru) / yo',
    meaning: 'Substitute / Era / Fee',
    onyomi: 'ダイ / タイ (dai / tai)',
    kunyomi: 'か-わる / よ (ka-waru)',
    strokes: 5,
    mnemonic: "A person (亻) taking another's turn — era / fee.",
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ダイ (dai)', romaji: 'Fee / Era', note: '電気代 (denkidai = electricity bill), 時代 (jidai = era)' }] }],
    relatedWords: [{ jp: '時代', reading: 'じだい (jidai)', meaning: 'Era / Period', highlight: '代' }, { jp: '電気代', reading: 'でんきだい (denkidai)', meaning: 'Electricity bill', highlight: '代' }]
  },
  {
    id: 'kj-n4-silver',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '銀',
    romaji: 'gin',
    meaning: 'Silver',
    onyomi: 'ギン (gin)',
    kunyomi: 'しろがね (shirogane)',
    strokes: 14,
    mnemonic: 'Metal (金) that gleams — silver.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ギン (gin)', romaji: 'Silver', note: '銀行 (ginkou = bank), 銀座 (Ginza)' }] }],
    relatedWords: [{ jp: '銀行', reading: 'ぎんこう (ginkou)', meaning: 'Bank', highlight: '銀' }, { jp: '銀座', reading: 'ぎんざ (Ginza)', meaning: 'Ginza district', highlight: '銀' }]
  },
  {
    id: 'kj-n4-storehouse',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '庫',
    romaji: 'ko / ku / kura',
    meaning: 'Warehouse / Garage',
    onyomi: 'コ / ク (ko / ku)',
    kunyomi: 'くら (kura)',
    strokes: 10,
    mnemonic: 'A vehicle (車) parked inside a shelter (广) — garage / storage.',
    extras: [{ label: 'Dakuten Rendaku', badge: 'Dakuten ゛', items: [{ char: '冷蔵庫 (れいぞうこ)', romaji: 'reizouko', note: 'Refrigerator' }, { char: '車庫 (しゃこ)', romaji: 'shako', note: 'Garage' }] }],
    relatedWords: [{ jp: '冷蔵庫', reading: 'れいぞうこ (reizouko)', meaning: 'Refrigerator', highlight: '庫' }, { jp: '車庫', reading: 'しゃこ (shako)', meaning: 'Garage', highlight: '庫' }]
  },
  {
    id: 'kj-n4-paper',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '紙',
    romaji: 'shi / kami',
    meaning: 'Paper',
    onyomi: 'シ (shi)',
    kunyomi: 'かみ / -がみ (kami / -gami)',
    strokes: 10,
    mnemonic: 'Silk threads (糸) pressed flat into paper.',
    extras: [{ label: 'Dakuten Rendaku', badge: 'Dakuten ゛', items: [{ char: '手紙 (てがみ)', romaji: 'tegami', note: 'Letter (kami → gami)' }] }],
    relatedWords: [{ jp: '紙', reading: 'かみ (kami)', meaning: 'Paper', highlight: '紙' }, { jp: '手紙', reading: 'てがみ (tegami)', meaning: 'Letter', highlight: '紙' }, { jp: '表紙', reading: 'ひょうし (hyoushi)', meaning: 'Book cover', highlight: '紙' }]
  },
  {
    id: 'kj-n4-letter',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '字',
    romaji: 'ji / aza',
    meaning: 'Character / Letter',
    onyomi: 'ジ (ji)',
    kunyomi: 'あざ (aza)',
    strokes: 6,
    mnemonic: 'A child (子) under a roof (宀) learning written characters.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ジ (ji)', romaji: 'Character', note: '漢字 (kanji), 文字 (moji), ローマ字 (roomaji)' }] }],
    relatedWords: [{ jp: '漢字', reading: 'かんじ (kanji)', meaning: 'Kanji', highlight: '字' }, { jp: '文字', reading: 'もじ (moji)', meaning: 'Character / Letter', highlight: '字' }, { jp: '名字', reading: 'みょうじ (myouji)', meaning: 'Surname', highlight: '字' }]
  },
  {
    id: 'kj-n4-kanji',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '漢',
    romaji: 'kan',
    meaning: 'Sino- / Han / Chinese',
    onyomi: 'カン (kan)',
    kunyomi: '—',
    strokes: 13,
    mnemonic: 'Ancient river culture — used in 漢字 (kanji).',
    extras: [{ label: 'Readings', badge: "On'yomi", items: [{ char: 'カン', romaji: 'kan', note: '漢字 (kanji = Chinese characters)' }] }],
    relatedWords: [{ jp: '漢字', reading: 'かんじ (kanji)', meaning: 'Kanji', highlight: '漢' }, { jp: '漢和辞典', reading: 'かんわじてん (kanwajiten)', meaning: 'Kanji dictionary', highlight: '漢' }]
  },
  {
    id: 'kj-n4-sentence',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '文',
    romaji: 'bun / mon / fumi',
    meaning: 'Sentence / Writing / Literature',
    onyomi: 'ブン / モン (bun / mon)',
    kunyomi: 'ふみ (fumi)',
    strokes: 4,
    mnemonic: 'Crossed brush strokes forming a written pattern.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ブン (bun)', romaji: 'Sentence / Culture', note: '作文 (sakubun = essay), 文化 (bunka = culture)' }] }],
    relatedWords: [{ jp: '作文', reading: 'さくぶん (sakubun)', meaning: 'Essay / Composition', highlight: '文' }, { jp: '文化', reading: 'ぶんか (bunka)', meaning: 'Culture', highlight: '文' }, { jp: '文法', reading: 'ぶんぽう (bunpou)', meaning: 'Grammar', highlight: '文' }]
  },
  {
    id: 'kj-n4-english',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '英',
    romaji: 'ei',
    meaning: 'England / English / Brilliant',
    onyomi: 'エイ (ei)',
    kunyomi: '—',
    strokes: 8,
    mnemonic: 'Blossoming flower (艹) at the center (央) — England / excellence.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'エイ', romaji: 'ei', note: '英語 (eigo = English), 英国 (Eikoku = UK)' }] }],
    relatedWords: [{ jp: '英語', reading: 'えいご (eigo)', meaning: 'English language', highlight: '英' }, { jp: '英会話', reading: 'えいかいわ (eikaiwa)', meaning: 'English conversation', highlight: '英' }]
  },
  {
    id: 'kj-n4-say',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '言',
    romaji: 'gen / gon / i(u) / koto',
    meaning: 'Say / Word',
    onyomi: 'ゲン / ゴン (gen / gon)',
    kunyomi: 'い-う / こと (i-u / koto)',
    strokes: 7,
    mnemonic: 'Sound waves rising from a speaking mouth (口).',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ゲン / ゴン', romaji: 'gen / gon', note: '言葉 (kotoba = word), 伝言 (dengon = message)' }] }],
    relatedWords: [{ jp: '言う', reading: 'いう (iu)', meaning: 'To say', highlight: '言' }, { jp: '言葉', reading: 'ことば (kotoba)', meaning: 'Word / Language', highlight: '言' }, { jp: '伝言', reading: 'でんごん (dengon)', meaning: 'Message', highlight: '言' }]
  },
  {
    id: 'kj-n4-explain',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '説',
    romaji: 'setsu / zei / to(ku)',
    meaning: 'Explain / Theory',
    onyomi: 'セツ / ゼイ (setsu / zei)',
    kunyomi: 'と-く (to-ku)',
    strokes: 14,
    mnemonic: 'Words (言) shared joyfully (兌) to explain clearly.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'セツ', romaji: 'setsu', note: '説明 (setsumei = explanation), 小説 (shousetsu = novel)' }] }],
    relatedWords: [{ jp: '説明', reading: 'せつめい (setsumei)', meaning: 'Explanation', highlight: '説' }, { jp: '小説', reading: 'しょうせつ (shousetsu)', meaning: 'Novel', highlight: '説' }]
  },
  {
    id: 'kj-n4-answer',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '答',
    romaji: 'tou / kota(eru) / kotae',
    meaning: 'Answer / Reply',
    onyomi: 'トウ (tou)',
    kunyomi: 'こた-える / こたえ',
    strokes: 12,
    mnemonic: 'Bamboo (竹) fitting together (合) — the right answer.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'トウ', romaji: 'tou', note: '回答 (kaitou = reply), 答案 (touan = exam paper)' }] }],
    relatedWords: [{ jp: '答え', reading: 'こたえ (kotae)', meaning: 'Answer', highlight: '答' }, { jp: '答える', reading: 'こたえる (kotaeru)', meaning: 'To answer', highlight: '答' }]
  },
  {
    id: 'kj-n4-inquiry',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '質',
    romaji: 'shitsu / shichi / chi',
    meaning: 'Quality / Question / Matter',
    onyomi: 'シツ / シチ / チ',
    kunyomi: '—',
    strokes: 15,
    mnemonic: 'Two axes weighing shell money — quality / inquiry.',
    extras: [{ label: 'Readings', badge: "On'yomi", items: [{ char: 'シツ', romaji: 'shitsu', note: '質問 (shitsumon = question), 品質 (hinshitsu = quality)' }] }],
    relatedWords: [{ jp: '質問', reading: 'しつもん (shitsumon)', meaning: 'Question', highlight: '質' }, { jp: '品質', reading: 'ひんしつ (hinshitsu)', meaning: 'Quality', highlight: '質' }]
  },
  {
    id: 'kj-n4-research',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '研',
    romaji: 'ken / to(gu)',
    meaning: 'Sharpen / Research',
    onyomi: 'ケン (ken)',
    kunyomi: 'と-ぐ (to-gu)',
    strokes: 9,
    mnemonic: 'Grinding stone (石) polishing a blade — research.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'ケン', romaji: 'ken', note: '研究 (kenkyuu = research), 研修 (kenshuu = training)' }] }],
    relatedWords: [{ jp: '研究', reading: 'けんきゅう (kenkyuu)', meaning: 'Research', highlight: '研' }, { jp: '研修', reading: 'けんしゅう (kenshuu)', meaning: 'Training', highlight: '研' }]
  },
  {
    id: 'kj-n4-study2',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '究',
    romaji: 'kyuu / kiwa(meru)',
    meaning: 'Research / Investigate',
    onyomi: 'キュウ (kyuu)',
    kunyomi: 'きわ-める (kiwa-meru)',
    strokes: 7,
    mnemonic: 'Probing deep inside a cave (穴) — thorough research.',
    extras: [{ label: 'Small ゅ + Long Vowel', badge: 'Small + Long', items: [{ char: 'キュウ', romaji: 'kyuu', note: '研究 (kenkyuu = research), 研究室 (lab)' }] }],
    relatedWords: [{ jp: '研究', reading: 'けんきゅう (kenkyuu)', meaning: 'Research', highlight: '究' }, { jp: '研究室', reading: 'けんきゅうしつ (kenkyuushitsu)', meaning: 'Research lab', highlight: '究' }]
  },
  {
    id: 'kj-n4-degree',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '度',
    romaji: 'do / to / taku / tabi',
    meaning: 'Degree / Time / Occasion',
    onyomi: 'ド / ト / タク',
    kunyomi: 'たび (tabi)',
    strokes: 9,
    mnemonic: 'Measuring hand span under a shelter — degree / times.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ド (do)', romaji: 'Degree / Times', note: '今度 (kondo = next time), 温度 (ondo = temperature)' }] }],
    relatedWords: [{ jp: '今度', reading: 'こんど (kondo)', meaning: 'Next time / This time', highlight: '度' }, { jp: '一度', reading: 'いちど (ichido)', meaning: 'Once', highlight: '度' }, { jp: '温度', reading: 'おんど (ondo)', meaning: 'Temperature', highlight: '度' }]
  },
  {
    id: 'kj-n4-plan',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '計',
    romaji: 'kei / haka(ru)',
    meaning: 'Measure / Plan / Clock',
    onyomi: 'ケイ (kei)',
    kunyomi: 'はか-る (haka-ru)',
    strokes: 9,
    mnemonic: 'Words (言) counted by tens (十) — measurement / plan.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'ケイ', romaji: 'kei', note: '時計 (tokei = clock/watch), 計画 (keikaku = plan)' }] }],
    relatedWords: [{ jp: '時計', reading: 'とけい (tokei)', meaning: 'Clock / Watch', highlight: '計' }, { jp: '計画', reading: 'けいかく (keikaku)', meaning: 'Plan', highlight: '計' }]
  },
  {
    id: 'kj-n4-turn',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '番',
    romaji: 'ban',
    meaning: 'Number / Turn / Watch',
    onyomi: 'バン (ban)',
    kunyomi: 'つがい (tsugai)',
    strokes: 12,
    mnemonic: 'Sowing seeds in a field in turns — number / order.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'バン (ban)', romaji: 'Number / Order', note: '一番 (ichiban = number one), 番号 (bangou = number)' }] }],
    relatedWords: [{ jp: '一番', reading: 'いちばん (ichiban)', meaning: 'Number one / Most', highlight: '番' }, { jp: '番号', reading: 'ばんごう (bangou)', meaning: 'Number', highlight: '番' }]
  },
  {
    id: 'kj-n4-number',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '号',
    romaji: 'gou',
    meaning: 'Number / Issue / Sign',
    onyomi: 'ゴウ (gou)',
    kunyomi: '—',
    strokes: 5,
    mnemonic: 'Calling out an announcement — number / edition.',
    extras: [{ label: 'Dakuten + Long Vowel', badge: 'Dakuten + Long', items: [{ char: 'ゴウ', romaji: 'gou', note: '電話番号 (denwabangou = phone number), 信号 (traffic light)' }] }],
    relatedWords: [{ jp: '番号', reading: 'ばんごう (bangou)', meaning: 'Number', highlight: '号' }, { jp: '信号', reading: 'しんごう (singou)', meaning: 'Traffic signal', highlight: '号' }]
  },
  {
    id: 'kj-n4-ordinal',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '第',
    romaji: 'dai',
    meaning: 'Ordinal Prefix (No. ~)',
    onyomi: 'ダイ (dai)',
    kunyomi: '—',
    strokes: 11,
    mnemonic: 'Bamboo (竹) steps in sequence — ordinal prefix.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ダイ (dai)', romaji: 'Ordinal prefix', note: '第一 (daiichi = first), 第五課 (Lesson 5)' }] }],
    relatedWords: [{ jp: '第一', reading: 'だいいち (daiichi)', meaning: 'First', highlight: '第' }, { jp: '第〜課', reading: 'だい〜か (dai~ka)', meaning: 'Lesson ~', highlight: '第' }]
  },
  {
    id: 'kj-n4-lesson',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '課',
    romaji: 'ka',
    meaning: 'Lesson / Section / Department',
    onyomi: 'カ (ka)',
    kunyomi: '—',
    strokes: 15,
    mnemonic: 'Words (言) bearing fruit (果) — lesson / department.',
    extras: [{ label: 'Readings', badge: "On'yomi", items: [{ char: 'カ', romaji: 'ka', note: '第一課 (daiikka = Lesson 1), 課長 (kachou = section chief)' }] }],
    relatedWords: [{ jp: '第一課', reading: 'だいいっか (daiikka)', meaning: 'Lesson 1', highlight: '課' }, { jp: '課長', reading: 'かちょう (kachou)', meaning: 'Section manager', highlight: '課' }]
  },
  {
    id: 'kj-n4-staff',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '員',
    romaji: 'in',
    meaning: 'Member / Staff',
    onyomi: 'イン (in)',
    kunyomi: '—',
    strokes: 10,
    mnemonic: 'A person counted by mouth (口) and coin (貝) — staff member.',
    extras: [{ label: 'Readings', badge: "On'yomi", items: [{ char: 'イン', romaji: 'in', note: '会社員 (kaishain = employee), 店員 (tenin = clerk)' }] }],
    relatedWords: [{ jp: '会社員', reading: 'かいしゃいん (kaishain)', meaning: 'Company employee', highlight: '員' }, { jp: '駅員', reading: 'えきいん (ekiin)', meaning: 'Station attendant', highlight: '員' }]
  },
  {
    id: 'kj-n4-main',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '主',
    romaji: 'shu / su / nushi / omo',
    meaning: 'Main / Master / Lord',
    onyomi: 'シュ / ス (shu / su)',
    kunyomi: 'ぬし / おも (nushi / omo)',
    strokes: 5,
    mnemonic: 'A steady flame on a candlestick — main / master.',
    extras: [{ label: "Small ゅ On'yomi", badge: 'Small ゅ', items: [{ char: 'シュ', romaji: 'shu', note: '主人 (shujin = husband/owner), 主に (omoni = mainly)' }] }],
    relatedWords: [{ jp: 'ご主人', reading: 'ごしゅじん (goshujin)', meaning: 'Husband (polite)', highlight: '主' }, { jp: '主に', reading: 'おもに (omoni)', meaning: 'Mainly', highlight: '主' }]
  },
  {
    id: 'kj-n4-self',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '自',
    romaji: 'ji / shi / mizuka(ra)',
    meaning: 'Self',
    onyomi: 'ジ / シ (ji / shi)',
    kunyomi: 'みずか-ら (mizuka-ra)',
    strokes: 6,
    mnemonic: "Pointing to one's own nose — oneself.",
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ジ (ji)', romaji: 'Self', note: '自分 (jibun = myself), 自転車 (jitensha = bicycle)' }] }],
    relatedWords: [{ jp: '自分', reading: 'じぶん (jibun)', meaning: 'Myself / Oneself', highlight: '自' }, { jp: '自転車', reading: 'じてんしゃ (jitensha)', meaning: 'Bicycle', highlight: '自' }, { jp: '自動車', reading: 'じどうしゃ (jidousha)', meaning: 'Automobile', highlight: '自' }]
  },
  {
    id: 'kj-n4-roll',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '転',
    romaji: 'ten / koro(garu) / koro(bu)',
    meaning: 'Revolve / Roll / Change',
    onyomi: 'テン (ten)',
    kunyomi: 'ころ-がる / ころ-ぶ',
    strokes: 11,
    mnemonic: 'Wheels (車) turning smoothly — roll / transfer.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'テン', romaji: 'ten', note: '自転車 (jitensha = bicycle), 運転 (unten = driving)' }] }],
    relatedWords: [{ jp: '自転車', reading: 'じてんしゃ (jitensha)', meaning: 'Bicycle', highlight: '転' }, { jp: '運転', reading: 'うんてん (unten)', meaning: 'Driving', highlight: '転' }]
  },
  {
    id: 'kj-n4-carry',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '運',
    romaji: 'un / hako(bu)',
    meaning: 'Carry / Luck / Transport',
    onyomi: 'ウン (un)',
    kunyomi: 'はこ-ぶ (hako-bu)',
    strokes: 12,
    mnemonic: 'Moving (辶) a covered vehicle (軍) — transport / luck.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'ウン / はこぶ', romaji: 'un / hakobu', note: '運転 (unten = driving), 運動 (undou = exercise)' }] }],
    relatedWords: [{ jp: '運転', reading: 'うんてん (unten)', meaning: 'Driving', highlight: '運' }, { jp: '運動', reading: 'うんどう (undou)', meaning: 'Exercise', highlight: '運' }, { jp: '運ぶ', reading: 'はこぶ (hakobu)', meaning: 'To carry', highlight: '運' }]
  },
  {
    id: 'kj-n4-ride',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '乗',
    romaji: 'jou / no(ru) / no(seru)',
    meaning: 'Ride / Board',
    onyomi: 'ジョウ (jou)',
    kunyomi: 'の-る / の-せる',
    strokes: 9,
    mnemonic: 'Climbing up onto a high seat — to ride.',
    extras: [{ label: 'Dakuten + Small ょ + Long', badge: 'Dakuten + Long', items: [{ char: 'ジョウ', romaji: 'jou', note: '乗車 (jousha = boarding), 乗り換え (norikae = transfer)' }] }],
    relatedWords: [{ jp: '乗る', reading: 'のる (noru)', meaning: 'To ride / get on', highlight: '乗' }, { jp: '乗り換え', reading: 'のりかえ (norikae)', meaning: 'Train transfer', highlight: '乗' }]
  },
  {
    id: 'kj-n4-arrive',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '着',
    romaji: 'chaku / jaku / ki(ru) / tsu(ku)',
    meaning: 'Arrive / Wear',
    onyomi: 'チャク / ジャク',
    kunyomi: 'き-る / つ-く',
    strokes: 12,
    mnemonic: 'Putting on warm wool clothes / arriving at destination.',
    extras: [{ label: "Small ゃ On'yomi", badge: 'Small ゃ', items: [{ char: 'チャク', romaji: 'chaku', note: '到着 (touchaku = arrival), 着物 (kimono)' }] }],
    relatedWords: [{ jp: '着く', reading: 'つく (tsuku)', meaning: 'To arrive', highlight: '着' }, { jp: '着る', reading: 'きる (kiru)', meaning: 'To wear', highlight: '着' }, { jp: '着物', reading: 'きもの (kimono)', meaning: 'Kimono', highlight: '着' }]
  },
  {
    id: 'kj-n4-depart',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '発',
    romaji: 'hatsu / hotsu',
    meaning: 'Depart / Emit / Start',
    onyomi: 'ハツ / ホツ (hatsu / hotsu)',
    kunyomi: '—',
    strokes: 9,
    mnemonic: 'Releasing an arrow from a bow — departure / launch.',
    extras: [{ label: 'Small っ Rule', badge: 'Phonetic', items: [{ char: '出発 (しゅっぱつ)', romaji: 'shuppatsu', note: 'Departure (triggers small っ + ぱ)' }] }],
    relatedWords: [{ jp: '出発', reading: 'しゅっぱつ (shuppatsu)', meaning: 'Departure', highlight: '発' }, { jp: '発音', reading: 'はつおん (hatsuon)', meaning: 'Pronunciation', highlight: '発' }]
  },
  {
    id: 'kj-n4-lend',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '貸',
    romaji: 'tai / ka(su)',
    meaning: 'Lend / Rent Out',
    onyomi: 'タイ (tai)',
    kunyomi: 'か-す (ka-su)',
    strokes: 12,
    mnemonic: 'Replacing (代) money (貝) temporarily — lending.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'かす / タイ', romaji: 'kasu / tai', note: '貸し出し (kashidashi = lending/checkout)' }] }],
    relatedWords: [{ jp: '貸す', reading: 'かす (kasu)', meaning: 'To lend', highlight: '貸' }, { jp: '貸し出し', reading: 'かしだし (kashidashi)', meaning: 'Lending / Library checkout', highlight: '貸' }]
  },
  {
    id: 'kj-n4-borrow',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '借',
    romaji: 'shaku / ka(riru)',
    meaning: 'Borrow / Rent',
    onyomi: 'シャク (shaku)',
    kunyomi: 'か-りる (ka-riru)',
    strokes: 10,
    mnemonic: 'A person (亻) borrowing from the past (昔).',
    extras: [{ label: "Small ゃ On'yomi", badge: 'Small ゃ', items: [{ char: 'シャク', romaji: 'shaku', note: '借金 (shakkin = debt/loan)' }] }],
    relatedWords: [{ jp: '借りる', reading: 'かりる (kariru)', meaning: 'To borrow', highlight: '借' }, { jp: '借金', reading: 'しゃっきん (shakkin)', meaning: 'Loan / Debt', highlight: '借' }]
  },
  {
    id: 'kj-n4-return2',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '返',
    romaji: 'hen / kae(su) / kae(ru)',
    meaning: 'Return (Something) / Reply',
    onyomi: 'ヘン (hen)',
    kunyomi: 'かえ-す / かえ-る',
    strokes: 7,
    mnemonic: 'Walking (辶) back to return an item or reply.',
    extras: [{ label: 'Dakuten Compound', badge: 'Dakuten ゛', items: [{ char: '返事 (へんじ)', romaji: 'henji', note: 'Reply / Answer (Dakuten じ)' }] }],
    relatedWords: [{ jp: '返す', reading: 'かえす (kaesu)', meaning: 'To return (something)', highlight: '返' }, { jp: '返事', reading: 'へんじ (henji)', meaning: 'Reply', highlight: '返' }]
  },
  {
    id: 'kj-n4-sell',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '売',
    romaji: 'bai / u(ru) / u(reru)',
    meaning: 'Sell',
    onyomi: 'バイ (bai)',
    kunyomi: 'う-る / う-れる',
    strokes: 7,
    mnemonic: 'A merchant displaying wares — to sell.',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'バイ (bai)', romaji: 'Sell', note: '販売 (hanbai = sales), 売り場 (uriba = sales counter)' }] }],
    relatedWords: [{ jp: '売る', reading: 'うる (uru)', meaning: 'To sell', highlight: '売' }, { jp: '売り場', reading: 'うりば (uriba)', meaning: 'Sales counter / Section', highlight: '売' }]
  },
  {
    id: 'kj-n4-wash',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '洗',
    romaji: 'sen / ara(u)',
    meaning: 'Wash',
    onyomi: 'セン (sen)',
    kunyomi: 'あら-う (ara-u)',
    strokes: 9,
    mnemonic: 'Water (氵) cleansing first (先) — to wash.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'あらう / セン', romaji: 'arau / sen', note: 'お手洗い (otearai = restroom), 洗濯 (sentaku = laundry)' }] }],
    relatedWords: [{ jp: '洗う', reading: 'あらう (arau)', meaning: 'To wash', highlight: '洗' }, { jp: 'お手洗い', reading: 'おてあらい (otearai)', meaning: 'Restroom', highlight: '洗' }, { jp: '洗濯', reading: 'せんたく (sentaku)', meaning: 'Laundry', highlight: '洗' }]
  },
  {
    id: 'kj-n4-sleep',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '寝',
    romaji: 'shin / ne(ru) / ne(kasu)',
    meaning: 'Sleep / Lie Down',
    onyomi: 'シン (shin)',
    kunyomi: 'ね-る / ね-かす',
    strokes: 13,
    mnemonic: 'Resting under a roof (宀) in bed — to sleep.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'ねる / シン', romaji: 'neru / shin', note: '寝室 (shinshitsu = bedroom), 昼寝 (hirune = nap)' }] }],
    relatedWords: [{ jp: '寝る', reading: 'ねる (neru)', meaning: 'To sleep / go to bed', highlight: '寝' }, { jp: '昼寝', reading: 'ひるね (hirune)', meaning: 'Afternoon nap', highlight: '寝' }]
  },
  {
    id: 'kj-n4-wake',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '起',
    romaji: 'ki / o(kiru) / o(kosu)',
    meaning: 'Wake Up / Get Up / Happen',
    onyomi: 'キ (ki)',
    kunyomi: 'お-きる / お-こす',
    strokes: 10,
    mnemonic: 'Running/moving (走) oneself (己) up out of bed — wake up.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'おきる / おこす', romaji: 'okiru / okosu', note: 'To wake up / wake someone' }] }],
    relatedWords: [{ jp: '起きる', reading: 'おきる (okiru)', meaning: 'To wake up / get up', highlight: '起' }, { jp: '起こす', reading: 'おこす (okosu)', meaning: 'To wake someone up', highlight: '起' }]
  },
  {
    id: 'kj-n4-stand',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '立',
    romaji: 'ritsu / ryuu / ta(tsu) / ta(teru)',
    meaning: 'Stand / Establish',
    onyomi: 'リツ / リュウ (ritsu / ryuu)',
    kunyomi: 'た-つ / た-てる',
    strokes: 5,
    mnemonic: 'A person standing firmly on the ground.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'たつ / リツ', romaji: 'tatsu / ritsu', note: '国立 (kokuritsu = national), 役に立つ (yakunitatsu = useful)' }] }],
    relatedWords: [{ jp: '立つ', reading: 'たつ (tatsu)', meaning: 'To stand', highlight: '立' }, { jp: '国立', reading: 'こくりつ (kokuritsu)', meaning: 'National', highlight: '立' }]
  },
  {
    id: 'kj-n4-sit',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '座',
    romaji: 'za / suwa(ru)',
    meaning: 'Sit / Seat',
    onyomi: 'ザ (za)',
    kunyomi: 'すわ-る (suwa-ru)',
    strokes: 10,
    mnemonic: 'Two people (人人) sitting on the earth (土) under a roof (广).',
    extras: [{ label: "Dakuten On'yomi", badge: 'Dakuten ゛', items: [{ char: 'ザ (za)', romaji: 'Seat', note: '座席 (zaseki = seat), 正座 (seiza = formal sitting)' }] }],
    relatedWords: [{ jp: '座る', reading: 'すわる (suwaru)', meaning: 'To sit', highlight: '座' }, { jp: '座席', reading: 'ざせき (zaseki)', meaning: 'Seat', highlight: '座' }]
  },
  {
    id: 'kj-n4-live',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '住',
    romaji: 'juu / su(mu)',
    meaning: 'Live / Reside',
    onyomi: 'ジュウ (juu)',
    kunyomi: 'す-む (su-mu)',
    strokes: 7,
    mnemonic: 'A person (亻) who is master (主) of their home — reside.',
    extras: [{ label: 'Dakuten + Small ゅ + Long', badge: 'Dakuten + Long', items: [{ char: 'ジュウ', romaji: 'juu', note: '住所 (juusho = address), 住民 (juumin = resident)' }] }],
    relatedWords: [{ jp: '住む', reading: 'すむ (sumu)', meaning: 'To live / reside', highlight: '住' }, { jp: '住所', reading: 'じゅうしょ (juusho)', meaning: 'Address', highlight: '住' }]
  },
  {
    id: 'kj-n4-marry',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '結',
    romaji: 'ketsu / musu(bu) / yu(u)',
    meaning: 'Tie / Bind / Marry',
    onyomi: 'ケツ (ketsu)',
    kunyomi: 'むす-ぶ / ゆ-う',
    strokes: 12,
    mnemonic: 'Tying silk threads (糸) neatly (吉) — marriage / conclusion.',
    extras: [{ label: 'Small っ Rule', badge: 'Phonetic', items: [{ char: '結婚 (けっこん)', romaji: 'kekkon', note: 'Marriage (triggers small っ)' }] }],
    relatedWords: [{ jp: '結婚', reading: 'けっこん (kekkon)', meaning: 'Marriage', highlight: '結' }, { jp: '結果', reading: 'けっか (kekka)', meaning: 'Result', highlight: '結' }]
  },
  {
    id: 'kj-n4-marriage',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '婚',
    romaji: 'kon',
    meaning: 'Marriage',
    onyomi: 'コン (kon)',
    kunyomi: '—',
    strokes: 11,
    mnemonic: 'Woman (女) + evening ceremony (昏) — wedding / marriage.',
    extras: [{ label: 'Readings', badge: "On'yomi", items: [{ char: 'コン', romaji: 'kon', note: '結婚 (kekkon = marriage), 新婚 (shinkon = newlywed)' }] }],
    relatedWords: [{ jp: '結婚', reading: 'けっこん (kekkon)', meaning: 'Marriage', highlight: '婚' }, { jp: '婚約', reading: 'こんやく (konyaku)', meaning: 'Engagement', highlight: '婚' }]
  },
  {
    id: 'kj-n4-build',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '建',
    romaji: 'ken / kon / ta(teru) / ta(tsu)',
    meaning: 'Build / Construct',
    onyomi: 'ケン / コン (ken / kon)',
    kunyomi: 'た-てる / た-つ',
    strokes: 9,
    mnemonic: 'Drawing blueprints with a brush (聿) and laying foundations (廴).',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'たてる / ケン', romaji: 'tateru / ken', note: '建物 (tatemono = building), 建築 (kenchiku = architecture)' }] }],
    relatedWords: [{ jp: '建てる', reading: 'たてる (tateru)', meaning: 'To build', highlight: '建' }, { jp: '建物', reading: 'たてもの (tatemono)', meaning: 'Building', highlight: '建' }]
  },
  {
    id: 'kj-n4-quiet',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '静',
    romaji: 'sei / jou / shizu(ka)',
    meaning: 'Quiet / Peaceful',
    onyomi: 'セイ / ジョウ (sei / jou)',
    kunyomi: 'しず-か (shizu-ka)',
    strokes: 14,
    mnemonic: 'Blue/clear (青) calm — quiet and serene.',
    extras: [{ label: "Dakuten in Kun'yomi", badge: 'Dakuten ゛', items: [{ char: 'しずか', romaji: 'shizuka', note: 'Quiet (voiced ず)' }] }],
    relatedWords: [{ jp: '静か', reading: 'しずか (shizuka)', meaning: 'Quiet / Peaceful', highlight: '静' }, { jp: '冷静', reading: 'れいせい (reisei)', meaning: 'Calm / Cool-headed', highlight: '静' }]
  },
  {
    id: 'kj-n4-famous',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '有',
    romaji: 'yuu / u / a(ru)',
    meaning: 'Exist / Have / Famous',
    onyomi: 'ユウ / ウ (yuu / u)',
    kunyomi: 'あ-る (a-ru)',
    strokes: 6,
    mnemonic: 'A hand holding meat/moon — possessing / existing.',
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'ユウ', romaji: 'yuu', note: '有名 (yuumei = famous), 有料 (yuuryou = paid/toll)' }] }],
    relatedWords: [{ jp: '有名', reading: 'ゆうめい (yuumei)', meaning: 'Famous', highlight: '有' }, { jp: '有料', reading: 'ゆうりょう (yuuryou)', meaning: 'Paid / Fee-based', highlight: '有' }]
  },
  {
    id: 'kj-n4-name',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '名',
    romaji: 'mei / myou / na',
    meaning: 'Name / Famous',
    onyomi: 'メイ / ミョウ (mei / myou)',
    kunyomi: 'な (na)',
    strokes: 6,
    mnemonic: "Calling out one's name with the mouth (口) in the evening (夕).",
    extras: [{ label: "Long Vowel On'yomi", badge: 'Long', items: [{ char: 'メイ', romaji: 'mei', note: '名前 (namae = name), 有名 (yuumei = famous)' }] }],
    relatedWords: [{ jp: '名前', reading: 'なまえ (namae)', meaning: 'Name', highlight: '名' }, { jp: '有名', reading: 'ゆうめい (yuumei)', meaning: 'Famous', highlight: '名' }]
  },
  {
    id: 'kj-n4-not',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '不',
    romaji: 'fu / bu',
    meaning: 'Not / Un- / Non-',
    onyomi: 'フ / ブ (fu / bu)',
    kunyomi: '—',
    strokes: 4,
    mnemonic: 'A seed blocked from sprouting — negation prefix.',
    extras: [{ label: 'Dakuten Variant', badge: 'Dakuten ゛', items: [{ char: 'フ / ブ', romaji: 'fu / bu', note: '不便 (fuben = inconvenient), 不安 (fuan = uneasy)' }] }],
    relatedWords: [{ jp: '不便', reading: 'ふべん (fuben)', meaning: 'Inconvenient', highlight: '不' }, { jp: '不安', reading: 'ふあん (fuan)', meaning: 'Uneasy / Anxious', highlight: '不' }]
  },
  {
    id: 'kj-n4-blue',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '青',
    romaji: 'sei / shou / ao(i)',
    meaning: 'Blue / Green',
    onyomi: 'セイ / ショウ (sei / shou)',
    kunyomi: 'あお-い (ao-i)',
    strokes: 8,
    mnemonic: 'Fresh greenery (生) over bright moon — blue / youthful.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'あおい / セイ', romaji: 'aoi / sei', note: '青空 (aozora = blue sky), 青年 (seinen = youth)' }] }],
    relatedWords: [{ jp: '青い', reading: 'あおい (aoi)', meaning: 'Blue', highlight: '青' }, { jp: '青空', reading: 'あおぞら (aozora)', meaning: 'Blue sky', highlight: '青' }]
  },
  {
    id: 'kj-n4-red',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '赤',
    romaji: 'seki / shaku / aka(i)',
    meaning: 'Red',
    onyomi: 'セキ / シャク (seki / shaku)',
    kunyomi: 'あか-い (aka-i)',
    strokes: 7,
    mnemonic: 'Earth (土) glowing red-hot like fire.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'あかい / セキ', romaji: 'akai / seki', note: '赤ちゃん (akachan = baby), 赤道 (sekidou = equator)' }] }],
    relatedWords: [{ jp: '赤い', reading: 'あかい (akai)', meaning: 'Red', highlight: '赤' }, { jp: '赤ちゃん', reading: 'あかちゃん (akachan)', meaning: 'Baby', highlight: '赤' }]
  },
  {
    id: 'kj-n4-black',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '黒',
    romaji: 'koku / kuro(i)',
    meaning: 'Black',
    onyomi: 'コク (koku)',
    kunyomi: 'くろ-い (kuro-i)',
    strokes: 11,
    mnemonic: 'Soot rising from a chimney fire — black.',
    extras: [{ label: 'Readings (On / Kun)', badge: 'Readings', items: [{ char: 'くろい / コク', romaji: 'kuroi / koku', note: '黒板 (kokuban = blackboard)' }] }],
    relatedWords: [{ jp: '黒い', reading: 'くろい (kuroi)', meaning: 'Black', highlight: '黒' }, { jp: '黒板', reading: 'こくばん (kokuban)', meaning: 'Blackboard', highlight: '黒' }]
  },
  {
    id: 'kj-n4-color',
    track: 'kanji',
    category: 'kanji_n4',
    jlptLevel: 'N4',
    char: '色',
    romaji: 'shoku / shiki / iro',
    meaning: 'Color',
    onyomi: 'ショク / シキ (shoku / shiki)',
    kunyomi: 'いろ (iro)',
    strokes: 6,
    mnemonic: 'Vivid hues catching the eye — color.',
    extras: [{ label: "Small ょ On'yomi", badge: 'Small ょ', items: [{ char: 'ショク / いろ', romaji: 'shoku / iro', note: '色々 (iroiro = various), 景色 (keshiki = scenery)' }] }],
    relatedWords: [{ jp: '色', reading: 'いろ (iro)', meaning: 'Color', highlight: '色' }, { jp: '色々', reading: 'いろいろ (iroiro)', meaning: 'Various', highlight: '色' }, { jp: '景色', reading: 'けしき (keshiki)', meaning: 'Scenery', highlight: '色' }]
  }
];
