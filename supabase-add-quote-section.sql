-- إضافة قسم كلام المعصوم عليه السلام إلى الأقسام المسموح بها
-- نفّذ هذا الملف مرة واحدة في Supabase > SQL Editor.

alter table public.site_content
  drop constraint if exists site_content_section_check;

alter table public.site_content
  add constraint site_content_section_check
  check (section in ('news','books','articles','lectures','projects','activities','series','topics','quote'));
