import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import { FaArrowRight, FaBars, FaTimes, FaMapMarkerAlt } from "react-icons/fa";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const categoryList = [
  "Biryani",
  "Pizza",
  "Burgers",
  "North Indian thali",
  "Rolls",
  "Chinese",
  "Chai and snacks",
  "Desserts",
];

const steps = [
  {
    title: "Pick a shop nearby",
    text: "Shops are shown by your location and sorted by food category, so you see what is actually close.",
  },
  {
    title: "Choose how to pay",
    text: "Pay online with Razorpay or keep cash ready. Your delivery address is saved for next time.",
  },
  {
    title: "Follow it live",
    text: "See each status change in real time, from the kitchen to the delivery partner to your door.",
  },
];

const roles = [
  {
    label: "Customers",
    title: "Eat well, skip the guesswork",
    points: [
      "Discover shops near you",
      "Browse by food category",
      "Manage saved addresses",
      "Track every order live",
    ],
  },
  {
    label: "Shop owners",
    title: "Run your kitchen online",
    points: [
      "Add your shop and menu items",
      "Upload food photos in seconds",
      "Receive and manage orders",
      "Get paid online or in cash",
    ],
  },
  {
    label: "Delivery partners",
    title: "Pick up, drop off, done",
    points: [
      "See orders assigned to you",
      "Update delivery status in one tap",
      "Customers see your progress live",
      "Clear history of completed drops",
    ],
  },
];

const features = [
  {
    title: "Live delivery tracking",
    text: "Order status updates reach the customer the moment the shop or delivery partner changes it, powered by Socket.IO.",
  },
  {
    title: "Payments that are verified",
    text: "Razorpay online payments are verified on the backend, and cash on delivery works just as smoothly.",
  },
  {
    title: "Shops near you",
    text: "Location-based discovery puts the closest kitchens first, grouped by what you feel like eating.",
  },
  {
    title: "Fast on every screen",
    text: "A responsive React interface with centralized state keeps carts, orders and dashboards in sync on phone or desktop.",
  },
];

const trackSteps = [
  "Order placed",
  "Kitchen is cooking",
  "On the way to you",
  "Delivered",
];

const navLinks = [
  { href: "#how", label: "How it works" },
  { href: "#roles", label: "For everyone" },
  { href: "#features", label: "Features" },
];

/* ------------------------------------------------------------------ */
/* SMALL PIECES                                                        */
/* ------------------------------------------------------------------ */

function MarqueeSet({ hidden = false }) {
  return (
    <div aria-hidden={hidden} className="flex items-center gap-7 pr-7 shrink-0">
      {categoryList.map((name) => (
        <React.Fragment key={name}>
          <span>{name}</span>
          <span className="w-2 h-2 rounded-full bg-[#ff4d2d] shrink-0" />
        </React.Fragment>
      ))}
    </div>
  );
}

