import type { Question } from "./types";

/**
 * Qrio Daily: one paper a day, the same for everyone, written and checked by
 * hand instead of by the AI (so it costs nothing to serve and can be trusted).
 * A new paper starts at midnight UTC; when they run out they start again from
 * the first, so add new papers to the end of the list.
 *
 * Each entry's first option is the right one; options are shuffled the same
 * way for everyone, so results can be compared.
 */

interface Entry {
  category: string;
  question: string;
  options: [string, string, string, string];
  explanation: string;
  fact: string;
  right: string;
  wrong: string;
  /** Notes for the three wrong options, in the same order. */
  notes: [string, string, string];
}

/** Paper #1 is this day (UTC). */
const LAUNCH = Date.UTC(2026, 10, 26);
const DAY_MS = 24 * 60 * 60_000;

const PAPERS: Entry[][] = [
  [
    {
      category: "Space",
      question: "Which planet spins tipped over on its side, with its axis tilted about 98 degrees?",
      options: ["Uranus", "Neptune", "Saturn", "Venus"],
      explanation: "Uranus spins on its side, its axis tilted about 98 degrees.",
      fact: "That tilt gives each pole about 42 years of sunlight, then 42 years of darkness.",
      right: "You read that one sideways, and still got it right.",
      wrong: "Uranus is lying down on the job, and on this question.",
      notes: ["Neptune tilts about 28 degrees, much like Earth.", "Saturn tilts about 27 degrees.", "Venus spins backwards, but almost upright."],
    },
    {
      category: "Geography",
      question: "Counting its overseas territories, which country spans the most time zones?",
      options: ["France", "Russia", "United States", "United Kingdom"],
      explanation: "With territories from the Caribbean to the Pacific, France spans more time zones than any other country.",
      fact: "Russia has the most time zones of any single stretch of land: 11.",
      right: "Très bien. Right on time, in every zone.",
      wrong: "France is out there in a dozen time zones, all of them disappointed.",
      notes: ["Russia has 11, the most for one connected country.", "The US and its territories come close, but not quite.", "The UK and its territories span nine."],
    },
    {
      category: "History",
      question: "Which of the Seven Wonders of the Ancient World is still standing?",
      options: ["Great Pyramid of Giza", "Lighthouse of Alexandria", "Hanging Gardens of Babylon", "Colossus of Rhodes"],
      explanation: "The Great Pyramid of Giza is the only ancient wonder still standing.",
      fact: "It was the tallest building made by people for about 3,800 years.",
      right: "Built to last, like that answer.",
      wrong: "The pyramid has outlasted empires. It can outlast this.",
      notes: ["Earthquakes brought the Lighthouse down by the 1400s.", "Nobody has found proof the Hanging Gardens existed.", "The Colossus fell in an earthquake after about 54 years."],
    },
    {
      category: "Nature",
      question: "What is a group of crows called?",
      options: ["A murder", "A parliament", "A pride", "A gaggle"],
      explanation: "A group of crows is called a murder.",
      fact: "Crows can recognise individual human faces and remember them for years.",
      right: "The crows approve. They'll remember your face kindly.",
      wrong: "The crows saw that. They never forget a face.",
      notes: ["A parliament is a group of owls.", "A pride is a group of lions.", "A gaggle is geese on the ground."],
    },
    {
      category: "Food",
      question: "Which spice comes from the dried stigmas of a crocus flower?",
      options: ["Saffron", "Turmeric", "Paprika", "Cinnamon"],
      explanation: "Saffron is the dried stigmas of the saffron crocus.",
      fact: "It takes around 150 flowers to make a single gram, which is why it's the priciest spice.",
      right: "Worth its weight in gold, and so is that answer.",
      wrong: "Saffron costs a fortune, and so did that guess.",
      notes: ["Turmeric is a root, related to ginger.", "Paprika is ground dried peppers.", "Cinnamon is tree bark."],
    },
  ],
  [
    {
      category: "Space",
      question: "What is the closest star to Earth?",
      options: ["The Sun", "Proxima Centauri", "Sirius", "Polaris"],
      explanation: "The Sun is a star, and the closest one to us by far.",
      fact: "Its light takes about 8 minutes and 20 seconds to reach us.",
      right: "Bright answer. Literally the brightest.",
      wrong: "It was right above you the whole time.",
      notes: ["Proxima Centauri is the closest star after the Sun, about 4.2 light-years away.", "Sirius is the brightest star at night, not the closest.", "Polaris, the North Star, is over 400 light-years away."],
    },
    {
      category: "Art",
      question: "Who painted The Starry Night?",
      options: ["Vincent van Gogh", "Claude Monet", "Paul Cézanne", "Edvard Munch"],
      explanation: "Vincent van Gogh painted The Starry Night in 1889.",
      fact: "He painted it while staying at an asylum in Saint-Rémy-de-Provence, in the south of France.",
      right: "A masterpiece of an answer.",
      wrong: "Van Gogh is swirling in his sky over this one.",
      notes: ["Monet painted water lilies, lots of them.", "Cézanne is known for still lifes and Mont Sainte-Victoire.", "Munch painted The Scream."],
    },
    {
      category: "Science",
      question: "Which of these is the hardest natural material?",
      options: ["Diamond", "Quartz", "Topaz", "Sapphire"],
      explanation: "Diamond is the hardest natural material, top of the Mohs scale at 10.",
      fact: "Diamond and pencil graphite are both pure carbon, just arranged differently.",
      right: "Hard question, harder answer. Nailed it.",
      wrong: "Diamond is unbreakable, unlike that streak.",
      notes: ["Quartz scores 7 on the Mohs scale.", "Topaz scores 8.", "Sapphire is close at 9, but diamond scores 10."],
    },
    {
      category: "Geography",
      question: "What is the capital of Canada?",
      options: ["Ottawa", "Toronto", "Montreal", "Vancouver"],
      explanation: "Ottawa is the capital of Canada.",
      fact: "Queen Victoria picked Ottawa as the capital in 1857.",
      right: "Correct, eh. Ottawa it is.",
      wrong: "Ottawa is politely waiting for you to notice it.",
      notes: ["Toronto is the biggest city, not the capital.", "Montreal was the capital for a few years in the 1840s.", "Vancouver is on the Pacific coast, far from Parliament."],
    },
    {
      category: "Animals",
      question: "What is the fastest land animal?",
      options: ["Cheetah", "Pronghorn", "Lion", "Greyhound"],
      explanation: "The cheetah is the fastest land animal.",
      fact: "In short bursts, a cheetah can run at around 100 km/h.",
      right: "Fast thinking for a fast cat.",
      wrong: "The cheetah got there first, as usual.",
      notes: ["Pronghorn are runners-up, but can hold their speed far longer.", "Lions top out around 80 km/h.", "Greyhounds are the fastest dogs, at about 70 km/h."],
    },
  ],
  [
    {
      category: "Music",
      question: "How many keys does a standard piano have?",
      options: ["88", "76", "92", "64"],
      explanation: "A standard piano has 88 keys.",
      fact: "52 of them are white and 36 are black.",
      right: "Perfect pitch on that one.",
      wrong: "That's a bum note. It's 88.",
      notes: ["76 keys is a common size for keyboards, not full pianos.", "A few Bösendorfer pianos have extra low keys, but they're rare.", "64 keys is a small keyboard."],
    },
    {
      category: "History",
      question: "In which year did people first land on the Moon?",
      options: ["1969", "1965", "1972", "1961"],
      explanation: "Apollo 11 landed on the Moon in July 1969.",
      fact: "Neil Armstrong and Buzz Aldrin spent about two and a half hours walking on the surface.",
      right: "One small step for you, one giant point.",
      wrong: "Houston, we have a problem: it was 1969.",
      notes: ["1965 brought the first spacewalk, not a landing.", "1972 was the last crewed landing, Apollo 17.", "In 1961, Yuri Gagarin became the first person in space."],
    },
    {
      category: "Science",
      question: "What is the chemical formula for table salt?",
      options: ["NaCl", "NaOH", "KCl", "CaCO₃"],
      explanation: "Table salt is sodium chloride: NaCl.",
      fact: "Pure sodium is a metal that reacts violently with water, and pure chlorine is a poisonous gas.",
      right: "Worth your salt, clearly.",
      wrong: "Take that one with a pinch of NaCl.",
      notes: ["NaOH is sodium hydroxide, also called lye.", "KCl is potassium chloride, used as a salt substitute.", "CaCO₃ is chalk and limestone."],
    },
    {
      category: "Geography",
      question: "What is the longest river in South America?",
      options: ["Amazon", "Paraná", "Orinoco", "São Francisco"],
      explanation: "The Amazon is the longest river in South America.",
      fact: "It carries about a fifth of all the fresh water that rivers pour into the oceans.",
      right: "You went with the flow, and it was right.",
      wrong: "The Amazon is huge, and somehow it slipped by.",
      notes: ["The Paraná is second longest in South America.", "The Orinoco flows through Venezuela and Colombia.", "The São Francisco is the longest river entirely inside Brazil."],
    },
    {
      category: "Language",
      question: "Which language has the most native speakers?",
      options: ["Mandarin Chinese", "English", "Spanish", "Hindi"],
      explanation: "Mandarin Chinese has more native speakers than any other language.",
      fact: "In Mandarin, the same syllable can mean different things depending on its tone.",
      right: "Spoken like an expert.",
      wrong: "Close, but Mandarin is out in front by hundreds of millions.",
      notes: ["English has the most speakers counting learners, but fewer native ones.", "Spanish is second for native speakers.", "Hindi is in the top four, behind Mandarin, Spanish and English."],
    },
  ],
  [
    {
      category: "Sport",
      question: "How many players does a football (soccer) team have on the pitch at once?",
      options: ["11", "10", "9", "12"],
      explanation: "Each football team has 11 players on the pitch, including the goalkeeper.",
      fact: "A match can't go on if a team is down to fewer than seven players.",
      right: "Back of the net.",
      wrong: "Offside. It's 11.",
      notes: ["Ten is what you're left with after a red card.", "Nine is a baseball team in the field.", "Twelve and the referee would stop play."],
    },
    {
      category: "Science",
      question: "In which part of a plant does most photosynthesis happen?",
      options: ["The leaves", "The roots", "The stem", "The flowers"],
      explanation: "Most photosynthesis happens in the leaves.",
      fact: "Chlorophyll, the pigment that catches the light, is what makes leaves green.",
      right: "Leaf it to you to get that right.",
      wrong: "The leaves are turning over a new leaf for you.",
      notes: ["Roots take in water and minerals from the soil.", "Stems carry water and sugars around the plant.", "Flowers are for making seeds."],
    },
    {
      category: "Space",
      question: "What is the largest moon of Saturn?",
      options: ["Titan", "Europa", "Ganymede", "Enceladus"],
      explanation: "Titan is Saturn's largest moon.",
      fact: "Titan is the only moon with a thick atmosphere, and it has lakes of liquid methane.",
      right: "A titanic answer.",
      wrong: "Titan is the big one. Hard to miss, but here we are.",
      notes: ["Europa orbits Jupiter.", "Ganymede is Jupiter's, and the largest moon of all.", "Enceladus is Saturn's icy geyser moon, but small."],
    },
    {
      category: "History",
      question: "Which civilisation built Machu Picchu?",
      options: ["The Inca", "The Maya", "The Aztecs", "The Olmecs"],
      explanation: "Machu Picchu was built by the Inca.",
      fact: "It was built in the 1400s, in the time of the Inca emperor Pachacuti.",
      right: "Peak performance.",
      wrong: "The Inca built it high up, and that answer went the other way.",
      notes: ["The Maya lived in Mexico and Central America.", "The Aztecs built Tenochtitlan, where Mexico City stands now.", "The Olmecs are known for giant stone heads in Mexico."],
    },
    {
      category: "Food",
      question: "Which nut is marzipan made from?",
      options: ["Almonds", "Hazelnuts", "Walnuts", "Cashews"],
      explanation: "Marzipan is made from ground almonds and sugar.",
      fact: "An almond is the seed of a fruit closely related to peaches and plums.",
      right: "Sweet. You're nuts about this, clearly.",
      wrong: "Almond. The marzipan pig is disappointed.",
      notes: ["Hazelnuts go into pralines and chocolate spreads.", "Walnuts are more of a brownie nut.", "Cashews grow hanging under a fruit called a cashew apple."],
    },
  ],
  [
    {
      category: "Human body",
      question: "What is the largest organ of the human body?",
      options: ["The skin", "The liver", "The brain", "The lungs"],
      explanation: "The skin is the body's largest organ.",
      fact: "An adult's skin covers roughly two square metres.",
      right: "You know this one inside out.",
      wrong: "It was right in front of you. On you, in fact.",
      notes: ["The liver is the largest organ inside the body.", "The brain uses about a fifth of the body's energy.", "The lungs are big, but the skin is bigger."],
    },
    {
      category: "Geography",
      question: "Mount Kilimanjaro is in which country?",
      options: ["Tanzania", "Kenya", "Uganda", "Ethiopia"],
      explanation: "Mount Kilimanjaro is in Tanzania.",
      fact: "At about 5,895 metres, it's the highest mountain in Africa.",
      right: "Top of the mountain, top of the class.",
      wrong: "Kilimanjaro stands in Tanzania, looking down on that guess.",
      notes: ["Kenya has a great view of it, but it's over the border.", "Uganda's highest peak is in the Rwenzori Mountains.", "Ethiopia has the Simien Mountains."],
    },
    {
      category: "Technology",
      question: "What does HTTP, in web addresses, stand for?",
      options: ["HyperText Transfer Protocol", "High Transfer Text Program", "Hyperlink Text Tracking Process", "Host Transfer Type Protocol"],
      explanation: "HTTP stands for HyperText Transfer Protocol.",
      fact: "Tim Berners-Lee created it at CERN as part of the World Wide Web, around 1990.",
      right: "200 OK. Request accepted.",
      wrong: "404: right answer not found.",
      notes: ["Sounds official, but no.", "Close in spirit, wrong in every word.", "A good guess at a made-up acronym."],
    },
    {
      category: "Books",
      question: "Who wrote Pride and Prejudice?",
      options: ["Jane Austen", "Charlotte Brontë", "Mary Shelley", "George Eliot"],
      explanation: "Jane Austen wrote Pride and Prejudice.",
      fact: "It came out in 1813 without her name: the title page said it was by the author of Sense and Sensibility.",
      right: "Mr Darcy would be impressed. Eventually.",
      wrong: "It is a truth universally acknowledged that this was Jane Austen.",
      notes: ["Charlotte Brontë wrote Jane Eyre.", "Mary Shelley wrote Frankenstein.", "George Eliot wrote Middlemarch."],
    },
    {
      category: "Science",
      question: "At sea level, at what temperature does water boil?",
      options: ["100 °C", "90 °C", "110 °C", "212 °C"],
      explanation: "At sea level, water boils at 100 °C.",
      fact: "Water expands by about 9% when it freezes, which is why ice floats.",
      right: "Cool head, boiling point. Correct.",
      wrong: "That one boiled over. It's 100 °C.",
      notes: ["High up, water boils cooler: on Everest it's about 70 °C.", "Water only gets that hot under pressure, as in a pressure cooker.", "212 is the boiling point in Fahrenheit, not Celsius."],
    },
  ],
  [
    {
      category: "Space",
      question: "Which planet is closest to the Sun?",
      options: ["Mercury", "Venus", "Mars", "Earth"],
      explanation: "Mercury is the closest planet to the Sun.",
      fact: "Even so, Venus is the hottest planet, because its thick atmosphere traps heat.",
      right: "Quick as Mercury.",
      wrong: "Mercury zipped past that one.",
      notes: ["Venus is second, and the hottest planet.", "Mars is fourth from the Sun.", "We're third."],
    },
    {
      category: "Animals",
      question: "What is a baby kangaroo called?",
      options: ["A joey", "A kit", "A cub", "A calf"],
      explanation: "A baby kangaroo is called a joey.",
      fact: "A newborn joey is about the size of a jellybean when it crawls into the pouch.",
      right: "You're hopping along nicely.",
      wrong: "The joey is peeking out of the pouch, confused.",
      notes: ["Kits are baby foxes or rabbits.", "Cubs are baby bears, lions and more.", "Calves are baby cows, whales and elephants."],
    },
    {
      category: "History",
      question: "Who was the first woman to win a Nobel Prize?",
      options: ["Marie Curie", "Ada Lovelace", "Rosalind Franklin", "Florence Nightingale"],
      explanation: "Marie Curie was the first woman to win a Nobel Prize, in physics in 1903.",
      fact: "She's still the only person to win Nobel Prizes in two different sciences: physics and chemistry.",
      right: "Prize-winning stuff.",
      wrong: "Marie Curie has two Nobels and none of them are for this guess.",
      notes: ["Ada Lovelace died in 1852, long before the first Nobel Prizes.", "Rosalind Franklin died in 1958, before the DNA prize of 1962.", "Florence Nightingale founded modern nursing."],
    },
    {
      category: "Geography",
      question: "Which is the smallest country in the world by area?",
      options: ["Vatican City", "Monaco", "San Marino", "Liechtenstein"],
      explanation: "Vatican City is the smallest country in the world by area.",
      fact: "It covers less than half a square kilometre.",
      right: "Small country, big answer.",
      wrong: "Vatican City is tiny, but not that easy to miss.",
      notes: ["Monaco is the second smallest.", "San Marino is the fifth smallest.", "Liechtenstein is the sixth smallest."],
    },
    {
      category: "Science",
      question: "Which gas makes up most of Earth's atmosphere?",
      options: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"],
      explanation: "Nitrogen makes up about 78% of Earth's atmosphere.",
      fact: "Lightning turns some of that nitrogen into forms that plants can use.",
      right: "Breathe easy. Correct.",
      wrong: "Nitrogen is all around you, about 78% of every breath.",
      notes: ["Oxygen is about 21%.", "Carbon dioxide is well under 1%.", "Argon is third, at almost 1%."],
    },
  ],
  [
    {
      category: "Music",
      question: "Which instrument usually has 47 strings and 7 pedals in its concert form?",
      options: ["Harp", "Piano", "Cello", "Sitar"],
      explanation: "A concert harp has 47 strings and 7 pedals.",
      fact: "Each pedal retunes every string of one note name, such as all the Cs.",
      right: "Music to our ears.",
      wrong: "The harp plucked that answer right out of your hands.",
      notes: ["A piano has strings too, but over 200 of them.", "A cello has just four strings.", "A sitar has about 18 to 21 strings, many of them sympathetic."],
    },
    {
      category: "Nature",
      question: "Which kind of tree grows tallest?",
      options: ["Coast redwood", "Giant sequoia", "Douglas fir", "Mountain ash"],
      explanation: "Coast redwoods are the tallest trees in the world.",
      fact: "The tallest known one, nicknamed Hyperion, is about 116 metres tall.",
      right: "Head and shoulders above the rest.",
      wrong: "The redwood is looking down on that guess. From very high up.",
      notes: ["Giant sequoias are the biggest by volume, not height.", "Douglas firs come close, but stop short of redwoods.", "Mountain ash is the tallest flowering plant."],
    },
    {
      category: "History",
      question: "In which year did the Berlin Wall fall?",
      options: ["1989", "1991", "1985", "1961"],
      explanation: "The Berlin Wall fell in November 1989.",
      fact: "Germany was formally reunited less than a year later, on 3 October 1990.",
      right: "That wall came down, and so did this question.",
      wrong: "Tear down that answer. It was 1989.",
      notes: ["1991 is when the Soviet Union broke up.", "1985 is when Gorbachev came to power.", "1961 is when the wall went up."],
    },
    {
      category: "Food",
      question: "Which country does paella come from?",
      options: ["Spain", "Italy", "Mexico", "Portugal"],
      explanation: "Paella comes from Spain.",
      fact: "It comes from Valencia and is named after the wide, shallow pan it's cooked in.",
      right: "¡Olé! Perfectly cooked answer.",
      wrong: "The paella pan is sizzling with disappointment.",
      notes: ["Italy's famous rice dish is risotto.", "Mexico gave the world mole and tamales.", "Portugal is next door, but paella is from Valencia."],
    },
    {
      category: "Human body",
      question: "How many bones does an adult human have?",
      options: ["206", "186", "226", "300"],
      explanation: "An adult human has 206 bones.",
      fact: "More than half of them are in the hands and feet.",
      right: "You've got a bone-a-fide talent.",
      wrong: "That one's a little bare-bones. It's 206.",
      notes: ["That would leave you twenty bones short.", "That's twenty more than an adult has.", "Babies are born with about 300; many fuse as they grow."],
    },
  ],
];

