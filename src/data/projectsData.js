export const projects = [
  {
    id: 1,
    title: "Majestic Eagle",
    category: "Wildlife Sculptures",
    description: "A powerful representation of freedom and strength, carved from solid oak with intricate feather detailing.",
    images: [
      "/images/eagle-main.jpg",
      "/images/eagle-detail1.jpg",
      "/images/eagle-detail2.jpg",
      "/images/eagle-process.jpg"
    ],
    has3D: true,
    materials: ["Oak Wood", "Natural Finish"],
    dimensions: "24\" H x 18\" W x 12\" D",
    year: "2023",
    featured: true,
    thumbnail: "/images/eagle-thumb.jpg"
  },
  {
    id: 2,
    title: "Forest Guardian",
    category: "Mythical Creatures",
    description: "An ancient tree spirit emerging from weathered cedar, symbolizing the connection between nature and mythology.",
    images: [
      "/images/guardian-main.jpg",
      "/images/guardian-detail1.jpg",
      "/images/guardian-detail2.jpg"
    ],
    has3D: false,
    materials: ["Cedar Wood", "Dark Stain"],
    dimensions: "36\" H x 20\" W x 16\" D",
    year: "2023",
    featured: true,
    thumbnail: "/images/guardian-thumb.jpg"
  },
  {
    id: 3,
    title: "Dancing Waves",
    category: "Abstract Art",
    description: "Flowing curves capture the eternal motion of ocean waves in solid walnut.",
    images: [
      "/images/waves-main.jpg",
      "/images/waves-detail1.jpg",
      "/images/waves-side.jpg"
    ],
    has3D: true,
    materials: ["Walnut Wood", "Natural Oil Finish"],
    dimensions: "18\" H x 30\" W x 8\" D",
    year: "2022",
    featured: false,
    thumbnail: "/images/waves-thumb.jpg"
  },
  {
    id: 4,
    title: "Wise Owl",
    category: "Wildlife Sculptures",
    description: "A contemplative barn owl perched in thought, showcasing detailed texture work in maple wood.",
    images: [
      "/images/owl-main.jpg",
      "/images/owl-detail1.jpg",
      "/images/owl-eyes.jpg"
    ],
    has3D: false,
    materials: ["Maple Wood", "Light Stain"],
    dimensions: "16\" H x 12\" W x 10\" D",
    year: "2023",
    featured: false,
    thumbnail: "/images/owl-thumb.jpg"
  },
  {
    id: 5,
    title: "Celtic Knot Bowl",
    category: "Functional Art",
    description: "Traditional Celtic patterns intricately carved into a functional cherry wood bowl.",
    images: [
      "/images/bowl-main.jpg",
      "/images/bowl-pattern.jpg",
      "/images/bowl-inside.jpg"
    ],
    has3D: true,
    materials: ["Cherry Wood", "Food-Safe Finish"],
    dimensions: "4\" H x 12\" Diameter",
    year: "2023",
    featured: false,
    thumbnail: "/images/bowl-thumb.jpg"
  },
  {
    id: 6,
    title: "Mountain Landscape",
    category: "Relief Carvings",
    description: "A stunning mountain vista captured in relief carving, showcasing depth and perspective in pine.",
    images: [
      "/images/mountain-main.jpg",
      "/images/mountain-detail.jpg",
      "/images/mountain-side.jpg"
    ],
    has3D: false,
    materials: ["Pine Wood", "Natural Finish"],
    dimensions: "20\" H x 32\" W x 3\" D",
    year: "2022",
    featured: true,
    thumbnail: "/images/mountain-thumb.jpg"
  }
];

export const categories = [
  "All",
  "Wildlife Sculptures",
  "Mythical Creatures", 
  "Abstract Art",
  "Functional Art",
  "Relief Carvings"
];

export const artistInfo = {
  name: "Master Woodcarver",
  bio: "With over 20 years of experience in traditional woodcarving, I create unique pieces that bring the natural beauty of wood to life. Each sculpture tells a story, whether capturing the spirit of wildlife, exploring mythical themes, or expressing abstract concepts through the medium of wood.",
  experience: "20+ years",
  specialties: ["Wildlife Sculpture", "Relief Carving", "Abstract Forms", "Functional Art"],
  awards: [
    "International Woodcarving Excellence Award 2023",
    "Master Craftsman Certification 2020",
    "Best in Show - Regional Art Fair 2022"
  ],
  philosophy: "I believe that every piece of wood has a story waiting to be revealed. My role is simply to listen and let the grain guide my tools toward that hidden narrative.",
  image: "/images/artist-portrait.jpg"
};