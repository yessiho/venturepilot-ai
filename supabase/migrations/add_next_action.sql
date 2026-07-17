alter table coach_tasks
add column impact integer default 5;

alter table coach_tasks
add column priority text default 'medium';

alter table coach_tasks
add column estimated_score integer default 5;