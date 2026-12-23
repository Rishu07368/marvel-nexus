export type Confidence = "Officially established" | "Strongly supported" | "Interpretative" | "Disputed" | "Fan theory" | "Unknown";
export type Continuity = "Marvel Comics" | "MCU" | "Mixed" | "Reference";
export interface Source { title: string; url: string; publication: string; kind: "Official" | "Reference" | "Editorial"; continuity: Continuity }
export interface Claim { id: string; entityId: string; incarnation: string | null; text: string; confidence: Confidence; sourceIds: SourceId[]; spoiler: boolean; continuity?: Continuity; verified?: boolean }
export interface Entity { id: string; name: string; category: string; unverified: Record<string, string>; relatedSourceIds: SourceId[] }

export const sources = {
  "tri": {
    "title": "Marvel.com: Living Tribunal",
    "url": "https://marvel.com/characters/living-tribunal",
    "publication": "Marvel character reference",
    "kind": "Official",
    "continuity": "Marvel Comics"
  },
  "triw": {
    "title": "Wikipedia: Living Tribunal",
    "url": "https://en.wikipedia.org/wiki/Living_Tribunal",
    "publication": "Wikipedia reference article",
    "kind": "Reference",
    "continuity": "Marvel Comics"
  },
  "et": {
    "title": "Marvel.com: Eternity history",
    "url": "https://www.marvel.com/articles/comics/eternity-character-history-in-the-comics",
    "publication": "Marvel.com editorial history",
    "kind": "Official",
    "continuity": "Marvel Comics"
  },
  "toaa": {
    "title": "SlashFilm: One Above All",
    "url": "https://www.slashfilm.com/2149192/one-above-all-marvel-most-powerful-being-explained/",
    "publication": "SlashFilm editorial",
    "kind": "Editorial",
    "continuity": "Marvel Comics"
  },
  "av": {
    "title": "Marvel.com: Start here, Avengers",
    "url": "https://marvel.com/comics/guides/1163/start-here-avengers",
    "publication": "Marvel.com reading guide",
    "kind": "Official",
    "continuity": "Marvel Comics"
  },
  "sw": {
    "title": "Marvel.com: Secret Wars guide",
    "url": "https://www.marvel.com/articles/comics/secret-wars-official-marvel-guide",
    "publication": "Marvel.com official guide",
    "kind": "Official",
    "continuity": "Marvel Comics"
  },
  "hick": {
    "title": "Marvel.com: Hickman reading guide",
    "url": "https://www.marvel.com/comics/guides/1248/reading-guide-jonathan-hickman",
    "publication": "Marvel.com reading guide",
    "kind": "Official",
    "continuity": "Marvel Comics"
  },
  "wt": {
    "title": "Wikipedia: Thanos",
    "url": "https://en.wikipedia.org/wiki/Thanos",
    "publication": "Wikipedia reference article",
    "kind": "Reference",
    "continuity": "Marvel Comics"
  },
  "im": {
    "title": "Marvel.com: Iron Man #55",
    "url": "https://www.marvel.com/comics/issue/9610/iron_man_1968_55",
    "publication": "Marvel Comics issue reference",
    "kind": "Official",
    "continuity": "Marvel Comics"
  },
  "md": {
    "title": "Marvel.com: Death",
    "url": "https://marvel.com/articles/comics/meet-death-embodiment-cosmic-force",
    "publication": "Marvel.com editorial",
    "kind": "Official",
    "continuity": "Marvel Comics"
  },
  "eb": {
    "title": "EBSCO: Infinity Gauntlet",
    "url": "https://www.ebsco.com/research-starters/literature-and-writing/infinity-gauntlet",
    "publication": "EBSCO Research Starter",
    "kind": "Reference",
    "continuity": "Marvel Comics"
  },
  "cw": {
    "title": "ComicBook.com: 1970s stories",
    "url": "https://comicbook.com/comics/list/the-7-best-avengers-comic-book-stories-of-the-1970s-ranked/",
    "publication": "ComicBook.com editorial",
    "kind": "Editorial",
    "continuity": "Marvel Comics"
  },
  "cd": {
    "title": "ComicBook.com: debut date",
    "url": "https://comicbook.com/comics/feature/53-years-ago-marvels-best-villain-made-his-halloween-debut",
    "publication": "ComicBook.com editorial",
    "kind": "Editorial",
    "continuity": "Marvel Comics"
  },
  "cv": {
    "title": "ComicBook.com: versions ranked",
    "url": "https://comicbook.com/comics/list/the-10-most-powerful-versions-of-thanos-ranked/",
    "publication": "ComicBook.com editorial ranking",
    "kind": "Editorial",
    "continuity": "Marvel Comics"
  },
  "ge": {
    "title": "Marvel.com: Galactic empires",
    "url": "https://marvel.com/articles/comics/a-complete-guide-to-marvel-s-galactic-empires",
    "publication": "Marvel.com editorial",
    "kind": "Official",
    "continuity": "Marvel Comics"
  },
  "s138": {
    "title": "Marvel.com: Strange Tales #138",
    "url": "https://www.marvel.com/comics/issue/11059/read",
    "publication": "Marvel Comics issue reference",
    "kind": "Official",
    "continuity": "Marvel Comics"
  },
  "etw": {
    "title": "Wikipedia: Eternity",
    "url": "https://www.wikipedia.org/wiki/Eternity_(Marvel_Comics)",
    "publication": "Wikipedia reference article",
    "kind": "Reference",
    "continuity": "Marvel Comics"
  },
  "d5": {
    "title": "ComicBook.com: cosmic beings",
    "url": "https://comicbook.com/comics/list/5-marvel-beings-that-even-doctor-doom-has-to-be-careful-around/",
    "publication": "ComicBook.com editorial",
    "kind": "Editorial",
    "continuity": "Marvel Comics"
  },
  "ltm": {
    "title": "Wikipedia mirror: Living Tribunal",
    "url": "https://cavac.at/cavacopedia/Living%20Tribunal",
    "publication": "Mirror/reference encyclopedia",
    "kind": "Reference",
    "continuity": "Marvel Comics"
  }
} satisfies Record<string, Source>;
export type SourceId = keyof typeof sources;

