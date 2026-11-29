/* Shinobi Codex v3.0 — Boruto: Two Blue Vortex (TBV) Manga Canon Update & Character Enrichments */

import type { Character } from "./types";

/**
 * Brand-new canon manga characters from Boruto: Naruto Next Generations &
 * Boruto: Two Blue Vortex (TBV) that are either missing from the base API or
 * introduced in the Two Blue Vortex manga arc.
 */
export const TBV_NEW_CHARACTERS: Character[] = [
  {
    id: 90001,
    name: "Jura",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/d/dc/Jura_Fullbody.png",
      "https://static.wikia.nocookie.net/naruto/images/3/3f/Jura_Infobox.png",
      "https://static.wikia.nocookie.net/naruto/images/2/23/Jura%27s_Tailed_Beast_Ball.png",
      "https://static.wikia.nocookie.net/naruto/images/2/24/Jura%27s_Wood_Release.png",
      "https://static.wikia.nocookie.net/naruto/images/b/b5/Jura_Defeats_Kawaki.png",
      "https://static.wikia.nocookie.net/naruto/images/c/c5/Jura_Kicks_Boruto.png",
    ],
    debut: {
      manga: "Boruto: Two Blue Vortex Chapter 4",
      appearsIn: "Manga (Two Blue Vortex)",
    },
    jutsu: [
      "Tailed Beast Ball",
      "Eye Tailed Beast Ball",
      "Wood Release: Wood Style Jutsu",
      "Claw Marks (Shinjutsu)",
      "Six Paths Levitation",
      "Divine Tree Assimilation",
    ],
    natureType: ["Wood Release", "Earth Release", "Water Release", "Yin–Yang Release"],
    uniqueTraits: [
      "Direct incarnation of the Ten-Tails' core consciousness",
      "Capable of firing compressed Tailed Beast Balls directly from his Rinnegan gaze",
      "Immense regeneration and Claw Mark spatial travel",
      "Neutralized Boruto's Rasengan Uzuhiko in the Land of Wind and deduced Naruto Uzumaki is still alive after clashing with Kawaki (Ch. 22–24)",
      "Studies human concepts of love and predatory evolution in Konoha before rushing back to the Shinju hideout upon sensing Boruto and Sarada's intrusion (Ch. 39)",
    ],
    personal: {
      species: "Divine Tree (Shinju)",
      status: "Alive",
      kekkeiGenkai: ["Rinnegan", "Wood Release"],
      classification: ["S-rank", "Sage", "Sensor Type", "Two Blue Vortex"],
      affiliation: ["Shinju", "Kara"],
      occupation: ["Leader of the Sentient Divine Trees"],
      titles: ["十羅", "Incarnation of the Ten-Tails", " Sovereign of the Shinju"],
    },
    rank: {
      ninjaRank: { "Two Blue Vortex": "Kage" },
    },
  },
  {
    id: 90002,
    name: "Hidari",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/7/74/Hidari_Fullbody.png",
      "https://static.wikia.nocookie.net/naruto/images/c/cf/Hidari_Infobox.png",
      "https://static.wikia.nocookie.net/naruto/images/6/66/Hidari%27s_Chidori.png",
      "https://static.wikia.nocookie.net/naruto/images/2/2f/Hidari_Attacks_Sarada.png",
      "https://static.wikia.nocookie.net/naruto/images/6/6b/Hidari_Vs_Konohamaru.png",
    ],
    debut: {
      manga: "Boruto: Two Blue Vortex Chapter 4",
      appearsIn: "Manga (Two Blue Vortex)",
    },
    family: {
      "Genetic / Chakra Template": "Sasuke Uchiha",
    },
    jutsu: [
      "Chidori",
      "Lightning Release: Chidori Spear",
      "Claw Marks (Shinjutsu)",
      "Fire Release: Great Fireball Technique",
      "Wood Release: Thorn Bind",
      "Six Paths Levitation",
    ],
    natureType: ["Lightning Release", "Fire Release", "Wood Release", "Yin Release"],
    uniqueTraits: [
      "Evolved from the Divine Tree that assimilated Sasuke Uchiha",
      "Inherits Sasuke's chakra signature and Chidori, yet lacks the Sharingan precognition",
      "Restored by Jura after his initial defeat by Boruto and uses body-wide Claw Marks for Kamui-like evasion against Code (Ch. 38)",
      "Unexpectedly intervened in the Shinju hideout to stop Code from gouging out Sarada's eyes, defying every future Kashin Koji foresaw (Ch. 38–39)",
    ],
    personal: {
      species: "Divine Tree (Shinju)",
      status: "Alive",
      clan: "Uchiha",
      kekkeiGenkai: ["Rinnegan", "Wood Release"],
      classification: ["S-rank", "Two Blue Vortex"],
      affiliation: ["Shinju", "Konohagakure"],
      titles: ["左", "Sasuke Shinju Clone", "Divine Tree Hidari"],
    },
    rank: {
      ninjaRank: { "Two Blue Vortex": "Kage" },
    },
  },
  {
    id: 90003,
    name: "Matsuri (Shinju)",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/d/d4/Matsuri_Chapter18_Fullbody.png",
      "https://static.wikia.nocookie.net/naruto/images/0/0e/Matsuri.png",
      "https://static.wikia.nocookie.net/naruto/images/2/24/Jura%27s_Wood_Release.png",
    ],
    debut: {
      manga: "Boruto: Two Blue Vortex Chapter 4",
      appearsIn: "Manga (Two Blue Vortex)",
    },
    family: {
      "Genetic / Chakra Template": "Moegi Kazamatsuri",
    },
    jutsu: [
      "Wood Release: Verdant Fang",
      "Wood Release: Great Forest Crumble",
      "Claw Marks (Shinjutsu)",
      "Earth Release",
      "Water Release",
    ],
    natureType: ["Wood Release", "Earth Release", "Water Release"],
    uniqueTraits: [
      "Sentient Divine Tree evolved from Moegi Kazamatsuri's absorbed chakra",
      "Targets Konohamaru Sarutobi due to Moegi's lingering emotional memories",
      "Clashed with Konohamaru in the Land of Wind before being cut down by Boruto, yielding the Thorn Soul Bulb that revived Moegi (Ch. 20–25)",
    ],
    personal: {
      species: "Divine Tree (Shinju)",
      status: "Deceased",
      kekkeiGenkai: ["Rinnegan", "Wood Release"],
      classification: ["S-rank", "Two Blue Vortex"],
      affiliation: ["Shinju"],
      titles: ["祭", "Moegi Shinju Clone", "Divine Tree Matsuri"],
    },
    rank: {
      ninjaRank: { "Two Blue Vortex": "Kage" },
    },
  },
  {
    id: 90004,
    name: "Ryū (Shinju)",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/7/7d/Ry%C5%AB_Infobox.png",
      "https://static.wikia.nocookie.net/naruto/images/4/42/Ry%C5%AB_Using_Iron_Sand.png",
      "https://static.wikia.nocookie.net/naruto/images/2/2c/Ry%C5%AB_Captures_Code.png",
    ],
    debut: {
      manga: "Boruto: Two Blue Vortex Chapter 13",
      appearsIn: "Manga (Two Blue Vortex)",
    },
    family: {
      "Genetic / Chakra Template": "Shinki",
    },
    jutsu: [
      "Magnet Release: Iron Sand Tsunami",
      "Iron Sand: Black Iron Wings",
      "Claw Marks (Shinjutsu)",
      "Wood Release",
    ],
    natureType: ["Magnet Release", "Wind Release", "Earth Release", "Lightning Release"],
    uniqueTraits: [
      "Born from the Thorn Soul Bulb created when Shinki sealed Gaara and was assimilated in Sunagakure",
      "Combines Shinki's Magnet Release Iron Sand with Ten-Tails Rinnegan and Claw Marks",
      "Battled Team 7 and Sunagakure shinobi in the Land of Wind, claiming Yodo's life before being obliterated by Sarada's Mangekyō Sharingan, yielding the Thorn Soul Bulb that restored Shinki (Ch. 19–25)",
    ],
    personal: {
      species: "Divine Tree (Shinju)",
      status: "Deceased",
      kekkeiGenkai: ["Rinnegan", "Magnet Release", "Wood Release"],
      classification: ["S-rank", "Two Blue Vortex"],
      affiliation: ["Shinju", "Sunagakure"],
      titles: ["粒", "Iron Sand Shinju", "Shinki Shinju Clone"],
    },
    rank: {
      ninjaRank: { "Two Blue Vortex": "Kage" },
    },
  },
  {
    id: 90005,
    name: "Mamushi",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/8/84/Mamushis_Color_TBV.png",
      "https://static.wikia.nocookie.net/naruto/images/8/8e/Mamushi_Infobox.png",
      "https://static.wikia.nocookie.net/naruto/images/7/76/Mamushi_Attacks_Boruto.png",
      "https://static.wikia.nocookie.net/naruto/images/8/8f/Mamushi_Multiplying.png",
    ],
    debut: {
      manga: "Boruto: Two Blue Vortex Chapter 4",
      appearsIn: "Manga (Two Blue Vortex)",
    },
    family: {
      "Genetic / Chakra Template": "Bug",
    },
    jutsu: [
      "Division",
      "Shinju Self-Division",
      "Claw Marks (Shinjutsu)",
      "Wood Release: Subterranean Roots",
      "Rinnegan Shared Vision",
    ],
    natureType: ["Wood Release", "Earth Release"],
    uniqueTraits: [
      "Evolved from Bug after he was devoured by a Claw Grime in Kara's hideout",
      "Target of obsession is Eida (Ada); capable of autonomous body division",
      "Invaded Konohagakure ahead of schedule with up to 200 chakra-masked clones to force Eida to expose herself via Senrigan before being overcome by Konoha's forces and Boruto (Ch. 28–34)",
    ],
    personal: {
      species: "Divine Tree (Shinju)",
      status: "Deceased",
      kekkeiGenkai: ["Rinnegan", "Wood Release"],
      classification: ["S-rank", "Two Blue Vortex"],
      affiliation: ["Shinju", "Kara"],
      titles: ["マムシ", "Divine Tree Mamushi"],
    },
    rank: {
      ninjaRank: { "Two Blue Vortex": "Kage" },
    },
  },
  {
    id: 90006,
    name: "Eida",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/c/c8/Ada_Artwork.png",
      "https://static.wikia.nocookie.net/naruto/images/4/4b/Ada_Using_Omnipotence.png",
      "https://static.wikia.nocookie.net/naruto/images/f/f6/Ada_Infobox_Image.png",
      "https://static.wikia.nocookie.net/naruto/images/e/ee/Ada_%26_Daemon.png",
      "https://static.wikia.nocookie.net/naruto/images/3/34/Ada_Enters_Konoha.png",
    ],
    debut: {
      manga: "Boruto Chapter 56",
      anime: "Boruto Episode 287",
      appearsIn: "Anime, Manga (Two Blue Vortex)",
    },
    family: {
      "Younger Brother": "Daemon",
      "Genetic Donor": "Shibai Ōtsutsuki",
      "Creator / Modifier": "Amado Sanzu",
    },
    jutsu: [
      "Omnipotence (Shinjutsu)",
      "SenriganClairvoyance (Past & Present Projection)",
      "Universal Infatuation Charm",
      "Levitation",
    ],
    uniqueTraits: [
      "Transplanted with the DNA of Shibai Ōtsutsuki by Amado",
      "Senrigan can observe any event currently happening anywhere in the world or dimensions, and any event in the past up to her birth",
      "Omnipotence rewrote the memories of humanity, swapping Boruto Uzumaki and Kawaki's lives",
      "Deduced that Mamushi could trace her location whenever she observed him through the Senrigan, surviving his 200-clone assault on Konoha with Daemon's protection (Ch. 28–34)",
    ],
    personal: {
      sex: "Female",
      age: { "Part I": "16", "Two Blue Vortex": "19" },
      status: "Alive",
      kekkeiGenkai: ["Senrigan"],
      classification: ["S-rank", "Sensor Type", "Two Blue Vortex"],
      affiliation: ["Kara", "Konohagakure"],
      partner: ["Daemon", "Code"],
      titles: ["エイダ", "All-Knowing Cyborg", "Wielder of Omnipotence"],
    },
    rank: {
      ninjaRank: { "Two Blue Vortex": "Kage" },
    },
  },
  {
    id: 90007,
    name: "Daemon",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/2/25/Daemon_infobox.png",
      "https://static.wikia.nocookie.net/naruto/images/e/ee/Ada_%26_Daemon.png",
      "https://static.wikia.nocookie.net/naruto/images/a/a8/Ada_Holding_Daemon.png",
    ],
    debut: {
      manga: "Boruto Chapter 59",
      anime: "Boruto Episode 291",
      appearsIn: "Anime, Manga (Two Blue Vortex)",
    },
    family: {
      "Older Sister": "Eida",
      "Genetic Donor": "Shibai Ōtsutsuki",
      "Creator / Modifier": "Amado Sanzu",
    },
    jutsu: [
      "Intent Reflection (Shinjutsu)",
      "Supreme Taijutsu",
      "Sensory Perception",
    ],
    uniqueTraits: [
      "Instantly and automatically reflects any attack or killing intent back onto the attacker when his palms touch another person",
      "Surpasses Jigen and Limitless Code in raw hand-to-hand speed and physical force",
      "Unleashed at full strength by Shikamaru to defend Eida during Mamushi's 200-clone invasion of Konohagakure (Ch. 31–33)",
    ],
    personal: {
      sex: "Male",
      age: { "Part I": "9", "Two Blue Vortex": "12" },
      status: "Alive",
      classification: ["S-rank", "Two Blue Vortex"],
      affiliation: ["Kara", "Konohagakure"],
      partner: ["Eida"],
      titles: ["デイモン", "Guardian of Eida", "Shinjutsu Reflector"],
    },
    rank: {
      ninjaRank: { "Two Blue Vortex": "Kage" },
    },
  },
  {
    id: 90008,
    name: "Shibai Ōtsutsuki",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/f/fd/Shibai_%C5%8Ctsutsuki.png",
      "https://static.wikia.nocookie.net/naruto/images/4/4b/Ada_Using_Omnipotence.png",
    ],
    debut: {
      manga: "Boruto Chapter 75",
      anime: "Boruto Episode 288",
      appearsIn: "Anime, Manga (Two Blue Vortex)",
    },
    jutsu: [
      "Omnipotence (Shinjutsu)",
      "Senrigan (Shinjutsu)",
      "Claw Marks (Shinjutsu)",
      "Intent Reflection (Shinjutsu)",
      "Ten Directions / Prescience (Shinjutsu)",
      "Dimensional Ascension",
    ],
    natureType: [
      "Wind Release",
      "Lightning Release",
      "Fire Release",
      "Water Release",
      "Earth Release",
      "Yin–Yang Release",
    ],
    uniqueTraits: [
      "Consumed countless Chakra Fruits across millennia and resurrected repeatedly through Karma",
      "Ascended to a higher dimension where a physical body is no longer required",
      "His discarded mortal remains were used by Amado to grant Shinjutsu to Eida, Daemon, Code, and Kashin Koji",
    ],
    personal: {
      species: "Celestial Being (Ōtsutsuki God)",
      status: "Ascended",
      clan: "Ōtsutsuki",
      kekkeiGenkai: ["Byakugan", "Rinnegan", "Senrigan"],
      classification: ["Sage", "S-rank", "Two Blue Vortex"],
      affiliation: ["Ōtsutsuki Clan"],
      titles: ["大筒木シバイ", "God of the Ōtsutsuki", "Progenitor of Shinjutsu"],
    },
    rank: {
      ninjaRank: { "Two Blue Vortex": "Kage" },
    },
  },
  {
    id: 90009,
    name: "Delta",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/7/7c/Delta_Infobox.png",
      "https://static.wikia.nocookie.net/naruto/images/2/2d/Delta%27s_Initial_Appearance.png",
    ],
    debut: {
      manga: "Boruto Chapter 15",
      anime: "Boruto Episode 157",
      appearsIn: "Anime, Manga (Two Blue Vortex)",
    },
    family: {
      "Genetic Source": "Akebi Sanzu",
      "Creator / Father": "Amado Sanzu",
    },
    jutsu: [
      "Destruction Beam",
      "Chakra-Absorbing Eye",
      "Body Weaponization (Scientific Ninja Tools)",
      "Runway Booster (Jet Propulsion Flight)",
      "Great Crushing Funeral",
      "Reverse Scale",
      "Rising Thorn",
    ],
    natureType: ["Yin Release"],
    tools: [
      "Absorbing Eye",
      "Microscopic Scientific Ninja Tools",
      "Spy Drone",
    ],
    uniqueTraits: [
      "Modified clone of Amado's late daughter Akebi Sanzu enhanced with Scientific Ninja Tools and Shibai Ōtsutsuki DNA",
      "Reprogrammed by Amado after his defection to serve as a high-tier combat ally protecting Konohagakure",
      "Supported Kawaki and Team 7 in the Land of Wind and teamed up with Sarada Uchiha to destroy Mamushi's clone swarm during the Konoha invasion (Ch. 22–33)",
    ],
    personal: {
      sex: "Female",
      status: "Alive",
      classification: ["S-rank", "Two Blue Vortex"],
      affiliation: ["Konohagakure", "Kara"],
      occupation: ["Konoha Combat Asset", "Kara Inner I (Former)"],
      titles: ["デルタ", "Embodiment of the Desire for Destruction"],
    },
  },
  {
    id: 90010,
    name: "Amado Sanzu",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/7/74/Amado.png",
      "https://static.wikia.nocookie.net/naruto/images/8/89/Amado%27s_Appearance.png",
    ],
    debut: {
      manga: "Boruto Chapter 26",
      anime: "Boruto Episode 179",
      appearsIn: "Anime, Manga (Two Blue Vortex)",
    },
    family: {
      Daughter: "Akebi Sanzu",
      "Creation / Clone": "Delta",
      Creation: "Koji Kashin",
    },
    jutsu: [
      "Shibai Ōtsutsuki DNA Transplantation",
      "Combat Limiter Calibration",
      "Emergency Shutdown Commands",
      "Scientific Ninja Tool Engineering",
    ],
    natureType: ["Yin Release"],
    tools: [
      "Microscopic Scientific Ninja Tools",
      "Suppressant Drugs",
      "Cyborg Maintenance Pods",
    ],
    uniqueTraits: [
      "Former head of Kara's Research and Development Division who defected to Konohagakure's Scientific Ninja Weapons Team",
      "Engineered Kashin Koji, Delta, Eida, Daemon, and Kawaki's limiters using Shibai Ōtsutsuki's mortal remains in pursuit of reviving his daughter Akebi",
      "Removed Kawaki's offensive combat limiters under duress (Ch. 19–22) and later captured Kashin Koji to force a Ten Directions future update (Ch. 36)",
    ],
    personal: {
      sex: "Male",
      age: { "Part I": "56", "Two Blue Vortex": "59" },
      status: "Alive",
      classification: ["Two Blue Vortex"],
      affiliation: ["Konohagakure", "Kara"],
      team: ["Scientific Ninja Weapons Team"],
      occupation: ["Chief Scientific Ninja Tools Researcher", "Kara Inner (Former)"],
      titles: ["三途アマド", "Architect of Kara's Cyborgs"],
    },
  },
  {
    id: 90011,
    name: "Sumire Kakei",
    images: [
      "https://static.wikia.nocookie.net/naruto/images/f/f9/Sumire_Vortex.png",
      "https://static.wikia.nocookie.net/naruto/images/1/12/Sumire_Kakei.png",
    ],
    debut: {
      manga: "Boruto Chapter 18",
      anime: "Boruto Episode 1",
      appearsIn: "Anime, Manga (Two Blue Vortex)",
    },
    family: {
      Father: "Tanuki Shigaraki",
      Mother: "Hakobe Shigaraki",
      Summon: "Nue",
    },
    jutsu: [
      "Summoning Technique (Nue)",
      "Water Release: Water Bullet Technique",
      "Water Release: Spirit Wave",
      "Water Release: Water Wall",
      "Scientific Ninja Tool Engineering",
    ],
    natureType: ["Water Release"],
    uniqueTraits: [
      "Immune to Eida's Omnipotence rewrite alongside Sarada Uchiha",
      "Assistant researcher on Konoha's Scientific Ninja Weapons Team under Katasuke Tōno and Amado Sanzu",
      "Rebuilt Sasuke's sword for Boruto into a Scientific Ninja Katana that automatically sustains Uchiha Style Kenjutsu: Hagoromo for registered wielders while draining intruders' chakra (Ch. 28)",
    ],
    personal: {
      sex: "Female",
      age: { "Part I": "12", "Two Blue Vortex": "15" },
      status: "Alive",
      classification: ["Two Blue Vortex"],
      affiliation: ["Konohagakure"],
      team: ["Scientific Ninja Weapons Team", "Team 15"],
      occupation: ["Scientific Ninja Weapons Team Researcher"],
      titles: ["筧スミレ", "Class Rep"],
    },
    rank: {
      ninjaRank: { "Part I": "Genin", "Two Blue Vortex": "Genin" },
    },
  },
];