function OrderTracker() {
  const [index, setIndex] = useState(2);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % trackSteps.length),
      2400,
    );

    return () => clearInterval(id);
  }, []);

  return (
    <div className="w-full max-w-105 bg-white border border-orange-100 rounded-3xl p-7 shadow-2xl shadow-orange-900/10">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-xl font-extrabold">Your order</h2>
        <span className="bg-[#1b1210] text-white text-xs font-bold px-3 py-1.5 rounded-full">
          {index === trackSteps.length - 1 ? "Delivered" : "Live"}
        </span>
      </div>

      <div className="mt-5 p-4 bg-[#fff9f6] rounded-2xl flex justify-between gap-3">
        <div>
          <p className="font-bold">Paneer Butter Masala</p>
          <p className="text-sm text-gray-500">with 2 butter naan</p>
        </div>
        <p className="font-bold">1 item</p>
      </div>

      <ul className="mt-6 flex flex-col gap-4">
        {trackSteps.map((label, i) => (
          <li key={label} className="flex items-center gap-3.5">
            {i < index && <span className="w-4 h-4 rounded-full bg-[#1b1210]" />}
            {i === index && (
              <span className="w-4 h-4 rounded-full bg-[#ff4d2d] ring-4 ring-[#ff4d2d]/20" />
            )}
            {i > index && (
              <span className="w-3 h-3 mx-0.5 rounded-full border-2 border-gray-400" />
            )}
            <span
              className={
                i === index
                  ? "font-bold"
                  : i > index
                    ? "text-gray-500"
                    : "font-medium"
              }
            >
              {label}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 pt-4 border-t border-dashed border-orange-200 flex justify-between text-sm">
        <span className="text-gray-500">Pay with</span>
        <span className="font-bold">UPI or cash on delivery</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

function LandingPage() {
  const currentCity = useSelector((state) => state.user.currentCity);

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="vingo min-h-screen w-full bg-[#fff9f6] text-[#1b1210] overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600;700&display=swap');

        .vingo { font-family: 'DM Sans', system-ui, sans-serif; scroll-behavior: smooth; }
        .vingo .font-display { font-family: 'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif; letter-spacing: -0.02em; }

        @keyframes vingo-rise {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes vingo-marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        .vingo .rise { opacity: 0; animation: vingo-rise .7s cubic-bezier(.2,.7,.2,1) forwards; }
        .vingo .marquee-track { animation: vingo-marquee 30s linear infinite; }
        .vingo .marquee-wrap:hover .marquee-track { animation-play-state: paused; }

        @media (prefers-reduced-motion: reduce) {
          .vingo .rise { animation: none; opacity: 1; }
          .vingo .marquee-track { animation: none; }
        }
      `}</style>

      {/* ================= NAVBAR ================= */}

      <header
        className={`sticky top-0 z-50 transition-all ${
          scrolled
            ? "bg-[#fff9f6]/90 backdrop-blur-md border-b border-orange-100"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-5 md:px-8 h-18 flex items-center justify-between">
          <Link
            to="/"
            className="font-display text-3xl font-extrabold flex items-center gap-2"
          >
            vingo
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff4d2d] mt-3" />
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-[#ff4d2d] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/signin"
              className="hidden sm:block text-sm font-bold px-4 py-2 hover:text-[#ff4d2d] transition-colors"
            >
              Log in
            </Link>

            <Link
              to="/signup"
              className="bg-[#1b1210] text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-[#ff4d2d] transition-colors"
            >
              Sign up
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="md:hidden w-10 h-10 rounded-full bg-white border border-orange-100 flex items-center justify-center"
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="md:hidden bg-white border-t border-orange-100 px-5 py-4 flex flex-col">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 font-semibold border-b border-orange-50"
              >
                {l.label}
              </a>
            ))}

            <Link
              to="/signin"
              className="py-3 font-semibold text-[#ff4d2d]"
              onClick={() => setMenuOpen(false)}
            >
              Log in
            </Link>
          </div>
        )}
      </header>

      {/* ================= HERO ================= */}

      <section
        id="top"
        className="max-w-6xl mx-auto px-5 md:px-8 pt-10 pb-20 md:pt-14 md:pb-24 flex flex-wrap items-center gap-14"
      >
        <div className="flex-1 basis-[460px] min-w-0">
          <p
            className="rise inline-flex items-center gap-2 bg-white border border-orange-100 rounded-full pl-2 pr-4 py-1.5 text-sm font-semibold"
            style={{ animationDelay: "0ms" }}
          >
            <span className="w-7 h-7 rounded-full bg-[#ff4d2d] text-white flex items-center justify-center text-xs">
              <FaMapMarkerAlt />
            </span>

            {currentCity
              ? `Delivering in ${currentCity}`
              : "Detecting your location..."}
          </p>

          <h1
            className="rise font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.02] mt-6"
            style={{ animationDelay: "100ms" }}
          >
            Order from the shop down the street. Watch it reach your door.
          </h1>

          <p
            className="rise text-gray-500 text-xl leading-8 max-w-lg mt-7"
            style={{ animationDelay: "220ms" }}
          >
            Find kitchens near you, pay online or on delivery, and follow your
            order live until the doorbell rings.
          </p>

          <div
            className="rise flex flex-wrap items-center gap-3.5 mt-9"
            style={{ animationDelay: "340ms" }}
          >
            <Link
              to="/signin"
              className="flex items-center gap-3 bg-[#ff4d2d] text-white px-8 py-4 rounded-full font-bold hover:bg-[#e03a1b] transition-colors"
            >
              Browse shops near me <FaArrowRight />
            </Link>

            <Link
              to="/signup"
              className="border-2 border-[#1b1210] px-7 py-3.5 rounded-full font-bold hover:bg-[#1b1210] hover:text-white transition-colors"
            >
              Sell or deliver with us
            </Link>
          </div>
        </div>

        <div
          className="rise flex-1 basis-[320px] min-w-0 flex justify-center"
          style={{ animationDelay: "260ms" }}
        >
          <OrderTracker />
        </div>
      </section>

      {/* ================= CATEGORY MARQUEE ================= */}

      <div className="marquee-wrap bg-[#1b1210] text-white py-4 overflow-hidden">
        <div className="marquee-track font-display flex w-max text-xl font-semibold whitespace-nowrap">
          <MarqueeSet />
          <MarqueeSet hidden />
        </div>
      </div>

      {/* ================= HOW IT WORKS ================= */}

      <section id="how" className="max-w-6xl mx-auto px-5 md:px-8 pt-24 pb-6">
        <h2 className="font-display max-w-2xl text-4xl md:text-5xl font-extrabold leading-[1.05]">
          Three taps from hungry to happy.
        </h2>

        <div className="mt-14 flex flex-wrap gap-10">
          {steps.map((step, i) => (
            <div key={step.title} className="flex-1 basis-65 min-w-0">
              <p className="font-display text-8xl font-extrabold leading-none text-[#ff4d2d]">
                {i + 1}
              </p>
              <h3 className="font-display mt-3 mb-2 text-2xl font-bold">
                {step.title}
              </h3>
              <p className="text-gray-500">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ROLES ================= */}

      <section id="roles" className="bg-[#1b1210] text-white mt-24 py-24">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <h2 className="font-display max-w-3xl text-4xl md:text-5xl font-extrabold leading-[1.05]">
            One platform, a dashboard for everyone in the loop.
          </h2>

          <div className="mt-14 flex flex-wrap gap-6">
            {roles.map((role) => (
              <div
                key={role.label}
                className="flex-1 basis-70 min-w-0 border border-white/20 rounded-2xl p-8"
              >
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#ff7a5f]">
                  {role.label}
                </p>
                <h3 className="font-display mt-3 mb-4 text-2xl font-bold">
                  {role.title}
                </h3>
                <ul className="flex flex-col gap-2.5 text-white/75">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}

      <section
        id="features"
        className="max-w-6xl mx-auto px-5 md:px-8 pt-24 pb-6"
      >
        <h2 className="font-display max-w-2xl text-4xl md:text-5xl font-extrabold leading-[1.05]">
          Built for the whole delivery, not just the checkout.
        </h2>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-14">
          {features.map((f) => (
            <div key={f.title} className="py-7 border-t-2 border-[#1b1210]">
              <h3 className="font-display mb-2 text-2xl font-bold">
                {f.title}
              </h3>
              <p className="text-gray-500">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}

      <section className="max-w-6xl mx-auto px-5 md:px-8 mt-16">
        <div className="bg-[#ff4d2d] text-white rounded-4xl px-8 md:px-12 py-16 flex flex-wrap items-center justify-between gap-8">
          <h2 className="font-display max-w-xl text-4xl md:text-5xl font-extrabold leading-[1.03]">
            Hungry yet? Your next meal is a few taps away.
          </h2>

          <Link
            to="/signup"
            className="inline-flex items-center gap-3 bg-white text-[#1b1210] px-8 py-4 rounded-full font-bold hover:-translate-y-0.5 transition-transform"
          >
            Start ordering <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="max-w-6xl mx-auto px-5 md:px-8 pt-16 pb-12 flex flex-wrap items-start justify-between gap-8 text-sm text-gray-500">
        <div>
          <p className="font-display text-2xl font-extrabold text-[#1b1210]">
            vingo
          </p>
          <p className="mt-2">Built with React, Node.js, Express and MongoDB.</p>
        </div>

        <div className="flex flex-col gap-1.5">
          <p>India</p>
          <p>+91(8787021382)</p>
          <p>support@vingo.com</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