export const entities: Entity[] = [
  {
    "id": "the-one-above-all",
    "name": "The One Above All",
    "category": "Supreme",
    "unverified": {
      "firstAppearance": "Concept used in several comics",
      "creators": "Various",
      "summary": "The creator figure above the Marvel multiverse.",
      "spoilerSummary": "",
      "editorialTier": "Incomparable",
      "abilities": "Creation",
      "limits": "No defined limits; portrayals vary"
    },
    "relatedSourceIds": [
      "toaa"
    ]
  },
  {
    "id": "living-tribunal",
    "name": "Living Tribunal",
    "category": "Abstract",
    "unverified": {
      "firstAppearance": "Strange Tales #157 (1967)",
      "creators": "Stan Lee, Marie Severin",
      "summary": "Multiversal judge who answers to the One Above All.",
      "spoilerSummary": "It dies opposing the Beyonders; Adam Warlock later takes the vacant post.",
      "editorialTier": "Cosmological",
      "abilities": "Judgement, reality control",
      "limits": "Bound to its office"
    },
    "relatedSourceIds": [
      "tri",
      "triw"
    ]
  },
  {
    "id": "eternity",
    "name": "Eternity",
    "category": "Abstract",
    "unverified": {
      "firstAppearance": "Strange Tales #138 (1965)",
      "creators": "Stan Lee, Steve Ditko",
      "summary": "The embodiment of a universe’s totality and of time.",
      "spoilerSummary": "Thanos, using the Heart of the Universe, overcomes it.",
      "editorialTier": "Universal or higher (varies by incarnation)",
      "abilities": "Cosmic awareness, reality control",
      "limits": "Has been overcome or imprisoned"
    },
    "relatedSourceIds": [
      "et",
      "etw",
      "s138"
    ]
  },
  {
    "id": "galactus",
    "name": "Galactus",
    "category": "Cosmic",
    "unverified": {
      "firstAppearance": "Fantastic Four #48 (1966)",
      "creators": "Stan Lee, Jack Kirby",
      "summary": "World-consuming being with a role in cosmic balance.",
      "spoilerSummary": "",
      "editorialTier": "Universal (varies with hunger)",
      "abilities": "Power Cosmic, energy projection",
      "limits": "Weakened by hunger; Ultimate Nullifier threat"
    },
    "relatedSourceIds": []
  },
  {
    "id": "thanos",
    "name": "Thanos",
    "category": "Villain",
    "unverified": {
      "firstAppearance": "Iron Man #55 (1973)",
      "creators": "Jim Starlin",
      "summary": "Titan of Eternals lineage, devoted to Death.",
      "spoilerSummary": "In The Infinity Gauntlet (1991) he erases half of all life.",
      "editorialTier": "Planetary+ base; far higher with the Gauntlet",
      "abilities": "Strength, durability, genius, energy",
      "limits": "Base form can be beaten; his own flaws undo victories"
    },
    "relatedSourceIds": [
      "wt",
      "im"
    ]
  },
  {
    "id": "thor",
    "name": "Thor",
    "category": "Hero",
    "unverified": {
      "firstAppearance": "Journey into Mystery #83 (1962)",
      "creators": "Stan Lee, Larry Lieber, Jack Kirby",
      "summary": "Asgardian god of thunder.",
      "spoilerSummary": "",
      "editorialTier": "Planetary and above",
      "abilities": "Strength, storms, Mjolnir, flight",
      "limits": "Magic, peers of godly power"
    },
    "relatedSourceIds": []
  },
  {
    "id": "hulk",
    "name": "Hulk",
    "category": "Hero",
    "unverified": {
      "firstAppearance": "Incredible Hulk #1 (1962)",
      "creators": "Stan Lee, Jack Kirby",
      "summary": "Bruce Banner’s gamma-born other self.",
      "spoilerSummary": "Immortal Hulk ties gamma to the One Below All.",
      "editorialTier": "Planetary (rises with rage)",
      "abilities": "Strength, regeneration",
      "limits": "Banner; mental manipulation"
    },
    "relatedSourceIds": []
  },
  {
    "id": "doctor-doom",
    "name": "Doctor Doom",
    "category": "Villain",
    "unverified": {
      "firstAppearance": "Fantastic Four #5 (1962)",
      "creators": "Stan Lee, Jack Kirby",
      "summary": "Ruler of Latveria who combines science and sorcery.",
      "spoilerSummary": "In Secret Wars (2015) he rules Battleworld as God Emperor.",
      "editorialTier": "Street to planetary; multiversal as God Emperor",
      "abilities": "Intellect, magic, armour",
      "limits": "Pride; rivalry with Reed Richards"
    },
    "relatedSourceIds": []
  },
  {
    "id": "scarlet-witch",
    "name": "Scarlet Witch",
    "category": "Hero",
    "unverified": {
      "firstAppearance": "X-Men #4 (1964)",
      "creators": "Stan Lee, Jack Kirby",
      "summary": "Wanda Maximoff, wielder of chaos magic.",
      "spoilerSummary": "At the end of House of M she removes most mutants’ powers.",
      "editorialTier": "Varies widely; reality-altering at peak",
      "abilities": "Chaos magic, probability",
      "limits": "Instability; control varies"
    },
    "relatedSourceIds": []
  },
  {
    "id": "jean-grey",
    "name": "Jean Grey",
    "category": "Hero",
    "unverified": {
      "firstAppearance": "X-Men #1 (1963)",
      "creators": "Stan Lee, Jack Kirby",
      "summary": "Omega-level telepath and telekinetic linked to the Phoenix Force.",
      "spoilerSummary": "",
      "editorialTier": "Planetary; cosmic with the Phoenix",
      "abilities": "Telepathy, telekinesis",
      "limits": "Phoenix corruption"
    },
    "relatedSourceIds": []
  },
  {
    "id": "spider-man",
    "name": "Spider-Man",
    "category": "Hero",
    "unverified": {
      "firstAppearance": "Amazing Fantasy #15 (1962)",
      "creators": "Stan Lee, Steve Ditko",
      "summary": "Peter Parker, a spider-powered New York hero.",
      "spoilerSummary": "",
      "editorialTier": "Street level",
      "abilities": "Agility, strength, spider-sense",
      "limits": "Human durability limits"
    },
    "relatedSourceIds": []
  },
  {
    "id": "molecule-man",
    "name": "Molecule Man",
    "category": "Cosmic",
    "unverified": {
      "firstAppearance": "Fantastic Four #20 (1963)",
      "creators": "Stan Lee, Jack Kirby",
      "summary": "Owen Reece, manipulator of matter and energy.",
      "spoilerSummary": "He is central to the 2015 Secret Wars resolution.",
      "editorialTier": "Multiversal in Secret Wars",
      "abilities": "Molecular control",
      "limits": "Psychological blocks"
    },
    "relatedSourceIds": []
  },
  {
    "id": "death",
    "name": "Death",
    "category": "Abstract",
    "unverified": {
      "firstAppearance": "Captain Marvel #26 (1973), modern form",
      "creators": "Mike Friedrich, Jim Starlin",
      "summary": "The embodiment of death, and the object of Thanos’s devotion.",
      "spoilerSummary": "In The Infinity Gauntlet he kills half of all life to court her.",
      "editorialTier": "Cosmic abstract (editorial)",
      "abilities": "Dominion over death",
      "limits": "Not established here"
    },
    "relatedSourceIds": [
      "md",
      "d5"
    ]
  }
];

