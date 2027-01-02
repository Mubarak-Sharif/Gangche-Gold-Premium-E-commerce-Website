-- Gangche Gold: safe guest orders (31 Dec 2026 plan)
-- Pehle purani supabase/schema.sql naye Gangche Gold project mein run hogi,
-- phir ye file run hogi. BS Marble wale project mein ye SQL NAHI chalani.
-- Customer bina login order karega, lekin orders table public nahi hogi:
-- guest sirf place_order function chala sakta hai, orders parh nahi sakta.
-- Prices browser se nahi aayengi, database ke product_variants se aayengi.

create or replace function public.place_order(
  p_customer_name text,
  p_phone text,
  p_address text,
  p_city text,
  p_province text,
  p_postal_code text,
  p_notes text,
  p_items jsonb
)
returns table (order_code text, subtotal_pkr int, total_pkr int)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_item jsonb;
  v_slug text;
  v_label text;
  v_qty int;
  v_product_name text;
  v_unit_price int;
  v_subtotal int := 0;
  v_order_id uuid;
  v_order_code text;
  v_attempt int := 0;
begin
  if length(trim(coalesce(p_customer_name, ''))) < 3 then
    raise exception 'Apna poora naam likhein.';
  end if;
  if regexp_replace(coalesce(p_phone, ''), '[\s-]', '', 'g') !~ '^(\+92|0)3[0-9]{9}$' then
    raise exception 'Durust Pakistani mobile number likhein.';
  end if;
  if length(trim(coalesce(p_address, ''))) < 10 then
    raise exception 'Poora delivery address likhein.';
  end if;
  if length(trim(coalesce(p_city, ''))) = 0 or length(trim(coalesce(p_province, ''))) = 0 then
    raise exception 'Sheher aur province select karein.';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array'
     or jsonb_array_length(p_items) = 0 or jsonb_array_length(p_items) > 20 then
    raise exception 'Cart khaali hai ya items zyada hain.';
  end if;

  -- Pehle tamam items aur prices database se check karo, phir order banao.
  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_slug := v_item ->> 'slug';
    v_label := v_item ->> 'variant_label';
    v_qty := coalesce((v_item ->> 'quantity')::int, 0);
    if v_qty < 1 or v_qty > 50 then
      raise exception 'Quantity 1 se 50 ke darmiyan rakhein.';
    end if;
    select p.name, pv.price_pkr into v_product_name, v_unit_price
    from public.products p
    join public.product_variants pv on pv.product_id = p.id
    where p.slug = v_slug and pv.label = v_label and p.is_published = true;
    if v_unit_price is null then
      raise exception 'Ye product ya size available nahi hai.';
    end if;
    v_subtotal := v_subtotal + (v_unit_price * v_qty);
  end loop;

  loop
    v_attempt := v_attempt + 1;
    v_order_code := 'GG-' || to_char(now(), 'YYYYMMDD') || '-'
      || lpad(floor(random() * 10000)::int::text, 4, '0');
    begin
      insert into public.orders (
        order_code, customer_name, phone, address, city, province,
        postal_code, notes, subtotal_pkr, shipping_pkr, total_pkr,
        payment_method, payment_status, status
      ) values (
        v_order_code, trim(p_customer_name), trim(p_phone), trim(p_address),
        trim(p_city), trim(p_province), nullif(trim(coalesce(p_postal_code, '')), ''),
        nullif(trim(coalesce(p_notes, '')), ''), v_subtotal, null, v_subtotal,
        'COD', 'pending', 'pending'
      )
      returning id into v_order_id;
      exit;
    exception when unique_violation then
      if v_attempt >= 10 then raise; end if;
    end;
  end loop;

  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_slug := v_item ->> 'slug';
    v_label := v_item ->> 'variant_label';
    v_qty := (v_item ->> 'quantity')::int;
    select p.name, pv.price_pkr into v_product_name, v_unit_price
    from public.products p
    join public.product_variants pv on pv.product_id = p.id
    where p.slug = v_slug and pv.label = v_label;
    insert into public.order_items (
      order_id, product_slug, product_name, variant_label, unit_price_pkr, quantity
    ) values (v_order_id, v_slug, v_product_name, v_label, v_unit_price, v_qty);
  end loop;

  return query select v_order_code, v_subtotal, v_subtotal;
end;
$$;

revoke all on function public.place_order(text, text, text, text, text, text, text, jsonb) from public;
grant execute on function public.place_order(text, text, text, text, text, text, text, jsonb) to anon, authenticated;

-- Admin sirf apne Supabase Auth login se orders dekhega aur status badlega.
-- Customer ke liye koi login nahi. Admin sirf Supabase Auth login se orders dekhega.
drop policy if exists "admin read orders" on public.orders;
create policy "admin read orders" on public.orders
  for select to authenticated
  using (exists (select 1 from public.profiles
                 where profiles.id = auth.uid() and profiles.role = 'admin'));

drop policy if exists "admin update orders" on public.orders;
create policy "admin update orders" on public.orders
  for update to authenticated
  using (exists (select 1 from public.profiles
                 where profiles.id = auth.uid() and profiles.role = 'admin'))
  with check (exists (select 1 from public.profiles
                      where profiles.id = auth.uid() and profiles.role = 'admin'));

drop policy if exists "admin read order items" on public.order_items;
create policy "admin read order items" on public.order_items
  for select to authenticated
  using (exists (select 1 from public.profiles
                 where profiles.id = auth.uid() and profiles.role = 'admin'));

drop policy if exists "read own profile" on public.profiles;
create policy "read own profile" on public.profiles
  for select to authenticated
  using (id = auth.uid());

-- Admin user Supabase dashboard se banane ke BAAD, neeche wali line mein
-- apni admin email likh kar sirf ye ek line run karni hai:
-- insert into public.profiles (id, role)
-- select id, 'admin' from auth.users where email = 'APKI-ADMIN-EMAIL'
-- on conflict (id) do update set role = 'admin';
