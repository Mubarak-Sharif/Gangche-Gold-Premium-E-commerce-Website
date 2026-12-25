-- Gangche Gold Supabase schema (Phase 2)
-- Supabase project bana kar SQL Editor mein ye poori file run karein.
-- Phir Netlify mein NEXT_PUBLIC_SUPABASE_URL aur NEXT_PUBLIC_SUPABASE_ANON_KEY add karein.

create extension if not exists "pgcrypto";

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'customer' check (role in ('admin','customer')),
  created_at timestamptz not null default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  image_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  label text not null,
  grams int not null,
  price_pkr int not null check (price_pkr > 0),
  stock int,
  unique (product_id, label)
);

create table if not exists product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  url text not null,
  alt text,
  sort_order int not null default 0
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null,
  customer_name text not null,
  phone text not null,
  email text,
  address text not null,
  city text not null,
  province text not null,
  postal_code text,
  notes text,
  subtotal_pkr int not null,
  shipping_pkr int,
  discount_pkr int not null default 0,
  total_pkr int not null,
  payment_method text not null default 'COD' check (payment_method in ('COD','ONLINE')),
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','failed','refunded')),
  status text not null default 'pending' check (status in ('pending','confirmed','shipped','delivered','cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_slug text not null,
  product_name text not null,
  variant_label text not null,
  unit_price_pkr int not null,
  quantity int not null check (quantity > 0)
);

create table if not exists addresses (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  full_name text not null,
  phone text not null,
  address text not null,
  city text not null,
  province text not null,
  postal_code text
);

create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  provider text,
  transaction_ref text,
  amount_pkr int not null,
  status text not null default 'pending' check (status in ('pending','verified','failed','refunded')),
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists coupons (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  percent_off int not null check (percent_off between 1 and 90),
  is_active boolean not null default true,
  expires_at timestamptz
);

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  customer_name text not null,
  rating int not null check (rating between 1 and 5),
  body text,
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists inventory (
  variant_id uuid primary key references product_variants(id) on delete cascade,
  quantity int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists site_settings (
  key text primary key,
  value jsonb not null
);

-- Row Level Security
alter table profiles enable row level security;
alter table products enable row level security;
alter table product_variants enable row level security;
alter table product_images enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table addresses enable row level security;
alter table payments enable row level security;
alter table coupons enable row level security;
alter table reviews enable row level security;
alter table inventory enable row level security;
alter table site_settings enable row level security;

-- Public sirf published products, variants, images aur approved reviews parh sakta hai.
create policy "public read products" on products for select using (is_published = true);
create policy "public read variants" on product_variants for select using (true);
create policy "public read images" on product_images for select using (true);
create policy "public read approved reviews" on reviews for select using (is_approved = true);
create policy "public read settings" on site_settings for select using (true);
-- Orders, payments, coupons aur admin writes sirf service role / admin se hongay.
-- Admin user banane ke baad profiles mein us ki role 'admin' kar dein aur
-- zaroorat ke mutabiq admin policies add karein. Service role key kabhi frontend mein na rakhein.

-- Seed: sirf 2 official products, confirmed prices
insert into products (slug, name, description, image_url) values
  ('himalayan-shilajit', 'Gangche Gold Himalayan Shilajit', 'From the Mountains of Gilgit Baltistan', '/images/gangche-gold-hero.jpg'),
  ('tumburuk-herbal-sip', 'Gangche Gold Tumburuk Herbal Sip', 'Gangche Herbal Sip, Gilgit Baltistan', '/images/tumburuk-herbal-sip.jpg')
on conflict (slug) do nothing;

insert into product_variants (product_id, label, grams, price_pkr)
select id, v.label, v.grams, v.price from products p
join (values ('10g',10,1300),('20g',20,2500),('30g',30,3500),('40g',40,4200),('50g',50,4999)) as v(label,grams,price) on true
where p.slug = 'himalayan-shilajit'
on conflict (product_id, label) do update set price_pkr = excluded.price_pkr;

insert into product_variants (product_id, label, grams, price_pkr)
select id, v.label, v.grams, v.price from products p
join (values ('10g',10,1200),('20g',20,2400),('30g',30,3300),('40g',40,4200),('50g',50,4999)) as v(label,grams,price) on true
where p.slug = 'tumburuk-herbal-sip'
on conflict (product_id, label) do update set price_pkr = excluded.price_pkr;

insert into site_settings (key, value) values
  ('whatsapp', '"923405169129"'),
  ('shipping_fee_pkr', 'null'),
  ('cod_enabled', 'true'),
  ('online_payment_enabled', 'false')
on conflict (key) do nothing;
