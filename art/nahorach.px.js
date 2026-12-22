// Pixelová grafika hry Na horách. Build: viz art/build.sh
pal({
  k: "#1b1f3b",
  w: "#ffffff", W: "#cfe3f5", s: "#8fc4f0", b: "#3b6fc4", B: "#24427a",
  r: "#e2504c", R: "#a3323c", o: "#ff7a3d", O: "#c44f1b",
  y: "#ffd23f", Y: "#e09a1f", c: "#fff3d6",
  g: "#4fa35a", G: "#2c6b48",
  T: "#c98f5a", n: "#8a5a3c", N: "#5c3a28",
  p: "#f2c19c", P: "#d99a78",
  l: "#c7ccd9", L: "#8b93a8", d: "#4a5068",
  m: "#e86aa6", M: "#a83a6f", v: "#7b5bd6",
})
ramps("kBbsWw", "kRr", "kOoy", "kYyc", "kGg", "kNnT", "kPp", "kdLlw", "kMm")

// vzdálený hřeben sdílí obě pozadí
const HREBEN = [
  // vzdálený hřeben
  poly([0, 46, 14, 30, 24, 40, 40, 14, 52, 32, 62, 24, 78, 44, 96, 20, 110, 38, 124, 28, 140, 44, 150, 36, 160, 46, 160, 90, 0, 90], "s"),
  poly([40, 14, 52, 32, 48, 90, 40, 90], "b"), poly([96, 20, 110, 38, 106, 90, 96, 90], "b"),
  poly([14, 30, 24, 40, 20, 90, 14, 90], "b"), poly([124, 28, 140, 44, 134, 90, 124, 90], "b"),
  poly([62, 24, 78, 44, 72, 90, 62, 90], "b"),
  // sněhové čepice
  poly([40, 14, 33, 26, 37, 24, 40, 28, 44, 23, 47, 25], "w"),
  poly([96, 20, 90, 30, 94, 28, 97, 32, 100, 27, 103, 29], "w"),
  poly([14, 30, 10, 36, 14, 35, 17, 34], "w"), poly([62, 24, 58, 30, 62, 29, 65, 28], "w"),
  poly([124, 28, 120, 34, 124, 33, 127, 32], "w"),
]

// Obrázek na kartu: kreslí se do 22×22, obrys přidá 1 px → 24×24.
const S = (name, ...items) => sprite(name, { w: 22, h: 22, outline: "k" }, ...items)

// ───────── pití a jídlo ─────────
S("pivo",
  rect(5, 7, 10, 13, "y"), rect(12, 7, 3, 13, "Y"), hline(5, 19, 10, "Y"),
  rect(15, 9, 4, 2, "l"), rect(17, 9, 2, 8, "l"), rect(15, 15, 4, 2, "l"),
  rect(4, 4, 12, 4, "c"), circ(6, 4, 2, "c"), circ(10, 3, 2, "c"), circ(14, 4, 2, "c"),
  rect(5, 8, 2, 3, "c"), vline(7, 11, 7, "c"), px(5, 3, "w"), px(9, 2, "w"))

S("panak",
  poly([6, 8, 16, 8, 15, 20, 7, 20], "l"), poly([7, 11, 15, 11, 14, 19, 8, 19], "m"),
  vline(13, 12, 7, "M"), hline(8, 19, 6, "M"), vline(8, 12, 5, "w"), hline(7, 8, 9, "w"),
  circ(17, 5, 2, "r"), px(16, 4, "w"), line(17, 3, 19, 0, "G"))

S("piva",
  rect(2, 9, 7, 11, "y"), rect(7, 9, 2, 11, "Y"), rect(1, 6, 9, 4, "c"), circ(3, 6, 1, "c"), circ(7, 5, 1, "c"),
  rect(0, 11, 2, 2, "l"), rect(0, 11, 1, 6, "l"), rect(0, 16, 2, 2, "l"),
  rect(13, 9, 7, 11, "y"), rect(18, 9, 2, 11, "Y"), rect(12, 6, 9, 4, "c"), circ(14, 5, 1, "c"), circ(18, 6, 1, "c"),
  rect(20, 11, 2, 2, "l"), rect(21, 11, 1, 6, "l"), rect(20, 16, 2, 2, "l"),
  vline(3, 12, 6, "c"), vline(14, 12, 6, "c"),
  px(10, 2, "y"), px(11, 1, "y"), px(11, 3, "y"), px(12, 2, "y"), px(11, 2, "w"))

S("koktejl",
  poly([5, 7, 17, 7, 15, 19, 7, 19], "m"), poly([13, 8, 16, 8, 14, 19, 12, 19], "M"),
  rect(8, 19, 6, 1, "l"), rect(6, 20, 10, 1, "l"),
  rect(5, 5, 12, 3, "w"), circ(8, 4, 2, "w"), circ(12, 3, 2, "w"), circ(15, 5, 1, "w"), hline(6, 7, 10, "W"),
  circ(11, 1, 1, "r"), line(16, 0, 14, 6, "g"), vline(7, 9, 6, "w"))

S("hrnek",
  rect(4, 9, 11, 11, "r"), rect(12, 9, 3, 11, "R"), rect(4, 13, 11, 2, "w"), rect(12, 13, 3, 2, "W"),
  rect(15, 11, 4, 2, "r"), rect(17, 11, 2, 7, "r"), rect(15, 16, 4, 2, "r"),
  hline(5, 9, 9, "N"),
  px(7, 6, "W"), px(8, 5, "W"), px(7, 4, "W"), px(8, 3, "W"), px(7, 2, "W"),
  px(11, 6, "W"), px(12, 5, "W"), px(11, 4, "W"), px(12, 3, "W"))

S("polivka",
  poly([2, 12, 20, 12, 17, 20, 5, 20], "b"), poly([14, 12, 20, 12, 17, 20, 13, 20], "B"),
  rect(1, 10, 20, 2, "s"), rect(3, 9, 16, 2, "c"), px(6, 9, "g"), px(10, 10, "g"), px(14, 9, "o"), px(8, 10, "o"),
  line(16, 3, 13, 9, "l"), circ(17, 3, 1, "l"),
  px(6, 6, "W"), px(7, 5, "W"), px(6, 4, "W"), px(7, 3, "W"), px(10, 6, "W"), px(11, 5, "W"), px(10, 4, "W"))

S("parek",
  ellipse(11, 14, 9, 4, "T"), hline(4, 17, 14, "n"), hline(6, 18, 10, "n"),
  line(2, 11, 19, 11, "r", 4), hline(3, 13, 16, "R"),
  px(4, 10, "y"), px(5, 11, "y"), px(6, 10, "y"), px(7, 11, "y"), px(8, 10, "y"), px(9, 11, "y"), px(10, 10, "y"),
  px(11, 11, "y"), px(12, 10, "y"), px(13, 11, "y"), px(14, 10, "y"), px(15, 11, "y"), px(16, 10, "y"), px(17, 11, "y"))

