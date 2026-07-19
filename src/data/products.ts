export interface Product {
  id: number;
  title: string;
  category: "Digital Art" | "3D Assets" | "Stickers" | "UI Resources";
  price: string;
  image: string;
  description: string;
}

export const PRODUCTS_DATA: Product[] = [
  {
    id: 1,
    title: "Cyber Neon Eclipse",
    category: "Digital Art",
    price: "$9.99",
    image: "/products/art1.png",
    description: "A striking high-resolution cyberpunk illustration featuring a solar eclipse shrouded in deep neon pink and glowing cyan light beams. Perfect for premium desktop setups."
  },
  {
    id: 2,
    title: "Hyperlight Gradients",
    category: "Digital Art",
    price: "$7.99",
    image: "/products/art2.png",
    description: "Ultra-high resolution vector background pack utilizing fluid, neon color blend dynamics for modern digital device displays."
  },
  {
    id: 3,
    title: "Liquid Metal Core",
    category: "Digital Art",
    price: "$12.99",
    image: "/products/art3.png",
    description: "A beautiful render of chrome liquid sphere physics, showcasing realistic light reflections, neon refractions, and fluid metal dynamics."
  },
  {
    id: 4,
    title: "Acid Dreamscape",
    category: "Digital Art",
    price: "$8.99",
    image: "/products/art4.jpg",
    description: "A vibrant abstract composition combining elements of street art, heavy distortion, and high contrast fluorescent color schemes."
  },
  {
    id: 5,
    title: "Glow Grid Horizon",
    category: "Digital Art",
    price: "$6.99",
    image: "/products/art5.jpg",
    description: "Retro-futuristic landscape with glowing wireframe grids stretching out into an endless digital sunset."
  },
  {
    id: 6,
    title: "Glitch Horizon Pack",
    category: "Digital Art",
    price: "$9.99",
    image: "/products/art6.jpg",
    description: "A set of high-resolution digital wallpapers featuring heavily glitched landscapes, CRT scanline overlays, and color channel splits."
  },
  {
    id: 7,
    title: "Vaporwave Portal",
    category: "Digital Art",
    price: "$11.99",
    image: "/products/art7.png",
    description: "Surreal 3D surrealist poster featuring classical sculpture heads layered with neon grid horizons and modern UI design frames."
  },
  {
    id: 8,
    title: "Cyberpunk Alleyways",
    category: "Digital Art",
    price: "$14.99",
    image: "/products/art8.png",
    description: "Detailed matte painting style illustration of a neon-drenched futuristic city laneway with glowing signs and industrial details."
  },
  {
    id: 9,
    title: "Digital Mirage",
    category: "Digital Art",
    price: "$8.99",
    image: "/products/art9.jpg",
    description: "Beautiful abstract digital render showcasing organic light waves overlapping in soft pastels and vibrant highlights."
  },
  {
    id: 10,
    title: "Abstract Waveform",
    category: "Digital Art",
    price: "$5.99",
    image: "/products/art10.jpg",
    description: "Sound-reactive waveform poster design combining organic curves with rigid vector grids."
  },
  {
    id: 11,
    title: "Neon Chasm",
    category: "3D Assets",
    price: "$19.99",
    image: "/products/art11.png",
    description: "Fully customizable 3D Blender scene featuring neon geometries, realistic glass shaders, and dynamic lighting presets."
  },
  {
    id: 12,
    title: "Cyber Skull Model",
    category: "3D Assets",
    price: "$24.99",
    image: "/products/art12.png",
    description: "A highly detailed, game-ready 3D model of a cybernetic skull with visible circuits and customizable neon emission nodes."
  },
  {
    id: 13,
    title: "Chrome Blob Mesh",
    category: "3D Assets",
    price: "$15.99",
    image: "/products/art13.png",
    description: "A collection of 20 organic liquid metal assets in OBJ and FBX formats. Pre-textured with high-fidelity chrome materials."
  },
  {
    id: 14,
    title: "Mech Head Concept",
    category: "3D Assets",
    price: "$29.99",
    image: "/products/art14.jpg",
    description: "Hard-surface sci-fi mech head model. Clean topology, textured, and rigged for cinematic renders or game engine use."
  },
  {
    id: 15,
    title: "Cyber Capsule Model",
    category: "3D Assets",
    price: "$18.99",
    image: "/products/art15.jpg",
    description: "Futuristic storage canister 3D asset, featuring realistic wear-and-tear maps and neon fluid indicator bars."
  },
  {
    id: 16,
    title: "Alien Artifact",
    category: "3D Assets",
    price: "$22.99",
    image: "/products/art16.jpg",
    description: "Mysterious floating monolith model with glowing, pulsating alien runes carved into its dark metallic surface."
  },
  {
    id: 17,
    title: "Robo Helper Buddy",
    category: "3D Assets",
    price: "$27.99",
    image: "/products/art17.png",
    description: "Cute animated utility drone 3D model. Rigged and includes pre-baked animations for idle, fly, and scanning states."
  },
  {
    id: 18,
    title: "Void Engine Gear",
    category: "3D Assets",
    price: "$16.99",
    image: "/products/art18.png",
    description: "Industrial sci-fi gear and machinery mesh, ideal for background details in high-tech reactor scenes."
  },
  {
    id: 19,
    title: "Quantum Cube",
    category: "3D Assets",
    price: "$14.99",
    image: "/products/art19.png",
    description: "Intricate multi-layered glass cube showing quantum processor structures floating in suspension."
  },
  {
    id: 20,
    title: "Sphere Grid Core",
    category: "3D Assets",
    price: "$21.99",
    image: "/products/art20.png",
    description: "Sci-fi forcefield reactor core mesh. Includes volumetric lighting shader settings optimized for Blender Cycles."
  },
  {
    id: 21,
    title: "Cyber Anarchy Sticker",
    category: "Stickers",
    price: "$4.99",
    image: "/products/art21.jpg",
    description: "Vibrant spray-paint styled digital sticker file featuring a neon anarchy symbol layered with glitch text."
  },
  {
    id: 22,
    title: "Acid Smiley Pack",
    category: "Stickers",
    price: "$3.99",
    image: "/products/art22.png",
    description: "High-contrast distorted smiley faces with double-vision effects and liquid dripping borders."
  },
  {
    id: 23,
    title: "Neon Kanji Badge",
    category: "Stickers",
    price: "$5.99",
    image: "/products/art23.png",
    description: "Sticker decal displaying Japanese calligraphy styled in bright pink neon tube glows."
  },
  {
    id: 24,
    title: "Cyber Skull Badge",
    category: "Stickers",
    price: "$4.99",
    image: "/products/art24.png",
    description: "Die-cut sticker featuring a pixel-art style robotic skull with custom holographic texture border overlays."
  },
  {
    id: 25,
    title: "Glitch Warning Label",
    category: "Stickers",
    price: "$3.49",
    image: "/products/art25.png",
    description: "A funny sci-fi warning label warning users of potential spacetime matrix disintegration."
  },
  {
    id: 26,
    title: "Retro Console Decal",
    category: "Stickers",
    price: "$6.99",
    image: "/products/art26.png",
    description: "Vector sticker designed as a miniature retro arcade cabinet controller, complete with pixel icons."
  },
  {
    id: 27,
    title: "Futuristic Overlay",
    category: "Stickers",
    price: "$5.49",
    image: "/products/art27.png",
    description: "Transparent sticker file depicting HUD elements and crosshairs for layering over creative media projects."
  },
  {
    id: 28,
    title: "Rebel Flag Sticker",
    category: "Stickers",
    price: "$4.49",
    image: "/products/art28.png",
    description: "Graffiti stencil design featuring a crown emblem and raw paint drippings for a street art feel."
  },
  {
    id: 29,
    title: "Toxic Hazard Symbol",
    category: "Stickers",
    price: "$3.99",
    image: "/products/art29.png",
    description: "Fluorescent yellow biohazard decal sticker with grungy noise textures and modern typographic accents."
  },
  {
    id: 30,
    title: "Pixel Heart Decal",
    category: "Stickers",
    price: "$4.99",
    image: "/products/art30.jpg",
    description: "Cute 8-bit retro pixel heart digital sticker file. Includes a cool holographic foil border print texture."
  },
  {
    id: 31,
    title: "Retro HUD Dashboard",
    category: "UI Resources",
    price: "$39.99",
    image: "/products/art31.png",
    description: "Complete UI package for a futuristic heads-up display. High-fidelity Figma file including dials, maps, and status grids."
  },
  {
    id: 32,
    title: "Neon UI Core Component",
    category: "UI Resources",
    price: "$29.99",
    image: "/products/art32.png",
    description: "A library of 50+ dynamic UI widgets styled with high-contrast neon outlines and modern dark modes."
  },
  {
    id: 33,
    title: "Cyber Console Terminal",
    category: "UI Resources",
    price: "$19.99",
    image: "/products/art33.jpg",
    description: "Custom CSS theme and template configurations for terminals and code editors, designed with high contrast cyberpunk colors."
  },
  {
    id: 34,
    title: "Brutalist Landing Page",
    category: "UI Resources",
    price: "$34.99",
    image: "/products/art34.png",
    description: "Fully responsive Next.js portfolio landing page template incorporating raw typography grids and GSAP smooth animations."
  },
  {
    id: 35,
    title: "Gothic Cyber Layout",
    category: "UI Resources",
    price: "$24.99",
    image: "/products/art35.png",
    description: "Figma design system combining medieval gothic fonts with cybernetic layout patterns."
  },
  {
    id: 36,
    title: "Retro Arcade Widgets",
    category: "UI Resources",
    price: "$15.99",
    image: "/products/art36.png",
    description: "SVG widget pack containing modular retro game menus, high-score boards, and button designs."
  },
  {
    id: 37,
    title: "Glitch Text Effects",
    category: "UI Resources",
    price: "$12.99",
    image: "/products/art37.png",
    description: "A package of CSS/JS utility scripts for generating real-time animated typography glitch and flicker effects."
  },
  {
    id: 38,
    title: "Neomorphic Audio Panel",
    category: "UI Resources",
    price: "$27.99",
    image: "/products/art38.png",
    description: "A dark neomorphic synth controller dashboard template with smooth dial controls and animated oscilloscope SVGs."
  },
  {
    id: 39,
    title: "Vector Wireframe Pack",
    category: "UI Resources",
    price: "$9.99",
    image: "/products/art39.jpg",
    description: "A pack of 30+ 3D wireframe mesh shapes exported as vector SVGs, ideal for hero background decorations."
  },
  {
    id: 40,
    title: "Interactive Grid System",
    category: "UI Resources",
    price: "$18.99",
    image: "/products/art40.png",
    description: "A developer kit containing modular, responsive, masonry CSS layouts and custom scroll-reveal React Hooks."
  },
  {
    id: 41,
    title: "Cyberpunk Design System",
    category: "UI Resources",
    price: "$49.99",
    image: "/products/art41.png",
    description: "The ultimate dark-themed product design library with custom inputs, buttons, sliders, and navigation panels."
  }
];
