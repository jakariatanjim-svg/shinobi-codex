/* Shinobi Codex — Curated canonical Naruto / Shippūden entries omitted by the upstream Dattebayo API */

import type { Character } from "./types";

/**
 * Canonical characters from Part I & Shippūden that do not have a standalone
 * record in the upstream Dattebayo dataset (unlike Boruto: Two Blue Vortex
 * entries in `tbvData.ts`).
 *
 * Uses IDs starting at 91001 to stay completely separate from Dattebayo IDs
 * and Two Blue Vortex custom IDs (90001–90099).
 */
export const CURATED_CANON_CHARACTERS: Character[] = [
  {
    id: 91001,
    name: "Pain (Six Paths of Pain)",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/1/18/Deva_Mobile.png",
      "https://static.wikia.nocookie.net/naruto/images/2/27/Pain_at_Konoha.png",
      "https://static.wikia.nocookie.net/naruto/images/d/db/Pein_Rikud%C5%8D.png",
      "https://static.wikia.nocookie.net/naruto/images/3/3a/Six_Paths_Pain.png",
      "https://static.wikia.nocookie.net/naruto/images/0/0d/ShinraTensei.png",
      "https://static.wikia.nocookie.net/naruto/images/9/96/Chibaku_Tensei_orb.png",
      "https://static.wikia.nocookie.net/naruto/images/b/bc/Pain_And_Konan.PNG",
    ],
    debut: {
      manga: "Naruto Chapter #363",
      anime: "Naruto Shippūden Episode #125",
      novel: "Akatsuki Hiden: Evil Flowers in Full Bloom",
      movie: "Road to Ninja: Naruto the Movie",
      game: "Naruto Shippūden: Ultimate Ninja Heroes 3",
      appearsIn: "Anime, Manga, Novel, Game, Movie",
    },
    family: {
      "True Identity / Controller": "Nagato",
      "Deva Path Vessel": "Yahiko",
      "Second Animal Path Vessel": "Ajisai",
      "Former Mentor": "Jiraiya",
    },
    jutsu: [
      "Shinra Tensei",
      "Banshō Ten'in",
      "Chibaku Tensei",
      "Six Paths of Pain",
      "Six Paths Technique",
      "Deva Path",
      "Asura Path",
      "Human Path",
      "Animal Path",
      "Preta Path",
      "Naraka Path",
      "Outer Path",
      "Black Receiver",
      "Blocking Technique Absorption Seal",
      "Amplification Summoning Technique",
      "Summoning Rinnegan",
      "Asura Attack",
      "Flaming Arrow Warhead",
      "Flaming Arrow of Amazing Ability",
      "Rain Tiger at Will Technique",
      "Magic Lantern Body Technique",
      "Sealing Technique: Phantom Dragons Nine Consuming Seals",
      "Shapeshifting Technique",
      "Five-Seal Barrier",
      "Mirrored Sudden Attacker Technique",
      "Genjutsu Protect",
      "Sensing Technique",
      "Summoning Technique (Paths & Konan)",
    ],
    natureType: [
      "Fire Release",
      "Wind Release",
      "Lightning Release",
      "Earth Release",
      "Water Release",
      "Yang Release",
    ],
    tools: [
      "Black Receiver",
      "Akatsuki Ring (Zero / 零)",
    ],
    uniqueTraits: [
      "Six reanimated corpses remotely controlled by Nagato via embedded black chakra receivers, fronted by Yahiko's body as the Deva Path",
      "Shared Rinnegan field of vision connecting all six bodies, the King of Hell, and every Animal Path summon to eliminate blind spots",
      "Each body embodies a single branch of the Six Paths Technique: gravity, mechanised weaponry, soul extraction, immortal summons, ninjutsu absorption, and battlefield resurrection",
      "Overthrew Hanzō of the Salamander to rule Amegakure as a living god, defeated Jiraiya, captured the Six-Tails, and levelled Konohagakure during Pain's Assault",
    ],
    personal: {
      sex: "Male",
      status: "Deceased",
      age: {
        "Part II": "35",
      },
      kekkeiGenkai: ["Rinnegan"],
      classification: ["S-rank", "Sensor Type"],
      occupation: ["Akatsuki Leader", "Village Head"],
      affiliation: ["Amegakure", "Akatsuki"],
      partner: ["Konan"],
      titles: [
        "ペイン",
        "Leader of Akatsuki",
        "Six Paths of Pain",
        "God of Amegakure",
      ],
    },
    voiceActors: {
      japanese: [
        "Ken'yū Horiuchi",
        "Shiho Hisajima (Second Animal Path)",
      ],
      english: [
        "Troy Baker",
        "Matthew Mercer (Shippūden Episode 454+)",
        "Dave Wittenberg (Part I Episode 135)",
        "Stephanie Sheh (Second Animal Path)",
      ],
    },
  },
];