/** Today's paper number: #1 on launch day, counting up each day at midnight UTC. */
export function dailyNumber(now = Date.now()): number {
  return Math.max(1, Math.floor((now - LAUNCH) / DAY_MS) + 1);
}

/** A small deterministic random sequence, so everyone gets the same option order. */
function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

/** The paper for day `number`, as questions the solo screen can play. */
export function dailyPaper(number: number): Question[] {
  const paper = PAPERS[(number - 1) % PAPERS.length];
  const random = seeded(number * 7919);
  return paper.map((e, i) => {
    const order = [0, 1, 2, 3];
    for (let k = order.length - 1; k > 0; k--) {
      const j = Math.floor(random() * (k + 1));
      [order[k], order[j]] = [order[j], order[k]];
    }
    const notes = ["", ...e.notes];
    return {
      id: i + 1,
      question: e.question,
      options: order.map((o) => e.options[o]),
      answer: order.indexOf(0),
      category: e.category,
      explanation: e.explanation,
      fact: e.fact,
      quip_right: e.right,
      quip_wrong: e.wrong,
      option_notes: order.map((o) => notes[o]),
    };
  });
}

// Daily streak, kept on this device.
const STREAK_KEY = "qrio_daily_streak";

/** Record that today's paper was played; returns the streak in days. */
export function recordDailyPlayed(number: number): number {
  try {
    const saved = JSON.parse(localStorage.getItem(STREAK_KEY) ?? "null") as { last: number; streak: number } | null;
    const streak = !saved ? 1 : saved.last === number ? saved.streak : saved.last === number - 1 ? saved.streak + 1 : 1;
    localStorage.setItem(STREAK_KEY, JSON.stringify({ last: number, streak }));
    return streak;
  } catch {
    return 1;
  }
}
