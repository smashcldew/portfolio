-- 補上 local_agent 的封面圖
UPDATE works SET cover = '/images/works/local-agent.webp', updated_at = CURRENT_TIMESTAMP
WHERE slug = 'local-agent';
