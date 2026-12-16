-- Existing installations may still have the original retention job.
select cron.unschedule(jobid)
from cron.job
where jobname = 'studybuddy-expire-traffic' and username = current_user;

select cron.schedule('pharmtech-prep-expire-traffic','17 3 * * *',
  $job$delete from reporting.page_views where viewed_at < now()-interval '90 days'$job$);