S("knedliky",
  ellipse(11, 16, 10, 4, "l"), ellipse(11, 15, 9, 3, "w"),
  circ(6, 13, 3, "c"), circ(15, 13, 3, "c"), circ(11, 9, 3, "c"),
  rect(5, 10, 3, 2, "v"), px(7, 12, "v"), rect(14, 10, 3, 2, "v"), px(14, 12, "v"), rect(10, 6, 3, 2, "v"), px(12, 8, "v"), px(9, 8, "v"),
  px(11, 11, "w"), px(8, 15, "v"), px(13, 16, "v"), px(17, 15, "B"), px(4, 15, "B"))

S("rohlik",
  ellipse(11, 11, 10, 6, "T"), ellipse(11, 17, 6, 4, "_"), ellipse(11, 9, 6, 2, "y"),
  line(6, 6, 5, 14, "n"), line(11, 5, 11, 12, "n"), line(16, 6, 17, 14, "n"),
  px(2, 13, "n"), px(1, 12, "n"), px(20, 13, "n"), px(21, 12, "n"))

S("penize",
  rect(1, 5, 17, 10, "g"), box(2, 6, 15, 8, "G"), circ(9, 10, 2, "G"), px(9, 10, "g"),
  circ(16, 16, 4, "y"), ring(16, 16, 4, "Y"), vline(16, 14, 5, "Y"),
  circ(8, 18, 3, "y"), ring(8, 18, 3, "Y"), px(8, 18, "Y"))

S("permice",
  line(11, 0, 11, 4, "b", 2),
  rect(3, 4, 16, 16, "o"), rect(3, 7, 16, 3, "w"), rect(9, 5, 4, 1, "O"),
  poly([6, 17, 10, 11, 12, 14, 14, 12, 17, 17], "w"), hline(5, 18, 12, "O"))

// ───────── sport a hory ─────────
S("lyze",
  line(4, 3, 16, 20, "r", 2), line(18, 3, 6, 20, "b", 2),
  px(4, 2, "r"), px(3, 1, "r"), px(18, 2, "b"), px(19, 1, "b"),
  rect(9, 10, 4, 3, "d"), px(10, 11, "l"), px(11, 11, "l"))

S("snowboard",
  line(5, 17, 16, 5, "o", 6), line(6, 15, 14, 6, "y", 1), line(8, 18, 18, 7, "O", 1),
  line(6, 12, 9, 15, "d", 2), line(11, 7, 14, 10, "d", 2))

S("bezky",
  line(8, 10, 5, 16, "l"), line(15, 10, 18, 16, "l"),
  hline(1, 19, 15, "r"), hline(6, 21, 16, "r"),
  line(10, 13, 7, 18, "d", 2), line(12, 13, 15, 20, "d", 2),
  rect(8, 7, 6, 7, "b"), rect(12, 7, 2, 7, "B"), hline(8, 9, 6, "w"),
  circ(11, 4, 2, "p"), rect(9, 1, 5, 2, "r"), px(11, 0, "w"), px(12, 4, "k"))

S("lanovka",
  hline(0, 1, 22, "d"), rect(10, 1, 2, 5, "d"), rect(8, 0, 6, 2, "L"),
  rect(4, 6, 14, 13, "r"), rect(4, 16, 14, 3, "R"), px(4, 6, "_"), px(17, 6, "_"), px(4, 18, "_"), px(17, 18, "_"),
  rect(6, 8, 10, 6, "s"), vline(11, 8, 6, "r"), line(7, 12, 9, 9, "w"), line(13, 12, 14, 10, "w"),
  hline(4, 15, 14, "w"))

S("sane",
  rect(2, 8, 16, 2, "T"), hline(2, 10, 16, "n"), vline(6, 8, 2, "n"), vline(10, 8, 2, "n"), vline(14, 8, 2, "n"),
  rect(4, 11, 2, 6, "n"), rect(14, 11, 2, 6, "n"),
  rect(1, 17, 18, 2, "N"), line(19, 17, 21, 13, "N", 2),
  line(20, 12, 15, 6, "r"), px(14, 5, "r"))

S("snehulak",
  line(15, 13, 20, 8, "n"), px(19, 7, "n"), px(21, 9, "n"),
  circ(10, 16, 5, "w"), circ(10, 8, 4, "w"),
  hline(7, 20, 7, "W"), px(14, 18, "W"), px(15, 17, "W"), px(13, 10, "W"),
  rect(7, 0, 7, 4, "d"), hline(5, 4, 11, "d"), hline(7, 3, 7, "r"),
  px(8, 7, "k"), px(11, 7, "k"), hline(10, 9, 4, "o"),
  rect(6, 11, 9, 2, "r"), rect(6, 13, 2, 3, "r"), px(10, 15, "d"), px(10, 18, "d"))

S("rukavice",
  rect(5, 6, 10, 11, "r"), circ(9, 6, 4, "r"), circ(10, 6, 4, "r"), rect(14, 9, 4, 5, "r"), circ(16, 9, 1, "r"),
  rect(12, 6, 3, 11, "R"), vline(17, 9, 5, "R"),
  rect(5, 17, 10, 4, "w"), vline(7, 17, 4, "W"), vline(10, 17, 4, "W"), vline(13, 17, 4, "W"),
  px(9, 8, "w"), px(8, 9, "w"), px(9, 9, "w"), px(10, 9, "w"), px(9, 10, "w"), px(7, 7, "w"), px(11, 11, "w"), px(7, 11, "w"), px(11, 7, "w"))

S("sala",
  ellipse(11, 6, 7, 4, "g"), ellipse(11, 5, 4, 2, "_"), hline(6, 9, 10, "G"),
  rect(5, 8, 5, 11, "g"), rect(11, 8, 4, 8, "G"),
  hline(5, 12, 5, "w"), hline(5, 15, 5, "w"), hline(11, 12, 4, "W"),
  px(5, 19, "g"), px(7, 19, "g"), px(9, 19, "g"), px(5, 20, "g"), px(7, 20, "g"), px(9, 20, "g"),
  px(11, 16, "G"), px(13, 16, "G"), px(14, 16, "G"))

S("bota",
  rect(5, 2, 7, 12, "n"), rect(5, 11, 14, 7, "n"), circ(17, 14, 3, "n"), rect(5, 2, 7, 2, "T"),
  hline(5, 17, 15, "N"), rect(4, 18, 17, 2, "d"),
  px(11, 6, "w"), px(12, 7, "w"), px(11, 8, "w"), px(12, 9, "w"), px(11, 10, "w"), px(13, 11, "w"), px(14, 12, "w"),
  line(13, 5, 17, 7, "w"), line(13, 6, 15, 9, "w"))

