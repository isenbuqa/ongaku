const fs = require('fs');
const path = require('path');

const mdPath = '/home/isenbuqa/.gemini/antigravity/brain/935d72c4-8993-4609-bc37-5605ff62e760/90s_japanese_music_report.md';
const outputPath = path.join(__dirname, 'insert_reports.sql');

try {
  const content = fs.readFileSync(mdPath, 'utf8');
  const escapedContent = content.replace(/'/g, "''");
  
  const sql = `-- Otomatik Oluşturulan Rapor Ekleme Scripti

INSERT INTO public.decade_reports (decade_start, title, content_md) VALUES
(1990, '1990’lar Japonya’sının Müzik Üzerinden Sosyo-Kültürel ve Ekonomik Analizi', '${escapedContent}');
`;

  fs.writeFileSync(outputPath, sql);
  console.log('Successfully generated insert_reports.sql');
} catch (error) {
  console.error('Error generating sql:', error);
}
