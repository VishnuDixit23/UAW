import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useSearchParams } from "react-router-dom";
import {
  Trophy, Award, Shirt, Calendar, MapPin, Users, Heart,
  Images, CheckCircle2, ChevronRight, X
} from "lucide-react";

const TABS = [
  { id: "a-division", label: "R-League A Division", badge: "2nd Place · 2025–26", icon: Award },
  { id: "b-division", label: "R-League B Division", badge: "Champions · Jan 2026", icon: Trophy },
  { id: "dausa", label: "Dausa Tournament", badge: "Champions · Dec 2025", icon: Trophy },
  { id: "kit", label: "Kit & Costing", badge: "₹3,000 / Player", icon: Shirt },
];

const A_DIV_MATCHES = [
  { no: 1, date: "23 Mar", opponent: "Jerthi FC", score: "5 - 0", result: "W" },
  { no: 2, date: "26 Mar", opponent: "Sunrise FC", score: "1 - 4", result: "L" },
  { no: 3, date: "29 Mar", opponent: "FC Brothers United", score: "4 - 1", result: "W" },
  { no: 4, date: "1 Apr", opponent: "Rihan Football Academy", score: "6 - 0", result: "W" },
  { no: 5, date: "4 Apr", opponent: "ASL FC", score: "1 - 0", result: "W" },
  { no: 6, date: "7 Apr", opponent: "Zinc Football Academy", score: "0 - 2", result: "L" },
  { no: 7, date: "13 Apr", opponent: "Jerthi FC", score: "4 - 2", result: "W" },
  { no: 8, date: "—", opponent: "Sunrise FC", score: "5 - 0", result: "W" },
  { no: 9, date: "—", opponent: "FC Brothers United", score: "2 - 0", result: "W" },
  { no: 10, date: "—", opponent: "Rihan Football Academy", score: "5 - 2", result: "W" },
  { no: 11, date: "25 Apr", opponent: "Zinc Football Academy", score: "1 - 4", result: "L" },
  { no: 12, date: "28 Apr", opponent: "ASL FC", score: "1 - 1", result: "D" },
];

const A_DIV_TABLE = [
  { pos: 1, club: "Zinc Football Academy", p: 12, w: 10, d: 1, l: 1, gf: 39, ga: 6, gd: "+33", pts: 31 },
  { pos: 2, club: "Jaipur City FC", p: 12, w: 8, d: 1, l: 3, gf: 35, ga: 16, gd: "+19", pts: 25, highlight: true },
  { pos: 3, club: "FC Brothers United", p: 12, w: 7, d: 2, l: 3, gf: 28, ga: 19, gd: "+9", pts: 23 },
  { pos: 4, club: "Sunrise Football Club", p: 12, w: 5, d: 3, l: 4, gf: 32, ga: 25, gd: "+7", pts: 18 },
  { pos: 5, club: "ASL Football Club", p: 12, w: 5, d: 2, l: 5, gf: 20, ga: 18, gd: "+2", pts: 17 },
  { pos: 6, club: "Jerthi FC", p: 12, w: 2, d: 0, l: 10, gf: 21, ga: 56, gd: "-35", pts: 6 },
  { pos: 7, club: "Rihan Football Academy", p: 12, w: 0, d: 1, l: 11, gf: 6, ga: 41, gd: "-35", pts: 1 },
];

const A_DIV_H2H = [
  { opponent: "Rihan Football Academy", results: "W 6-0, W 5-2", agg: "11-2" },
  { opponent: "Jerthi FC", results: "W 5-0, W 4-2", agg: "9-2" },
  { opponent: "FC Brothers United", results: "W 4-1, W 2-0", agg: "6-1" },
  { opponent: "Sunrise Football Club", results: "L 1-4, W 5-0", agg: "6-4" },
  { opponent: "ASL Football Club", results: "W 1-0, D 1-1", agg: "2-1" },
  { opponent: "Zinc Football Academy", results: "L 0-2, L 1-4", agg: "1-6" },
];

