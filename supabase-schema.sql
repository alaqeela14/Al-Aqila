-- مخطط قاعدة بيانات لوحة تحكم مؤسسة العقيلة
-- نفّذ هذا الملف في Supabase > SQL Editor.
-- لا تضف service_role key إلى ملفات الموقع.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'مدير الموقع',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.site_content (
  id uuid primary key default gen_random_uuid(),
  section text not null check (section in ('news','books','articles','lectures','projects','activities','series','topics','quote')),
  title text not null,
  author_name text not null default '',
  summary text not null default '',
  body text not null default '',
  media_url text not null default '',
  item_date date,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists site_content_section_published_idx
  on public.site_content(section, published, sort_order, created_at desc);

alter table public.admin_users enable row level security;
alter table public.site_content enable row level security;

-- يستطيع المستخدم قراءة سجل صلاحياته فقط؛ لا يستطيع منح نفسه صلاحية.
drop policy if exists "admins_read_own_membership" on public.admin_users;

create policy "admins_read_own_membership"
on public.admin_users for select to authenticated
using (user_id = auth.uid() and active = true);

-- المحتوى المنشور متاح للزوار، والمسودات متاحة للمديرين فقط.
drop policy if exists "public_read_published_content" on public.site_content;

create policy "public_read_published_content"
on public.site_content for select to anon, authenticated
using (published = true);

drop policy if exists "admins_read_all_content" on public.site_content;

create policy "admins_read_all_content"
on public.site_content for select to authenticated
using (exists (
  select 1 from public.admin_users a
  where a.user_id = auth.uid() and a.active = true
));

drop policy if exists "admins_insert_content" on public.site_content;

create policy "admins_insert_content"
on public.site_content for insert to authenticated
with check (
  exists (select 1 from public.admin_users a where a.user_id = auth.uid() and a.active = true)
  and (created_by is null or created_by = auth.uid())
);

drop policy if exists "admins_update_content" on public.site_content;

create policy "admins_update_content"
on public.site_content for update to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid() and a.active = true))
with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid() and a.active = true));

drop policy if exists "admins_delete_content" on public.site_content;

create policy "admins_delete_content"
on public.site_content for delete to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid() and a.active = true));

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists site_content_updated_at on public.site_content;
create trigger site_content_updated_at
before update on public.site_content
for each row execute function public.set_updated_at();

-- مساحة عامة لعرض الصور والملفات المرتبطة بالمحتوى.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-media', 'site-media', true, 52428800,
  array['image/jpeg','image/png','image/webp','image/gif','application/pdf','audio/mpeg','video/mp4'])
on conflict (id) do nothing;

drop policy if exists "public_read_site_media" on storage.objects;

create policy "public_read_site_media"
on storage.objects for select to anon, authenticated
using (bucket_id = 'site-media');

drop policy if exists "admins_upload_site_media" on storage.objects;

create policy "admins_upload_site_media"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'site-media'
  and exists (select 1 from public.admin_users a where a.user_id = auth.uid() and a.active = true)
);

drop policy if exists "admins_update_site_media" on storage.objects;

create policy "admins_update_site_media"
on storage.objects for update to authenticated
using (
  bucket_id = 'site-media'
  and exists (select 1 from public.admin_users a where a.user_id = auth.uid() and a.active = true)
)
with check (
  bucket_id = 'site-media'
  and exists (select 1 from public.admin_users a where a.user_id = auth.uid() and a.active = true)
);

drop policy if exists "admins_delete_site_media" on storage.objects;

create policy "admins_delete_site_media"
on storage.objects for delete to authenticated
using (
  bucket_id = 'site-media'
  and exists (select 1 from public.admin_users a where a.user_id = auth.uid() and a.active = true)
);