export const claims: Claim[] = [
  {
    "id": "claim-1",
    "entityId": "living-tribunal",
    "incarnation": null,
    "text": "First appearance: Strange Tales #157, June 1967.",
    "confidence": "Strongly supported",
    "sourceIds": [
      "triw",
      "ge"
    ],
    "spoiler": false
  },
  {
    "id": "claim-2",
    "entityId": "living-tribunal",
    "incarnation": null,
    "text": "Created by Stan Lee, Marie Severin and Herb Trimpe.",
    "confidence": "Strongly supported",
    "sourceIds": [
      "triw"
    ],
    "spoiler": false
  },
  {
    "id": "claim-3",
    "entityId": "living-tribunal",
    "incarnation": null,
    "text": "Serves as the agent of the One Above All.",
    "confidence": "Strongly supported",
    "sourceIds": [
      "d5"
    ],
    "spoiler": false
  },
  {
    "id": "claim-4",
    "entityId": "living-tribunal",
    "incarnation": null,
    "text": "Prevents the Infinity Gems from being used in unison.",
    "confidence": "Strongly supported",
    "sourceIds": [
      "ltm"
    ],
    "spoiler": false
  },
  {
    "id": "claim-5",
    "entityId": "living-tribunal",
    "incarnation": null,
    "text": "Dies fighting the Beyonders, revealed during Time Runs Out.",
    "confidence": "Strongly supported",
    "sourceIds": [
      "ltm"
    ],
    "spoiler": true
  },
  {
    "id": "claim-6",
    "entityId": "living-tribunal",
    "incarnation": null,
    "text": "A version of Adam Warlock later takes the vacant post.",
    "confidence": "Strongly supported",
    "sourceIds": [
      "triw"
    ],
    "spoiler": true
  },
  {
    "id": "claim-7",
    "entityId": "eternity",
    "incarnation": null,
    "text": "First mentioned in Strange Tales #134; first appears in #138, November 1965.",
    "confidence": "Officially established",
    "sourceIds": [
      "et",
      "s138"
    ],
    "spoiler": false
  },
  {
    "id": "claim-8",
    "entityId": "eternity",
    "incarnation": null,
    "text": "Created by Stan Lee and Steve Ditko.",
    "confidence": "Strongly supported",
    "sourceIds": [
      "etw"
    ],
    "spoiler": false
  },
  {
    "id": "claim-9",
    "entityId": "eternity",
    "incarnation": null,
    "text": "Born when the previous universe died.",
    "confidence": "Officially established",
    "sourceIds": [
      "et"
    ],
    "spoiler": false
  },
  {
    "id": "claim-10",
    "entityId": "eternity",
    "incarnation": null,
    "text": "Answers only to the Living Tribunal.",
    "confidence": "Officially established",
    "sourceIds": [
      "ge"
    ],
    "spoiler": false
  },
  {
    "id": "claim-11",
    "entityId": "death",
    "incarnation": null,
    "text": "Modern form first appears in Captain Marvel #26 (1973), by Mike Friedrich and Jim Starlin.",
    "confidence": "Strongly supported",
    "sourceIds": [
      "d5"
    ],
    "spoiler": false
  },
  {
    "id": "claim-12",
    "entityId": "death",
    "incarnation": null,
    "text": "Resurrects Thanos because she believes life has grown excessive.",
    "confidence": "Officially established",
    "sourceIds": [
      "md"
    ],
    "spoiler": true
  },
  {
    "id": "claim-13",
    "entityId": "death",
    "incarnation": null,
    "text": "Thanos courts her by killing half of all life in Infinity Gauntlet #1.",
    "confidence": "Officially established",
    "sourceIds": [
      "md"
    ],
    "spoiler": true
  },
  {
    "id": "claim-14",
    "entityId": "thanos",
    "incarnation": "Classic",
    "text": "First appearance: The Invincible Iron Man #55, cover-dated February 1973.",
    "confidence": "Officially established",
    "sourceIds": [
      "im",
      "wt"
    ],
    "spoiler": false
  },
  {
    "id": "claim-15",
    "entityId": "thanos",
    "incarnation": "Classic",
    "text": "The issue went on sale on 31 October 1972, earlier than its cover date.",
    "confidence": "Strongly supported",
    "sourceIds": [
      "cd"
    ],
    "spoiler": false
  },
  {
    "id": "claim-16",
    "entityId": "thanos",
    "incarnation": "Classic",
    "text": "Created by Jim Starlin; the debut issue was co-scripted by Mike Friedrich.",
    "confidence": "Strongly supported",
    "sourceIds": [
      "wt"
    ],
    "spoiler": false
  },
  {
    "id": "claim-17",
    "entityId": "thanos",
    "incarnation": "Classic",
    "text": "An Eternal–Deviant warlord from Titan.",
    "confidence": "Strongly supported",
    "sourceIds": [
      "wt"
    ],
    "spoiler": false
  },
  {
    "id": "claim-18",
    "entityId": "thanos",
    "incarnation": "Classic",
    "text": "In the Thanos War (Iron Man #55, Captain Marvel #25–33, Avengers #125) he seeks the Cosmic Cube to win Death’s love.",
    "confidence": "Strongly supported",
    "sourceIds": [
      "cw"
    ],
    "spoiler": true
  },
  {
    "id": "claim-19",
    "entityId": "thanos",
    "incarnation": "Infinity Gauntlet",
    "text": "The Thanos Quest #1–2 (1990) follows his gathering of the gems.",
    "confidence": "Officially established",
    "sourceIds": [
      "md"
    ],
    "spoiler": false
  },
  {
    "id": "claim-20",
    "entityId": "thanos",
    "incarnation": "Infinity Gauntlet",
    "text": "In Infinity Gauntlet #1 (1991) he kills half of all life to court Death.",
    "confidence": "Officially established",
    "sourceIds": [
      "md"
    ],
    "spoiler": true
  },
  {
    "id": "claim-21",
    "entityId": "thanos",
    "incarnation": "Infinity Gauntlet",
    "text": "Nebula takes the Gauntlet, and Thanos helps the heroes against her.",
    "confidence": "Strongly supported",
    "sourceIds": [
      "eb"
    ],
    "spoiler": true
  },
  {
    "id": "claim-22",
    "entityId": "thanos",
    "incarnation": "The End",
    "text": "In Marvel Universe: The End (2003) the Heart of the Universe lets him overpower beings including the Living Tribunal.",
    "confidence": "Strongly supported",
    "sourceIds": [
      "cv"
    ],
    "spoiler": true
  },
  {
    "id": "claim-23",
    "entityId": "thanos",
    "incarnation": "The End",
    "text": "Whether this story counts as canon is contested; the cited ranking calls it non-canon.",
    "confidence": "Disputed",
    "sourceIds": [
      "cv"
    ],
    "spoiler": false
  }
];
