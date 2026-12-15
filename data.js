// ============================================================================
// PHONICS DATA — 7 ступеней обучения (Synthetic Phonics) + минимальные пары
// 100% офлайн, никаких внешних данных.
// ============================================================================

const PHONICS_DATA = [
  // ============================================================================
  // СТУПЕНЬ 1 — Базовые звуки s, a, t, p, i, n + первые слияния
  // ============================================================================
  {
    id: "stage1",
    title: "Ступень 1",
    subtitle: "Базовые звуки: s, a, t, p, i, n",
    icon: "🔤",
    hint: "Первые шесть звуков. Из них уже можно складывать первые слова.",
    unlocked: true,
    phonics: [
      {
        id: "s", sound: "s", ipa: "/s/",
        hint: "Звук змеи: sssss",
        articulation: "Конец языка опущен, кончик близко к альвеолам, воздух проходит узкой щели.",
        words: [
          { word: "sat", ru: "сидел", highlight: [0, 1] },
          { word: "sit", ru: "сидеть", highlight: [0, 1] },
          { word: "sun", ru: "солнце", highlight: [0, 1] },
          { word: "sip", ru: "глоток", highlight: [0, 1] },
          { word: "ants", ru: "муравьи", highlight: [0, 1] },
          { word: "taps", ru: "краны", highlight: [3, 4] }
        ]
      },
      {
        id: "a", sound: "a", ipa: "/æ/",
        hint: "Короткий звук 'а'",
        articulation: "Рот широко открыт, язык лежит низко и расслабленно.",
        words: [
          { word: "ant", ru: "муравей", highlight: [0, 1] },
          { word: "pan", ru: "сковорода", highlight: [1, 2] },
          { word: "tap", ru: "кран", highlight: [1, 2] },
          { word: "map", ru: "карта", highlight: [1, 2] },
          { word: "pat", ru: "пглаживать", highlight: [1, 2] },
          { word: "sad", ru: "грустный", highlight: [1, 2] }
        ]
      },
      {
        id: "t", sound: "t", ipa: "/t/",
        hint: "Звук часов: tick-tock",
        articulation: "Кончик языка касается альвеол (бугорков за верхними зубами), резкий выдох.",
        words: [
          { word: "tap", ru: "кран", highlight: [0, 1] },
          { word: "top", ru: "крутилка", highlight: [0, 1] },
          { word: "tin", ru: "сплав/болото", highlight: [0, 1] },
          { word: "net", ru: "сеть", highlight: [2, 3] },
          { word: "mat", ru: "коврик", highlight: [2, 3] },
          { word: "cat", ru: "кот", highlight: [2, 3] }
        ]
      },
      {
        id: "p", sound: "p", ipa: "/p/",
        hint: "Звук лопания воздушного шара",
        articulation: "Губы tightly сжаты, затем резко открываются с вырывом воздуха.",
        words: [
          { word: "pat", ru: "поглаживать", highlight: [0, 1] },
          { word: "pan", ru: "сковорода", highlight: [0, 1] },
          { word: "pen", ru: "ручка", highlight: [0, 1] },
          { word: "pin", ru: "булавка", highlight: [0, 1] },
          { word: "cap", ru: "кепка", highlight: [2, 3] },
          { word: "map", ru: "карта", highlight: [2, 3] }
        ]
      },
      {
        id: "i", sound: "i", ipa: "/ɪ/",
        hint: "Короткий звук 'и'",
        articulation: "Рот приоткрыт, язык слегка приподнят к 앞нему небу, губы нейтральны.",
        words: [
          { word: "pin", ru: "булавка", highlight: [0, 1] },
          { word: "pit", ru: "яма", highlight: [0, 1] },
          { word: "tip", ru: "кончик", highlight: [0, 1] },
          { word: "sit", ru: "сидеть", highlight: [1, 2] },
          { word: "tin", ru: "сплав", highlight: [1, 2] },
          { word: "dig", ru: "копать", highlight: [1, 2] }
        ]
      },
      {
        id: "n", sound: "n", ipa: "/n/",
        hint: "Звук самолета: nnnnn",
        articulation: "Кончик языка касается альвеол, голос звучит, воздух проходит через нос.",
        words: [
          { word: "nap", ru: "дремать", highlight: [0, 1] },
          { word: "net", ru: "сеть", highlight: [0, 1] },
          { word: "nan", ru: "бабушка (инд.)", highlight: [0, 1] },
          { word: "in", ru: "в", highlight: [1, 2] },
          { word: "an", ru: "артикль", highlight: [1, 2] },
          { word: "man", ru: "мужчина", highlight: [2, 3] }
        ]
      }
    ]
  },
  // ============================================================================
  // СТУПЕНЬ 2 — Согласные и короткие гласные + CVC-слова
  // ============================================================================
  {
    id: "stage2",
    title: "Ступень 2",
    subtitle: "c/k, ck, e, h, r, m, d, g, o, u, l, f, b",
    icon: "🔡",
    hint: "Добавляем новые согласные и короткие гласные. Читаем CVC-слова.",
    unlocked: false,
    phonics: [
      {
        id: "ck", sound: "c/k", ipa: "/k/",
        hint: "Твёрдый звук 'к' в конце короткого слова после гласной",
        articulation: "Задняя часть языка касается мягкого неба, взрывной выдох.",
        words: [
          { word: "cat", ru: "кот", highlight: [0, 1] },
          { word: "cup", ru: "чашка", highlight: [0, 1] },
          { word: "back", ru: "спина", highlight: [3, 4] },
          { word: "kick", ru: "удар", highlight: [2, 3] },
          { word: "duck", ru: "утка", highlight: [2, 3] },
          { word: "sock", ru: "носок", highlight: [2, 3] }
        ]
      },
      {
        id: "e", sound: "e", ipa: "/e/",
        hint: "Короткий звук 'е'",
        articulation: "Рот приоткрыт, язык лежит посередине, кончик за нижними зубами.",
        words: [
          { word: "egg", ru: "яйцо", highlight: [0, 1] },
          { word: "bed", ru: "кровать", highlight: [1, 2] },
          { word: "pen", ru: "ручка", highlight: [1, 2] },
          { word: "red", ru: "красный", highlight: [1, 2] },
          { word: "hen", ru: "курица", highlight: [1, 2] },
          { word: "net", ru: "сеть", highlight: [1, 2] }
        ]
      },
      {
        id: "h", sound: "h", ipa: "/h/",
        hint: "Тихое дыхание",
        articulation: "Глотка открыта, воздух свободно проходит, голос не участвует.",
        words: [
          { word: "hat", ru: "шляпа", highlight: [0, 1] },
          { word: "hen", ru: "курица", highlight: [0, 1] },
          { word: "hot", ru: "горячий", highlight: [0, 1] },
          { word: "hop", ru: "прыжок", highlight: [0, 1] },
          { word: "hug", ru: "обнимать", highlight: [0, 1] },
          { word: "him", ru: "ему", highlight: [0, 1] }
        ]
      },
      {
        id: "r", sound: "r", ipa: "/r/",
        hint: "Звук мчащегося поезда: rrrrr",
        articulation: "Кончик языка чуть приподнят к альвеолам, не касается их, голос вибрирует.",
        words: [
          { word: "rat", ru: "крыса", highlight: [0, 1] },
          { word: "run", ru: "бежать", highlight: [0, 1] },
          { word: "rip", ru: "разрезать", highlight: [0, 1] },
          { word: "car", ru: "машина", highlight: [2, 3] },
          { word: "frog", ru: "лягушка", highlight: [2, 3] },
          { word: "tree", ru: "дерево", highlight: [2, 3] }
        ]
      },
      {
        id: "m", sound: "m", ipa: "/m/",
        hint: "Звук вкусной еды: mmmm",
        articulation: "Губы плотно смыкаются, голос звучит, воздух выходит через нос.",
        words: [
          { word: "mat", ru: "коврик", highlight: [0, 1] },
          { word: "man", ru: "мужчина", highlight: [0, 1] },
          { word: "mop", ru: "швабра", highlight: [0, 1] },
          { word: "milk", ru: "молоко", highlight: [2, 3] },
          { word: "ham", ru: "ветчина", highlight: [2, 3] },
          { word: "drum", ru: "барабан", highlight: [3, 4] }
        ]
      },
      {
        id: "d", sound: "d", ipa: "/d/",
        hint: "Звук барабана: d-d-d",
        articulation: "Кончик языка касается альвеол, голос звучит, резкий выдох.",
        words: [
          { word: "dog", ru: "собака", highlight: [0, 1] },
          { word: "dad", ru: "папа", highlight: [0, 1] },
          { word: "dig", ru: "копать", highlight: [0, 1] },
          { word: "bed", ru: "кровать", highlight: [2, 3] },
          { word: "red", ru: "красный", highlight: [2, 3] },
          { word: "hand", ru: "рука", highlight: [3, 4] }
        ]
      },
      {
        id: "g", sound: "g", ipa: "/ɡ/",
        hint: "Твёрдый звук 'г'",
        articulation: "Задняя часть языка касается мягкого неба, голос звучит.",
        words: [
          { word: "pig", ru: "свинья", highlight: [0, 1] },
          { word: "go", ru: "идти", highlight: [0, 1] },
          { word: "got", ru: "получил", highlight: [0, 1] },
          { word: "bag", ru: "сумка", highlight: [2, 3] },
          { word: "leg", ru: "нога", highlight: [2, 3] },
          { word: "frog", ru: "лягушка", highlight: [3, 4] }
        ]
      },
      {
        id: "o", sound: "o", ipa: "/ɒ/",
        hint: "Короткий звук 'о'",
        articulation: "Рот открыт округло, язык лежит низко, губы выдвинуты вперёд.",
        words: [
          { word: "hot", ru: "горячий", highlight: [0, 1] },
          { word: "dog", ru: "собака", highlight: [1, 2] },
          { word: "mop", ru: "швабра", highlight: [1, 2] },
          { word: "pot", ru: "горшок", highlight: [1, 2] },
          { word: "top", ru: "крутилка", highlight: [1, 2] },
          { word: "box", ru: "коробка", highlight: [2, 3] }
        ]
      },
      {
        id: "u", sound: "u", ipa: "/ʌ/",
        hint: "Короткий звук 'а' (закрытое)",
        articulation: "Рот приоткрыт, язык в нейтральном положении, губы расслаблены.",
        words: [
          { word: "up", ru: "вверх", highlight: [0, 1] },
          { word: "sun", ru: "солнце", highlight: [1, 2] },
          { word: "cup", ru: "чашка", highlight: [1, 2] },
          { word: "bus", ru: "автобус", highlight: [1, 2] },
          { word: "fun", ru: "веселье", highlight: [1, 2] },
          { word: "run", ru: "бежать", highlight: [1, 2] }
        ]
      },
      {
        id: "l", sound: "l", ipa: "/l/",
        hint: "Звук колокольчика: l-l-l",
        articulation: "Кончик языка касается альвеол, боковые края опущены, голос звучит.",
        words: [
          { word: "leg", ru: "нога", highlight: [0, 1] },
          { word: "log", ru: "бревно", highlight: [0, 1] },
          { word: "lap", ru: "колени", highlight: [0, 1] },
          { word: "milk", ru: "молоко", highlight: [2, 3] },
          { word: "bell", ru: "колокол", highlight: [3, 4] },
          { word: "well", ru: "хорошо/колодец", highlight: [3, 4] }
        ]
      },
      {
        id: "f", sound: "f", ipa: "/f/",
        hint: "Звук вентилятора: fffff",
        articulation: "Верхние зубы leggerно касаются нижней губы, воздух выходит сквозь щель.",
        words: [
          { word: "fan", ru: "вентилятор", highlight: [0, 1] },
          { word: "fish", ru: "рыба", highlight: [0, 1] },
          { word: "fun", ru: "веселье", highlight: [0, 1] },
          { word: "of", ru: "из", highlight: [1, 2] },
          { word: "off", ru: "выключен", highlight: [1, 2] },
          { word: "leaf", ru: "лист", highlight: [2, 3] }
        ]
      },
      {
        id: "b", sound: "b", ipa: "/b/",
        hint: "Звук бита: b-b-b",
        articulation: "Губы tightly сжаты, голос звучит, резкий вырыв воздуха.",
        words: [
          { word: "bat", ru: "бита/лягушка", highlight: [0, 1] },
          { word: "bus", ru: "автобус", highlight: [0, 1] },
          { word: "bed", ru: "кровать", highlight: [0, 1] },
          { word: "cab", ru: "такси", highlight: [2, 3] },
          { word: "rub", ru: "тереть", highlight: [2, 3] },
          { word: "crab", ru: "краб", highlight: [3, 4] }
        ]
      }
    ]
  },
  // ============================================================================
  // СТУПЕНЬ 3 — Диграфы согласных sh, ch, th, ng, wh, ph, qu
  // ============================================================================
  {
    id: "stage3",
    title: "Ступень 3",
    subtitle: "Диграфы: sh, ch, th, ng, wh, ph, qu",
    icon: "🔗",
    hint: "Две буквы — один звук. Читаем диграфы целиком.",
    unlocked: false,
    phonics: [
      {
        id: "sh", sound: "sh", ipa: "/ʃ/",
        hint: "Звук просьбы помолчать: shhh",
        articulation: "Губы выдвинуты трубочкой, язык приподнят к 앞нему небу, воздух шипит.",
        words: [
          { word: "ship", ru: "корабль", highlight: [0, 1] },
          { word: "shop", ru: "магазин", highlight: [0, 1] },
          { word: "sheep", ru: "овца", highlight: [0, 1] },
          { word: "fish", ru: "рыба", highlight: [3, 4] },
          { word: "dish", ru: "тарелка", highlight: [3, 4] },
          { word: "wish", ru: "желание", highlight: [3, 4] }
        ]
      },
      {
        id: "ch", sound: "ch", ipa: "/tʃ/",
        hint: "Звук поезда: ch-ch-ch",
        articulation: "Кончик языка касается альвеол, затем резко отрывается, как'affricate'.",
        words: [
          { word: "chip", ru: "чипс", highlight: [0, 1] },
          { word: "chair", ru: "стул", highlight: [0, 1] },
          { word: "chop", ru: "рубить", highlight: [0, 1] },
          { word: "much", ru: "много", highlight: [3, 4] },
          { word: "chat", ru: "поболтать", highlight: [0, 1] }
        ]
      },
      {
        id: "th", sound: "th", ipa: "/θ/ /ð/",
        hint: "Между зубами: thin (глухой) / this (звонкий)",
        articulation: "Кончик языка между верхними и нижними зубами, воздух выходит мягко.",
        words: [
          { word: "thin", ru: "тонкий", highlight: [0, 1] },
          { word: "think", ru: "думать", highlight: [0, 1] },
          { word: "this", ru: "этот", highlight: [0, 1] },
          { word: "that", ru: "тот", highlight: [0, 1] },
          { word: "bath", ru: "ванна", highlight: [3, 4] },
          { word: "with", ru: "с", highlight: [3, 4] }
        ]
      },
      {
        id: "ng", sound: "ng", ipa: "/ŋ/",
        hint: "Звук в конце слова 'петь'",
        articulation: "Задняя часть языка прилегает к мягкому небу, голос звучит через нос.",
        words: [
          { word: "sing", ru: "петь", highlight: [3, 4] },
          { word: "long", ru: "длинный", highlight: [3, 4] },
          { word: "ring", ru: "кольцо", highlight: [3, 4] },
          { word: "king", ru: "король", highlight: [3, 4] },
          { word: "song", ru: "песня", highlight: [3, 4] },
          { word: "swing", ru: "качели", highlight: [4, 5] }
        ]
      },
      {
        id: "wh", sound: "wh", ipa: "/w/ /hw/",
        hint: "Звук ветра: wh-whoosh",
        articulation: "Губы округлены, язык отодвинут, слабый выдох воздуха.",
        words: [
          { word: "what", ru: "что", highlight: [0, 1] },
          { word: "when", ru: "когда", highlight: [0, 1] },
          { word: "whale", ru: "кит", highlight: [0, 1] },
          { word: "white", ru: "белый", highlight: [0, 1] },
          { word: "wheel", ru: "колесо", highlight: [0, 1] },
          { word: "whip", ru: "кнут", highlight: [0, 1] }
        ]
      },
      {
        id: "ph", sound: "ph", ipa: "/f/",
        hint: "Часто в греческих словах",
        articulation: "Верхние зубы касаются нижней губы, воздух проходит шипяще.",
        words: [
          { word: "phone", ru: "телефон", highlight: [1, 2] },
          { word: "photo", ru: "фото", highlight: [1, 2] },
          { word: "elephant", ru: "слон", highlight: [4, 5] },
          { word: "graph", ru: "график", highlight: [3, 4] },
          { word: "alphabet", ru: "алфавит", highlight: [4, 5] }
        ]
      },
      {
        id: "qu", sound: "qu", ipa: "/kw/",
        hint: "Звук 'кв', как в quick",
        articulation: "Губы трубочкой, затем резко открываются, язык к мягкому небу.",
        words: [
          { word: "quick", ru: "быстрый", highlight: [0, 1] },
          { word: "queen", ru: "королева", highlight: [0, 1] },
          { word: "quack", ru: "крякнуть", highlight: [0, 1] },
          { word: "quit", ru: "бросать", highlight: [0, 1] },
          { word: "quiz", ru: "викторина", highlight: [0, 1] },
          { word: "liquid", ru: "жидкость", highlight: [2, 3] }
        ]
      }
    ]
  },
  // ============================================================================
  // СТУПЕНЬ 4 — Долгие гласные и «магическая e»
  // ============================================================================
  {
    id: "stage4",
    title: "Ступень 4",
    subtitle: "a_e, i_e, o_e, u_e, ee, ea, ai, ay, oa, ow",
    icon: "📖",
    hint: "Буква 'e' в конце делает гласную долгой. Контраст короткий ↔ долгий.",
    unlocked: false,
    phonics: [
      {
        id: "ae", sound: "a_e", ipa: "/eɪ/",
        hint: "Магическая e: cap → cape",
        articulation: "Рот растянут в улыбке, язык высоко к 앞нему небу.",
        words: [
          { word: "cap", ru: "кепка", highlight: [0, 1] },
          { word: "cape", ru: "плащ", highlight: [0, 3] },
          { word: "cake", ru: "торт", highlight: [0, 3] },
          { word: "make", ru: "делать", highlight: [0, 3] },
          { word: "lake", ru: "озеро", highlight: [0, 3] },
          { word: "gate", ru: "ворота", highlight: [0, 3] }
        ]
      },
      {
        id: "ie", sound: "i_e", ipa: "/aɪ/",
        hint: "Магическая e: pin → pine",
        articulation: "Рот открыт, язык поднимается к мягкому небу, глайд к /ɪ/.",
        words: [
          { word: "pin", ru: "булавка", highlight: [0, 1] },
          { word: "pine", ru: "сосна", highlight: [0, 3] },
          { word: "bike", ru: "велосипед", highlight: [0, 3] },
          { word: "time", ru: "время", highlight: [0, 3] },
          { word: "kite", ru: "воздушный змей", highlight: [0, 3] },
          { word: "ride", ru: "ездить", highlight: [0, 3] }
        ]
      },
      {
        id: "oe", sound: "o_e", ipa: "/oʊ/",
        hint: "Магическая e: hop → hope",
        articulation: "Губы округлены, язык к заднему небу, глайд к /ʊ/.",
        words: [
          { word: "hop", ru: "прыжок", highlight: [0, 1] },
          { word: "hope", ru: "надежда", highlight: [0, 3] },
          { word: "bone", ru: "кость", highlight: [0, 3] },
          { word: "home", ru: "дом", highlight: [0, 3] },
          { word: "rope", ru: "веревка", highlight: [0, 3] },
          { word: "note", ru: "нота/заметка", highlight: [0, 3] }
        ]
      },
      {
        id: "ue", sound: "u_e", ipa: "/juː/",
        hint: "Долгий звук 'у'",
        articulation: "Язык высоко к переднему небу, губы расслаблены.",
        words: [
          { word: "cube", ru: "куб", highlight: [0, 3] },
          { word: "tube", ru: "труба", highlight: [0, 3] },
          { word: "mule", ru: "мул", highlight: [0, 3] },
          { word: "cute", ru: "милый", highlight: [0, 3] },
          { word: "fuse", ru: "плавкий предохранитель", highlight: [0, 3] },
          { word: "mute", ru: "немый", highlight: [0, 3] }
        ]
      },
      {
        id: "ee", sound: "ee", ipa: "/iː/",
        hint: "Двойная е: долгий звук",
        articulation: "Рот в широкой улыбке, язык высоко к переднему небу.",
        words: [
          { word: "see", ru: "видеть", highlight: [1, 2] },
          { word: "tree", ru: "дерево", highlight: [2, 3] },
          { word: "bee", ru: "пчёла", highlight: [1, 2] },
          { word: "feet", ru: "ноги", highlight: [1, 2] },
          { word: "green", ru: "зелёный", highlight: [2, 3] },
          { word: "sleep", ru: "спать", highlight: [2, 3] }
        ]
      },
      {
        id: "ea", sound: "ea", ipa: "/iː/ /e/",
        hint: "Читается как /iː/ или /e/",
        articulation: "Язык высоко к переднему небу, рот приоткрыт.",
        words: [
          { word: "sea", ru: "море", highlight: [1, 2] },
          { word: "read", ru: "читать", highlight: [1, 2] },
          { word: "team", ru: "команда", highlight: [1, 2] },
          { word: "bread", ru: "хлеб", highlight: [1, 2] },
          { word: "head", ru: "голова", highlight: [1, 2] },
          { word: "beach", ru: "пляж", highlight: [1, 2] }
        ]
      },
      {
        id: "ai", sound: "ai", ipa: "/eɪ/",
        hint: "Часто в середине слова",
        articulation: "Рот в улыбке, язык высоко, глайд к /ɪ/.",
        words: [
          { word: "rain", ru: "дождь", highlight: [1, 2] },
          { word: "train", ru: "поезд", highlight: [2, 3] },
          { word: "snail", ru: "улитка", highlight: [1, 2] },
          { word: "pail", ru: "ведро", highlight: [1, 2] },
          { word: "mail", ru: "почта", highlight: [1, 2] },
          { word: "tail", ru: "хвост", highlight: [1, 2] }
        ]
      },
      {
        id: "ay", sound: "ay", ipa: "/eɪ/",
        hint: "Часто в конце слова",
        articulation: "Рот в улыбке, язык высоко к переднему небу.",
        words: [
          { word: "day", ru: "день", highlight: [1, 2] },
          { word: "play", ru: "играть", highlight: [1, 2] },
          { word: "say", ru: "сказать", highlight: [1, 2] },
          { word: "stay", ru: "оставаться", highlight: [1, 2] },
          { word: "may", ru: "может", highlight: [1, 2] },
          { word: "today", ru: "сегодня", highlight: [4, 5] }
        ]
      },
      {
        id: "oa", sound: "oa", ipa: "/oʊ/",
        hint: "Долгий звук 'о'",
        articulation: "Губы округлены, язык к заднему небу.",
        words: [
          { word: "boat", ru: "лодка", highlight: [1, 2] },
          { word: "coat", ru: "пальто", highlight: [1, 2] },
          { word: "goat", ru: "коза", highlight: [1, 2] },
          { word: "road", ru: "дорога", highlight: [1, 2] },
          { word: "soap", ru: "мыло", highlight: [1, 2] },
          { word: "toast", ru: "тост", highlight: [1, 2] }
        ]
      },
      {
        id: "ow", sound: "ow", ipa: "/oʊ/ /aʊ/",
        hint: "Два возможных звука (slow / cow)",
        articulation: "Губы округлены, язык к заднему небу.",
        words: [
          { word: "slow", ru: "медленный", highlight: [1, 2] },
          { word: "snow", ru: "снег", highlight: [1, 2] },
          { word: "glow", ru: "свечение", highlight: [1, 2] },
          { word: "bow", ru: "лук/поклон", highlight: [1, 2] },
          { word: "grow", ru: "расти", highlight: [1, 2] },
          { word: "blow", ru: "дуть", highlight: [1, 2] }
        ]
      }
    ]
  },
  // ============================================================================
  // СТУПЕНЬ 5 — Гласные под влиянием R (ar, or, er, ir, ur)
  // ============================================================================
  {
    id: "stage5",
    title: "Ступень 5",
    subtitle: "ar, or, er, ir, ur",
    icon: "🅧",
    hint: "Гласная + R меняют звук. Читаем как один звук.",
    unlocked: false,
    phonics: [
      {
        id: "ar", sound: "ar", ipa: "/ɑːr/",
        hint: "Звук пирата: arrr!",
        articulation: "Рот открыт широко, язык низко, голос резонирует через нос.",
        words: [
          { word: "car", ru: "машина", highlight: [1, 2] },
          { word: "star", ru: "звезда", highlight: [2, 3] },
          { word: "farm", ru: "ферма", highlight: [1, 2] },
          { word: "park", ru: "парк", highlight: [1, 2] },
          { word: "dark", ru: "тёмный", highlight: [1, 2] },
          { word: "heart", ru: "сердце", highlight: [1, 2] }
        ]
      },
      {
        id: "or", sound: "or", ipa: "/ɔːr/",
        hint: "Звук в слове 'more'",
        articulation: "Губы округлены, язык к заднему небу, голос через нос.",
        words: [
          { word: "corn", ru: "кукуруза", highlight: [1, 2] },
          { word: "fork", ru: "вилка", highlight: [1, 2] },
          { word: "short", ru: "короткий", highlight: [1, 2] },
          { word: "morning", ru: "утро", highlight: [1, 2] },
          { word: "horse", ru: "лошадь", highlight: [1, 2] },
          { word: "storm", ru: "буря", highlight: [1, 2] }
        ]
      },
      {
        id: "er", sound: "er", ipa: "/ɜːr/",
        hint: "Тихий звук в конце слова",
        articulation: "Язык в нейтральном положении, кончик чуть приподнят.",
        words: [
          { word: "her", ru: "её", highlight: [1, 2] },
          { word: "teacher", ru: "учитель", highlight: [6, 7] },
          { word: "water", ru: "вода", highlight: [4, 5] },
          { word: "brother", ru: "брат", highlight: [5, 6] },
          { word: "paper", ru: "бумага", highlight: [5, 6] },
          { word: "river", ru: "река", highlight: [4, 5] }
        ]
      },
      {
        id: "ir", sound: "ir", ipa: "/ɜːr/",
        hint: "Так же, как 'er'",
        articulation: "Язык нейтрален, кончик чуть приподнят к альвеолам.",
        words: [
          { word: "bird", ru: "птица", highlight: [1, 2] },
          { word: "girl", ru: "девочка", highlight: [1, 2] },
          { word: "shirt", ru: "рубашка", highlight: [2, 3] },
          { word: "dirt", ru: "грязь", highlight: [1, 2] },
          { word: "third", ru: "третий", highlight: [1, 2] }
        ]
      },
      {
        id: "ur", sound: "ur", ipa: "/ɜːr/",
        hint: "Третий вариант того же звука",
        articulation: "Язык нейтрален, голос резонансен.",
        words: [
          { word: "burn", ru: "гореть", highlight: [1, 2] },
          { word: "turn", ru: "повернуть", highlight: [1, 2] },
          { word: "turtle", ru: "черепаха", highlight: [1, 2] },
          { word: "surf", ru: "серфинг", highlight: [1, 2] },
          { word: "hurt", ru: "ранить/боль", highlight: [1, 2] },
          { word: "curl", ru: "завивать", highlight: [1, 2] }
        ]
      }
    ]
  },
  // ============================================================================
  // СТУПЕНЬ 6 — Дифтонги и сложные буквосочетания
  // ============================================================================
  {
    id: "stage6",
    title: "Ступень 6",
    subtitle: "oi, oy, ou, ow, oo, igh, aw, au",
    icon: "🎯",
    hint: "Скользящие звуки и долгий/краткий oo.",
    unlocked: false,
    phonics: [
      {
        id: "oi", sound: "oi", ipa: "/ɔɪ/",
        hint: "Глаи́дкий переход звуков",
        articulation: "Начинаем с /ɔ/, плавно скользим к /ɪ/.",
        words: [
          { word: "coin", ru: "монета", highlight: [1, 2] },
          { word: "oil", ru: "нефть/масло", highlight: [0, 1] },
          { word: "soil", ru: "почва", highlight: [1, 2] },
          { word: "point", ru: "точка", highlight: [1, 2] },
          { word: "join", ru: "соединять", highlight: [1, 2] },
          { word: "noise", ru: "шум", highlight: [1, 2] }
        ]
      },
      {
        id: "oy", sound: "oy", ipa: "/ɔɪ/",
        hint: "Часто в конце слова",
        articulation: "Начинаем с /ɔ/, скользим к /ɪ/, конец слова.",
        words: [
          { word: "boy", ru: "мальчик", highlight: [1, 2] },
          { word: "toy", ru: "игрушка", highlight: [1, 2] },
          { word: "enjoy", ru: "наслаждаться", highlight: [4, 5] },
          { word: "annoy", ru: "раздражать", highlight: [3, 4] },
          { word: "joy", ru: "радость", highlight: [1, 2] },
          { word: "royal", ru: "королевский", highlight: [1, 2] }
        ]
      },
      {
        id: "ou", sound: "ou", ipa: "/aʊ/",
        hint: "Звук боли: ow!",
        articulation: "Начинаем с /a/, скользим к /ʊ/, рот открыт.",
        words: [
          { word: "out", ru: "снаружи", highlight: [0, 1] },
          { word: "house", ru: "дом", highlight: [1, 2] },
          { word: "mouse", ru: "мышь", highlight: [1, 2] },
          { word: "cloud", ru: "облако", highlight: [1, 2] },
          { word: "mouth", ru: "рот", highlight: [1, 2] },
          { word: "around", ru: "вокруг", highlight: [0, 1] }
        ]
      },
      {
        id: "ow", sound: "ow", ipa: "/aʊ/",
        hint: "Звук боли (как в cow)",
        articulation: "Начинаем с /a/, скользим к /ʊ/.",
        words: [
          { word: "cow", ru: "корова", highlight: [1, 2] },
          { word: "town", ru: "город", highlight: [1, 2] },
          { word: "down", ru: "вниз", highlight: [1, 2] },
          { word: "how", ru: "как", highlight: [1, 2] },
          { word: "now", ru: "сейчас", highlight: [1, 2] },
          { word: "bow", ru: "поклон", highlight: [1, 2] }
        ]
      },
      {
        id: "oo_long", sound: "oo", ipa: "/uː/",
        hint: "Долгий звук uu (как в moon)",
        articulation: "Губы трубочкой, язык к заднему небу.",
        words: [
          { word: "moon", ru: "луна", highlight: [1, 2] },
          { word: "soon", ru: "скоро", highlight: [1, 2] },
          { word: "spoon", ru: "ложка", highlight: [2, 3] },
          { word: "food", ru: "еда", highlight: [1, 2] },
          { word: "zoom", ru: "зум", highlight: [1, 2] }
        ]
      },
      {
        id: "oo_short", sound: "oo", ipa: "/ʊ/",
        hint: "Краткий звук uu (как в book)",
        articulation: "Губы слегка округлены, язык расслаблен.",
        words: [
          { word: "book", ru: "книга", highlight: [1, 2] },
          { word: "look", ru: "смотреть", highlight: [1, 2] },
          { word: "cook", ru: "готовить", highlight: [1, 2] },
          { word: "took", ru: "взял", highlight: [1, 2] },
          { word: "good", ru: "хороший", highlight: [1, 2] },
          { word: "foot", ru: "стопа", highlight: [1, 2] }
        ]
      },
      {
        id: "igh", sound: "igh", ipa: "/aɪ/",
        hint: "Три буквы — один долгий звук",
        articulation: "Рот открыт, язык к мягкому небу, глайд к /ɪ/.",
        words: [
          { word: "night", ru: "ночь", highlight: [0, 2] },
          { word: "light", ru: "свет", highlight: [0, 2] },
          { word: "high", ru: "высокий", highlight: [0, 2] },
          { word: "sight", ru: "вид", highlight: [0, 2] },
          { word: "flight", ru: "полёт", highlight: [0, 2] },
          { word: "bright", ru: "яркий", highlight: [1, 3] }
        ]
      },
      {
        id: "aw", sound: "aw", ipa: "/ɔː/",
        hint: "Звук long 'о'",
        articulation: "Рот открыт округло, язык низко и назад.",
        words: [
          { word: "saw", ru: "пила/видел", highlight: [0, 1] },
          { word: "law", ru: "закон", highlight: [0, 1] },
          { word: "paw", ru: "лапа", highlight: [0, 1] },
          { word: "claw", ru: "когти", highlight: [1, 2] },
          { word: "draw", ru: "рисовать", highlight: [1, 2] },
          { word: "yawn", ru: "зевать", highlight: [1, 2] }
        ]
      },
      {
        id: "au", sound: "au", ipa: "/ɔː/",
        hint: "Часто в середине слова",
        articulation: "Рот открыт округло, язык низко и назад.",
        words: [
          { word: "house", ru: "дом", highlight: [1, 2] },
          { word: "mouse", ru: "мышь", highlight: [1, 2] },
          { word: "cloud", ru: "облако", highlight: [1, 2] },
          { word: "around", ru: "вокруг", highlight: [0, 1] },
          { word: "sound", ru: "звук", highlight: [1, 2] },
          { word: "ground", ru: "земля", highlight: [1, 2] }
        ]
      }
    ]
  },
  // ============================================================================
  // СТУПЕНЬ 7 — Короткие предложения и мини-тексты (Decodable Sentences)
  // ============================================================================
  {
    id: "stage7",
    title: "Ступень 7",
    subtitle: "Чтение коротких предложений и мини-текстов",
    icon: "📚",
    hint: "Собираем предложения из изученных фониксов с подсветкой и переводом.",
    unlocked: false,
    sentences: [
      {
        id: "s7_1",
        text: "The cat sat on a mat.",
        ru: "Кот сел на коврик.",
        phonics: ["a", "t", "s", "m"],
        highlight: [
          { word: "cat", indices: [0, 2], phonics: "a" },
          { word: "sat", indices: [0, 2], phonics: "a" },
          { word: "mat", indices: [0, 2], phonics: "a" }
        ]
      },
      {
        id: "s7_2",
        text: "A big red hen.",
        ru: "Большая красная курица.",
        phonics: ["e", "h", "n"],
        highlight: [
          { word: "red", indices: [1, 2], phonics: "e" },
          { word: "hen", indices: [0, 2], phonics: "e" },
          { word: "big", indices: [1, 2], phonics: "i" }
        ]
      },
      {
        id: "s7_3",
        text: "The fish can swim.",
        ru: "Рыба может плавать.",
        phonics: ["sh", "i", "n"],
        highlight: [
          { word: "fish", indices: [0, 1], phonics: "sh" },
          { word: "swim", indices: [2, 3], phonics: "i" }
        ]
      },
      {
        id: "s7_4",
        text: "I like the cake.",
        ru: "Мне нравится торт.",
        phonics: ["ae", "i_e"],
        highlight: [
          { word: "like", indices: [0, 3], phonics: "i_e" },
          { word: "cake", indices: [0, 3], phonics: "a_e" }
        ]
      },
      {
        id: "s7_5",
        text: "Sheep on a ship.",
        ru: "Овцы на корабле.",
        phonics: ["sh", "ee"],
        highlight: [
          { word: "Sheep", indices: [0, 1], phonics: "sh" },
          { word: "ship", indices: [0, 1], phonics: "sh" },
          { word: "sheep", indices: [2, 3], phonics: "ee" }
        ]
      },
      {
        id: "s7_6",
        text: "The bird can turn.",
        ru: "Птица может повернуть.",
        phonics: ["ir", "ur"],
        highlight: [
          { word: "bird", indices: [1, 2], phonics: "ir" },
          { word: "turn", indices: [1, 2], phonics: "ur" }
        ]
      },
      {
        id: "s7_7",
        text: "Look at the moon.",
        ru: "Посмотри на луну.",
        phonics: ["oo_long"],
        highlight: [
          { word: "Look", indices: [1, 2], phonics: "oo_short" },
          { word: "moon", indices: [1, 2], phonics: "oo_long" }
        ]
      },
      {
        id: "s7_8",
        text: "A cow in the rain.",
        ru: "Корова под дождём.",
        phonics: ["ow", "ai"],
        highlight: [
          { word: "cow", indices: [1, 2], phonics: "ow" },
          { word: "rain", indices: [1, 2], phonics: "ai" }
        ]
      },
      {
        id: "s7_9",
        text: "The king has a ring.",
        ru: "У короля есть кольцо.",
        phonics: ["ng", "i"],
        highlight: [
          { word: "king", indices: [3, 4], phonics: "ng" },
          { word: "ring", indices: [3, 4], phonics: "ng" }
        ]
      },
      {
        id: "s7_10",
        text: "I can read a book.",
        ru: "Я могу читать книгу.",
        phonics: ["ea", "oo_short"],
        highlight: [
          { word: "read", indices: [1, 2], phonics: "ea" },
          { word: "book", indices: [1, 2], phonics: "oo_short" }
        ]
      }
    ]
  }
];

