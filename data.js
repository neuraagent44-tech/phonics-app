const PHONICS_DATA = [
  {
    id: "stage1",
    title: "Этап 1",
    subtitle: "Базовые звуки (s, a, t, p, i, n)",
    hint: "Система Jolly Phonics — первые звуки для чтения простых слов",
    phonics: [
      {
        id: "s",
        sound: "s",
        ipa: "/s/",
        hint: "Звук змеи: sssss",
        words: [
          { word: "sun", ru: "солнце", highlight: [0, 1] },
          { word: "sit", ru: "сидеть", highlight: [0, 1] },
          { word: "bus", ru: "автобус", highlight: [2, 3] }
        ]
      },
      {
        id: "a",
        sound: "a",
        ipa: "/æ/",
        hint: "Короткий звук 'а'",
        words: [
          { word: "ant", ru: "муравей", highlight: [0, 1] },
          { word: "cat", ru: "кот", highlight: [1, 2] },
          { word: "map", ru: "карта", highlight: [1, 2] }
        ]
      },
      {
        id: "t",
        sound: "t",
        ipa: "/t/",
        hint: "Звук часов: tick-tock",
        words: [
          { word: "top", ru: "крутилка", highlight: [0, 1] },
          { word: "tap", ru: "кран", highlight: [0, 1] },
          { word: "net", ru: "сеть", highlight: [2, 3] }
        ]
      },
      {
        id: "p",
        sound: "p",
        ipa: "/p/",
        hint: "Звук лопания воздушного шара",
        words: [
          { word: "pen", ru: "ручка", highlight: [0, 1] },
          { word: "pig", ru: "свинья", highlight: [0, 1] },
          { word: "map", ru: "карта", highlight: [2, 3] }
        ]
      },
      {
        id: "i",
        sound: "i",
        ipa: "/ɪ/",
        hint: "Короткий звук 'и'",
        words: [
          { word: "ink", ru: "чернила", highlight: [0, 1] },
          { word: "pig", ru: "свинья", highlight: [1, 2] },
          { word: "fish", ru: "рыба", highlight: [1, 2] }
        ]
      },
      {
        id: "n",
        sound: "n",
        ipa: "/n/",
        hint: "Звук самолета: nnnnn",
        words: [
          { word: "net", ru: "сеть", highlight: [0, 1] },
          { word: "nap", ru: "дремать", highlight: [0, 1] },
          { word: "man", ru: "мужчина", highlight: [2, 3] }
        ]
      }
    ]
  },
  {
    id: "stage2",
    title: "Этап 2",
    subtitle: "Оставшиеся базовые звуки",
    hint: "c/k, e, h, r, m, d, g, o, u, l, f, b",
    phonics: [
      {
        id: "c",
        sound: "c/k",
        ipa: "/k/",
        hint: "Твёрдый звук 'к'",
        words: [
          { word: "cat", ru: "кот", highlight: [0, 1] },
          { word: "cup", ru: "чашка", highlight: [0, 1] },
          { word: "back", ru: "спина", highlight: [3, 4] }
        ]
      },
      {
        id: "e",
        sound: "e",
        ipa: "/e/",
        hint: "Короткий звук 'е'",
        words: [
          { word: "egg", ru: "яйцо", highlight: [0, 1] },
          { word: "pen", ru: "ручка", highlight: [1, 2] },
          { word: "red", ru: "красный", highlight: [1, 2] }
        ]
      },
      {
        id: "h",
        sound: "h",
        ipa: "/h/",
        hint: "Тихое дыхание",
        words: [
          { word: "hat", ru: "шляпа", highlight: [0, 1] },
          { word: "hen", ru: "курица", highlight: [0, 1] },
          { word: "hot", ru: "горячий", highlight: [0, 1] }
        ]
      },
      {
        id: "r",
        sound: "r",
        ipa: "/r/",
        hint: "Звук мчащегося поезда: rrrrr",
        words: [
          { word: "rat", ru: "крыса", highlight: [0, 1] },
          { word: "run", ru: "бежать", highlight: [0, 1] },
          { word: "car", ru: "машина", highlight: [2, 3] }
        ]
      },
      {
        id: "m",
        sound: "m",
        ipa: "/m/",
        hint: "Звук вкусной еды: mmmm",
        words: [
          { word: "mat", ru: "коврик", highlight: [0, 1] },
          { word: "man", ru: "мужчина", highlight: [0, 1] },
          { word: "mom", ru: "мама", highlight: [0, 1] }
        ]
      },
      {
        id: "d",
        sound: "d",
        ipa: "/d/",
        hint: "Звук барабана: d-d-d",
        words: [
          { word: "dog", ru: "собака", highlight: [0, 1] },
          { word: "dad", ru: "папа", highlight: [0, 1] },
          { word: "red", ru: "красный", highlight: [2, 3] }
        ]
      },
      {
        id: "g",
        sound: "g",
        ipa: "/ɡ/",
        hint: "Твёрдый звук 'г'",
        words: [
          { word: "pig", ru: "свинья", highlight: [0, 1] },
          { word: "go", ru: "идти", highlight: [0, 1] },
          { word: "bag", ru: "сумка", highlight: [2, 3] }
        ]
      },
      {
        id: "o",
        sound: "o",
        ipa: "/ɒ/",
        hint: "Короткий звук 'о'",
        words: [
          { word: "hot", ru: "горячий", highlight: [0, 1] },
          { word: "dog", ru: "собака", highlight: [1, 2] },
          { word: "mop", ru: "швабра", highlight: [1, 2] }
        ]
      },
      {
        id: "u",
        sound: "u",
        ipa: "/ʌ/",
        hint: "Короткий звук 'а' (закрытое)",
        words: [
          { word: "up", ru: "вверх", highlight: [0, 1] },
          { word: "sun", ru: "солнце", highlight: [1, 2] },
          { word: "cup", ru: "чашка", highlight: [1, 2] }
        ]
      },
      {
        id: "l",
        sound: "l",
        ipa: "/l/",
        hint: "Звук колокольчика: l-l-l",
        words: [
          { word: "leg", ru: "нога", highlight: [0, 1] },
          { word: "log", ru: "бревно", highlight: [0, 1] },
          { word: "milk", ru: "молоко", highlight: [2, 3] }
        ]
      },
      {
        id: "f",
        sound: "f",
        ipa: "/f/",
        hint: "Звук вентилятора: fffff",
        words: [
          { word: "fan", ru: "вентилятор", highlight: [0, 1] },
          { word: "fish", ru: "рыба", highlight: [0, 1] },
          { word: "of", ru: "из", highlight: [1, 2] }
        ]
      },
      {
        id: "b",
        sound: "b",
        ipa: "/b/",
        hint: "Звук бита: b-b-b",
        words: [
          { word: "bat", ru: "лягушка/барабан", highlight: [0, 1] },
          { word: "bus", ru: "автобус", highlight: [0, 1] },
          { word: "cab", ru: "такси", highlight: [2, 3] }
        ]
      }
    ]
  },
  {
    id: "stage3",
    title: "Этап 3",
    subtitle: "Диграфы согласных",
    hint: "sh, ch, th, ng, wh, ph — два звука, одна буква",
    phonics: [
      {
        id: "sh",
        sound: "sh",
        ipa: "/ʃ/",
        hint: "Звук просьбы помолчать: shhh",
        words: [
          { word: "ship", ru: "корабль", highlight: [0, 1] },
          { word: "fish", ru: "рыба", highlight: [1, 2] },
          { word: "shop", ru: "магазин", highlight: [0, 1] },
          { word: "sheep", ru: "овца", highlight: [0, 1] }
        ]
      },
      {
        id: "ch",
        sound: "ch",
        ipa: "/tʃ/",
        hint: "Звук поезда: ch-ch-ch",
        words: [
          { word: "chip", ru: "чипс/крошка", highlight: [0, 1] },
          { word: "chair", ru: "стул", highlight: [0, 1] },
          { word: "chop", ru: "рубить", highlight: [0, 1] },
          { word: "much", ru: "много", highlight: [3, 4] }
        ]
      },
      {
        id: "th",
        sound: "th",
        ipa: "/θ/ /ð/",
        hint: "Звёзды между зубами",
        words: [
          { word: "thin", ru: "тонкий", highlight: [0, 1] },
          { word: "think", ru: "думать", highlight: [0, 1] },
          { word: "bath", ru: "ванна", highlight: [3, 4] },
          { word: "with", ru: "с", highlight: [3, 4] }
        ]
      },
      {
        id: "ng",
        sound: "ng",
        ipa: "/ŋ/",
        hint: "Звук в конце слова 'петь'",
        words: [
          { word: "sing", ru: "петь", highlight: [3, 4] },
          { word: "long", ru: "длинный", highlight: [3, 4] },
          { word: "ring", ru: "кольцо", highlight: [3, 4] },
          { word: "king", ru: "король", highlight: [3, 4] }
        ]
      },
      {
        id: "wh",
        sound: "wh",
        ipa: "/w/ /hw/",
        hint: "Звук ветра: wh-whoosh",
        words: [
          { word: "what", ru: "что", highlight: [0, 1] },
          { word: "when", ru: "когда", highlight: [0, 1] },
          { word: "whale", ru: "кит", highlight: [0, 1] },
          { word: "white", ru: "белый", highlight: [0, 1] }
        ]
      },
      {
        id: "ph",
        sound: "ph",
        ipa: "/f/",
        hint: "Часто в греческих словах",
        words: [
          { word: "phone", ru: "телефон", highlight: [1, 2] },
          { word: "photo", ru: "фото", highlight: [1, 2] },
          { word: "elephant", ru: "слон", highlight: [4, 5] },
          { word: "graph", ru: "график", highlight: [3, 4] }
        ]
      }
    ]
  },
  {
    id: "stage4",
    title: "Этап 4",
    subtitle: "Долгие гласные и магическая e",
    hint: "a_e, i_e, o_e, u_e, ee, ea, ai, oa",
    phonics: [
      {
        id: "ae",
        sound: "a_e",
        ipa: "/eɪ/",
        hint: "Буква 'e' в конце делает гласную долгой",
        words: [
          { word: "cake", ru: "торт", highlight: [0, 3] },
          { word: "make", ru: "делать", highlight: [0, 3] },
          { word: "lake", ru: "озеро", highlight: [0, 3] }
        ]
      },
      {
        id: "ie",
        sound: "i_e",
        ipa: "/aɪ/",
        hint: "magical e: bite, time",
        words: [
          { word: "bike", ru: "велосипед", highlight: [0, 3] },
          { word: "time", ru: "время", highlight: [0, 3] },
          { word: "kite", ru: "воздушный змей", highlight: [0, 3] }
        ]
      },
      {
        id: "oe",
        sound: "o_e",
        ipa: "/oʊ/",
        hint: "Долгий звук 'о'",
        words: [
          { word: "bone", ru: "кость", highlight: [0, 3] },
          { word: "home", ru: "дом", highlight: [0, 3] },
          { word: "rope", ru: "веревка", highlight: [0, 3] }
        ]
      },
      {
        id: "ue",
        sound: "u_e",
        ipa: "/juː/",
        hint: "Долгий звук 'у'",
        words: [
          { word: "cube", ru: "куб", highlight: [0, 3] },
          { word: "tube", ru: "труба", highlight: [0, 3] },
          { word: "mule", ru: "мул", highlight: [0, 3] }
        ]
      },
      {
        id: "ee",
        sound: "ee",
        ipa: "/iː/",
        hint: "Двойная е: долгий звук",
        words: [
          { word: "see", ru: "видеть", highlight: [1, 2] },
          { word: "tree", ru: "дерево", highlight: [2, 3] },
          { word: "bee", ru: "пчёла", highlight: [1, 2] },
          { word: "feet", ru: "ноги", highlight: [1, 2] }
        ]
      },
      {
        id: "ea",
        sound: "ea",
        ipa: "/iː/ /e/",
        hint: "Может читаться как /iː/ или /e/",
        words: [
          { word: "sea", ru: "море", highlight: [1, 2] },
          { word: "read", ru: "читать", highlight: [1, 2] },
          { word: "team", ru: "команда", highlight: [1, 2] },
          { word: "bread", ru: "хлеб", highlight: [1, 2] }
        ]
      },
      {
        id: "ai",
        sound: "ai",
        ipa: "/eɪ/",
        hint: "Часто в середине слова",
        words: [
          { word: "rain", ru: "дождь", highlight: [1, 2] },
          { word: "train", ru: "поезд", highlight: [2, 3] },
          { word: "snail", ru: "улитка", highlight: [1, 2] }
        ]
      },
      {
        id: "oa",
        sound: "oa",
        ipa: "/oʊ/",
        hint: "Часто в середине или конце",
        words: [
          { word: "boat", ru: "лодка", highlight: [1, 2] },
          { word: "coat", ru: "пальто", highlight: [1, 2] },
          { word: "goat", ru: "коза", highlight: [1, 2] },
          { word: "road", ru: "дорога", highlight: [1, 2] }
        ]
      }
    ]
  },
  {
    id: "stage5",
    title: "Этап 5",
    subtitle: "Гласные с R и дифтонги",
    hint: "ar, or, er, ir, ur, oi, oy, ou, ow",
    phonics: [
      {
        id: "ar",
        sound: "ar",
        ipa: "/ɑːr/",
        hint: "Звук пирата: arrr!",
        words: [
          { word: "car", ru: "машина", highlight: [1, 2] },
          { word: "star", ru: "звезда", highlight: [2, 3] },
          { word: "farm", ru: "ферма", highlight: [1, 2] },
          { word: "park", ru: "парк", highlight: [1, 2] }
        ]
      },
      {
        id: "or",
        sound: "or",
        ipa: "/ɔːr/",
        hint: "Звук в слове 'more'",
        words: [
          { word: "corn", ru: "кукуруза", highlight: [1, 2] },
          { word: "fork", ru: "вилка", highlight: [1, 2] },
          { word: "short", ru: "короткий", highlight: [1, 2] },
          { word: "morning", ru: "утро", highlight: [1, 2] }
        ]
      },
      {
        id: "er",
        sound: "er",
        ipa: "/ɜːr/",
        hint: "Тихий звук в конце слова",
        words: [
          { word: "her", ru: "её", highlight: [1, 2] },
          { word: "teacher", ru: "учитель", highlight: [6, 7] },
          { word: "water", ru: "вода", highlight: [4, 5] },
          { word: "brother", ru: "брат", highlight: [5, 6] }
        ]
      },
      {
        id: "ir",
        sound: "ir",
        ipa: "/ɜːr/",
        hint: "Так же, как 'er'",
        words: [
          { word: "bird", ru: "птица", highlight: [1, 2] },
          { word: "girl", ru: "девочка", highlight: [1, 2] },
          { word: "shirt", ru: "рубашка", highlight: [2, 3] },
          { word: "dirt", ru: "грязь", highlight: [1, 2] }
        ]
      },
      {
        id: "ur",
        sound: "ur",
        ipa: "/ɜːr/",
        hint: "Третий вариант того же звука",
        words: [
          { word: "burn", ru: "гореть", highlight: [1, 2] },
          { word: "turn", ru: "повернуть", highlight: [1, 2] },
          { word: "turtle", ru: "черепаха", highlight: [1, 2] },
          { word: "surf", ru: "серфинг", highlight: [1, 2] }
        ]
      },
      {
        id: "oi",
        sound: "oi",
        ipa: "/ɔɪ/",
        hint: "Глаи́дкий переход звуков",
        words: [
          { word: "coin", ru: "монета", highlight: [1, 2] },
          { word: "oil", ru: "нефть/масло", highlight: [0, 1] },
          { word: "soil", ru: "почва", highlight: [1, 2] },
          { word: "point", ru: "точка", highlight: [1, 2] }
        ]
      },
      {
        id: "oy",
        sound: "oy",
        ipa: "/ɔɪ/",
        hint: "Часто в конце слова",
        words: [
          { word: "boy", ru: "мальчик", highlight: [1, 2] },
          { word: "toy", ru: "игрушка", highlight: [1, 2] },
          { word: "enjoy", ru: "наслаждаться", highlight: [4, 5] },
          { word: "annoy", ru: "раздражать", highlight: [3, 4] }
        ]
      },
      {
        id: "ou",
        sound: "ou",
        ipa: "/aʊ/",
        hint: "Звук боли: ow!",
        words: [
          { word: "out", ru: "снаружи", highlight: [0, 1] },
          { word: "house", ru: "дом", highlight: [1, 2] },
          { word: "mouse", ru: "мышь", highlight: [1, 2] },
          { word: "cloud", ru: "облако", highlight: [1, 2] }
        ]
      },
      {
        id: "ow",
        sound: "ow",
        ipa: "/aʊ/ /oʊ/",
        hint: "Два возможных звука",
        words: [
          { word: "cow", ru: "корова", highlight: [1, 2] },
          { word: "town", ru: "город", highlight: [1, 2] },
          { word: "snow", ru: "снег", highlight: [1, 2] },
          { word: "slow", ru: "медленный", highlight: [1, 2] }
        ]
      }
    ]
  }
];
