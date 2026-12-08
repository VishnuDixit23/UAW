import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Copy, Check, IndianRupee, User, LogOut, Globe, Send, Banknote,
  CheckCircle2, RefreshCw, AlertCircle, Phone, Lock, ArrowRight,
  Loader2, ShieldCheck, UserPlus, Sparkles
} from "lucide-react";
import { generateOtp, verifyOtp } from "../lib/api";
import { useAuth } from "../lib/AuthContext";

export function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  return (
    <motion.button
      type="button"
      onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      style={{ background: copied ? "#E8F5E9" : "#FFF4EB", border: copied ? "1px solid rgba(76,175,80,0.3)" : "1px solid rgba(243,132,44,0.2)", borderRadius: 8, padding: "6px 8px", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 }}>
      {copied ? <Check size={14} color="#4CAF50" /> : <Copy size={14} color="#F3842C" />}
      <span style={{ fontSize: "0.7rem", fontWeight: 600, color: copied ? "#4CAF50" : "#F3842C" }}>{copied ? "Copied!" : "Copy"}</span>
    </motion.button>
  );
}

export const AMOUNTS = [500, 1000, 2500, 5000];
export const card = { background: "white", borderRadius: 28, padding: "36px 32px", boxShadow: "0 10px 44px rgba(0,0,0,0.08)", border: "1px solid rgba(0,0,0,0.06)" };
export const labelStyle = { fontFamily: "var(--f-body)", fontSize: "0.74rem", fontWeight: 700, color: "var(--c-bark-muted)", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 7, display: "block" };

export function DonorInput({ icon: Icon, label, badge, hint, prefix, style, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      {label && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7, gap: 8 }}>
          <label style={{ ...labelStyle, marginBottom: 0 }}>{label}</label>
          {badge && (
            <span style={{ fontFamily: "var(--f-body)", fontSize: "0.68rem", fontWeight: 600, color: "#6B7280", background: "#F3F4F6", padding: "2px 8px", borderRadius: 99 }}>
              {badge}
            </span>
          )}
        </div>
      )}
      <div style={{ position: "relative" }}>
        {Icon && (
          <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: focused ? "#F3842C" : "#9CA3AF", display: "flex", pointerEvents: "none", transition: "color 0.2s" }}>
            <Icon size={17} />
          </div>
        )}
        {prefix && (
          <span style={{ position: "absolute", left: Icon ? 39 : 14, top: "50%", transform: "translateY(-50%)", fontFamily: "var(--f-body)", fontSize: "0.88rem", fontWeight: 600, color: "#6B7280", pointerEvents: "none", paddingRight: 8, borderRight: "1px solid rgba(0,0,0,0.08)" }}>
            {prefix}
          </span>
        )}
        <input
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            padding: `13px 14px 13px ${prefix ? (Icon ? 84 : 58) : (Icon ? 42 : 14)}px`,
            fontFamily: "var(--f-body)",
            fontSize: "0.94rem",
            fontWeight: 500,
            color: "#111827",
            background: focused ? "#FFFFFF" : "#FAFAF8",
            border: focused ? "1.5px solid #F3842C" : "1.5px solid rgba(0,0,0,0.09)",
            boxShadow: focused ? "0 0 0 3px rgba(243,132,44,0.12)" : "none",
            borderRadius: 13,
            outline: "none",
            boxSizing: "border-box",
            transition: "all 0.2s",
            ...style,
          }}
          {...props}
        />
      </div>
      {hint && (
        <p style={{ fontFamily: "var(--f-body)", fontSize: "0.72rem", color: "var(--c-bark-muted)", marginTop: 5, marginBottom: 0 }}>
          {hint}
        </p>
      )}
    </div>
  );
}

