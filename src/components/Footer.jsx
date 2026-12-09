import { ChevronRight, Phone, Mail, MapPin, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { motion } from "framer-motion";

const LINKS = [
  { name:"Our Programmes",       path:"/ourwork" },
  // { name:"NGOs We Support",      path:"/ngos" },
  { name:"Gallery",              path:"/gallery" },
  { name:"About the Foundation", path:"/about" },
  { name:"Our Team",             path:"/team" },
  { name:"FAQs",                 path:"/faqs" },
  { name:"Contact Us",           path:"/contact" },
];

export default function Footer() {
  return (
    <footer style={{ background:"linear-gradient(165deg, #0B0B0B 0%, #141414 55%, #0B0B0B 100%)", color:"white", position:"relative", overflow:"hidden" }}>
      {/* Top accent */}
      <div style={{ height:3, background:"linear-gradient(90deg, #F3842C, #F59E4B, #F7B267, #F59E4B, #F3842C)" }} />

      {/* BG glows */}
      <div style={{ position:"absolute", top:"-10%", right:"-5%", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle, rgba(243,132,44,0.08), transparent)", filter:"blur(70px)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:"-10%", left:"-5%", width:350, height:350, borderRadius:"50%", background:"radial-gradient(circle, rgba(243,132,44,0.06), transparent)", filter:"blur(70px)", pointerEvents:"none" }} />

      <div className="section-container" style={{ position:"relative", zIndex:1, paddingTop:64, paddingBottom:0 }}>
        <div style={{ display:"grid", gridTemplateColumns:"1.6fr 1fr 1fr 1.5fr", gap:32, paddingBottom:48, borderBottom:"1px solid rgba(255,255,255,0.08)" }} className="footer-grid">

          {/* Brand */}
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:20 }}>
              <div style={{ width:52, height:52, borderRadius:14, overflow:"hidden", border:"2px solid rgba(243,132,44,0.35)", flexShrink:0 }}>
                <img src="/logo.jpeg" alt="United for Animal Welfare" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
              </div>
              <div>
                <p style={{ fontFamily:"var(--f-body)", fontSize:"0.62rem", fontWeight:700, letterSpacing:"0.2em", color:"#F3842C", textTransform:"uppercase", marginBottom:3 }}>United for</p>
                <p style={{ fontFamily:"var(--f-display)", fontSize:"1.1rem", fontWeight:700, color:"white", lineHeight:1 }}>Animal Welfare</p>
                <p style={{ fontSize:"0.58rem", color:"rgba(255,255,255,0.30)", letterSpacing:"0.15em", textTransform:"uppercase", marginTop:3 }}>Jaipur · Rajasthan · India</p>
              </div>
            </div>
            <p style={{ fontFamily:"var(--f-body)", fontSize:"0.875rem", color:"rgba(255,255,255,0.48)", lineHeight:1.75, marginBottom:8 }}>
              Founded by <strong style={{ color:"rgba(255,255,255,0.75)" }}>Shivajee Vishen</strong>. Fed 35,000+ cows, cared for 7,000+ dogs, helped 3,000+ girls, and served 12,000+ mid-day meals.
            </p>
            <p style={{ fontFamily:"var(--f-body)", fontSize:"0.8rem", color:"rgba(243,132,44,0.55)", fontStyle:"italic", marginBottom:22 }}>"Compassion For Every Life"</p>
            <div style={{ display:"flex", gap:10 }}>
              {[
                { Icon: FaInstagram, url: "https://www.instagram.com/unitedforanimalwelfare?igsh=bTZlN3ZhemNwZnNr&utm_source=qr" },
                { Icon: FaYoutube, url: "https://www.youtube.com/@UNITEDFORANIMALWELFARE" },
                { Icon: FaLinkedinIn, url: "#" },
                { Icon: FaFacebookF, url: "https://www.facebook.com/share/1AqD4wWaip/?mibextid=wwXIfr" },
                { Icon: FaWhatsapp, url: "#" }
              ].map(({Icon, url},i) => (
                <motion.a key={i} href={url} target="_blank" rel="noopener noreferrer"
                  style={{ width:36, height:36, borderRadius:9, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.09)", display:"flex", alignItems:"center", justifyContent:"center" }}
                  whileHover={{ scale:1.12, y:-2, background:"rgba(243,132,44,0.20)" }} transition={{ type:"spring", stiffness:380 }}>
                  <Icon style={{ color:"rgba(255,255,255,0.45)", fontSize:"0.85rem" }} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p style={{ fontFamily:"var(--f-body)", fontSize:"0.65rem", fontWeight:700, letterSpacing:"0.18em", textTransform:"uppercase", color:"#F3842C", marginBottom:20 }}>Contact Us</p>
            <div style={{ display:"flex", flexDirection:"column", gap:14, marginBottom:18 }}>
              {[{ Icon:MapPin, text:"Basement Floor, Plot No 20, Chaudhary Nagar 2nd, Budhsinghpura, Sanganer, Jaipur, Rajasthan - 302029" },
                { Icon:Phone, text:"+91 9116688804 / 9116688805" },
                { Icon:Mail,  text:"contact@unitedforanimalwelfare.org" }].map(({Icon,text},i) => (
                <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:12 }}>
                  <div style={{ width:32, height:32, borderRadius:8, background:"rgba(243,132,44,0.12)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <Icon style={{ width:14, height:14, color:"#F3842C" }} />
                  </div>
                  <p style={{ fontFamily:"var(--f-body)", fontSize:"0.84rem", color:"rgba(255,255,255,0.45)", lineHeight:1.55, marginTop:6 }}>{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {/* Quick Links */}
            <div>
              <p style={{ fontFamily:"var(--f-body)", fontSize:"0.65rem", fontWeight:700, letterSpacing:"0.18em", textTransform:"uppercase", color:"#F3842C", marginBottom:20 }}>Quick Links</p>
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                {LINKS.map((item,i) => (
                  <Link key={i} to={item.path}
                    style={{ fontFamily:"var(--f-body)", fontSize:"0.86rem", color:"rgba(255,255,255,0.48)", textDecoration:"none", display:"flex", alignItems:"center", gap:8, transition:"all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.color="rgba(255,255,255,0.85)"; e.currentTarget.style.paddingLeft="4px"; }}
                    onMouseLeave={e => { e.currentTarget.style.color="rgba(255,255,255,0.48)"; e.currentTarget.style.paddingLeft="0"; }}>
                    <ChevronRight style={{ width:12, height:12, color:"#F3842C", flexShrink:0 }} />
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Legal & Policies */}
            <div>
              <p style={{ fontFamily:"var(--f-body)", fontSize:"0.65rem", fontWeight:700, letterSpacing:"0.18em", textTransform:"uppercase", color:"#F3842C", marginBottom:20 }}>Legal</p>
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                {[
                  { name:"About Us",           path:"/policy#about-us" },
                  { name:"Privacy Policy",     path:"/policy#privacy-policy" },
                  { name:"Terms & Conditions", path:"/policy#terms-conditions" },
                  { name:"Refund Policy",      path:"/policy#cancellation-refund" },
                  { name:"Shipping Policy",    path:"/policy#shipping-service" },
                ].map((item,i) => (
                  <Link key={i} to={item.path}
                    style={{ fontFamily:"var(--f-body)", fontSize:"0.86rem", color:"rgba(255,255,255,0.48)", textDecoration:"none", display:"flex", alignItems:"center", gap:8, transition:"all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.color="rgba(255,255,255,0.85)"; e.currentTarget.style.paddingLeft="4px"; }}
                    onMouseLeave={e => { e.currentTarget.style.color="rgba(255,255,255,0.48)"; e.currentTarget.style.paddingLeft="0"; }}>
                    <ChevronRight style={{ width:12, height:12, color:"#F3842C", flexShrink:0 }} />
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Donate & QR */}
          <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-start" }}>
            <p style={{ fontFamily:"var(--f-display)", fontSize:"0.95rem", fontWeight:700, color:"white", marginBottom:14, lineHeight:1.3 }}>
              Donate through <span style={{ color:"#F3842C" }}>QR</span>
            </p>
            <div style={{ background:"white", borderRadius:12, padding:12, boxShadow:"0 2px 14px rgba(243,132,44,0.18)", marginBottom:12, width:"100%", maxWidth:320 }}>
              <img src="/qr-code.jpg" alt="Scan to pay - United for Animal Welfare"
                style={{ width:"100%", borderRadius:6, display:"block" }} />
            </div>
            <p style={{ fontFamily:"var(--f-body)", fontSize:"0.62rem", color:"rgba(255,255,255,0.35)", lineHeight:1.4, marginBottom:14 }}>
              Scan from any UPI app
            </p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:16 }}>
              {["Paytm","GPay","PhonePe","BHIM"].map((name) => (
                <span key={name} style={{ fontFamily:"var(--f-body)", fontSize:"0.55rem", fontWeight:600, color:"rgba(255,255,255,0.35)", background:"rgba(255,255,255,0.06)", borderRadius:4, padding:"2px 6px" }}>{name}</span>
              ))}
            </div>

            <Link to="/registration" style={{ width: "100%", textDecoration: "none" }}>
              <motion.span className="btn btn-amber btn-sm" style={{ display:"inline-flex", width:"100%", justifyContent:"center" }} whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }}>
                <Heart style={{ width:14, height:14, fill:"white" }} /> Donate Online
              </motion.span>
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ padding:"20px 0", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
          <p style={{ fontFamily:"var(--f-body)", fontSize:"0.78rem", color:"rgba(255,255,255,0.22)" }}>
            © {new Date().getFullYear()} United for Animal Welfare · Founded by Shivajee Vishen · Jaipur, Rajasthan
          </p>
          <p style={{ fontFamily:"var(--f-body)", fontSize:"0.78rem", color:"rgba(243,132,44,0.40)", fontStyle:"italic" }}>
            "Compassion For Every Life" 🐾
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .footer-grid { grid-template-columns: 1fr 1fr 1fr !important; }
        }
        @media (max-width: 700px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
