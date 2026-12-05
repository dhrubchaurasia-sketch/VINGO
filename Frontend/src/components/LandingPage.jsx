import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  FaArrowRight,
  FaBars,
  FaTimes,
  FaMapMarkerAlt,
  FaTruck,
  FaCreditCard,
  FaStore,
  FaMobileAlt,
} from "react-icons/fa";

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
            {i < index && (
              <span className="w-4 h-4 rounded-full bg-[#1b1210]" />
            )}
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

      {/* ================= NAVBAR ================= */}

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#fff9f6]/95 backdrop-blur-lg shadow-sm border-b border-orange-100"
            : "bg-[#fff9f6] border-b border-orange-100"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between gap-8">
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-1 shrink-0">
            <span className="font-display text-3xl font-extrabold tracking-tight text-[#1b1210]">
              Vingo
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff4d2d] mt-3" />
          </Link>

          {/* NAVIGATION LINKS */}
          <div className="hidden md:flex items-center justify-center gap-8 lg:gap-10 flex-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="whitespace-nowrap text-[15px] font-medium text-gray-600 hover:text-[#ff4d2d] transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* RIGHT BUTTONS */}
          <div className="hidden sm:flex items-center gap-6 shrink-0">
            <Link
              to="/signin"
              className="whitespace-nowrap text-[15px] font-medium text-gray-600 hover:text-[#ff4d2d] transition-colors"
            >
              Log in
            </Link>

            <Link
              to="/signup"
              className="whitespace-nowrap bg-[#ff4d2d] text-white px-6 py-3 rounded-full text-[15px] font-medium hover:bg-[#e03a1b] transition-all duration-200"
            >
              Get Started
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="sm:hidden w-10 h-10 rounded-xl bg-white border border-orange-100 flex items-center justify-center text-gray-700"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </nav>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="sm:hidden bg-white border-t border-orange-100 px-6 py-5 shadow-md">
            <div className="flex flex-col gap-4">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-[15px] font-medium text-gray-600 hover:text-[#ff4d2d]"
                >
                  {l.label}
                </a>
              ))}

              <Link
                to="/signin"
                onClick={() => setMenuOpen(false)}
                className="text-[15px] font-medium text-gray-600"
              >
                Log in
              </Link>

              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="bg-[#ff4d2d] text-white text-center py-3 rounded-full text-[15px] font-medium"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* ================= HERO ================= */}

      <section
        id="top"
        className="max-w-6xl mx-auto px-5 md:px-8 pt-10 pb-20 md:pt-14 md:pb-24 flex flex-wrap items-center gap-14"
      >
        <div className="flex-1 basis-115 min-w-0">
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
          className="rise flex-1 basis-115 min-w-0 flex justify-center"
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

      <section id="features" className="bg-[#fff1e9] mt-24 py-24">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          {/* Heading */}
          <div className="max-w-2xl mb-14">
            <span className="inline-block text-sm font-bold tracking-widest uppercase text-[#ff4d2d] mb-4">
              Why Choose Vingo?
            </span>

            <h2 className="font-display text-4xl md:text-5xl font-extrabold leading-tight">
              Everything you need for a
              <span className="text-[#ff4d2d]"> better food experience.</span>
            </h2>

            <p className="text-gray-500 text-lg mt-5 leading-8">
              From placing your order to reaching your doorstep, we make every
              step simple, smooth and reliable.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                icon: <FaTruck />,
                title: "Live Delivery Tracking",
                text: "Stay updated with every step of your order, from the kitchen to your doorstep.",
                number: "01",
              },
              {
                icon: <FaCreditCard />,
                title: "Secure & Easy Payments",
                text: "Choose convenient online payments through Razorpay or simply pay with cash on delivery.",
                number: "02",
              },
              {
                icon: <FaStore />,
                title: "Discover Nearby Shops",
                text: "Explore local kitchens and discover food options available around your location.",
                number: "03",
              },
              {
                icon: <FaMobileAlt />,
                title: "Smooth Experience Everywhere",
                text: "Enjoy a responsive and easy-to-use experience on your mobile, tablet or desktop.",
                number: "04",
              },
            ].map((feature) => (
              <div
                key={feature.number}
                className="group bg-white rounded-3xl p-8 md:p-10 border border-orange-100 hover:border-[#ff4d2d]/40 hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-900/5 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-[#fff1e9] text-[#ff4d2d] flex items-center justify-center text-2xl group-hover:bg-[#ff4d2d] group-hover:text-white transition-all duration-300">
                    {feature.icon}
                  </div>

                  <span className="font-display text-4xl font-extrabold text-orange-100 group-hover:text-orange-200 transition-colors">
                    {feature.number}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-500 leading-7">{feature.text}</p>

                <div className="mt-7 w-12 h-1 rounded-full bg-[#ff4d2d] group-hover:w-20 transition-all duration-300" />
              </div>
            ))}
          </div>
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

      <footer className="bg-[#1b1210] text-white mt-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8 pt-16 pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div>
              <Link to="/" className="inline-flex items-center gap-1">
                <span className="font-display text-3xl font-extrabold">
                  Vingo
                </span>
                <span className="w-2 h-2 rounded-full bg-[#ff4d2d] mt-3" />
              </Link>

              <p className="text-gray-400 mt-5 leading-7 max-w-xs">
                Your favourite food, from your favourite local kitchens,
                delivered right to your doorstep.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display text-lg font-bold mb-5">
                Quick Links
              </h3>

              <div className="flex flex-col gap-3 text-gray-400">
                <a
                  href="#top"
                  className="hover:text-[#ff7a5f] transition-colors"
                >
                  Home
                </a>
                <a
                  href="#how"
                  className="hover:text-[#ff7a5f] transition-colors"
                >
                  How it works
                </a>
                <a
                  href="#roles"
                  className="hover:text-[#ff7a5f] transition-colors"
                >
                  For everyone
                </a>
                <a
                  href="#features"
                  className="hover:text-[#ff7a5f] transition-colors"
                >
                  Features
                </a>
              </div>
            </div>

            {/* Account */}
            <div>
              <h3 className="font-display text-lg font-bold mb-5">
                Your Account
              </h3>

              <div className="flex flex-col gap-3 text-gray-400">
                <Link
                  to="/signin"
                  className="hover:text-[#ff7a5f] transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="hover:text-[#ff7a5f] transition-colors"
                >
                  Create Account
                </Link>
                <Link
                  to="/signup"
                  className="hover:text-[#ff7a5f] transition-colors"
                >
                  Become a Partner
                </Link>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-display text-lg font-bold mb-5">
                Get in Touch
              </h3>

              <div className="flex flex-col gap-4 text-gray-400">
                <p>India</p>
                <p>+91 8787021382</p>
                <a
                  href="mailto:support@vingo.com"
                  className="hover:text-[#ff7a5f] transition-colors"
                >
                  support@vingo.com
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-white/10 mt-14 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Vingo. All rights reserved.</p>

            <p>
              Made with <span className="text-[#ff4d2d]">♥</span> for food
              lovers.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