S("hora",
  circ(17, 4, 2, "y"),
  poly([0, 21, 9, 3, 15, 13, 17, 10, 22, 21], "b"), poly([9, 3, 15, 13, 12, 21, 9, 21], "B"),
  poly([9, 2, 5, 10, 7, 9, 9, 11, 11, 8, 13, 10], "w"), px(9, 2, "w"), px(8, 4, "w"),
  poly([17, 10, 15, 13, 17, 12, 19, 14], "w"),
  rect(0, 19, 22, 3, "w"), hline(3, 19, 6, "W"), hline(14, 20, 5, "W"))

S("slunce",
  line(11, 0, 11, 21, "o"), line(0, 11, 21, 11, "o"), line(3, 3, 18, 18, "o"), line(18, 3, 3, 18, "o"),
  circ(11, 11, 7, "_"), circ(11, 11, 6, "y"), circ(9, 9, 2, "c"), px(13, 14, "Y"), px(14, 13, "Y"), px(12, 15, "Y"))

S("mesic",
  circ(10, 11, 8, "y"), circ(14, 8, 7, "_"), px(4, 13, "Y"), px(5, 15, "Y"), px(7, 17, "Y"), px(9, 18, "Y"),
  px(16, 5, "w"), px(15, 5, "w"), px(17, 5, "w"), px(16, 4, "w"), px(16, 6, "w"), px(19, 12, "w"), px(13, 2, "w"))

S("snezi",
  circ(6, 8, 4, "w"), circ(12, 6, 5, "w"), circ(17, 9, 3, "w"), rect(4, 8, 15, 5, "w"),
  hline(4, 12, 15, "W"), hline(8, 11, 9, "W"),
  px(5, 16, "s"), px(4, 16, "s"), px(6, 16, "s"), px(5, 15, "s"), px(5, 17, "s"),
  px(11, 18, "s"), px(10, 18, "s"), px(12, 18, "s"), px(11, 17, "s"), px(11, 19, "s"),
  px(17, 16, "s"), px(16, 16, "s"), px(18, 16, "s"), px(17, 15, "s"), px(17, 17, "s"))

S("mlha",
  line(4, 4, 15, 4, "l", 3), line(8, 9, 19, 9, "w", 3), line(2, 14, 12, 14, "l", 3), line(9, 19, 18, 19, "w", 3),
  px(17, 4, "l"), px(4, 9, "w"), px(15, 14, "l"))

S("ohen",
  poly([11, 0, 15, 7, 18, 6, 18, 15, 15, 21, 7, 21, 4, 15, 5, 8, 8, 10], "o"),
  poly([11, 8, 14, 13, 15, 12, 15, 17, 13, 21, 9, 21, 7, 17, 8, 13], "y"),
  poly([11, 15, 13, 18, 12, 21, 10, 21, 9, 18], "c"), px(5, 4, "o"), px(17, 2, "o"))

S("budik",
  circ(5, 4, 3, "y"), circ(17, 4, 3, "y"), rect(10, 1, 2, 3, "d"),
  line(5, 19, 3, 21, "d", 1), line(17, 19, 19, 21, "d", 1),
  circ(11, 12, 8, "r"), circ(11, 12, 6, "w"), px(15, 16, "W"), px(14, 17, "W"), px(16, 15, "W"),
  vline(11, 8, 5, "k"), hline(11, 12, 4, "k"), px(11, 7, "d"), px(11, 17, "d"), px(6, 12, "d"), px(16, 12, "d"))

S("sprcha",
  rect(16, 1, 2, 20, "l"), rect(8, 1, 9, 2, "l"), rect(8, 3, 2, 2, "l"), vline(17, 1, 20, "L"),
  rect(4, 5, 10, 2, "L"), rect(3, 7, 12, 2, "l"),
  px(4, 11, "s"), px(4, 12, "s"), px(7, 13, "s"), px(7, 14, "s"), px(10, 11, "s"), px(10, 12, "s"), px(13, 13, "s"), px(13, 14, "s"),
  px(5, 16, "s"), px(5, 17, "s"), px(9, 17, "s"), px(9, 18, "s"), px(12, 16, "s"), px(12, 17, "s"), px(7, 20, "s"), px(11, 20, "s"))

S("prasky",
  line(5, 12, 9, 8, "r", 6), line(10, 7, 14, 3, "w", 6), line(6, 14, 11, 9, "R", 1), line(12, 8, 16, 4, "W", 1),
  px(4, 9, "w"), px(5, 8, "w"),
  circ(15, 16, 4, "y"), line(13, 18, 17, 14, "Y"), px(13, 14, "c"))

S("fixa",
  line(6, 14, 14, 6, "d", 4), line(15, 5, 18, 2, "b", 4), line(7, 12, 13, 6, "L", 1),
  px(4, 16, "l"), px(3, 17, "r"), px(4, 17, "l"), px(3, 16, "l"),
  px(2, 19, "r"), px(3, 20, "r"), px(4, 19, "r"), px(5, 20, "r"), px(6, 19, "r"), px(7, 20, "r"), px(8, 19, "r"), px(9, 20, "r"), px(10, 19, "r"), px(11, 20, "r"), px(12, 19, "r"))

S("fotak",
  rect(1, 7, 20, 13, "d"), rect(7, 4, 8, 3, "d"), rect(1, 7, 20, 2, "L"), rect(2, 5, 4, 2, "r"),
  circ(11, 14, 5, "l"), circ(11, 14, 3, "b"), px(10, 13, "w"), px(12, 15, "s"),
  rect(16, 10, 3, 2, "y"), px(8, 5, "L"), px(13, 5, "L"))

S("kytara",
  line(13, 9, 19, 3, "n", 2), rect(18, 0, 4, 4, "N"), px(17, 1, "l"), px(21, 4, "l"),
  circ(7, 15, 6, "T"), circ(12, 10, 4, "T"), circ(8, 14, 2, "N"), line(3, 19, 10, 20, "n"), px(2, 17, "n"), px(12, 18, "n"),
  line(9, 13, 18, 4, "c"), rect(4, 16, 3, 1, "N"))

S("karty",
  rect(2, 3, 11, 15, "w"), rect(9, 6, 11, 15, "w"), vline(9, 6, 13, "l"), hline(9, 6, 4, "l"),
  px(4, 5, "r"), px(6, 5, "r"), rect(4, 6, 3, 1, "r"), px(5, 7, "r"),
  px(14, 11, "r"), px(16, 11, "r"), rect(13, 12, 5, 2, "r"), rect(14, 14, 3, 1, "r"), px(15, 15, "r"),
  px(11, 8, "r"), px(18, 19, "r"), hline(4, 9, 3, "l"), hline(4, 11, 3, "l"))

