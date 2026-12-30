-- local_agent 更新到 v0.2.0
UPDATE works SET version = 'v0.2.0', date = '2026-12-30', updated_at = CURRENT_TIMESTAMP
WHERE slug = 'local-agent';
