import React from 'react'
import { useState, useRef } from "react";
import {
  MapPin, Home, Building2, Navigation, Check, Star,
  Scissors, Instagram, Music2, User, Phone, ChevronDown,
  Clock, MessageSquare
} from "lucide-react";

// Updated with realistic Turkish Lira prices
const SERVICES = [
  {
    id: "skin-fade",
    name: "Skin Fade",
    price: 350,
    desc: "Tapered to bare skin",
    img: "photo-1503951914875-452162b0f3f1",
  },
  {
    id: "classic-trim",
    name: "Classic Trim",
    price: 250,
    desc: "Timeless clean cut",
    img: "photo-1593702275687-f8b402bf1fb5",
  },
  {
    id: "buzz-cut",
    name: "Buzz Cut",
    price: 200,
    desc: "Short & sharp all over",
    img: "photo-1657105052497-f996284ffff8",
  },
  {
    id: "afro-taper",
    name: "Afro Taper",
    price: 400,
    desc: "Natural shape, clean taper",
    img: "photo-1599351431202-1e0f0137899a",
  },
  {
    id: "pompadour",
    name: "Pompadour",
    price: 450,
    desc: "Volume on top, tight sides",
    img: "photo-1647140655214-e4a2d914971f",
  },
  {
    id: "line-up",
    name: "Line Up",
    price: 150,
    desc: "Edge & shape only",
    img: "photo-1503951914875-452162b0f3f1",
  },
];

const ADDONS = [
  { id: "beard", name: "Beard Trim", price: 100, icon: "✂️" },
  { id: "hot-towel", name: "Hot Towel Shave", price: 150, icon: "🔥" },
  { id: "black-mask", name: "Black Mask", price: 120, icon: "🖤" },
  { id: "hair-wash", name: "Hair Wash", price: 80, icon: "💧" },
];

const TIME_SLOTS = [
  "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM",
  "4:00 PM", "5:00 PM", "6:00 PM",
];
const UNAVAILABLE_SLOTS = new Set(["11:00 AM", "3:00 PM"]);

// Now dynamically gets exact dates starting from TODAY
function getDays() {
  const base = new Date(); 
  const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    return {
      date: d,
      day: DAY[d.getDay()],
      num: d.getDate(),
      mon: MON[d.getMonth()],
      label: i === 0 ? "Today" : i === 1 ? "Tmrw" : null,
    };
  });
}

const DAYS = getDays();