S("sazka",
  rect(0, 8, 6, 8, "b"), rect(16, 8, 6, 8, "r"), vline(5, 8, 8, "w"), vline(16, 8, 8, "w"),
  rect(6, 9, 10, 6, "p"), rect(8, 8, 5, 1, "p"), hline(6, 14, 10, "P"),
  vline(9, 10, 3, "P"), vline(11, 10, 3, "P"), vline(13, 10, 3, "P"), px(12, 7, "p"), px(13, 8, "P"),
  px(10, 3, "y"), px(11, 2, "y"), px(11, 4, "y"), px(12, 3, "y"), px(5, 4, "y"), px(17, 4, "y"))

S("sadra",
  line(3, 0, 9, 8, "l", 2), line(18, 0, 14, 8, "l", 2),
  rect(0, 9, 4, 8, "b"), vline(3, 9, 8, "B"),
  rect(4, 9, 13, 7, "w"), hline(4, 15, 13, "W"), hline(4, 9, 13, "W"), vline(16, 9, 7, "l"),
  rect(17, 10, 4, 5, "p"), hline(18, 11, 3, "P"), hline(18, 13, 3, "P"), px(17, 9, "p"),
  hline(6, 11, 3, "b"), px(7, 12, "b"), px(8, 13, "b"),
  px(11, 11, "r"), px(13, 11, "r"), rect(11, 12, 3, 1, "r"), px(12, 13, "r"))

S("rentgen",
  rect(1, 0, 20, 22, "B"), box(1, 0, 20, 22, "d"),
  line(10, 2, 10, 7, "W", 3), circ(10, 2, 2, "W"),
  line(12, 14, 13, 19, "W", 3), circ(13, 19, 2, "W"),
  px(8, 9, "w"), px(12, 9, "w"), px(13, 10, "w"), px(7, 11, "w"), px(10, 11, "w"), px(11, 11, "w"), px(15, 11, "w"), px(9, 12, "w"), px(14, 13, "w"), px(6, 13, "w"),
  px(16, 3, "r"), px(17, 2, "r"), px(17, 4, "r"), px(18, 3, "r"))

S("bum",
  poly([11, 0, 13, 6, 19, 2, 16, 8, 22, 11, 16, 13, 20, 20, 13, 16, 11, 22, 8, 16, 2, 20, 6, 13, 0, 10, 6, 8, 3, 2, 9, 6], "o"),
  poly([11, 4, 13, 8, 16, 6, 15, 10, 18, 11, 15, 13, 16, 16, 13, 14, 11, 18, 9, 14, 6, 16, 7, 12, 4, 10, 8, 9, 6, 5, 10, 8], "y"),
  circ(11, 11, 2, "w"))

S("zachranka",
  box(8, 2, 6, 4, "d"), rect(2, 5, 18, 15, "r"), rect(2, 17, 18, 3, "R"), vline(19, 5, 15, "R"),
  rect(9, 7, 4, 10, "w"), rect(6, 10, 10, 4, "w"), px(3, 6, "w"), px(4, 6, "w"), px(3, 7, "w"))

S("auto",
  rect(5, 2, 13, 1, "b"), rect(4, 3, 15, 1, "y"), px(6, 4, "d"), px(16, 4, "d"),
  poly([4, 11, 7, 5, 16, 5, 19, 11], "r"), rect(0, 11, 22, 7, "r"), rect(0, 15, 22, 3, "R"),
  poly([6, 10, 8, 6, 11, 6, 11, 10], "s"), rect(12, 6, 4, 4, "s"), px(16, 9, "s"), px(16, 8, "s"),
  px(21, 12, "y"), px(0, 12, "o"), hline(9, 13, 2, "k"),
  circ(5, 18, 3, "d"), px(5, 18, "l"), circ(16, 18, 3, "d"), px(16, 18, "l"))

S("houba",
  rect(2, 9, 15, 3, "g"), rect(2, 12, 15, 8, "y"), hline(2, 11, 15, "G"), hline(2, 19, 15, "Y"), vline(16, 12, 8, "Y"),
  px(5, 14, "Y"), px(9, 16, "Y"), px(12, 13, "Y"), px(6, 17, "Y"), px(13, 17, "Y"),
  circ(17, 5, 3, "s"), px(16, 4, "w"), circ(11, 4, 2, "s"), px(10, 3, "w"), circ(20, 11, 1, "s"), px(7, 6, "s"), px(6, 2, "s"))

S("spanek",
  rect(3, 6, 8, 11, "b"), rect(3, 13, 14, 5, "b"), circ(15, 15, 2, "b"), rect(3, 6, 8, 2, "s"),
  rect(8, 8, 3, 9, "B"), hline(3, 17, 15, "B"), rect(2, 18, 17, 2, "d"),
  hline(4, 10, 6, "l"), hline(4, 13, 6, "l"), px(10, 10, "y"), px(10, 13, "y"),
  text(13, 1, "Z", "w"), text(18, 6, "Z", "w"))

S("koruna",
  poly([2, 13, 2, 4, 7, 10, 11, 2, 15, 10, 20, 4, 20, 13], "y"), rect(2, 12, 18, 7, "y"),
  rect(2, 16, 18, 3, "Y"), vline(19, 6, 13, "Y"), px(11, 2, "c"), px(3, 6, "c"),
  px(2, 3, "r"), px(11, 1, "r"), px(19, 3, "r"),
  rect(10, 13, 2, 2, "r"), rect(5, 13, 2, 2, "b"), rect(15, 13, 2, 2, "g"), hline(3, 17, 16, "O"))

S("kost",
  line(6, 15, 15, 6, "w", 3), circ(4, 14, 2, "w"), circ(7, 17, 2, "w"), circ(14, 4, 2, "w"), circ(17, 7, 2, "w"),
  line(7, 16, 16, 7, "W"), px(8, 18, "W"), px(18, 8, "W"),
  px(10, 9, "k"), px(11, 10, "k"), px(10, 11, "k"), px(11, 12, "k"), px(13, 13, "y"), px(8, 7, "y"), px(14, 14, "y"), px(7, 6, "y"))

S("skolka",
  ...[[3, "y", "r"], [10, "r", "g"], [17, "s", "o"]].flatMap(([x, h, c], i) => [
    circ(x + 1, 7 + (i % 2), 2, h), px(x + 1, 8 + (i % 2), "p"), px(x + 2, 8 + (i % 2), "p"),
    rect(x - 1, 10 + (i % 2), 4, 6, c), rect(x - 1, 16 + (i % 2), 2, 2, "d"), rect(x + 1, 16 + (i % 2), 2, 2, "d"),
    hline(x - 2, 18 + (i % 2), 6, "b"),
  ]),
  hline(4, 12, 14, "T"))

