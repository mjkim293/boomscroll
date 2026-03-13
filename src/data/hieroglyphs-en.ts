import type { HieroglyphLearnItem, HieroglyphQuizItem } from "./hieroglyphs";

export const hieroglyphLessonsEn: HieroglyphLearnItem[] = [
  { type: "hieroglyph", id: 1, mode: "learn", emoji: "𓂀", title: "Egyptian Alphabet Basics: Birds & Animals", glyphs: [
    { symbol: "𓅃", sound: "A (ah)", meaning: "Vulture — the sound of breathing" },
    { symbol: "𓅱", sound: "W/U (oo)", meaning: "Quail chick" },
    { symbol: "𓃀", sound: "B (buh)", meaning: "Foot — the 'b' sound" },
    { symbol: "𓇋", sound: "I/Y (ee)", meaning: "Reed — a wetland plant" },
  ], funFact: "Egyptian hieroglyphs have about 700 symbols, but only ~24 are used as single-sound 'alphabet' signs. The rest are 2-3 sound signs or 'determinatives' that indicate meaning." },
  { type: "hieroglyph", id: 2, mode: "learn", emoji: "𓊝", title: "Egyptian Alphabet: Body Parts", glyphs: [
    { symbol: "𓂋", sound: "R", meaning: "Mouth — the 'r' sound" },
    { symbol: "𓂝", sound: "ˤ (ayin)", meaning: "Arm — a deep throat sound" },
    { symbol: "𓄿", sound: "3 (aleph)", meaning: "Vulture — glottal stop" },
    { symbol: "𓂧", sound: "D", meaning: "Hand — the 'd' sound" },
  ], funFact: "Vowels weren't written in hieroglyphs! 'Cleopatra' would be written as just consonants: 'KLPTR.' The actual pronunciation of ancient Egyptian is forever a mystery." },
  { type: "hieroglyph", id: 3, mode: "learn", emoji: "𓋹", title: "Famous Hieroglyphic Symbols", glyphs: [
    { symbol: "𓋹", sound: "ankh", meaning: "Ankh — symbol of 'life,' possibly the prototype of the cross" },
    { symbol: "𓂀", sound: "wedjat", meaning: "Eye of Horus — protection and healing, origin of fractions" },
    { symbol: "𓆣", sound: "kheper", meaning: "Scarab (dung beetle) — 'to exist,' symbol of rebirth" },
    { symbol: "𓇳", sound: "Ra", meaning: "Sun — the sun god Ra, a circle with a dot" },
  ], funFact: "Each piece of the Eye of Horus (𓂀) represents a fraction: 1/2, 1/4, 1/8, 1/16, 1/32, 1/64. They sum to 63/64 — the missing 1/64 was said to be 'filled by magic.'" },
  { type: "hieroglyph", id: 4, mode: "learn", emoji: "𓊖", title: "Writing Numbers in Hieroglyphs", glyphs: [
    { symbol: "𓏺", sound: "1", meaning: "One stroke = 1" },
    { symbol: "𓎆", sound: "10", meaning: "Heel bone shape = 10" },
    { symbol: "𓍢", sound: "100", meaning: "Rope coil = 100" },
    { symbol: "𓆼", sound: "1,000", meaning: "Lotus = 1,000" },
  ], funFact: "Egyptians could express up to 1,000,000! The symbol for 1,000,000 is a god with raised arms 'Heh' (𓁨), also meaning 'infinity.' Used for pyramid construction calculations." },
  { type: "hieroglyph", id: 5, mode: "learn", emoji: "👑", title: "How Pharaoh Names Were Written", glyphs: [
    { symbol: "𓇓", sound: "nesu-bit", meaning: "'King of Upper and Lower Egypt' — pharaoh title" },
    { symbol: "𓉐", sound: "per-aa", meaning: "'Great house' = origin of 'Pharaoh'" },
    { symbol: "𓊹", sound: "netjer", meaning: "'God' — flag shape" },
    { symbol: "𓎟", sound: "neb", meaning: "'Lord/everything' — basket shape" },
  ], funFact: "Pharaoh names were written inside oval borders called 'cartouches.' These 'rope' borders symbolized 'eternal protection.' Napoleon's scholars used them as a key to deciphering the Rosetta Stone." },
];