export default function App() {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(new Set());
  const [locationType, setLocationType] = useState<"istanbul" | "beylikduzu" | "esenyurt" | "bahcekent" | "custom">("bahcekent");
  const [address, setAddress] = useState("");
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [payment, setPayment] = useState<"cash" | "iban">("cash");
  const [feedback, setFeedback] = useState("");

  const bookingRef = useRef<HTMLDivElement>(null);

  const service = SERVICES.find((s) => s.id === selectedService);
  const addons = ADDONS.filter((a) => selectedAddons.has(a.id));
  const total = (service?.price ?? 0) + addons.reduce((s, a) => s + a.price, 0);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const buildWhatsApp = () => {
    const d = DAYS[selectedDay];
    
    const area =
      locationType === "istanbul" ? "Istanbul (General)" :
      locationType === "beylikduzu" ? "Beylikdüzü" :
      locationType === "esenyurt" ? "Esenyurt" :
      locationType === "bahcekent" ? "Bahçekent" : "Custom Area";

    const loc = `${area} - ${address}`;

    const addonLine =
      addons.length > 0 ? `\nAdd-ons: ${addons.map((a) => `${a.name} (+₺${a.price})`).join(", ")}` : "";
    
    const feedbackLine = feedback.trim() ? `\n💬 Notes: ${feedback}\n` : "";
    
    const msg =
      `Hello Ahmed! 👋 I'd like to book an appointment:\n\n` +
      `✂️ Service: ${service?.name ?? "Not selected"} — ₺${service?.price ?? 0}${addonLine}\n` +
      `💰 Total: ₺${total}\n\n` +
      `📍 Location: ${loc}\n` +
      `📅 Date: ${d.day}, ${d.mon} ${d.num}\n` +
      `🕐 Time: ${selectedTime ?? "Not selected"}\n\n` +
      `👤 Name: ${name}\n` +
      `📱 Phone: ${phone}\n` +
      `💳 Payment: ${payment === "cash" ? "Cash" : "IBAN Transfer"}\n` +
      feedbackLine;
      
    return `https://wa.me/905050878457?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Poppins', sans-serif" }}>

      {/* ─── NAV ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
        style={{ background: "rgba(12,11,10,0.85)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(201,168,76,0.12)" }}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center">
            <Scissors className="w-4 h-4 text-primary" />
          </div>
          <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">SharpCuts</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-xs font-medium text-muted-foreground tracking-wide">
          <a href="#services" className="hover:text-primary transition">Services</a>
          <a href="#booking" className="hover:text-primary transition">Book Now</a>
          <a href="#footer" className="hover:text-primary transition">Contact</a>
        </div>
        <button
          onClick={() => bookingRef.current?.scrollIntoView({ behavior: "smooth" })}
          className="bg-primary text-primary-foreground text-xs font-bold px-5 py-2.5 rounded-full tracking-wide hover:opacity-90 transition-all hover:shadow-lg"
          style={{ boxShadow: "0 0 20px rgba(201,168,76,0.25)" }}
        >
          Book a Cut
        </button>
      </nav>

      {/* ─── HERO (Fixed Alignment) ─── */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-zinc-900">
          <img
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1600&h=900&fit=crop&auto=format"
            alt="Professional barber at work in a modern setting"
            className="w-full h-full object-cover"
            style={{ opacity: 0.35 }}
          />
          <div className="absolute inset-0" style={{
            background: "linear-gradient(to top, #0C0B0A 30%, rgba(12,11,10,0.5) 65%, rgba(12,11,10,0.2) 100%)"
          }} />
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "radial-gradient(ellipse 80% 50% at 60% 40%, rgba(201,168,76,0.06) 0%, transparent 70%)"
          }} />
        </div>

        <div className="relative z-10 px-6 md:px-16 max-w-6xl w-full mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-px w-8" style={{ background: "#C9A84C" }} />
            <span className="text-primary text-xs font-semibold tracking-[0.35em] uppercase">Precise Cuts. Personalized Service. Delivered.</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black leading-[1.05] mb-6 max-w-2xl" style={{ letterSpacing: "-0.02em" }}>
           Professional Cuts<br/>
            Your Space<br/>
            <span style={{ color: "#C9A84C" }}>Your Time</span>
          </h1>
          <p className="text-muted-foreground text-base md:text-lg mb-10 max-w-md leading-relaxed">
            I provide professional, high-quality grooming services wherever you are most comfortable. Quality, convenience, and a better cut — scheduled by you, delivered by me.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <button
              onClick={() => bookingRef.current?.scrollIntoView({ behavior: "smooth" })}
              className="group flex items-center gap-3 bg-primary text-primary-foreground font-bold text-sm px-8 py-4 rounded-full hover:opacity-95 transition-all"
              style={{ boxShadow: "0 8px 32px rgba(201,168,76,0.35)" }}
            >
              Book Your Cut Now
              <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-4 h-4 -ml-0.5 first:ml-0" fill="#C9A84C" color="#C9A84C" />
                ))}
              </div>
              <span className="text-muted-foreground text-sm font-medium">4.9 · 100+ bookings</span>
            </div>
          </div>

          <div className="flex gap-8 mt-16 pt-8" style={{ borderTop: "1px solid rgba(201,168,76,0.12)" }}>
            {[
              { val: "15 min", label: "Avg. response" },
              { val: "50+", label: "People served" },
              { val: "100%", label: "Satisfaction" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-primary font-black text-2xl leading-none mb-1">{s.val}</div>
                <div className="text-muted-foreground text-xs tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="services" className="py-20 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-px w-6" style={{ background: "#C9A84C" }} />
            <span className="text-primary text-xs font-semibold tracking-[0.35em] uppercase">Choose Your Style</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black mb-1" style={{ letterSpacing: "-0.02em" }}>Haircut Menu</h2>
          <p className="text-muted-foreground text-sm mb-10">Tap a card to select your style</p>

          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6 md:-mx-16 md:px-16">
            {SERVICES.map((svc) => {
              const active = selectedService === svc.id;
              return (
                <button
                  key={svc.id}
                  onClick={() => setSelectedService(active ? null : svc.id)}
                  className="flex-shrink-0 w-44 rounded-2xl overflow-hidden text-left group transition-all duration-200"
                  style={{
                    border: active ? "2px solid #C9A84C" : "2px solid rgba(201,168,76,0.12)",
                    background: "#141210",
                    boxShadow: active ? "0 0 28px rgba(201,168,76,0.18)" : "none",
                    transform: active ? "scale(1.04)" : "scale(1)",
                  }}
                >
                  <div className="relative h-52 bg-zinc-800 overflow-hidden">
                    <img
                      src={`https://images.unsplash.com/${svc.img}?w=300&h=320&fit=crop&auto=format`}
                      alt={svc.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(12,11,10,0.9) 20%, transparent 70%)" }} />
                    {active && (
                      <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                        <Check className="w-3 h-3 text-primary-foreground" />
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-xs text-muted-foreground leading-tight">{svc.desc}</p>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="font-bold text-sm text-foreground mb-0.5">{svc.name}</p>
                    <p className="text-primary font-black text-base">₺{svc.price}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-14">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-muted-foreground mb-4">Add-Ons</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {ADDONS.map((addon) => {
                const active = selectedAddons.has(addon.id);
                return (
                  <button
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className="p-4 rounded-xl text-left transition-all duration-200"
                    style={{
                      border: active ? "2px solid #C9A84C" : "2px solid rgba(201,168,76,0.12)",
                      background: active ? "rgba(201,168,76,0.08)" : "#141210",
                    }}
                  >
                    <div className="text-2xl mb-2">{addon.icon}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{addon.name}</span>
                      {active && <Check className="w-4 h-4 text-primary" />}
                    </div>
                    <span className="text-primary text-sm font-bold">+₺{addon.price}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── BOOKING FORM ─── */}
      <section
        id="booking"
        ref={bookingRef}
        className="py-20 px-6 md:px-16"
        style={{ background: "linear-gradient(to bottom, rgba(20,18,16,0.5), rgba(12,11,10,1))" }}
      >
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-px w-6" style={{ background: "#C9A84C" }} />
            <span className="text-primary text-xs font-semibold tracking-[0.35em] uppercase">Book Your Session</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black mb-10" style={{ letterSpacing: "-0.02em" }}>
            When & Where?
          </h2>

          {/* ── Location ── */}
          <div className="mb-8">
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-[0.2em] mb-3">
              <MapPin className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />
              District
            </label>
            <div className="flex flex-wrap gap-2 mb-4">
              {([
                { id: "istanbul" as const, label: "Istanbul" },
                { id: "beylikduzu" as const, label: "Beylikdüzü" },
                { id: "esenyurt" as const, label: "Esenyurt" },
                { id: "bahcekent" as const, label: "Bahçekent" },
                { id: "custom" as const, label: "Custom" },
              ]).map(({ id, label }) => {
                const active = locationType === id;
                return (
                  <button
                    key={id}
                    onClick={() => setLocationType(id)}
                    className="px-4 py-2 rounded-full text-xs font-semibold transition-all duration-150"
                    style={{
                      border: active ? "1.5px solid #C9A84C" : "1.5px solid rgba(201,168,76,0.15)",
                      background: active ? "#C9A84C" : "transparent",
                      color: active ? "#0C0B0A" : "#F2EDE0",
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              placeholder="Enter your exact street and building address…"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full rounded-xl px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none transition-all"
              style={{
                background: "#1C1A17",
                border: "1.5px solid rgba(201,168,76,0.15)",
                color: "#F2EDE0",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.15)")}
            />
          </div>

          {/* ── Date ── */}
          <div className="mb-8">
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-[0.2em] mb-3">
              <Clock className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />
              Select Date
            </label>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-2 px-2">
              {DAYS.map((d, i) => {
                const active = selectedDay === i;
                return (
                  <button
                    key={i}
                    onClick={() => setSelectedDay(i)}
                    className="flex-shrink-0 flex flex-col items-center gap-1 w-[3.75rem] py-3 rounded-xl transition-all duration-200"
                    style={{
                      border: active ? "2px solid #C9A84C" : "2px solid rgba(201,168,76,0.12)",
                      background: active ? "#C9A84C" : "#141210",
                      color: active ? "#0C0B0A" : "#F2EDE0",
                    }}
                  >
                    <span className={`text-[10px] font-semibold ${active ? "opacity-70" : "text-muted-foreground"}`}>
                      {d.label ?? d.day}
                    </span>
                    <span className="text-xl font-black leading-none">{d.num}</span>
                    <span className={`text-[10px] ${active ? "opacity-60" : "text-muted-foreground"}`}>{d.mon}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Time Slots ── */}
          <div className="mb-8">
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-[0.2em] mb-3">
              Select Time
            </label>
            <div className="flex flex-wrap gap-2">
              {TIME_SLOTS.map((slot) => {
                const unavail = UNAVAILABLE_SLOTS.has(slot);
                const active = selectedTime === slot;
                return (
                  <button
                    key={slot}
                    disabled={unavail}
                    onClick={() => !unavail && setSelectedTime(slot === selectedTime ? null : slot)}
                    className="px-4 py-2 rounded-full text-xs font-semibold transition-all duration-150"
                    style={{
                      border: unavail
                        ? "1.5px solid rgba(201,168,76,0.06)"
                        : active
                        ? "1.5px solid #C9A84C"
                        : "1.5px solid rgba(201,168,76,0.15)",
                      background: active ? "#C9A84C" : "transparent",
                      color: unavail
                        ? "rgba(122,112,96,0.35)"
                        : active
                        ? "#0C0B0A"
                        : "#F2EDE0",
                      textDecoration: unavail ? "line-through" : "none",
                      cursor: unavail ? "not-allowed" : "pointer",
                    }}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-muted-foreground mt-2">Strikethrough slots are already booked</p>
          </div>

          {/* ── Client Details ── */}
          <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl pl-11 pr-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none transition-all"
                style={{ background: "#1C1A17", border: "1.5px solid rgba(201,168,76,0.15)", color: "#F2EDE0" }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.15)")}
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl pl-11 pr-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none transition-all"
                style={{ background: "#1C1A17", border: "1.5px solid rgba(201,168,76,0.15)", color: "#F2EDE0" }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.15)")}
              />
            </div>
          </div>

          {/* ── Payment ── */}
          <div className="mb-10">
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-[0.2em] mb-3">
              Payment Method
            </label>
            <div className="grid grid-cols-2 gap-3">
              {([
                { id: "cash" as const, label: "Cash", emoji: "💵" },
                { id: "iban" as const, label: "IBAN Transfer", emoji: "🏦" },
              ]).map(({ id, label, emoji }) => {
                const active = payment === id;
                return (
                  <button
                    key={id}
                    onClick={() => setPayment(id)}
                    className="flex flex-col items-center gap-2 py-4 px-2 rounded-xl transition-all duration-200"
                    style={{
                      border: active ? "2px solid #C9A84C" : "2px solid rgba(201,168,76,0.12)",
                      background: active ? "rgba(201,168,76,0.08)" : "#141210",
                    }}
                  >
                    <span className="text-2xl">{emoji}</span>
                    <span className="text-xs font-semibold text-center leading-tight">{label}</span>
                    {active && (
                      <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center mt-1">
                        <Check className="w-2.5 h-2.5 text-primary-foreground" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Notes & Comments ── */}
          <div className="mb-10">
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-[0.2em] mb-3">
              <MessageSquare className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />
              Service Notes & Comments
            </label>
            <textarea
              placeholder="Any specific requests for the barber, directions to your location, or Comment..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="w-full rounded-xl px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none transition-all resize-none h-24"
              style={{
                background: "#1C1A17",
                border: "1.5px solid rgba(201,168,76,0.15)",
                color: "#F2EDE0",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.15)")}
            />
          </div>

          {/* ── Order Summary ── */}
          <div
            className="rounded-2xl p-6 mb-6"
            style={{ background: "#141210", border: "1px solid rgba(201,168,76,0.18)" }}
          >
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground mb-5">Order Summary</h3>
            {service ? (
              <>
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <p className="font-semibold text-sm">{service.name}</p>
                    <p className="text-xs text-muted-foreground">{service.desc}</p>
                  </div>
                  <span className="font-bold text-sm">₺{service.price}</span>
                </div>
                {addons.map((a) => (
                  <div key={a.id} className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">{a.icon} {a.name}</span>
                    <span className="text-sm text-muted-foreground">+₺{a.price}</span>
                  </div>
                ))}
                <div
                  className="flex justify-between items-center mt-5 pt-5"
                  style={{ borderTop: "1px solid rgba(201,168,76,0.12)" }}
                >
                  <span className="font-bold tracking-wide">Total</span>
                  <span className="text-primary font-black text-2xl">₺{total}</span>
                </div>
                {selectedTime && (
                  <p className="text-xs text-muted-foreground mt-3 text-right">
                    {DAYS[selectedDay].day}, {DAYS[selectedDay].mon} {DAYS[selectedDay].num} · {selectedTime}
                  </p>
                )}
              </>
            ) : (
              <div className="text-center py-4">
                <Scissors className="w-8 h-8 text-muted-foreground mx-auto mb-2 opacity-40" />
                <p className="text-muted-foreground text-sm">Select a haircut style above to see your total</p>
              </div>
            )}
          </div>

          {/* ── WhatsApp CTA ── */}
          <a
            href={buildWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-5 rounded-2xl font-black text-white text-base transition-all hover:opacity-95 active:scale-[0.98]"
            style={{
              background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
              boxShadow: "0 8px 32px rgba(37,211,102,0.3)",
              letterSpacing: "0.01em",
            }}
          >
            <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Confirm &amp; Send via WhatsApp
          </a>
          <p className="text-center text-xs text-muted-foreground mt-3">
            You&apos;ll be redirected to WhatsApp to confirm your booking
          </p>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer id="footer" className="py-14 px-6 md:px-16" style={{ borderTop: "1px solid rgba(201,168,76,0.12)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center">
                  <Scissors className="w-4 h-4 text-primary" />
                </div>
                <span className="text-primary font-bold tracking-[0.2em] uppercase">SharpCuts</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                Premium mobile grooming delivered wherever you are. Book elite barbers in under 2 minutes.
              </p>
            </div>

            {/* Nav */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-5">Navigation</p>
              <ul className="space-y-3">
                {["Services", "Book Now", "How It Works", "Our Barbers", "Contact Us"].map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hours + Social */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-5">Working Hours</p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex justify-between">
                  <span>Mon – Fri</span><span>3:00 PM – 11:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span><span>12:00 PM – 5:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span><span>12:00 PM – 12:00 AM</span>
                </li>
              </ul>
              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/sharp.cuts_/"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:text-primary"
                  style={{ border: "1px solid rgba(201,168,76,0.2)" }}
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:text-primary"
                  style={{ border: "1px solid rgba(201,168,76,0.2)" }}
                  aria-label="TikTok"
                >
                  <Music2 className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            className="flex flex-col md:flex-row items-center justify-between gap-3 pt-6 text-xs text-muted-foreground"
            style={{ borderTop: "1px solid rgba(201,168,76,0.08)" }}
          >
            <span>© 2026 SharpCuts. All rights reserved.</span>
            <div className="flex gap-5">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
            <span>Developed By Eiba Anas</span>
          </div>
        </div>
      </footer>
    </div>
  );
}