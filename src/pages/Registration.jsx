import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Cookies from "js-cookie";
import {
  Heart, ArrowLeft, Building2, MapPin, CreditCard, Landmark, ShieldCheck,
  Loader2, LogIn, Send, Banknote, Globe, X, User, Phone,
  Mail, FileText, Zap
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link, useNavigate } from "react-router-dom";
import {
  initiateWebsitePayment,
  sendDonationLink,
  submitCashPayment,
  registerUser,
  seedCsrfToken,
} from "../lib/api";
import { useAuth } from "../lib/AuthContext";
import {
  CopyButton,
  card,
  labelStyle,
  AmountPicker,
  UserBar,
  METHODS,
  MethodCard,
  DonorInput,
  QuickLoginPanel,
} from "./RegistrationHelpers";

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizePhone(raw) {
  const digits = (raw || "").toString().replace(/\D/g, "");
  return digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
}

function splitNameForRegistration(fullName) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  let first = (parts[0] || "").replace(/[^a-zA-Z0-9_]/g, "");
  if (first.length < 3) {
    first = (first || "Donor").padEnd(3, "_");
  }
  first = first.slice(0, 20);
  const lastname = parts.slice(1).join(" ").trim();
  return lastname ? { firstname: first, lastname } : { firstname: first };
}

function isUserNotFoundError(err) {
  const status = err.response?.status;
  const msg = (err.response?.data?.message || err.message || "").toLowerCase();
  return status === 404 || msg.includes("user not found") || msg.includes("register first");
}

