"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { Edit2, Plus, X, LogOut, Save } from "lucide-react";

type Song = {
  id: number;
  title: string;
  artist: string;
  release_year: number;
  rank_in_year: number;
  overall_rank?: number;
  tie_up_category?: string;
  tie_up_details?: string;
  lyrics?: string;
  cover_url?: string;
  audio_preview_url?: string;
};

type Summary = {
  year: number;
  summary: string;
};

const ERAS = [
  { id: "90s", label: "90'lı Yıllar", start: 1990, end: 1999 },
  { id: "00s", label: "2000'li Yıllar", start: 2000, end: 2009 },
];

export default function AdminPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  const [selectedEra, setSelectedEra] = useState(ERAS[0]);
  
  // Data State
  const [songs, setSongs] = useState<Song[]>([]);
  const [summaries, setSummaries] = useState<Summary[]>([]);
  
  // UI State
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [editingSong, setEditingSong] = useState<Song | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterYear, setFilterYear] = useState<string>("all");
  
  // Quick Add Form State
  const [quickAddForm, setQuickAddForm] = useState({
    title: "",
    artist: "",
    release_year: "1990",
    rank_in_year: "1",
  });

  // Summary Form State
  const [summaryForm, setSummaryForm] = useState({
    year: "1990",
    summary: "",
  });

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (user) {
      fetchData();
      setSearchQuery("");
      setFilterYear("all");
    }
  }, [selectedEra, user]);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      router.push("/login");
      return;
    }
    const { data: profile } = await supabase
      .from("profiles")
      .select("is_admin")
      .eq("id", session.user.id)
      .single();

    if (!profile || !profile.is_admin) {
      router.push("/login");
      return;
    }
    setUser(session.user);
    setLoading(false);
  };

  const fetchData = async () => {
    // Fetch Songs for era
    const { data: songsData } = await supabase
      .from("songs")
      .select("*")
      .gte("release_year", selectedEra.start)
      .lte("release_year", selectedEra.end)
      .order("release_year", { ascending: true })
      .order("rank_in_year", { ascending: true });
    
    if (songsData) setSongs(songsData);

    // Fetch Summaries for era
    const { data: summariesData } = await supabase
      .from("yearly_summaries")
      .select("*")
      .gte("year", selectedEra.start)
      .lte("year", selectedEra.end)
      .order("year", { ascending: true });
      
    if (summariesData) setSummaries(summariesData);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const showMessage = (type: "success" | "error", text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleQuickAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("songs").insert([{
      title: quickAddForm.title,
      artist: quickAddForm.artist,
      release_year: parseInt(quickAddForm.release_year),
      rank_in_year: parseInt(quickAddForm.rank_in_year),
    }]);

    if (error) {
      showMessage("error", error.message);
    } else {
      showMessage("success", "Şarkı hızlıca eklendi!");
      setQuickAddForm({ ...quickAddForm, title: "", artist: "" }); // keep year/rank to make serial adding easier
      fetchData();
    }
  };

  const handleSaveSongDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSong) return;

    const { error } = await supabase
      .from("songs")
      .update({
        title: editingSong.title,
        artist: editingSong.artist,
        release_year: editingSong.release_year,
        rank_in_year: editingSong.rank_in_year,
        overall_rank: editingSong.overall_rank,
        tie_up_category: editingSong.tie_up_category,
        tie_up_details: editingSong.tie_up_details,
        lyrics: editingSong.lyrics,
        cover_url: editingSong.cover_url,
        audio_preview_url: editingSong.audio_preview_url,
      })
      .eq("id", editingSong.id);

    if (error) {
      showMessage("error", error.message);
    } else {
      showMessage("success", "Şarkı detayları güncellendi!");
      setEditingSong(null);
      fetchData();
    }
  };

  const handleSummarySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("yearly_summaries").upsert([{
      year: parseInt(summaryForm.year),
      summary: summaryForm.summary,
    }]);

    if (error) {
      showMessage("error", error.message);
    } else {
      showMessage("success", "Özet kaydedildi!");
      setSummaryForm({ ...summaryForm, summary: "" });
      fetchData();
    }
  };

  const loadSummaryForEdit = (year: number) => {
    const existing = summaries.find(s => s.year === year);
    setSummaryForm({
      year: year.toString(),
      summary: existing ? existing.summary : "",
    });
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-theme-bg text-theme-text">Yükleniyor...</div>;
  }

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-theme-surface p-6 rounded-2xl border border-theme-border">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Ongaku <span className="text-theme-accent">Admin</span>
            </h1>
            <p className="text-theme-muted mt-1 text-sm">İçerik Yönetim Paneli</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button onClick={() => router.push('/admin/live')} className="flex items-center gap-2 px-4 py-2 bg-theme-accent hover:opacity-90 rounded-lg transition-colors text-white text-sm font-medium shadow-[0_0_15px_rgba(var(--theme-accent),0.3)]">
              <Edit2 size={16} />
              Canlı Düzenleme
            </button>
            <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-theme-border hover:bg-theme-border-hover rounded-lg transition-colors text-sm font-medium">
              <LogOut size={16} />
              Çıkış Yap
            </button>
          </div>
        </header>

        {message && (
          <div className={`p-4 rounded-xl border ${message.type === "success" ? "bg-green-500/10 border-green-500/50 text-green-400" : "bg-red-500/10 border-red-500/50 text-red-400"}`}>
            {message.text}
          </div>
        )}

        {/* Era Selector */}
        <div className="flex gap-2 p-1 bg-theme-surface border border-theme-border rounded-xl w-fit">
          {ERAS.map((era) => (
            <button
              key={era.id}
              onClick={() => setSelectedEra(era)}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
                selectedEra.id === era.id 
                  ? "bg-theme-accent text-white shadow-lg" 
                  : "text-theme-muted hover:text-theme-text hover:bg-theme-surface-hover"
              }`}
            >
              {era.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Quick Add & List */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Quick Add Section */}
            <section className="bg-theme-surface p-6 rounded-2xl border border-theme-border">
              <div className="flex items-center gap-2 mb-6">
                <Plus className="text-theme-accent" />
                <h2 className="text-xl font-semibold">Hızlı Şarkı Ekle</h2>
              </div>
              <form onSubmit={handleQuickAdd} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-4">
                  <input type="text" placeholder="Şarkı Adı" required value={quickAddForm.title} onChange={e => setQuickAddForm({...quickAddForm, title: e.target.value})} className="w-full px-4 py-2.5 bg-theme-bg border border-theme-border rounded-lg focus:ring-2 focus:ring-theme-accent outline-none" />
                </div>
                <div className="md:col-span-3">
                  <input type="text" placeholder="Sanatçı" required value={quickAddForm.artist} onChange={e => setQuickAddForm({...quickAddForm, artist: e.target.value})} className="w-full px-4 py-2.5 bg-theme-bg border border-theme-border rounded-lg focus:ring-2 focus:ring-theme-accent outline-none" />
                </div>
                <div className="md:col-span-2">
                  <input type="number" placeholder="Yıl" required value={quickAddForm.release_year} onChange={e => setQuickAddForm({...quickAddForm, release_year: e.target.value})} className="w-full px-4 py-2.5 bg-theme-bg border border-theme-border rounded-lg focus:ring-2 focus:ring-theme-accent outline-none" />
                </div>
                <div className="md:col-span-2">
                  <input type="number" placeholder="Sıra" required min="1" max="50" value={quickAddForm.rank_in_year} onChange={e => setQuickAddForm({...quickAddForm, rank_in_year: e.target.value})} className="w-full px-4 py-2.5 bg-theme-bg border border-theme-border rounded-lg focus:ring-2 focus:ring-theme-accent outline-none" />
                </div>
                <div className="md:col-span-1">
                  <button type="submit" className="w-full h-full min-h-[44px] bg-theme-accent text-white rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center">
                    <Plus size={20} />
                  </button>
                </div>
              </form>
            </section>

            {/* Songs List */}
            <section className="bg-theme-surface p-6 rounded-2xl border border-theme-border">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <span className="text-theme-accent">{selectedEra.label}</span> Şarkıları
                  <span className="ml-2 text-sm px-2 py-1 bg-theme-border rounded-full text-theme-muted">
                    {songs.filter((song) => {
                      const matchesSearch = song.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                            song.artist.toLowerCase().includes(searchQuery.toLowerCase());
                      const matchesYear = filterYear === "all" || song.release_year.toString() === filterYear;
                      return matchesSearch && matchesYear;
                    }).length}
                  </span>
                </h2>
                
                {/* Filters */}
                <div className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto">
                  <input 
                    type="text" 
                    placeholder="Şarkı veya sanatçı ara..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full sm:w-64 px-4 py-2 bg-theme-bg border border-theme-border rounded-lg focus:ring-2 focus:ring-theme-accent outline-none text-sm"
                  />
                  <select 
                    value={filterYear}
                    onChange={(e) => setFilterYear(e.target.value)}
                    className="w-full sm:w-auto px-4 py-2 bg-theme-bg border border-theme-border rounded-lg focus:ring-2 focus:ring-theme-accent outline-none text-sm"
                  >
                    <option value="all">Tüm Yıllar</option>
                    {Array.from({length: selectedEra.end - selectedEra.start + 1}, (_, i) => selectedEra.start + i).map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {songs.length === 0 ? (
                  <div className="text-center py-12 text-theme-muted border border-dashed border-theme-border rounded-xl">
                    Bu döneme ait henüz şarkı eklenmemiş.
                  </div>
                ) : (
                  songs.filter((song) => {
                    const matchesSearch = song.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                          song.artist.toLowerCase().includes(searchQuery.toLowerCase());
                    const matchesYear = filterYear === "all" || song.release_year.toString() === filterYear;
                    return matchesSearch && matchesYear;
                  }).map((song) => (
                    <div 
                      key={song.id} 
                      onClick={() => setEditingSong(song)}
                      className="group flex items-center justify-between p-4 bg-theme-bg border border-theme-border rounded-xl hover:border-theme-accent cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-theme-surface flex items-center justify-center font-bold text-theme-accent border border-theme-border">
                          {song.rank_in_year}
                        </div>
                        <div>
                          <h3 className="font-semibold text-theme-text group-hover:text-theme-accent transition-colors">{song.title}</h3>
                          <p className="text-sm text-theme-muted">{song.artist} • {song.release_year}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="hidden md:flex gap-2">
                          {song.lyrics && <span className="w-2 h-2 rounded-full bg-green-500" title="Sözler var"></span>}
                          {song.cover_url && <span className="w-2 h-2 rounded-full bg-blue-500" title="Kapak var"></span>}
                          {song.tie_up_category && <span className="w-2 h-2 rounded-full bg-purple-500" title="Tie-up var"></span>}
                        </div>
                        <button className="p-2 text-theme-muted group-hover:text-theme-accent transition-colors">
                          <Edit2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>

          {/* Right Column: Summaries */}
          <div className="lg:col-span-4 space-y-8">
            <section className="bg-theme-surface p-6 rounded-2xl border border-theme-border sticky top-8">
              <h2 className="text-xl font-semibold mb-6">Yıllık Özetler</h2>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {Array.from({length: selectedEra.end - selectedEra.start + 1}, (_, i) => selectedEra.start + i).map(year => {
                  const hasSummary = summaries.some(s => s.year === year);
                  return (
                    <button
                      key={year}
                      onClick={() => loadSummaryForEdit(year)}
                      className={`px-3 py-1.5 text-sm rounded-lg border transition-all ${
                        summaryForm.year === year.toString() 
                          ? "border-theme-accent bg-theme-accent/10 text-theme-accent" 
                          : hasSummary 
                            ? "border-theme-border bg-theme-surface hover:border-theme-muted"
                            : "border-dashed border-theme-border text-theme-faint hover:text-theme-muted"
                      }`}
                    >
                      {year}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSummarySubmit} className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-theme-accent">{summaryForm.year} Özeti</label>
                </div>
                <textarea 
                  required 
                  rows={8} 
                  placeholder="Bu yılın özetini buraya girin..."
                  value={summaryForm.summary} 
                  onChange={e => setSummaryForm({...summaryForm, summary: e.target.value})} 
                  className="w-full p-4 bg-theme-bg border border-theme-border rounded-xl focus:ring-2 focus:ring-theme-accent outline-none resize-none text-sm leading-relaxed"
                />
                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-theme-surface-hover border border-theme-border text-theme-text py-2.5 rounded-xl hover:bg-theme-border transition-colors">
                  <Save size={18} />
                  Özeti Kaydet
                </button>
              </form>
            </section>
          </div>

        </div>
      </div>

      {/* Edit Modal */}
      {editingSong && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-theme-surface border border-theme-border rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            
            <div className="flex justify-between items-center p-6 border-b border-theme-border bg-theme-bg/50">
              <div>
                <h3 className="text-2xl font-bold text-theme-text">{editingSong.title}</h3>
                <p className="text-theme-accent">{editingSong.artist} • {editingSong.release_year}</p>
              </div>
              <button onClick={() => setEditingSong(null)} className="p-2 bg-theme-surface hover:bg-theme-border rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
              <form id="edit-form" onSubmit={handleSaveSongDetails} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Sol Kolon: Temel Bilgiler & Medya */}
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-theme-muted">Genel Sıra (Opsiyonel)</label>
                      <input type="number" value={editingSong.overall_rank || ""} onChange={e => setEditingSong({...editingSong, overall_rank: parseInt(e.target.value) || undefined})} className="w-full p-2.5 bg-theme-bg border border-theme-border rounded-lg focus:ring-2 focus:ring-theme-accent outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-theme-muted">Yıl Sırası</label>
                      <input type="number" value={editingSong.rank_in_year} onChange={e => setEditingSong({...editingSong, rank_in_year: parseInt(e.target.value)})} className="w-full p-2.5 bg-theme-bg border border-theme-border rounded-lg focus:ring-2 focus:ring-theme-accent outline-none" />
                    </div>
                  </div>

                  <div className="space-y-4 p-4 bg-theme-bg rounded-xl border border-theme-border">
                    <h4 className="font-medium text-theme-accent mb-2">Tie-up Bilgileri</h4>
                    <div>
                      <label className="block text-xs text-theme-muted mb-1">Kategori (Örn: Anime, Dizi)</label>
                      <input type="text" value={editingSong.tie_up_category || ""} onChange={e => setEditingSong({...editingSong, tie_up_category: e.target.value})} className="w-full p-2 bg-theme-surface border border-theme-border rounded-lg text-sm outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs text-theme-muted mb-1">Detay</label>
                      <input type="text" value={editingSong.tie_up_details || ""} onChange={e => setEditingSong({...editingSong, tie_up_details: e.target.value})} className="w-full p-2 bg-theme-surface border border-theme-border rounded-lg text-sm outline-none" />
                    </div>
                  </div>

                  <div className="space-y-4 p-4 bg-theme-bg rounded-xl border border-theme-border">
                    <h4 className="font-medium text-theme-accent mb-2">Medya Bağlantıları</h4>
                    <div>
                      <label className="block text-xs text-theme-muted mb-1">Kapak Fotoğrafı URL</label>
                      <input type="url" value={editingSong.cover_url || ""} onChange={e => setEditingSong({...editingSong, cover_url: e.target.value})} className="w-full p-2 bg-theme-surface border border-theme-border rounded-lg text-sm outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs text-theme-muted mb-1">Ses Önizleme URL (Audio)</label>
                      <input type="url" value={editingSong.audio_preview_url || ""} onChange={e => setEditingSong({...editingSong, audio_preview_url: e.target.value})} className="w-full p-2 bg-theme-surface border border-theme-border rounded-lg text-sm outline-none" />
                    </div>
                  </div>
                </div>

                {/* Sağ Kolon: Şarkı Sözleri */}
                <div className="h-full flex flex-col">
                  <label className="block text-sm font-medium mb-1.5 text-theme-muted">Şarkı Sözleri (Lyrics)</label>
                  <textarea 
                    value={editingSong.lyrics || ""} 
                    onChange={e => setEditingSong({...editingSong, lyrics: e.target.value})} 
                    className="w-full flex-1 min-h-[300px] p-4 bg-theme-bg border border-theme-border rounded-xl focus:ring-2 focus:ring-theme-accent outline-none resize-none text-sm leading-relaxed custom-scrollbar"
                    placeholder="Şarkı sözlerini buraya yapıştırın..."
                  />
                </div>
              </form>
            </div>

            <div className="p-6 border-t border-theme-border bg-theme-surface flex justify-end gap-3">
              <button onClick={() => setEditingSong(null)} className="px-6 py-2.5 rounded-lg border border-theme-border hover:bg-theme-border transition-colors font-medium">
                İptal
              </button>
              <button form="edit-form" type="submit" className="px-6 py-2.5 bg-theme-accent text-white rounded-lg hover:opacity-90 transition-opacity font-medium flex items-center gap-2">
                <Save size={18} />
                Değişiklikleri Kaydet
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Custom Scrollbar CSS inject directly if needed or assume global CSS has it */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: var(--theme-border); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: var(--theme-accent); }
      `}} />
    </div>
  );
}
