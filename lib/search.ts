import { boards, posts } from "@/lib/mock-data";
import { localize } from "@/lib/i18n";
import type { LanguageCode, SearchResult } from "@/types/arcanum";

function scoreText(query: string, values: string[]) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return 0;
  }

  return values.reduce((score, value, index) => {
    const text = value.toLowerCase();
    if (text === normalizedQuery) {
      return score + 20 - index;
    }
    if (text.includes(normalizedQuery)) {
      return score + 10 - index;
    }
    return normalizedQuery
      .split(/\s+/)
      .filter((part) => text.includes(part))
      .reduce((sum) => sum + 2, score);
  }, 0);
}

export function searchArcanum(query: string, language: LanguageCode = "en"): SearchResult[] {
  const boardResults: SearchResult[] = boards
    .map((board) => ({
      type: "board" as const,
      id: board.id,
      title: localize(board.name, language),
      description: localize(board.description, language),
      href: `/boards/${board.slug}`,
      countryCode: board.countryCode,
      tags: board.tags,
      score: scoreText(query, [
        localize(board.name, language),
        localize(board.description, language),
        board.name.en,
        board.description.en,
        board.category,
        board.createdBy,
        ...board.tags
      ])
    }))
    .filter((result) => result.score > 0);

  const postResults: SearchResult[] = posts
    .map((post) => {
      const board = boards.find((item) => item.id === post.boardId);
      return {
        type: "post" as const,
        id: post.id,
        title: localize(post.title, language),
        description: localize(post.content, language),
        href: `/posts/${post.id}`,
        countryCode: post.authorCountry,
        tags: post.tags,
        score: scoreText(query, [
          localize(post.title, language),
          localize(post.content, language),
          post.title.en,
          post.content.en,
          post.authorName,
          board ? localize(board.name, language) : "",
          ...post.tags
        ])
      };
    })
    .filter((result) => result.score > 0);

  return [...boardResults, ...postResults].sort((a, b) => b.score - a.score);
}
