create extension if not exists pg_trgm;

create table users (
  id uuid primary key,
  email text not null unique,
  nickname text not null unique,
  country_code varchar(2) not null default 'UN',
  country_detected_at timestamptz,
  role text not null default 'USER',
  created_at timestamptz not null default now()
);

create table books (
  id uuid primary key,
  title text not null,
  original_title text,
  author text not null,
  published_year integer,
  publisher text,
  category text not null,
  description text not null,
  cover_url text,
  pdf_url text,
  view_count integer not null default 0,
  review_count integer not null default 0,
  wishlist_count integer not null default 0,
  search_vector tsvector,
  created_by uuid references users(id),
  created_at timestamptz not null default now()
);

create table book_reviews (
  id uuid primary key,
  book_id uuid not null references books(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,
  rating numeric(2,1) not null check (rating >= 0 and rating <= 5),
  body text not null,
  created_at timestamptz not null default now()
);

create table book_reads (
  user_id uuid not null references users(id) on delete cascade,
  book_id uuid not null references books(id) on delete cascade,
  status text not null check (status in ('READING', 'DONE', 'WISHLIST')),
  memo text,
  created_at timestamptz not null default now(),
  primary key (user_id, book_id)
);

create table posts (
  id uuid primary key,
  board text not null,
  author_id uuid not null references users(id) on delete cascade,
  linked_book_id uuid references books(id) on delete set null,
  title text not null,
  content text not null,
  search_vector tsvector,
  view_count integer not null default 0,
  created_at timestamptz not null default now()
);

create table comments (
  id uuid primary key,
  post_id uuid not null references posts(id) on delete cascade,
  author_id uuid not null references users(id) on delete cascade,
  content text not null,
  parent_id uuid references comments(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table scraps (
  user_id uuid not null references users(id) on delete cascade,
  post_id uuid not null references posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);

create table notes (
  id uuid primary key,
  user_id uuid not null references users(id) on delete cascade,
  title text not null,
  content text not null,
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);

create table tags (
  id uuid primary key,
  name text not null unique
);

create table post_tags (
  post_id uuid not null references posts(id) on delete cascade,
  tag_id uuid not null references tags(id) on delete cascade,
  primary key (post_id, tag_id)
);

create table book_tags (
  book_id uuid not null references books(id) on delete cascade,
  tag_id uuid not null references tags(id) on delete cascade,
  primary key (book_id, tag_id)
);

create table search_logs (
  id uuid primary key,
  query text not null,
  result_count integer not null default 0,
  created_at timestamptz not null default now()
);

create index books_search_idx on books using gin(search_vector);
create index posts_search_idx on posts using gin(search_vector);
create index books_title_trgm_idx on books using gin(title gin_trgm_ops);
create index posts_title_trgm_idx on posts using gin(title gin_trgm_ops);

create trigger books_search_update
before insert or update on books
for each row execute function
  tsvector_update_trigger(search_vector, 'pg_catalog.simple', title, original_title, author, description);

create trigger posts_search_update
before insert or update on posts
for each row execute function
  tsvector_update_trigger(search_vector, 'pg_catalog.simple', title, content);
