import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * Home.jsx
 * - Uses your Navbar links: #home #about #books
 * - Adds: Why Choose Us, Testimonials (animated), Features, CTA
 * - No external libs needed (pure React + Tailwind)
 */

const Home = ({ openLogin, openSignup }) => {
  // ----------------------------
  // Testimonials data
  // ----------------------------
  const testimonials = useMemo(
    () => [
      {
        name: "Ayaan",
        role: "Student",
        quote:
          "BookVerse made my reading habit consistent. The UI is clean and the community is active.",
        avatar: "https://i.pravatar.cc/120?img=32",
      },
      {
        name: "Salma",
        role: "Book Lover",
        quote:
          "I discover new books every week. The experience feels premium and smooth on mobile too.",
        avatar: "https://i.pravatar.cc/120?img=47",
      },
      {
        name: "Hassan",
        role: "Club Organizer",
        quote:
          "Discussions are organized and fun. It's easy to bring readers together and keep engagement high.",
        avatar: "https://i.pravatar.cc/120?img=12",
      },
      {
        name: "Maryan",
        role: "Reader",
        quote:
          "I love how fast it is. Everything I need is in one place — books, progress, and community.",
        avatar: "https://i.pravatar.cc/120?img=5",
      },
    ],
    []
  );

  // ----------------------------
  // Simple reveal-on-scroll (IntersectionObserver)
  // ----------------------------
  const [revealed, setRevealed] = useState({});
  const sectionIds = useMemo(
    () => ["about", "why", "books", "testimonials", "cta"],
    []
  );
  const refs = useRef({});

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const id = en.target.getAttribute("data-reveal-id");
            if (id) setRevealed((p) => ({ ...p, [id]: true }));
          }
        });
      },
      { threshold: 0.15 }
    );

    sectionIds.forEach((id) => {
      const el = refs.current[id];
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, [sectionIds]);

  const revealCls = (id) =>
    revealed[id]
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-6";

  // ----------------------------
  // Auto-rotating testimonial
  // ----------------------------
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActiveTestimonial((p) => (p + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(t);
  }, [testimonials.length]);

  const t = testimonials[activeTestimonial];

  return (
    <div className="pt-24 bg-white overflow-x-hidden">
      {/* ================= HERO / HOME ================= */}
      <section id="home" className="relative">
        {/* soft background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-60 animate-float" />
          <div className="absolute top-24 -right-24 w-80 h-80 bg-blue-200 rounded-full blur-3xl opacity-60 animate-floatDelay" />
          <div className="absolute bottom-0 left-1/3 w-96 h-40 bg-indigo-100 blur-3xl opacity-50" />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="animate-in">
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold border border-indigo-100">
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
              Read • Track • Discuss
            </div>

            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Discover Books. <br />
              Join Readers. <br />
              <span className="text-indigo-600">Grow Your Mind.</span>
            </h1>

            <p className="mt-5 text-gray-600 text-lg leading-relaxed">
              BookVerse is your digital home for reading, discussions, and
              discovering amazing books. Clean UI, fast experience, and a
              community that keeps you motivated.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={openLogin}
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-500 text-white rounded-xl font-semibold shadow hover:opacity-90 transition"
              >
                Login
              </button>
              <button
                onClick={openSignup}
                className="px-6 py-3 border border-gray-300 rounded-xl font-semibold hover:bg-gray-50 transition"
              >
                Sign Up
              </button>

              <a
                href="#books"
                className="px-6 py-3 rounded-xl font-semibold bg-white/70 backdrop-blur border border-gray-200 hover:bg-white transition"
              >
                Explore Books →
              </a>
            </div>

            {/* mini stats */}
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl p-4 shadow-sm">
                <p className="text-2xl font-extrabold text-gray-900">5k+</p>
                <p className="text-xs text-gray-500 mt-1">Readers</p>
              </div>
              <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl p-4 shadow-sm">
                <p className="text-2xl font-extrabold text-gray-900">1k+</p>
                <p className="text-xs text-gray-500 mt-1">Books</p>
              </div>
              <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl p-4 shadow-sm">
                <p className="text-2xl font-extrabold text-gray-900">200+</p>
                <p className="text-xs text-gray-500 mt-1">Clubs</p>
              </div>
            </div>
          </div>

          {/* Hero Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">

              <img
                src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=70"
                alt="Books"
                className="rounded-3xl shadow-xl object-cover h-64 w-full animate-tilt"
              />
              <img
                src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=70"
                alt="Reading"
                className="rounded-3xl shadow-xl object-cover h-64 w-full mt-10 animate-tiltDelay"
              />


            </div>

            {/* floating badge */}
            <div className="absolute -bottom-6 -left-4 bg-white/90 backdrop-blur border border-gray-200 rounded-2xl shadow-lg p-4 w-64 animate-floatSmall">
              <p className="text-sm font-bold text-gray-900">
                ✅ Personalized reading experience
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Track books, save favorites, and join clubs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section
        id="about"
        ref={(el) => (refs.current.about = el)}
        data-reveal-id="about"
        className="bg-gray-50 py-20"
      >
        <div
          className={`max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center transition-all duration-700 ${revealCls(
            "about"
          )}`}
        >
     {/* Image */}
<div className="relative w-full max-w-[1200px] mx-auto">
  <img
    src="https://i.pinimg.com/736x/29/1c/0b/291c0b2e48c4a6b69562c1142bcdfbe4.jpg"
    alt="Community"
    className="rounded-3xl shadow-lg w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover"
  />
  <div className="absolute -bottom-5 -right-5 bg-gradient-to-r from-indigo-600 to-purple-500 text-white rounded-2xl px-4 py-3 shadow-xl">
    <p className="text-sm font-bold">Community-first</p>
    <p className="text-xs opacity-90">Readers helping readers</p>
  </div>
</div>




          {/* Text */}
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              About BookVerse
            </h2>
            <p className="mt-4 text-gray-600 text-lg leading-relaxed">
              BookVerse is a community-driven platform where readers can track
              their books, join discussions, and explore new titles. We keep
              everything simple: clean design, quick actions, and a smooth
              reading flow.
            </p>

            <div className="mt-7 grid sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow transition">
                <p className="font-bold text-gray-900">📚 Smart Library</p>
                <p className="text-sm text-gray-500 mt-1">
                  Save favorites, find books fast, and keep your shelves tidy.
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow transition">
                <p className="font-bold text-gray-900">💬 Discussions</p>
                <p className="text-sm text-gray-500 mt-1">
                  Join clubs and talk about books with people who love reading.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

     {/* ================= WHY CHOOSE US ================= */}
<section
  id="why"
  ref={(el) => (refs.current.why = el)}
  data-reveal-id="why"
  className="py-20 bg-gray-50"
>
  <div
    className={`max-w-7xl mx-auto px-6 transition-all duration-700 ${revealCls(
      "why"
    )}`}
  >
    {/* Heading */}
    <div className="text-center max-w-2xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
        Why choose BookVerse?
      </h2>
      <p className="mt-3 text-gray-600 text-base sm:text-lg">
        We focus on what matters: speed, simplicity, and community.
      </p>
    </div>

    {/* Cards Grid */}
    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        { title: "Fast & Smooth", desc: "Quick actions and clean layout—no confusion.", icon: "⚡" },
        { title: "Beautiful UI", desc: "Modern purple/blue design that feels premium.", icon: "🎨" },
        { title: "Community Driven", desc: "Clubs and discussions that keep you motivated.", icon: "🤝" },
        { title: "Favorites & Progress", desc: "Save books you love and keep reading on track.", icon: "❤️" },
        { title: "Mobile Friendly", desc: "Works great on phones, tablets, and desktop.", icon: "📱" },
        { title: "Secure Login", desc: "Cookie/token support with clean auth flow.", icon: "🔐" },
      ].map((it, idx) => (
        <div
          key={idx}
          className="group bg-white rounded-3xl border border-gray-200 p-6 shadow-md hover:shadow-2xl transition-transform transform hover:-translate-y-2 duration-500"
        >
          {/* Icon */}
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-2xl shadow-inner">
            {it.icon}
          </div>

          {/* Title & Description */}
          <h3 className="mt-5 text-lg sm:text-xl font-extrabold text-gray-900">
            {it.title}
          </h3>
          <p className="mt-2 text-gray-500 text-sm sm:text-base">{it.desc}</p>

          {/* Animated underline */}
          <div className="mt-5 h-1 w-0 group-hover:w-full bg-gradient-to-r from-indigo-600 to-purple-500 rounded-full transition-all duration-500" />
        </div>
      ))}
    </div>
  </div>