-- إدارة قائمة موقع مؤسسة العقيلة: أقسام رئيسية وفرعية
create table if not exists public.navigation_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  target text,
  parent_id uuid references public.navigation_items(id) on delete cascade,
  sort_order integer not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  constraint navigation_items_not_self_parent check (parent_id is null or parent_id <> id)
);
create index if not exists navigation_items_parent_sort_idx on public.navigation_items(parent_id, sort_order, created_at);
alter table public.navigation_items enable row level security;
drop policy if exists "public_read_visible_navigation" on public.navigation_items;
create policy "public_read_visible_navigation" on public.navigation_items for select to anon, authenticated using (is_visible = true);
drop policy if exists "admins_read_all_navigation" on public.navigation_items;
create policy "admins_read_all_navigation" on public.navigation_items for select to authenticated using (exists (select 1 from public.admin_users a where a.user_id=auth.uid() and a.active=true));
drop policy if exists "admins_insert_navigation" on public.navigation_items;
create policy "admins_insert_navigation" on public.navigation_items for insert to authenticated with check (exists (select 1 from public.admin_users a where a.user_id=auth.uid() and a.active=true));
drop policy if exists "admins_update_navigation" on public.navigation_items;
create policy "admins_update_navigation" on public.navigation_items for update to authenticated using (exists (select 1 from public.admin_users a where a.user_id=auth.uid() and a.active=true)) with check (exists (select 1 from public.admin_users a where a.user_id=auth.uid() and a.active=true));
drop policy if exists "admins_delete_navigation" on public.navigation_items;
create policy "admins_delete_navigation" on public.navigation_items for delete to authenticated using (exists (select 1 from public.admin_users a where a.user_id=auth.uid() and a.active=true));
insert into public.navigation_items(title,target,sort_order,is_visible)
select v.title,v.target,v.sort_order,true from (values
 ('الرئيسية','page-home',0),('تفسير القرآن الكريم','page-tafsir',10),('نور الأسبوع','page-noor-week',20),('أدعية وزيارات','page-duas',30),('الدروس والمحاضرات','page-lectures',40),('أخبار ونشاطات','page-news',50),('بحوث ومقالات','page-articles',60),('مكتبة المؤسسة','page-books',70),('استفتاء','page-fatwa',80),('قسم المرئيات','page-visuals',90),('قسم الصوتيات','page-audios',100),('وصايا','page-wasaya',110),('المشاريع الثقافية','page-cultural-projects',120),('المشاريع الخيرية','page-charity-projects',130),('الأرشيف','page-archive',140),('عن المؤسسة','page-about',150),('تواصل معنا','page-contact',160),('مواقع مفيدة','page-useful',170)
) as v(title,target,sort_order)
where not exists (
  select 1 from public.navigation_items n
  where n.parent_id is null and n.target = v.target
);


-- إعدادات التصميم العامة والشريط المتحرك.
create table if not exists public.site_settings (
 id text primary key check (id='global'),
 settings jsonb not null default '{}'::jsonb,
 updated_by uuid references auth.users(id),
 updated_at timestamptz not null default now()
);
alter table public.site_settings enable row level security;
drop policy if exists "public_read_site_settings" on public.site_settings;
create policy "public_read_site_settings" on public.site_settings for select to anon,authenticated using (true);
drop policy if exists "admins_write_site_settings" on public.site_settings;
create policy "admins_write_site_settings" on public.site_settings for all to authenticated
using (exists(select 1 from public.admin_users a where a.user_id=auth.uid() and a.active=true))
with check (exists(select 1 from public.admin_users a where a.user_id=auth.uid() and a.active=true));
insert into public.site_settings(id,settings) values('global','{"marqueeText":"اللهم صل على محمد وآل محمد، وعجل فرجهم","marqueeEnabled":true,"marqueeSpeed":30,"marqueeDirection":"left","marqueeFontSize":15,"bodyFontSize":14,"headingFontSize":28,"sectionFontSize":18,"articleFontSize":16,"newsFontSize":15,"authorFontSize":13,"authorColor":"#68716b","authorWeight":"400"}'::jsonb) on conflict(id) do nothing;
