import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Ministries", href: "#ministries" },
  { label: "Events", href: "#events" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

const MINISTRIES = [
  {
    icon: "✦",
    title: "Children & Youth",
    description:
      "Nurturing the next generation through age-appropriate teaching, creative activities, and a safe, loving environment where faith can grow.",
    color: "#E8F0FB",
  },
  {
    icon: "✦",
    title: "Worship & Arts",
    description:
      "Bringing glory to God through music, creative arts, and meaningful worship experiences that invite every heart into His presence.",
    color: "#FDF0E0",
  },
  {
    icon: "✦",
    title: "Community Care",
    description:
      "Serving our neighbors and the broader community through food drives, counseling support, and outreach initiatives year-round.",
    color: "#E8F5EE",
  },
  {
    icon: "✦",
    title: "Men's Fellowship",
    description:
      "A brotherhood committed to spiritual growth, accountability, and equipping men to lead with integrity in home and community.",
    color: "#F0EBF8",
  },
  {
    icon: "✦",
    title: "Women's Circle",
    description:
      "A welcoming space for women to connect, encourage one another, and deepen their faith through study, prayer, and shared life.",
    color: "#FDE8E8",
  },
  {
    icon: "✦",
    title: "Missions & Outreach",
    description:
      "Partnering with local and global organizations to bring hope, practical help, and the Gospel to those who need it most.",
    color: "#E8F5F8",
  },
];

const EVENTS = [
  {
    date: { day: "24", month: "AUG" },
    title: "Sunday Morning Service",
    time: "9:00 AM & 11:00 AM",
    location: "Main Sanctuary",
    tag: "Weekly",
  },
  {
    date: { day: "29", month: "AUG" },
    title: "Community Prayer Night",
    time: "7:00 PM – 9:00 PM",
    location: "Fellowship Hall",
    tag: "Monthly",
  },
  {
    date: { day: "07", month: "SEP" },
    title: "Fall Kickoff & Block Party",
    time: "3:00 PM – 7:00 PM",
    location: "Church Grounds",
    tag: "Special",
  },
  {
    date: { day: "14", month: "SEP" },
    title: "Youth Retreat 2026",
    time: "Fri–Sun, Sept 14–16",
    location: "Camp Ridgeview",
    tag: "Youth",
  },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(250,248,243,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #DDD0B8" : "none",
        boxShadow: scrolled ? "0 1px 12px rgba(26,18,8,0.06)" : "none",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div
            className="w-9 h-9 rounded flex items-center justify-center text-white text-sm font-bold"
            style={{ background: "var(--primary)", fontFamily: "Lora, serif" }}
          >
            ✝
          </div>
          <div>
            <div
              className="text-base font-semibold leading-tight"
              style={{
                fontFamily: "Lora, serif",
                color: scrolled ? "var(--foreground)" : "#FAF8F3",
              }}
            >
              Grace Covenant
            </div>
            <div
              className="text-xs tracking-widest uppercase"
              style={{
                color: scrolled ? "var(--muted-foreground)" : "rgba(250,248,243,0.7)",
                fontFamily: "Outfit, sans-serif",
                letterSpacing: "0.15em",
              }}
            >
              Church
            </div>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide transition-colors duration-200 hover:opacity-70"
              style={{
                color: scrolled ? "var(--foreground)" : "rgba(250,248,243,0.9)",
                fontFamily: "Outfit, sans-serif",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm font-semibold px-5 py-2.5 rounded transition-all duration-200 hover:opacity-90"
            style={{
              background: "var(--accent)",
              color: "#FAF8F3",
              fontFamily: "Outfit, sans-serif",
            }}
          >
            Plan a Visit
          </a>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div
            className="flex flex-col gap-1.5"
            style={{ color: scrolled ? "var(--foreground)" : "#FAF8F3" }}
          >
            <span
              className="block w-6 h-0.5 transition-all duration-200"
              style={{
                background: scrolled ? "var(--foreground)" : "#FAF8F3",
                transform: menuOpen ? "rotate(45deg) translateY(8px)" : "none",
              }}
            />
            <span
              className="block w-6 h-0.5 transition-all duration-200"
              style={{
                background: scrolled ? "var(--foreground)" : "#FAF8F3",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-0.5 transition-all duration-200"
              style={{
                background: scrolled ? "var(--foreground)" : "#FAF8F3",
                transform: menuOpen ? "rotate(-45deg) translateY(-8px)" : "none",
              }}
            />
          </div>
        </button>
      </nav>

      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4"
          style={{ background: "rgba(250,248,243,0.98)", borderBottom: "1px solid var(--border)" }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-base font-medium"
              style={{ color: "var(--foreground)" }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm font-semibold px-5 py-3 rounded text-center transition-all duration-200 hover:opacity-90"
            style={{ background: "var(--accent)", color: "#FAF8F3" }}
            onClick={() => setMenuOpen(false)}
          >
            Plan a Visit
          </a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#0D1F33" }}
    >
      <img
        src="https://images.unsplash.com/photo-1699830506478-af7b3f5e6cc9?w=1800&h=1100&fit=crop&auto=format"
        alt="Church interior with stained glass windows and wooden pews bathed in light"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.45 }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(170deg, rgba(13,31,51,0.6) 0%, rgba(13,31,51,0.3) 50%, rgba(27,58,92,0.65) 100%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <p
          className="text-sm tracking-widest uppercase mb-6"
          style={{
            color: "rgba(168,114,42,1)",
            fontFamily: "Outfit, sans-serif",
            letterSpacing: "0.25em",
          }}
        >
          Welcome Home
        </p>
        <h1
          className="text-5xl md:text-7xl font-medium leading-tight mb-8"
          style={{ color: "#FAF8F3", fontFamily: "Lora, serif", lineHeight: "1.12" }}
        >
          A Place to Belong,
          <br />
          <em className="font-normal" style={{ color: "rgba(250,248,243,0.85)" }}>
            A Faith to Grow
          </em>
        </h1>
        <p
          className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: "rgba(250,248,243,0.75)", fontFamily: "Outfit, sans-serif", fontWeight: 300 }}
        >
          Grace Covenant Church is a vibrant community of believers in the heart of Maplewood,
          dedicated to worship, discipleship, and serving our neighbors with compassion.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#services"
            className="px-8 py-4 rounded text-base font-semibold transition-all duration-200 hover:opacity-90"
            style={{ background: "var(--accent)", color: "#FAF8F3", fontFamily: "Outfit, sans-serif" }}
          >
            Join Us This Sunday
          </a>
          <a
            href="#about"
            className="px-8 py-4 rounded text-base font-medium transition-all duration-200 border"
            style={{
              background: "transparent",
              color: "#FAF8F3",
              borderColor: "rgba(250,248,243,0.35)",
              fontFamily: "Outfit, sans-serif",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(250,248,243,0.7)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(250,248,243,0.35)";
            }}
          >
            Learn About Us
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-xs tracking-widest uppercase text-white" style={{ fontFamily: "Outfit, sans-serif" }}>
          Scroll
        </span>
        <div
          className="w-px h-8 animate-pulse"
          style={{ background: "rgba(250,248,243,0.6)" }}
        />
      </div>
    </section>
  );
}

function ServiceBanner() {
  return (
    <section
      id="services"
      style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-white/10">
        {[
          {
            label: "Sunday Services",
            value: "9:00 AM & 11:00 AM",
            sub: "Doors open at 8:30 AM",
          },
          {
            label: "Midweek Prayer",
            value: "Wednesday 7:00 PM",
            sub: "Fellowship Hall, Room 101",
          },
          {
            label: "Location",
            value: "114 Covenant Way",
            sub: "Maplewood, CA 94025",
          },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center text-center px-8">
            <p
              className="text-xs tracking-widest uppercase mb-1"
              style={{ color: "rgba(168,114,42,0.9)", letterSpacing: "0.18em", fontFamily: "Outfit, sans-serif" }}
            >
              {item.label}
            </p>
            <p
              className="text-xl font-medium mb-0.5"
              style={{ fontFamily: "Lora, serif", color: "#FAF8F3" }}
            >
              {item.value}
            </p>
            <p className="text-sm" style={{ color: "rgba(250,248,243,0.55)", fontFamily: "Outfit, sans-serif" }}>
              {item.sub}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 md:py-32" style={{ background: "var(--background)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "var(--accent)", letterSpacing: "0.2em", fontFamily: "Outfit, sans-serif" }}
            >
              Our Story
            </p>
            <h2
              className="text-4xl md:text-5xl font-medium mb-6 leading-tight"
              style={{ fontFamily: "Lora, serif", color: "var(--foreground)" }}
            >
              Rooted in Faith,
              <br />
              <em className="font-normal" style={{ color: "var(--primary)" }}>
                Growing in Love
              </em>
            </h2>
            <div
              className="w-12 h-px mb-8"
              style={{ background: "var(--accent)" }}
            />
            <p
              className="text-base leading-relaxed mb-6"
              style={{ color: "var(--muted-foreground)", fontFamily: "Outfit, sans-serif", fontWeight: 300 }}
            >
              Founded in 1962, Grace Covenant Church began as a small gathering of twelve families
              committed to authentic worship and Gospel-centered community. Today, we are a
              multigenerational congregation of over 800 people from every walk of life.
            </p>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "var(--muted-foreground)", fontFamily: "Outfit, sans-serif", fontWeight: 300 }}
            >
              Our mission is simple: know God, love people, and make a difference. Whether you are
              exploring faith for the first time or have followed Jesus for decades, there is a seat
              at the table for you here.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {[
                { num: "60+", label: "Years of Ministry" },
                { num: "800+", label: "Weekly Attenders" },
                { num: "40+", label: "Nations Represented" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p
                    className="text-3xl font-medium mb-1"
                    style={{ fontFamily: "Lora, serif", color: "var(--primary)" }}
                  >
                    {stat.num}
                  </p>
                  <p
                    className="text-xs leading-tight"
                    style={{ color: "var(--muted-foreground)", fontFamily: "Outfit, sans-serif" }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div
              className="absolute -top-4 -right-4 w-full h-full rounded-lg"
              style={{ background: "var(--secondary)", zIndex: 0 }}
            />
            <img
              src="https://images.unsplash.com/photo-1706109576976-361ba78dcb56?w=800&h=960&fit=crop&auto=format"
              alt="Person standing in prayer before a large stained glass window"
              className="relative z-10 w-full h-96 md:h-[500px] object-cover rounded-lg"
              style={{ boxShadow: "0 20px 60px rgba(26,18,8,0.12)" }}
            />
            <div
              className="absolute bottom-6 left-6 z-20 rounded px-4 py-3"
              style={{ background: "rgba(27,58,92,0.92)", backdropFilter: "blur(8px)" }}
            >
              <p
                className="text-xs text-white/70 mb-0.5"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                Our Vision
              </p>
              <p
                className="text-sm text-white font-medium"
                style={{ fontFamily: "Lora, serif" }}
              >
                "A City on a Hill"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ministries() {
  return (
    <section id="ministries" className="py-24" style={{ background: "var(--muted)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-xl mb-16">
          <p
            className="text-xs tracking-widest uppercase mb-4"
            style={{ color: "var(--accent)", letterSpacing: "0.2em", fontFamily: "Outfit, sans-serif" }}
          >
            Get Involved
          </p>
          <h2
            className="text-4xl md:text-5xl font-medium leading-tight"
            style={{ fontFamily: "Lora, serif", color: "var(--foreground)" }}
          >
            Ministries for
            <br />Every Season of Life
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MINISTRIES.map((m) => (
            <div
              key={m.title}
              className="group rounded-lg p-8 border transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
                boxShadow: "0 1px 4px rgba(26,18,8,0.04)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 32px rgba(26,18,8,0.10)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 4px rgba(26,18,8,0.04)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
              }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-5 text-base"
                style={{ background: m.color, color: "var(--primary)" }}
              >
                ✦
              </div>
              <h3
                className="text-lg font-medium mb-3"
                style={{ fontFamily: "Lora, serif", color: "var(--foreground)" }}
              >
                {m.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--muted-foreground)", fontFamily: "Outfit, sans-serif", fontWeight: 300 }}
              >
                {m.description}
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 mt-5 text-xs font-medium tracking-wide uppercase transition-colors duration-200 hover:gap-2.5"
                style={{
                  color: "var(--primary)",
                  letterSpacing: "0.1em",
                  fontFamily: "Outfit, sans-serif",
                }}
              >
                Learn More <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Events() {
  const tagColors: Record<string, string> = {
    Weekly: "#E8F0FB",
    Monthly: "#FDF0E0",
    Special: "#E8F5EE",
    Youth: "#F0EBF8",
  };

  return (
    <section id="events" className="py-24 md:py-32" style={{ background: "var(--background)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "var(--accent)", letterSpacing: "0.2em", fontFamily: "Outfit, sans-serif" }}
            >
              What's Happening
            </p>
            <h2
              className="text-4xl md:text-5xl font-medium leading-tight"
              style={{ fontFamily: "Lora, serif", color: "var(--foreground)" }}
            >
              Upcoming Events
            </h2>
          </div>
          <a
            href="#contact"
            className="text-sm font-medium transition-colors duration-200 hover:opacity-70 shrink-0"
            style={{ color: "var(--primary)", fontFamily: "Outfit, sans-serif" }}
          >
            View Full Calendar →
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EVENTS.map((ev) => (
            <div
              key={ev.title}
              className="flex gap-6 rounded-lg p-6 border transition-all duration-200 hover:shadow-md cursor-pointer"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--primary)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
              }}
            >
              <div
                className="shrink-0 w-16 flex flex-col items-center justify-center rounded-md py-3 px-2"
                style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
              >
                <span
                  className="text-2xl font-medium leading-none"
                  style={{ fontFamily: "Lora, serif" }}
                >
                  {ev.date.day}
                </span>
                <span
                  className="text-xs tracking-wider uppercase mt-1"
                  style={{ opacity: 0.7, fontFamily: "Outfit, sans-serif" }}
                >
                  {ev.date.month}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded"
                    style={{
                      background: tagColors[ev.tag] || "#E8F0FB",
                      color: "var(--foreground)",
                      fontFamily: "Outfit, sans-serif",
                    }}
                  >
                    {ev.tag}
                  </span>
                </div>
                <h3
                  className="text-base font-medium mb-1 truncate"
                  style={{ fontFamily: "Lora, serif", color: "var(--foreground)" }}
                >
                  {ev.title}
                </h3>
                <p
                  className="text-xs mb-0.5"
                  style={{ color: "var(--muted-foreground)", fontFamily: "Outfit, sans-serif" }}
                >
                  {ev.time}
                </p>
                <p
                  className="text-xs"
                  style={{ color: "var(--muted-foreground)", fontFamily: "Outfit, sans-serif" }}
                >
                  📍 {ev.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: "var(--primary)" }}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(168,114,42,0.6) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(168,114,42,0.4) 0%, transparent 50%)",
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "rgba(168,114,42,0.9)", letterSpacing: "0.2em", fontFamily: "Outfit, sans-serif" }}
            >
              Community
            </p>
            <h2
              className="text-4xl md:text-5xl font-medium leading-tight mb-6"
              style={{ fontFamily: "Lora, serif", color: "#FAF8F3" }}
            >
              You Are Not
              <br />
              <em className="font-normal" style={{ color: "rgba(250,248,243,0.75)" }}>
                Meant to Walk Alone
              </em>
            </h2>
            <p
              className="text-base leading-relaxed mb-8"
              style={{
                color: "rgba(250,248,243,0.65)",
                fontFamily: "Outfit, sans-serif",
                fontWeight: 300,
              }}
            >
              Life is richer when shared. Our small groups, classes, and fellowship gatherings
              create space for real friendship, honest conversation, and mutual support in everyday
              life.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm font-semibold transition-all duration-200 hover:opacity-90"
              style={{ background: "var(--accent)", color: "#FAF8F3", fontFamily: "Outfit, sans-serif" }}
            >
              Find a Small Group
            </a>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=700&h=500&fit=crop&auto=format"
              alt="Group of people stacking hands together in unity"
              className="w-full h-80 md:h-96 object-cover rounded-lg"
              style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="location" className="py-24 md:py-32" style={{ background: "var(--muted)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "var(--accent)", letterSpacing: "0.2em", fontFamily: "Outfit, sans-serif" }}
            >
              Find Us
            </p>
            <h2
              className="text-4xl md:text-5xl font-medium leading-tight mb-6"
              style={{ fontFamily: "Lora, serif", color: "var(--foreground)" }}
            >
              We'd Love to
              <br />See You Here
            </h2>
            <div className="w-12 h-px mb-8" style={{ background: "var(--accent)" }} />
            <div className="space-y-6">
              {[
                {
                  icon: "📍",
                  title: "Address",
                  lines: ["114 Covenant Way", "Maplewood, CA 94025"],
                },
                {
                  icon: "🕐",
                  title: "Service Times",
                  lines: [
                    "Sunday: 9:00 AM & 11:00 AM",
                    "Wednesday: 7:00 PM (Prayer)",
                  ],
                },
                {
                  icon: "🚗",
                  title: "Parking",
                  lines: [
                    "Free parking in the main lot off Oak Street",
                    "Overflow parking at Maplewood Park",
                  ],
                },
                {
                  icon: "♿",
                  title: "Accessibility",
                  lines: [
                    "Fully accessible building",
                    "Hearing loop system available",
                  ],
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span className="text-lg mt-0.5">{item.icon}</span>
                  <div>
                    <p
                      className="text-sm font-medium mb-1"
                      style={{ fontFamily: "Lora, serif", color: "var(--foreground)" }}
                    >
                      {item.title}
                    </p>
                    {item.lines.map((l) => (
                      <p
                        key={l}
                        className="text-sm"
                        style={{ color: "var(--muted-foreground)", fontFamily: "Outfit, sans-serif", fontWeight: 300 }}
                      >
                        {l}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded text-sm font-semibold border transition-all duration-200 hover:opacity-80"
              style={{
                borderColor: "var(--primary)",
                color: "var(--primary)",
                fontFamily: "Outfit, sans-serif",
              }}
            >
              Get Directions →
            </a>
          </div>
          <div
            className="rounded-lg overflow-hidden"
            style={{ boxShadow: "0 4px 24px rgba(26,18,8,0.10)", height: "480px" }}
          >
            <iframe
              title="Grace Covenant Church Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.6392491063296!2d-122.08385208468246!3d37.38605397983128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb7495bec0189%3A0x7c17d44a466baf9b!2sMountain%20View%2C%20CA!5e0!3m2!1sen!2sus!4v1629900000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  const inputStyle = {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    color: "var(--foreground)",
    fontFamily: "Outfit, sans-serif",
    fontSize: "0.875rem",
    padding: "0.75rem 1rem",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" className="py-24 md:py-32" style={{ background: "var(--background)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "var(--accent)", letterSpacing: "0.2em", fontFamily: "Outfit, sans-serif" }}
            >
              Get in Touch
            </p>
            <h2
              className="text-4xl md:text-5xl font-medium leading-tight mb-6"
              style={{ fontFamily: "Lora, serif", color: "var(--foreground)" }}
            >
              We'd Love to
              <br />Hear from You
            </h2>
            <div className="w-12 h-px mb-8" style={{ background: "var(--accent)" }} />
            <p
              className="text-base leading-relaxed mb-10"
              style={{ color: "var(--muted-foreground)", fontFamily: "Outfit, sans-serif", fontWeight: 300 }}
            >
              Whether you're planning your first visit, have questions about our ministries, or simply
              want someone to pray with you — our team is here and we're glad to connect.
            </p>
            <div className="space-y-5">
              {[
                { icon: "✉️", label: "Email", value: "hello@gracecovenantchurch.org" },
                { icon: "📞", label: "Phone", value: "(650) 555-0194" },
                { icon: "🕐", label: "Office Hours", value: "Mon–Fri, 9:00 AM – 5:00 PM" },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <span className="text-xl">{c.icon}</span>
                  <div>
                    <p
                      className="text-xs text-muted-foreground"
                      style={{ fontFamily: "Outfit, sans-serif", color: "var(--muted-foreground)" }}
                    >
                      {c.label}
                    </p>
                    <p
                      className="text-sm font-medium"
                      style={{ fontFamily: "Outfit, sans-serif", color: "var(--foreground)" }}
                    >
                      {c.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            className="rounded-lg p-8 border"
            style={{
              background: "var(--card)",
              borderColor: "var(--border)",
              boxShadow: "0 4px 24px rgba(26,18,8,0.06)",
            }}
          >
            {sent ? (
              <div className="text-center py-12">
                <div
                  className="text-4xl mb-4"
                  style={{ fontFamily: "Lora, serif", color: "var(--primary)" }}
                >
                  ✦
                </div>
                <h3
                  className="text-2xl font-medium mb-3"
                  style={{ fontFamily: "Lora, serif", color: "var(--foreground)" }}
                >
                  Message Received
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--muted-foreground)", fontFamily: "Outfit, sans-serif", fontWeight: 300 }}
                >
                  Thank you for reaching out. Someone from our team will be in touch with you
                  within one business day.
                </p>
                <button
                  className="mt-6 text-sm font-medium underline"
                  style={{ color: "var(--primary)", fontFamily: "Outfit, sans-serif" }}
                  onClick={() => setSent(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3
                  className="text-xl font-medium mb-6"
                  style={{ fontFamily: "Lora, serif", color: "var(--foreground)" }}
                >
                  Plan a Visit or Say Hello
                </h3>
                <div className="grid grid-cols-1 gap-5">
                  <div>
                    <label
                      className="block text-xs mb-1.5 font-medium"
                      style={{ fontFamily: "Outfit, sans-serif", color: "var(--muted-foreground)" }}
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Sarah Johnson"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--primary)")}
                      onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--border)")}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-xs mb-1.5 font-medium"
                      style={{ fontFamily: "Outfit, sans-serif", color: "var(--muted-foreground)" }}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="sarah@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--primary)")}
                      onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--border)")}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-xs mb-1.5 font-medium"
                      style={{ fontFamily: "Outfit, sans-serif", color: "var(--muted-foreground)" }}
                    >
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="I'd love to learn more about visiting on Sunday..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      style={{ ...inputStyle, resize: "vertical" }}
                      onFocus={(e) => ((e.target as HTMLTextAreaElement).style.borderColor = "var(--primary)")}
                      onBlur={(e) => ((e.target as HTMLTextAreaElement).style.borderColor = "var(--border)")}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded text-sm font-semibold transition-all duration-200 hover:opacity-90"
                  style={{ background: "var(--primary)", color: "var(--primary-foreground)", fontFamily: "Outfit, sans-serif" }}
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const socials = [
    { label: "Facebook", href: "#", icon: "f" },
    { label: "Instagram", href: "#", icon: "in" },
    { label: "YouTube", href: "#", icon: "▶" },
    { label: "Spotify", href: "#", icon: "♫" },
  ];

  return (
    <footer
      style={{ background: "var(--foreground)", color: "rgba(250,248,243,0.7)" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b" style={{ borderColor: "rgba(250,248,243,0.1)" }}>
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 rounded flex items-center justify-center text-white text-sm font-bold"
                style={{ background: "var(--primary)", fontFamily: "Lora, serif" }}
              >
                ✝
              </div>
              <div>
                <div
                  className="text-base font-semibold"
                  style={{ fontFamily: "Lora, serif", color: "#FAF8F3" }}
                >
                  Grace Covenant Church
                </div>
                <div
                  className="text-xs tracking-widest uppercase"
                  style={{ color: "rgba(250,248,243,0.45)", letterSpacing: "0.15em" }}
                >
                  Maplewood, CA
                </div>
              </div>
            </div>
            <p
              className="text-sm leading-relaxed max-w-sm"
              style={{ fontFamily: "Outfit, sans-serif", fontWeight: 300, color: "rgba(250,248,243,0.5)" }}
            >
              A community where faith is alive, love is genuine, and every person matters.
              You are always welcome here.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded flex items-center justify-center text-xs font-bold transition-all duration-200 hover:opacity-90"
                  style={{
                    background: "rgba(250,248,243,0.08)",
                    color: "rgba(250,248,243,0.7)",
                    border: "1px solid rgba(250,248,243,0.12)",
                    fontFamily: "Outfit, sans-serif",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "var(--accent)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--accent)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "#FAF8F3";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "rgba(250,248,243,0.08)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(250,248,243,0.12)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "rgba(250,248,243,0.7)";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-5 font-medium"
              style={{ color: "rgba(250,248,243,0.35)", letterSpacing: "0.18em", fontFamily: "Outfit, sans-serif" }}
            >
              Quick Links
            </p>
            <div className="flex flex-col gap-3">
              {["About Us", "Ministries", "Events", "Sermons Online", "Give", "Prayer Request"].map(
                (link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-sm transition-colors duration-200 hover:text-white"
                    style={{ fontFamily: "Outfit, sans-serif", fontWeight: 300, color: "rgba(250,248,243,0.55)" }}
                  >
                    {link}
                  </a>
                )
              )}
            </div>
          </div>
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-5 font-medium"
              style={{ color: "rgba(250,248,243,0.35)", letterSpacing: "0.18em", fontFamily: "Outfit, sans-serif" }}
            >
              Service Times
            </p>
            <div className="space-y-3 text-sm" style={{ fontFamily: "Outfit, sans-serif", fontWeight: 300, color: "rgba(250,248,243,0.55)" }}>
              <p>
                <span style={{ color: "rgba(250,248,243,0.85)" }}>Sunday</span>
                <br />9:00 AM & 11:00 AM
              </p>
              <p>
                <span style={{ color: "rgba(250,248,243,0.85)" }}>Wednesday</span>
                <br />7:00 PM Prayer
              </p>
              <p>
                <span style={{ color: "rgba(250,248,243,0.85)" }}>Office</span>
                <br />Mon–Fri, 9 AM – 5 PM
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-4">
          <p
            className="text-xs"
            style={{ fontFamily: "Outfit, sans-serif", color: "rgba(250,248,243,0.3)" }}
          >
            © 2026 Grace Covenant Church. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Accessibility"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-xs transition-colors duration-200 hover:opacity-60"
                style={{ fontFamily: "Outfit, sans-serif", color: "rgba(250,248,243,0.3)" }}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <Navbar />
      <Hero />
      <ServiceBanner />
      <About />
      <Ministries />
      <Events />
      <Community />
      <Location />
      <Contact />
      <Footer />
    </div>
  );
}