export interface TbvCharacterUpdate {
  extraJutsu?: string[];
  extraNatures?: string[];
  extraKekkei?: string[];
  extraClassifications?: string[];
  extraOccupation?: string[];
  extraJinchuriki?: string[];
  extraTraits?: string[];
  extraTools?: string[];
  ageUpdate?: Record<string, string>;
  rankUpdate?: Record<string, string>;
  titlesUpdate?: string[];
  statusUpdate?: string;
}

const AMADO_UPDATE: TbvCharacterUpdate = {
  extraJutsu: [
    "Shibai Ōtsutsuki DNA Transplantation",
    "Combat Limiter Calibration",
    "Emergency Shutdown Commands",
    "Scientific Ninja Tool Engineering",
  ],
  extraClassifications: ["Two Blue Vortex"],
  extraOccupation: ["Chief Scientific Ninja Tools Researcher", "Kara Inner (Former)"],
  extraTools: ["Microscopic Scientific Ninja Tools", "Suppressant Drugs"],
  extraTraits: [
    "Former head of Kara's Research and Development Division now working with Konohagakure's Scientific Ninja Weapons Team",
    "Engineered Kashin Koji, Delta, Eida, Daemon, and Kawaki's limiters using Shibai Ōtsutsuki's remains in pursuit of reviving his daughter Akebi",
    "Removed Kawaki's offensive combat limiters under duress (Ch. 19–22) and later captured Kashin Koji to force a Ten Directions future update (Ch. 36)",
  ],
  ageUpdate: { "Part I": "56", "Two Blue Vortex": "59" },
  statusUpdate: "Alive",
};