export function AmountPicker({ amount, setAmount }) {
  const [custom, setCustom] = useState("");
  const [focused, setFocused] = useState(false);

  return (
    <div style={{ marginBottom: 20 }}>
      <label style={labelStyle}>Select Donation Amount *</label>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 12 }} className="amount-grid">
        {AMOUNTS.map(a => {
          const active = amount === a.toString();
          return (
            <motion.button
              key={a}
              type="button"
              onClick={() => { setAmount(a.toString()); setCustom(""); }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              style={{
                padding: "11px 10px",
                borderRadius: 12,
                fontFamily: "var(--f-number)",
                fontSize: "0.94rem",
                fontWeight: 700,
                cursor: "pointer",
                border: active ? "2px solid #F3842C" : "1.5px solid rgba(0,0,0,0.08)",
                background: active ? "linear-gradient(145deg,#FFF4EB,#FFE8D6)" : "#FAFAF8",
                color: active ? "#E67E22" : "var(--c-bark)",
                boxShadow: active ? "0 4px 12px rgba(243,132,44,0.16)" : "none",
                transition: "all 0.18s",
              }}>
              ₹{a.toLocaleString("en-IN")}
            </motion.button>
          );
        })}
      </div>
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#F3842C", opacity: 0.8, display: "flex" }}>
          <IndianRupee size={17} />
        </div>
        <input
          placeholder="Or enter custom amount (₹1 – ₹2,00,000)"
          type="number"
          min="1"
          max="200000"
          value={custom}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={e => { setCustom(e.target.value); setAmount(e.target.value); }}
          style={{
            width: "100%",
            padding: "12px 16px 12px 42px",
            fontFamily: "var(--f-body)",
            fontSize: "0.94rem",
            fontWeight: 500,
            color: "#111827",
            background: focused ? "#FFFFFF" : "#FAFAF8",
            border: focused ? "1.5px solid #F3842C" : "1.5px solid rgba(0,0,0,0.09)",
            boxShadow: focused ? "0 0 0 3px rgba(243,132,44,0.12)" : "none",
            borderRadius: 13,
            outline: "none",
            boxSizing: "border-box",
            transition: "all 0.2s",
          }}
        />
      </div>
    </div>
  );
}

export function UserBar({ user, onLogout }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", background: "#ECFDF5", borderRadius: 14, padding: "12px 16px", marginBottom: 22, border: "1px solid rgba(16,185,129,0.2)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg,#10B981,#059669)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <User size={18} color="white" />
        </div>
        <div>
          <p style={{ fontFamily: "var(--f-body)", fontSize: "0.9rem", fontWeight: 700, color: "#065F46", margin: 0 }}>
            {`${user.firstname || ""} ${user.lastname || ""}`.trim() || "Verified Donor"}
          </p>
          <p style={{ fontFamily: "var(--f-body)", fontSize: "0.76rem", color: "#059669", margin: 0 }}>
            +91 {user.phoneNumber}{user.email ? ` · ${user.email}` : ""}
          </p>
        </div>
      </div>
      <motion.button
        type="button"
        onClick={onLogout}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{ display: "flex", alignItems: "center", gap: 5, fontSize: "0.78rem", fontWeight: 600, color: "#DC2626", background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 8, padding: "6px 12px", cursor: "pointer" }}>
        <LogOut size={13} /> Logout
      </motion.button>
    </div>
  );
}

export const METHODS = [
  { id: "website", icon: Globe, label: "Pay on Website", desc: "Instant UPI, Card & NetBanking", color: "#F3842C" },
  { id: "email", icon: Send, label: "Pay via Link", desc: "Get link on Email & WhatsApp", color: "#3B82F6" },
  { id: "cash", icon: Banknote, label: "Direct Donation", desc: "Record a direct donation (Admin only)", color: "#10B981", adminOnly: true },
];

