export type Category =
  | "Western Esotericism"
  | "Eastern Folk Magic"
  | "Ancient Mystery Religions"
  | "Prophecy & Oracle"
  | "Myth & Folklore"
  | "UFO & Lost Civilizations";

export type CountryCode = "KR" | "JP" | "US" | "GB" | "BR" | "UNKNOWN";
export type LanguageCode = "en" | "ko" | "ja" | "pt";
export type LocalizedText = Record<LanguageCode, string>;

export type Board = {
  id: string;
  name: LocalizedText;
  slug: string;
  description: LocalizedText;
  icon: string;
  category: Category;
  countryCode: CountryCode;
  createdBy: string;
  postCount: number;
  tags: string[];
};

export type Post = {
  id: string;
  boardId: string;
  authorName: string;
  authorCountry: CountryCode;
  title: LocalizedText;
  content: LocalizedText;
  tags: string[];
  viewCount: number;
  likeCount: number;
  commentCount: number;
  createdAt: string;
};

export type SearchResult = {
  type: "board" | "post";
  id: string;
  title: string;
  description: string;
  href: string;
  countryCode: CountryCode;
  tags: string[];
  score: number;
};
