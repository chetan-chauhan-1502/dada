/** Entry index of chaupai n in chalisa.json (two dohas come first). */
export const verseIdx = (n: number) => n + 1;

export const STORY = [
  { t: "Son of the Wind", text: "Tradition says Hanuman was born to Anjani and Kesari and is called Pavansut, the son of the wind god Vayu.", v: verseIdx(2), tag: "Chaupai 2" },
  { t: "The sun as a sweet fruit", text: "As a child he mistook the rising sun for a ripe fruit and leapt toward it. A story every child in India grows up with.", v: verseIdx(18), tag: "Chaupai 18" },
  { t: "Across the ocean", text: "Carrying Ram's ring, Hanuman crossed the sea to Lanka in search of Sita.", v: verseIdx(19), tag: "Chaupai 19" },
  { t: "Lanka in flames", text: "He showed himself to Sita in a tiny form, then grew to a fearsome size and set Lanka ablaze.", v: verseIdx(9), tag: "Chaupai 9" },
  { t: "The Sanjeevani herb", text: "When Lakshman fell in battle, Hanuman brought the life-giving herb from the Himalayas and Ram embraced him.", v: verseIdx(11), tag: "Chaupai 11" },
  { t: "Friend of kings", text: "His counsel united Sugriv with Ram and made Vibhishan king of Lanka.", v: verseIdx(16), tag: "Chaupai 16" },
  { t: "Guardian of the door", text: "Devotees imagine him standing at Ram's gate, where nobody enters without his permission.", v: verseIdx(21), tag: "Chaupai 21" },
];

export const NAMES = [
  ["अंजनेय", "Anjaneya", "Son of Anjani"], ["पवनपुत्र", "Pavanputra", "Son of the Wind"], ["बजरंगबली", "Bajrangbali", "One whose body is strong as a thunderbolt"],
  ["संकटमोचन", "Sankat Mochan", "Remover of troubles"], ["महावीर", "Mahavir", "The great hero"], ["रामदूत", "Ramdoot", "Messenger of Ram"],
  ["केसरीनंदन", "Kesarinandan", "Delight of Kesari"], ["हनुमान", "Hanuman", "Often explained as the one with a prominent jaw (hanu)"],
  ["रुद्रावतार", "Rudravatar", "Regarded as an incarnation of Rudra (Shiva)"], ["ज्ञान गुन सागर", "Gyan Gun Sagar", "Ocean of wisdom and virtue, from verse 1"],
  ["कपीस", "Kapis", "Lord of the vanaras, from verse 1"], ["सुमति के संगी", "Sumati ke Sangi", "Companion of good thinking, from verse 3"],
];

export const QUIZ = [
  { q: "Who composed the Hanuman Chalisa?", o: ["Valmiki", "Tulsidas", "Kabir", "Surdas"], a: 1 },
  { q: "How many chaupai verses does the Chalisa have?", o: ["12", "40", "108", "100"], a: 1 },
  { q: "Which herb did Hanuman bring for Lakshman?", o: ["Tulsi", "Sanjeevani", "Soma", "Aloe"], a: 1 },
  { q: "In which language was the Chalisa written?", o: ["Sanskrit", "Awadhi", "Tamil", "Persian"], a: 1 },
  { q: "What did young Hanuman mistake for a sweet fruit?", o: ["The moon", "The sun", "A mountain", "A star"], a: 1 },
];

export const FAQ = [
  { q: "What is the Hanuman Chalisa?", a: "A devotional hymn of 40 verses (chaupais) praising Hanuman, with two opening dohas and one closing doha. It is one of the most widely recited prayers in India." },
  { q: "Who wrote it?", a: "It is attributed to the poet-saint Tulsidas, who also wrote the Ramcharitmanas, and was composed in Awadhi around the sixteenth century." },
  { q: "When do people recite it?", a: "There is no single rule. Many devotees recite it on Tuesdays and Saturdays, in the morning or evening, and some recite it daily. Choose a time you can keep." },
  { q: "How long does it take?", a: "Most people finish in about six to ten minutes, depending on pace. Recite-along mode here gives you a steady rhythm." },
  { q: "Do I need to read Hindi?", a: "No. Use the globe menu to read in 10 scripts, including Roman letters, and keep the meaning open under each verse." },
  { q: "Why a mala of 108 beads?", a: "Counting repetitions on a string of 108 beads is a long-standing practice. The Practice section works as a digital mala." },
];
