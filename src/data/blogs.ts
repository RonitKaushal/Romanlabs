export interface BlogPost {
  id: string;
  category: string;
  title: string;
  image: string;
  date: string;
  readTime: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  ["001", "PROCESS", "WHY USEFUL THINGS SHOULD STILL FEEL DANGEROUS", "/products/art3.png"],
  ["002", "3D / PHYSICAL", "FROM BAD SKETCH TO STRANGE LITTLE OBJECT", "/products/art14.jpg"],
  ["003", "SYSTEMS", "BUILDING DOCUMENTS THAT PEOPLE ACTUALLY USE", "/products/art31.png"],
  ["004", "RESEARCH", "COLLECTING SIGNALS FROM DIGITAL DEBRIS", "/products/art8.png"],
  ["005", "IDENTITY", "BRANDS NEED TENSION, NOT MORE POLISH", "/products/art22.png"],
  ["006", "TOOLS", "THE CREATIVE STACK BEHIND THE LAB", "/products/art17.png"],
  ["007", "INTERFACE", "WHY PERFECT GRIDS CAN FEEL COMPLETELY DEAD", "/products/art36.png"],
  ["008", "MATERIAL", "CHROME, GLASS, NOISE, AND OTHER BAD HABITS", "/products/art13.png"],
  ["009", "BUSINESS", "MAKING SMALL DIGITAL PRODUCTS WORTH BUYING", "/products/art41.png"],
  ["010", "PROCESS", "WHAT SURVIVES AFTER THE FIRST IDEA FAILS", "/products/art6.jpg"],
  ["011", "ARCHIVE", "THE REFERENCES WE KEEP COMING BACK TO", "/products/art28.png"],
  ["012", "FIELD NOTE", "A SHORT ARGUMENT FOR MAKING WEIRDER WORK", "/products/art1.png"],
].map(([id, category, title, image], index) => ({
  id,
  category,
  title,
  image,
  date: `${String(19 - (index % 12)).padStart(2, "0")}.07.26`,
  readTime: `${String(5 + (index % 6)).padStart(2, "0")} MIN`,
  excerpt: "Notes from the Roman Labs archive on keeping function clear without polishing the character out of the work.",
  sections: [
    {
      heading: "THE INITIAL CONTAMINATION",
      body: "Most useful work begins in an inconvenient state: incomplete references, conflicting goals, an ugly prototype, and one detail nobody can stop thinking about. That contamination is often the useful part. It tells us where the energy is before a system has flattened it.",
    },
    {
      heading: "CONTROL THE REACTION",
      body: "Structure does not have to sterilize an idea. A strong grid, a direct hierarchy, and clear operating rules create enough control for stranger decisions to survive. The goal is not random visual noise. The goal is a system with pressure inside it.",
    },
    {
      heading: "LEAVE EVIDENCE",
      body: "The final object should still reveal something about how it was made. A hard crop, an exposed line, an awkward phrase, or a material edge can keep the work human. Remove confusion, but do not remove every trace of friction.",
    },
  ],
}));