S("rozcestnik",
  rect(10, 2, 2, 19, "n"), vline(11, 2, 19, "N"), rect(9, 1, 4, 1, "w"), rect(7, 20, 8, 2, "w"), hline(5, 21, 12, "W"),
  poly([2, 3, 16, 3, 19, 6, 16, 9, 2, 9], "y"), hline(2, 8, 15, "Y"), text(4, 4, "2KM", "k"),
  poly([20, 11, 7, 11, 4, 14, 7, 17, 20, 17], "T"), hline(7, 16, 13, "n"), hline(8, 13, 9, "N"), hline(8, 14, 6, "N"))

// ───────── nemocnice ─────────
S("telefon",
  rect(5, 1, 12, 20, "d"), rect(6, 3, 10, 15, "s"), rect(10, 19, 2, 1, "l"),
  rect(7, 5, 6, 3, "w"), px(7, 8, "w"), rect(10, 10, 5, 3, "g"), px(14, 13, "g"), rect(7, 15, 4, 2, "w"))

S("kapacka",
  rect(8, 1, 2, 19, "l"), vline(9, 1, 19, "L"), hline(4, 20, 10, "d"), hline(3, 21, 12, "d"),
  hline(8, 1, 8, "l"), vline(15, 1, 3, "l"),
  rect(12, 4, 7, 9, "w"), rect(13, 8, 5, 4, "s"), hline(13, 8, 5, "b"), vline(18, 5, 8, "W"),
  vline(15, 13, 5, "W"), px(15, 19, "s"), px(14, 18, "W"))

S("postel",
  rect(1, 5, 2, 14, "n"), vline(2, 5, 14, "N"), rect(19, 9, 2, 10, "n"), vline(20, 9, 10, "N"),
  rect(3, 12, 16, 3, "w"), hline(3, 14, 16, "W"), hline(3, 15, 16, "L"),
  rect(3, 9, 5, 3, "w"), px(7, 11, "W"), rect(8, 9, 11, 4, "s"), hline(8, 12, 11, "b"), vline(8, 9, 4, "w"),
  rect(1, 19, 2, 2, "d"), rect(19, 19, 2, 2, "d"))

S("stromek",
  poly([11, 2, 15, 8, 7, 8], "g"), poly([11, 6, 17, 14, 5, 14], "g"), poly([11, 11, 19, 19, 3, 19], "g"),
  poly([11, 2, 15, 8, 12, 8], "G"), poly([12, 9, 17, 14, 13, 14], "G"), poly([13, 15, 19, 19, 14, 19], "G"),
  rect(10, 19, 3, 3, "N"),
  px(11, 0, "y"), hline(10, 1, 3, "y"), px(11, 2, "y"),
  px(9, 7, "r"), px(13, 11, "y"), px(8, 12, "b"), px(11, 16, "r"), px(6, 17, "y"), px(15, 17, "b"), px(12, 5, "y"), px(16, 18, "r"))

S("darek",
  rect(3, 10, 16, 10, "r"), rect(15, 10, 4, 10, "R"), hline(3, 19, 16, "R"),
  rect(2, 7, 18, 3, "r"), hline(2, 9, 18, "R"),
  rect(10, 7, 2, 13, "y"), hline(3, 14, 16, "y"),
  circ(8, 4, 2, "y"), circ(14, 4, 2, "y"), px(8, 4, "_"), px(14, 4, "_"), rect(10, 5, 2, 2, "Y"))

S("sroub",
  line(7, 16, 16, 7, "l", 3), line(8, 17, 17, 8, "L"),
  line(8, 13, 10, 15, "d"), line(10, 11, 12, 13, "d"), line(12, 9, 14, 11, "d"), line(14, 7, 16, 9, "d"),
  circ(5, 18, 3, "l"), ring(5, 18, 3, "L"), line(3, 16, 7, 20, "d"), px(18, 5, "l"), px(19, 4, "L"))

S("teplomer",
  line(6, 17, 17, 6, "w", 3), line(7, 18, 18, 7, "W"), circ(4, 18, 2, "r"), px(3, 17, "w"),
  line(6, 16, 11, 11, "r"), px(13, 8, "d"), px(15, 6, "d"), px(11, 10, "d"), px(18, 3, "l"), px(19, 2, "l"))

S("kosile",
  poly([6, 2, 16, 2, 21, 7, 18, 10, 16, 8, 16, 21, 6, 21, 6, 8, 4, 10, 1, 7], "s"),
  poly([9, 2, 13, 2, 11, 5], "p"), vline(15, 8, 13, "b"), hline(6, 20, 10, "b"),
  px(8, 8, "w"), px(12, 10, "w"), px(9, 13, "w"), px(13, 15, "w"), px(8, 17, "w"), px(11, 7, "w"), px(3, 7, "w"), px(18, 7, "w"), px(12, 18, "w"))

S("televize",
  line(7, 0, 10, 4, "d"), line(15, 0, 12, 4, "d"),
  rect(1, 4, 20, 14, "d"), rect(3, 6, 13, 10, "s"), rect(3, 12, 13, 4, "w"), poly([5, 12, 8, 8, 11, 12], "w"),
  px(13, 8, "y"), px(18, 7, "r"), px(18, 10, "l"), px(18, 13, "l"), rect(4, 18, 3, 2, "L"), rect(15, 18, 3, 2, "L"))

// malá sanitka na pozadí
sprite("_sanitka", { w: 13, h: 8, outline: "k" },
  rect(0, 1, 13, 6, "w"), rect(9, 2, 3, 2, "s"), hline(0, 6, 13, "L"), rect(3, 2, 3, 1, "r"), px(4, 1, "r"), px(4, 3, "r"),
  px(6, 0, "b"), px(2, 7, "d"), px(3, 7, "d"), px(9, 7, "d"), px(10, 7, "d"))

