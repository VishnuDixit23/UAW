import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useSearchParams } from "react-router-dom";
import {
  Trophy, Award, Calendar, MapPin, Users, Heart,
  Images, CheckCircle2, ChevronRight, X
} from "lucide-react";

const TABS = [
  { id: "overview", label: "Season Overview & Results", badge: "May 2026 · A Division", icon: Trophy },
  { id: "photos", label: "Match Photos & Highlights", badge: "9 Season Photos", icon: Images },
];

const WOMEN_MATCHES = [
  { label: "Opening Day", opponent: "vs Real Jaipur FC", score: "4 - 1", note: "Anchal (2 goals), Ritiksha (1), Anju (1) · POTM: Goalkeeper Maina", highlight: true },
  { label: "League Match", opponent: "vs Royal Football Club", score: "6 - 0", note: "6-goal clean-sheet victory" },
  { label: "League Match", opponent: "vs Real Jaipur FC", score: "4 - 0", note: "Second clean-sheet triumph" },
  { label: "League Match", opponent: "vs Royal Football Club", score: "4 - 3", note: "Thrilling 7-goal victory" },
];

const CLUBS = [
  "Jaipur City Football Club (JCFC)",
  "Zinc Football Academy",
  "MSR Football Academy",
  "Real Jaipur Football Club",
  "Royal Football Club",
];

const WOMEN_PHOTOS = [
  { src: "/gallery/womens-league/wom-squad-25-26.jpg", caption: "R-League Senior Women's A Division — JCFC Squad 2025–26" },
  { src: "/gallery/womens-league/wom-opening-4-1.jpg", caption: "Opening day 4–1 win vs Real Jaipur FC (Full Time)" },
  { src: "/gallery/womens-league/wom-celebration-pink.jpg", caption: "JCFC Women celebrating a goal in pink kit" },
  { src: "/gallery/womens-league/wom-match-action.jpg", caption: "Match action (#19) during Rajasthan Senior Women's A Division" },
  { src: "/gallery/womens-league/wom-armband.jpg", caption: "Captain's armband presentation ahead of kick-off" },
  { src: "/gallery/womens-league/wom-huddle.jpg", caption: "Team unity & post-match salute on the pitch" },
  { src: "/gallery/womens-league/wom-collage.jpg", caption: "Action & celebration highlights collage (2025–26)" },
  { src: "/gallery/womens-league/wom-team-black-1.jpg", caption: "Players celebrating in the black & pink away kit" },
  { src: "/gallery/womens-league/wom-team-black-2.jpg", caption: "JCFC Women's squad in black & pink kit" },
];

function StatTile({ value, label, accent = "#F3842C" }) {
  return (
    <div style={{ background: "#FAFAF8", border: "1px solid rgba(0,0,0,0.06)", borderRadius: 16, padding: "18px 14px", textAlign: "center" }}>
      <p style={{ fontFamily: "var(--f-number)", fontSize: "1.75rem", fontWeight: 800, color: accent, margin: 0, lineHeight: 1.1 }}>{value}</p>
      <p style={{ fontFamily: "var(--f-body)", fontSize: "0.74rem", fontWeight: 600, color: "var(--c-bark-muted)", textTransform: "uppercase", letterSpacing: "0.06em", margin: "6px 0 0" }}>{label}</p>
    </div>
  );
}