const B_DIV_MATCHES = [
  { opponent: "Red Stone City FC", score: "11 - 2", note: "Anuj Sharma (3), Harsh Bisla (3), Rohit, Piyush, Sachin, Kabir, Aditya (1 each) · POTM: GK Rupendra" },
  { opponent: "Jethri FC", score: "7 - 0", note: "Dominant clean-sheet victory" },
  { opponent: "Rajasthan Football School", score: "2 - 1", note: "Hard-fought league win" },
  { opponent: "Rehan Football Academy", score: "1 - 0", note: "Clean sheet to seal 4/4 unbeaten run" },
];

const DAUSA_MATCHES = [
  { stage: "First Match (28 Dec)", opponent: "vs Dausa 11", score: "3 - 2" },
  { stage: "Second Match", opponent: "vs Jhunjhunu", score: "4 - 0" },
  { stage: "Semi-Final", opponent: "vs Maan Club", score: "4 - 0" },
  { stage: "Final", opponent: "vs Bandikui FC", score: "4 - 1", highlight: true },
];

const KIT_ITEMS = [
  { sr: "01", item: "Jersey", sub: "Black and Pink", details: "Official JCFC Match Kit", amount: "Rs. 2,000" },
  { sr: "02", item: "Boots", sub: "Football Boots", details: "1 Pair", amount: "Rs. 800" },
  { sr: "03", item: "Socks", sub: "Football Socks · 2 Pair", details: "2 Pair = Rs. 200", amount: "Rs. 200" },
];

const TAB_IMAGES = {
  "a-division": [
    { src: "/gallery/youth-kickstart/adiv-playing-xi.jpg", caption: "JCFC Playing XI — R-League Senior Men's A Division 2025-26" },
    { src: "/gallery/youth-kickstart/adiv-runner-up.jpg", caption: "Runner-Up Poster — Poornima R-League A-Division 2025-26" },
    { src: "/gallery/youth-kickstart/adiv-celebration.jpg", caption: "Dressing-room celebration: 'A win for Anuj Sharma' (#7)" },
    { src: "/gallery/youth-kickstart/adiv-motm.jpg", caption: "Man of the Match presentation (1 April · 6-0 vs Rihan FA)" },
    { src: "/gallery/youth-kickstart/adiv-press.jpg", caption: "Hindi press clipping on the 5-0 opening win vs Jerthi FC" },
    { src: "/gallery/youth-kickstart/adiv-sponsors.jpg", caption: "JCFC Sponsors & Partners card (#GOCITY)" },
  ],
  "b-division": [
    { src: "/gallery/youth-kickstart/bdiv-trophy.jpg", caption: "JCFC with the R-League B Division winner's trophy" },
    { src: "/gallery/youth-kickstart/bdiv-champions.jpg", caption: "Inaugural R-League B-Division 25-26 Champions" },
    { src: "/gallery/youth-kickstart/bdiv-promoted.jpg", caption: "Promoted to R-League A Division as champions" },
    { src: "/gallery/youth-kickstart/bdiv-opening-11-2.jpg", caption: "Opening day: 11-2 vs Red Stone City FC" },
    { src: "/gallery/youth-kickstart/bdiv-press.jpg", caption: "Press clipping: Jaipur City FC beats Red Stone 11-2" },
  ],
  dausa: [
    { src: "/gallery/youth-kickstart/dausa-playing-xi.jpg", caption: "Playing XI in pink ahead of kick-off on 28 December in Dausa" },
    { src: "/gallery/youth-kickstart/dausa-anuj-mots.jpg", caption: "Anuj Sharma (#86) — Man of the Series & Final hat-trick hero" },
    { src: "/gallery/youth-kickstart/dausa-final-press.jpg", caption: "In the press: Jaipur City Club become Dausa champions" },
    { src: "/gallery/youth-kickstart/dausa-kickoff-press.jpg", caption: "Dainik Bhaskar (28 Dec 2025): Kick-off day preview" },
  ],
  kit: [
    { src: "/gallery/youth-kickstart/kit-pink.jpg", caption: "JCFC Home Pink Kit (Front / Back / Front)" },
    { src: "/gallery/youth-kickstart/kit-black.jpg", caption: "JCFC Away Black & Pink Kit (Front / Back / Front)" },
    { src: "/gallery/youth-kickstart/kit-costing.jpg", caption: "1 Player Kit & Equipment Costing Breakdown — Rs. 3,000" },
  ],
};

