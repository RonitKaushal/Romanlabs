export interface Product {
  id: number;
  title: string;
  gameTitle: string;
  platform: "PS5" | "PS4";
  category: "PS5 Covers" | "PS4 Covers";
  price: string;
  physicalPrice: string;
  image: string;
  description: string;
}

const GAME_COVERS: Array<{
  gameTitle: string;
  platform: Product["platform"];
  artDirection: string;
}> = [
  { gameTitle: "GTA VI", platform: "PS5", artDirection: "sun-bleached Vice City color, nocturnal neon, and a cinematic crime-poster composition" },
  { gameTitle: "Marvel’s Spider-Man 2", platform: "PS5", artDirection: "a split red-and-black symbiote composition with sharp metropolitan movement" },
  { gameTitle: "God of War Ragnarök", platform: "PS5", artDirection: "frozen Nordic atmosphere, weathered bronze detail, and a severe mythic portrait layout" },
  { gameTitle: "Horizon Forbidden West", platform: "PS5", artDirection: "overgrown machine forms, western sunlight, and saturated tribal-tech color" },
  { gameTitle: "Ghost of Tsushima Director’s Cut", platform: "PS5", artDirection: "windswept pampas grass, ink-brush contrast, and restrained samurai iconography" },
  { gameTitle: "The Last of Us Part I", platform: "PS5", artDirection: "decayed city texture, quiet character drama, and distressed archival typography" },
  { gameTitle: "The Last of Us Part II Remastered", platform: "PS5", artDirection: "rain-heavy Seattle shadows, fractured portraiture, and raw monochrome texture" },
  { gameTitle: "Elden Ring", platform: "PS5", artDirection: "burnished gold runes, ruined fantasy architecture, and an ominous central silhouette" },
  { gameTitle: "Cyberpunk 2077 Ultimate Edition", platform: "PS5", artDirection: "acid-yellow interface fragments, Night City noise, and corrupted chrome detail" },
  { gameTitle: "Resident Evil 4", platform: "PS5", artDirection: "rural horror texture, blood-red accents, and a claustrophobic cinematic crop" },
  { gameTitle: "Resident Evil Village", platform: "PS5", artDirection: "gothic winter decay, ceremonial symbols, and cold blue-black contrast" },
  { gameTitle: "Final Fantasy VII Rebirth", platform: "PS5", artDirection: "luminous mako color, fractured sky forms, and dramatic character-scale composition" },
  { gameTitle: "Final Fantasy XVI", platform: "PS5", artDirection: "charcoal flames, royal heraldry, and dense painterly fantasy texture" },
  { gameTitle: "Helldivers 2", platform: "PS5", artDirection: "military propaganda geometry, orbital fire, and deliberately excessive patriotic contrast" },
  { gameTitle: "Stellar Blade", platform: "PS5", artDirection: "polished sci-fi surfaces, electric blue light, and high-impact character framing" },
  { gameTitle: "Demon’s Souls", platform: "PS5", artDirection: "cold medieval steel, fog-heavy ruins, and a near-monochrome knight portrait" },
  { gameTitle: "Ratchet & Clank: Rift Apart", platform: "PS5", artDirection: "dimensional portals, saturated cosmic color, and kinetic animated energy" },
  { gameTitle: "Returnal", platform: "PS5", artDirection: "alien signal patterns, astronaut reflections, and deep-space psychological tension" },
  { gameTitle: "Gran Turismo 7", platform: "PS5", artDirection: "precision automotive photography, clean speed lines, and restrained premium typography" },
  { gameTitle: "Death Stranding Director’s Cut", platform: "PS5", artDirection: "empty coastal terrain, spectral rain, and stark isolated figure placement" },
  { gameTitle: "Silent Hill 2", platform: "PS5", artDirection: "fogged glass, corroded surfaces, and an unsettling red-brown psychological-horror palette" },
  { gameTitle: "Black Myth: Wukong", platform: "PS5", artDirection: "black-ink mythology, ember-lit armor, and monumental celestial scale" },
  { gameTitle: "Hogwarts Legacy", platform: "PS5", artDirection: "aged magical paper, deep midnight blue, and illuminated castle architecture" },
  { gameTitle: "Alan Wake 2", platform: "PS5", artDirection: "crime-board layering, flashlight glare, and surreal red-room interference" },
  { gameTitle: "Assassin’s Creed Shadows", platform: "PS5", artDirection: "rain-darkened Japanese architecture, split assassin silhouettes, and crimson brush marks" },
  { gameTitle: "Call of Duty: Black Ops 6", platform: "PS5", artDirection: "classified-document fragments, orange tactical marks, and distorted surveillance portraiture" },
  { gameTitle: "Warhammer 40,000: Space Marine 2", platform: "PS5", artDirection: "cathedral-scale warfare, distressed blue armor, and dense battlefield debris" },
  { gameTitle: "Tekken 8", platform: "PS5", artDirection: "electric impact trails, opposing fighter portraits, and high-voltage arena color" },
  { gameTitle: "Street Fighter 6", platform: "PS5", artDirection: "spray-painted typography, urban fight culture, and bright kinetic brushwork" },
  { gameTitle: "Mortal Kombat 1", platform: "PS5", artDirection: "bone-white contrast, volcanic orange light, and a severe tournament emblem layout" },
  { gameTitle: "Dragon’s Dogma 2", platform: "PS5", artDirection: "weathered fantasy maps, torchlit beasts, and classical adventure-poster scale" },
  { gameTitle: "Baldur’s Gate 3", platform: "PS5", artDirection: "ornate party portraiture, arcane purple light, and antique role-playing ornament" },
  { gameTitle: "Red Dead Redemption 2", platform: "PS4", artDirection: "dust-red western silhouettes, worn print grain, and a hard sunset horizon" },
  { gameTitle: "Bloodborne", platform: "PS4", artDirection: "Victorian ironwork, moonlit fog, and deep blue-black gothic horror" },
  { gameTitle: "Ghost of Tsushima", platform: "PS4", artDirection: "minimal red sun, wind-cut foliage, and hand-inked samurai drama" },
  { gameTitle: "The Last of Us Part II", platform: "PS4", artDirection: "scratched monochrome portraiture, forest shadow, and distressed revenge-thriller texture" },
  { gameTitle: "God of War", platform: "PS4", artDirection: "cold lake mist, carved runes, and restrained father-and-son framing" },
  { gameTitle: "Marvel’s Spider-Man", platform: "PS4", artDirection: "bright red movement, Manhattan depth, and clean heroic negative space" },
  { gameTitle: "Horizon Zero Dawn", platform: "PS4", artDirection: "wild mountain color, mechanical wildlife, and layered tribal pattern" },
  { gameTitle: "Death Stranding", platform: "PS4", artDirection: "black shoreline reflections, stranded cargo forms, and quiet cinematic isolation" },
  { gameTitle: "Sekiro: Shadows Die Twice", platform: "PS4", artDirection: "burnt parchment, violent orange brushwork, and a lone shinobi silhouette" },
];

