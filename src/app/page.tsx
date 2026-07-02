const AMAZON_URL = "https://www.amazon.com/dp/PLACEHOLDER";
const INSTAGRAM_URL = "https://instagram.com/wondermindsjunior";

function IconSubjects() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#301C59" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

function IconGlobe() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#301C59" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function IconGrowth() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#301C59" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );
}

function FeatureRow({
  bg,
  icon,
  title,
  description,
}: {
  bg: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-5 items-start">
      <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center flex-shrink-0`}>
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-black text-wm-purple mb-1.5">{title}</h3>
        <p className="text-[15px] text-wm-purple/60 leading-relaxed font-semibold">{description}</p>
      </div>
    </div>
  );
}

function ReviewCard({
  initial,
  avatarBg,
  name,
  location,
  quote,
}: {
  initial: string;
  avatarBg: string;
  name: string;
  location: string;
  quote: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-7 flex flex-col gap-3.5 shadow-[0_2px_16px_rgba(48,28,89,0.06)]">
      <div className="flex items-center gap-3">
        <div className={`w-11 h-11 rounded-full ${avatarBg} flex items-center justify-center flex-shrink-0`}>
          <span className="text-lg font-black text-white">{initial}</span>
        </div>
        <div>
          <p className="text-[15px] font-black text-wm-purple">{name}</p>
          <p className="text-xs text-wm-purple/40 font-semibold mt-0.5">{location} · Verified purchase</p>
        </div>
      </div>
      <div className="text-wm-orange text-[15px] font-extrabold tracking-wide">★★★★★</div>
      <p className="text-[15px] text-wm-purple/70 leading-relaxed font-semibold">&ldquo;{quote}&rdquo;</p>
    </div>
  );
}

const trustStats = [
  { value: "62", label: "Pages" },
  { value: "60+", label: "Activities" },
  { value: "8", label: "Subjects" },
  { value: "Ages 5–8", label: "Perfect for" },
  { value: "Zero", label: "Screens needed" },
];

const worksheets = [
  { src: "/images/worksheets/01_africa_safari_coloring.jpg", tag: "World Geography", tagBg: "#301C59", label: "Africa Safari Coloring" },
  { src: "/images/worksheets/03_summer_bingo.jpg", tag: "Summer Fun", tagBg: "#D4860A", label: "Summer Scavenger Hunt" },
  { src: "/images/worksheets/04_spot_the_difference.jpg", tag: "Critical Thinking", tagBg: "#1A9BBF", label: "Spot the Difference" },
  { src: "/images/worksheets/05_rainbow_water_experiment.jpg", tag: "Little Scientists", tagBg: "#0F8A7E", label: "DIY Science Lab" },
  { src: "/images/worksheets/06_reading_tracker.jpg", tag: "Reading & Literacy", tagBg: "#2A6E3F", label: "Summer Reading Tracker" },
  { src: "/images/worksheets/07_vision_board.jpg", tag: "Big Dreams", tagBg: "#A0259A", label: "My Vision Board" },
];

const reviews = [
  {
    initial: "A",
    avatarBg: "bg-[#A0259A]",
    name: "Adaeze O.",
    location: "Lagos, Nigeria",
    quote: "My daughter begs to do her workbook every morning before school. She started talking about saving money and even asked if we could start a business together!",
  },
  {
    initial: "K",
    avatarBg: "bg-[#0F8A7E]",
    name: "Kemi A.",
    location: "Abuja, Nigeria",
    quote: "We took it on holiday and it was a lifesaver. No screens, no drama. Just my son learning about the world and absolutely loving every minute.",
  },
  {
    initial: "E",
    avatarBg: "bg-[#1A9BBF]",
    name: "Emeka P.",
    location: "London, UK",
    quote: "My 6-year-old has become obsessed with science experiments since we got this. The Little Scientists section is pure gold! He asks to do more every day.",
  },
];

const faqs = [
  {
    q: "What age is this best suited for?",
    a: "Designed for ages 5–8, but many 4-year-olds with parental support and advanced 9-year-olds enjoy it too.",
  },
  {
    q: "Can more than one child use it?",
    a: "It's a write-in workbook, so it's designed for one child. For siblings, order one each or photocopy your favourite pages.",
  },
  {
    q: "Does it need any special materials?",
    a: "Just a pencil or crayons. No scissors, glue, Wi-Fi, or screens required.",
  },
  {
    q: "Is it suitable for children who struggle with reading?",
    a: "Yes. Many activities are visual. Colouring, drawing, matching, and puzzles so pre-readers and developing readers can fully participate.",
  },
  {
    q: "When will it arrive?",
    a: "Orders ship via Amazon. Standard and Prime delivery options apply based on your location.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col overflow-x-hidden font-[var(--font-nunito)]">

      {/* ── ANNOUNCEMENT BAR ── */}
      <div className="bg-wm-orange text-wm-purple text-sm font-bold text-center py-2.5 px-6">
        ☀️ Summer break is here! The perfect time for 60+ screen-free adventures.{" "}
        <a href="#get" className="underline underline-offset-4 font-black">
          Order on Amazon →
        </a>
      </div>

      {/* ── NAV ── */}
      <nav className="bg-wm-purple sticky top-0 z-50 px-8 md:px-12 py-4 flex items-center justify-between shadow-[0_2px_24px_rgba(0,0,0,0.22)]">
        <span className="text-wm-cream font-black text-lg tracking-tight">✦ Wonder Minds Junior</span>
        <div className="flex items-center gap-5">
          <span className="hidden md:block text-wm-cream/45 text-sm font-bold">62 pages · Ages 5–8</span>
          <a
            href="#get"
            className="bg-wm-orange text-wm-purple font-black text-sm px-[22px] py-2.5 rounded-full hover:brightness-90 transition-all"
          >
            Get on Amazon
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="bg-wm-purple min-h-[90vh] flex items-center px-8 md:px-12 py-24">
        <div className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row items-center gap-14 lg:gap-[72px]">
          {/* Copy */}
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-extrabold text-wm-orange/75 tracking-[0.14em] uppercase mb-[22px]">
              Summer 2026 · Ages 5–8
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-[68px] font-black text-wm-cream leading-[1.05] tracking-tight mb-6">
              The screen-free<br />summer workbook<br />
              <span className="text-wm-orange">kids actually want.</span>
            </h1>
            <p className="text-lg text-wm-cream/60 leading-[1.75] max-w-[430px] font-semibold mb-9">
              62 pages across geography, science, creativity, leadership and financial literacy. No Wi-Fi. No charger. Just a pencil and an eager mind.
            </p>

            <div className="inline-flex items-center bg-white/[0.07] rounded-2xl px-6 py-[18px] mb-9">
              <div>
                <p className="text-[30px] font-black text-wm-cream leading-none">$14.99</p>
                <p className="text-xs text-wm-cream/45 font-semibold mt-[3px]">Free delivery with Prime</p>
              </div>
            </div>

            <div className="flex gap-3.5 items-center flex-wrap">
              <a
                href="#get"
                className="bg-wm-orange text-wm-purple font-black text-[17px] px-[38px] py-4 rounded-full shadow-[0_8px_28px_rgba(245,164,0,0.36)] hover:brightness-90 transition-all"
              >
                Get on Amazon →
              </a>
              <a
                href="#inside"
                className="border-2 border-wm-cream/30 text-wm-cream font-bold text-base px-[30px] py-[15px] rounded-full hover:border-wm-cream/65 transition-colors"
              >
                See inside ↓
              </a>
            </div>
          </div>

          {/* Hero image */}
          <div className="flex-1 flex justify-center">
            <img
              src="/images/kids/summer_light__gro.png"
              alt="Children celebrating with the Wonder Minds Junior workbook"
              className="w-full max-w-[500px] rounded-[32px] object-cover shadow-[0_40px_80px_rgba(0,0,0,0.45)]"
              style={{ aspectRatio: "500 / 560", objectPosition: "center top" }}
            />
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <div className="bg-wm-beige border-b border-wm-purple/[0.07]">
        <div className="max-w-6xl mx-auto px-8 md:px-12 py-7 flex justify-center items-center gap-10 md:gap-[52px] flex-wrap">
          {trustStats.map((s, i) => (
            <div key={s.label} className="flex items-center gap-10 md:gap-[52px]">
              {i > 0 && <div className="w-px h-8 bg-wm-purple/10" />}
              <div className="text-center">
                <div className="text-2xl md:text-[26px] font-black text-wm-purple tracking-tight">{s.value}</div>
                <div className="text-[11px] text-wm-purple/40 font-bold uppercase tracking-wider mt-[3px]">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── WHAT'S INSIDE — orange ── */}
      <section id="inside" className="bg-wm-orange py-20 px-8 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-[52px]">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-3.5">
              A real look inside the book.
            </h2>
            <p className="text-lg text-white/72 max-w-[460px] mx-auto leading-relaxed font-semibold">
              62 pages of carefully crafted activities — here&apos;s exactly what your child will explore.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-[18px]">
            {worksheets.map((w) => (
              <div
                key={w.src}
                className="bg-white rounded-[20px] overflow-hidden shadow-[0_8px_32px_rgba(48,28,89,0.18)] flex flex-col hover:-translate-y-1 hover:shadow-[0_20px_52px_rgba(48,28,89,0.26)] transition-all duration-200"
              >
                <img
                  src={w.src}
                  alt={w.label}
                  className="w-full object-cover object-top"
                  style={{ aspectRatio: "3/4" }}
                />
                <div className="p-3 md:p-4 flex items-center gap-2 md:gap-2.5 border-t border-black/[0.06]">
                  <span
                    className="text-white text-[10px] md:text-[11px] font-extrabold px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0"
                    style={{ backgroundColor: w.tagBg, letterSpacing: "0.03em" }}
                  >
                    {w.tag}
                  </span>
                  <span className="text-wm-purple/60 text-xs md:text-sm font-bold truncate">
                    {w.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-9">
            <p className="text-white/62 text-sm font-bold">
              Plus 54 more pages of activities, puzzles, and adventures.
            </p>
            <a
              href="#get"
              className="bg-wm-purple text-wm-cream font-black text-base px-8 py-3.5 rounded-full hover:bg-[#4a2e8a] transition-colors"
            >
              Get the workbook →
            </a>
          </div>
        </div>
      </section>

      {/* ── FEATURES — real family life ── */}
      <section id="about" className="bg-wm-beige py-24 px-8 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-20 items-center">
          <div className="flex-1 min-w-0">
            <h2 className="text-4xl md:text-[42px] font-black text-wm-purple leading-[1.1] tracking-tight mb-3.5">
              Designed for real family life.
            </h2>
            <p className="text-lg text-wm-purple/50 leading-[1.75] font-semibold mb-12 max-w-sm">
              10–15 minutes a day. No setup. No prep. Just open a page and begin.
            </p>

            <div className="flex flex-col gap-9">
              <FeatureRow
                bg="bg-wm-blue"
                icon={<IconSubjects />}
                title="8 subjects, one book"
                description="Geography, STEM, reading, creativity, critical thinking, kindness, leadership, and financial literacy. All in 62 pages."
              />
              <FeatureRow
                bg="bg-wm-orange/[0.18]"
                icon={<IconGlobe />}
                title="Works anywhere in the world"
                description="No Wi-Fi. No charger. Take it on holiday, to grandma's, or use it on a slow afternoon at home."
              />
              <FeatureRow
                bg="bg-[#C040A8]/[0.14]"
                icon={<IconGrowth />}
                title="Real growth, short sessions"
                description="Each activity is self-contained and rewarding. Celebrate effort, not perfection and watch confidence build all summer."
              />
            </div>
          </div>

          <div className="flex-1 w-full">
            <img
              src="/images/kids/backyard_or_park_.png"
              alt="Two boys doing the workbook outdoors"
              className="w-full max-w-[520px] mx-auto rounded-[28px] object-cover shadow-[0_24px_64px_rgba(48,28,89,0.14)]"
              style={{ aspectRatio: "1 / 1" }}
            />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS — beige ── */}
      <section className="bg-wm-beige py-24 px-8 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-[52px]">
            <p className="text-[28px] font-black text-wm-purple tracking-tight mb-1.5">★★★★★ 4.8</p>
            <p className="text-sm text-wm-purple/40 font-bold">142 verified reviews from real families</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {reviews.map((r) => (
              <ReviewCard key={r.name} {...r} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ — white ── */}
      <section className="bg-white py-24 px-8 md:px-12">
        <div className="max-w-[700px] mx-auto">
          <h2 className="text-4xl md:text-[38px] font-black text-wm-purple text-center tracking-tight mb-14">
            Common questions
          </h2>
          <div>
            {faqs.map((item, i) => (
              <div
                key={item.q}
                className={`py-6 border-b border-wm-purple/[0.08] ${i === 0 ? "border-t" : ""}`}
              >
                <p className="text-[17px] font-black text-wm-purple mb-2">{item.q}</p>
                <p className="text-[15px] text-wm-purple/60 leading-[1.75] font-semibold">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA — purple ── */}
      <section id="get" className="bg-wm-purple py-24 px-8 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-20 items-center">
          <div className="flex-1 w-full">
            <img
              src="/images/kids/african_american.png"
              alt="Mother and daughter enjoying the Wonder Minds Junior workbook together"
              className="w-full rounded-[28px] object-cover shadow-[0_32px_72px_rgba(0,0,0,0.42)]"
              style={{ aspectRatio: "1 / 1" }}
            />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-extrabold text-wm-orange/70 tracking-[0.14em] uppercase mb-5">
              Available now on Amazon
            </p>
            <h2 className="text-4xl md:text-[46px] font-black text-wm-cream leading-[1.1] tracking-tight mb-5">
              Give them a summer they&apos;ll remember.
            </h2>
            <p className="text-lg text-wm-cream/55 leading-[1.75] font-semibold mb-9">
              Perfect for school holidays, long trips, and slow Saturday mornings. 62 pages of wonder. No screen required.
            </p>

            <div className="mb-7">
              <p className="text-4xl font-black text-wm-cream leading-none">$14.99</p>
              <p className="text-[13px] text-wm-cream/35 font-semibold mt-[5px]">Free delivery with Amazon Prime</p>
            </div>

            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-wm-orange text-wm-purple font-black text-lg px-11 py-[18px] rounded-full shadow-[0_8px_32px_rgba(245,164,0,0.38)] hover:brightness-90 transition-all mb-5"
            >
              Order on Amazon →
            </a>

            <div className="flex gap-5 flex-wrap">
              <span className="text-xs text-wm-cream/35 font-bold">✓ Secure checkout</span>
              <span className="text-xs text-wm-cream/35 font-bold">✓ A-to-Z Buyer Protection</span>
              <span className="text-xs text-wm-cream/35 font-bold">✓ Easy returns</span>
            </div>

            <p className="text-[13px] text-wm-cream/25 font-semibold mt-6">
              Questions? hello@wondermindsjunior.com
            </p>
          </div>
        </div>
      </section>

      {/* ── FOOTER — minimal ── */}
      <footer className="bg-[#1E1038] py-9 px-8 md:px-12">
        <div className="max-w-6xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <span className="text-wm-cream/75 font-black text-base">✦ Wonder Minds Junior</span>
          <div className="flex gap-7 flex-wrap">
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-wm-cream/40 text-[13px] font-semibold hover:text-wm-cream/70 transition-colors"
            >
              Buy on Amazon
            </a>
            <a
              href="mailto:hello@wondermindsjunior.com"
              className="text-wm-cream/40 text-[13px] font-semibold hover:text-wm-cream/70 transition-colors"
            >
              Contact
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-wm-cream/40 text-[13px] font-semibold hover:text-wm-cream/70 transition-colors"
            >
              Instagram
            </a>
          </div>
          <p className="text-wm-cream/20 text-xs font-semibold">© 2026 Wonder Minds Junior</p>
        </div>
      </footer>
    </div>
  );
}
