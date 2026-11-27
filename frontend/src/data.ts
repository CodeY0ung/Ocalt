export type Book = {
  id: string;
  title: string;
  originalTitle: string;
  author: string;
  year: number;
  publisher: string;
  category: string;
  description: string;
  coverTone: string;
  tags: string[];
  views: number;
  reviews: number;
  wishlist: number;
  rating: number;
};

export type Post = {
  id: string;
  board: string;
  title: string;
  excerpt: string;
  linkedBook?: string;
  author: string;
  country: string;
  views: number;
  createdAt: string;
  tags: string[];
};

export type FeedItem = {
  id: string;
  type: "note" | "reading" | "scrap";
  title: string;
  body: string;
  visibility: "Private" | "Public";
};

export const books: Book[] = [
  {
    id: "book-picatrix",
    title: "Picatrix",
    originalTitle: "Ghayat al-Hakim",
    author: "Maslama al-Qurtubi",
    year: 1050,
    publisher: "Public domain manuscript tradition",
    category: "Praxis / Magic & Ritual",
    description: "A foundational grimoire of astral magic, talismanic practice, and planetary correspondences.",
    coverTone: "ochre",
    tags: ["grimoire", "astrology", "talisman"],
    views: 3940,
    reviews: 41,
    wishlist: 286,
    rating: 4.7
  },
  {
    id: "book-kybalion",
    title: "The Kybalion",
    originalTitle: "The Kybalion",
    author: "Three Initiates",
    year: 1908,
    publisher: "Yogi Publication Society",
    category: "Gnosis / Hermeticism",
    description: "A modern Hermetic text organized around seven principles and their interpretive tradition.",
    coverTone: "teal",
    tags: ["hermeticism", "principles", "modern"],
    views: 6120,
    reviews: 58,
    wishlist: 412,
    rating: 4.4
  },
  {
    id: "book-golden-bough",
    title: "The Golden Bough",
    originalTitle: "The Golden Bough",
    author: "James George Frazer",
    year: 1890,
    publisher: "Macmillan",
    category: "Cultura / Myth & Folklore",
    description: "Comparative study of myth, ritual kingship, sympathetic magic, and seasonal rites.",
    coverTone: "violet",
    tags: ["folklore", "anthropology", "ritual"],
    views: 4825,
    reviews: 33,
    wishlist: 260,
    rating: 4.2
  },
  {
    id: "book-mothman",
    title: "Mothman Prophecies",
    originalTitle: "The Mothman Prophecies",
    author: "John Keel",
    year: 1975,
    publisher: "Saturday Review Press",
    category: "Mysterium / UFO & Anomalies",
    description: "A classic investigation into anomalous sightings, prophecy, and high-strangeness reports.",
    coverTone: "crimson",
    tags: ["ufo", "anomaly", "prophecy"],
    views: 2510,
    reviews: 19,
    wishlist: 198,
    rating: 4.1
  }
];

export const posts: Post[] = [
  {
    id: "post-picatrix",
    board: "Reviews",
    title: "Reading Picatrix without treating it as a spell vending machine",
    excerpt: "A source-first note on how to annotate talisman passages before debating practice.",
    linkedBook: "Picatrix",
    author: "Arin",
    country: "KR",
    views: 912,
    createdAt: "2026-06-20",
    tags: ["review", "sourcework"]
  },
  {
    id: "post-archive",
    board: "Knowledge Share",
    title: "Best way to tag public-domain scans with uncertain editions?",
    excerpt: "Looking for a convention that separates manuscript, edition, translation, and scan source.",
    author: "Rowan",
    country: "GB",
    views: 388,
    createdAt: "2026-06-22",
    tags: ["metadata", "archive"]
  },
  {
    id: "post-beginner",
    board: "Beginner Gate",
    title: "A first reading path for symbolism, not rituals",
    excerpt: "Collected recommendations for people who want context before tools.",
    linkedBook: "The Golden Bough",
    author: "Mira",
    country: "US",
    views: 1205,
    createdAt: "2026-06-21",
    tags: ["beginner", "reading-list"]
  }
];

export const feed: FeedItem[] = [
  {
    id: "feed-note",
    type: "note",
    title: "Private note: edition confidence scale",
    body: "Use A/B/C confidence labels for bibliographic certainty before importing a book card.",
    visibility: "Private"
  },
  {
    id: "feed-reading",
    type: "reading",
    title: "Reading: The Kybalion",
    body: "Memo: compare chapter structure against modern Hermetic commentary, not Renaissance Hermetica.",
    visibility: "Private"
  },
  {
    id: "feed-scrap",
    type: "scrap",
    title: "Scrapped forum thread",
    body: "Metadata tagging discussion saved for later API design.",
    visibility: "Private"
  }
];

export const categories = ["All", "Praxis", "Gnosis", "Mysterium", "Cultura"];
