"use client";
import { useState } from "react";

const PURPLE = "#9B8FE8";
const PURPLE_DARK = "#7F77DD";
const PURPLE_DIM = "#2D2A4A";
const PURPLE_GLOW = "#3D3870";
const BG = "#0F0E1A";
const BG2 = "#16142A";
const BG3 = "#1C1A35";
const BORDER = "rgba(155,143,232,0.15)";
const BORDER_MED = "rgba(155,143,232,0.25)";
const TEXT = "#F0EEFF";
const TEXT_MED = "#A89FCC";
const TEXT_DIM = "#6B6390";

export default function RiaLandingPage() {
  const [formData, setFormData] = useState({ name: "", business: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (formData.name && formData.email) setSubmitted(true);
  };

  const Check = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={PURPLE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
  );

  return (
    <div style={{ fontFamily: "var(--font-sans)", color: TEXT, background: BG, minHeight: "100vh" }}>

      {/* Nav */}
      <nav style={{ borderBottom: `0.5px solid ${BORDER}`, padding: "0 2rem", position: "sticky", top: 0, background: `${BG}F0`, backdropFilter: "blur(10px)", zIndex: 100 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, background: PURPLE_DARK, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span style={{ fontSize: 20, fontWeight: 500, letterSpacing: "-0.5px", color: TEXT }}>Ria</span>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <a href="#how-it-works" style={{ fontSize: 14, color: TEXT_MED, textDecoration: "none" }}>How it works</a>
            <a href="#pricing" style={{ fontSize: 14, color: TEXT_MED, textDecoration: "none" }}>Pricing</a>
            <a href="#demo" style={{ fontSize: 14, fontWeight: 500, background: PURPLE_DARK, color: "white", padding: "8px 18px", borderRadius: 8, textDecoration: "none" }}>Book a demo</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "6rem 2rem 5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: PURPLE_DIM, color: PURPLE, fontSize: 13, fontWeight: 500, padding: "5px 14px", borderRadius: 20, marginBottom: 28, border: `0.5px solid ${BORDER_MED}` }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: PURPLE }}></div>
              AI customer support for online retailers
            </div>
            <h1 style={{ fontSize: 50, fontWeight: 500, lineHeight: 1.1, letterSpacing: "-1.5px", margin: "0 0 24px", color: TEXT }}>
              Your best customer service rep.<br/>
              <span style={{ color: PURPLE }}>Available 24/7.</span><br/>
              Never has a bad day.
            </h1>
            <p style={{ fontSize: 18, color: TEXT_MED, lineHeight: 1.75, margin: "0 0 36px", maxWidth: 480 }}>
              Ria is a branded AI support agent that handles customer enquiries instantly, resolves common issues without lifting a finger, and flags anything that needs your attention.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
              <a href="#demo" style={{ background: PURPLE_DARK, color: "white", padding: "13px 26px", borderRadius: 8, fontSize: 15, fontWeight: 500, textDecoration: "none" }}>Book a demo</a>
              <a href="#how-it-works" style={{ border: `0.5px solid ${BORDER_MED}`, color: TEXT, padding: "13px 26px", borderRadius: 8, fontSize: 15, textDecoration: "none" }}>See how it works</a>
            </div>
            <p style={{ fontSize: 13, color: TEXT_DIM, margin: 0 }}>No tech knowledge needed. We set it up, you get the results.</p>
          </div>

          {/* Chat mockup */}
          <div style={{ background: BG2, borderRadius: 18, border: `0.5px solid ${BORDER}`, padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#E24B4A" }}></div>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#EF9F27" }}></div>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#639922" }}></div>
              <span style={{ fontSize: 12, color: TEXT_DIM, marginLeft: 8 }}>Ria — customer support</span>
            </div>
            <div style={{ background: BG3, borderRadius: 12, padding: 16, border: `0.5px solid ${BORDER}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, paddingBottom: 12, borderBottom: `0.5px solid ${BORDER}` }}>
                <div style={{ width: 34, height: 34, borderRadius: "50%", background: PURPLE_DARK, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 14, color: "white", fontWeight: 500 }}>R</span>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: TEXT }}>Ria</p>
                  <p style={{ margin: 0, fontSize: 11, color: TEXT_DIM }}>Support Agent</p>
                </div>
                <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 4 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#639922" }}></div>
                  <span style={{ fontSize: 11, color: TEXT_DIM }}>Online</span>
                </div>
              </div>
              {[
                { from: "ria", text: "Hi, I'm Ria. How can I help you today?" },
                { from: "user", text: "My jacket arrived with a broken zip." },
                { from: "ria", text: "Really sorry to hear that. Send a photo of the fault to support@northandthread.co.uk with your order number and we'll sort a replacement or refund within 5 working days. Return postage is on us." },
                { from: "user", text: "Perfect, thank you." },
                { from: "ria", text: "No problem at all. Is there anything else I can help with?" },
              ].map((msg, i) => (
                <div key={i} style={{ marginBottom: 10, display: "flex", justifyContent: msg.from === "user" ? "flex-end" : "flex-start" }}>
                  <div style={{ maxWidth: "82%", padding: "9px 13px", borderRadius: msg.from === "user" ? "12px 12px 2px 12px" : "12px 12px 12px 2px", background: msg.from === "user" ? PURPLE_DARK : PURPLE_DIM, fontSize: 13, lineHeight: 1.5, color: msg.from === "user" ? "white" : TEXT }}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <div style={{ flex: 1, border: `0.5px solid ${BORDER}`, borderRadius: 8, padding: "9px 13px", fontSize: 13, color: TEXT_DIM, background: BG2 }}>Type a message...</div>
                <div style={{ width: 38, height: 38, background: PURPLE_DARK, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div style={{ borderTop: `0.5px solid ${BORDER}`, borderBottom: `0.5px solid ${BORDER}`, background: BG2 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "1.75rem 2rem", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {[
            { stat: "24/7", label: "Support, even when you're offline" },
            { stat: "Instant", label: "Response to every enquiry" },
            { stat: "Branded", label: "Sounds like your business" },
            { stat: "Alerts", label: "Flags unhappy customers immediately" },
          ].map((item) => (
            <div key={item.stat} style={{ textAlign: "center" }}>
              <p style={{ margin: "0 0 5px", fontSize: 24, fontWeight: 500, color: PURPLE }}>{item.stat}</p>
              <p style={{ margin: 0, fontSize: 13, color: TEXT_MED, lineHeight: 1.4 }}>{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits */}
      <section id="benefits" style={{ maxWidth: 1100, margin: "0 auto", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 600, marginBottom: 48 }}>
          <h2 style={{ fontSize: 38, fontWeight: 500, margin: "0 0 16px", letterSpacing: "-0.5px", color: TEXT }}>What Ria does for your business</h2>
          <p style={{ fontSize: 17, color: TEXT_MED, lineHeight: 1.75, margin: 0 }}>Ria handles the questions your customers ask every day — so you can focus on running your business, not your inbox.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {[
            { icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z", title: "Handles enquiries instantly", desc: "Orders, returns, sizing, faults, cancellations. Ria answers common questions the moment they're asked." },
            { icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9", title: "Alerts you when it matters", desc: "When a customer is frustrated or needs escalating, Ria sends an immediate alert so nothing slips through." },
            { icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z", title: "Intelligence layer built in", desc: "Every conversation logged. Weekly plain-English summary of what your customers are telling you." },
            { icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z", title: "Sounds like your brand", desc: "Configured specifically for your business — your products, your policies, your tone of voice." },
            { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", title: "Works around the clock", desc: "Customers shop at all hours. Ria is there when you're not — evenings, weekends, bank holidays." },
            { icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6", title: "Improves over time", desc: "New products, new policies, new FAQs. Ria updates as your business grows and changes." },
          ].map((item) => (
            <div key={item.title} style={{ background: BG2, border: `0.5px solid ${BORDER}`, borderRadius: 12, padding: "22px 20px" }}>
              <div style={{ width: 40, height: 40, background: PURPLE_DIM, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={PURPLE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={item.icon}/></svg>
              </div>
              <h3 style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 500, color: TEXT }}>{item.title}</h3>
              <p style={{ margin: 0, fontSize: 14, color: TEXT_MED, lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" style={{ background: BG2, borderTop: `0.5px solid ${BORDER}`, borderBottom: `0.5px solid ${BORDER}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "5rem 2rem" }}>
          <h2 style={{ fontSize: 38, fontWeight: 500, margin: "0 0 48px", letterSpacing: "-0.5px", color: TEXT }}>How it works</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, position: "relative" }}>
            {[
              { num: "1", title: "Customer starts a chat", desc: "A visitor opens the Ria chat widget on your website and sends a message." },
              { num: "2", title: "Ria handles it", desc: "An instant, accurate, on-brand reply using your business information." },
              { num: "3", title: "Issue resolved or escalated", desc: "Most issues resolved on the spot. Complex cases escalated cleanly." },
              { num: "4", title: "Conversation logged", desc: "Issue type, sentiment, and outcome captured automatically." },
              { num: "5", title: "You stay informed", desc: "Instant alerts for urgent cases. Weekly summary of trends and sentiment." },
            ].map((step, i) => (
              <div key={step.num} style={{ position: "relative" }}>
                {i < 4 && <div style={{ position: "absolute", top: 20, left: "60%", right: "-40%", height: "0.5px", background: BORDER_MED, zIndex: 0 }}></div>}
                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: PURPLE_DARK, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 500, marginBottom: 16 }}>{step.num}</div>
                  <h3 style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 500, color: TEXT }}>{step.title}</h3>
                  <p style={{ margin: 0, fontSize: 13, color: TEXT_MED, lineHeight: 1.5 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Ria handles + intelligence layer */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "5rem 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
          <div>
            <h2 style={{ fontSize: 38, fontWeight: 500, margin: "0 0 16px", letterSpacing: "-0.5px", color: TEXT }}>What Ria handles</h2>
            <p style={{ fontSize: 17, color: TEXT_MED, lineHeight: 1.75, margin: "0 0 32px" }}>Trained on your business — your products, your policies, your tone. She handles the questions your team answers every single day.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["Where is my order?", "How do I return an item?", "What size should I get?", "Can I change or cancel my order?", "My item arrived faulty", "How long does delivery take?", "Do you offer refunds?", "I received the wrong item"].map((item) => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", border: `0.5px solid ${BORDER}`, borderRadius: 8, fontSize: 14, background: BG2, color: TEXT_MED }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: PURPLE, flexShrink: 0 }}></div>
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 500, margin: "0 0 12px", color: TEXT }}>The intelligence layer</h3>
            <p style={{ fontSize: 15, color: TEXT_MED, lineHeight: 1.65, margin: "0 0 20px" }}>Ria doesn't just answer questions — she learns from every conversation. You get a weekly plain-English summary of what your customers are telling you.</p>
            <div style={{ background: BG2, borderRadius: 12, border: `0.5px solid ${BORDER}`, padding: 20, fontSize: 13 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16, paddingBottom: 12, borderBottom: `0.5px solid ${BORDER}` }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: PURPLE }}></div>
                <span style={{ fontWeight: 500, color: TEXT }}>Ria weekly summary — w/e 4 Apr</span>
              </div>
              {[
                ["Total conversations", "47"],
                ["Resolved by Ria", "41 (87%)"],
                ["Escalated to team", "6"],
                ["Top issue", "Order tracking (18 conversations)"],
                ["Sentiment", "Mostly positive — 3 flagged negative"],
                ["Trend to watch", "Sizing questions up 40% this week"],
              ].map(([label, value]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `0.5px solid ${BORDER}` }}>
                  <span style={{ color: TEXT_MED }}>{label}</span>
                  <span style={{ fontWeight: 500, textAlign: "right", maxWidth: "55%", color: TEXT }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Best for */}
      <section style={{ background: BG2, borderTop: `0.5px solid ${BORDER}`, borderBottom: `0.5px solid ${BORDER}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "5rem 2rem" }}>
          <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 48px" }}>
            <h2 style={{ fontSize: 38, fontWeight: 500, margin: "0 0 12px", letterSpacing: "-0.5px", color: TEXT }}>Built for growing online retailers</h2>
            <p style={{ fontSize: 17, color: TEXT_MED, margin: 0 }}>Too big to manage support manually. Too small for enterprise software. Ria is built for the space in between.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { title: "Fashion & apparel", desc: "Sizing questions, returns, delivery tracking. Ria handles the full post-purchase experience." },
              { title: "Homeware & lifestyle", desc: "Product questions, delivery times, order changes. Answered instantly, on brand." },
              { title: "Health & beauty", desc: "Ingredient queries, usage questions, returns. Ria keeps customers confident and coming back." },
              { title: "Sports & outdoor", desc: "Sizing guides, warranty questions, delivery. Ria frees your team for the complex stuff." },
              { title: "Gifts & accessories", desc: "Order urgency, personalisation queries, tracking. Ria handles the pressure moments." },
              { title: "Any ecommerce brand", desc: "If you sell online and customers send messages, Ria can help. Any product, any niche." },
            ].map((item) => (
              <div key={item.title} style={{ background: BG3, border: `0.5px solid ${BORDER}`, borderRadius: 12, padding: 20 }}>
                <h3 style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 500, color: TEXT }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: TEXT_MED, lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ maxWidth: 1100, margin: "0 auto", padding: "5rem 2rem" }}>
        <div style={{ textAlign: "center", maxWidth: 500, margin: "0 auto 48px" }}>
          <h2 style={{ fontSize: 38, fontWeight: 500, margin: "0 0 12px", letterSpacing: "-0.5px", color: TEXT }}>Simple pricing</h2>
          <p style={{ fontSize: 17, color: TEXT_MED, margin: 0 }}>Simple setup, simple monthly support.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, maxWidth: 700, margin: "0 auto" }}>
          {[
            { name: "Setup", price: "£250", desc: "We configure Ria for your business, brand her to match your site, and get her live. One-off payment.", features: ["Full setup and configuration", "Branded to your business", "Installed on your website", "Testing and sign-off"] },
            { name: "Monthly", price: "£65/mo", desc: "Ria stays live, maintained and updated. Cancel any time.", features: ["Ria live on your site 24/7", "Instant alerts for urgent cases", "Weekly intelligence summary", "Updates included"], featured: true },
          ].map((plan) => (
            <div key={plan.name} style={{ background: BG2, border: plan.featured ? `1.5px solid ${PURPLE_DARK}` : `0.5px solid ${BORDER}`, borderRadius: 12, padding: 28, position: "relative" }}>
              {plan.featured && <div style={{ position: "absolute", top: -12, left: 20, background: PURPLE_DARK, color: "white", fontSize: 12, fontWeight: 500, padding: "3px 12px", borderRadius: 20 }}>Ongoing</div>}
              <p style={{ margin: "0 0 4px", fontSize: 13, color: TEXT_MED }}>{plan.name}</p>
              <p style={{ margin: "0 0 12px", fontSize: 34, fontWeight: 500, letterSpacing: "-0.5px", color: TEXT }}>{plan.price}</p>
              <p style={{ margin: "0 0 20px", fontSize: 14, color: TEXT_MED, lineHeight: 1.5 }}>{plan.desc}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {plan.features.map((f) => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: TEXT_MED }}>
                    <Check/>{f}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p style={{ margin: "18px 0 0", textAlign: "center", fontSize: 12, color: TEXT_DIM }}>Early pricing shown for pilot clients and subject to refinement.</p>
      </section>

      {/* Demo */}
      <section id="demo" style={{ background: BG2, borderTop: `0.5px solid ${BORDER}`, borderBottom: `0.5px solid ${BORDER}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "5rem 2rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
            <div>
              <h2 style={{ fontSize: 38, fontWeight: 500, margin: "0 0 16px", letterSpacing: "-0.5px", color: TEXT }}>See Ria in action</h2>
              <p style={{ fontSize: 17, color: TEXT_MED, lineHeight: 1.75, margin: "0 0 28px" }}>Book a 20-minute demo and see how Ria handles real customer enquiries, how alerts work, and how quickly she could be live on your site.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {["We set everything up — no tech knowledge needed", "Configured specifically for your business", "Cancel any time, no long contracts"].map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, color: TEXT_MED }}>
                    <Check/>{item}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: BG3, borderRadius: 16, border: `0.5px solid ${BORDER}`, padding: 32 }}>
              {submitted ? (
                <div style={{ textAlign: "center", padding: "24px 0" }}>
                  <div style={{ width: 56, height: 56, background: PURPLE_DIM, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={PURPLE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                  </div>
                  <h3 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 500, color: TEXT }}>Request received</h3>
                  <p style={{ margin: 0, color: TEXT_MED, fontSize: 15 }}>We'll be in touch within one working day to arrange your demo.</p>
                </div>
              ) : (
                <>
                  <h3 style={{ margin: "0 0 20px", fontSize: 20, fontWeight: 500, color: TEXT }}>Book a demo</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {[
                      { key: "name", placeholder: "Your name" },
                      { key: "business", placeholder: "Business name" },
                      { key: "email", placeholder: "Email address" },
                      { key: "phone", placeholder: "Phone number (optional)" },
                    ].map((field) => (
                      <input
                        key={field.key}
                        placeholder={field.placeholder}
                        value={formData[field.key]}
                        onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                        style={{ width: "100%", padding: "11px 14px", borderRadius: 8, border: `0.5px solid ${BORDER_MED}`, fontSize: 14, background: BG2, color: TEXT, boxSizing: "border-box" }}
                      />
                    ))}
                    <button onClick={handleSubmit} style={{ background: PURPLE_DARK, color: "white", border: "none", borderRadius: 8, padding: "13px 20px", fontSize: 15, fontWeight: 500, cursor: "pointer", marginTop: 4 }}>
                      Request a demo
                    </button>
                    <p style={{ margin: 0, fontSize: 12, color: TEXT_DIM, textAlign: "center" }}>No commitment. 20 minutes. We'll show you everything.</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: `0.5px solid ${BORDER}`, padding: "2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 26, height: 26, background: PURPLE_DARK, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <span style={{ fontSize: 15, fontWeight: 500, color: TEXT }}>Ria</span>
          </div>
          <p style={{ margin: 0, fontSize: 13, color: TEXT_DIM }}>AI customer support for online retailers</p>
        </div>
      </footer>
    </div>
  );
}