</section>


      {/* ================= BOOKS ================= */}
      <section
        id="books"
        ref={(el) => (refs.current.books = el)}
        data-reveal-id="books"
        className="py-20 bg-gray-50"
      >
        <div
          className={`max-w-7xl mx-auto px-6 transition-all duration-700 ${revealCls(
            "books"
          )}`}
        >
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900">
              Popular Books
            </h2>
            <p className="text-gray-600 mt-2">
              A quick look at what readers enjoy on BookVerse.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              {
                img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1200&q=70",
                tag: "Trending",
              },
              {
                img: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1200&q=70",
                tag: "Editor Pick",
              },
              {
                img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=70",
                tag: "New",
              },
            ].map((b, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl shadow hover:shadow-lg transition overflow-hidden group"
              >
                <div className="relative">
                  <img
                    src={b.img}
                    alt="Book"
                    className="h-56 w-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-indigo-700 border border-indigo-100">
                    {b.tag}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-extrabold text-gray-900">
                    Featured Book
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Discover stories that inspire and educate.
                  </p>
                  <a
                    href="#"
                    className="inline-flex mt-4 text-sm font-bold text-indigo-700 hover:text-indigo-900"
                    onClick={(e) => e.preventDefault()}
                  >
                    Learn more →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS (Animated) ================= */}
      <section
        id="testimonials"
        ref={(el) => (refs.current.testimonials = el)}
        data-reveal-id="testimonials"
        className="py-20"
      >
        <div
          className={`max-w-7xl mx-auto px-6 transition-all duration-700 ${revealCls(
            "testimonials"
          )}`}
        >
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold text-gray-900">
              What readers say
            </h2>
            <p className="mt-3 text-gray-600 text-lg">
              Real feedback from BookVerse community.
            </p>
          </div>

          {/* Animated card */}
          <div className="mt-12 grid lg:grid-cols-2 gap-10 items-center">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-500 rounded-3xl p-1 shadow-xl">
              <div className="bg-white rounded-3xl p-7 sm:p-9">
                <div className="flex items-center gap-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-14 h-14 rounded-full object-cover border border-gray-200"
                  />
                  <div>
                    <p className="font-extrabold text-gray-900">{t.name}</p>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                  <div className="ml-auto text-indigo-700 font-extrabold">
                    ★★★★★
                  </div>
                </div>

                <p className="mt-5 text-gray-700 text-lg leading-relaxed animate-fadeSlide">
                  “{t.quote}”
                </p>

                <div className="mt-6 flex gap-2">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveTestimonial(idx)}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === activeTestimonial
                          ? "w-10 bg-indigo-600"
                          : "w-2.5 bg-gray-300 hover:bg-gray-400"
                      }`}
                      aria-label={`Go to testimonial ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Side list */}
            <div className="grid sm:grid-cols-2 gap-4">
              {testimonials.map((it, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveTestimonial(idx)}
                  className={`text-left rounded-3xl border p-5 transition shadow-sm hover:shadow ${
                    idx === activeTestimonial
                      ? "border-indigo-300 bg-indigo-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={it.avatar}
                      alt={it.name}
                      className="w-10 h-10 rounded-full object-cover border border-gray-200"
                    />
                    <div>
                      <p className="font-bold text-gray-900">{it.name}</p>
                      <p className="text-xs text-gray-500">{it.role}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-3 line-clamp-3">
                    “{it.quote}”
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section
        id="cta"
        ref={(el) => (refs.current.cta = el)}
        data-reveal-id="cta"
        className="py-20 bg-gray-50"
      >
        <div
          className={`max-w-7xl mx-auto px-6 transition-all duration-700 ${revealCls(
            "cta"
          )}`}
        >
          <div className="bg-gradient-to-r from-indigo-600 to-purple-500 rounded-3xl p-10 md:p-14 shadow-xl text-white overflow-hidden relative">
            <div className="absolute -top-10 -right-10 w-44 h-44 bg-white/15 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-56 h-56 bg-white/10 rounded-full blur-2xl" />

            <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-extrabold">
                  Ready to start your reading journey?
                </h2>
                <p className="mt-3 text-white/90 text-lg">
                  Join BookVerse today and build a consistent reading habit with
                  a strong community.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 md:justify-end">
                <button
                  onClick={openSignup}
                  className="px-7 py-3 rounded-2xl bg-white text-indigo-700 font-extrabold shadow hover:opacity-95 transition"
                >
                  Create Account
                </button>
                <button
                  onClick={openLogin}
                  className="px-7 py-3 rounded-2xl bg-black/20 border border-white/25 font-extrabold hover:bg-black/30 transition"
                >
                  Login
                </button>
              </div>
            </div>
          </div>

          
        </div>
      </section>

      {/* ================= Tailwind custom animations (inline) ================= */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes floatSmall {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes fadeSlide {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0px); }
        }
        @keyframes tilt {
          0%, 100% { transform: rotate(0deg) translateY(0px); }
          50% { transform: rotate(0.5deg) translateY(-6px); }
        }
        @keyframes in {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-floatDelay { animation: float 7s ease-in-out infinite; }
        .animate-floatSmall { animation: floatSmall 5s ease-in-out infinite; }
        .animate-fadeSlide { animation: fadeSlide 500ms ease-out; }
        .animate-tilt { animation: tilt 7s ease-in-out infinite; }
        .animate-tiltDelay { animation: tilt 8s ease-in-out infinite; }
        .animate-in { animation: in 650ms ease-out both; }
        .animate-inSlow { animation: in 900ms ease-out both; }
      `}</style>
    </div>
  );
};

export default Home;
