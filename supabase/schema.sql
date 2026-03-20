-- ユーザー（Supabase Authと連携）
create table if not exists users (
  id uuid references auth.users primary key,
  email text,
  display_name text,
  role text default 'user',
  created_at timestamptz default now()
);

-- 店舗・農園・販売所
create table if not exists stores (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text not null,
  address text,
  prefecture text,
  lat float,
  lng float,
  description text,
  phone text,
  website text,
  opening_hours text,
  verified boolean default false,
  owner_id uuid references users(id),
  created_at timestamptz default now()
);

-- 店舗が扱う果物（中間テーブル）
create table if not exists store_fruits (
  id uuid primary key default gen_random_uuid(),
  store_id uuid references stores(id) on delete cascade,
  fruit_name text not null,
  season text
);

-- 口コミ
create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  store_id uuid references stores(id) on delete cascade,
  user_id uuid references users(id),
  rating integer check (rating between 1 and 5),
  body text,
  created_at timestamptz default now()
);

-- 果物マスター
create table if not exists fruits (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_en text,
  season_start text,
  season_end text,
  description text,
  pick_guide text,
  nutrition jsonb,
  emoji text
);

-- レシピ
create table if not exists recipes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text,
  cook_time integer,
  difficulty text,
  body_mdx text,
  author_id uuid references users(id),
  fruit_tags text[],
  created_at timestamptz default now()
);

-- 健康・栄養コラム
create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text,
  body_mdx text,
  source_url text,
  ai_generated boolean default false,
  published boolean default false,
  created_at timestamptz default now()
);

-- ふるさと納税・アフィリエイト商品
create table if not exists affiliate_products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  region text,
  platform text,
  url text not null,
  price integer,
  fruit_tag text,
  featured boolean default false,
  created_at timestamptz default now()
);

-- メルマガ登録
create table if not exists newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz default now()
);

-- RLS有効化
alter table users enable row level security;
alter table stores enable row level security;
alter table store_fruits enable row level security;
alter table reviews enable row level security;
alter table fruits enable row level security;
alter table recipes enable row level security;
alter table articles enable row level security;
alter table affiliate_products enable row level security;
alter table newsletter_subscribers enable row level security;

-- RLSポリシー: stores（全員が読める）
create policy "stores_select" on stores for select using (true);
create policy "stores_update_owner" on stores for update using (auth.uid() = owner_id);

-- RLSポリシー: store_fruits（全員が読める）
create policy "store_fruits_select" on store_fruits for select using (true);

-- RLSポリシー: reviews（全員が読める、ログインユーザーのみ投稿可、自分のみ削除可）
create policy "reviews_select" on reviews for select using (true);
create policy "reviews_insert" on reviews for insert with check (auth.uid() = user_id);
create policy "reviews_delete" on reviews for delete using (auth.uid() = user_id);

-- RLSポリシー: fruits（全員が読める）
create policy "fruits_select" on fruits for select using (true);

-- RLSポリシー: recipes（全員が読める）
create policy "recipes_select" on recipes for select using (true);

-- RLSポリシー: articles（公開済みのみ読める）
create policy "articles_select" on articles for select using (published = true);

-- RLSポリシー: affiliate_products（全員が読める）
create policy "affiliate_products_select" on affiliate_products for select using (true);

-- RLSポリシー: newsletter_subscribers（匿名挿入可、読み取り不可）
create policy "newsletter_insert" on newsletter_subscribers for insert with check (true);

-- RLSポリシー: users（自分のレコードのみ）
create policy "users_select_own" on users for select using (auth.uid() = id);
create policy "users_update_own" on users for update using (auth.uid() = id);
