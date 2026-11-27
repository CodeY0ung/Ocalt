import { useMemo, useState } from "react";
import {
  BookOpen,
  Bookmark,
  Library,
  Lock,
  MessageSquare,
  Plus,
  Search,
  Star,
  TrendingUp,
  UserRound
} from "lucide-react";
import { books, categories, feed, posts } from "./data";
import type { Book } from "./data";

type Space = "library" | "forum" | "feed";
type SortMode = "popular" | "latest" | "rating";

function popularity(book: Book) {
  return book.views + book.reviews * 3 + book.wishlist * 2;
}

export function App() {
  const [space, setSpace] = useState<Space>("library");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sortMode, setSortMode] = useState<SortMode>("popular");
  const [showAuth, setShowAuth] = useState(false);

  const filteredBooks = useMemo(() => {
    const lower = query.toLowerCase();
    return books
      .filter((book) => category === "All" || book.category.includes(category))
      .filter((book) => {
        if (!lower) return true;
        return [book.title, book.originalTitle, book.author, book.description, ...book.tags].join(" ").toLowerCase().includes(lower);
      })
      .sort((a, b) => {
        if (sortMode === "latest") return b.year - a.year;
        if (sortMode === "rating") return b.rating - a.rating;
        return popularity(b) - popularity(a);
      });
  }, [category, query, sortMode]);

  const searchPosts = posts.filter((post) => !query || [post.title, post.excerpt, post.author, ...post.tags].join(" ").toLowerCase().includes(query.toLowerCase()));

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="OCCULTRY home">
          <span>O</span>
          OCCULTRY
        </a>
        <nav className="space-tabs" aria-label="Primary spaces">
          <button className={space === "library" ? "active" : ""} onClick={() => setSpace("library")} type="button">
            <Library size={17} /> Library
          </button>
          <button className={space === "forum" ? "active" : ""} onClick={() => setSpace("forum")} type="button">
            <MessageSquare size={17} /> Forum
          </button>
          <button className={space === "feed" ? "active" : ""} onClick={() => setSpace("feed")} type="button">
            <UserRound size={17} /> Feed
          </button>
        </nav>
        <button className="ghost-button" type="button" onClick={() => setShowAuth(true)}>
          <Lock size={17} /> Sign in
        </button>
      </header>

      <section className="hero" id="top">
        <div>
          <p className="eyebrow">Global esoteric library platform</p>
          <h1>Archive the sources. Discuss the margins. Keep your field notes close.</h1>
        </div>
        <div className="search-panel">
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search books, forum posts, tags" />
        </div>
      </section>

      <section className="controls" aria-label="Library controls">
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select value={sortMode} onChange={(event) => setSortMode(event.target.value as SortMode)}>
          <option value="popular">Popularity</option>
          <option value="latest">Latest publication</option>
          <option value="rating">Rating</option>
        </select>
        <button className="primary-button" type="button" onClick={() => setShowAuth(true)}>
          <Plus size={17} /> Propose book
        </button>
      </section>

      {space === "library" ? <LibraryView books={filteredBooks} /> : null}
      {space === "forum" ? <ForumView queryCount={searchPosts.length} /> : null}
      {space === "feed" ? <FeedView /> : null}

      {showAuth ? (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <form className="modal">
            <button className="close-button" onClick={() => setShowAuth(false)} type="button">
              x
            </button>
            <h2>Sign in required</h2>
            <p>Writing, book proposals, feed notes, scraps, and reading status require authentication.</p>
            <input type="email" placeholder="email@example.com" />
            <input type="password" placeholder="password" />
            <button className="primary-button" type="button" onClick={() => setShowAuth(false)}>
              Continue
            </button>
          </form>
        </div>
      ) : null}
    </main>
  );
}

function LibraryView({ books: visibleBooks }: { books: Book[] }) {
  return (
    <section className="library-grid" aria-label="Book library">
      {visibleBooks.map((book) => (
        <article className="book-card" key={book.id}>
          <div className={`cover ${book.coverTone}`}>
            <BookOpen size={34} />
            <span>{book.title.slice(0, 1)}</span>
          </div>
          <div className="book-body">
            <div className="meta-line">{book.category}</div>
            <h2>{book.title}</h2>
            <p className="original">{book.originalTitle}</p>
            <p>{book.description}</p>
            <div className="tag-row">
              {book.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
            <div className="metric-row">
              <span>
                <TrendingUp size={15} /> {popularity(book).toLocaleString()}
              </span>
              <span>
                <Star size={15} /> {book.rating}
              </span>
              <span>
                <Bookmark size={15} /> {book.wishlist}
              </span>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

function ForumView({ queryCount }: { queryCount: number }) {
  return (
    <section className="split-view">
      <div>
        <div className="section-heading">
          <h2>Forum</h2>
          <span>{queryCount} visible threads</span>
        </div>
        <div className="post-list">
          {posts.map((post) => (
            <article className="post-card" key={post.id}>
              <div className="meta-line">
                {post.board} - {post.country} - {post.createdAt}
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              {post.linkedBook ? <strong>Linked book: {post.linkedBook}</strong> : null}
              <div className="tag-row">
                {post.tags.map((tag) => (
                  <span key={tag}>#{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
      <aside className="side-card">
        <h2>Forum boards</h2>
        <p>Reviews, knowledge share, experience logs, questions, beginner gate, creation and culture, tools and decks.</p>
      </aside>
    </section>
  );
}

function FeedView() {
  return (
    <section className="split-view">
      <div>
        <div className="section-heading">
          <h2>Personal Feed</h2>
          <span>private by default</span>
        </div>
        <div className="post-list">
          {feed.map((item) => (
            <article className="post-card" key={item.id}>
              <div className="meta-line">
                {item.type} - {item.visibility}
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
      <aside className="side-card">
        <h2>Feed modules</h2>
        <p>My posts, reading books, want-to-read books, scraps, and personal notes with optional public profile publishing.</p>
      </aside>
    </section>
  );
}
