-- 補上封面圖，以及 MD 閱讀器的下載連結
UPDATE works SET cover = '/images/works/' || slug || '.webp', updated_at = CURRENT_TIMESTAMP
WHERE slug IN ('chill-life', 'pool-8ball', 'tech-cloud', 'md-reader');

UPDATE works SET
  download_url = 'https://github.com/smashcldew/MD_Reader/releases/download/V1.0.0/MD-Reader-Portable-1.0.0.exe',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'md-reader';
