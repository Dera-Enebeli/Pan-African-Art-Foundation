"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Menu, X, Palette, Award, Users, Globe, BookOpen, 
  Heart, ArrowRight, Mail, Instagram, Linkedin, Twitter,
  Sparkles, Building2, GraduationCap, Brush, TrendingUp,
  Handshake
} from "lucide-react";

const stats = [
  { number: 500, label: "Artists Supported", suffix: "+" },
  { number: 50, label: "Countries Reached", suffix: "" },
  { number: 120, label: "Exhibitions Hosted", suffix: "+" },
  { number: 2, label: "M+ Artworks Sold", suffix: "" },
];

const aboutCards = [
  { icon: GraduationCap, title: "Education", desc: "Art education and workshops for aspiring artists..." },
  { icon: Palette, title: "Exhibitions", desc: "Platforms to showcase African artistic excellence" },
  { icon: Users, title: "Mentorship", desc: "Connecting artists with established creators" },
  { icon: Sparkles, title: "Innovation", desc: "Supporting new media and contemporary art forms" },
];

const galleryItems = [
  { title: "Pan-African Visions", subtitle: "Contemporary masterpieces", gradient: "from-amber-400 to-red-500" },
  { title: "Traditional Roots", subtitle: "Cultural heritage preserved", gradient: "from-slate-800 to-indigo-900" },
  { title: "Modern Expressions", subtitle: "New voices emerge", gradient: "from-red-600 to-red-900" },
  { title: "Emerging Talents", subtitle: "The future of African art", gradient: "from-amber-200 to-amber-500" },
  { title: "Nature & Spirit", subtitle: "Inspired by the land", gradient: "from-indigo-900 to-slate-900" },
];

