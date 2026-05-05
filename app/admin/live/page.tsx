'use client';

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { PresentationDeck } from "@/components/PresentationDeck";

export default function AdminLiveEditPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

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
    setLoading(false);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-theme-bg text-theme-text">Yükleniyor...</div>;
  }

  return (
    <main className="w-full min-h-screen bg-black">
      {/* Live Edit Banner overlay */}
      <div className="fixed top-0 left-0 w-full bg-red-500/80 text-white text-center py-1 z-[100] text-xs font-bold tracking-widest uppercase pointer-events-none shadow-[0_0_15px_rgba(239,68,68,0.5)]">
        CANLI DÜZENLEME MODU AKTİF - TIKLADIĞINIZ HER ŞEY VERİTABANINA KAYDEDİLİR
      </div>
      
      {/* Exit button */}
      <button 
        onClick={() => router.push('/admin')}
        className="fixed top-4 left-4 z-[100] bg-theme-surface text-theme-text px-4 py-2 rounded-lg border border-theme-border text-sm font-bold shadow-lg hover:bg-theme-border transition-colors"
      >
        ← Admin Paneline Dön
      </button>

      <PresentationDeck isLiveEditMode={true} />
    </main>
  );
}