scene("nemocnice", { w: 160, h: 90 },
  ...HREBEN,
  poly([0, 62, 30, 54, 60, 60, 90, 52, 125, 58, 160, 62, 160, 90, 0, 90], "W"),
  poly([0, 72, 40, 64, 80, 70, 120, 63, 160, 72, 160, 90, 0, 90], "w"),
  // budova
  rect(38, 34, 84, 34, "c"), rect(104, 34, 18, 34, "W"), hline(38, 67, 84, "l"),
  rect(36, 32, 88, 3, "w"), hline(36, 34, 88, "W"),
  rect(70, 22, 20, 12, "c"), rect(68, 20, 24, 3, "w"), hline(68, 22, 24, "W"),
  rect(78, 24, 4, 8, "r"), rect(76, 26, 8, 4, "r"),
  ...[38, 46, 54].flatMap(y => [42, 50, 58, 66, 90, 98, 106, 114].map(x => rect(x, y, 4, 5, (x * 3 + y) % 5 ? "s" : "y"))),
  ...[38, 46, 54].flatMap(y => [42, 50, 58, 66, 90, 98, 106, 114].map(x => hline(x, y + 2, 4, "b"))),
  // vchod
  rect(74, 54, 12, 14, "b"), rect(75, 56, 5, 12, "s"), rect(81, 56, 4, 12, "s"), rect(72, 52, 16, 2, "r"),
  rect(70, 68, 20, 1, "L"),
  // lesy a sanitka
  stamp("_smrk", 6, 50), stamp("_smrk", 13, 53), stamp("_smrcek", 21, 58), stamp("_smrk", 128, 47), stamp("_smrk", 135, 50),
  stamp("_smrk", 150, 53), stamp("_smrcek", 144, 58), stamp("_smrcek", 28, 62),
  stamp("_sanitka", 96, 64),
  circ(30, 74, 2, "W"), circ(30, 71, 1, "W"), px(30, 71, "k"),
  hline(10, 78, 14, "W"), hline(60, 80, 20, "W"), hline(110, 79, 16, "W"), hline(135, 84, 12, "W"), hline(30, 86, 18, "W"))

// ───────── ikony ukazatelů (10×10 s obrysem) ─────────
const I = (name, ...items) => sprite(name, { w: 8, h: 8, outline: "k" }, ...items)
I("i_k", rect(0, 1, 3, 3, "r"), rect(5, 1, 3, 3, "r"), rect(1, 0, 2, 1, "r"), rect(5, 0, 2, 1, "r"), rect(0, 2, 8, 2, "r"),
  rect(1, 4, 6, 1, "r"), rect(2, 5, 4, 1, "r"), rect(3, 6, 2, 1, "r"), px(1, 1, "w"), px(6, 3, "R"), px(5, 5, "R"), px(4, 6, "R"))
I("i_n", circ(4, 4, 4, "y"), rect(2, 0, 4, 8, "y"), rect(0, 2, 8, 4, "y"), rect(1, 1, 6, 6, "y"),
  px(2, 2, "k"), px(5, 2, "k"), px(2, 3, "k"), px(5, 3, "k"), px(1, 5, "k"), px(6, 5, "k"), hline(2, 6, 4, "k"))
I("i_p", rect(1, 0, 6, 8, "y"), rect(0, 1, 8, 6, "y"), rect(6, 2, 2, 5, "Y"), hline(2, 7, 5, "Y"), hline(1, 6, 1, "Y"),
  rect(3, 2, 2, 4, "O"), px(1, 1, "c"), px(2, 1, "c"))
I("i_h", rect(0, 2, 6, 6, "y"), rect(4, 2, 2, 6, "Y"), rect(0, 0, 6, 2, "c"), px(0, 2, "c"),
  rect(6, 3, 2, 1, "l"), rect(7, 3, 1, 4, "l"), rect(6, 6, 2, 1, "l"), vline(1, 3, 4, "c"))

I("i_nuda", rect(1, 0, 6, 8, "s"), rect(0, 1, 8, 6, "s"), hline(1, 3, 2, "k"), hline(5, 3, 2, "k"), rect(3, 5, 2, 2, "k"), px(7, 0, "w"))
I("i_pil", line(1, 6, 6, 1, "w", 3), line(1, 6, 3, 4, "r", 3), px(5, 1, "W"), px(2, 6, "R"))

I("i_sadra", rect(0, 2, 6, 4, "w"), hline(0, 5, 6, "W"), rect(6, 2, 2, 4, "p"), hline(6, 3, 2, "P"), px(2, 3, "r"), px(3, 4, "r"), px(4, 3, "r"),
  px(1, 1, "l"), px(2, 0, "l"), px(4, 1, "l"), px(3, 0, "l"))

// ───────── pozadí (navazuje vodorovně, nebe je průhledné) ─────────
sprite("_smrk", { mx: "c" }, `
  ...G
  ..GG
  ..wG
  .wGG
  .GGG
  .gGG
  gGGG
  wwGG
  .GGG
  gGGG
  GGGG
  ...N
  ...N`)
sprite("_smrcek", { mx: "c" }, `
  ..G
  .wG
  .GG
  gGG
  wGG
  GGG
  ..N`)

scene("pozadi", { w: 160, h: 90 },
  ...HREBEN,
  // lanovka
  line(0, 40, 160, 20, "d"), rect(54, 32, 2, 30, "d"), rect(52, 32, 6, 1, "d"), rect(128, 23, 2, 34, "d"), rect(126, 23, 6, 1, "d"),
  // přední svahy
  poly([0, 62, 30, 54, 60, 60, 90, 52, 125, 58, 160, 62, 160, 90, 0, 90], "W"),
  poly([0, 72, 40, 64, 80, 70, 120, 63, 160, 72, 160, 90, 0, 90], "w"),
  // stopy na sjezdovce
  line(90, 53, 84, 60, "s"), line(84, 60, 92, 66, "s"), line(92, 66, 86, 70, "s"),
  // chata
  rect(100, 50, 22, 13, "n"), rect(100, 60, 22, 3, "N"), hline(100, 54, 22, "N"), hline(100, 57, 22, "N"),
  poly([97, 51, 111, 41, 125, 51], "R"), poly([98, 50, 111, 41, 124, 50, 124, 48, 111, 39, 98, 48], "w"),
  rect(117, 40, 3, 6, "d"), rect(116, 39, 5, 1, "w"),
  rect(103, 55, 4, 4, "y"), vline(105, 55, 4, "N"), rect(115, 55, 4, 4, "y"), vline(117, 55, 4, "N"),
  rect(109, 56, 4, 7, "N"), px(112, 59, "y"), rect(107, 63, 8, 1, "W"),
  // lesy
  stamp("_smrk", 6, 50), stamp("_smrk", 13, 53), stamp("_smrcek", 21, 58), stamp("_smrk", 64, 49), stamp("_smrcek", 72, 54),
  stamp("_smrk", 128, 47), stamp("_smrk", 135, 50), stamp("_smrcek", 94, 57), stamp("_smrk", 150, 53), stamp("_smrcek", 144, 58),
  stamp("_smrcek", 36, 58), stamp("_smrk", 43, 56),
  // sněhulák
  circ(30, 70, 2, "W"), circ(30, 67, 1, "W"), px(30, 67, "k"),
  // závěje vepředu
  hline(10, 76, 14, "W"), hline(60, 80, 20, "W"), hline(110, 77, 16, "W"), hline(135, 84, 12, "W"), hline(30, 86, 18, "W"))

