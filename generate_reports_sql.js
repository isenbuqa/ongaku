const fs = require('fs');
const path = require('path');

const mdPath = '/home/isenbuqa/.gemini/antigravity/brain/935d72c4-8993-4609-bc37-5605ff62e760/90s_japanese_music_report.md';
const outputPath = path.join(__dirname, 'insert_reports.sql');

try {
  const rawContent = fs.readFileSync(mdPath, 'utf8');
  // Strip '---' horizontal rules since we now parse by headings in the frontend
  const content = rawContent.replace(/\n---\n/g, '\n');
  const escapedContent = content.replace(/'/g, "''");
  
  const sql = `-- Otomatik Oluşturulan Rapor Ekleme Scripti

TRUNCATE TABLE public.decade_reports;

INSERT INTO public.decade_reports (decade_start, title, content_md) VALUES
(1990, '1990-1999 J-Pop Şarkıları Üzerinden Toplumsal Bir Çözümleme', '${escapedContent}');
`;

  fs.writeFileSync(outputPath, sql);
  console.log('Successfully generated insert_reports.sql');
} catch (error) {
  console.error('Error generating sql:', error);
}
