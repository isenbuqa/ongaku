export interface Song {
  id: string;
  title: string;
  artist: string;
  imageUrl: string;
  tieUp?: string;
}

export interface YearWrap {
  year: number;
  summary: string;
  songs: Song[];
  themeColor: string;
}

export const jpop90sData: YearWrap[] = [
  {
    year: 1990,
    themeColor: "from-pink-500 to-rose-500",
    summary: "The beginning of the decade saw the explosive popularity of tie-in songs with TV dramas and anime. The CD era was fully underway, replacing vinyl and cassettes.",
    songs: [
      { id: "1990-1", title: "Odoru Pompoko Rin", artist: "B.B.Queens", imageUrl: "https://picsum.photos/seed/bbqueens/400/400", tieUp: "Chibi Maruko-chan ED" },
      { id: "1990-2", title: "Roman Hikou", artist: "Kome Kome Club", imageUrl: "https://picsum.photos/seed/kome/400/400", tieUp: "JAL Okinawa Campaign" },
      { id: "1990-3", title: "Egao no Yukue", artist: "Dreams Come True", imageUrl: "https://picsum.photos/seed/dct1990/400/400", tieUp: "Sotsugyou (Drama)" },
      { id: "1990-4", title: "Sayonara Jinrui", artist: "Tama", imageUrl: "https://picsum.photos/seed/tama/400/400", tieUp: "Kirin Beverage Ad" },
      { id: "1990-5", title: "Jealousy wo Nemurasete", artist: "Kyosuke Himuro", imageUrl: "https://picsum.photos/seed/himuro/400/400", tieUp: "TV Drama Tie-up" },
    ]
  },
  {
    year: 1991,
    themeColor: "from-orange-400 to-amber-500",
    summary: "A landmark year fueled by 'Getsu-9' (Monday 9 PM) TV dramas. Millions of CDs were sold simply because they were theme songs of massively popular romantic series.",
    songs: [
      { id: "1991-1", title: "Oh! Yeah! / Love Story wa Totsuzen ni", artist: "Kazumasa Oda", imageUrl: "https://picsum.photos/seed/oda/400/400", tieUp: "Tokyo Love Story (Drama)" },
      { id: "1991-2", title: "Say Yes", artist: "Chage and Aska", imageUrl: "https://picsum.photos/seed/chage/400/400", tieUp: "101-kai me no Propose (Drama)" },
      { id: "1991-3", title: "Ai wa Katsu", artist: "KAN", imageUrl: "https://picsum.photos/seed/kan/400/400", tieUp: "Yamada Katsute Nai Terebi" },
      { id: "1991-4", title: "Donna Toki mo.", artist: "Noriyuki Makihara", imageUrl: "https://picsum.photos/seed/makihara/400/400", tieUp: "KFC Commercial" },
      { id: "1991-5", title: "Hajimari wa Itsumo Ame", artist: "Aska", imageUrl: "https://picsum.photos/seed/aska/400/400", tieUp: "Panasonic Ad" },
    ]
  },
  {
    year: 1992,
    themeColor: "from-yellow-400 to-lime-400",
    summary: "The Being agency boom begins in earnest. Rock bands and pop units produced by Daikou Nagato started dominating the chart with a signature synth-rock sound.",
    songs: [
      { id: "1992-1", title: "Kimi ga Iru Dake de", artist: "Kome Kome Club", imageUrl: "https://picsum.photos/seed/kome92/400/400", tieUp: "Sugao no Mama de (Drama)" },
      { id: "1992-2", title: "Kanashimi ni Sayonara", artist: "Anzen Chitai", imageUrl: "https://picsum.photos/seed/anzen/400/400", tieUp: "TV Series Tie-up" },
      { id: "1992-3", title: "Sekai-ju no Dare Yori Kitto", artist: "Miho Nakayama & WANDS", imageUrl: "https://picsum.photos/seed/wands/400/400", tieUp: "Dareka ga Kanojo wo Aishiteiru" },
      { id: "1992-4", title: "Yuki no Furu Machi wo", artist: "Miki Imai", imageUrl: "https://picsum.photos/seed/imai/400/400", tieUp: "Winter Campaign" },
      { id: "1992-5", title: "Tears", artist: "X Japan", imageUrl: "https://picsum.photos/seed/xjapan/400/400", tieUp: "Nikui Anchikushou (Drama)" },
    ]
  },
  {
    year: 1993,
    themeColor: "from-emerald-400 to-teal-500",
    summary: "Tetsuya Komuro's rise accelerates, shifting the landscape toward dance-pop. Meanwhile, established rock acts like B'z and ZARD release consecutive million-sellers.",
    songs: [
      { id: "1993-1", title: "Yah Yah Yah", artist: "Chage and Aska", imageUrl: "https://picsum.photos/seed/chage93/400/400", tieUp: "Furikaereba Yatsu ga Iru" },
      { id: "1993-2", title: "Ai no Mama ni Wagamama ni...", artist: "B'z", imageUrl: "https://picsum.photos/seed/bz93/400/400", tieUp: "Journey to the West (TV)" },
      { id: "1993-3", title: "Road", artist: "The Trax", imageUrl: "https://picsum.photos/seed/trax/400/400", tieUp: "Indie Smash Hit" },
      { id: "1993-4", title: "Natsu no Hi 1993", artist: "Class", imageUrl: "https://picsum.photos/seed/class/400/400", tieUp: "TV Asahi Drama" },
      { id: "1993-5", title: "Yureru Omoi", artist: "ZARD", imageUrl: "https://picsum.photos/seed/zard/400/400", tieUp: "Pocari Sweat Commercial" },
    ]
  },
  {
    year: 1994,
    themeColor: "from-cyan-400 to-blue-500",
    summary: "The definitive arrival of Mr. Children. Their introspective lyricism matched the shifting mood of a Japan facing economic stagnation after the bubble burst.",
    songs: [
      { id: "1994-1", title: "Innocent World", artist: "Mr. Children", imageUrl: "https://picsum.photos/seed/mrchildren/400/400", tieUp: "Aquarius Commercial" },
      { id: "1994-2", title: "Boy Meets Girl", artist: "TRF", imageUrl: "https://picsum.photos/seed/trf/400/400", tieUp: "Coca-Cola Commercial" },
      { id: "1994-3", title: "Tomorrow Never Knows", artist: "Mr. Children", imageUrl: "https://picsum.photos/seed/mrchildren94/400/400", tieUp: "Wakamono no Subete (Drama)" },
      { id: "1994-4", title: "Don't Leave Me", artist: "B'z", imageUrl: "https://picsum.photos/seed/bz94/400/400", tieUp: "Shin Kuukou Monogatari" },
      { id: "1994-5", title: "Sora to Kimi no Aida ni", artist: "Miyuki Nakajima", imageUrl: "https://picsum.photos/seed/nakajima/400/400", tieUp: "Ienakiko (Drama)" },
    ]
  },
  {
    year: 1995,
    themeColor: "from-indigo-500 to-purple-600",
    summary: "A year of unprecedented social shock (Hanshin Earthquake, Tokyo subway attack). Music served as a massive unifying force, with record-breaking CD sales overall.",
    songs: [
      { id: "1995-1", title: "Love Phantom", artist: "B'z", imageUrl: "https://picsum.photos/seed/bz95/400/400", tieUp: "The X-Files (TV Asahi)" },
      { id: "1995-2", title: "Hello, Again", artist: "My Little Lover", imageUrl: "https://picsum.photos/seed/mll/400/400", tieUp: "Owaranai Natsu (Drama)" },
      { id: "1995-3", title: "Tomorrow", artist: "Mayo Okamoto", imageUrl: "https://picsum.photos/seed/okamoto/400/400", tieUp: "Second Chance (Drama)" },
      { id: "1995-4", title: "Wow War Tonight", artist: "H Jungle with t", imageUrl: "https://picsum.photos/seed/hjungle/400/400", tieUp: "Hey! Hey! Hey! Music Champ" },
      { id: "1995-5", title: "Robinson", artist: "Spitz", imageUrl: "https://picsum.photos/seed/spitz/400/400", tieUp: "Hakusen Nagashi (Drama Theme)" },
    ]
  },
  {
    year: 1996,
    themeColor: "from-fuchsia-500 to-pink-500",
    summary: "The Komuro Family dominates every chart. Globe, Namie Amuro, and TRF create the soundtrack for a generation of 'Gyaru' shaping Tokyo street culture.",
    songs: [
      { id: "1996-1", title: "Namonaki Uta", artist: "Mr. Children", imageUrl: "https://picsum.photos/seed/mrchildren96/400/400", tieUp: "Pure (Drama)" },
      { id: "1996-2", title: "Departures", artist: "globe", imageUrl: "https://picsum.photos/seed/globe/400/400", tieUp: "JR Ski Ski Commercial" },
      { id: "1996-3", title: "La La La Love Song", artist: "Toshinobu Kubota", imageUrl: "https://picsum.photos/seed/kubota/400/400", tieUp: "Long Vacation (Drama)" },
      { id: "1996-4", title: "Cherry", artist: "Spitz", imageUrl: "https://picsum.photos/seed/spitz96/400/400", tieUp: "Non-tie up, pure hit" },
      { id: "1996-5", title: "Asia no Junshin", artist: "Puffy", imageUrl: "https://picsum.photos/seed/puffy/400/400", tieUp: "Kirin Beverage Commercial" },
    ]
  },
  {
    year: 1997,
    themeColor: "from-violet-500 to-purple-800",
    summary: "Namie Amuro's wedding song becomes a national anthem. Meanwhile, Visual Kei rock reaches its zenith, blending gothic aesthetics with pop sensibilities.",
    songs: [
      { id: "1997-1", title: "Can You Celebrate?", artist: "Namie Amuro", imageUrl: "https://picsum.photos/seed/amuro/400/400", tieUp: "Virgin Road (Drama)" },
      { id: "1997-2", title: "Glass no Shounen", artist: "KinKi Kids", imageUrl: "https://picsum.photos/seed/kinki/400/400", tieUp: "Debut Single Smash" },
      { id: "1997-3", title: "However", artist: "Glay", imageUrl: "https://picsum.photos/seed/glay/400/400", tieUp: "Ryakudatsui (Drama)" },
      { id: "1997-4", title: "Shiroi Kumo no You ni", artist: "Saruiwaseki", imageUrl: "https://picsum.photos/seed/saru/400/400", tieUp: "Susume! Denpa Shonen" },
      { id: "1997-5", title: "Red Angel", artist: "Pocket Biscuits", imageUrl: "https://picsum.photos/seed/pocket/400/400", tieUp: "Utchan Nanchan no Uri Nari!!" },
    ]
  },
  {
    year: 1998,
    themeColor: "from-blue-600 to-indigo-800",
    summary: "The ultimate peak of the CD industry. Total sales volume hits historic highs, with Glay, L'Arc~en~Ciel, and SMAP releasing generational anthems.",
    songs: [
      { id: "1998-1", title: "Yuuwaku", artist: "Glay", imageUrl: "https://picsum.photos/seed/glay98/400/400", tieUp: "TDK MiniDisc Commercial" },
      { id: "1998-2", title: "Yozora no Mukou", artist: "SMAP", imageUrl: "https://picsum.photos/seed/smap/400/400", tieUp: "SMAPxSMAP Theme" },
      { id: "1998-3", title: "My Graduation", artist: "Speed", imageUrl: "https://picsum.photos/seed/speed/400/400", tieUp: "Nissin Yakisoba UFO Ad" },
      { id: "1998-4", title: "Timing", artist: "Black Biscuits", imageUrl: "https://picsum.photos/seed/black/400/400", tieUp: "Utchan Nanchan no Uri Nari!!" },
      { id: "1998-5", title: "Pink Spider", artist: "hide with Spread Beaver", imageUrl: "https://picsum.photos/seed/hide/400/400", tieUp: "Nippon TV Show ED" },
    ]
  },
  {
    year: 1999,
    themeColor: "from-rose-600 to-pink-800",
    summary: "A legendary paradigm shift. Hikaru Utada introduces authentic R&B sensibilities, while Ayumi Hamasaki establishes herself as the new empress of pop.",
    songs: [
      { id: "1999-1", title: "Automatic", artist: "Hikaru Utada", imageUrl: "https://picsum.photos/seed/utada/400/400", tieUp: "Warau Inu no Seikatsu ED" },
      { id: "1999-2", title: "Love Machine", artist: "Morning Musume", imageUrl: "https://picsum.photos/seed/morning/400/400", tieUp: "Various Variety Shows" },
      { id: "1999-3", title: "First Love", artist: "Hikaru Utada", imageUrl: "https://picsum.photos/seed/utada99/400/400", tieUp: "Majo no Jouken (Drama)" },
      { id: "1999-4", title: "Winter, again", artist: "Glay", imageUrl: "https://picsum.photos/seed/glay99/400/400", tieUp: "JR Ski Ski Commercial" },
      { id: "1999-5", title: "Boys & Girls", artist: "Ayumi Hamasaki", imageUrl: "https://picsum.photos/seed/ayumi/400/400", tieUp: "Aube Cosmetics Ad" },
    ]
  }
];
