-- Dữ liệu đồng bộ của app JEnglish: mỗi tài khoản JLife một dòng, chỉ chủ tài khoản đọc và ghi được.
create table public.jenglish_data (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null check (octet_length(data::text) < 3000000),
  rev bigint not null default 1 check (rev > 0),
  updated_at timestamptz not null default now()
);
comment on table public.jenglish_data is 'Dữ liệu đồng bộ của app JEnglish';
alter table public.jenglish_data enable row level security;
create policy "jenglish chi chu tai khoan" on public.jenglish_data for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
revoke all on public.jenglish_data from anon, authenticated;
grant select, insert, update on public.jenglish_data to authenticated;