const PRODUCT_IMAGES = [
  "/products/art1.png", "/products/art2.png", "/products/art3.png", "/products/art4.jpg", "/products/art5.jpg",
  "/products/art6.jpg", "/products/art7.png", "/products/art8.png", "/products/art9.jpg", "/products/art10.jpg",
  "/products/art11.png", "/products/art12.png", "/products/art13.png", "/products/art14.jpg", "/products/art15.jpg",
  "/products/art16.jpg", "/products/art17.png", "/products/art18.png", "/products/art19.png", "/products/art20.png",
  "/products/art21.jpg", "/products/art22.png", "/products/art23.png", "/products/art24.png", "/products/art25.png",
  "/products/art26.png", "/products/art27.png", "/products/art28.png", "/products/art29.png", "/products/art30.jpg",
  "/products/art31.png", "/products/art32.png", "/products/art33.jpg", "/products/art34.png", "/products/art35.png",
  "/products/art36.png", "/products/art37.png", "/products/art38.png", "/products/art39.jpg", "/products/art40.png",
  "/products/art41.png",
];

export const PRODUCTS_DATA: Product[] = GAME_COVERS.map((cover, index) => ({
  id: index + 1,
  gameTitle: cover.gameTitle,
  platform: cover.platform,
  category: `${cover.platform} Covers`,
  title: `${cover.gameTitle} - ${cover.platform} Cover Art Replacement｜With Case｜No Game`,
  price: "$8.00",
  physicalPrice: "$24.00",
  image: PRODUCT_IMAGES[index],
  description: `A fan-made ${cover.platform} replacement cover built around ${cover.artDirection}. Supplied either as a print-ready digital sleeve or professionally printed in a new blue case. Game disc is not included.`,
}));
