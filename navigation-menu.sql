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

-- تعبئة القائمة الحالية مرة واحدة مع المحافظة على الروابط الحالية.
insert into public.navigation_items(title,target,sort_order,is_visible)
select v.title,v.target,v.sort_order,true from (values
 ('الرئيسية','page-home',0),('تفسير القرآن الكريم','page-tafsir',10),('نور الأسبوع','page-noor-week',20),('أدعية وزيارات','page-duas',30),('الدروس والمحاضرات','page-lectures',40),('أخبار ونشاطات','page-news',50),('بحوث ومقالات','page-articles',60),('مكتبة المؤسسة','page-books',70),('استفتاء','page-fatwa',80),('قسم المرئيات','page-visuals',90),('قسم الصوتيات','page-audios',100),('وصايا','page-wasaya',110),('المشاريع الثقافية','page-cultural-projects',120),('المشاريع الخيرية','page-charity-projects',130),('الأرشيف','page-archive',140),('عن المؤسسة','page-about',150),('تواصل معنا','page-contact',160),('مواقع مفيدة','page-useful',170)
) as v(title,target,sort_order)
where not exists (
  select 1 from public.navigation_items n
  where n.parent_id is null and n.target = v.target
);
