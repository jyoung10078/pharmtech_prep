alter table reporting.page_views
  drop constraint page_views_source_check,
  add constraint page_views_source_check
    check (source in ('direct','internal','search','social','external','unknown'));

alter table reporting.page_views
  drop constraint page_views_page_check,
  add constraint page_views_page_check
    check (page in ('/','/study','/study/math','/study/sig','/study/federal-law',
      '/study/case-vignette','/study/pharmacology','/sign-in','/sign-up','/dashboard','/profile','/settings','/progress',
      '/study/math/days-supply','/study/math/mg-to-mcg','/study/math/iv-flow-rate'));
