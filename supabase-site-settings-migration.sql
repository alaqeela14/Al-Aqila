-- ترحيل إعدادات التصميم العامة لموقع مؤسسة العقيلة
-- نفّذ هذا الملف مرة واحدة في Supabase > SQL Editor بعد مخطط لوحة التحكم الأساسي.

alter table public.site_content
  add column if not exists author_name text not null default '';

create table if not exists public.site_settings (
  id text primary key check (id = 'global'),
  settings jsonb not null default '{}'::jsonb,
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

drop policy if exists "public_read_site_settings" on public.site_settings;
create policy "public_read_site_settings"
on public.site_settings for select to anon, authenticated
using (true);

drop policy if exists "admins_write_site_settings" on public.site_settings;
create policy "admins_write_site_settings"
on public.site_settings for all to authenticated
using (
  exists (
    select 1 from public.admin_users a
    where a.user_id = auth.uid() and a.active = true
  )
)
with check (
  exists (
    select 1 from public.admin_users a
    where a.user_id = auth.uid() and a.active = true
  )
);

insert into public.site_settings (id, settings)
values (
  'global',
  '{"marqueeText":"اللهم صل على محمد وآل محمد، وعجل فرجهم","marqueeEnabled":true,"marqueeSpeed":30,"marqueeDirection":"left","marqueeFontSize":15,"bodyFontSize":14,"headingFontSize":28,"sectionFontSize":18,"articleFontSize":16,"newsFontSize":15,"authorFontSize":13,"authorColor":"#68716b","authorWeight":"400"}'::jsonb
)
on conflict (id) do nothing;