// ============================================================================
// МИНИМАЛЬНЫЕ ПАРЫ (Minimal Pairs) — контрастные пары для слухового дифференцирования
// ============================================================================
const MINIMAL_PAIRS = [
  { a: "ship", b: "sheep", ruA: "корабль", ruB: "овца", phonics: "sh/ee", type: "vowel" },
  { a: "bat", b: "bet", ruA: "бита/лягушка", ruB: "ставка", phonics: "a/e", type: "vowel" },
  { a: "cap", b: "cape", ruA: "кепка", ruB: "плащ", phonics: "a/a_e", type: "magic_e" },
  { a: "pin", b: "pine", ruA: "булавка", ruB: "сосна", phonics: "i/i_e", type: "magic_e" },
  { a: "hop", b: "hope", ruA: "прыжок", ruB: "надежда", phonics: "o/o_e", type: "magic_e" },
  { a: "sit", b: "seat", ruA: "сидеть", ruB: "сиденье", phonics: "i/ee", type: "vowel" },
  { a: "not", b: "note", ruA: "не", ruB: "заметка", phonics: "o/o_e", type: "magic_e" },
  { a: "cup", b: "cape", ruA: "чашка", ruB: "плащ", phonics: "ʊ/eɪ", type: "vowel" },
  { a: "thin", b: "this", ruA: "тонкий", ruB: "этот", phonics: "θ/ð", type: "consonant" },
  { a: "bath", b: "bathe", ruA: "ванна", ruB: "купать", phonics: "θ/ð", type: "consonant" },
  { a: "cot", b: "caught", ruA: "кровать для ребёнка", ruB: "поймал", phonics: "ɒ/ɔː", type: "vowel" },
  { a: "ship", b: "chip", ruA: "корабль", ruB: "чипс", phonics: "ʃ/tʃ", type: "consonant" },
  { a: "sheep", b: "ship", ruA: "овца", ruB: "корабль", phonics: "iː/ɪ", type: "vowel" },
  { a: "boat", b: "bought", ruA: "лодка", ruB: "купил", phonics: "oʊ/ɔː", type: "vowel" },
  { a: "light", b: "night", ruA: "свет", ruB: "ночь", phonics: "l/n", type: "consonant" },
  { a: "fan", b: "van", ruA: "вентилятор", ruB: "фургон", phonics: "f/v", type: "consonant" },
  { a: "ship", b: "sheep", ruA: "корабль", ruB: "овца", phonics: "ɪ/iː", type: "vowel" },
  { a: "full", b: "fool", ruA: "полный", ruB: "дурак", phonics: "ʊ/uː", type: "vowel" },
  { a: "live", b: "leave", ruA: "жить", ruB: "покидать", phonics: "ɪ/iː", type: "magic_e" },
  { a: "sit", b: "set", ruA: "сидеть", ruB: "ставить", phonics: "ɪ/e", type: "vowel" }
];

