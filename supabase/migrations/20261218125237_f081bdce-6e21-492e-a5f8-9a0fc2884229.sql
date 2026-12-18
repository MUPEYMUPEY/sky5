ALTER TABLE public.aura_assistant_logs
  ADD COLUMN IF NOT EXISTS request text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS target text,
  ADD COLUMN IF NOT EXISTS value text,
  ADD COLUMN IF NOT EXISTS reply text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS sources text[] NOT NULL DEFAULT '{}'::text[];
ALTER TABLE public.aura_assistant_logs
  ALTER COLUMN app SET DEFAULT 'aura',
  ALTER COLUMN query SET DEFAULT '',
  ALTER COLUMN user_id SET DEFAULT auth.uid();

ALTER TABLE public.lab_activity
  ADD COLUMN IF NOT EXISTS kind text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS app_key text,
  ADD COLUMN IF NOT EXISTS seconds_saved integer NOT NULL DEFAULT 0;
ALTER TABLE public.lab_activity
  ALTER COLUMN action SET DEFAULT '',
  ALTER COLUMN app SET DEFAULT 'lab',
  ALTER COLUMN entity_title SET DEFAULT '',
  ALTER COLUMN user_id SET DEFAULT auth.uid(),
  ALTER COLUMN created_at SET DEFAULT now(),
  ALTER COLUMN created_at SET NOT NULL;

ALTER TABLE public.st_teams
  ADD COLUMN IF NOT EXISTS department text NOT NULL DEFAULT 'Général',
  ADD COLUMN IF NOT EXISTS mission text;

ALTER TABLE public.st_agents
  ADD COLUMN IF NOT EXISTS is_chief boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'idle';

ALTER TABLE public.skytask_tasks
  ADD COLUMN IF NOT EXISTS due_at timestamp with time zone,
  ADD COLUMN IF NOT EXISTS status text DEFAULT 'todo',
  ADD COLUMN IF NOT EXISTS completed_at timestamp with time zone;