function StatTile({ value, label, accent = "#F3842C" }) {
  return (
    <div style={{ background: "#FAFAF8", border: "1px solid rgba(0,0,0,0.06)", borderRadius: 16, padding: "18px 14px", textAlign: "center" }}>
      <p style={{ fontFamily: "var(--f-number)", fontSize: "1.75rem", fontWeight: 800, color: accent, margin: 0, lineHeight: 1.1 }}>{value}</p>
      <p style={{ fontFamily: "var(--f-body)", fontSize: "0.74rem", fontWeight: 600, color: "var(--c-bark-muted)", textTransform: "uppercase", letterSpacing: "0.06em", margin: "6px 0 0" }}>{label}</p>
    </div>
  );
}

function resultBadgeStyle(res) {
  if (res === "W") return { background: "#ECFDF5", color: "#059669", border: "1px solid rgba(16,185,129,0.25)" };
  if (res === "D") return { background: "#FFFBEB", color: "#D97706", border: "1px solid rgba(245,158,11,0.25)" };
  return { background: "#FEF2F2", color: "#DC2626", border: "1px solid rgba(220,38,38,0.25)" };
}

export default function YouthKickstartMensSection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlTab = searchParams.get("tab");
  const initialTab = TABS.some(t => t.id === urlTab) ? urlTab : "a-division";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [lightboxImg, setLightboxImg] = useState(null);

  useEffect(() => {
    if (urlTab && TABS.some(t => t.id === urlTab)) {
      setActiveTab(urlTab);
      const el = document.getElementById("jcfc-mens-data");
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
      }
    }
  }, [urlTab]);

  const handleTabChange = (id) => {
    setActiveTab(id);
    setSearchParams({ tab: id }, { replace: true });
  };

  const tabImages = TAB_IMAGES[activeTab] || [];

  return (
    <section id="jcfc-mens-data" style={{ marginTop: 72, paddingTop: 56, borderTop: "1px solid rgba(0,0,0,0.08)" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 34 }}>
        <p className="section-label" style={{ justifyContent: "center", marginBottom: 10 }}>Jaipur City Football Club · Men's Team</p>
        <h2 style={{ fontFamily: "var(--f-display)", fontSize: "clamp(1.9rem,4vw,2.8rem)", fontWeight: 700, color: "var(--c-bark)", margin: "0 0 10px" }}>
          2025–26 Season <span style={{ color: "#F3842C" }}>Performance &amp; Kit Report</span>
        </h2>
        <p style={{ fontFamily: "var(--f-body)", fontSize: "0.96rem", color: "var(--c-bark-muted)", maxWidth: 620, margin: "0 auto" }}>
          Explore Jaipur City FC (JCFC) Men's Team tournament records, league standings, press coverage, and per-player kit costing supported under our Youth Kickstart Programme.
        </p>
      </div>

      {/* Tab Switcher */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10, marginBottom: 28, background: "white", padding: 8, borderRadius: 18, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.06)" }}>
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
                padding: "12px 14px",
                borderRadius: 12,
                border: active ? "1.5px solid #F3842C" : "1.5px solid transparent",
                background: active ? "linear-gradient(145deg,#FFF4EB,#FFE8D6)" : "transparent",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.2s",
              }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: active ? "#F3842C" : "#F3F4F6", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={18} color={active ? "white" : "#6B7280"} />
              </div>
              <div style={{ minWidth: 0 }}>
                <p style={{ fontFamily: "var(--f-body)", fontSize: "0.84rem", fontWeight: 700, color: active ? "#111827" : "#4B5563", margin: 0, lineHeight: 1.25 }}>{t.label}</p>
                <p style={{ fontFamily: "var(--f-body)", fontSize: "0.7rem", fontWeight: 600, color: active ? "#E67E22" : "#6B7280", margin: "2px 0 0", lineHeight: 1.2 }}>{t.badge}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.25 }}
          style={{ background: "white", borderRadius: 24, padding: "32px 28px", boxShadow: "0 10px 36px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.06)" }}
          className="jcfc-card"
        >
          {/* ─── TAB 1: R-LEAGUE A DIVISION ─── */}
          {activeTab === "a-division" && (
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 24, paddingBottom: 18, borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                <div>
                  <span style={{ display: "inline-block", fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#BE185D", background: "#FDF2F8", border: "1px solid rgba(190,24,93,0.2)", borderRadius: 99, padding: "4px 12px", marginBottom: 8 }}>
                    R-League Senior Men's A Division · 2025–26
                  </span>
                  <h3 style={{ fontFamily: "var(--f-display)", fontSize: "1.75rem", fontWeight: 700, color: "var(--c-bark)", margin: 0 }}>
                    Runner-Up (2nd of 7 Clubs)
                  </h3>
                  <p style={{ fontFamily: "var(--f-body)", fontSize: "0.86rem", color: "var(--c-bark-muted)", margin: "6px 0 0", display: "flex", flexWrap: "wrap", gap: 14 }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><MapPin size={14} color="#F3842C" /> Poornima University Sports Complex, Jaipur</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Users size={14} color="#F3842C" /> Organised by Rajasthan Football Association</span>
                  </p>
                </div>
                <div style={{ background: "#FFF4EB", borderRadius: 14, padding: "10px 18px", border: "1px solid rgba(243,132,44,0.2)" }}>
                  <p style={{ fontFamily: "var(--f-body)", fontSize: "0.75rem", fontWeight: 600, color: "#9A3412", margin: 0 }}>Played 12 · Won 8 · Drawn 1 · Lost 3 · Conceded 16</p>
                </div>
              </div>

              {/* Headline stats */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 12, marginBottom: 28 }}>
                <StatTile value="2nd" label="Final Position" />
                <StatTile value="25" label="Points" />
                <StatTile value="+19" label="Goal Difference" accent="#059669" />
                <StatTile value="35" label="Goals Scored" />
                <StatTile value="66.7%" label="Win Rate" accent="#059669" />
                <StatTile value="5" label="Clean Sheets" />
              </div>

              {/* Match results + Standings grid */}
              <div className="jcfc-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 28 }}>
                {/* Match-by-Match */}
                <div>
                  <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.25rem", fontWeight: 700, marginBottom: 12 }}>Match-by-Match Results</h4>
                  <div style={{ border: "1px solid rgba(0,0,0,0.07)", borderRadius: 14, overflow: "hidden" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "40px 66px 1fr 64px 44px", padding: "10px 12px", background: "#111827", color: "white", fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      <span>#</span><span>Date</span><span>Opponent</span><span>Score</span><span style={{ textAlign: "center" }}>Res</span>
                    </div>
                    {A_DIV_MATCHES.map((m, idx) => (
                      <div key={m.no} style={{ display: "grid", gridTemplateColumns: "40px 66px 1fr 64px 44px", padding: "9px 12px", alignItems: "center", background: idx % 2 === 0 ? "#FAFAF8" : "white", borderTop: "1px solid rgba(0,0,0,0.05)", fontSize: "0.82rem" }}>
                        <span style={{ color: "#6B7280", fontWeight: 600 }}>{m.no}</span>
                        <span style={{ color: "#6B7280" }}>{m.date}</span>
                        <span style={{ fontWeight: 600, color: "#111827" }}>{m.opponent}</span>
                        <span style={{ fontFamily: "var(--f-number)", fontWeight: 700 }}>{m.score}</span>
                        <span style={{ ...resultBadgeStyle(m.result), textAlign: "center", borderRadius: 6, padding: "2px 6px", fontSize: "0.72rem", fontWeight: 700 }}>{m.result}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Final Standings + H2H */}
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div>
                    <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.25rem", fontWeight: 700, marginBottom: 12 }}>Final League Standings</h4>
                    <div style={{ border: "1px solid rgba(0,0,0,0.07)", borderRadius: 14, overflow: "hidden" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "32px 1fr 30px 30px 30px 30px 44px 36px", padding: "10px 12px", background: "#111827", color: "white", fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase" }}>
                        <span>#</span><span>Club</span><span>P</span><span>W</span><span>D</span><span>L</span><span>GD</span><span>Pts</span>
                      </div>
                      {A_DIV_TABLE.map((row) => (
                        <div key={row.pos} style={{ display: "grid", gridTemplateColumns: "32px 1fr 30px 30px 30px 30px 44px 36px", padding: "9px 12px", alignItems: "center", background: row.highlight ? "#FFF4EB" : "white", borderTop: "1px solid rgba(0,0,0,0.05)", fontSize: "0.8rem", fontWeight: row.highlight ? 700 : 500, color: row.highlight ? "#9A3412" : "#111827" }}>
                          <span>{row.pos}</span>
                          <span>{row.club}</span>
                          <span>{row.p}</span><span>{row.w}</span><span>{row.d}</span><span>{row.l}</span>
                          <span>{row.gd}</span>
                          <span style={{ fontFamily: "var(--f-number)", fontWeight: 700 }}>{row.pts}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.2rem", fontWeight: 700, marginBottom: 10 }}>Record Against Each Opponent</h4>
                    <div style={{ border: "1px solid rgba(0,0,0,0.07)", borderRadius: 14, overflow: "hidden" }}>
                      {A_DIV_H2H.map((h, i) => (
                        <div key={h.opponent} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, padding: "9px 14px", background: i % 2 === 0 ? "#FAFAF8" : "white", borderTop: i === 0 ? "none" : "1px solid rgba(0,0,0,0.05)", fontSize: "0.82rem" }}>
                          <span style={{ fontWeight: 600 }}>{h.opponent}</span>
                          <span style={{ color: "#4B5563" }}>{h.results} <strong style={{ color: "#F3842C", marginLeft: 6 }}>({h.agg})</strong></span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Highlights + Sponsors */}
              <div className="jcfc-two-col" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 20, marginBottom: 28 }}>
                <div style={{ background: "#FAFAF8", borderRadius: 16, padding: "18px 20px", border: "1px solid rgba(0,0,0,0.05)" }}>
                  <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.15rem", fontWeight: 700, margin: "0 0 10px" }}>Season Highlights</h4>
                  {[
                    "Biggest win: 6-0 against Rihan Football Academy (1 April).",
                    "Five-goal wins: 5-0 vs Jerthi FC (23 Mar), 5-0 vs Sunrise FC, and 5-2 vs Rihan FA.",
                    "2.08 points per game · 2.92 goals scored per match · 5 clean sheets.",
                    "35 goals in 12 matches — second-highest scoring attack in the league.",
                  ].map((item, idx) => (
                    <p key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: "0.85rem", color: "var(--c-bark-muted)", margin: "0 0 8px", lineHeight: 1.55 }}>
                      <CheckCircle2 size={15} color="#F3842C" style={{ marginTop: 3, flexShrink: 0 }} /> {item}
                    </p>
                  ))}
                </div>
                <div style={{ background: "#FFF8F1", borderRadius: 16, padding: "18px 20px", border: "1px solid rgba(243,132,44,0.16)" }}>
                  <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.15rem", fontWeight: 700, margin: "0 0 10px" }}>Sponsors &amp; Partners</h4>
                  <p style={{ fontSize: "0.8rem", fontWeight: 700, color: "#E67E22", textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 6px" }}>Sponsors</p>
                  <p style={{ fontSize: "0.85rem", color: "#374151", margin: "0 0 12px", lineHeight: 1.6 }}>
                    Livvya · Living Stone Luxury Homes · Fino AdvantEdge Wealth Pvt Ltd · Shivay Home Solutions
                  </p>
                  <p style={{ fontSize: "0.8rem", fontWeight: 700, color: "#E67E22", textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 6px" }}>Partners</p>
                  <p style={{ fontSize: "0.85rem", color: "#374151", margin: 0 }}>Since A+ · Flow</p>
                </div>
              </div>
            </div>
          )}

          {/* ─── TAB 2: R-LEAGUE B DIVISION CHAMPIONS ─── */}
          {activeTab === "b-division" && (
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 24, paddingBottom: 18, borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                <div>
                  <span style={{ display: "inline-block", fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#065F46", background: "#ECFDF5", border: "1px solid rgba(16,185,129,0.25)", borderRadius: 99, padding: "4px 12px", marginBottom: 8 }}>
                    Inaugural Season · Promoted to R-League A Division
                  </span>
                  <h3 style={{ fontFamily: "var(--f-display)", fontSize: "1.75rem", fontWeight: 700, color: "var(--c-bark)", margin: 0 }}>
                    Champions — Rajasthan Senior Men's B Division 2025–26
                  </h3>
                  <p style={{ fontFamily: "var(--f-body)", fontSize: "0.86rem", color: "var(--c-bark-muted)", margin: "6px 0 0", display: "flex", flexWrap: "wrap", gap: 14 }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Calendar size={14} color="#059669" /> January 2026</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><MapPin size={14} color="#059669" /> Football Arena, Vidhyadhar Nagar, Jaipur</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Users size={14} color="#059669" /> 5 Participating Clubs · 10 Matches</span>
                  </p>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 12, marginBottom: 28 }}>
                <StatTile value="4 / 4" label="Matches Won" accent="#059669" />
                <StatTile value="21" label="Goals Scored" accent="#059669" />
                <StatTile value="3" label="Goals Conceded" />
                <StatTile value="+18" label="Goal Difference" accent="#059669" />
                <StatTile value="5.25" label="Goals / Match" />
                <StatTile value="2" label="Clean Sheets" />
              </div>

              <div className="jcfc-two-col" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 24, marginBottom: 28 }}>
                <div>
                  <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.25rem", fontWeight: 700, marginBottom: 12 }}>Four Matches, Four Wins</h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {B_DIV_MATCHES.map((m) => (
                      <div key={m.opponent} style={{ background: "#FAFAF8", border: "1px solid rgba(0,0,0,0.06)", borderRadius: 14, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
                        <div>
                          <p style={{ fontWeight: 700, color: "#111827", margin: 0, fontSize: "0.95rem" }}>JCFC vs {m.opponent}</p>
                          <p style={{ fontSize: "0.78rem", color: "var(--c-bark-muted)", margin: "4px 0 0" }}>{m.note}</p>
                        </div>
                        <div style={{ textAlign: "right", flexShrink: 0 }}>
                          <span style={{ fontFamily: "var(--f-number)", fontSize: "1.2rem", fontWeight: 800, color: "#059669", display: "block" }}>{m.score}</span>
                          <span style={{ fontSize: "0.68rem", fontWeight: 700, background: "#ECFDF5", color: "#059669", padding: "2px 8px", borderRadius: 99 }}>WIN</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ background: "#FAFAF8", borderRadius: 16, padding: "18px 20px", border: "1px solid rgba(0,0,0,0.06)" }}>
                    <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.15rem", fontWeight: 700, margin: "0 0 12px" }}>The Five Competing Clubs</h4>
                    {["Jaipur City Football Club (JCFC) — Champions", "Red Stone City FC", "Jethri Football Club", "Rehan Football Academy (Rihan FC)", "Rajasthan Football School"].map((c, idx) => (
                      <p key={c} style={{ fontSize: "0.84rem", fontWeight: idx === 0 ? 700 : 500, color: idx === 0 ? "#059669" : "#374151", margin: "0 0 7px" }}>
                        {idx + 1}. {c}
                      </p>
                    ))}
                  </div>
                  <div style={{ background: "#FFF8F1", borderRadius: 16, padding: "18px 20px", border: "1px solid rgba(243,132,44,0.16)" }}>
                    <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.15rem", fontWeight: 700, margin: "0 0 8px" }}>B-Division Sponsors</h4>
                    <p style={{ fontSize: "0.85rem", color: "#374151", margin: 0, lineHeight: 1.6 }}>
                      Shivay Home Solutions · NIVS Studios · Fino AdvantEdge
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── TAB 3: DAUSA TOURNAMENT CHAMPIONS ─── */}
          {activeTab === "dausa" && (
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 24, paddingBottom: 18, borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                <div>
                  <span style={{ display: "inline-block", fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#B45309", background: "#FFFBEB", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 99, padding: "4px 12px", marginBottom: 8 }}>
                    All India Tournament · 13th Edition Champions
                  </span>
                  <h3 style={{ fontFamily: "var(--f-display)", fontSize: "1.75rem", fontWeight: 700, color: "var(--c-bark)", margin: 0 }}>
                    Shri Jai Bhawani Football Challenge Cup 2025
                  </h3>
                  <p style={{ fontFamily: "var(--f-body)", fontSize: "0.86rem", color: "var(--c-bark-muted)", margin: "6px 0 0", display: "flex", flexWrap: "wrap", gap: 14 }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Calendar size={14} color="#F3842C" /> 28–31 December 2025</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><MapPin size={14} color="#F3842C" /> Dausa, Rajasthan</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Users size={14} color="#F3842C" /> 8 Clubs · Organised by Shri Jai Bhawani Sports Club</span>
                  </p>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 12, marginBottom: 28 }}>
                <StatTile value="4 / 4" label="Matches Won" accent="#059669" />
                <StatTile value="15" label="Goals Scored" />
                <StatTile value="3" label="Goals Conceded" />
                <StatTile value="+12" label="Goal Difference" accent="#059669" />
                <StatTile value="100%" label="Win Rate" accent="#059669" />
                <StatTile value="3.75" label="Goals / Match" />
              </div>

              <div className="jcfc-two-col" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 24, marginBottom: 28 }}>
                <div>
                  <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.25rem", fontWeight: 700, marginBottom: 12 }}>Road to the Trophy</h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {DAUSA_MATCHES.map((m) => (
                      <div key={m.stage} style={{ background: m.highlight ? "linear-gradient(135deg,#FFFBEB,#FEF3C7)" : "#FAFAF8", border: m.highlight ? "1.5px solid rgba(245,158,11,0.45)" : "1px solid rgba(0,0,0,0.06)", borderRadius: 14, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                          <p style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: m.highlight ? "#B45309" : "#6B7280", margin: 0 }}>{m.stage}</p>
                          <p style={{ fontWeight: 700, color: "#111827", margin: "3px 0 0", fontSize: "0.95rem" }}>JCFC {m.opponent}</p>
                        </div>
                        <span style={{ fontFamily: "var(--f-number)", fontSize: "1.25rem", fontWeight: 800, color: m.highlight ? "#B45309" : "#059669" }}>{m.score}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ background: "#FFF8F1", borderRadius: 16, padding: "18px 20px", border: "1px solid rgba(243,132,44,0.18)" }}>
                    <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.2rem", fontWeight: 700, margin: "0 0 10px" }}>Final Breakdown &amp; Star Performer</h4>
                    <p style={{ fontSize: "0.86rem", color: "#374151", margin: "0 0 8px" }}>
                      <strong>Final (4–1 vs Bandikui FC):</strong> Anuj Sharma (#86) scored a sensational hat-trick (3 goals), with Rohit (#12) adding the other goal.
                    </p>
                    <p style={{ fontSize: "0.86rem", color: "#374151", margin: "0 0 8px" }}>
                      <strong>Man of the Series:</strong> Anuj Sharma (#86)
                    </p>
                    <p style={{ fontSize: "0.86rem", color: "#374151", margin: 0 }}>
                      <strong>Prizes:</strong> Winners ₹11,000, Runners-up ₹5,100, plus trophies.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── TAB 4: KIT MOCKUPS & PLAYER COSTING ─── */}
          {activeTab === "kit" && (
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 24, paddingBottom: 18, borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                <div>
                  <span style={{ display: "inline-block", fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#DB2777", background: "#FDF2F8", border: "1px solid rgba(219,39,119,0.22)", borderRadius: 99, padding: "4px 12px", marginBottom: 8 }}>
                    Jaipur City Football Club · Kit &amp; Equipment
                  </span>
                  <h3 style={{ fontFamily: "var(--f-display)", fontSize: "1.75rem", fontWeight: 700, color: "var(--c-bark)", margin: 0 }}>
                    1 Player Kit Costing — ₹3,000 / Player
                  </h3>
                  <p style={{ fontFamily: "var(--f-body)", fontSize: "0.86rem", color: "var(--c-bark-muted)", margin: "6px 0 0" }}>
                    Complete kit breakdown per sponsored player: 3 items (Jersey + Boots + 2 Pairs of Socks).
                  </p>
                </div>
                <Link to="/registration" style={{ textDecoration: "none" }}>
                  <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "linear-gradient(135deg,#F3842C,#E67E22)", color: "white", padding: "12px 20px", borderRadius: 12, fontFamily: "var(--f-body)", fontWeight: 700, fontSize: "0.88rem", boxShadow: "0 4px 14px rgba(243,132,44,0.3)" }}>
                    <Heart size={16} style={{ fill: "white" }} /> Sponsor a Player Kit (₹3,000)
                  </motion.span>
                </Link>
              </div>

              <div style={{ border: "1px solid rgba(0,0,0,0.08)", borderRadius: 16, overflow: "hidden", marginBottom: 28 }}>
                <div style={{ display: "grid", gridTemplateColumns: "70px 1.2fr 1fr 110px", padding: "12px 16px", background: "#111827", color: "white", fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  <span>Sr. No.</span><span>Item</span><span>Details</span><span style={{ textAlign: "right" }}>Amount</span>
                </div>
                {KIT_ITEMS.map((k, idx) => (
                  <div key={k.sr} style={{ display: "grid", gridTemplateColumns: "70px 1.2fr 1fr 110px", padding: "14px 16px", alignItems: "center", background: idx % 2 === 0 ? "#FAFAF8" : "white", borderTop: "1px solid rgba(0,0,0,0.05)" }}>
                    <span style={{ display: "inline-flex", width: 28, height: 28, borderRadius: "50%", background: "#EC4899", color: "white", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700 }}>{k.sr}</span>
                    <div>
                      <p style={{ fontWeight: 700, color: "#111827", margin: 0, fontSize: "0.94rem" }}>{k.item}</p>
                      <p style={{ fontSize: "0.76rem", color: "#6B7280", margin: "2px 0 0" }}>{k.sub}</p>
                    </div>
                    <span style={{ fontSize: "0.86rem", color: "#4B5563", fontWeight: 500 }}>{k.details}</span>
                    <span style={{ fontFamily: "var(--f-number)", fontWeight: 700, color: "#111827", textAlign: "right" }}>{k.amount}</span>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", background: "linear-gradient(135deg,#EC4899,#DB2777)", color: "white" }}>
                  <div>
                    <p style={{ fontWeight: 800, fontSize: "1rem", margin: 0 }}>TOTAL — 1 PLAYER</p>
                    <p style={{ fontSize: "0.78rem", opacity: 0.9, margin: "2px 0 0" }}>2,000 + 800 + 200</p>
                  </div>
                  <p style={{ fontFamily: "var(--f-number)", fontWeight: 800, fontSize: "1.35rem", margin: 0 }}>Rs. 3,000 /-</p>
                </div>
              </div>
            </div>
          )}

          {/* Media grid for active tab */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
              <h4 style={{ fontFamily: "var(--f-display)", fontSize: "1.25rem", fontWeight: 700, margin: 0 }}>
                Photos &amp; Press Clippings
              </h4>
              <Link to="/gallery?category=youth-kickstart" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--f-body)", fontSize: "0.84rem", fontWeight: 600, color: "#F3842C", textDecoration: "none" }}>
                <Images size={15} /> Open Full JCFC Gallery <ChevronRight size={14} />
              </Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
              {tabImages.map((img) => (
                <motion.button
                  key={img.src}
                  type="button"
                  onClick={() => setLightboxImg(img)}
                  whileHover={{ y: -3 }}
                  style={{ padding: 0, border: "1px solid rgba(0,0,0,0.08)", borderRadius: 14, overflow: "hidden", background: "#FAFAF8", cursor: "pointer", textAlign: "left" }}>
                  <div style={{ height: 170, overflow: "hidden", background: "#F3F4F6" }}>
                    <img src={img.src} alt={img.caption} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </div>
                  <p style={{ fontFamily: "var(--f-body)", fontSize: "0.76rem", color: "#374151", fontWeight: 500, padding: "10px 12px", margin: 0, lineHeight: 1.45 }}>
                    {img.caption}
                  </p>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            style={{ position: "fixed", inset: 0, zIndex: 120, background: "rgba(0,0,0,0.82)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              style={{ position: "relative", maxWidth: 880, width: "100%", background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.4)" }}>
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                aria-label="Close image preview"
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
          .jcfc-two-col { grid-template-columns: 1fr !important; }
          .jcfc-card { padding: 22px 16px !important; }
        }
      `}</style>
    </section>
  );
}