export const hieroglyphQuizzesEn: HieroglyphQuizItem[] = [
  { type: "hieroglyphQuiz", id: 1, mode: "quiz", emoji: "𓂀", hieroglyphs: "𓇳 𓂋 𓂝", hint: "Sun + Mouth + Arm", question: "Which Egyptian god does this hieroglyph combination represent?", options: ["Osiris", "Ra", "Anubis", "Horus"], answerIndex: 1, explanation: "𓇳(Sun=Ra) + 𓂋(Mouth=R) + 𓂝(Arm=ˤ). This represents the sun god 'Ra,' Egypt's supreme deity believed to sail across the sky daily.", breakdown: [{ symbol: "𓇳", value: "Sun = Ra" }, { symbol: "𓂋", value: "Mouth = R (reinforcement)" }, { symbol: "𓂝", value: "Arm = determinative (god)" }] },
  { type: "hieroglyphQuiz", id: 2, mode: "quiz", emoji: "🐍", hieroglyphs: "𓆣 𓅃 𓂋", hint: "Scarab + Vulture + Mouth", question: "What does the word containing a scarab (𓆣) mean?", options: ["Death", "Birth/to exist", "War", "Food"], answerIndex: 1, explanation: "𓆣(Scarab) = 'kheper' = 'to exist, to become.' The dung beetle rolling dung resembled the sun rolling across the sky, making it a symbol of 'rebirth' and 'creation.'", breakdown: [{ symbol: "𓆣", value: "Scarab = kheper (to exist)" }, { symbol: "𓅃", value: "Vulture = A" }, { symbol: "𓂋", value: "Mouth = R (sound reinforcement)" }] },
  { type: "hieroglyphQuiz", id: 3, mode: "quiz", emoji: "💧", hieroglyphs: "𓈖 𓇋 𓂋 𓏺", hint: "Water ripple + Reed + Mouth + 1", question: "The water ripple (𓈖) represents the 'N' sound. What does this combination mean?", options: ["The Nile River", "Rain", "Lake", "Sea"], answerIndex: 0, explanation: "𓈖(N) + 𓇋(I) + 𓂋(R) = NIR, close to the ancient Egyptian name for the Nile. Egyptians called it 'Iteru' (river); 'Nile' comes from Greek.", breakdown: [{ symbol: "𓈖", value: "Water = N" }, { symbol: "𓇋", value: "Reed = I" }, { symbol: "𓂋", value: "Mouth = R" }, { symbol: "𓏺", value: "1 = determinative" }] },
  { type: "hieroglyphQuiz", id: 4, mode: "quiz", emoji: "🏛️", hieroglyphs: "𓉐 𓂋 𓂝 𓇳", hint: "House + Mouth + Arm + Sun", question: "This word starting with 'great house' (𓉐) is a title we all know. What is it?", options: ["Pyramid", "Pharaoh", "Mummy", "Sphinx"], answerIndex: 1, explanation: "𓉐(per=house) + 𓂝(aa=great) = Per-aa = 'Great House.' This is the origin of the English word 'Pharaoh!' Originally referring to the palace, it came to mean the king himself.", breakdown: [{ symbol: "𓉐", value: "House = per" }, { symbol: "𓂋", value: "Mouth = R (sound)" }, { symbol: "𓂝", value: "Arm = aa (great)" }, { symbol: "𓇳", value: "Sun = determinative (royal)" }] },
  { type: "hieroglyphQuiz", id: 5, mode: "quiz", emoji: "🐱", hieroglyphs: "𓅓 𓇋 𓅱", hint: "Owl + Reed + Quail", question: "The owl (𓅓) represents 'M.' M + I + W = ?", options: ["Cat (miu)", "Owl", "Mouse", "Lion"], answerIndex: 0, explanation: "M(𓅓) + I(𓇋) + W(𓅱) = MIW = 'miu,' cat! The Egyptian word for cat mimicked its actual meow. Cats were sacred as incarnations of the goddess Bastet.", breakdown: [{ symbol: "𓅓", value: "Owl = M" }, { symbol: "𓇋", value: "Reed = I" }, { symbol: "𓅱", value: "Quail = W" }] },
  { type: "hieroglyphQuiz", id: 6, mode: "quiz", emoji: "𓋹", hieroglyphs: "𓋹 𓈖 𓂧", hint: "Ankh + Water ripple + Hand", question: "Starting with the life symbol ankh (𓋹), what does this combination mean?", options: ["Death", "Eternal life", "Mirror", "Gift"], answerIndex: 1, explanation: "𓋹(ankh=life) + 𓈖(N) + 𓂧(D) = ANKHND, meaning 'to live eternally.' The ankh was Egypt's most powerful amulet — many wall paintings show gods pressing the ankh to pharaohs' noses to give 'the breath of life.'", breakdown: [{ symbol: "𓋹", value: "Ankh = ankh (life)" }, { symbol: "𓈖", value: "Water = N" }, { symbol: "𓂧", value: "Hand = D (eternity)" }] },
  { type: "hieroglyphQuiz", id: 7, mode: "quiz", emoji: "📐", hieroglyphs: "𓍢 𓎆 𓎆 𓏺 𓏺 𓏺", hint: "A combination of number symbols", question: "What do these number hieroglyphs add up to?", options: ["23", "123", "213", "321"], answerIndex: 1, explanation: "𓍢(100) + 𓎆𓎆(10×2=20) + 𓏺𓏺𓏺(1×3=3) = 123. Egyptian numbers used base-10, repeating each symbol to represent quantities.", breakdown: [{ symbol: "𓍢", value: "Rope = 100" }, { symbol: "𓎆𓎆", value: "Heels ×2 = 20" }, { symbol: "𓏺𓏺𓏺", value: "Strokes ×3 = 3" }] },
  { type: "hieroglyphQuiz", id: 8, mode: "quiz", emoji: "☀️", hieroglyphs: "𓇋 𓏏 𓈖", hint: "Reed + Bread + Water ripple", question: "Reed(I) + Bread(T) + Water(N) = ITN. This is what Akhenaten worshipped?", options: ["Moon", "Aten (the sun disk)", "Star", "Fire"], answerIndex: 1, explanation: "ITN = Aten, the sun disk. Pharaoh Akhenaten abolished all gods and worshipped only Aten — humanity's first attempt at monotheism. His son was Tutankhamun (renamed from Tutankhaten).", breakdown: [{ symbol: "𓇋", value: "Reed = I" }, { symbol: "𓏏", value: "Bread = T" }, { symbol: "𓈖", value: "Water = N" }] },
];
