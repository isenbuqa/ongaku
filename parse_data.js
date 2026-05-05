const fs = require('fs');

const sampleDataStr = fs.readFileSync('sampledata.md', 'utf8');
const lyricsStr = fs.readFileSync('lyrics.md', 'utf8');
const oldSqlStr = fs.readFileSync('insert_data.sql', 'utf8');
let etkiStr = '';
try {
  etkiStr = fs.readFileSync('etki.md', 'utf8');
} catch(e) {}

// Tie Up data will be parsed from sampledata.md directly

// Parse Summaries
const summaryMatch = sampleDataStr.split('ÖZETLER:\n')[1];
const summaries = {};
if (summaryMatch) {
  const lines = summaryMatch.trim().split('\n');
  for (const line of lines) {
    const match = line.match(/^(\d{4}) Özeti:\s*(.*)/);
    if (match) {
      summaries[match[1]] = match[2];
    }
  }
}

// Parse Songs from sampledata.md
const songsBlocks = sampleDataStr.split('ÖZETLER:')[0].split('\n\n').map(b => b.trim()).filter(b => b.includes('- '));
const songs = [];
let overallRank = 1;

for (let i = 0; i < songsBlocks.length; i++) {
  const lines = songsBlocks[i].split('\n').map(l => l.trim()).filter(l => l);
  if (lines.length >= 3 && lines[0].includes(' - ')) {
    const [title, artist] = lines[0].split(' - ');
    let coverUrl = '';
    let audioUrl = '';
    
    for (let j = 1; j < lines.length; j++) {
      if (lines[j].includes('youtube.com') || lines[j].includes('youtu.be')) {
        audioUrl = lines[j].trim();
      } else if (lines[j].startsWith('http')) {
        coverUrl = lines[j].trim();
      }
    }

    const year = 1990 + Math.floor(i / 5);
    const rankInYear = (i % 5) + 1;

    songs.push({
      title: title.trim(),
      artist: artist.trim(),
      year,
      rankInYear,
      overallRank,
      coverUrl,
      audioUrl
    });
    overallRank++;
  }
}

// Parse Lyrics
// split by \n1) , \n2- etc.
const lyricsBlocks = ('\n' + lyricsStr).split(/\n\d+[-)]\s*/).filter(b => b.trim() !== '');
for (let i = 0; i < songs.length && i < lyricsBlocks.length; i++) {
  const block = lyricsBlocks[i].trim();
  const firstNewline = block.indexOf('\n');
  let lyrics = block;
  if (firstNewline !== -1) {
    lyrics = block.substring(firstNewline + 1).trim();
  } else {
    lyrics = '';
  }
  songs[i].lyrics = lyrics;
}

// Parse Impact
const etkiBlocks = ('\n' + etkiStr).split(/\n\d+[.-]\s*/).filter(b => b.trim() !== '');
for (let i = 0; i < songs.length && i < etkiBlocks.length; i++) {
  const block = etkiBlocks[i].trim();
  const firstNewline = block.indexOf('\n');
  let impact = block;
  if (firstNewline !== -1) {
    impact = block.substring(firstNewline + 1).trim();
  } else {
    impact = '';
  }
  songs[i].impact = impact;
}

// Parse Tie-Ups from sampledata.md
const tieUpStr = sampleDataStr.split('Hangi şarkı nerde kullanılmış(Tie-up kısımları):')[1];
const tieUpMap = {};
if (tieUpStr) {
  let currentCategory = '';
  const lines = tieUpStr.trim().split('\n').map(l => l.trim()).filter(l => l !== '');
  for (const line of lines) {
    if (line.match(/^\d+\./)) {
      // It's a song line
      const match = line.match(/^\d+\.\s*(.*?)\s*\((.*?)\):\s*(.*)/);
      if (match) {
        const title = match[1].trim();
        const artist = match[2].trim();
        const details = match[3].trim();
        tieUpMap[title] = { category: currentCategory, details: details };
      }
    } else {
      // It's a category line
      currentCategory = line;
    }
  }
}

for (let i = 0; i < songs.length; i++) {
  const title = songs[i].title;
  if (tieUpMap[title]) {
    songs[i].tieUpCategory = tieUpMap[title].category;
    songs[i].tieUpDetails = tieUpMap[title].details;
  }
}

// Generate SQL
let sql = `-- Otomatik Oluşturulan Veri Ekleme Scripti\n\n`;
sql += `INSERT INTO public.yearly_summaries (year, summary) VALUES\n`;
const sumVals = [];
for (let y = 1990; y <= 1999; y++) {
  const s = summaries[y] ? summaries[y].replace(/'/g, "''") : '';
  sumVals.push(`(${y}, '${s}')`);
}
sql += sumVals.join(',\n') + `\nON CONFLICT (year) DO UPDATE SET summary = EXCLUDED.summary;\n\n`;

// Clear existing songs before insert to avoid duplicates if needed, or use ON CONFLICT
sql += `DELETE FROM public.songs;\n`;
sql += `INSERT INTO public.songs (title, artist, release_year, rank_in_year, overall_rank, tie_up_category, tie_up_details, cover_url, audio_preview_url, lyrics, impact) VALUES\n`;

const songVals = [];
for (const s of songs) {
  const title = s.title.replace(/'/g, "''");
  const artist = s.artist.replace(/'/g, "''");
  const lyrics = s.lyrics ? `'${s.lyrics.replace(/'/g, "''")}'` : 'NULL';
  const impact = s.impact ? `'${s.impact.replace(/'/g, "''")}'` : 'NULL';
  
  const tieCat = s.tieUpCategory ? `'${s.tieUpCategory.replace(/'/g, "''")}'` : 'NULL';
  const tieDet = s.tieUpDetails ? `'${s.tieUpDetails.replace(/'/g, "''")}'` : 'NULL';

  songVals.push(`('${title}', '${artist}', ${s.year}, ${s.rankInYear}, ${s.overallRank}, ${tieCat}, ${tieDet}, '${s.coverUrl}', '${s.audioUrl}', ${lyrics}, ${impact})`);
}

sql += songVals.join(',\n') + `;\n`;

fs.writeFileSync('insert_data.sql', sql);
console.log('SQL Generated: ' + songs.length + ' songs parsed.');
