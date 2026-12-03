-- Jalankan seluruh isi file ini di Supabase > SQL Editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  role text not null default 'user',
  plan text not null default 'free',
  notes_used int not null default 0,
  notes_limit int not null default 10,
  plan_expires_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  category_slug text not null default 'umum',
  invoice_number text not null,
  total numeric not null default 0,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  plan text not null,
  amount numeric not null,
  status text not null default 'pending',
  provider text not null default 'midtrans',
  order_id text unique,
  snap_token text,
  snap_redirect_url text,
  proof_url text,
  created_at timestamptz default now(),
  paid_at timestamptz
);

create table if not exists public.app_settings (
  key text primary key,
  value text
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.invoices enable row level security;
alter table public.payments enable row level security;
alter table public.app_settings enable row level security;

drop policy if exists "users read own profile" on public.profiles;
create policy "users read own profile" on public.profiles for select using (auth.uid() = id);

drop policy if exists "users read own invoices" on public.invoices;
create policy "users read own invoices" on public.invoices for select using (auth.uid() = user_id);

drop policy if exists "users read own payments" on public.payments;
create policy "users read own payments" on public.payments for select using (auth.uid() = user_id);

drop policy if exists "public read settings" on public.app_settings;
create policy "public read settings" on public.app_settings for select using (true);

-- Penulisan data (nota, pembayaran, pengaturan) dilakukan lewat API server
-- memakai SUPABASE_SERVICE_ROLE_KEY, sehingga pengguna tidak bisa mengubah
-- kuota, paket, atau role mereka sendiri.

-- Jadikan diri Anda admin setelah mendaftar:
-- update public.profiles set role = 'admin' where email = 'email-anda@example.com';
