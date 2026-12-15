-- إضافة أقسام المحتوى المفقودة دون المساس بالمواد الموجودة.
-- نفّذ هذا الملف مرة واحدة في Supabase > SQL Editor للمشروع الحالي.
begin;

alter table public.site_content
  drop constraint if exists site_content_section_check;

alter table public.site_content
  add constraint site_content_section_check
  check (section in (
    'news','books','articles','lectures','projects','activities','series','topics','quote',
    'charity_orphan','charity_food','charity_meat','charity_winter',
    'audios','audio_tafsir','noor_week','duas','audio_general'
  ));

commit;