// ───────── animace (pásy snímků v out/anims) ─────────
// Zuzana na prkně: jeden dílek, který se při pádu otáčí
sprite("_zuz", `
  ...rr....
  ..rrrr...
  ..pppp...
  ..pkpk...
  .vvvvv...
  pvvvvvp..
  .vvvvv...
  ..BBB....
  ..B.B....
  ooooooooO`)

anim("pad", { w: 22, h: 22, outline: "k", fps: 9, loop: false, frames: 9 }, (c) => {
  const f = c.frame
  // svah
  c.poly([0, 15, 22, 19, 22, 22, 0, 22], "w"); c.line(0, 15, 22, 19, "W")
  const pose = [[1, 4, 8], [4, 5, 8], [7, 5, 35], [8, 1, 100], [9, 1, 170], [9, 6, 200]][f]
  if (pose) c.stamp("_zuz", pose[0], pose[1], { rot: pose[2] })
  if (f === 1) { c.px(2, 14, "W"); c.px(1, 13, "w") }
  if (f === 2) { c.px(6, 15, "w"); c.px(5, 14, "w"); c.px(4, 15, "W"); c.px(17, 4, "y") }
  if (f === 3) { c.px(5, 16, "w"); c.px(3, 15, "W"); c.px(19, 3, "y"); c.px(3, 4, "y") }
  if (f >= 6) {
    // hlava ve sněhu, prkno trčí ven
    const k = f - 6
    c.line(12, 14, 16, 4 + k, "o", 3); c.line(13, 13, 16, 6 + k, "y")
    c.rect(9, 11, 3, 5, "B"); c.rect(13, 12, 2, 4, "B")
    c.circ(6 - k, 15, 3, "w"); c.circ(11, 16, 4, "w"); c.circ(17 + k, 16, 3, "w")
    c.circ(8, 12 - k, 2, "W"); c.circ(15, 12 - k, 1, "W")
    c.rect(0, 17, 22, 5, "w")
    const st = [[3, 4], [19, 6], [10, 1], [1, 10], [20, 12]]
    st.forEach(([x, y], i) => { if ((i + f) % 2) { c.px(x, y, "y"); c.px(x - 1, y, "y"); c.px(x + 1, y, "y"); c.px(x, y - 1, "y"); c.px(x, y + 1, "y") } else c.px(x, y, "y") })
  }
})

// jiskření u ukazatele: zelené plus, červený rozpad
const fx = (name, a, b) => anim(name, { w: 13, h: 13, fps: 12, loop: false, frames: 6 }, (c) => {
  const f = c.frame, m = 6
  if (f === 0) c.rect(m - 1, m - 1, 3, 3, a)
  if (f === 1) { c.rect(m - 1, m - 3, 3, 7, a); c.rect(m - 3, m - 1, 7, 3, a); c.px(m, m, "w") }
  if (f >= 2 && f <= 4) {
    const r = f + 1
    for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) c.rect(m + dx * r - (f < 4 ? 1 : 0), m + dy * r - (f < 4 ? 1 : 0), f < 4 ? 2 : 1, f < 4 ? 2 : 1, a)
    const d = f
    for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) c.px(m + dx * d, m + dy * d, b)
    if (f === 2) c.rect(m - 1, m - 1, 3, 3, "w")
  }
})
fx("fx_plus", "g", "y")
fx("fx_minus", "r", "o")

// bublina z piva: houpe se
anim("bublina", { w: 9, h: 9, fps: 4, frames: 4 }, (c) => {
  const f = c.frame, r = f === 1 ? 3 : 2, x = 4 + (f === 2 ? 1 : 0) - (f === 0 ? 1 : 0)
  c.circ(x, 4, r, "c"); c.ring(x, 4, r, "Y"); c.px(x - 1, 3, "w")
})

// motolice: hvězdičky krouží nad hlavou
anim("motolice", { w: 30, h: 11, fps: 10, frames: 12 }, (c) => {
  for (let i = 0; i < 3; i++) {
    const a = (c.phase + i / 3) * Math.PI * 2
    const x = Math.round(15 + Math.cos(a) * 12), y = Math.round(5 + Math.sin(a) * 3)
    if (Math.sin(a) > -0.2) { c.rect(x - 1, y, 3, 1, "y"); c.rect(x, y - 1, 1, 3, "y"); c.px(x, y, "w"); c.px(x - 2, y, "Y"); c.px(x + 2, y, "Y"); c.px(x, y - 2, "Y"); c.px(x, y + 2, "Y") }
    else { c.px(x, y, "Y") }
  }
})

// velká vločka: otáčí se
anim("vlocka", { w: 7, h: 7, fps: 3, frames: 2 },
  frame(hline(0, 3, 7, "w"), vline(3, 0, 7, "w"), px(1, 1, "W"), px(5, 1, "W"), px(1, 5, "W"), px(5, 5, "W")),
  frame(line(0, 0, 6, 6, "w"), line(6, 0, 0, 6, "w"), px(3, 0, "W"), px(3, 6, "W"), px(0, 3, "W"), px(6, 3, "W")))

// třpyt na sněhu
anim("trpyt", { w: 7, h: 7, fps: 8, frames: 8 }, (c) => {
  const f = c.frame
  if (f === 0 || f === 4) c.px(3, 3, "y")
  if (f === 1 || f === 3) { c.hline(2, 3, 3, "y"); c.vline(3, 2, 3, "y"); c.px(3, 3, "w") }
  if (f === 2) { c.hline(0, 3, 7, "y"); c.vline(3, 0, 7, "y"); c.rect(2, 2, 3, 3, "y"); c.px(3, 3, "w"); c.px(0, 3, "Y"); c.px(6, 3, "Y"); c.px(3, 0, "Y"); c.px(3, 6, "Y") }
})

// slunce s paprsky, které dýchají
anim("slunce_a", { w: 22, h: 22, outline: "k", fps: 2 },
  circ(11, 11, 6, "y"), circ(9, 9, 2, "c"), px(13, 14, "Y"), px(14, 13, "Y"), px(12, 15, "Y"),
  frame(vline(11, 0, 3, "o"), vline(11, 19, 3, "o"), hline(0, 11, 3, "o"), hline(19, 11, 3, "o"),
    line(4, 4, 5, 5, "o"), line(17, 4, 16, 5, "o"), line(4, 17, 5, 16, "o"), line(17, 17, 16, 16, "o")),
  frame(vline(11, 2, 2, "o"), vline(11, 18, 2, "o"), hline(2, 11, 2, "o"), hline(18, 11, 2, "o"),
    line(3, 3, 5, 5, "o"), line(18, 3, 16, 5, "o"), line(3, 18, 5, 16, "o"), line(18, 18, 16, 16, "o")))

// kabinka lanovky (závěs nahoře sedí na laně)
const kab = (name, a, b) => sprite(name, { w: 7, h: 10 },
  rect(2, 0, 3, 1, "d"), vline(3, 0, 4, "d"), rect(0, 4, 7, 6, a), rect(1, 5, 5, 2, "s"), vline(3, 5, 2, a), hline(0, 9, 7, b))