export default function WomensTeamSection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlTab = searchParams.get("tab");
  const initialTab = TABS.some(t => t.id === urlTab) ? urlTab : "overview";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [lightboxImg, setLightboxImg] = useState(null);

  useEffect(() => {
    if (urlTab && TABS.some(t => t.id === urlTab)) {
      setActiveTab(urlTab);
      const el = document.getElementById("jcfc-womens-data");
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
      }
    }
  }, [urlTab]);

  const handleTabChange = (id) => {
    setActiveTab(id);
    setSearchParams({ tab: id }, { replace: true });
  };

  return (
    <section id="jcfc-womens-data" style={{ marginTop: 72, paddingTop: 56, borderTop: "1px solid rgba(0,0,0,0.08)" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 34 }}>
        <p className="section-label" style={{ justifyContent: "center", marginBottom: 10 }}>Jaipur City Football Club · Women's Team</p>
        <h2 style={{ fontFamily: "var(--f-display)", fontSize: "clamp(1.9rem,4vw,2.8rem)", fontWeight: 700, color: "var(--c-bark)", margin: "0 0 10px" }}>
          Rajasthan Senior Women's <span style={{ color: "#F3842C" }}>A Division 2025–26</span>
        </h2>
        <p style={{ fontFamily: "var(--f-body)", fontSize: "0.96rem", color: "var(--c-bark-muted)", maxWidth: 640, margin: "0 auto" }}>
          Inaugural season highlights, match results, squad photos, and sponsors for the JCFC Women's Team organised by the Rajasthan Football Association.
        </p>
      </div>

      {/* Tab Switcher */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10, marginBottom: 28, background: "white", padding: 8, borderRadius: 18, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.06)" }}>
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => handleTabChange(t.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "12px 16px",
                borderRadius: 12,
                border: active ? "1.5px solid #F3842C" : "1.5px solid transparent",
                background: active ? "linear-gradient(145deg,#FFF4EB,#FFE8D6)" : "transparent",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.2s",
              }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: active ? "#F3842C" : "#F3F4F6", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={18} color={active ? "white" : "#6B7280"} />
              </div>
              <div>
                <p style={{ fontFamily: "var(--f-body)", fontSize: "0.86rem", fontWeight: 700, color: active ? "#111827" : "#4B5563", margin: 0, lineHeight: 1.25 }}>{t.label}</p>
                <p style={{ fontFamily: "var(--f-body)", fontSize: "0.71rem", fontWeight: 600, color: active ? "#E67E22" : "#6B7280", margin: "2px 0 0", lineHeight: 1.2 }}>{t.badge}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.25 }}
          style={{ background: "white", borderRadius: 24, padding: "32px 28px", boxShadow: "0 10px 36px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.06)" }}
          className="jcfc-women-card"
        >
          {activeTab === "overview" ? (
            <div>
              {/* Meta Header */}
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 24, paddingBottom: 18, borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                <div>
                  <span style={{ display: "inline-block", fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#BE185D", background: "#FDF2F8", border: "1px solid rgba(190,24,93,0.22)", borderRadius: 99, padding: "4px 12px", marginBottom: 8 }}>
                    Inaugural Season · Rajasthan Senior Women's A Division
                  </span>
                  <h3 style={{ fontFamily: "var(--f-display)", fontSize: "1.75rem", fontWeight: 700, color: "var(--c-bark)", margin: 0 }}>
                    Tournament &amp; Season Summary (2025–26)
                  </h3>
                  <p style={{ fontFamily: "var(--f-body)", fontSize: "0.86rem", color: "var(--c-bark-muted)", margin: "6px 0 0", display: "flex", flexWrap: "wrap", gap: 14 }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Calendar size={14} color="#F3842C" /> May 2026</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><MapPin size={14} color="#F3842C" /> Rajasthan United Football Club, Renwal</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Users size={14} color="#F3842C" /> Organised by RFA · 4 Opponents Faced</span>
                  </p>
                </div>
                <Link to="/registration" style={{ textDecoration: "none" }}>
                  <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "linear-gradient(135deg,#F3842C,#E67E22)", color: "white", padding: "11px 18px", borderRadius: 12, fontFamily: "var(--f-body)", fontWeight: 700, fontSize: "0.85rem", boxShadow: "0 4px 14px rgba(243,132,44,0.28)" }}>
                    <Heart size={15} style={{ fill: "white" }} /> Support Women's Football
                  </motion.span>
                </Link>
              </div>

              {/* Stat Tiles */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 12, marginBottom: 28 }}>
                <StatTile value="8" label="Matches Played" />
                <StatTile value="4" label="Recorded Wins" accent="#059669" />
                <StatTile value="21" label="Goals Scored" accent="#059669" />
                <StatTile value="+18" label="Goal Difference" accent="#059669" />
                <StatTile value="5.25" label="Goals / Match" />
                <StatTile value="2" label="Clean Sheets" />
              </div>

              {/* Match Results + Opening Day + Clubs */}
              <div className="jcfc-women-two-col" style={{ display: "grid", gridTemplateColumns: "1.35fr 1fr", gap: 24, marginBottom: 28 }}>
                <div>
                  <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.25rem", fontWeight: 700, marginBottom: 12 }}>Match Results</h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {WOMEN_MATCHES.map((m, idx) => (
                      <div key={idx} style={{ background: m.highlight ? "linear-gradient(135deg,#FDF2F8,#FFF1F2)" : "#FAFAF8", border: m.highlight ? "1.5px solid rgba(219,39,119,0.28)" : "1px solid rgba(0,0,0,0.06)", borderRadius: 14, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
                        <div>
                          <p style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: m.highlight ? "#BE185D" : "#6B7280", margin: 0 }}>{m.label}</p>
                          <p style={{ fontWeight: 700, color: "#111827", margin: "2px 0 0", fontSize: "0.95rem" }}>JCFC {m.opponent}</p>
                          <p style={{ fontSize: "0.78rem", color: "var(--c-bark-muted)", margin: "4px 0 0" }}>{m.note}</p>
                        </div>
                        <div style={{ textAlign: "right", flexShrink: 0 }}>
                          <span style={{ fontFamily: "var(--f-number)", fontSize: "1.22rem", fontWeight: 800, color: "#059669", display: "block" }}>{m.score}</span>
                          <span style={{ fontSize: "0.68rem", fontWeight: 700, background: "#ECFDF5", color: "#059669", padding: "2px 8px", borderRadius: 99 }}>WIN</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ background: "#FDF2F8", borderRadius: 16, padding: "18px 20px", border: "1px solid rgba(219,39,119,0.2)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                      <Award size={18} color="#BE185D" />
                      <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.18rem", fontWeight: 700, margin: 0 }}>Opening Day Standouts (4–1)</h4>
                    </div>
                    {[
                      "Anchal — 2 goals",
                      "Ritiksha — 1 goal",
                      "Anju — 1 goal",
                      "Player of the Match: Goalkeeper Maina",
                    ].map((pt) => (
                      <p key={pt} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.85rem", color: "#374151", margin: "0 0 7px" }}>
                        <CheckCircle2 size={14} color="#BE185D" style={{ flexShrink: 0 }} /> {pt}
                      </p>
                    ))}
                  </div>

                  <div style={{ background: "#FAFAF8", borderRadius: 16, padding: "18px 20px", border: "1px solid rgba(0,0,0,0.06)" }}>
                    <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.15rem", fontWeight: 700, margin: "0 0 10px" }}>Participating Clubs</h4>
                    {CLUBS.map((c, idx) => (
                      <p key={c} style={{ fontSize: "0.84rem", fontWeight: idx === 0 ? 700 : 500, color: idx === 0 ? "#F3842C" : "#374151", margin: "0 0 6px" }}>
                        {idx + 1}. {c}
                      </p>
                    ))}
                  </div>

                  <div style={{ background: "#FFF8F1", borderRadius: 16, padding: "18px 20px", border: "1px solid rgba(243,132,44,0.16)" }}>
                    <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.15rem", fontWeight: 700, margin: "0 0 8px" }}>Sponsors &amp; Partners</h4>
                    <p style={{ fontSize: "0.82rem", color: "#374151", margin: "0 0 6px", lineHeight: 1.55 }}>
                      <strong>Title Sponsor:</strong> SCF (Sandeep Chaudhary Foundation)
                    </p>
                    <p style={{ fontSize: "0.82rem", color: "#374151", margin: "0 0 6px", lineHeight: 1.55 }}>
                      <strong>Associate Sponsors:</strong> Living Stone Luxury Homes · Fino AdvantEdge · United for Animal Welfare
                    </p>
                    <p style={{ fontSize: "0.82rem", color: "#374151", margin: 0, lineHeight: 1.55 }}>
                      <strong>Partners:</strong> Biofrost · Single Scoop Nutrition
                    </p>
                  </div>
                </div>
              </div>

              {/* Preview strip of photos */}
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
                  <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.25rem", fontWeight: 700, margin: 0 }}>Season Highlights</h4>
                  <button type="button" onClick={() => handleTabChange("photos")}
                    style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "none", border: "none", fontFamily: "var(--f-body)", fontSize: "0.84rem", fontWeight: 700, color: "#F3842C", cursor: "pointer" }}>
                    View all {WOMEN_PHOTOS.length} photos <ChevronRight size={15} />
                  </button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
                  {WOMEN_PHOTOS.slice(0, 4).map((img) => (
                    <motion.button key={img.src} type="button" onClick={() => setLightboxImg(img)} whileHover={{ y: -3 }}
                      style={{ padding: 0, border: "1px solid rgba(0,0,0,0.08)", borderRadius: 14, overflow: "hidden", background: "#FAFAF8", cursor: "pointer", textAlign: "left" }}>
                      <div style={{ height: 170, overflow: "hidden" }}>
                        <img src={img.src} alt={img.caption} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                      </div>
                      <p style={{ fontFamily: "var(--f-body)", fontSize: "0.76rem", color: "#374151", fontWeight: 500, padding: "10px 12px", margin: 0, lineHeight: 1.45 }}>
                        {img.caption}
                      </p>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
                <div>
                  <h3 style={{ fontFamily: "var(--f-display)", fontSize: "1.6rem", fontWeight: 700, margin: 0 }}>Women's A Division 2025–26 Gallery</h3>
                  <p style={{ fontFamily: "var(--f-body)", fontSize: "0.86rem", color: "var(--c-bark-muted)", margin: "4px 0 0" }}>
                    Squad portraits, match action, celebrations, and opening day moments.
                  </p>
                </div>
                <Link to="/gallery?category=womens-league" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--f-body)", fontSize: "0.84rem", fontWeight: 700, color: "#F3842C", textDecoration: "none" }}>
                  <Images size={15} /> Open in Main Gallery <ChevronRight size={14} />
                </Link>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 14 }}>
                {WOMEN_PHOTOS.map((img) => (
                  <motion.button key={img.src} type="button" onClick={() => setLightboxImg(img)} whileHover={{ y: -3 }}
                    style={{ padding: 0, border: "1px solid rgba(0,0,0,0.08)", borderRadius: 14, overflow: "hidden", background: "#FAFAF8", cursor: "pointer", textAlign: "left" }}>
                    <div style={{ height: 185, overflow: "hidden", background: "#F3F4F6" }}>
                      <img src={img.src} alt={img.caption} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    </div>
                    <p style={{ fontFamily: "var(--f-body)", fontSize: "0.78rem", color: "#374151", fontWeight: 500, padding: "10px 12px", margin: 0, lineHeight: 1.45 }}>
                      {img.caption}
                    </p>
                  </motion.button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightboxImg(null)}
            style={{ position: "fixed", inset: 0, zIndex: 120, background: "rgba(0,0,0,0.82)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <motion.div initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.94 }} onClick={(e) => e.stopPropagation()}
              style={{ position: "relative", maxWidth: 880, width: "100%", background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.4)" }}>
              <button type="button" onClick={() => setLightboxImg(null)} aria-label="Close image preview"
                style={{ position: "absolute", top: 12, right: 12, width: 36, height: 36, borderRadius: "50%", background: "rgba(0,0,0,0.65)", color: "white", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <X size={18} />
              </button>
              <img src={lightboxImg.src} alt={lightboxImg.caption} style={{ width: "100%", maxHeight: "76vh", objectFit: "contain", background: "#111827", display: "block" }} />
              <p style={{ fontFamily: "var(--f-body)", fontSize: "0.9rem", fontWeight: 600, color: "#111827", padding: "14px 20px", margin: 0 }}>
                {lightboxImg.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 820px) {
          .jcfc-women-two-col { grid-template-columns: 1fr !important; }
          .jcfc-women-card { padding: 22px 16px !important; }
        }
      `}</style>
    </section>
  );
}
