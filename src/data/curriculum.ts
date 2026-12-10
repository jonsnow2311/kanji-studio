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

  // ==================== KANJI (EXPANDED JLPT N5 CORE) ====================
  {
    id: 'kj-1',
    track: 'kanji',
    category: 'kanji_n5',
    char: '一',
    romaji: 'ichi / hito(tsu)',
    meaning: 'One',
    onyomi: 'イチ (ichi)',
    kunyomi: 'ひと-つ (hito-tsu)',
    strokes: 1,
    mnemonic: 'A single horizontal finger held out — One.',
    extras: [
      { label: 'Readings (On / Kun)', badge: 'Readings', items: [
        { char: 'イチ', romaji: 'ichi (On’yomi)', note: 'Used in compounds: 一月 (January)' },
        { char: 'ひとつ', romaji: 'hitotsu (Kun’yomi)', note: 'Native counter for one item' }
      ]},
      { label: 'Special / Small っ Rule', badge: 'Phonetic', items: [
        { char: '一回 (いっかい)', romaji: 'ikkai', note: 'Triggers small っ (sokuon) before k/s/t/p!' }
      ]}
    ],
    relatedWords: [
      { jp: '一月', reading: 'いちがつ (ichigatsu)', meaning: 'January', highlight: '一' },
      { jp: '一人', reading: 'ひとり (hitori)', meaning: 'One person / Alone', highlight: '一' },
      { jp: '一回', reading: 'いっかい (ikkai)', meaning: 'Once / One time (Small っ)', highlight: '一' }
    ]
  },
  {
    id: 'kj-2',
    track: 'kanji',
    category: 'kanji_n5',
    char: '二',
    romaji: 'ni / futa(tsu)',
    meaning: 'Two',
    onyomi: 'ニ (ni)',
    kunyomi: 'ふた-つ (futa-tsu)',
    strokes: 2,
    mnemonic: 'Two horizontal lines — shorter on top, longer on bottom.',
    extras: [
      { label: 'Readings (On / Kun)', badge: 'Readings', items: [
        { char: 'ニ', romaji: 'ni (On’yomi)', note: 'Used in 二月 (February)' },
        { char: 'ふたつ', romaji: 'futatsu (Kun’yomi)', note: 'Two items' }
      ]}
    ],
    relatedWords: [
      { jp: '二月', reading: 'にがつ (nigatsu)', meaning: 'February', highlight: '二' },
      { jp: '二人', reading: 'ふたり (futari)', meaning: 'Two people', highlight: '二' }
    ]
  },
  {
    id: 'kj-3',
    track: 'kanji',
    category: 'kanji_n5',
    char: '三',
    romaji: 'san / mit(tsu)',
    meaning: 'Three',
    onyomi: 'サン (san)',
    kunyomi: 'みっ-つ (mit-tsu)',
    strokes: 3,
    mnemonic: 'Three horizontal bars stacked neatly.',
    extras: [
      { label: 'Readings & Small っ', badge: 'Readings', items: [
        { char: 'サン', romaji: 'san (On’yomi)', note: 'Used in 三月 (March)' },
        { char: 'みっつ', romaji: 'mittsu (Kun’yomi)', note: 'Includes small っ (sokuon)' }
      ]}
    ],
    relatedWords: [
      { jp: '三月', reading: 'さんがつ (sangatsu)', meaning: 'March', highlight: '三' },
      { jp: '三つ', reading: 'みっつ (mittsu)', meaning: 'Three things', highlight: '三' }
    ]
  },
  {
    id: 'kj-4',
    track: 'kanji',
    category: 'kanji_n5',
    char: '四',
    romaji: 'shi / yon / yot(tsu)',
    meaning: 'Four',
    onyomi: 'シ (shi)',
    kunyomi: 'よん / よっ-つ (yon / yot-tsu)',
    strokes: 5,
    mnemonic: 'A window box with two curtains inside — four corners.',
    extras: [
      { label: 'Readings & Small っ', badge: 'Readings', items: [
        { char: 'シ / よん', romaji: 'shi / yon', note: '四月 (shigatsu = April), 四時 (yoji = 4 o’clock)' },
        { char: 'よっつ', romaji: 'yottsu', note: 'Uses small っ (sokuon)' }
      ]}
    ],
    relatedWords: [
      { jp: '四月', reading: 'しがつ (shigatsu)', meaning: 'April', highlight: '四' },
      { jp: '四つ', reading: 'よっつ (yottsu)', meaning: 'Four items', highlight: '四' }
    ]
  },
  {
    id: 'kj-5',
    track: 'kanji',
    category: 'kanji_n5',
    char: '五',
    romaji: 'go / itsu(tsu)',
    meaning: 'Five',
    onyomi: 'ゴ (go)',
    kunyomi: 'いつ-つ (itsu-tsu)',
    strokes: 4,
    mnemonic: 'Looks like the numeral 5 squared off.',
    extras: [
      { label: 'Dakuten On’yomi', badge: 'Dakuten ゛', items: [
        { char: 'ゴ (go)', romaji: 'Five', note: 'Always voiced ゴ in Sino-Japanese compounds' }
      ]}
    ],
    relatedWords: [
      { jp: '五月', reading: 'ごがつ (gogatsu)', meaning: 'May', highlight: '五' },
      { jp: '五つ', reading: 'いつつ (itsutsu)', meaning: 'Five items', highlight: '五' }
    ]
  },
  {
    id: 'kj-sun',
    track: 'kanji',
    category: 'kanji_n5',
    char: '日',
    romaji: 'nichi / hi',
    meaning: 'Day / Sun',
    onyomi: 'ニチ / ジツ (nichi / jitsu)',
    kunyomi: 'ひ / -び / -か (hi / -bi / -ka)',
    strokes: 4,
    mnemonic: 'A window frame framing the bright sun.',
    extras: [
      { label: 'Dakuten Rendaku Shift', badge: 'Dakuten ゛', items: [
        { char: '〜び (-bi)', romaji: 'hi → bi', note: 'Voices to び in days of week: 日曜日 (nichiyōbi)' }
      ]},
      { label: 'Long Vowel Compound', badge: 'Long', items: [
        { char: '日曜日', romaji: 'にちようび (nichiyoubi)', note: 'Sunday — features long よう sound' }
      ]}
    ],
    relatedWords: [
      { jp: '日本', reading: 'にほん (nihon)', meaning: 'Japan', highlight: '日' },
      { jp: '日曜日', reading: 'にちようび (nichiyoubi)', meaning: 'Sunday (Dakuten び)', highlight: '日' },
      { jp: '毎日', reading: 'まいにち (mainichi)', meaning: 'Every day', highlight: '日' }
    ]
  },
  {
    id: 'kj-moon',
    track: 'kanji',
    category: 'kanji_n5',
    char: '月',
    romaji: 'getsu / tsuki',
    meaning: 'Moon / Month',
    onyomi: 'ゲツ / ガツ (getsu / gatsu)',
    kunyomi: 'つき (tsuki)',
    strokes: 4,
    mnemonic: 'A crescent moon with two horizontal cloud bars inside.',
    extras: [
      { label: 'Dakuten in Both On’yomi', badge: 'Dakuten ゛', items: [
        { char: 'ゲツ (getsu)', romaji: 'Month duration / Monday', note: '月曜日 (Monday), 一ヶ月 (1 month)' },
        { char: 'ガツ (gatsu)', romaji: 'Calendar month name', note: '一月 (January), 四月 (April)' }
      ]}
    ],
    relatedWords: [
      { jp: '月曜日', reading: 'げつようび (getsuyoubi)', meaning: 'Monday', highlight: '月' },
      { jp: '今月', reading: 'こんげつ (kongetsu)', meaning: 'This month', highlight: '月' }
    ]
  },
  {
    id: 'kj-fire',
    track: 'kanji',
    category: 'kanji_n5',
    char: '火',
    romaji: 'ka / hi',
    meaning: 'Fire',
    onyomi: 'カ (ka)',
    kunyomi: 'ひ / -び (hi / -bi)',
    strokes: 4,
    mnemonic: 'A person waving arms with sparks flying off both sides.',
    extras: [
      { label: 'Dakuten Rendaku Shift', badge: 'Dakuten ゛', items: [
        { char: '花火 (はなび)', romaji: 'hanabi', note: 'hi → bi in fireworks (flower + fire)' }
      ]}
    ],
    relatedWords: [
      { jp: '火曜日', reading: 'かようび (kayoubi)', meaning: 'Tuesday', highlight: '火' },
      { jp: '花火', reading: 'はなび (hanabi)', meaning: 'Fireworks (Dakuten び)', highlight: '火' }
    ]
  },
  {
    id: 'kj-water',
    track: 'kanji',
    category: 'kanji_n5',
    char: '水',
    romaji: 'sui / mizu',
    meaning: 'Water',
    onyomi: 'スイ (sui)',
    kunyomi: 'みず (mizu)',
    strokes: 4,
    mnemonic: 'A central river stream with splashes on left and right.',
    extras: [
      { label: 'Dakuten in Kun’yomi', badge: 'Dakuten ゛', items: [
        { char: 'みず (mizu)', romaji: 'Water', note: 'Uses voiced ず' }
      ]},
      { label: 'Long Vowel in On’yomi', badge: 'Long', items: [
        { char: '水曜日', romaji: 'すいようび (suiyoubi)', note: 'Wednesday' }
      ]}
    ],
    relatedWords: [
      { jp: '水', reading: 'みず (mizu)', meaning: 'Water', highlight: '水' },
      { jp: '水曜日', reading: 'すいようび (suiyoubi)', meaning: 'Wednesday', highlight: '水' }
    ]
  },
  {
    id: 'kj-tree',
    track: 'kanji',
    category: 'kanji_n5',
    char: '木',
    romaji: 'moku / ki',
    meaning: 'Tree / Wood',
    onyomi: 'モク / ボク (moku / boku)',
    kunyomi: 'き / こ- (ki / ko-)',
    strokes: 4,
    mnemonic: 'A tree trunk with branches and roots spreading out.',
    extras: [
      { label: 'Dakuten On’yomi Variant', badge: 'Dakuten ゛', items: [
        { char: 'ボク (boku)', romaji: 'Wood / Timber', note: 'Voiced variant of モク' }
      ]}
    ],
    relatedWords: [
      { jp: '木曜日', reading: 'もくようび (mokuyoubi)', meaning: 'Thursday', highlight: '木' },
      { jp: '木', reading: 'き (ki)', meaning: 'Tree', highlight: '木' }
    ]
  },
  {
    id: 'kj-gold',
    track: 'kanji',
    category: 'kanji_n5',
    char: '金',
    romaji: 'kin / kane',
    meaning: 'Gold / Money / Metal',
    onyomi: 'キン / コン (kin / kon)',
    kunyomi: 'かね / かな- (kane / kana-)',
    strokes: 8,
    mnemonic: 'A roof over a mine with two gold nuggets glinting inside.',
    extras: [
      { label: 'Readings (On / Kun)', badge: 'Readings', items: [
        { char: 'キン (kin)', romaji: 'Gold / Friday', note: '金曜日 (kinyōbi = Friday)' },
        { char: 'おかね (okane)', romaji: 'Money', note: 'Polite prefix お + かね' }
      ]}
    ],
    relatedWords: [
      { jp: '金曜日', reading: 'きんようび (kinyoubi)', meaning: 'Friday', highlight: '金' },
      { jp: 'お金', reading: 'おかね (okane)', meaning: 'Money', highlight: '金' }
    ]
  },
  {
    id: 'kj-earth',
    track: 'kanji',
    category: 'kanji_n5',
    char: '土',
    romaji: 'do / tsuchi',
    meaning: 'Earth / Soil / Saturday',
    onyomi: 'ド / ト (do / to)',
    kunyomi: 'つち (tsuchi)',
    strokes: 3,
    mnemonic: 'A cross planted into the ground.',
    extras: [
      { label: 'Dakuten On’yomi', badge: 'Dakuten ゛', items: [
        { char: 'ド (do)', romaji: 'Saturday / Soil', note: '土曜日 (doyōbi = Saturday)' }
      ]}
    ],
    relatedWords: [
      { jp: '土曜日', reading: 'どようび (doyoubi)', meaning: 'Saturday', highlight: '土' },
      { jp: '土', reading: 'つち (tsuchi)', meaning: 'Soil / Earth', highlight: '土' }
    ]
  },
  {
    id: 'kj-person',
    track: 'kanji',
    category: 'kanji_n5',
    char: '人',
    romaji: 'jin / nin / hito',
    meaning: 'Person',
    onyomi: 'ジン / ニン (jin / nin)',
    kunyomi: 'ひと (hito)',
    strokes: 2,
    mnemonic: 'A person walking with two legs striding forward.',
    extras: [
      { label: 'Dakuten On’yomi (Nationality)', badge: 'Dakuten ゛', items: [
        { char: '〜じん (-jin)', romaji: 'Nationality suffix', note: '日本人 (nihonjin = Japanese person), インド人 (indojin = Indian person)' }
      ]}
    ],
    relatedWords: [
      { jp: '人', reading: 'ひと (hito)', meaning: 'Person', highlight: '人' },
      { jp: '日本人', reading: 'にほんじん (nihonjin)', meaning: 'Japanese person (Dakuten じ)', highlight: '人' },
      { jp: '三人', reading: 'さんにん (sannin)', meaning: 'Three people', highlight: '人' }
    ]
  },
  {
    id: 'kj-mountain',
    track: 'kanji',
    category: 'kanji_n5',
    char: '山',
    romaji: 'san / yama',
    meaning: 'Mountain',
    onyomi: 'サン (san)',
    kunyomi: 'やま (yama)',
    strokes: 3,
    mnemonic: 'Three mountain peaks — tall central peak flanked by two smaller ones.',
    extras: [
      { label: 'Readings (On / Kun)', badge: 'Readings', items: [
        { char: 'やま (yama)', romaji: 'Mountain', note: 'Standalone word' },
        { char: '〜さん (-san)', romaji: 'Mount ~', note: '富士山 (Fujisan = Mount Fuji)' }
      ]}
    ],
    relatedWords: [
      { jp: '山', reading: 'やま (yama)', meaning: 'Mountain', highlight: '山' },
      { jp: '富士山', reading: 'ふじさん (fujisan)', meaning: 'Mount Fuji', highlight: '山' }
    ]
  },
  {
    id: 'kj-river',
    track: 'kanji',
    category: 'kanji_n5',
    char: '川',
    romaji: 'sen / kawa',
    meaning: 'River',
    onyomi: 'セン (sen)',
    kunyomi: 'かわ / -がわ (kawa / -gawa)',
    strokes: 3,
    mnemonic: 'Three flowing streams of water.',
    extras: [
      { label: 'Dakuten Rendaku Shift', badge: 'Dakuten ゛', items: [
        { char: '〜がわ (-gawa)', romaji: 'kawa → gawa', note: 'Voices to がわ in river/place names (e.g. 品川 Shinagawa)' }
      ]}
    ],
    relatedWords: [
      { jp: '川', reading: 'かわ (kawa)', meaning: 'River', highlight: '川' },
      { jp: '山川', reading: 'やまかわ (yamakawa)', meaning: 'Mountains and rivers', highlight: '川' }
    ]
  },
  {
    id: 'kj-big',
    track: 'kanji',
    category: 'kanji_n5',
    char: '大',
    romaji: 'dai / tai / oo(kii)',
    meaning: 'Big / Large',
    onyomi: 'ダイ / タイ (dai / tai)',
    kunyomi: 'おお-きい (oo-kii)',
    strokes: 3,
    mnemonic: 'A person (人) stretching both arms wide to show something BIG!',
    extras: [
      { label: 'Dakuten On’yomi & Long Vowel', badge: 'Dakuten + Long', items: [
        { char: 'ダイ (dai)', romaji: 'Big / Great', note: '大学 (daigaku = university)' },
        { char: 'おおきい', romaji: 'ookii', note: 'Long おお vowel in Kun’yomi' }
      ]}
    ],
    relatedWords: [
      { jp: '大きい', reading: 'おおきい (ookii)', meaning: 'Big / Large', highlight: '大' },
      { jp: '大学', reading: 'だいがく (daigaku)', meaning: 'University (Dakuten だ)', highlight: '大' },
      { jp: '大人', reading: 'おとな (otona)', meaning: 'Adult', highlight: '大' }
    ]
  }
];