kab("kabina", "r", "R")
kab("kabina2", "o", "O")

// kouř z komína
anim("kour", { w: 10, h: 14, fps: 5, frames: 10 }, (c) => {
  for (let i = 0; i < 3; i++) {
    const t = (c.phase + i / 3) % 1
    const y = Math.round(12 - t * 12), x = Math.round(1 + t * 5 + Math.sin((t + i) * 6) * 1)
    const col = t < 0.6 ? "w" : "W"
    if (t < 0.25) c.px(x, y, col)
    else if (t < 0.7) c.rect(x, y, 2, 2, col)
    else { c.rect(x, y, 3, 2, col); c.px(x + 1, y - 1, col) }
  }
})

// rozsvícená okna chaty: mihotají se
anim("okna", { w: 17, h: 8, fps: 3 },
  rect(0, 0, 4, 4, "y"), vline(2, 0, 4, "N"), rect(12, 0, 4, 4, "y"), vline(14, 0, 4, "N"), px(9, 4, "y"),
  frame(px(0, 0, "c"), px(13, 1, "c")), frame(rect(0, 0, 2, 2, "c"), px(12, 0, "c"), px(15, 3, "c")),
  frame(px(1, 2, "c"), rect(12, 2, 2, 2, "c")), frame(px(0, 3, "c"), px(15, 0, "c")))

// lyžař na sjezdovce
anim("lyzar", { w: 7, h: 6, fps: 4 },
  rect(3, 0, 2, 1, "r"), rect(3, 1, 2, 1, "p"), rect(3, 2, 2, 3, "m"),
  frame(hline(1, 5, 6, "d"), px(2, 3, "d"), px(1, 4, "d")),
  frame(hline(0, 5, 6, "d"), px(5, 3, "d"), px(6, 4, "d")))

// noční sova: letí čelem, mává křídly
const kridla = (y) => [line(5, 5, 1, y, "n", 2), line(11, 5, 15, y, "n", 2), px(0, y, "N"), px(16, y, "N"), px(3, Math.round((5 + y) / 2) + 1, "N"), px(13, Math.round((5 + y) / 2) + 1, "N")]
anim("sova", { w: 17, h: 10, outline: "k", fps: 6 },
  frame(...kridla(1)), frame(...kridla(4)), frame(...kridla(8)), frame(...kridla(4)),
  circ(8, 5, 3, "n"), rect(7, 6, 3, 3, "T"), px(8, 7, "n"), px(6, 1, "n"), px(10, 1, "n"),
  rect(6, 3, 2, 2, "y"), rect(9, 3, 2, 2, "y"), px(7, 4, "k"), px(9, 4, "k"), px(8, 5, "o"))

// pivní zátka: točí se ve vzduchu
anim("zatka", { w: 7, h: 7, fps: 8 },
  frame(circ(3, 3, 3, "y"), ring(3, 3, 3, "Y"), rect(2, 2, 3, 3, "r"), px(2, 2, "w")),
  frame(ellipse(3, 3, 2, 3, "y"), vline(5, 1, 5, "Y"), rect(2, 2, 2, 3, "r")),
  frame(rect(3, 0, 1, 7, "Y"), px(2, 1, "l"), px(2, 3, "l"), px(2, 5, "l")),
  frame(ellipse(3, 3, 2, 3, "l"), vline(1, 1, 5, "L"), px(3, 2, "w")))

// mráček nad smutným koncem
anim("mracek", { w: 22, h: 20, outline: "k", fps: 5, frames: 4 }, (c) => {
  c.circ(6, 6, 4, "l"); c.circ(12, 5, 5, "l"); c.circ(17, 7, 3, "l"); c.rect(4, 6, 15, 5, "l")
  c.hline(4, 10, 15, "L"); c.hline(8, 9, 9, "L")
  for (const [x, o] of [[5, 0], [9, 2], [13, 1], [17, 3]]) {
    const y = 12 + ((c.frame + o) % 4) * 2
    c.vline(x, y, 2, "s")
  }
})

// stmívání mezi dny: tečkovaný rastr houstne
anim("stmivani", { w: 8, h: 8, fps: 14, loop: false, frames: 8 }, (c) => {
  if (c.frame === 7) c.rect(0, 0, 8, 8, "k")
  else if (c.frame > 0) c.dither(0, 0, 8, 8, ".", "k", c.frame / 7)
})

// ───────── ikona aplikace ─────────
scene("ikona", { w: 32, h: 32, bg: "b" },
  rect(0, 0, 32, 5, "B"),
  circ(25, 7, 3, "y"), px(24, 6, "c"),
  poly([0, 28, 11, 6, 22, 28], "W"), poly([11, 6, 22, 28, 13, 28], "s"),
  poly([11, 5, 7, 13, 10, 12, 12, 15, 14, 11, 16, 14], "w"), px(11, 5, "w"),
  poly([14, 28, 24, 14, 32, 26, 32, 28], "W"), poly([24, 14, 21, 18, 24, 17, 26, 19, 27, 18], "w"),
  poly([0, 25, 10, 23, 20, 26, 32, 23, 32, 32, 0, 32], "w"),
  // snowboard zapíchnutý ve sněhu
  line(7, 27, 13, 12, "k", 6), line(7, 27, 13, 12, "o", 4), line(7, 24, 11, 14, "y", 1),
  // půllitr
  rect(17, 18, 8, 10, "k"), rect(25, 20, 4, 7, "k"), rect(18, 20, 6, 7, "y"), rect(22, 20, 2, 7, "Y"), rect(25, 22, 2, 3, "w"),
  rect(16, 15, 10, 5, "k"), rect(17, 17, 8, 2, "c"), rect(18, 16, 2, 1, "c"), rect(22, 16, 2, 1, "c"), vline(19, 21, 4, "c"),
  hline(2, 30, 9, "W"), hline(20, 30, 8, "W"))

sheet("karty", ["pivo", "panak", "piva", "koktejl", "hrnek", "polivka", "parek", "knedliky", "rohlik", "penize", "permice",
  "lyze", "snowboard", "bezky", "lanovka", "sane", "snehulak", "rukavice", "sala", "bota", "hora", "slunce", "mesic", "snezi"], { cols: 6, pad: 1 })
sheet("karty2", ["mlha", "ohen", "budik", "sprcha", "prasky", "fixa", "fotak", "kytara", "karty", "sazka", "sadra", "rentgen",
  "bum", "zachranka", "auto", "houba", "spanek", "koruna", "kost", "skolka", "rozcestnik", "i_k", "i_n", "i_p", "i_h"], { cols: 6, pad: 1 })
