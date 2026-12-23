alter table reporting.practice_events drop constraint practice_events_mode_check,
  add constraint practice_events_mode_check check(mode in ('math','sig','pharmacology','federal-law','case-vignette','mixed'));
alter table reporting.page_views drop constraint page_views_page_check,
  add constraint page_views_page_check check(page in ('/','/study','/study/math','/study/sig','/study/federal-law',
    '/study/case-vignette','/study/pharmacology','/sign-in','/sign-up','/dashboard','/profile','/settings','/progress',
    '/study/math/days-supply','/study/math/mg-to-mcg','/study/math/iv-flow-rate','/ptcb-practice-test'));
