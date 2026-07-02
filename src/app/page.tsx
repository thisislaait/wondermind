const AMAZON_URL = "https://www.amazon.com/dp/PLACEHOLDER";
const INSTAGRAM_URL = "https://instagram.com/wondermindsjunior";

function AmazonBadge() {
  return (
    <a
      href={AMAZON_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 bg-[#FF9900] text-[#0F1111] rounded-xl px-6 py-3 cursor-pointer hover:brightness-95 transition-all font-black text-sm shadow-md"
    >
      <span className="text-2xl">📦</span>
      <div>
        <p className="text-[10px] font-semibold opacity-70">Available on</p>
        <p className="text-base font-black">Amazon</p>
      </div>
    </a>
  );
}

function FeatureCard({
  emoji,
  bg,
  title,
  description,
}: {
  emoji: string;
  bg: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div className={`w-24 h-24 rounded-full ${bg} flex items-center justify-center text-5xl`}>
        {emoji}
      </div>
      <h3 className="text-2xl font-extrabold text-wm-purple">{title}</h3>
      <p className="text-wm-purple/65 text-lg leading-relaxed">{description}</p>
    </div>
  );
}

function LearningBadge({ label }: { label: string }) {
  return (
    <div className="bg-white rounded-2xl px-5 py-3 shadow-sm text-wm-purple font-bold text-sm border border-wm-purple/10">
      {label}
    </div>
  );
}

function TestimonialCard({ name, quote }: { name: string; quote: string }) {
  return (
    <div className="bg-white rounded-3xl p-8 flex flex-col gap-4 shadow-sm">
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-wm-orange text-lg">★</span>
        ))}
      </div>
      <p className="text-wm-purple text-base leading-relaxed">&ldquo;{quote}&rdquo;</p>
      <p className="font-extrabold text-wm-purple">{name}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col overflow-x-hidden font-[var(--font-nunito)]">

      {/* ── ANNOUNCEMENT BAR ── */}
      <div className="bg-wm-orange text-wm-purple text-sm font-bold text-center py-2">
        ☀️ Summer break is here — perfect timing for 60+ screen-free adventures.{" "}
        <a href={AMAZON_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          Order on Amazon →
        </a>
      </div>

      {/* ── NAV ── */}
      <nav className="bg-wm-purple sticky top-0 z-50 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <span className="text-wm-cream font-black text-xl tracking-tight">✦ Wonder Minds Junior</span>
          <div className="hidden md:flex gap-6 text-wm-cream/70 text-sm font-bold">
            <a href="#about" className="hover:text-wm-cream transition-colors">For Parents</a>
            <a href="#inside" className="hover:text-wm-cream transition-colors">What&apos;s Inside</a>
            <a href="#learning" className="hover:text-wm-cream transition-colors">Learning Areas</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:block text-[#cbbfff] text-sm font-bold">62 pages · Ages 5–8</span>
          <a
            href="#get"
            className="bg-wm-orange text-wm-purple font-black text-sm px-5 py-2.5 rounded-full hover:brightness-90 transition-all"
          >
            Get on Amazon
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="bg-wm-purple min-h-[90vh] flex items-center px-8 md:px-16 lg:px-24 py-20 relative overflow-hidden">
        <div className="absolute top-16 left-8 w-3 h-3 rounded-full bg-wm-orange/50" />
        <div className="absolute top-32 right-24 w-5 h-5 rounded-full bg-wm-pink/40" />
        <div className="absolute bottom-24 left-1/3 w-2 h-2 rounded-full bg-wm-blue/50" />
        <div className="absolute bottom-16 right-12 w-4 h-4 rounded-full bg-wm-orange/30" />

        <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center gap-16">
          {/* Left — copy */}
          <div className="flex-1 flex flex-col gap-8">
            <div className="flex items-center gap-2 bg-wm-orange/20 rounded-full px-4 py-2 w-fit">
              <span className="text-wm-orange text-sm font-bold">📚 Screen-Free Learning That&apos;s Fun!</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-wm-cream leading-[1.1]">
              Big Dreams Start with{" "}
              <em className="not-italic text-wm-orange">Curious Minds!</em>
            </h1>
            <p className="text-wm-cream/70 text-xl leading-relaxed max-w-md">
              The Summer Learning Adventure Workbook for curious kids aged 5–8.
              62 pages. 60+ activities. Zero screens. Pure wonder.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#get"
                className="bg-wm-orange text-wm-purple font-black text-lg px-8 py-4 rounded-full hover:brightness-90 transition-all shadow-xl"
              >
                Shop on Amazon
              </a>
              <a
                href="#inside"
                className="border-2 border-wm-cream/30 text-wm-cream font-bold text-lg px-8 py-4 rounded-full hover:border-wm-cream/70 transition-colors"
              >
                See what&apos;s inside
              </a>
            </div>
            <div className="flex gap-8 pt-2">
              <div>
                <p className="text-wm-cream font-black text-3xl">62</p>
                <p className="text-wm-cream/55 text-sm font-semibold">Pages of fun</p>
              </div>
              <div className="w-px bg-wm-cream/15" />
              <div>
                <p className="text-wm-cream font-black text-3xl">60+</p>
                <p className="text-wm-cream/55 text-sm font-semibold">Activities</p>
              </div>
              <div className="w-px bg-wm-cream/15" />
              <div>
                <p className="text-wm-cream font-black text-3xl">Ages 5–8</p>
                <p className="text-wm-cream/55 text-sm font-semibold">Perfect for</p>
              </div>
            </div>
          </div>

          {/* Right — workbook visual */}
          <div className="flex-1 flex justify-center items-center">
            <div className="relative w-full max-w-md">
              <img
                src="/images/kids/summer_light__gro.png"
                alt="Child enjoying the Wonder Minds Junior summer learning workbook"
                className="rounded-3xl object-cover w-full max-w-md shadow-2xl"
                style={{ aspectRatio: "4 / 5" }}
              />
              <div className="absolute -top-4 -right-4 bg-wm-orange text-white font-black text-xs px-3 py-1.5 rounded-full shadow-lg border-2 border-white">
                NEW 2026
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT'S INSIDE — orange ── */}
      <section id="inside" className="bg-wm-orange py-20 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-white text-center mb-4">
            A real look inside the book.
          </h2>
          <p className="text-white/75 text-xl text-center mb-14 max-w-xl mx-auto font-semibold leading-relaxed">
            62 pages of carefully crafted activities — here&apos;s exactly
            what your child will explore.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
            {[
              { src: "/images/worksheets/01_africa_safari_coloring.jpg", tag: "World Geography", tagBg: "#301C59", label: "Africa Safari Coloring" },
              { src: "/images/worksheets/03_summer_bingo.jpg", tag: "Summer Fun", tagBg: "#D4860A", label: "Summer Scavenger Hunt" },
              { src: "/images/worksheets/04_spot_the_difference.jpg", tag: "Critical Thinking", tagBg: "#1A9BBF", label: "Spot the Difference" },
              { src: "/images/worksheets/05_rainbow_water_experiment.jpg", tag: "Little Scientists", tagBg: "#0F8A7E", label: "DIY Science Lab" },
              { src: "/images/worksheets/06_reading_tracker.jpg", tag: "Reading & Literacy", tagBg: "#2A6E3F", label: "Summer Reading Tracker" },
              { src: "/images/worksheets/07_vision_board.jpg", tag: "Big Dreams", tagBg: "#A0259A", label: "My Vision Board" },
            ].map((w, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg flex flex-col hover:-translate-y-1 transition-transform duration-200">
                <img
                  src={w.src}
                  alt={w.label}
                  className="w-full object-cover object-top"
                  style={{ aspectRatio: "3/4" }}
                />
                <div className="p-3 md:p-4 flex items-center gap-2 md:gap-3 border-t border-black/5 flex-shrink-0">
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

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-10">
            <p className="text-white/70 text-sm font-bold">
              Plus 54 more pages of activities, puzzles, and adventures.
            </p>
            <a
              href="#get"
              className="bg-wm-purple text-wm-cream font-black text-lg px-8 py-4 rounded-full hover:bg-[#4a2e8a] transition-colors"
            >
              Get the workbook →
            </a>
          </div>
        </div>
      </section>

      {/* ── FEATURES — cream ── */}
      <section id="about" className="bg-wm-beige py-24 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-wm-purple text-center mb-4">
            Made for those golden learning moments
          </h2>
          <p className="text-wm-purple/55 text-xl text-center mb-16 max-w-xl mx-auto leading-relaxed">
            10–15 minutes a day is all it takes. Celebrate effort, not perfection — and watch your child bloom.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
            <FeatureCard
              emoji="🏆"
              bg="bg-wm-blue"
              title="Builds Bright Futures"
              description="8 learning areas woven into every page — from reading and STEM to kindness, confidence, and financial literacy."
            />
            <FeatureCard
              emoji="✈️"
              bg="bg-wm-pink/40"
              title="Perfect for Home, Travel & Vacation"
              description="No Wi-Fi, no charger, no screen — just a pencil and a curious mind. Take it anywhere the adventure leads."
            />
            <FeatureCard
              emoji="💡"
              bg="bg-wm-orange/30"
              title="Small Steps, BIG Growth"
              description="Short, powerful daily sessions designed to encourage independent learning and build lasting confidence."
            />
          </div>
        </div>
      </section>

      {/* ── MISSION — deep purple ── */}
      <section className="bg-wm-purple py-24 px-8 md:px-16 lg:px-24 text-center relative overflow-hidden">
        <div className="absolute top-10 left-10 text-[8rem] opacity-10 select-none">🌙</div>
        <div className="absolute bottom-10 right-10 text-[8rem] opacity-10 select-none">✨</div>
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="flex justify-center gap-8 mb-10 text-7xl">
            <span>🌍</span>
            <span>🌟</span>
            <span>🔬</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-wm-cream mb-6 leading-tight">
            Every child has a future worth building.
          </h2>
          <p className="text-wm-cream/65 text-xl mb-6 leading-relaxed">
            Every place has a story. Every animal has a purpose.
            Every child has a future.
          </p>
          <p className="text-wm-cream/50 text-lg mb-10 leading-relaxed italic">
            &ldquo;There are no wrong answers here — your imagination is your superpower!&rdquo;
          </p>
          <a
            href="#get"
            className="inline-block border-2 border-wm-cream/40 text-wm-cream font-bold text-lg px-10 py-4 rounded-full hover:bg-wm-cream/10 transition-colors"
          >
            Start their adventure
          </a>
        </div>
      </section>

      {/* ── TESTIMONIALS — beige ── */}
      <section className="bg-wm-beige py-24 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-wm-purple text-center mb-4">
            Parents are seeing the difference.
          </h2>
          <p className="text-wm-purple/70 text-xl text-center mb-14">
            Real families. Real results.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TestimonialCard
              name="Adaeze O., Lagos"
              quote="My daughter begs to do her workbook every morning before school. She started talking about saving money and even asked if we could start a business together!"
            />
            <TestimonialCard
              name="Kemi A., Abuja"
              quote="We took it on our holiday and it was a lifesaver. No screens, no drama — just my son learning about the world and absolutely loving it."
            />
            <TestimonialCard
              name="Emeka P., London"
              quote="My 6-year-old has become obsessed with science experiments since we got this. The Little Scientists section is pure gold."
            />
          </div>
        </div>
      </section>

      {/* ── LEARNING AREAS — cream ── */}
      <section id="learning" className="bg-wm-beige py-20 px-8 md:px-16 lg:px-24 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-wm-purple mb-4">
            8 learning areas. One brilliant book.
          </h2>
          <p className="text-wm-purple/55 text-xl mb-12 leading-relaxed">
            Developed to build the skills that matter most — at an age when they matter most.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "📖 Reading & Literacy",
              "🔬 STEM Activities",
              "🌍 World Geography",
              "🎨 Creativity",
              "🧠 Critical Thinking",
              "💛 Kindness & Confidence",
              "🌟 Leadership Skills",
              "💰 Financial Literacy",
            ].map((area, i) => (
              <LearningBadge key={i} label={area} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SCREEN-FREE — light blue ── */}
      <section className="bg-wm-blue py-24 px-8 md:px-16 lg:px-24 text-center relative overflow-hidden">
        <div className="absolute left-8 top-1/2 -translate-y-1/2 text-[6rem] opacity-25 select-none">✏️</div>
        <div className="absolute right-16 top-12 text-[5rem] opacity-25 select-none">📚</div>
        <div className="absolute right-8 bottom-8 text-[6rem] opacity-25 select-none">⭐</div>
        <div className="max-w-2xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-wm-purple mb-6 leading-tight">
            Screen-free learning that&apos;s actually fun.
          </h2>
          <p className="text-wm-purple/65 text-xl leading-relaxed">
            No devices. No ads. No distractions.
            Just your child&apos;s imagination, a pencil, and 60+ adventures waiting to happen.
          </p>
        </div>
        <div className="flex justify-center gap-8 mt-14 text-5xl">
          <span>🦁</span>
          <span>🌍</span>
          <span>🔬</span>
          <span>🌟</span>
          <span>☀️</span>
        </div>
      </section>

      {/* ── FAQ — beige ── */}
      <section className="bg-wm-beige py-24 px-8 md:px-16 lg:px-24">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-wm-purple text-center mb-14">
            Common questions
          </h2>
          <div className="flex flex-col">
            {[
              {
                q: "What age is this best suited for?",
                a: "The workbook is designed for ages 5–8, but many 4-year-olds with parental support and advanced 9-year-olds enjoy it too.",
              },
              {
                q: "Can more than one child use the book?",
                a: "It's a write-in workbook, so it's designed for one child. For siblings, we recommend ordering one copy each — or photocopying your favourite pages.",
              },
              {
                q: "Does it need any special materials?",
                a: "Just a pencil or crayons. No scissors, glue, or screens required.",
              },
              {
                q: "Is it suitable for children who struggle with reading?",
                a: "Yes. Many activities are visual — colouring, drawing, matching, and puzzles — so pre-readers and developing readers can fully participate.",
              },
              {
                q: "When will it arrive?",
                a: "Orders ship via Amazon Prime. Standard delivery times apply based on your location.",
              },
            ].map((item, i, arr) => (
              <div
                key={item.q}
                className={`py-6 ${i < arr.length - 1 ? "border-b border-wm-purple/10" : ""}`}
              >
                <p className="font-extrabold text-wm-purple text-lg mb-2">{item.q}</p>
                <p className="text-wm-purple/65 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GET THE BOOK CTA — cream ── */}
      <section id="get" className="bg-wm-beige py-24 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          {/* Left — visual */}
          <div className="flex-1 w-full">
            <img
              src="/images/kids/two_african_american_siblings.png"
              alt="Two siblings enjoying the Wonder Minds Junior workbook together"
              className="rounded-3xl object-cover w-full shadow-xl"
              style={{ aspectRatio: "4 / 3" }}
            />
          </div>
          {/* Right — CTA */}
          <div className="flex-1 flex flex-col gap-8">
            <div className="flex items-center gap-2 bg-wm-orange/20 rounded-full px-4 py-2 w-fit">
              <span className="text-wm-orange text-sm font-bold">🎉 Available now on Amazon</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-wm-purple leading-tight">
              Start your child&apos;s learning adventure today
            </h2>
            <p className="text-wm-purple/65 text-lg leading-relaxed">
              Perfect for school holidays, summer break, long trips, and lazy Saturday mornings.
              Give your child the gift of a curious, growing mind.
            </p>
            <p className="text-wm-purple font-black text-3xl">
              From <strong>$14.99</strong>
            </p>
            <div className="flex flex-wrap gap-4">
              <AmazonBadge />
            </div>
            <div className="flex flex-wrap gap-4 text-wm-purple/50 text-xs font-semibold">
              <span>✓ Secure checkout via Amazon</span>
              <span>✓ A-to-Z Buyer Protection</span>
              <span>✓ Easy returns</span>
            </div>
            <p className="text-wm-purple/40 text-sm font-semibold">
              Questions? Email us at hello@wondermindsjunior.com
            </p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-wm-purple py-16 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <span className="text-wm-cream font-black text-xl tracking-tight block mb-10">
            ✦ Wonder Minds Junior
          </span>
          <div className="flex flex-wrap gap-8 mb-12">
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-wm-cream/70 hover:text-wm-cream text-sm transition-colors font-semibold"
            >
              Buy on Amazon
            </a>
            <a
              href="mailto:hello@wondermindsjunior.com"
              className="text-wm-cream/70 hover:text-wm-cream text-sm transition-colors font-semibold"
            >
              Contact: hello@wondermindsjunior.com
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-wm-cream/70 hover:text-wm-cream text-sm transition-colors font-semibold"
            >
              Instagram
            </a>
          </div>
          <div className="border-t border-wm-cream/10 pt-8">
            <p className="text-wm-cream/35 text-sm font-semibold">
              © 2026 Wonder Minds Junior. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
