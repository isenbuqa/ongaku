export interface Song {
  id: string;
  title: string;
  artist: string;
  imageUrl?: string;
  cover_url?: string;
  tieUp?: string;
  tie_up_details?: string;
  tie_up_category?: string;
  rank_in_year?: number;
  overall_rank?: number;
  audioUrl?: string;
  audio_preview_url?: string;
  release_year?: number;
  lyrics?: string;
  impact?: string;
}

export interface YearWrap {
  year: number;
  summary: string;
  songs: Song[];
  themeColor: string;
}

export interface DecadeReport {
  id: string;
  decade_start: number;
  title: string;
  content_md: string;
}


// Yıllara göre değişen arka plan renk temaları (Frontend tarafında tutulur)
export const yearThemeColors: Record<number, string> = {
  1990: "from-pink-500 to-rose-500",
  1991: "from-orange-400 to-amber-500",
  1992: "from-yellow-400 to-lime-400",
  1993: "from-emerald-400 to-teal-500",
  1994: "from-cyan-400 to-blue-500",
  1995: "from-indigo-500 to-purple-600",
  1996: "from-fuchsia-500 to-pink-500",
  1997: "from-violet-500 to-purple-800",
  1998: "from-blue-600 to-indigo-800",
  1999: "from-rose-600 to-pink-800",
  // 2000'ler için varsayılan renk eklenebilir
};

export const getThemeColorForYear = (year: number): string => {
  return yearThemeColors[year] || "from-gray-500 to-gray-700";
};
