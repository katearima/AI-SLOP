-- Seed data for AI Reality Lab (optional Supabase mode).
-- Mirrors the "AI in Your Life" categories in src/content/categories.ts.
-- Idempotent: safe to run more than once.

insert into public.scenario_categories (id, title, short_title, description, track, sort_order) values
  ('privacy', 'Privacy and personal data', 'Privacy', 'How AI systems collect, infer and reuse information about you — often in ways you never agreed to.', 'life', 10),
  ('deepfakes', 'Deepfakes and misinformation', 'Deepfakes', 'Synthetic voices, images and video that are increasingly hard to tell apart from reality.', 'life', 20),
  ('misinformation', 'Misinformation', 'Misinformation', 'Confident, fluent and wrong: how generated content spreads false information at scale.', 'life', 30),
  ('bias', 'Bias and discrimination', 'Bias', 'When automated decisions about jobs, loans, housing or policing treat people unequally.', 'life', 40),
  ('healthcare', 'Healthcare', 'Healthcare', 'Diagnostic tools, symptom checkers and triage systems: real benefits, and real failure modes.', 'life', 50),
  ('education', 'Education', 'Education', 'Hallucinated sources, unreliable cheating detectors, and what learning means when AI can do the homework.', 'life', 60),
  ('employment', 'Employment', 'Employment', 'Automated interviews, invisible rejections and AI performance reviews.', 'life', 70),
  ('financial-scams', 'Financial scams', 'Scams', 'Cloned voices, fake executives and synthetic investment pitches that target trust.', 'life', 80),
  ('autonomous-agents', 'Autonomous AI agents', 'Agents', 'AI that acts on your behalf — sending emails, making purchases, changing files — and sometimes gets it wrong.', 'life', 90),
  ('democracy', 'Democracy and civic rights', 'Democracy', 'Elections, public benefits, protest and policing in an age of automated decisions.', 'life', 100),
  ('emotional-manipulation', 'Emotional manipulation', 'Manipulation', 'Systems optimised for engagement that learn exactly what keeps you scrolling.', 'life', 110),
  ('cybersecurity', 'Cybersecurity', 'Cybersecurity', 'AI on both sides of the security contest: finding vulnerabilities, and exploiting them.', 'life', 120)
on conflict (id) do update set
  title       = excluded.title,
  short_title = excluded.short_title,
  description = excluded.description,
  track       = excluded.track,
  sort_order  = excluded.sort_order;
