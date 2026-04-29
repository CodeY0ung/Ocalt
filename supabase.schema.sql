create extension if not exists pg_trgm;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  nickname text not null,
  country_code varchar(2) not null default 'UN',
  country_detected_at timestamptz,
  role text not null default 'member',
  created_at timestamptz not null default now(),
  constraint country_code_locked check (char_length(country_code) = 2)
);

create table if not exists public.boards (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null,
  icon text not null default 'A',
  category text not null,
  created_by uuid not null references public.profiles(id),
  country_code varchar(2) not null,
  post_count integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  board_id uuid not null references public.boards(id) on delete cascade,
  author_id uuid not null references public.profiles(id),
  title text not null,
  content text not null,
  search_vector tsvector,
  view_count integer not null default 0,
  like_count integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references public.profiles(id),
  content text not null,
  parent_id uuid references public.comments(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  board_id uuid references public.boards(id) on delete cascade,
  unique (name, board_id)
);

create table if not exists public.post_tags (
  post_id uuid not null references public.posts(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key (post_id, tag_id)
);

create table if not exists public.search_logs (
  id uuid primary key default gen_random_uuid(),
  query text not null,
  result_count integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists posts_search_idx on public.posts using gin(search_vector);
create index if not exists posts_title_trgm_idx on public.posts using gin(title gin_trgm_ops);
create index if not exists boards_name_trgm_idx on public.boards using gin(name gin_trgm_ops);

create trigger posts_search_update
before insert or update on public.posts
for each row execute function
  tsvector_update_trigger(search_vector, 'pg_catalog.simple', title, content);

alter table public.profiles enable row level security;
alter table public.boards enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.tags enable row level security;
alter table public.post_tags enable row level security;

create policy "profiles are readable" on public.profiles for select using (true);
create policy "boards are readable" on public.boards for select using (true);
create policy "posts are readable" on public.posts for select using (true);
create policy "comments are readable" on public.comments for select using (true);
create policy "tags are readable" on public.tags for select using (true);
create policy "members create boards" on public.boards for insert with check (auth.uid() = created_by);
create policy "authors create posts" on public.posts for insert with check (auth.uid() = author_id);
create policy "authors update own posts" on public.posts for update using (auth.uid() = author_id);
create policy "authors delete own posts" on public.posts for delete using (auth.uid() = author_id);
create policy "authors comment" on public.comments for insert with check (auth.uid() = author_id);