export default function Registration() {
  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const availableMethods = METHODS.filter(m => !m.adminOnly || isAdmin);

  const [tab, setTab] = useState("online");
  const [payFlow, setPayFlow] = useState("guest"); // "guest" (default: no login) | "login"
  const [method, setMethod] = useState("website");
  const [amount, setAmount] = useState("");
  const [guestDonor, setGuestDonor] = useState({ name: "", phone: "", email: "", panNumber: "" });
  const [loggedInPan, setLoggedInPan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Admin direct donation modal state
  const [cashModal, setCashModal] = useState(false);
  const [paymentMode, setPaymentMode] = useState("UPI");
  const [cashDonor, setCashDonor] = useState({ name: "", phone: "", email: "", aadhaarNumber: "", panNumber: "", address: "", amount: "" });
  const [cashLoading, setCashLoading] = useState(false);
  const [cashError, setCashError] = useState("");

  const clampCashAmount = (value) => {
    if (value === "" || value === null || value === undefined) return "";
    const numericValue = Number(value);
    if (Number.isNaN(numericValue)) return "";
    return String(Math.min(Math.max(numericValue, 1), 2000));
  };

  const tabBtn = (active) => ({
    flex: 1,
    padding: "12px 20px",
    fontFamily: "var(--f-body)",
    fontSize: "0.88rem",
    fontWeight: 600,
    color: active ? "white" : "var(--c-bark-muted)",
    background: active ? "linear-gradient(135deg,#F3842C,#E67E22)" : "transparent",
    border: active ? "none" : "1.5px solid rgba(0,0,0,0.08)",
    borderRadius: 12,
    cursor: "pointer",
    transition: "all 0.25s",
    boxShadow: active ? "0 4px 12px rgba(243,132,44,0.3)" : "none",
  });

  const activeMethod = isLoggedIn ? method : (method === "cash" ? "website" : method);
  const getMethodColor = () => METHODS.find(m => m.id === activeMethod)?.color || "#F3842C";

  const executeOnlinePayment = async (payload, chosenMethod) => {
    if (chosenMethod === "website") {
      const res = await initiateWebsitePayment({ ...payload, paymentMethod: "initiateOnWebsite" });
      if (res.success && res.data) {
        window.location.href = res.data;
        return true;
      }
      setError(res.message || "Payment initiation failed");
      return false;
    }
    const res = await sendDonationLink(payload);
    if (res.success) {
      setSuccess("✅ Payment link sent to your email and WhatsApp!");
      return true;
    }
    setError(res.message || "Could not send link");
    return false;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (isLoggedIn && activeMethod === "cash") {
      setPaymentMode("UPI");
      setCashDonor({ name: "", phone: "", email: "", aadhaarNumber: "", panNumber: "", address: "", amount });
      setCashError("");
      setCashModal(true);
      return;
    }

    let donorName = "";
    let donorPhone = "";
    let donorEmail = "";
    let donorPan = "";

    if (isLoggedIn) {
      donorName = `${user.firstname || ""} ${user.lastname || ""}`.trim();
      donorPhone = normalizePhone(user.phoneNumber);
      donorEmail = (user.email || "").trim();
      donorPan = loggedInPan.trim().toUpperCase();
    } else {
      donorName = guestDonor.name.trim();
      donorPhone = normalizePhone(guestDonor.phone);
      donorEmail = guestDonor.email.trim();
      donorPan = guestDonor.panNumber.trim().toUpperCase();

      if (!donorName || donorName.length < 2) {
        setError("Please enter your full name.");
        return;
      }
      if (!/^[0-9]{10}$/.test(donorPhone)) {
        setError("Please enter a valid 10-digit mobile number.");
        return;
      }
      if (!EMAIL_REGEX.test(donorEmail)) {
        setError("Please enter a valid email ID.");
        return;
      }
    }

    if (donorPan && !PAN_REGEX.test(donorPan)) {
      setError("Please enter a valid 10-character PAN (e.g. ABCDE1234F) or leave it blank.");
      return;
    }

    const amt = parseFloat(amount);
    if (!amt || amt < 1) { setError("Please enter a valid amount (min ₹1)."); return; }
    if (amt > 200000) { setError("Maximum donation is ₹2,00,000."); return; }

    const payload = {
      name: donorName,
      phoneNumber: donorPhone,
      email: donorEmail,
      amount: amt,
      ...(donorPan ? { panNumber: donorPan } : {}),
    };

    setLoading(true);
    try {
      await executeOnlinePayment(payload, activeMethod);
    } catch (err) {
      // Fallback for backends that require a user row before initiating payment
      if (!isLoggedIn && isUserNotFoundError(err)) {
        try {
          if (!Cookies.get("XSRF-TOKEN")) {
            await seedCsrfToken().catch(() => {});
          }
          const nameParts = splitNameForRegistration(donorName);
          await registerUser({
            ...nameParts,
            phoneNumber: donorPhone,
            email: donorEmail,
          }).catch((regErr) => {
            if (regErr.response?.status !== 409) throw regErr;
          });
          await executeOnlinePayment(payload, activeMethod);
          return;
        } catch (fallbackErr) {
          const fbData = fallbackErr.response?.data;
          setError(fbData?.message || (typeof fbData === "string" ? fbData : null) || fallbackErr.message || "Something went wrong.");
          return;
        }
      }
      const data = err.response?.data;
      setError(data?.message || (typeof data === "string" ? data : null) || err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const activeEmailHint = isLoggedIn ? user.email : guestDonor.email.trim();

  return (
    <div style={{ background: "var(--c-cream)", minHeight: "100vh" }}>
      <Navbar />
      <div className="page-hero">
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "28px 28px", pointerEvents: "none", zIndex: 1 }} />
        <div style={{ position: "relative", zIndex: 2 }}>
          <p className="section-label" style={{ justifyContent: "center", color: "var(--c-amber-light)", marginBottom: 12 }}>Donate</p>
          <h1 style={{ fontFamily: "var(--f-display)", fontSize: "clamp(2.2rem,5vw,3.8rem)", fontWeight: 700, color: "white", marginBottom: 14 }}>
            <span style={{ color: "#F3842C" }}>Donate</span> &amp; Save a Life
          </h1>
          <div className="divider" style={{ margin: "0 auto 20px" }} />
          <p style={{ fontFamily: "var(--f-body)", fontSize: "1rem", color: "rgba(255,255,255,0.62)", maxWidth: 520, margin: "0 auto 18px" }}>
            Your donation goes directly to animal feeding, care, and rescue operations.
          </p>
          <div style={{ display: "inline-flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
            {["No Login Needed", "80G Tax Exempt", "256-Bit SSL · Easebuzz"].map((pill) => (
              <span key={pill} style={{ fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 600, color: "rgba(255,255,255,0.85)", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)", borderRadius: 99, padding: "5px 13px" }}>
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="section-container" style={{ paddingTop: 52, paddingBottom: 80, maxWidth: 740 }}>
        {/* Top-level Tabs: Donate Online | Bank Transfer */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          style={{ display: "flex", gap: 10, marginBottom: 24, background: "white", borderRadius: 16, padding: 6, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
          <button type="button" onClick={() => setTab("online")} style={tabBtn(tab === "online")}>
            <CreditCard size={16} style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} />Donate Online
          </button>
          <button type="button" onClick={() => setTab("bank")} style={tabBtn(tab === "bank")}>
            <Landmark size={16} style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} />Bank Transfer
          </button>
        </motion.div>

        <AnimatePresence mode="wait">
          {tab === "online" && (
            <motion.div key="online" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }}>
              <div style={card} className="donate-card">
                {/* Mode Switcher when not logged in */}
                {!isLoggedIn && (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24, background: "#F9FAFB", padding: 6, borderRadius: 15, border: "1px solid rgba(0,0,0,0.06)" }} className="mode-switch-grid">
                    <button
                      type="button"
                      onClick={() => { setPayFlow("guest"); setError(""); setSuccess(""); }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        padding: "11px 14px",
                        borderRadius: 11,
                        border: payFlow === "guest" ? "1.5px solid rgba(243,132,44,0.35)" : "1.5px solid transparent",
                        background: payFlow === "guest" ? "white" : "transparent",
                        boxShadow: payFlow === "guest" ? "0 3px 10px rgba(243,132,44,0.12)" : "none",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}>
                      <Zap size={16} color={payFlow === "guest" ? "#F3842C" : "#6B7280"} />
                      <div style={{ textAlign: "left" }}>
                        <p style={{ fontFamily: "var(--f-body)", fontSize: "0.86rem", fontWeight: 700, color: payFlow === "guest" ? "#111827" : "#4B5563", margin: 0, lineHeight: 1.2 }}>
                          Quick Donate
                        </p>
                        <p style={{ fontFamily: "var(--f-body)", fontSize: "0.69rem", fontWeight: 500, color: payFlow === "guest" ? "#F3842C" : "#6B7280", margin: 0, lineHeight: 1.2 }}>
                          No login required
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => { setPayFlow("login"); setError(""); setSuccess(""); }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        padding: "11px 14px",
                        borderRadius: 11,
                        border: payFlow === "login" ? "1.5px solid rgba(243,132,44,0.35)" : "1.5px solid transparent",
                        background: payFlow === "login" ? "white" : "transparent",
                        boxShadow: payFlow === "login" ? "0 3px 10px rgba(243,132,44,0.12)" : "none",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}>
                      <LogIn size={16} color={payFlow === "login" ? "#F3842C" : "#6B7280"} />
                      <div style={{ textAlign: "left" }}>
                        <p style={{ fontFamily: "var(--f-body)", fontSize: "0.86rem", fontWeight: 700, color: payFlow === "login" ? "#111827" : "#4B5563", margin: 0, lineHeight: 1.2 }}>
                          Login to Pay
                        </p>
                        <p style={{ fontFamily: "var(--f-body)", fontSize: "0.69rem", fontWeight: 500, color: payFlow === "login" ? "#F3842C" : "#6B7280", margin: 0, lineHeight: 1.2 }}>
                          Auto-fill saved details
                        </p>
                      </div>
                    </button>
                  </div>
                )}

                {!isLoggedIn && payFlow === "login" ? (
                  <QuickLoginPanel onSwitchToGuest={() => { setPayFlow("guest"); setError(""); }} />
                ) : (
                  <>
                    {isLoggedIn && (
                      <UserBar user={user} onLogout={() => { logout(); setError(""); setSuccess(""); setPayFlow("guest"); }} />
                    )}

                    <form onSubmit={handleSubmit}>
                      {!isLoggedIn ? (
                        <div style={{ marginBottom: 24 }}>
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
                            <div>
                              <h2 style={{ fontFamily: "var(--f-display)", fontSize: "1.45rem", fontWeight: 700, color: "var(--c-bark)", margin: 0 }}>
                                Your Details
                              </h2>
                              <p style={{ fontFamily: "var(--f-body)", fontSize: "0.82rem", color: "var(--c-bark-muted)", margin: "2px 0 0" }}>
                                Enter your details below to donate directly without logging in.
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setPayFlow("login")}
                              style={{ background: "#FFF4EB", border: "1px solid rgba(243,132,44,0.22)", borderRadius: 9, padding: "6px 12px", fontFamily: "var(--f-body)", fontSize: "0.76rem", fontWeight: 600, color: "#E67E22", cursor: "pointer" }}>
                              Have an account? Login →
                            </button>
                          </div>

                          <div className="donate-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                            <DonorInput
                              icon={User}
                              label="Full Name *"
                              placeholder="Enter your full name"
                              value={guestDonor.name}
                              onChange={e => { setGuestDonor({ ...guestDonor, name: e.target.value }); setError(""); }}
                              required
                            />
                            <DonorInput
                              icon={Phone}
                              prefix="+91"
                              label="Mobile Number *"
                              placeholder="10-digit mobile no."
                              value={guestDonor.phone}
                              onChange={e => { setGuestDonor({ ...guestDonor, phone: e.target.value.replace(/\D/g, "").slice(0, 10) }); setError(""); }}
                              inputMode="numeric"
                              maxLength={10}
                              required
                            />
                            <DonorInput
                              icon={Mail}
                              type="email"
                              label="Email ID *"
                              placeholder="you@example.com"
                              value={guestDonor.email}
                              onChange={e => { setGuestDonor({ ...guestDonor, email: e.target.value }); setError(""); }}
                              required
                            />
                            <DonorInput
                              icon={FileText}
                              label="PAN Number"
                              badge="Optional"
                              placeholder="e.g. ABCDE1234F"
                              value={guestDonor.panNumber}
                              onChange={e => { setGuestDonor({ ...guestDonor, panNumber: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10) }); setError(""); }}
                              maxLength={10}
                              hint="Optional — only if claiming 80G tax benefit"
                            />
                          </div>
                        </div>
                      ) : (
                        <div style={{ marginBottom: 22 }}>
                          <DonorInput
                            icon={FileText}
                            label="PAN Number"
                            badge="Optional"
                            placeholder="e.g. ABCDE1234F"
                            value={loggedInPan}
                            onChange={e => { setLoggedInPan(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10)); setError(""); }}
                            maxLength={10}
                            hint="Optional — attach your PAN for 80G tax exemption receipt"
                          />
                        </div>
                      )}

                      {/* Payment Method Picker */}
                      <div style={{ marginBottom: 20 }}>
                        <label style={labelStyle}>Choose Payment Method</label>
                        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                          {availableMethods.map(m => (
                            <MethodCard
                              key={m.id}
                              method={m}
                              selected={activeMethod}
                              onClick={() => { setMethod(m.id); setError(""); setSuccess(""); }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Contextual Notice */}
                      <motion.div key={activeMethod} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}
                        style={{ display: "flex", alignItems: "center", gap: 10, background: `${getMethodColor()}10`, border: `1px solid ${getMethodColor()}30`, borderRadius: 12, padding: "11px 15px", marginBottom: 20 }}>
                        {activeMethod === "website" && <><Globe size={16} color={getMethodColor()} /><span style={{ fontFamily: "var(--f-body)", fontSize: "0.82rem", color: "#4B5563" }}>You'll be redirected to Easebuzz's secure payment gateway (UPI, Card, NetBanking).</span></>}
                        {activeMethod === "email" && <><Send size={16} color={getMethodColor()} /><span style={{ fontFamily: "var(--f-body)", fontSize: "0.82rem", color: "#4B5563" }}>A secure payment link will be sent to <strong>{activeEmailHint || "your email"}</strong> and WhatsApp.</span></>}
                        {activeMethod === "cash" && <><Banknote size={16} color={getMethodColor()} /><span style={{ fontFamily: "var(--f-body)", fontSize: "0.82rem", color: "#4B5563" }}>Enter the <strong>donor's details</strong> in the popup to record a direct donation.</span></>}
                      </motion.div>

                      <AmountPicker amount={amount} setAmount={setAmount} />

                      {error && (
                        <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 12, padding: "10px 16px", marginBottom: 16 }}>
                          <p style={{ fontFamily: "var(--f-body)", fontSize: "0.82rem", color: "#DC2626", margin: 0 }}>{error}</p>
                        </div>
                      )}
                      {success && (
                        <div style={{ background: "#ECFDF5", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 12, padding: "12px 16px", marginBottom: 16 }}>
                          <p style={{ fontFamily: "var(--f-body)", fontSize: "0.85rem", color: "#065F46", lineHeight: 1.6, margin: 0 }}>{success}</p>
                        </div>
                      )}

                      <motion.button
                        type="submit"
                        disabled={loading}
                        whileHover={{ scale: 1.015, y: -1 }}
                        whileTap={{ scale: 0.985 }}
                        style={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 8,
                          fontFamily: "var(--f-body)",
                          fontWeight: 700,
                          fontSize: "1rem",
                          color: "white",
                          background: `linear-gradient(135deg,${getMethodColor()},${getMethodColor()}cc)`,
                          padding: "16px",
                          borderRadius: 14,
                          border: "none",
                          cursor: loading ? "wait" : "pointer",
                          boxShadow: `0 4px 16px ${getMethodColor()}55`,
                          opacity: loading ? 0.7 : 1,
                          transition: "all 0.3s",
                        }}>
                        {loading ? <Loader2 size={20} style={{ animation: "spin 1s linear infinite" }} /> : (
                          <>
                            {activeMethod === "website" && <><Heart size={18} style={{ fill: "white" }} />Donate Now {amount ? `· ₹${parseFloat(amount).toLocaleString("en-IN")}` : ""}</>}
                            {activeMethod === "email" && <><Send size={18} />Send Payment Link {amount ? `for ₹${parseFloat(amount).toLocaleString("en-IN")}` : ""}</>}
                            {activeMethod === "cash" && <><Banknote size={18} />Register Direct Donation {amount ? `of ₹${parseFloat(amount).toLocaleString("en-IN")}` : ""}</>}
                          </>
                        )}
                      </motion.button>
                    </form>
                  </>
                )}

                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 18 }}>
                  <ShieldCheck size={14} color="#10B981" />
                  <span style={{ fontFamily: "var(--f-body)", fontSize: "0.78rem", color: "var(--c-bark-muted)", textAlign: "center" }}>
                    Secured by Easebuzz · 256-bit SSL · 80G Receipt auto-generated
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {tab === "bank" && (
            <motion.div key="bank" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }}>
              <div style={card} className="donate-card">
                <div style={{ textAlign: "center", marginBottom: 28 }}>
                  <motion.div animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 2.5, repeat: Infinity }}
                    style={{ width: 80, height: 80, borderRadius: 22, background: "linear-gradient(145deg,#FFF4EB,#FFE8D6)", display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(243,132,44,0.15)" }}>
                    <Landmark size={36} color="#F3842C" />
                  </motion.div>
                  <h2 style={{ fontFamily: "var(--f-display)", fontSize: "1.65rem", fontWeight: 700, color: "var(--c-bark)", marginTop: 20, marginBottom: 8 }}>Bank Transfer Details</h2>
                  <div style={{ width: 48, height: 3, background: "linear-gradient(90deg,#F3842C,#F59E4B)", borderRadius: 2, margin: "0 auto 10px" }} />
                  <p style={{ fontFamily: "var(--f-body)", fontSize: "0.92rem", color: "var(--c-bark-muted)", maxWidth: 440, margin: "0 auto" }}>Use the details below to make a direct bank transfer.</p>
                </div>
                <div style={{ background: "#FAFAF8", borderRadius: 18, padding: "8px 24px", border: "1px solid rgba(0,0,0,0.04)" }}>
                  {[{ icon: Building2, label: "Organisation Name", value: "United for Animal Welfare" },
                    { icon: CreditCard, label: "Account Number", value: "2602221612905715", copy: true },
                    { icon: Landmark, label: "IFSC Code", value: "AUBL0002216", copy: true }].map(({ icon: Icon, label: lbl, value, copy }) => (
                    <div key={lbl} style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "16px 0", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
                      <div style={{ width: 42, height: 42, borderRadius: 12, background: "linear-gradient(145deg,#FFF4EB,#FFE8D6)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Icon size={18} color="#F3842C" /></div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--c-bark-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>{lbl}</p>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                          <p style={{ fontFamily: copy ? "'IBM Plex Mono',monospace" : "inherit", fontSize: "1rem", fontWeight: 600, color: "var(--c-bark)", margin: 0 }}>{value}</p>
                          {copy && <CopyButton text={value} />}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: 14, padding: "16px 0" }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: "linear-gradient(145deg,#FFF4EB,#FFE8D6)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><MapPin size={18} color="#F3842C" /></div>
                    <div>
                      <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--c-bark-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>Branch Address</p>
                      <p style={{ fontSize: "0.95rem", fontWeight: 500, color: "var(--c-bark)", lineHeight: 1.6, margin: 0 }}>Pratap Nagar Jaipur, Ground &amp; First Floor,<br />P. No- 83/141, Haldighati Marg,<br />Sector 8, Pratap Nagar</p>
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: 28, textAlign: "center" }}>
                  <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#F3842C", marginBottom: 12 }}>Scan &amp; Pay</p>
                  <div style={{ display: "inline-block", background: "white", borderRadius: 20, padding: 12, border: "2px solid rgba(243,132,44,0.18)", boxShadow: "0 6px 28px rgba(243,132,44,0.10)" }}>
                    <img src="/qr-code.jpg" alt="Scan to pay" style={{ width: 180, borderRadius: 12, display: "block" }} />
                  </div>
                  <p style={{ fontSize: "0.78rem", color: "var(--c-bark-muted)", marginTop: 12 }}>Supports Paytm, Google Pay, PhonePe, BHIM &amp; 30+ apps</p>
                </div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                  style={{ display: "flex", alignItems: "center", gap: 8, background: "#FFF8ED", border: "1px solid rgba(243,132,44,0.15)", borderRadius: 14, padding: "14px 20px", marginTop: 24 }}>
                  <Heart size={16} color="#F3842C" style={{ fill: "#F3842C", flexShrink: 0 }} />
                  <span style={{ fontFamily: "var(--f-body)", fontSize: "0.82rem", fontWeight: 500, color: "#8B5E3C" }}>100% of your donation goes directly towards animal welfare.</span>
                </motion.div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, marginTop: 20 }}>
                  <Link to="/contact"><motion.span className="btn btn-amber" style={{ display: "inline-flex", fontSize: "0.88rem" }} whileHover={{ scale: 1.04 }}><Heart size={16} style={{ fill: "white" }} /> Need Help? Contact Us</motion.span></Link>
                  <Link to="/"><motion.span className="btn" style={{ display: "inline-flex", fontSize: "0.88rem", background: "transparent", color: "var(--c-bark-muted)", border: "2px solid var(--c-sand-light)" }} whileHover={{ scale: 1.04 }}><ArrowLeft size={16} /> Back to Home</motion.span></Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ─── CASH DONATION MODAL (Admin Only) ─── */}
      <AnimatePresence>
        {cashModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.55)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", overflowY: "auto", padding: "24px 16px" }}
            onClick={(e) => { if (e.target === e.currentTarget) setCashModal(false); }}>
            <motion.div initial={{ opacity: 0, scale: 0.92, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.92, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              style={{ width: "100%", maxWidth: 480, background: "white", borderRadius: 24, padding: "28px 26px", boxShadow: "0 24px 80px rgba(0,0,0,0.18)", border: "1px solid rgba(0,0,0,0.06)", margin: "auto", flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: "linear-gradient(145deg, #ECFDF5, #D1FAE5)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Banknote size={22} color="#10B981" />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: "var(--f-display)", fontSize: "1.15rem", fontWeight: 700, color: "var(--c-bark)", margin: 0 }}>Direct Donation</h3>
                    <p style={{ fontFamily: "var(--f-body)", fontSize: "0.74rem", color: "var(--c-bark-muted)", margin: 0 }}>Enter the donor's details below</p>
                  </div>
                </div>
                <motion.button type="button" onClick={() => setCashModal(false)} whileHover={{ scale: 1.1, rotate: 90 }} whileTap={{ scale: 0.9 }}
                  style={{ width: 34, height: 34, borderRadius: 9, background: "#FEF2F2", border: "1px solid #FECACA", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
                  <X size={15} color="#DC2626" />
                </motion.button>
              </div>
              <form onSubmit={async (e) => {
                e.preventDefault(); setCashError("");
                if (!cashDonor.name.trim()) { setCashError("Donor name is required"); return; }
                if (!/^[0-9]{10}$/.test(cashDonor.phone)) { setCashError("Enter a valid 10-digit phone number"); return; }
                const trimmedEmail = cashDonor.email.trim();
                if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) { setCashError("Email is required and must be valid"); return; }
                const amt = parseFloat(cashDonor.amount);
                if (!amt || amt < 1) { setCashError("Enter a valid amount (min ₹1)"); return; }
                if (paymentMode === "Cash" && amt > 2000) { setCashError("Cash payment amount cannot exceed ₹2,000."); return; }
                if (amt > 200000) { setCashError("Maximum donation is ₹2,00,000"); return; }
                setCashLoading(true);
                try {
                  const payload = { name: cashDonor.name.trim(), phoneNumber: cashDonor.phone, email: trimmedEmail, aadhaarNumber: cashDonor.aadhaarNumber, panNumber: cashDonor.panNumber.toUpperCase(), address: cashDonor.address.trim(), amount: amt, paymentMethod: paymentMode };
                  const res = await submitCashPayment(payload);
                  if (res.success) {
                    setCashModal(false);
                    navigate(`/payment-success?txnid=CASH-${Date.now()}&amount=${amt}&method=cash`);
                  } else setCashError(res.message || "Cash registration failed");
                } catch (err) {
                  const data = err.response?.data;
                  setCashError(data?.message || (typeof data === "string" ? data : null) || err.message || "Something went wrong.");
                } finally { setCashLoading(false); }
              }}>
                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 600, color: "var(--c-bark-muted)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 5, display: "block" }}>Payment Mode *</label>
                  <select
                    value={paymentMode}
                    onChange={(e) => {
                      const nextMode = e.target.value;
                      setPaymentMode(nextMode);
                      setCashDonor((prev) => ({
                        ...prev,
                        amount: nextMode === "Cash" ? clampCashAmount(prev.amount || "") : prev.amount,
                      }));
                      setCashError("");
                    }}
                    required
                    style={{ width: "100%", padding: "11px 14px", fontFamily: "var(--f-body)", fontSize: "0.9rem", fontWeight: 500, color: "#111", background: "#FAFAF8", border: "1.5px solid rgba(0,0,0,0.08)", borderRadius: 11, outline: "none", boxSizing: "border-box" }}
                  >
                    <option value="UPI">UPI</option>
                    <option value="Cash">Cash</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="Debit Card">Debit Card</option>
                  </select>
                </div>
                <div className="donate-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                  <div>
                    <label style={{ fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 600, color: "var(--c-bark-muted)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 5, display: "block" }}>Donor Name *</label>
                    <div style={{ position: "relative" }}>
                      <User size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#10B981", opacity: 0.6 }} />
                      <input value={cashDonor.name} onChange={e => setCashDonor({ ...cashDonor, name: e.target.value })} required placeholder="Full name"
                        style={{ width: "100%", padding: "11px 14px 11px 38px", fontFamily: "var(--f-body)", fontSize: "0.9rem", fontWeight: 500, color: "#111", background: "#FAFAF8", border: "1.5px solid rgba(0,0,0,0.08)", borderRadius: 11, outline: "none", boxSizing: "border-box" }} />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 600, color: "var(--c-bark-muted)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 5, display: "block" }}>Phone *</label>
                    <div style={{ position: "relative" }}>
                      <Phone size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#10B981", opacity: 0.6 }} />
                      <input value={cashDonor.phone} onChange={e => setCashDonor({ ...cashDonor, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} required placeholder="10-digit number" maxLength={10}
                        style={{ width: "100%", padding: "11px 14px 11px 38px", fontFamily: "var(--f-body)", fontSize: "0.9rem", fontWeight: 500, color: "#111", background: "#FAFAF8", border: "1.5px solid rgba(0,0,0,0.08)", borderRadius: 11, outline: "none", boxSizing: "border-box" }} />
                    </div>
                  </div>
                </div>
                <div className="donate-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                  <div>
                    <label style={{ fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 600, color: "var(--c-bark-muted)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 5, display: "block" }}>Email *</label>
                    <div style={{ position: "relative" }}>
                      <Mail size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#10B981", opacity: 0.6 }} />
                      <input value={cashDonor.email} onChange={e => setCashDonor({ ...cashDonor, email: e.target.value })} placeholder="Enter email" type="email" required
                        style={{ width: "100%", padding: "11px 14px 11px 38px", fontFamily: "var(--f-body)", fontSize: "0.9rem", fontWeight: 500, color: "#111", background: "#FAFAF8", border: "1.5px solid rgba(0,0,0,0.08)", borderRadius: 11, outline: "none", boxSizing: "border-box" }} />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 600, color: "var(--c-bark-muted)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 5, display: "block" }}>Amount *</label>
                    <div style={{ position: "relative" }}>
                      <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontFamily: "var(--f-number)", fontSize: "0.95rem", fontWeight: 700, color: "#10B981", opacity: 0.7 }}>₹</span>
                      <input
                        value={cashDonor.amount}
                        onChange={(e) => {
                          const raw = e.target.value;
                          if (paymentMode === "Cash") {
                            const limited = clampCashAmount(raw);
                            if (raw !== "" && Number(raw) > 2000) {
                              setCashError("Cash payment amount cannot exceed ₹2,000.");
                              setCashDonor({ ...cashDonor, amount: limited });
                              return;
                            }
                            setCashError("");
                            setCashDonor({ ...cashDonor, amount: limited });
                            return;
                          }
                          setCashError("");
                          setCashDonor({ ...cashDonor, amount: raw });
                        }}
                        required
                        placeholder="Amount"
                        type="number"
                        min="1"
                        max={paymentMode === "Cash" ? "2000" : "200000"}
                        style={{ width: "100%", padding: "11px 14px 11px 34px", fontFamily: "var(--f-number)", fontSize: "1rem", fontWeight: 600, color: "#111", background: "#FAFAF8", border: "1.5px solid rgba(0,0,0,0.08)", borderRadius: 11, outline: "none", boxSizing: "border-box" }}
                      />
                    </div>
                  </div>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div className="donate-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                    <div>
                      <label style={{ fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 600, color: "var(--c-bark-muted)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 5, display: "block" }}>Aadhaar Card</label>
                      <input value={cashDonor.aadhaarNumber} onChange={e => setCashDonor({ ...cashDonor, aadhaarNumber: e.target.value.replace(/\D/g, "").slice(0, 12) })} placeholder="12-digit Aadhaar" inputMode="numeric" maxLength={12}
                        style={{ width: "100%", padding: "11px 14px", fontFamily: "var(--f-body)", fontSize: "0.9rem", fontWeight: 500, color: "#111", background: "#FAFAF8", border: "1.5px solid rgba(0,0,0,0.08)", borderRadius: 11, outline: "none", boxSizing: "border-box" }} />
                    </div>
                    <div>
                      <label style={{ fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 600, color: "var(--c-bark-muted)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 5, display: "block" }}>PAN Card</label>
                      <input value={cashDonor.panNumber} onChange={e => setCashDonor({ ...cashDonor, panNumber: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10) })} placeholder="e.g. ABCDE1234F" maxLength={10}
                        style={{ width: "100%", padding: "11px 14px", fontFamily: "var(--f-body)", fontSize: "0.9rem", fontWeight: 500, color: "#111", background: "#FAFAF8", border: "1.5px solid rgba(0,0,0,0.08)", borderRadius: 11, outline: "none", boxSizing: "border-box" }} />
                    </div>
                  </div>
                  <label style={{ fontFamily: "var(--f-body)", fontSize: "0.72rem", fontWeight: 600, color: "var(--c-bark-muted)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 5, display: "block" }}>Address</label>
                  <textarea
                    value={cashDonor.address}
                    onChange={e => setCashDonor({ ...cashDonor, address: e.target.value })}
                    placeholder="Optional address"
                    rows={3}
                    style={{ width: "100%", resize: "vertical", padding: "11px 14px", fontFamily: "var(--f-body)", fontSize: "0.9rem", fontWeight: 500, color: "#111", background: "#FAFAF8", border: "1.5px solid rgba(0,0,0,0.08)", borderRadius: 11, outline: "none", boxSizing: "border-box" }}
                  />
                </div>
                {cashError && <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 10, padding: "9px 14px", marginBottom: 12 }}><p style={{ fontFamily: "var(--f-body)", fontSize: "0.82rem", color: "#DC2626", margin: 0 }}>{cashError}</p></div>}
                <motion.button type="submit" disabled={cashLoading} whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.98 }}
                  style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontFamily: "var(--f-body)", fontWeight: 700, fontSize: "0.95rem", color: "white", background: "linear-gradient(135deg, #10B981, #059669)", padding: "14px", borderRadius: 13, border: "none", cursor: cashLoading ? "wait" : "pointer", boxShadow: "0 4px 16px rgba(16,185,129,0.35)", opacity: cashLoading ? 0.7 : 1 }}>
                  {cashLoading ? <Loader2 size={20} style={{ animation: "spin 1s linear infinite" }} /> : <><Banknote size={18} /> Record Direct Donation{cashDonor.amount ? ` of ₹${parseFloat(cashDonor.amount).toLocaleString("en-IN")}` : ""}</>}
                </motion.button>
              </form>
              <p style={{ fontFamily: "var(--f-body)", fontSize: "0.7rem", color: "var(--c-bark-muted)", textAlign: "center", marginTop: 12, marginBottom: 0 }}>Saved under the donor's name, not the admin's.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (max-width: 600px) {
          .donate-card { padding: 26px 20px !important; border-radius: 22px !important; }
          .donate-grid-2 { grid-template-columns: 1fr !important; }
          .mode-switch-grid { grid-template-columns: 1fr !important; }
          .amount-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
      <Footer />
    </div>
  );
}