/**
 * Enrichments merged onto existing API characters so that Boruto, Kawaki,
 * Sarada, Himawari, Koji Kashin, Code, Mitsuki, Shikamaru, Konohamaru, Inojin,
 * Delta, Amado, Sumire, Kurama, Naruto, and Sasuke include their Two Blue
 * Vortex (TBV) jutsu, classifications, roles, ages, and statuses.
 */
export const TBV_CHARACTER_UPDATES: Record<string, TbvCharacterUpdate> = {
  "Boruto Uzumaki": {
    extraJutsu: [
      "Rasengan Uzuhiko",
      "Flying Thunder God Technique (Boruto Variant)",
      "Uchiha Style Kenjutsu: Hagoromo",
      "True Essence Karma (Momoshiki Pact)",
      "Lightning Release: Purple Lightning",
      "Uchiha Style Kenjutsu",
      "Wind Release: Breakthrough",
      "Vanishing Rasengan",
      "Compression Rasengan",
      "Karma Rift (Space–Time Ninjutsu)",
    ],
    extraNatures: ["Lightning Release", "Wind Release", "Water Release"],
    extraKekkei: ["Jōgan", "Byakugan (Karma)"],
    extraClassifications: ["S-rank", "Missing-nin", "Two Blue Vortex"],
    extraTraits: [
      "Trained for two years by Sasuke Uchiha and subsequently by Kashin Koji using Ten Directions foresight",
      "Channels the planetary rotation of the Earth itself into Rasengan Uzuhiko for permanent equilibrium disruption",
      "Teleports across dimensions and battlefields via custom metal badges marked with Flying Thunder God formulae",
      "Slew Matsuri in the Land of Wind and clashed 1-on-1 with Jura before escaping with Kawaki (Ch. 21–24)",
      "Struck a desperate pact with Momoshiki (promising his body once Jura falls) and consciously reactivated Karma with an auto-chakra-flowing Scientific Ninja Katana rebuilt by Sumire Kakei to sustain Uchiha Style Kenjutsu: Hagoromo (Ch. 25–34)",
      "Stormed the Shinju hideout to rescue Sarada from Code and Hidari, slashing Code's face and landing Uzuhiko before teleporting out ahead of Jura (Ch. 38–39)",
    ],
    extraTools: [
      "Upgraded Scientific Ninja Katana (Sumire-Forged)",
      "Sasuke's Kusanagi Sword",
      "Flying Thunder God Metal Badges",
      "Sasuke's Cloak",
    ],
    ageUpdate: { "Academy Graduate": "11", "Part I": "12", "Two Blue Vortex": "15" },
    rankUpdate: { "Part I": "Genin", "Two Blue Vortex": "Kage" },
    titlesUpdate: ["うずまきボルト", "Shadow Defender of Konoha", "Wielder of Rasengan Uzuhiko"],
  },
  Kawaki: {
    extraJutsu: [
      "Sukunahikona (Shinjutsu)",
      "Daikokuten (Shinjutsu)",
      "Limiter Removal (Maximum Offensive Calibration)",
      "Body Transformation (Scientific Ninja Tool)",
      "Karma Blast",
      "Black Receiver Rods",
      "Six Paths Flight",
      "Fire Release: Searing Migraine",
    ],
    extraKekkei: ["Kokugan"],
    extraClassifications: ["S-rank", "Two Blue Vortex"],
    extraTraits: [
      "Full vessel of Isshiki Ōtsutsuki's genetic data and Kokugan dōjutsu",
      "Sealed Naruto Uzumaki and Hinata Hyūga inside the timeless Daikokuten dimension to protect Naruto from the Ōtsutsuki",
      "Forced Amado to remove his combat limiters — shifting his cyborg body from high defense to maximum offensive power — allowing him to pressure Jura in the Land of Wind at the risk of overheating in prolonged battles (Ch. 19–34)",
      "Visited Naruto and Hinata inside Daikokuten to apologize without releasing them, vowed to protect Himawari, and was tapped by Kashin Koji to stop Momoshiki if he seizes Boruto (Ch. 38–39)",
    ],
    ageUpdate: { "Part I": "14", "Two Blue Vortex": "17" },
    rankUpdate: { "Two Blue Vortex": "Kage" },
  },
  "Sarada Uchiha": {
    extraJutsu: [
      "Mangekyō Sharingan: Ōhirume",
      "Chidori",
      "Lightning Release: Chidori Stream",
      "Fire Release: Great Fireball Technique",
      "Cherry Blossom Impact",
      "Lightning Ball",
    ],
    extraKekkei: ["Sharingan", "Mangekyō Sharingan"],
    extraClassifications: ["Two Blue Vortex"],
    extraTraits: [
      "Immune to Eida's Omnipotence rewrite alongside Sumire Kakei",
      "Awakened the sun-shaped Mangekyō Sharingan ability Ōhirume, conjuring up to four miniature black-hole gravity spheres that selectively pull and crush designated targets while sparing allies",
      "Obliterated the Shinju Ryū single-handedly with Ōhirume in the Land of Wind after Yodo's death and confessed her feelings for Boruto to Sumire (Ch. 20–25)",
      "Destroyed dozens of Mamushi's clones alongside Delta as severe Mangekyō vision blur began, then survived Code's abduction to the Shinju hideout until Hidari spared her eyes and Boruto rescued her (Ch. 31–39)",
    ],
    ageUpdate: { "Part I": "12", "Two Blue Vortex": "15" },
    rankUpdate: { "Part I": "Genin", "Two Blue Vortex": "Jōnin" },
  },
  "Himawari Uzumaki": {
    extraJutsu: [
      "Nine-Tails Chakra Mode (Reincarnated Kurama)",
      "Tailed Beast Ball",
      "Instantaneous Bijū Regeneration",
      "Gentle Fist: Lock-On",
      "Eight Trigrams Palm",
    ],
    extraKekkei: ["Byakugan"],
    extraClassifications: ["Jinchūriki", "Two Blue Vortex"],
    extraTraits: [
      "Reincarnated host of Kurama (Nine-Tails), with higher chakra affinity than any prior jinchūriki due to her Uzumaki and Hyūga lineage",
      "Can heal fatal injuries on others (such as Inojin Yamanaka) and clash directly with Jura's Tailed Beast Balls",
      "Trains with Kurama to master her nature as a chakra incarnation, fought Mamushi's clones with Team 10, and stood by her faith in Boruto during tense talks with Kawaki (Ch. 25–39)",
    ],
    ageUpdate: { "Part I": "10", "Two Blue Vortex": "13" },
    rankUpdate: { "Two Blue Vortex": "Jōnin" },
  },
  "Koji Kashin": {
    extraJutsu: [
      "Ten Directions / Prescience (Shinjutsu)",
      "Sage Mode (Perfect Toad Sage)",
      "True Fire of Samadhi",
      "Ultra-Big Ball Rasengan",
      "Summoning: Steam Toad",
    ],
    extraClassifications: ["Sage", "S-rank", "Two Blue Vortex"],
    extraTraits: [
      "Genetic clone of Jiraiya created by Amado Sanzu",
      "Awakened Shibai Ōtsutsuki's Shinjutsu 'Ten Directions' (Jippō) during his near-death battle with Isshiki, allowing him to perceive all possible future timelines",
      "Strained Boruto's trust by concealing Yodo's death and urging Lord Kobu's death during Mamushi's raid (Ch. 21, 31)",
      "After Amado disrupted his foresight and Hidari diverged from all foreseen futures, reached out directly to Kawaki as a safeguard against Momoshiki taking over Boruto (Ch. 36–39)",
    ],
    rankUpdate: { "Two Blue Vortex": "Kage" },
    statusUpdate: "Alive",
  },
  Code: {
    extraJutsu: [
      "Claw Marks (Shinjutsu)",
      "White Karma Augmentation",
      "Claw Grime Army Creation",
    ],
    extraClassifications: ["S-rank", "Two Blue Vortex"],
    extraTraits: [
      "Had his combat limiters removed by Amado, pushing his base power past Jigen",
      "Inadvertently triggered the evolution of the Ten-Tails into the sentient Divine Trees (Jura, Hidari, Matsuri, Ryū, Mamushi)",
      "Exposed Boruto's teleportation-marker trap and abducted Sarada Uchiha to the Shinju hideout, where he clashed with Hidari and Sarada before Boruto slashed his face and hit him with Uzuhiko (Ch. 36–39)",
    ],
    rankUpdate: { "Two Blue Vortex": "Kage" },
  },
  Mitsuki: {
    extraJutsu: [
      "Sage Mode (Snake Sage Transformation)",
      "Sage Art: Great Snake Lightning",
      "Lightning Release: Snake Lightning",
      "Wind Release: Breakthrough",
    ],
    extraClassifications: ["Sage", "Two Blue Vortex"],
    extraTraits: [
      "Fought alongside Team 7 and Sunagakure shinobi against Ryū in the Land of Wind, guarding Sarada and helping secure Shinki's Thorn Soul Bulb (Ch. 19–22)",
      "Later stood firm under Lord Kobu's political interrogation in Konoha, refusing to betray Shikamaru (Ch. 39)",
    ],
    ageUpdate: { "Part I": "12", "Two Blue Vortex": "15" },
    rankUpdate: { "Two Blue Vortex": "Jōnin" },
  },
  "Naruto Uzumaki": {
    statusUpdate: "Incapacitated",
  },
  "Hinata Hyūga": {
    statusUpdate: "Incapacitated",
  },
  "Sasuke Uchiha": {
    statusUpdate: "Incapacitated",
  },
  Kurama: {
    extraClassifications: ["Two Blue Vortex"],
    extraJinchuriki: ["Himawari Uzumaki"],
    extraTraits: [
      "Reincarnated directly inside Himawari Uzumaki following his Baryon Mode demise, displaying higher chakra compatibility with her Uzumaki–Hyūga lineage than any previous host",
      "Trains Himawari inside her mental realm to control her nature as a chakra incarnation during the Shinju crisis (Ch. 9–25)",
    ],
    statusUpdate: "Alive",
  },
  "Shikamaru Nara": {
    extraJutsu: [
      "Shadow Possession Technique",
      "Shadow Strangle Technique",
      "Shadow–Neck Binding Technique",
      "Shadow Sewing Technique",
    ],
    extraClassifications: ["Two Blue Vortex"],
    extraOccupation: ["Acting Eighth Hokage", "Hokage's Advisor (Former)"],
    extraTraits: [
      "Serves as Acting Eighth Hokage of Konohagakure following Naruto Uzumaki's disappearance, withholding formal inauguration while Naruto's fate remains unresolved",
      "Deduced through logic that Eida's Omnipotence altered memories and secretly coordinates with Boruto Uzumaki and Kashin Koji against the Shinju",
      "Orchestrated Konoha's defense against Mamushi by deploying Eida as bait and unleashing Daemon while withstanding Land of Fire Daimyo proxy Lord Kobu's investigation (Ch. 28–39)",
    ],
    ageUpdate: { "Two Blue Vortex": "35" },
    rankUpdate: { "Two Blue Vortex": "Kage" },
    titlesUpdate: ["Eighth Hokage (Acting)"],
    statusUpdate: "Alive",
  },
  "Konohamaru Sarutobi": {
    extraJutsu: [
      "Wind Release: Rasen Barricade",
      "Double Wind Release: Rasen Barricade",
      "Big Ball Rasengan",
      "Fire Release: Ash Pile Burning",
      "Summoning: Enra",
    ],
    extraClassifications: ["Two Blue Vortex"],
    extraOccupation: ["Hokage's Chief Aide", "Team 7 Captain"],
    extraTraits: [
      "Innovated Wind Release: Rasen Barricade — a defensive dual-Rasengan wind shield capable of cancelling Hidari's Chidori (Ch. 11)",
      "Serves as Shikamaru's chief aide and Team 7 field leader; led the Land of Wind mission against Matsuri and retrieved her Thorn Soul Bulb to revive Moegi Kazamatsuri (Ch. 19–25)",
    ],
    ageUpdate: { "Two Blue Vortex": "30" },
    rankUpdate: { "Two Blue Vortex": "Jōnin" },
    statusUpdate: "Alive",
  },
  "Inojin Yamanaka": {
    extraJutsu: [
      "Mind Body Transmission Formation",
      "Mind Body Switch Technique",
      "Super Beast Imitating Drawing",
      "Sensory Perception Technique",
    ],
    extraClassifications: ["Sensor Type", "Two Blue Vortex"],
    extraTraits: [
      "Developed Mind Body Transmission Formation under Kashin Koji's guidance, turning linked allies into vibration-sensing receivers able to detect Mamushi's chakra-suppressed clones (Ch. 27–31)",
      "Survived a fatal injury from Jura thanks to Himawari's Kurama healing and played a decisive sensory role defending Konoha during Mamushi's 200-clone raid",
    ],
    ageUpdate: { "Two Blue Vortex": "15" },
    rankUpdate: { "Two Blue Vortex": "Chūnin" },
    statusUpdate: "Alive",
  },
  Delta: {
    extraJutsu: [
      "Destruction Beam",
      "Chakra-Absorbing Eye",
      "Body Weaponization (Scientific Ninja Tools)",
      "Runway Booster (Jet Propulsion Flight)",
      "Great Crushing Funeral",
      "Reverse Scale",
      "Rising Thorn",
    ],
    extraClassifications: ["S-rank", "Two Blue Vortex"],
    extraOccupation: ["Konoha Combat Asset", "Kara Inner I (Former)"],
    extraTools: ["Absorbing Eye", "Microscopic Scientific Ninja Tools", "Spy Drone"],
    extraTraits: [
      "Modified clone of Amado's daughter Akebi Sanzu reprogrammed after Amado's defection to fight as an ally of Konohagakure",
      "Aided Kawaki and Team 7 in the Land of Wind and fought beside Sarada Uchiha to wipe out Mamushi's clones during the Konoha invasion (Ch. 22–33)",
    ],
    statusUpdate: "Alive",
  },
  Amado: AMADO_UPDATE,
  "Amado Sanzu": AMADO_UPDATE,
  "Sumire Kakei": {
    extraJutsu: [
      "Summoning Technique (Nue)",
      "Water Release: Water Bullet Technique",
      "Water Release: Spirit Wave",
      "Scientific Ninja Tool Engineering",
    ],
    extraClassifications: ["Two Blue Vortex"],
    extraOccupation: ["Scientific Ninja Weapons Team Researcher"],
    extraTraits: [
      "Immune to Eida's Omnipotence rewrite alongside Sarada Uchiha",
      "Rebuilt Boruto's sword into an auto-chakra-flowing Scientific Ninja Katana that maintains Uchiha Style Kenjutsu: Hagoromo for Boruto, Sasuke, and Sumire while draining unauthorized wielders (Ch. 28)",
    ],
    ageUpdate: { "Part I": "12", "Two Blue Vortex": "15" },
    rankUpdate: { "Two Blue Vortex": "Genin" },
    statusUpdate: "Alive",
  },
  "Moegi Kazamatsuri": {
    statusUpdate: "Alive",
  },
  Moegi: {
    statusUpdate: "Alive",
  },
  Shinki: {
    statusUpdate: "Alive",
  },
  Gaara: {
    statusUpdate: "Alive",
  },
  Yodo: {
    statusUpdate: "Deceased",
  },
  Bug: {
    statusUpdate: "Deceased",
  },
};