export function MethodCard({ method, selected, onClick }) {
  const Icon = method.icon;
  const active = selected === method.id;
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      style={{
        flex: 1,
        minWidth: 140,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        padding: "16px 12px",
        borderRadius: 15,
        border: active ? `2px solid ${method.color}` : "1.5px solid rgba(0,0,0,0.08)",
        background: active ? `${method.color}10` : "#FAFAF8",
        cursor: "pointer",
        transition: "all 0.2s",
      }}>
      <div style={{ width: 40, height: 40, borderRadius: 11, background: active ? `${method.color}20` : "#EFEFEF", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon size={20} color={active ? method.color : "#777"} />
      </div>
      <span style={{ fontFamily: "var(--f-body)", fontSize: "0.82rem", fontWeight: 700, color: active ? method.color : "var(--c-bark)", textAlign: "center", lineHeight: 1.3 }}>{method.label}</span>
      <span style={{ fontFamily: "var(--f-body)", fontSize: "0.71rem", color: "var(--c-bark-muted)", textAlign: "center", lineHeight: 1.35 }}>{method.desc}</span>
      {active && <CheckCircle2 size={15} color={method.color} />}
    </motion.button>
  );
}

function generateQuestion() {
  const ops = [{ sym: "+", fn: (a, b) => a + b }, { sym: "-", fn: (a, b) => a - b }, { sym: "×", fn: (a, b) => a * b }];
  const op = ops[Math.floor(Math.random() * ops.length)];
  const a = Math.floor(Math.random() * 9) + 1;
  const b = op.sym === "-" ? Math.floor(Math.random() * a) + 1 : Math.floor(Math.random() * 9) + 1;
  return { text: `${a} ${op.sym} ${b}`, answer: op.fn(a, b) };
}

export function MathCaptcha({ onVerify }) {
  const [q, setQ] = useState(() => generateQuestion());
  const [val, setVal] = useState("");
  const [status, setStatus] = useState("idle");
  const refresh = () => { setQ(generateQuestion()); setVal(""); setStatus("idle"); onVerify(false); };
  const check = (input) => {
    setVal(input);
    if (input === "") { setStatus("idle"); onVerify(false); return; }
    const correct = parseInt(input, 10) === q.answer;
    setStatus(correct ? "correct" : "wrong");
    onVerify(correct);
    if (!correct && input.length >= 3) setTimeout(() => { setVal(""); setStatus("idle"); refresh(); }, 800);
  };
  const bc = status === "correct" ? "#10B981" : status === "wrong" ? "#EF4444" : "rgba(0,0,0,0.12)";
  const bg = status === "correct" ? "#ECFDF5" : status === "wrong" ? "#FEF2F2" : "#FAFAF8";
  return (
    <div style={{ background: "#FAFAF8", border: "1.5px solid rgba(0,0,0,0.08)", borderRadius: 16, padding: "16px 18px", margin: "16px 0" }}>
      <p style={{ fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--c-bark-muted)", marginBottom: 10 }}>Security Check</p>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ background: "linear-gradient(135deg,#F3842C,#E67E22)", borderRadius: 12, padding: "9px 16px", boxShadow: "0 4px 12px rgba(243,132,44,0.28)" }}>
            <span style={{ fontFamily: "var(--f-number)", fontSize: "1.2rem", fontWeight: 700, color: "white" }}>{q.text} = ?</span>
          </div>
          <motion.button type="button" onClick={refresh} whileHover={{ rotate: 180, scale: 1.1 }} transition={{ duration: 0.35 }}
            aria-label="Refresh security question"
            style={{ width: 34, height: 34, borderRadius: 10, background: "white", border: "1.5px solid rgba(0,0,0,0.1)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <RefreshCw size={15} color="#888" />
          </motion.button>
        </div>
        <div style={{ flex: 1, minWidth: 110 }}>
          <input type="number" value={val} onChange={e => check(e.target.value)} placeholder="Your answer"
            style={{ width: "100%", padding: "10px 14px", fontFamily: "var(--f-number)", fontSize: "1.02rem", fontWeight: 600, color: "#111", background: bg, border: `2px solid ${bc}`, borderRadius: 12, outline: "none", transition: "all 0.2s", boxSizing: "border-box" }} />
        </div>
        {status === "correct" && <CheckCircle2 size={22} color="#10B981" />}
        {status === "wrong" && <AlertCircle size={22} color="#EF4444" />}
      </div>
      {status === "correct" && <p style={{ fontFamily: "var(--f-body)", fontSize: "0.76rem", color: "#10B981", fontWeight: 600, marginTop: 8, marginBottom: 0 }}>✓ Correct! You may proceed.</p>}
      {status === "wrong" && <p style={{ fontFamily: "var(--f-body)", fontSize: "0.76rem", color: "#EF4444", marginTop: 8, marginBottom: 0 }}>That's not right — try again.</p>}
    </div>
  );
}

export function QuickLoginPanel({ onSwitchToGuest }) {
  const { login } = useAuth();
  const [step, setStep] = useState("phone"); // "phone" | "otp"
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");
    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setLoading(true);
    try {
      await generateOtp(phone);
      setStep("otp");
      setInfo(`OTP sent to +91 ${phone} and your registered email.`);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Failed to send OTP.";
      if (msg.toLowerCase().includes("not found") || msg.toLowerCase().includes("register")) {
        setError("No account found with this number. Register an account or donate without login.");
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");
    if (!/^[0-9]{6}$/.test(otp)) {
      setError("Please enter the 6-digit OTP.");
      return;
    }
    setLoading(true);
    try {
      const res = await verifyOtp(phone, otp);
      if (res.success) {
        login(res.data, phone);
      } else {
        setError(res.message || "Invalid OTP.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setInfo("");
    setLoading(true);
    try {
      await generateOtp(phone);
      setInfo("OTP resent successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to resend OTP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 22 }}>
        <div style={{ width: 64, height: 64, borderRadius: 18, background: "linear-gradient(145deg,#FFF4EB,#FFE8D6)", display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(243,132,44,0.14)", marginBottom: 14 }}>
          {step === "phone" ? <Phone size={28} color="#F3842C" /> : <ShieldCheck size={28} color="#F3842C" />}
        </div>
        <h3 style={{ fontFamily: "var(--f-display)", fontSize: "1.45rem", fontWeight: 700, color: "var(--c-bark)", margin: "0 0 6px" }}>
          {step === "phone" ? "Login with Mobile OTP" : "Verify OTP"}
        </h3>
        <p style={{ fontFamily: "var(--f-body)", fontSize: "0.86rem", color: "var(--c-bark-muted)", margin: 0, lineHeight: 1.6 }}>
          {step === "phone"
            ? "Already registered? Sign in to auto-fill your details and continue to payment."
            : `Enter the 6-digit OTP sent to +91 ${phone}.`}
        </p>
      </div>

      {step === "phone" ? (
        <form onSubmit={handleSendOtp}>
          <div style={{ marginBottom: 16 }}>
            <DonorInput
              icon={Phone}
              prefix="+91"
              label="Registered Mobile Number *"
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "").slice(0, 10)); setError(""); }}
              inputMode="numeric"
              maxLength={10}
              required
            />
          </div>

          {error && (
            <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 12, padding: "10px 14px", marginBottom: 14 }}>
              <p style={{ fontFamily: "var(--f-body)", fontSize: "0.82rem", color: "#DC2626", margin: 0 }}>{error}</p>
            </div>
          )}

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontFamily: "var(--f-body)", fontWeight: 700, fontSize: "0.96rem", color: "white", background: "linear-gradient(135deg,#F3842C,#E67E22)", padding: "14px", borderRadius: 13, border: "none", cursor: loading ? "wait" : "pointer", boxShadow: "0 4px 16px rgba(243,132,44,0.32)", opacity: loading ? 0.75 : 1 }}>
            {loading ? <Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} /> : <>Send OTP <ArrowRight size={17} /></>}
          </motion.button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp}>
          <div style={{ marginBottom: 16 }}>
            <DonorInput
              icon={Lock}
              label="Enter 6-Digit OTP *"
              placeholder="6-digit OTP"
              value={otp}
              onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "").slice(0, 6)); setError(""); }}
              inputMode="numeric"
              maxLength={6}
              required
            />
          </div>

          {info && (
            <div style={{ background: "#ECFDF5", border: "1px solid rgba(16,185,129,0.25)", borderRadius: 12, padding: "10px 14px", marginBottom: 14 }}>
              <p style={{ fontFamily: "var(--f-body)", fontSize: "0.82rem", color: "#065F46", margin: 0 }}>{info}</p>
            </div>
          )}

          {error && (
            <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 12, padding: "10px 14px", marginBottom: 14 }}>
              <p style={{ fontFamily: "var(--f-body)", fontSize: "0.82rem", color: "#DC2626", margin: 0 }}>{error}</p>
            </div>
          )}

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontFamily: "var(--f-body)", fontWeight: 700, fontSize: "0.96rem", color: "white", background: "linear-gradient(135deg,#F3842C,#E67E22)", padding: "14px", borderRadius: 13, border: "none", cursor: loading ? "wait" : "pointer", boxShadow: "0 4px 16px rgba(243,132,44,0.32)", opacity: loading ? 0.75 : 1 }}>
            {loading ? <Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} /> : <><CheckCircle2 size={18} /> Verify & Continue to Pay</>}
          </motion.button>

          <div style={{ display: "flex", justifyContent: "center", gap: 18, marginTop: 14 }}>
            <button type="button" onClick={handleResend} disabled={loading} style={{ background: "none", border: "none", fontFamily: "var(--f-body)", fontSize: "0.83rem", fontWeight: 600, color: "#F3842C", cursor: "pointer", textDecoration: "underline" }}>
              Resend OTP
            </button>
            <button type="button" onClick={() => { setStep("phone"); setOtp(""); setError(""); setInfo(""); }} style={{ background: "none", border: "none", fontFamily: "var(--f-body)", fontSize: "0.83rem", fontWeight: 500, color: "var(--c-bark-muted)", cursor: "pointer" }}>
              ← Change Number
            </button>
          </div>
        </form>
      )}

      <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <Link to="/login" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--f-body)", fontSize: "0.84rem", fontWeight: 600, color: "#F3842C", textDecoration: "none" }}>
          <UserPlus size={15} /> New donor? Register account
        </Link>
        <button
          type="button"
          onClick={onSwitchToGuest}
          style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#FFF4EB", border: "1px solid rgba(243,132,44,0.22)", borderRadius: 9, padding: "7px 12px", fontFamily: "var(--f-body)", fontSize: "0.8rem", fontWeight: 600, color: "#E67E22", cursor: "pointer" }}>
          <Sparkles size={14} /> Donate without Login
        </button>
      </div>
    </div>
  );
}
