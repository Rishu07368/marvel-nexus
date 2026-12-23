import { entities } from "./marvel-nexus-data";

export const realities = [
  { id: "Earth-616", description: "Primary Marvel Comics continuity." },
  { id: "Earth-1610", description: "The original Ultimate line, begun in 2000. Separate from 616." },
  { id: "Earth-6160", description: "The newer Ultimate Universe. Do not confuse with 1610." },
  { id: "Earth-199999", description: "Handbook designation for the MCU. The MCU itself also calls its main world 616, a different continuity." },
  { id: "Earth-838", description: "MCU reality seen in Doctor Strange in the Multiverse of Madness." },
  { id: "Earth-2149", description: "Marvel Zombies." },
  { id: "Earth-90214", description: "Marvel Noir." }
] as const;

export const events = [
  { year: 1984, title: "Secret Wars", description: "Heroes and villains are taken to Battleworld by the Beyonder.", spoiler: "Spider-Man returns with the black symbiote costume.", path: "Events", essential: true },
  { year: 1991, title: "The Infinity Gauntlet", description: "Thanos gathers the gems.", spoiler: "His snap removes half of all life.", path: "Cosmic", essential: true },
  { year: 2005, title: "House of M", description: "A reshaped reality with mutants ascendant.", spoiler: "“No more mutants” follows.", path: "Avengers", essential: true },
  { year: 2006, title: "Annihilation", description: "A cosmic war launched from the Negative Zone.", spoiler: "It rebuilds Nova and the cosmic line.", path: "Cosmic", essential: false },
  { year: 2006, title: "Civil War", description: "Heroes split over registration.", spoiler: "It ends with Captain America surrendering.", path: "Avengers", essential: true },
  { year: 2012, title: "Avengers vs. X-Men", description: "The Phoenix Force returns and the teams clash.", spoiler: "Cyclops kills Professor X.", path: "X-Men", essential: false },
  { year: 2013, title: "Hickman Avengers and New Avengers", description: "Incursions build toward the end of the multiverse.", spoiler: "", path: "Cosmic", essential: true },
  { year: 2015, title: "Secret Wars", description: "The finale of the incursion story, set on Battleworld.", spoiler: "Doom rules as God Emperor until Reed Richards defeats him.", path: "Events", essential: true }
] as const;

export const atlasCharacters = entities.map((entity) => ({
  id: entity.id,
  name: entity.name,
  category: entity.category,
  summary: entity.unverified.summary,
  tier: entity.unverified.editorialTier,
  abilities: entity.unverified.abilities,
  limits: entity.unverified.limits,
  firstAppearance: entity.unverified.firstAppearance,
  creators: entity.unverified.creators
}));

export const catalog = {
  teams: [
    ["Avengers", "Debut 1963. Founders: Iron Man, Thor, Hulk, Ant-Man, Wasp."],
    ["X-Men", "Debut 1963. Professor X’s mutant team; first five: Cyclops, Marvel Girl, Beast, Angel, Iceman."],
    ["Fantastic Four", "Debut 1961. Reed Richards, Sue Storm, Johnny Storm, Ben Grimm."],
    ["Guardians of the Galaxy", "Original team 1969; the better-known modern line-up dates to 2008."]
  ],
  artefacts: [
    ["Infinity Gems / Stones", "Comics Gems and MCU Stones are separate continuities. In comics they are generally limited to their own universe."],
    ["Mjolnir", "Thor’s hammer, wielded only by those judged worthy."],
    ["Stormbreaker", "In comics, Beta Ray Bill’s hammer (1984). In the MCU, Thor’s axe."],
    ["Ultimate Nullifier", "Weapon able to threaten even Galactus; risky to its wielder."]
  ],
  lore: [
    ["Mystic arts", "The Sorcerer Supreme defends Earth’s reality. Dormammu rules the Dark Dimension."],
    ["Mutants", "The X-gene grants abilities. “Omega-level” marks potential without a meaningful upper limit in a given power."],
    ["Celestials, Eternals, Deviants", "Celestials experimented on early humanity, producing Eternals and unstable Deviants."]
  ],
  glossary: [
    ["Omniverse", "The totality of all multiverses and fictional realities."],
    ["Nexus Being", "A rare individual whose importance affects the stability of realities."],
    ["Abstract entity", "A being embodying a concept, such as Death or Eternity."]
  ]
} as const;

export const mcuFilms = [
  { title: "Iron Man", release: 2008, story: 2010 },
  { title: "Captain America: The First Avenger", release: 2011, story: 1943 },
  { title: "The Avengers", release: 2012, story: 2012 },
  { title: "Avengers: Infinity War", release: 2018, story: 2018 },
  { title: "Captain Marvel", release: 2019, story: 1995 },
  { title: "Avengers: Endgame", release: 2019, story: 2023 }
] as const;

export const relationships = [
  ["Thanos", "Death", "devoted to"],
  ["Thanos", "Thor", "enemy"],
  ["Thor", "Hulk", "Avengers teammates"],
  ["Doctor Doom", "Reed Richards", "rival"],
  ["Jean Grey", "Phoenix Force", "host of"]
] as const;
