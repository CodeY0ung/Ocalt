"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  ChevronRight,
  Eye,
  Filter,
  Globe2,
  Heart,
  Languages,
  Lock,
  MessageSquare,
  PenLine,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  X
} from "lucide-react";
import { boards, categories, posts, tags } from "@/lib/mock-data";
import { countryLabel } from "@/lib/countries";
import { categoryLabels, languages, localize, ui } from "@/lib/i18n";
import { searchArcanum } from "@/lib/search";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import type { Category, LanguageCode, SearchResult } from "@/types/arcanum";

type Modal = "auth" | "compose" | "board" | null;
type SortMode = "relevance" | "latest" | "popular" | "views";

const allCategories = ["All", ...categories] as const;

export function ArcanumApp() {
  const [language, setLanguage] = useState<LanguageCode>("ko");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof allCategories)[number]>("All");
  const [activeTag, setActiveTag] = useState("All");
  const [sortMode, setSortMode] = useState<SortMode>("relevance");
  const [modal, setModal] = useState<Modal>(null);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const t = ui[language];
  const dateLocale = languages.find((item) => item.code === language)?.locale ?? "en-US";

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setIsSignedIn(Boolean(data.session));
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsSignedIn(Boolean(session));
    });

    return () => subscription.unsubscribe();
  }, []);

  const results = useMemo(() => searchArcanum(query, language).slice(0, 5), [language, query]);
  const filteredBoards = useMemo(() => {
    return boards.filter((board) => {
      const categoryMatch = category === "All" || board.category === category;
      const tagMatch = activeTag === "All" || board.tags.includes(activeTag);
      return categoryMatch && tagMatch;
    });
  }, [activeTag, category]);

  const filteredPosts = useMemo(() => {
    const base = posts.filter((post) => activeTag === "All" || post.tags.includes(activeTag));
    return [...base].sort((a, b) => {
      if (sortMode === "latest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortMode === "popular") {
        return b.likeCount - a.likeCount;
      }
      if (sortMode === "views") {
        return b.viewCount - a.viewCount;
      }
      return b.likeCount + b.commentCount - (a.likeCount + a.commentCount);
    });
  }, [activeTag, sortMode]);

  function requireAuth(next: Modal) {
    if (!isSignedIn) {
      setModal("auth");
      return;
    }
    setModal(next);
  }

  async function signOut() {
    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setIsSignedIn(false);
  }

  async function completeAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthError("");
    setAuthLoading(true);

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const supabase = getSupabaseBrowserClient();

    if (!supabase) {
      setAuthError("Supabase environment variables are missing.");
      setAuthLoading(false);
      return;
    }

    const signIn = await supabase.auth.signInWithPassword({ email, password });
    if (!signIn.error) {
      setIsSignedIn(true);
      setModal(null);
      setAuthLoading(false);
      return;
    }

    const signUp = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          preferred_language: language,
          country_code: "KR"
        }
      }
    });

    setAuthLoading(false);
    if (signUp.error) {
      setAuthError(signUp.error.message);
      return;
    }

    setIsSignedIn(Boolean(signUp.data.session));
    setModal(null);
  }

  return (
    <main>
      <section className="shell">
        <header className="topbar">
          <a className="brand" href="#top" aria-label={t.home}>
            <span className="brand-mark">A</span>
            <span>ARCANUM</span>
          </a>

          <div className="search-wrap">
            <Search className="search-icon" size={18} aria-hidden="true" />
            <input
              aria-label={t.search}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.searchPlaceholder}
            />
            {query ? (
              <button className="icon-button" type="button" aria-label={t.clearSearch} onClick={() => setQuery("")}>
                <X size={16} />
              </button>
            ) : null}
            {query ? <SearchPreview results={results} query={query} language={language} /> : null}
          </div>

          <div className="top-actions">
            <label className="language-select">
              <Languages size={17} aria-hidden="true" />
              <span className="sr-only">{t.language}</span>
              <select value={language} onChange={(event) => setLanguage(event.target.value as LanguageCode)}>
                {languages.map((item) => (
                  <option value={item.code} key={item.code}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>

            <button className="ghost-button" type="button" onClick={() => (isSignedIn ? void signOut() : setModal("auth"))}>
              <ShieldCheck size={17} />
              {isSignedIn ? t.signedIn : t.signIn}
            </button>
          </div>
        </header>

        <section className="hero-grid" id="top">
          <div className="hero-copy">
            <div className="eyebrow">
              <Globe2 size={16} />
              {t.eyebrow}
            </div>
            <h1>ARCANUM</h1>
            <p>{t.hero}</p>
            <div className="hero-actions">
              <button className="primary-button" type="button" onClick={() => requireAuth("compose")}>
                <PenLine size={18} />
                {t.write}
              </button>
              <button className="secondary-button" type="button" onClick={() => requireAuth("board")}>
                <Plus size={18} />
                {t.openBoard}
              </button>
            </div>
          </div>

          <aside className="signal-panel" aria-label={t.status}>
            <div className="sigil-art" role="img" aria-label="ARCANUM archive map">
              <span>H</span>
              <span>K</span>
              <span>O</span>
              <span>L</span>
            </div>
            <div className="status-row">
              <span>{t.countryBadge}</span>
              <strong>{countryLabel("KR")}</strong>
            </div>
            <div className="status-row">
              <span>{t.searchTarget}</span>
              <strong>{t.searchTargetValue}</strong>
            </div>
            <div className="status-row muted">
              <span>GNOSIS</span>
              <strong>{t.disabled}</strong>
            </div>
          </aside>
        </section>

        <section className="toolbar" aria-label={t.explore}>
          <div className="toolbar-title">
            <Filter size={17} />
            {t.explore}
          </div>
          <select value={category} onChange={(event) => setCategory(event.target.value as Category | "All")} aria-label="Category filter">
            {allCategories.map((item) => (
              <option key={item} value={item}>
                {localize(categoryLabels[item], language)}
              </option>
            ))}
          </select>
          <select value={activeTag} onChange={(event) => setActiveTag(event.target.value)} aria-label="Tag filter">
            <option value="All">{t.all}</option>
            {tags.map((tagName) => (
              <option key={tagName}>{tagName}</option>
            ))}
          </select>
          <select value={sortMode} onChange={(event) => setSortMode(event.target.value as SortMode)} aria-label="Sort posts">
            <option value="relevance">Relevance</option>
            <option value="latest">Latest</option>
            <option value="popular">Most liked</option>
            <option value="views">Most viewed</option>
          </select>
        </section>

        <section className="content-grid">
          <section aria-labelledby="boards-heading">
            <div className="section-heading">
              <h2 id="boards-heading">{t.boards}</h2>
              <span>
                {filteredBoards.length} {t.active}
              </span>
            </div>
            <div className="board-grid">
              {filteredBoards.map((board) => (
                <article className="board-card" key={board.id}>
                  <div className="board-icon">{board.icon}</div>
                  <div>
                    <div className="card-kicker">
                      {countryLabel(board.countryCode)} - {localize(categoryLabels[board.category], language)}
                    </div>
                    <h3>{localize(board.name, language)}</h3>
                    <p>{localize(board.description, language)}</p>
                    <div className="tag-row">
                      {board.tags.map((tagName) => (
                        <button key={tagName} type="button" onClick={() => setActiveTag(tagName)}>
                          #{tagName}
                        </button>
                      ))}
                    </div>
                    <div className="card-footer">
                      <span>
                        {board.postCount} {t.posts}
                      </span>
                      <a href={`/boards/${board.slug}`} aria-label={localize(board.name, language)}>
                        <ChevronRight size={18} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <aside className="side-panel" aria-labelledby="rules-heading">
            <h2 id="rules-heading">{t.access}</h2>
            <div className="rule-item">
              <Lock size={18} />
              <span>{t.publicRead}</span>
            </div>
            <div className="rule-item">
              <Globe2 size={18} />
              <span>{t.countryLocked}</span>
            </div>
            <div className="rule-item">
              <Sparkles size={18} />
              <span>{t.gnosisFlag}</span>
            </div>
          </aside>
        </section>

        <section className="posts-section" aria-labelledby="posts-heading">
          <div className="section-heading">
            <h2 id="posts-heading">{t.recentPosts}</h2>
            <span>
              {filteredPosts.length} {t.results}
            </span>
          </div>
          <div className="post-list">
            {filteredPosts.map((post) => {
              const board = boards.find((item) => item.id === post.boardId);
              return (
                <article className="post-row" key={post.id}>
                  <div className="post-main">
                    <div className="card-kicker">
                      {board ? localize(board.name, language) : ""} - {countryLabel(post.authorCountry)} -{" "}
                      {new Intl.DateTimeFormat(dateLocale, { month: "short", day: "numeric" }).format(new Date(post.createdAt))}
                    </div>
                    <h3>{localize(post.title, language)}</h3>
                    <p>{localize(post.content, language)}</p>
                    <div className="tag-row">
                      {post.tags.map((tagName) => (
                        <button key={tagName} type="button" onClick={() => setActiveTag(tagName)}>
                          #{tagName}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="post-metrics" aria-label="Post metrics">
                    <span>
                      <Eye size={15} /> {post.viewCount.toLocaleString()}
                    </span>
                    <span>
                      <Heart size={15} /> {post.likeCount}
                    </span>
                    <span>
                      <MessageSquare size={15} /> {post.commentCount}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </section>

      {modal === "auth" ? (
        <AuthModal
          authError={authError}
          authLoading={authLoading}
          language={language}
          onClose={() => setModal(null)}
          onOAuth={startOAuth}
          onSubmit={completeAuth}
        />
      ) : null}
      {modal === "compose" ? <DraftModal language={language} onClose={() => setModal(null)} title={t.writePost} /> : null}
      {modal === "board" ? <DraftModal language={language} onClose={() => setModal(null)} title={t.boardCreate} /> : null}
    </main>
  );
}

async function startOAuth(provider: "google" | "apple") {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) {
    return;
  }

  await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${window.location.origin}/`
    }
  });
}

function SearchPreview({ results, query, language }: { results: SearchResult[]; query: string; language: LanguageCode }) {
  const t = ui[language];

  return (
    <div className="search-preview">
      <div className="preview-head">
        <span>{t.instantPreview}</span>
        <a href={`/search?q=${encodeURIComponent(query)}&lang=${language}`}>{t.allResults}</a>
      </div>
      {results.length ? (
        results.map((result) => (
          <a href={result.href} className="preview-item" key={`${result.type}-${result.id}`}>
            <span className="result-type">{result.type}</span>
            <strong>{result.title}</strong>
            <small>
              {countryLabel(result.countryCode)} - {result.tags.slice(0, 2).join(", ")}
            </small>
          </a>
        ))
      ) : (
        <div className="empty-preview">{t.noMatches}</div>
      )}
    </div>
  );
}

function AuthModal({
  authError,
  authLoading,
  language,
  onClose,
  onOAuth,
  onSubmit
}: {
  authError: string;
  authLoading: boolean;
  language: LanguageCode;
  onClose: () => void;
  onOAuth: (provider: "google" | "apple") => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const t = ui[language];

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <form className="modal" onSubmit={onSubmit}>
        <button className="icon-button close" type="button" aria-label="Close" onClick={onClose}>
          <X size={18} />
        </button>
        <h2 id="auth-title">{t.authTitle}</h2>
        <p>{t.authBody}</p>
        <label>
          {t.email}
          <input name="email" type="email" required placeholder="you@example.com" />
        </label>
        <label>
          {t.password}
          <input name="password" type="password" required minLength={6} placeholder="********" />
        </label>
        {authError ? <p className="form-error">{authError}</p> : null}
        <button className="primary-button full" type="submit">
          {authLoading ? "..." : t.continue}
        </button>
        <button className="secondary-button full" type="button" onClick={() => onOAuth("google")}>
          {t.google}
        </button>
        <button className="secondary-button full" type="button" onClick={() => onOAuth("apple")}>
          {t.apple}
        </button>
      </form>
    </div>
  );
}

function DraftModal({ language, onClose, title }: { language: LanguageCode; onClose: () => void; title: string }) {
  const t = ui[language];

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="draft-title">
      <form className="modal">
        <button className="icon-button close" type="button" aria-label="Close" onClick={onClose}>
          <X size={18} />
        </button>
        <h2 id="draft-title">{title}</h2>
        <p>{t.draftBody}</p>
        <label>
          {t.title}
          <input required placeholder={t.archiveTitle} />
        </label>
        <label>
          {t.tagInput}
          <input placeholder={t.tagPlaceholder} />
        </label>
        <label>
          {t.body}
          <textarea rows={5} placeholder={t.bodyPlaceholder} />
        </label>
        <button className="primary-button full" type="button" onClick={onClose}>
          {t.saveDraft}
        </button>
      </form>
    </div>
  );
}
