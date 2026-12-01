/* Shinobi Codex v3.0 — Authored Era Timelines with Era-Specific Visuals & Two Blue Vortex Updates.
   Each entry documents a canonical form/era of a character with the Chakra
   Index it commands and its era-specific artwork URL. */

import type { CharacterVersion } from "./types";

export const VERSION_TIMELINES: Record<string, CharacterVersion[]> = {
  "Naruto Uzumaki": [
    {
      eraLabel: "Academy Student",
      ageValue: "12",
      powerIndex: 18,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/8/8b/FIRST_NARUTO.jpg",
      description:
        "The dead-last of his class. Failed the graduation exam three times and could not produce a single clean clone, but learned the Multiple Shadow Clone Technique from the Scroll of Seals in one night.",
      powerContext: "Enormous chakra pool with almost no control. One forbidden technique to his name.",
      notes: ["Multiple Shadow Clone Technique", "Kurama sealed, no access", "Ninja registration 012607"],
    },
    {
      eraLabel: "Part I — Genin",
      ageValue: "12–13",
      powerIndex: 38,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/d/d6/Naruto_Part_I.png",
      description:
        "Team 7 under Kakashi. Learns tree-walking and water-walking, taps the Nine-Tails' chakra in bursts of rage, and finishes the era by mastering the Rasengan under Jiraiya.",
      powerContext: "Rasengan complete, one-tail cloak accessible but uncontrolled.",
      notes: ["Rasengan mastered", "Wind Release affinity confirmed", "Defeated Neji, Gaara, Kabuto"],
    },
    {
      eraLabel: "Part II — Sage Mode",
      ageValue: "15–17",
      powerIndex: 74,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/d/d3/Hero_of_the_Hidden_Leaf.PNG",
      description:
        "Returns from two and a half years with Jiraiya, then trains at Mount Myōboku after Jiraiya's death. Achieves perfect Sage Mode and creates the Wind Release: Rasenshuriken — the first new jutsu he invents alone.",
      powerContext: "Senjutsu-enhanced strength, speed and perception. Rasenshuriken severs chakra pathways.",
      notes: ["Sage Mode perfected", "Wind Release: Rasenshuriken", "Defeated all Six Paths of Pain"],
    },
    {
      eraLabel: "Nine-Tails Chakra Mode",
      ageValue: "16–17",
      powerIndex: 86,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/d/dd/Naruto_Uzumaki%21%21.png",
      description:
        "Wins control of Kurama's chakra at the Falls of Truth and reconciles with the fox during the Fourth Shinobi World War, unlocking a golden cloak with vastly amplified speed and reflexes.",
      powerContext: "Reaction speed rivalling the Fourth Raikage. Chakra arms allow ranged manipulation.",
      notes: ["Kurama partnership formed", "Tailed Beast Ball", "Chakra shared with the Allied Forces"],
    },
    {
      eraLabel: "Six Paths Sage Mode",
      ageValue: "17",
      powerIndex: 97,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/a/a5/Asura_Kurama_Mode.png",
      description:
        "Granted Hagoromo Ōtsutsuki's Yang seal. Wields Truth-Seeking Balls, senses the chakra of every tailed beast and fights Kaguya Ōtsutsuki alongside Sasuke.",
      powerContext: "All nine tailed-beast chakras, flight, Six Paths Senjutsu. Peak wartime output.",
      notes: ["Truth-Seeking Balls", "Six Paths: Ultra-Big Ball Rasenshuriken", "Sealed Kaguya with Sasuke"],
    },
    {
      eraLabel: "Seventh Hokage",
      ageValue: "32+ (Boruto era)",
      powerIndex: 93,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/0/05/Delta_Vs_Naruto.png",
      description:
        "Leads Konohagakure as the Seventh Hokage. Balances village administration with fatherhood to Boruto and Himawari, and adopts Kawaki. Still the strongest active shinobi in the village.",
      powerContext: "Full Kurama link retained; combat time reduced by administrative duty.",
      notes: ["Seventh Hokage", "Father to Boruto and Himawari", "Guardian of Kawaki"],
    },
    {
      eraLabel: "Baryon Mode",
      ageValue: "Boruto era peak",
      powerIndex: 100,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/4/4e/Baryon_Mode.png",
      description:
        "A last-resort fusion that burns Naruto's and Kurama's chakra like nuclear fuel. Every strike drains the opponent's lifespan on contact — used to defeat Isshiki Ōtsutsuki at the cost of Kurama's life. Through Two Blue Vortex Chapter 38, Naruto and Hinata remain sealed inside Kawaki's timeless Daikokuten dimension even as Jura deduces Naruto is still alive.",
      powerContext: "Highest recorded output of any shinobi. Consumes the user's lifespan while active.",
      notes: [
        "Defeated Isshiki Ōtsutsuki",
        "Kurama died sustaining it (later reincarnated in Himawari)",
        "Still sealed in Daikokuten through TBV Chapter 38; Jura deduces he is alive",
      ],
    },
  ],

  "Sasuke Uchiha": [
    {
      eraLabel: "Part I — Genin",
      ageValue: "12–13",
      powerIndex: 40,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/5/51/Sasuke_Part_I.png",
      description:
        "The last loyal Uchiha, driven by the massacre of his clan. Awakens the two-tomoe Sharingan against Haku and learns the Chidori from Kakashi before defecting to Orochimaru.",
      powerContext: "Two-tomoe Sharingan, Chidori twice per day, elite taijutsu.",
      notes: ["Sharingan awakened", "Chidori learned", "Cursed Seal of Heaven"],
    },
    {
      eraLabel: "Part II — Taka",
      ageValue: "15–16",
      powerIndex: 78,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/1/13/Sasuke_Part_2.png",
      description:
        "Kills Orochimaru, then Itachi, and learns the truth of the Uchiha massacre. Forms Taka and awakens the Mangekyō Sharingan with Amaterasu and Susanoo.",
      powerContext: "Mangekyō Sharingan — Amaterasu, Blaze Release, incomplete Susanoo, Kirin.",
      notes: ["Killed Orochimaru and Itachi", "Mangekyō awakened", "Kirin used against Itachi"],
    },
    {
      eraLabel: "Eternal Mangekyō",
      ageValue: "16–17",
      powerIndex: 88,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/7/79/Eternal_Mangeky%C5%8D_Armoured_Susanoo.png",
      description:
        "Takes Itachi's eyes to gain the Eternal Mangekyō Sharingan, removing the blindness penalty and completing the Perfect Susanoo — a full-bodied avatar with a sword and bow.",
      powerContext: "Perfect Susanoo, unlimited Mangekyō use, Blaze Release: Kagutsuchi shaping.",
      notes: ["Eternal Mangekyō Sharingan", "Perfect Susanoo", "Rejoined the Allied Forces"],
    },
    {
      eraLabel: "Rinnegan",
      ageValue: "17",
      powerIndex: 96,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/e/ec/Sasuke_Uchiha%27s_Sharingan_Legend_Wiki.png",
      description:
        "Receives Hagoromo's Yin seal and awakens the six-tomoe Rinnegan in his left eye, gaining Amenotejikara space-time swapping and the ability to seal Kaguya with Naruto.",
      powerContext: "Rinnegan + Eternal Mangekyō, Indra's Arrow, Amenotejikara, Six Paths Chakra.",
      notes: ["Amenotejikara", "Indra's Arrow", "Sealed Kaguya with Naruto"],
    },
    {
      eraLabel: "Two Blue Vortex — Rogue Master",
      ageValue: "33+ (Two Blue Vortex)",
      powerIndex: 93,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/b/b7/Sasuke_Part_3.png",
      description:
        "Defies Omnipotence out of trust in his daughter Sarada, flees Konoha with Boruto and trains him in every Uchiha sword and lightning technique before sacrificing himself against Code and the Claw Grimes — spawning Hidari. Remains sealed in a Divine Tree through Chapter 39, though Hidari's unexpected intervention to protect Sarada hints that traces of Sasuke's will may linger.",
      powerContext: "Mastered kenjutsu and single-eye Eternal Mangekyō; passed his Kusanagi sword to Boruto.",
      notes: [
        "Trained Boruto for 1+ year",
        "Slashed Code's left eye while defending Boruto",
        "Still trapped in a Divine Tree through TBV Chapter 39 while Hidari remains active",
      ],
    },
  ],

  "Boruto Uzumaki": [
    {
      eraLabel: "Academy Prodigy",
      ageValue: "11",
      powerIndex: 36,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/4/4f/Boruto_training_with_Naruto.png",
      description:
        "Son of the Seventh Hokage and Hinata Hyūga. Commands three nature transformations before graduating the Academy and subconsciously adds Wind Release to the Rasengan.",
      powerContext: "Shadow Clones, Lightning/Wind/Water Release, Jōgan awakening against Nue.",
      notes: ["Graduated with top marks", "Awakened Jōgan", "Trained under Sasuke Uchiha"],
    },
    {
      eraLabel: "Part I — Karma Vessel",
      ageValue: "12",
      powerIndex: 72,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/d/de/Boruto_Infobox.png",
      description:
        "Deals the finishing blow to Momoshiki Ōtsutsuki with a Parent and Child Rasengan and is branded with the Karma seal, gaining ninjutsu absorption and space-time rifts.",
      powerContext: "Karma seal Stage 1–2, Vanishing Rasengan, Compression Rasengan.",
      notes: ["Defeated Momoshiki Ōtsutsuki", "Branded with Karma", "Member of Team 7"],
    },
    {
      eraLabel: "True Ōtsutsuki Vessel",
      ageValue: "12",
      powerIndex: 86,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/1/19/Boruto_vs._Naruto.png",
      description:
        "Killed by Kawaki to stop Momoshiki and revived when Momoshiki rewrites the remaining 18% of his Karma into Boruto's organs — making Boruto 100% biologically Ōtsutsuki before Eida's Omnipotence turns the world against him.",
      powerContext: "100% Ōtsutsuki physiology, True Essence Karma, hunted worldwide after Omnipotence.",
      notes: ["100% Ōtsutsuki genetic conversion", "Left eye scarred saving Sarada", "Exiled with Sasuke"],
    },
    {
      eraLabel: "Two Blue Vortex — Shadow Defender",
      ageValue: "15 (Two Blue Vortex)",
      powerIndex: 98,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/8/8c/Rasengan_Uzuhiko.png",
      description:
        "Returns to Konoha after three years of training under Sasuke Uchiha and Kashin Koji (using Ten Directions future sight). Overwhelms Limitless Code with Rasengan Uzuhiko, rescues Konohamaru in the Land of Wind by cutting down Matsuri, and confronts Jura directly — surviving even after Jura neutralizes Uzuhiko before escaping alongside Kawaki.",
      powerContext: "Rasengan Uzuhiko (planetary rotation chakra), Flying Thunder God, Purple Lightning, Uchiha Kenjutsu.",
      notes: [
        "Defeated Code and slew Matsuri in the Land of Wind",
        "Battled Jura 1-on-1 (Jura countered Rasengan Uzuhiko)",
        "Escaped the Land of Wind with Kawaki and Team 7",
      ],
    },
    {
      eraLabel: "Two Blue Vortex — Momoshiki Pact & Shinju War",
      ageValue: "15 (TBV Ch. 25–39)",
      powerIndex: 99,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/c/c5/Jura_Kicks_Boruto.png",
      description:
        "Recognizing that Jura cannot be defeated alone, Boruto strikes a desperate pact with Momoshiki — offering his body once Jura falls — and consciously reactivates Karma alongside a Scientific Ninja Katana rebuilt by Sumire Kakei to auto-sustain Uchiha Style Kenjutsu: Hagoromo against Mamushi's 200-clone invasion of Konoha. After Code exposes his trap and abducts Sarada, Boruto storms the Shinju hideout, slashes Code's face, lands Uzuhiko, and teleports Sarada to safety moments before Jura returns.",
      powerContext:
        "Deliberate Karma activation via Momoshiki pact, Sumire-upgraded Hagoromo katana, Flying Thunder God, Rasengan Uzuhiko.",
      notes: [
        "Struck a conditional pact with Momoshiki (Ch. 25)",
        "Reactivated Karma with Sumire's auto-chakra-flowing Hagoromo blade against Mamushi (Ch. 28–34)",
        "Rescued Sarada from Code & Hidari inside the Shinju hideout (Ch. 38–39)",
      ],
    },
  ],

  Kawaki: [
    {
      eraLabel: "Kara Vessel (IX)",
      ageValue: "14",
      powerIndex: 68,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/e/ef/Kawaki_infobox.png",
      description:
        "Purchased and brutally modified by Jigen as the vessel for Isshiki Ōtsutsuki. Escapes Kara's airship, defeats Garō, and is taken in by Naruto Uzumaki as a son.",
      powerContext: "Scientific Ninja Tool body morphing, Karma seal resonance with Boruto.",
      notes: ["Adopted by Naruto Uzumaki", "Defeated Garō", "Shared Karma resonance"],
    },
    {
      eraLabel: "Two Blue Vortex — Kokugan & Limiters Removed",
      ageValue: "17 (Two Blue Vortex)",
      powerIndex: 96,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/3/33/Kawaki_Part_II.png",
      description:
        "Wields Isshiki's full Kokugan dōjutsu while keeping Naruto and Hinata sealed inside Daikokuten. After learning Amado had capped his attack power in favor of defense, Kawaki forces Amado to remove his combat limiters (Ch. 19–22) — unleashing overwhelming offensive power to pressure Jura in the Land of Wind and fight Mamushi's clone swarm (at the risk of overheating in prolonged bouts). Through Chapter 39, he visits sealed Naruto and Hinata without releasing them, vows to protect Himawari, and is tapped by Kashin Koji as the contingency against a Momoshiki takeover.",
      powerContext:
        "Kokugan (8 spokes), Sukunahikona shrinking, Daikokuten storage, limiters removed for maximum offensive output.",
      notes: [
        "Forced Amado to remove his offensive combat limiters (Ch. 19–22)",
        "Pressured Jura in the Land of Wind and fought Mamushi's swarm before overheating (Ch. 23–34)",
        "Visited sealed Naruto & Hinata in Daikokuten; tapped by Koji against Momoshiki (Ch. 38–39)",
      ],
    },
  ],

  "Sarada Uchiha": [
    {
      eraLabel: "Part I — Team 7 Captain",
      ageValue: "12",
      powerIndex: 62,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/9/9a/Sarada_Infobox.png",
      description:
        "Daughter of Sasuke and Sakura. Combines Sharingan precognition with her mother's chakra-enhanced strength and masters the Chidori to destroy Boro's core.",
      powerContext: "Three-Tomoe Sharingan, Chidori, Cherry Blossom Impact, Fire Release.",
      notes: ["Destroyed Boro's regeneration core", "Promoted to team leader", "Immune to Omnipotence"],
    },
    {
      eraLabel: "Two Blue Vortex — Mangekyō Sharingan: Ōhirume",
      ageValue: "15 (Two Blue Vortex)",
      powerIndex: 91,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/2/2f/Hidari_Attacks_Sarada.png",
      description:
        "Unleashes her sun-shaped Mangekyō Sharingan technique Ōhirume in the Land of Wind after Yodo's death — conjuring miniature black-hole spheres with selective gravitational pull to obliterate the Shinju Ryū single-handedly (Ch. 21). After admitting her feelings for Boruto to Sumire (Ch. 25), she teams up with Delta against Mamushi's clones in Konoha as severe Mangekyō vision blur sets in (Ch. 31). Later abducted by Code to the Shinju hideout, she fights Code and Hidari until Hidari spares her eyes and Boruto rescues her (Ch. 36–39).",
      powerContext: "Mangekyō Sharingan: Ōhirume (up to 4 selective black-hole gravity orbs), Chidori Stream, Fire Release.",
      notes: [
        "Awakened Ōhirume and obliterated Ryū solo in the Land of Wind (Ch. 21)",
        "Destroyed ~20 Mamushi clones alongside Delta as Mangekyō vision blur began (Ch. 31–32)",
        "Abducted by Code to the Shinju hideout; spared by Hidari and rescued by Boruto (Ch. 36–39)",
      ],
    },
  ],

  "Himawari Uzumaki": [
    {
      eraLabel: "Part I — Prodigy",
      ageValue: "10",
      powerIndex: 32,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/f/f7/Himawari_Part_I.png",
      description:
        "Awakened the Byakugan without prior training on the day of Naruto's Hokage inauguration, knocking both Naruto and Kurama unconscious with a single Gentle Fist strike.",
      powerContext: "Untrained Byakugan, Gentle Fist tenketsu targeting.",
      notes: ["Awakened Byakugan at age 8", "Knocked out Naruto & Kurama", "Enrolled at the Ninja Academy"],
    },
    {
      eraLabel: "Two Blue Vortex — Kurama Jinchūriki",
      ageValue: "13 (Two Blue Vortex)",
      powerIndex: 92,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/8/86/Himawari_Part_II.png",
      description:
        "Discovers that Kurama reincarnated directly inside her body, healing Inojin's lethal wound and clashing with Jura during his first raid on Konoha. Following the Land of Wind crisis, she trains closely with Kurama to master her nature as a chakra incarnation (Ch. 25), fights alongside Team 10 during Mamushi's 200-clone assault on Konoha (Ch. 28–33), and stands firm in her faith in Boruto during a tense dinner with Kawaki (Ch. 38–39).",
      powerContext: "Reincarnated Kurama link, Tailed Beast Ball, instantaneous regeneration of self and allies.",
      notes: [
        "Reincarnated Nine-Tails Jinchūriki; fought Jura 1-on-1",
        "Trained with Kurama and fought Mamushi's clones with Team 10 (Ch. 25–33)",
        "Reaffirmed her belief in Boruto despite Kawaki's warning about Momoshiki (Ch. 39)",
      ],
    },
  ],

  Jura: [
    {
      eraLabel: "Two Blue Vortex — Sovereign Shinju",
      ageValue: "Newly Awakened (TBV)",
      powerIndex: 100,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/d/dc/Jura_Fullbody.png",
      description:
        "Leader of the autonomous Divine Trees (Shinju) and direct embodiment of the Ten-Tails. After raiding Konoha and overwhelming Kawaki and Himawari, he descends on the Land of Wind to hunt Boruto — effortlessly nullifying Rasengan Uzuhiko (Ch. 22) and deducing during his clash with Kawaki that Naruto Uzumaki is still alive (Ch. 24). Through Chapter 39, he studies human concepts of love and predatory evolution with Konoha bookseller Furuta before rushing back to the Shinju hideout upon sensing Boruto and Sarada's intrusion.",
      powerContext: "Eye-cast Tailed Beast Balls, Uzuhiko nullification, Wood Release, Rinnegan, Claw Marks.",
      notes: [
        "Countered Boruto's Rasengan Uzuhiko in the Land of Wind (Ch. 22)",
        "Deduced Naruto Uzumaki is still alive after facing Kawaki (Ch. 24)",
        "Distracted in Konoha by Furuta on Shikamaru's orders before returning to the hideout (Ch. 39)",
      ],
    },
  ],

  Hidari: [
    {
      eraLabel: "Two Blue Vortex — Sasuke Shinju",
      ageValue: "Newly Awakened (TBV)",
      powerIndex: 96,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/7/74/Hidari_Fullbody.png",
      description:
        "Born when Sasuke Uchiha was assimilated by a Divine Tree while protecting Boruto. After Jura reclaimed his Thorn Soul Bulb and restored him, Hidari remained active at the Shinju hideout. When Code abducts Sarada and brings her there, Hidari engages both in a three-way battle using Claw Mark intangibility — yet unexpectedly stops Code from gouging out Sarada's eyes, calling it cruel right before Boruto arrives to rescue her (Ch. 37–39).",
      powerContext: "Chidori, Claw Mark intangibility, Rinnegan, Wood Release.",
      notes: [
        "Cloned from Sasuke Uchiha and restored by Jura after his first defeat",
        "Uses Claw Marks across his body for Kamui-like evasion against Code (Ch. 38)",
        "Unexpectedly stopped Code from blinding Sarada, diverging from Koji's foreseen futures (Ch. 38–39)",
      ],
    },
  ],

  Eida: [
    {
      eraLabel: "Kara Inner & Konoha Resident",
      ageValue: "16",
      powerIndex: 95,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/c/c8/Ada_Artwork.png",
      description:
        "Awakened from cryostasis by Code and relocated to Konohagakure. Her Senrigan observes any event in the present or past since her birth.",
      powerContext: "Senrigan all-seeing projection, passive universal charm.",
      notes: ["Senrigan dōjutsu", "Protected by Daemon", "Moved to Konohagakure"],
    },
    {
      eraLabel: "Two Blue Vortex — Omnipotence",
      ageValue: "19 (Two Blue Vortex)",
      powerIndex: 97,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/4/4b/Ada_Using_Omnipotence.png",
      description:
        "Unleashes Omnipotence in response to Kawaki's wish, rewriting global human memory. Warned by Kashin Koji that Mamushi is hunting her (Ch. 25), she deduces Mamushi can trace her location whenever she watches him through the Senrigan and endures Shikamaru's high-risk bait strategy as Daemon and Konoha repel Mamushi's 200-clone invasion (Ch. 28–34).",
      powerContext: "Omnipotence (planet-scale reality/memory rewrite), Senrigan.",
      notes: [
        "Rewrote global human memory",
        "Deduced Mamushi's eye-contact counter to her Senrigan (Ch. 31)",
        "Survived Mamushi's 200-clone assault on Konoha with Daemon's protection (Ch. 28–34)",
      ],
    },
  ],

  "Koji Kashin": [
    {
      eraLabel: "Kara Inner (II)",
      ageValue: "Adult",
      powerIndex: 88,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/f/f2/Koji.png",
      description:
        "Created by Amado from Jiraiya's cells for the sole purpose of assassinating Jigen. Forces Isshiki Ōtsutsuki to resurrect prematurely in Jigen's imperfect vessel using True Fire of Samadhi and Perfect Toad Sage Mode.",
      powerContext: "Perfect Sage Mode, True Fire of Samadhi, Ultra-Big Ball Rasengan.",
      notes: ["Clone of Jiraiya", "Forced Isshiki's resurrection", "Escaped via Reverse Summoning"],
    },
    {
      eraLabel: "Two Blue Vortex — Ten Directions",
      ageValue: "Two Blue Vortex",
      powerIndex: 94,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/e/e7/Sage_Mode_Koji.png",
      description:
        "Awakened Shibai Ōtsutsuki's Shinjutsu 'Ten Directions' (Prescience) and mentored Boruto during the timeskip. Coordinates Konoha's Shinju defense alongside Shikamaru, though Boruto's trust fractures after Koji conceals Yodo's death (Ch. 21) and advocates letting Lord Kobu die during Mamushi's raid (Ch. 31). After Amado tampers with his foresight (Ch. 36) and Hidari acts outside every predicted future, Koji reaches out directly to Kawaki in Chapter 39 to prepare for Momoshiki's takeover.",
      powerContext: "Ten Directions future-sight Shinjutsu, Toad surveillance network, Sage Mode.",
      notes: [
        "Mentored Boruto and coordinated Shikamaru's Shinju countermeasures",
        "Foresight disrupted by Amado and shifting timelines (Ch. 36–39)",
        "Recruited Kawaki as a contingency against Momoshiki taking over Boruto (Ch. 39)",
      ],
    },
  ],

  "Kakashi Hatake": [
    {
      eraLabel: "Child Prodigy",
      ageValue: "5–13",
      powerIndex: 48,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/3/3c/Kakashi_Hatake_full_%28Younger%29.png",
      description:
        "Graduated the Academy at five and made Chūnin at six. Son of the White Fang, he lived by the rulebook until Obito's death taught him that abandoning comrades makes you worse than trash.",
      powerContext: "Chakra-flow tantō, early Chidori development, no Sharingan yet.",
      notes: ["Chūnin at age 6", "Jōnin at 12", "Received Obito's Sharingan at 13"],
    },
    {
      eraLabel: "Part I — Team 7 Sensei",
      ageValue: "26–27",
      powerIndex: 70,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/2/27/Kakashi_Hatake.png",
      description:
        "The Copy Ninja, credited with over a thousand techniques. Leads Team 7 through the bell test, the Land of Waves and the Chūnin Exams while hiding chronic Sharingan fatigue.",
      powerContext: "Sharingan copy, Raikiri, Summoning: Ninken tracking pack.",
      notes: ["Copied 1000+ jutsu", "Raikiri", "Anbu veteran"],
    },
    {
      eraLabel: "Part II — Mangekyō",
      ageValue: "29–31",
      powerIndex: 82,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/8/8f/Kakashi_vs_Kakuzu.png",
      description:
        "Awakens the Mangekyō Sharingan and masters Kamui, warping targets into another dimension. Fights Pain, Obito and the Ten-Tails as a war-front division commander.",
      powerContext: "Kamui long-range and short-range, chakra-limited to a handful of uses.",
      notes: ["Kamui mastered", "Third Division commander", "Briefly Six Paths-empowered"],
    },
    {
      eraLabel: "Sixth Hokage",
      ageValue: "32+",
      powerIndex: 66,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/4/42/HokageKakashi.png",
      description:
        "Takes the hat after the war, rebuilding Konoha and eventually handing leadership to Naruto. Loses both Sharingan permanently but invents Purple Lightning.",
      powerContext: "Purple Lightning, tactics and decades of Kage-level command experience.",
      notes: ["Sixth Hokage", "Invented Purple Lightning", "Advises Konoha leadership"],
    },
  ],

  "Sakura Haruno": [
    {
      eraLabel: "Part I — Genin",
      ageValue: "12–13",
      powerIndex: 22,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/6/64/Sakura_Part_1.png",
      description:
        "Top of the class in written theory with flawless chakra control, but the weakest of Team 7 in the field. Cuts her hair during the Forest of Death to defend her teammates.",
      powerContext: "Perfect chakra control, genjutsu resistance, minimal offence.",
      notes: ["Best written scores", "Genjutsu dispelling", "Chose to train under Tsunade"],
    },
    {
      eraLabel: "Part II — Tsunade's Apprentice",
      ageValue: "15–17",
      powerIndex: 62,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/b/ba/Sakurap2.png",
      description:
        "Trains under the Fifth Hokage to become a medical ninja whose chakra-enhanced strength shatters the ground. Poisons and kills Sasori of the Red Sand alongside Chiyo.",
      powerContext: "Cherry Blossom Impact, Chakra Scalpel, antidote synthesis.",
      notes: ["Killed Sasori", "Medical ninjutsu mastery", "Chakra-enhanced strength"],
    },
    {
      eraLabel: "Hundred Healings & New Era",
      ageValue: "17–32+",
      powerIndex: 79,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/a/a5/Sakura_Part_III.png",
      description:
        "Releases the Strength of a Hundred Seal she spent three years storing, standing beside Naruto and Sasuke against Kaguya. Heads Konoha Hospital through the Two Blue Vortex era, overseeing Moegi Kazamatsuri's recovery after her revival from the Divine Tree (Ch. 25).",
      powerContext: "Byakugō regeneration, Katsuyu summoning, Head of Konoha Medical Corps.",
      notes: [
        "Strength of a Hundred Seal",
        "Head of Konoha Hospital; treated revived Moegi (Ch. 25)",
        "Mother of Sarada Uchiha",
      ],
    },
  ],

  Gaara: [
    {
      eraLabel: "Part I — Shukaku's Host",
      ageValue: "12–13",
      powerIndex: 58,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/2/20/Gaara_in_Part_I.png",
      description:
        "A jinchūriki raised as a weapon and taught that he existed only to love himself. Kills without hesitation until Naruto's words during the Konoha Crush break the cycle.",
      powerContext: "Automatic sand shield, Sand Coffin, partial Shukaku transformation.",
      notes: ["Shukaku jinchūriki", "Absolute Defence", "Defeated by Naruto"],
    },
    {
      eraLabel: "Part II — Fifth Kazekage",
      ageValue: "15–17",
      powerIndex: 84,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/0/0f/Gaara_Part_II.png",
      description:
        "Becomes the youngest Kazekage in Sunagakure's history. Captured by Deidara and killed by the Akatsuki's extraction, then revived by Chiyo's life-transfer technique.",
      powerContext: "Kage-level sand control across an entire battlefield; Shukaku extracted.",
      notes: ["Fifth Kazekage", "Died and was revived", "Allied Shinobi Forces commander"],
    },
    {
      eraLabel: "Two Blue Vortex — Veteran Kazekage",
      ageValue: "32+",
      powerIndex: 87,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/1/1b/Gaara_Part_III.png",
      description:
        "Defends Sunagakure alongside Shinki during Matsuri and the Claw Grimes' raid before Shinki seals Gaara in Iron Sand to save his life. After Team 7 and Sunagakure defeat Ryū and revive Shinki in Chapter 25, Gaara is confirmed safe though still recovering unconscious from the sealing jutsu.",
      powerContext: "Refined Magnet Release sand, decades of Kage-level command experience.",
      notes: [
        "Adoptive father to Shinki; reconciled with Shukaku",
        "Protected by Shinki's Iron Sand seal during the Sunagakure raid",
        "Confirmed safe but still unconscious after Shinki's revival (Ch. 25)",
      ],
    },
  ],

  Jiraiya: [
    {
      eraLabel: "Team Hiruzen & Sannin",
      ageValue: "6–35",
      powerIndex: 70,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/1/1f/Jiraiya_Young.png",
      description:
        "Earns the title Sannin after surviving Hanzō of the Salamander during the Second Shinobi World War. Trains the Ame orphans — Nagato, Yahiko and Konan — then mentors Minato Namikaze.",
      powerContext: "Full toad summoning, Rasengan taught to Minato, elite fūinjutsu.",
      notes: ["Named Sannin by Hanzō", "Taught Minato", "Trained the Ame Orphans"],
    },
    {
      eraLabel: "Toad Sage",
      ageValue: "50–54",
      powerIndex: 88,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/b/bf/Jiraiya_SM_Naruto_Mobile.png",
      description:
        "Travels the world gathering intelligence and writing novels while training Naruto. Enters imperfect Sage Mode with Fukasaku and Shima fused to his shoulders.",
      powerContext: "Sage Mode with the Two Great Sage Toads, Sage Art: Goemon, Needle Jizō.",
      notes: ["Sage Mode", "Naruto's godfather and master", "Genetic template for Kashin Koji"],
    },
  ],

  "Itachi Uchiha": [
    {
      eraLabel: "Anbu Captain & Massacre",
      ageValue: "7–13",
      powerIndex: 84,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/e/e9/Itachi_Child_OL.png",
      description:
        "Graduated the Academy at seven, made Anbu captain at thirteen, and chose the village over the clan to prevent a civil war — sparing Sasuke alone.",
      powerContext: "Mangekyō Sharingan — Tsukuyomi, Amaterasu, Susanoo.",
      notes: ["Academy graduate at 7", "Anbu captain at 13", "Joined Akatsuki as a double agent"],
    },
    {
      eraLabel: "Akatsuki & Edo Tensei",
      ageValue: "17–21",
      powerIndex: 93,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/1/18/Itachi%27s_armoured_Susanoo.png",
      description:
        "Wields the Totsuka Blade and Yata Mirror in his final duel with Sasuke, and later breaks Kabuto's Edo Tensei during the Fourth Shinobi World War using Izanami.",
      powerContext: "Complete Susanoo with Totsuka Blade & Yata Mirror, Izanami.",
      notes: ["Totsuka Blade & Yata Mirror", "Ended Edo Tensei", "Reconciled with Sasuke"],
    },
  ],

  "Madara Uchiha": [
    {
      eraLabel: "Warring States & Valley of the End",
      ageValue: "Adult",
      powerIndex: 92,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/f/fd/Madara.png",
      description:
        "Co-founds Konohagakure with Hashirama Senju and later clashes with him at the Valley of the End with a Susanoo-armoured Nine-Tails.",
      powerContext: "Eternal Mangekyō Sharingan, Perfect Susanoo, Nine-Tails control.",
      notes: ["Co-founded Konoha", "Rival of Hashirama", "Eternal Mangekyō Sharingan"],
    },
    {
      eraLabel: "Ten-Tails Jinchūriki",
      ageValue: "Peak",
      powerIndex: 100,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/9/93/Madara%27s_New_Form.png",
      description:
        "Awakens dual Rinnegan and the Rinne Sharingan as the Ten-Tails' jinchūriki, casting the Infinite Tsukuyomi across the world.",
      powerContext: "Six Paths Senjutsu, Limbo: Border Jail, Truth-Seeking Balls.",
      notes: ["Defeated all Five Kage", "Ten-Tails jinchūriki", "Cast Infinite Tsukuyomi"],
    },
  ],

  "Shikamaru Nara": [
    {
      eraLabel: "Part I — Tactical Prodigy",
      ageValue: "12–13",
      powerIndex: 38,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/4/44/Shikamaru_Part_I.png",
      description:
        "The only Genin from his class promoted to Chūnin after the Chūnin Exams, demonstrating a 200+ IQ tactical mind against Temari and leading the Sasuke Recovery Team.",
      powerContext: "Shadow Possession Technique, battlefield strategy and trap design.",
      notes: ["Promoted to Chūnin at age 12", "Led the Sasuke Recovery Mission", "Member of Team Asuma"],
    },
    {
      eraLabel: "Part II — Master Strategist",
      ageValue: "15–17",
      powerIndex: 66,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/9/9a/Shikamaru_Nara.png",
      description:
        "Avenges Asuma Sarutobi by outsmarting and burying the immortal Akatsuki member Hidan alone, then serves as chief strategist for the Allied Shinobi Forces during the Fourth Shinobi World War.",
      powerContext: "Shadow Strangle, Shadow Sewing, Chakra Blades, large-scale war tactics.",
      notes: ["Defeated Hidan solo", "Chief strategist after Shikaku's death", "Advisor to Kakashi and Naruto"],
    },
    {
      eraLabel: "Two Blue Vortex — Acting Eighth Hokage",
      ageValue: "35 (Two Blue Vortex)",
      powerIndex: 76,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/5/55/Shikamaru_Part_III.png",
      description:
        "Assumes leadership of Konohagakure as Acting Eighth Hokage after Naruto's disappearance, refusing formal inauguration while holding out hope for his friend. Uses pure deduction to pierce Eida's Omnipotence, secretly works with Boruto and Kashin Koji against the Shinju, orchestrates the bait-and-Daemon counterattack against Mamushi's 200-clone raid, and defends Konoha's covert strategy against Daimyo proxy Lord Kobu (Ch. 1–39).",
      powerContext: "Acting Eighth Hokage command, refined Nara shadow arts, unparalleled strategic deduction.",
      notes: [
        "Acting Eighth Hokage of Konohagakure",
        "Secretly collaborates with Boruto and Kashin Koji despite Omnipotence",
        "Defended Konoha against Mamushi while facing Lord Kobu's political probe (Ch. 28–39)",
      ],
    },
  ],

  "Konohamaru Sarutobi": [
    {
      eraLabel: "Part I–II — Naruto's Rival",
      ageValue: "8–12",
      powerIndex: 42,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/3/37/Konohamaru_Sarutobi.png",
      description:
        "Grandson of the Third Hokage who mastered the Rasengan from Naruto and brought down the Naraka Path of Pain during Konoha's darkest hour.",
      powerContext: "Rasengan, Shadow Clone Technique, Fire Release: Ash Pile Burning.",
      notes: ["Defeated the Naraka Path of Pain", "Student of Naruto Uzumaki", "Sarutobi Clan heir"],
    },
    {
      eraLabel: "Two Blue Vortex — Chief Aide & Team 7 Captain",
      ageValue: "30 (Two Blue Vortex)",
      powerIndex: 78,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/b/b1/Konohamaru_Part_3.png",
      description:
        "Serves as Shikamaru's chief aide and field commander of Team 7. Unveils his original defensive jutsu Wind Release: Rasen Barricade to repel Hidari's Chidori in Konoha (Ch. 11), leads the Land of Wind expedition against Matsuri, and recovers Matsuri's Thorn Soul Bulb after Boruto's intervention to revive Moegi Kazamatsuri (Ch. 19–25).",
      powerContext: "Double Wind Release: Rasen Barricade, Big Ball Rasengan, Enra summoning, elite Jōnin command.",
      notes: [
        "Blocked Hidari's Chidori with Wind Release: Rasen Barricade (Ch. 11)",
        "Led the Land of Wind mission against Matsuri and Ryū (Ch. 19–22)",
        "Revived Moegi Kazamatsuri using Matsuri's Thorn Soul Bulb (Ch. 25)",
      ],
    },
  ],

  "Pain (Six Paths of Pain)": [
    {
      eraLabel: "Deva Path (Tendō)",
      ageValue: "Part II",
      badgeLabel: "Path I · Pod 壱 · Gravity",
      powerIndex: 92,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/2/27/Pain_at_Konoha.png",
      description:
        "Created from the body of Nagato's late best friend Yahiko, the Deva Path serves as the public face, voice, and tactical leader of Akatsuki. Wears the Zero (零) ring and commands attractive and repulsive gravitational forces capable of flattening an entire Great Village in a single blast.",
      powerContext:
        "Shinra Tensei (Almighty Push, 5s cooldown), Banshō Ten'in (Universal Pull), Chibaku Tensei (Planetary Devastation), Rain Tiger at Will.",
      notes: [
        "Vessel: Yahiko — most cherished and heavily protected of all six bodies",
        "Obliterated Konohagakure with a full-power Shinra Tensei",
        "Trapped Eight-Tails-cloaked Naruto inside Chibaku Tensei before falling to a final Rasengan",
      ],
    },
    {
      eraLabel: "Asura Path (Shuradō)",
      ageValue: "Part II",
      badgeLabel: "Path II · Pod 弐 · Mechanised Arsenal",
      powerIndex: 82,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/c/c5/Asura_Path.png",
      description:
        "An armoured puppet-like warrior formed from an itinerant puppeteer Jiraiya once encountered. Can morph its body into six arms, three faces, a serrated tail-blade, homing missiles, rocket-propelled fists, and a devastating chakra cannon capable of levelling city blocks.",
      powerContext:
        "Asura Attack chakra cannon, Flaming Arrow Warhead, Flaming Arrow of Amazing Ability, detachable limbs and jet propulsion.",
      notes: [
        "Severed Jiraiya's left arm in a single ambush strike in Amegakure",
        "Pushed Kakashi Hatake and the Akimichi father-son duo to their limits during Pain's Assault",
        "Shattered in one Sage Mode Rasengan strike when Naruto arrived in Konoha",
      ],
    },
    {
      eraLabel: "Human Path (Ningendō)",
      ageValue: "Part II",
      badgeLabel: "Path III · Pod 参 · Soul Extraction",
      powerIndex: 76,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/a/a3/Human_Pain.png",
      description:
        "Fashioned from a Takigakure shinobi who once taught children to survive war. Specialises in lethal close-quarters interrogation: placing a single hand on a target's head instantly reads their mind and tears their soul straight out of their body.",
      powerContext:
        "Instant mind-reading, lethal soul extraction, high-speed hand-to-hand taijutsu capable of catching Sage Mode strikes.",
      notes: [
        "Extracted Shizune's soul to uncover Naruto's location on Mount Myōboku",
        "Intercepted Jiraiya's Sage Mode punch bare-handed through shared Rinnegan vision",
        "Destroyed by Naruto Uzumaki's Wind Release: Rasenshuriken",
      ],
    },
    {
      eraLabel: "Animal Path (Chikushōdō)",
      ageValue: "Part II",
      badgeLabel: "Path IV · Pod 四 · Summoning",
      powerIndex: 84,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/b/bf/Naruto_vs_Animal_Path.png",
      description:
        "Commands an army of immortal, Rinnegan-linked giant beasts without blood sacrifices or hand seals — including the multiplying Giant Multi-Headed Dog, chameleon, bird, rhino, panda, ox, crab, and centipede. Originally a Fūma clan shinobi defeated by Jiraiya, later replaced by Amegakure kunoichi Ajisai for Pain's Assault on Konoha.",
      powerContext:
        "Amplification Summoning Technique, Summoning Rinnegan, seamless summoning of Konan and all other Paths of Pain.",
      notes: [
        "First vessel (Fūma shinobi) was killed by Jiraiya and sent to Konoha for autopsy",
        "Second vessel (Ajisai) led the Diversion Team inside Konohagakure",
        "Every summon shares Rinnegan vision with all six Paths, turning the battlefield into a surveillance web",
      ],
    },
    {
      eraLabel: "Preta Path (Gakidō)",
      ageValue: "Part II",
      badgeLabel: "Path V · Pod 五 · Chakra Absorption",
      powerIndex: 80,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/2/20/Preta_Path.png",
      description:
        "Created from a Kusagakure shinobi encountered by Jiraiya. Acts as the Six Paths' impregnable defensive shield, erecting a spherical barrier that absorbs any chakra-based ninjutsu regardless of scale or elemental nature — and draining raw chakra directly on physical contact.",
      powerContext:
        "Blocking Technique Absorption Seal, direct contact chakra drain, nullification of Sage Art: Giant Rasengan and Rasenshuriken.",
      notes: [
        "Neutralised Jiraiya's Sage Art: Goemon and Naruto's Rasenshuriken effortlessly",
        "Turned to stone after recklessly absorbing excess natural energy from Sage Mode Naruto",
        "Primary vanguard protector shielding the other Paths from ninjutsu barrages",
      ],
    },
    {
      eraLabel: "Naraka Path (Jigokudō)",
      ageValue: "Part II",
      badgeLabel: "Path VI · Pod 六 · King of Hell",
      powerIndex: 74,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/8/81/Naraka_Path.png",
      description:
        "Formed from a priest Jiraiya once met in a wartorn village. Summons the King of Hell — an enormous spectral head visible only to its targets — to judge interrogated foes by ripping out the tongues of liars and, critically, to swallow and restore destroyed Paths of Pain completely unscathed.",
      powerContext:
        "King of Hell summoning, lethal truth interrogation, full corporeal restoration of fallen Paths of Pain.",
      notes: [
        "Backbone of Pain's attrition strategy — revived the Asura and Preta Paths mid-battle",
        "Famously stunned by young Konohamaru Sarutobi's surprise Rasengan during Konoha's invasion",
        "Targeted first once Naruto deduced its resurrection role in the formation",
      ],
    },
  ],

  Nagato: [
    {
      eraLabel: "Ame Orphans — Jiraiya's Student",
      ageValue: "7–10",
      powerIndex: 52,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/5/53/Young_Ame_Orphans.png",
      description:
        "Orphaned during the Second Shinobi World War after secretly receiving Madara Uchiha's transplanted Rinnegan. Trained for three years by Jiraiya alongside Yahiko and Konan, mastering every basic elemental nature transformation by age ten.",
      powerContext: "Awakened Rinnegan, all five basic nature transformations, Wind Release: Gale Palm, Water Release.",
      notes: [
        "Uzumaki clan descendant capable of wielding dual Rinnegan from childhood",
        "Trained under Jiraiya alongside Yahiko and Konan in Amegakure",
        "Believed by Jiraiya to be the Child of the Prophecy",
      ],
    },
    {
      eraLabel: "Early Akatsuki — Demonic Statue Awakening",
      ageValue: "15",
      powerIndex: 78,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/0/06/Nagato_Early_Akatsuki.png",
      description:
        "Co-founded the original pacifist Akatsuki with Yahiko and Konan to bring peace to Amegakure. After Hanzō of the Salamander and Danzō Shimura ambushed them and Yahiko sacrificed himself to save Konan, Nagato summoned the Demonic Statue of the Outer Path — annihilating Hanzō's men at the cost of his legs and emaciated frame.",
      powerContext: "Summoning: Demonic Statue of the Outer Path, Phantom Dragons, early Shinra Tensei.",
      notes: [
        "Co-founder of the original Akatsuki",
        "Legs crippled by Hanzō's explosive tags while rescuing Konan",
        "Impaled by black chakra receivers linking him to the Demonic Statue",
      ],
    },
    {
      eraLabel: "Akatsuki Leader — Behind the Six Paths",
      ageValue: "35",
      powerIndex: 93,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/4/46/Nagato.png",
      description:
        "Immobilised in a mechanical walker atop Amegakure's tallest tower, Nagato adopted the alias Pain and puppeteered the Six Paths of Pain through Yahiko's corpse and five other bodies. Overthrew Hanzō, defeated Jiraiya, and levelled Konohagakure before Naruto Uzumaki's vow to break the cycle of hatred moved him to sacrifice his life via Samsara of Heavenly Life to revive everyone he killed in Konoha.",
      powerContext: "Remote Six Paths of Pain control, Rain Tiger at Will, Outer Path — Samsara of Heavenly Life.",
      notes: [
        "Led Akatsuki and ruled Amegakure as Pain alongside Konan",
        "Sacrificed his life to revive Konohagakure's fallen villagers",
        "Entrusted Jiraiya's dream of peace to Naruto Uzumaki",
      ],
    },
    {
      eraLabel: "Edo Tensei — Restored Vitality",
      ageValue: "35 (Reincarnated)",
      powerIndex: 97,
      imageUrl: "https://static.wikia.nocookie.net/naruto/images/8/84/Nagato%27s_War_Attire.png",
      description:
        "Reincarnated by Kabuto Yakushi during the Fourth Shinobi World War alongside Itachi Uchiha. After absorbing Killer B's Version 2 Eight-Tails chakra through the Preta Path, Nagato regained his youthful red hair and physical vitality — wielding all Six Paths abilities solo to overpower Naruto and Killer B until Itachi sealed him with Susanoo's Sword of Totsuka.",
      powerContext:
        "All Six Paths techniques channelled through one body with zero delay — Chibaku Tensei, Shinra Tensei, Asura Path, Human Path, Preta Path, Animal Path.",
      notes: [
        "Absorbed Eight-Tails chakra to restore his youth and mobility",
        "Simultaneously immobilised Nine-Tails Chakra Mode Naruto and Killer B",
        "Required Naruto, Killer B, and Edo Itachi together to shatter Chibaku Tensei and seal him",
      ],
    },
  ],
};