// ============================================================================
// СЛУЖЕБНЫЕ ФУНКЦИИ ДЛЯ РАБОТЫ С ДАННЫМИ
// ============================================================================

// Найти фоникс по id во всех ступенях
function findPhonicsById(pid) {
  for (const stage of PHONICS_DATA) {
    const p = stage.phonics.find(x => x.id === pid);
    if (p) return { stage, phonics: p };
  }
  return null;
}

// Получить все фониксы (плоский список) из разблокированных ступеней
function getAllPhonics(unlockedOnly = true) {
  const result = [];
  for (const stage of PHONICS_DATA) {
    if (unlockedOnly && !stage.unlocked) continue;
    for (const p of stage.phonics) {
      result.push({ ...p, stageId: stage.id });
    }
  }
  return result;
}

// Получить все слова для конструктора (blending)
function getBlendWords(unlockedOnly = true) {
  const words = [];
  for (const stage of PHONICS_DATA) {
    if (unlockedOnly && !stage.unlocked) continue;
    for (const p of stage.phonics) {
      for (const w of p.words) {
        words.push({ ...w, phonicsId: p.id, sound: p.sound, stageId: stage.id });
      }
    }
  }
  return words;
}

console.log("Phonics data loaded:", PHONICS_DATA.length, "stages");