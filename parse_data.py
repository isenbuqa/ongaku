import re

with open("sampledata.md", "r", encoding="utf-8") as f:
    lines = f.readlines()

songs = []
summaries = []
tie_ups = {}

# Parse songs
song_lines = [l.strip() for l in lines[2:102] if l.strip()]
for idx, line in enumerate(song_lines):
    overall_rank = idx + 1
    year = 1990 + (idx // 5)
    rank_in_year = (idx % 5) + 1
    
    parts = line.split(" - ", 1)
    title = parts[0].strip()
    artist = parts[1].strip() if len(parts) > 1 else ""
    
    songs.append({
        "overall_rank": overall_rank,
        "title": title,
        "artist": artist,
        "release_year": year,
        "rank_in_year": rank_in_year,
        "tie_up_category": "NULL",
        "tie_up_details": "NULL"
    })

# Parse summaries
summary_lines = [l.strip() for l in lines[103:123] if l.strip() and "Özeti:" in l]
for line in summary_lines:
    match = re.match(r"(\d{4}) Özeti:\s*(.*)", line)
    if match:
        year = int(match.group(1))
        summary_text = match.group(2)
        summaries.append({"year": year, "summary": summary_text})

# Parse tie-ups
tieup_start = 0
for i, line in enumerate(lines):
    if line.startswith("Hangi şarkı nerde kullanılmış"):
        tieup_start = i
        break

current_category = ""
for line in lines[tieup_start+1:]:
    line = line.strip()
    if not line: continue
    
    match = re.match(r"^(\d+)\.\s+(.*?):\s+(.*)", line)
    if match:
        overall_rank = int(match.group(1))
        details = match.group(3).strip()
        tie_ups[overall_rank] = {
            "category": current_category,
            "details": details
        }
    else:
        # It's a category
        current_category = line.split(" - ")[0].strip()

# Apply tie-ups to songs
for song in songs:
    r = song["overall_rank"]
    if r in tie_ups:
        cat_safe = tie_ups[r]['category'].replace("'", "''")
        det_safe = tie_ups[r]['details'].replace("'", "''")
        song["tie_up_category"] = f"'{cat_safe}'"
        song["tie_up_details"] = f"'{det_safe}'"

# Generate SQL
sql = "-- Otomatik Oluşturulan Veri Ekleme Scripti\n\n"

sql += "INSERT INTO public.yearly_summaries (year, summary) VALUES\n"
summary_values = []
for s in summaries:
    safe_summary = s['summary'].replace("'", "''")
    summary_values.append(f"({s['year']}, '{safe_summary}')")
sql += ",\n".join(summary_values) + "\nON CONFLICT (year) DO NOTHING;\n\n"

sql += "INSERT INTO public.songs (title, artist, release_year, rank_in_year, overall_rank, tie_up_category, tie_up_details) VALUES\n"
song_values = []
for s in songs:
    safe_title = s['title'].replace("'", "''")
    safe_artist = s['artist'].replace("'", "''")
    song_values.append(f"('{safe_title}', '{safe_artist}', {s['release_year']}, {s['rank_in_year']}, {s['overall_rank']}, {s['tie_up_category']}, {s['tie_up_details']})")
sql += ",\n".join(song_values) + ";\n"

with open("insert_data.sql", "w", encoding="utf-8") as f:
    f.write(sql)

print("SQL generated at insert_data.sql")