const programs = [
  { icon: Building2, title: "Artist Residencies", desc: "Immersive programs where artists develop their craft while connecting with international creative communities." },
  { icon: BookOpen, title: "Art Education", desc: "Workshops, masterclasses, and educational resources bringing art appreciation to underserved communities." },
  { icon: Globe, title: "Exhibitions", desc: "Curated shows bringing African art to galleries and museums." },
  { icon: TrendingUp, title: "Grants & Funding", desc: "Financial support for artists pursuing ambitious projects and cultural initiatives." },
  { icon: Handshake, title: "Cultural Exchange", desc: "Building bridges between African artists and the creative ecosystem through partnerships." },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [statsAnimated, setStatsAnimated] = useState(false);
  const { scrollY } = useScroll();

  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    setLoaded(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const statsSection = document.getElementById("stats");
      if (statsSection) {
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          setStatsAnimated(true);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#gallery", label: "Gallery" },
    { href: "#programs", label: "Programs" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <main className="min-h-screen bg-[var(--light)]">
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: loaded ? 0 : 1 }}
        transition={{ duration: 0.5, delay: 2 }}
        className="fixed inset-0 bg-[var(--dark)] z-50 flex flex-col items-center justify-center"
        style={{ pointerEvents: loaded ? "none" : "auto" }}
      >
        <motion.h1 
          className="text-4xl md:text-5xl font-bold text-[var(--primary)]"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Africa Art Fund
        </motion.h1>
        <div className="w-52 h-1 bg-[rgba(232,185,49,0.2)] mt-6 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-[var(--primary)]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      <motion.nav
        className={`fixed top-0 left-0 w-full px-5 md:px-[5%] py-6 z-40 transition-all duration-300 ${isScrolled ? "bg-[rgba(250,248,245,0.95)] backdrop-blur-md py-4 shadow-lg" : ""}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-between">
          <motion.a 
            href="#" 
            className="flex items-center gap-3 text-[var(--dark)]"
            whileHover={{ scale: 1.02 }}
          >
            <motion.div 
              className="w-10 h-10 bg-[var(--primary)] rounded-full flex items-center justify-center text-xl"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              ✦
            </motion.div>
            <span className="text-xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>AFAF</span>
          </motion.a>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="text-[var(--text)] font-medium relative"
                whileHover={{ y: -2 }}
              >
                {link.label}
                <motion.span 
                  className="absolute bottom-0 left-0 h-0.5 bg-[var(--primary)]"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>

          <motion.button
            className="hidden md:block bg-[var(--dark)] text-[var(--light)] px-6 py-3 font-semibold relative overflow-hidden"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Donate Now</span>
            <motion.div 
              className="absolute inset-0 bg-[var(--primary)] z-0"
              initial={{ x: "-100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.4 }}
            />
          </motion.button>

          <button 
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      <motion.div
        className={`fixed inset-0 bg-[var(--light)] z-30 flex flex-col items-center justify-center gap-8 md:hidden ${mobileMenuOpen ? "flex" : "hidden"}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: mobileMenuOpen ? 1 : 0 }}
      >
        {navLinks.map((link, i) => (
          <motion.a
            key={link.href}
            href={link.href}
            className="text-3xl text-[var(--dark)]"
            style={{ fontFamily: "var(--font-playfair)" }}
            onClick={() => setMobileMenuOpen(false)}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            {link.label}
          </motion.a>
        ))}
      </motion.div>

      <section className="min-h-screen flex items-center px-5 md:px-[5%] pt-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-br from-[var(--warm)] via-[var(--light)] to-[var(--primary)]/10 -z-10 clip-path-hero" />
        
        <motion.div 
          className="absolute top-[5%] right-[15%] w-80 h-80 rounded-full bg-[var(--primary)]/20 -z-10 blur-3xl"
          style={{ y: heroY }}
          animate={{ y: [0, -40, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute top-[50%] right-[5%] w-60 h-60 rounded-full bg-[var(--accent)]/20 -z-10 blur-3xl"
          animate={{ y: [0, 30, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 7, repeat: Infinity, delay: 1 }}
        />
        <motion.div 
          className="absolute top-[25%] right-[35%] w-44 h-44 rounded-full bg-[var(--secondary)]/20 -z-10 blur-3xl"
          animate={{ y: [0, -25, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        />
        <motion.div 
          className="absolute top-[70%] right-[30%] w-32 h-32 rounded-full bg-[var(--primary)]/15 -z-10"
          animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 3 }}
        />
        <motion.div 
          className="absolute top-[15%] right-[50%] w-24 h-24 rounded-full bg-[var(--accent)]/10 -z-10"
          animate={{ y: [0, -15, 0], x: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 4 }}
        />
        
        <motion.div 
          className="absolute top-[40%] right-[25%] w-3 h-3 rounded-full bg-[var(--primary)] -z-10"
          animate={{ y: [0, -50, 0], opacity: [1, 0.3, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div 
          className="absolute top-[20%] right-[10%] w-2 h-2 rounded-full bg-[var(--accent)] -z-10"
          animate={{ y: [0, -40, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        />
        <motion.div 
          className="absolute top-[60%] right-[40%] w-2.5 h-2.5 rounded-full bg-[var(--secondary)] -z-10"
          animate={{ y: [0, 35, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, delay: 2 }}
        />

        <div className="max-w-3xl relative z-10">
          <motion.span
            className="inline-block bg-[var(--primary)] text-[var(--dark)] px-5 py-2 text-sm font-semibold uppercase tracking-widest mb-8"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Pan-African Art Foundation
          </motion.span>

          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-black text-[var(--dark)] leading-tight mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Empowering <span className="text-[var(--primary)] relative">
              African
              <span className="absolute bottom-1 left-0 w-full h-2 bg-[rgba(64,224,208,0.3)] -z-10" />
            </span> Artists
          </motion.h1>

          <motion.p 
            className="text-lg text-[var(--text-light)] max-w-lg mb-10"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            We champion African creativity, connecting visionary artists with global opportunities while preserving our rich cultural heritage.
          </motion.p>

          <motion.div 
            className="flex flex-wrap gap-5"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.button
              className="bg-[var(--dark)] text-[var(--light)] px-8 py-4 font-semibold"
              whileHover={{ y: -3, boxShadow: "0 10px 30px rgba(15,15,26,0.3)" }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Art
            </motion.button>
            <motion.button
              className="border-2 border-[var(--dark)] text-[var(--dark)] px-8 py-4 font-semibold bg-transparent"
              whileHover={{ backgroundColor: "var(--dark)", color: "var(--light)" }}
            >
              Learn More
            </motion.button>
          </motion.div>
        </div>

        <motion.div 
          className="hidden lg:block absolute right-[5%] top-1/2 -translate-y-1/2 w-80 h-[500px]"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <motion.div 
            className="w-full h-full rounded-2xl p-1"
            style={{ 
              background: "linear-gradient(45deg, var(--primary), var(--accent), var(--primary), #2D2D5A)",
              backgroundSize: "300% 300%",
              animation: "gradient-shift 4s ease infinite, tilt 8s ease-in-out infinite"
            }}
          >
            <div className="w-full h-full bg-[var(--dark)] rounded-xl flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/10" />
              <Palette className="w-32 h-32 text-[var(--warm)] opacity-30 relative z-10" />
              <motion.div 
                className="absolute w-40 h-40 border border-[var(--primary)]/20 rounded-full"
                animate={{ scale: [1, 1.5], opacity: [0.3, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div 
                className="absolute w-60 h-60 border border-[var(--accent)]/15 rounded-full"
                animate={{ scale: [1, 1.3], opacity: [0.2, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section id="about" className="py-24 px-5 md:px-[5%]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            className="relative h-[500px] lg:h-[600px]"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="absolute top-0 left-0 w-64 md:w-72 h-80 md:h-[350px] rounded-2xl bg-gradient-to-br from-[var(--warm)] to-[var(--primary)] flex items-center justify-center"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <Brush className="w-20 h-20 text-[var(--dark)] opacity-40" />
            </motion.div>
            <motion.div 
              className="absolute bottom-0 right-0 w-64 md:w-72 h-80 md:h-[350px] rounded-2xl bg-gradient-to-br from-[var(--secondary)] to-[var(--accent)] flex items-center justify-center"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, delay: 3 }}
            >
              <Palette className="w-20 h-20 text-white opacity-40" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[var(--dark)] mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
              Where Art Meets <span className="text-[var(--accent)] italic">Purpose</span>
            </h2>
            <p className="text-[var(--text-light)] text-lg mb-6 leading-relaxed">
              The Africa Art Fund is a pan-African charity dedicated to nurturing artistic talent across the continent. We believe art has the power to transform communities, preserve heritage, and inspire change.
            </p>
            <p className="text-[var(--text-light)] text-lg mb-8 leading-relaxed">
              Through scholarships, exhibitions, and mentorship programs, we create pathways for emerging artists to share their stories with the world.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {aboutCards.map((card, i) => (
                <motion.div
                  key={card.title}
                  className="bg-white p-5 rounded-xl border border-black/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <card.icon className="w-8 h-8 mb-3 text-[var(--accent)]" />
                  <h4 className="font-bold text-[var(--dark)] mb-2" style={{ fontFamily: "var(--font-playfair)" }}>{card.title}</h4>
                  <p className="text-sm text-[var(--text-light)]">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="gallery" className="py-24 px-5 md:px-[5%] bg-[var(--warm)]">
        <motion.div 
          className="text-center mb-16"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-[var(--accent)] font-semibold uppercase tracking-widest">Photo Gallery</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[var(--dark)] mt-4" style={{ fontFamily: "var(--font-playfair)" }}>
            A Look at Past Events
          </h2>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.title}
              className={`relative rounded-2xl overflow-hidden cursor-pointer aspect-square ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 3 ? "col-span-2" : ""}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className={`w-full h-full bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
                <Sparkles className="w-16 h-16 text-white/30" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h4 className="text-white text-xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>{item.title}</h4>
                <p className="text-white/70 text-sm">{item.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="programs" className="py-24 px-5 md:px-[5%]">
        <motion.div 
          className="text-center mb-16"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-[var(--accent)] font-semibold uppercase tracking-widest">What We Do</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[var(--dark)] mt-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Our Programs
          </h2>
        </motion.div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.slice(0, 3).map((program, i) => (
            <motion.div
              key={program.title}
              className="bg-white p-8 rounded-2xl text-center relative overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-[var(--primary)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              <motion.div 
                className="w-20 h-20 bg-[var(--warm)] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[var(--primary)] group-hover:scale-110 transition-all duration-300"
              >
                <program.icon className="w-10 h-10 text-[var(--dark)]" />
              </motion.div>
              <h3 className="text-xl font-bold text-[var(--dark)] mb-4" style={{ fontFamily: "var(--font-playfair)" }}>{program.title}</h3>
              <p className="text-[var(--text-light)] text-sm leading-relaxed">{program.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {programs.slice(3).map((program, i) => (
            <motion.div
              key={program.title}
              className="bg-white p-8 rounded-2xl text-center relative overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-[var(--primary)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              <motion.div 
                className="w-20 h-20 bg-[var(--warm)] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[var(--primary)] group-hover:scale-110 transition-all duration-300"
              >
                <program.icon className="w-10 h-10 text-[var(--dark)]" />
              </motion.div>
              <h3 className="text-xl font-bold text-[var(--dark)] mb-4" style={{ fontFamily: "var(--font-playfair)" }}>{program.title}</h3>
              <p className="text-[var(--text-light)] text-sm leading-relaxed">{program.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 px-5 bg-[var(--dark)] text-center relative overflow-hidden">
        <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20rem] text-[var(--primary)] opacity-5 pointer-events-none" style={{ fontFamily: "var(--font-playfair)" }}>
          &ldquo;
        </p>
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.p 
            className="text-2xl md:text-4xl text-white leading-relaxed italic"
            style={{ fontFamily: "var(--font-cormorant)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            My art addresses my internal tension between my deep love for Nigeria, my country of birth, and my strong appreciation for Western culture, which has profoundly influenced both my life and my art.
          </motion.p>
          <motion.p 
            className="text-[var(--primary)] font-semibold mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            — Njideka Akunyili Crosby, Artist
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-5 bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            className="absolute w-52 h-52 border-[3px] border-white/20 rounded-full"
            style={{ top: "-50px", left: "-50px" }}
            animate={{ scale: [1, 3], opacity: [0.5, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div 
            className="absolute w-80 h-80 border-[3px] border-white/20 rounded-full"
            style={{ bottom: "-100px", right: "-100px" }}
            animate={{ scale: [1, 3], opacity: [0.5, 0] }}
            transition={{ duration: 10, repeat: Infinity, delay: 5 }}
          />
        </div>

        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-[var(--dark)] mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
            Join Our Creative Movement
          </h2>
          <p className="text-[var(--dark)] opacity-80 text-lg mb-10">
            Whether you&apos;re an artist, collector, or art lover, there&apos;s a place for you in our community.
          </p>
          <div className="flex flex-wrap gap-5 justify-center">
            <motion.button
              className="bg-[var(--dark)] text-[var(--light)] px-8 py-4 font-semibold"
              whileHover={{ y: -3, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
              whileTap={{ scale: 0.98 }}
            >
              Donate Now
            </motion.button>
            <motion.button
              className="border-2 border-[var(--dark)] text-[var(--dark)] px-8 py-4 font-semibold bg-transparent"
              whileHover={{ backgroundColor: "var(--dark)", color: "var(--light)" }}
            >
              Become a Member
            </motion.button>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-[var(--dark)] py-16 px-5 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <a href="#" className="flex items-center gap-3 mb-6 text-white">
                <motion.div 
                  className="w-10 h-10 bg-[var(--primary)] rounded-full flex items-center justify-center text-xl"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                  ✦
                </motion.div>
                <span className="text-xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>AFAF</span>
              </a>
              <p className="text-white/60 text-sm leading-relaxed">
                The Africa Art Fund is a pan-African charity dedicated to nurturing artistic talent, preserving cultural heritage, and creating opportunities for artists across the continent.
              </p>
            </div>

            <div>
              <h4 className="text-[var(--primary)] font-bold mb-6" style={{ fontFamily: "var(--font-playfair)" }}>Quick Links</h4>
              <ul className="space-y-3">
                {["About Us", "Gallery", "Programs", "Blog"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/60 hover:text-[var(--primary)] transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[var(--primary)] font-bold mb-6" style={{ fontFamily: "var(--font-playfair)" }}>Get Involved</h4>
              <ul className="space-y-3">
                {["Donate", "Volunteer", "Partner With Us", "Careers"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/60 hover:text-[var(--primary)] transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[var(--primary)] font-bold mb-6" style={{ fontFamily: "var(--font-playfair)" }}>Contact</h4>
              <ul className="space-y-3">
                <li>
                  <a href="mailto:info@africaartfund.org" className="text-white/60 hover:text-[var(--primary)] transition-colors flex items-center gap-2">
                    <Mail size={16} /> info@africaartfund.org
                  </a>
                </li>
                <li><a href="#" className="text-white/60 hover:text-[var(--primary)] transition-colors">Press Inquiries</a></li>
                <li><a href="#" className="text-white/60 hover:text-[var(--primary)] transition-colors">FAQ</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">&copy; 2024 Africa Art Fund. All rights reserved.</p>
            <div className="flex gap-4">
              {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-[var(--primary)] hover:border-[var(--primary)] hover:text-[var(--dark)] transition-all"
                  whileHover={{ y: -3 }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
