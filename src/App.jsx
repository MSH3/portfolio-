// 🚫 لا تعدّل هذا الملف — كل التعديلات في portfolioConfig.js

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Instagram, Linkedin, Dribbble, Github, Mail, Phone,
  Download, ArrowRight, Menu, X, ChevronDown, Send,
  Figma, Palette, Smartphone, Monitor, Video,
  ArrowUpRight, Sparkles, Layers, PenTool, Star,
  Image as ImageIcon, Code2,
} from 'lucide-react';
import {
  COLORS, PERSONAL, STATS, SOCIAL, CONTACT,
  SERVICES, SKILLS, PROJECTS, PORTFOLIO_FILTERS,
  NAV_ITEMS, LABELS, SECTION_ORDER,
} from './portfolioConfig';

// ─── أيقونات ─────────────────────────────────────────────────────────
const ICON_MAP = {
  Instagram, Linkedin, Dribbble, Github, Mail, Phone,
  Figma, Palette, Code2, Smartphone, Monitor, Video,
  Layers, PenTool, Star, ImageIcon, Sparkles,
};
const Ico = ({ name, ...p }) => { const C = ICON_MAP[name] || Sparkles; return <C {...p} />; };

// ─── صورة ذكية: تعرض الصورة أو الإيموجي احتياطياً ─────────────────
const SmartPhoto = ({ src, emoji, imgClass = 'w-full h-full object-cover', emojiClass = 'text-[100px] sm:text-[140px]' }) => {
  const [ok, setOk] = useState(!!src);
  useEffect(() => setOk(!!src), [src]);
  if (ok)
    return <img src={src} alt="" onError={() => setOk(false)} className={imgClass} />;
  return (
    <motion.span animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className={`select-none leading-none ${emojiClass}`}>
      {emoji}
    </motion.span>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// NAVBAR
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const Navbar = ({ active, setActive }) => {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = id => {
    setActive(id); setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500
        ${scrolled ? 'backdrop-blur-xl bg-black/50 border-b border-white/5' : ''}`}
    >
      {/* ─ شريط رئيسي ─ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 h-16 flex items-center justify-between">

        {/* شعار */}
        <motion.button whileHover={{ scale: 1.05 }} onClick={() => go('home')}
          className="text-2xl sm:text-3xl font-black tracking-wider shrink-0"
          style={{ fontFamily:"'K2D',sans-serif", background: COLORS.gradientLogo,
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
          {PERSONAL.logoText}
        </motion.button>

        {/* روابط — سطح المكتب */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-10">
          {NAV_ITEMS.map(n => (
            <motion.button key={n.id} whileHover={{ y: -2 }} onClick={() => go(n.id)}
              className={`relative text-sm xl:text-base font-semibold transition-colors
                ${active === n.id ? 'text-orange-500' : 'text-gray-400 hover:text-white'}`}>
              {n.label}
              {active === n.id && (
                <motion.div layoutId="ul"
                  className="absolute -bottom-1.5 inset-x-0 h-0.5 rounded-full"
                  style={{ background: COLORS.gradientMain }} />
              )}
            </motion.button>
          ))}
        </div>

        {/* أزرار يمين */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow:'0 8px 30px rgba(253,111,0,.4)' }}
            whileTap={{ scale: .95 }}
            onClick={() => go('contact')}
            className="hidden md:flex items-center gap-1.5 px-4 xl:px-6 py-2 rounded-xl font-bold text-white text-sm"
            style={{ background: COLORS.gradientMain }}>
            {LABELS.hireMe} <ArrowUpRight size={15} />
          </motion.button>
          <button onClick={() => setOpen(!open)}
            className="lg:hidden text-white p-2 rounded-lg"
            aria-label="القائمة">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ─ قائمة الجوال ─ */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden backdrop-blur-xl bg-black/90 border-t border-white/5">
            <div className="px-4 py-5 flex flex-col gap-1">
              {NAV_ITEMS.map(n => (
                <button key={n.id} onClick={() => go(n.id)}
                  className={`text-left px-4 py-3 rounded-xl text-base font-semibold transition-colors
                    ${active === n.id
                      ? 'text-orange-500 bg-orange-500/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                  {n.label}
                </button>
              ))}
              <button onClick={() => go('contact')}
                className="mt-3 py-3 rounded-xl font-bold text-white text-center"
                style={{ background: COLORS.gradientMain }}>
                {LABELS.hireMe}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HERO
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const HeroSection = () => {
  const socials = [
    { I: Instagram, href: SOCIAL.instagram, label:'Instagram' },
    { I: Linkedin,  href: SOCIAL.linkedin,  label:'LinkedIn'  },
    { I: Dribbble,  href: SOCIAL.dribbble,  label:'Dribbble'  },
    { I: Github,    href: SOCIAL.github,    label:'GitHub'    },
  ].filter(s => s.href);

  return (
    <section id="home"
      className="relative min-h-screen flex items-center pt-20 pb-12 sm:pt-24 sm:pb-16 overflow-hidden">

      {/* خلفية متوهجة */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/4 -left-10 sm:-left-20 w-64 sm:w-96 h-64 sm:h-96 rounded-full blur-[100px] opacity-25"
          style={{ background:'radial-gradient(circle,#FD6F00,transparent 70%)' }} />
        <div className="absolute bottom-0 right-0 w-64 sm:w-[400px] h-64 sm:h-[400px] rounded-full blur-[100px] opacity-20"
          style={{ background:'radial-gradient(circle,#E60026,transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 w-full">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">

          {/* ── الصورة أولاً على الجوال ── */}
          <motion.div
            initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: .8, delay: .2 }}
            className="w-full flex justify-center lg:order-2">

            {/* الحلقة الدائرية */}
            <div className="relative
              w-[220px] h-[220px]
              sm:w-[280px] sm:h-[280px]
              md:w-[340px] md:h-[340px]
              lg:w-[420px] lg:h-[420px]">

              {/* هالة دائرية */}
              <motion.div animate={{ rotate:360 }}
                transition={{ duration:30, repeat:Infinity, ease:'linear' }}
                className="absolute inset-0 rounded-full"
                style={{ background:'conic-gradient(from 0deg,#FD6F00,#E60026,#984300,#FD6F00)',
                  filter:'blur(35px)', opacity:.35 }} />

              {/* حلقة داخلية */}
              <div className="absolute inset-[10%] rounded-full backdrop-blur-xl border border-white/10"
                style={{ backgroundColor:'rgba(255,255,255,.04)' }} />

              {/* الصورة / الإيموجي */}
              <div className="absolute inset-[18%] rounded-full overflow-hidden flex items-center justify-center"
                style={{ background:'linear-gradient(135deg,#FD6F00,#E60026)' }}>
                <SmartPhoto
                  src={PERSONAL.heroPhoto}
                  emoji={PERSONAL.heroEmoji}
                  imgClass="w-full h-full object-cover"
                  emojiClass="text-[90px] sm:text-[120px] md:text-[150px] lg:text-[180px]"
                />
              </div>

              {/* شارات عائمة — مخفية على الشاشات الصغيرة جداً */}
              <motion.div
                animate={{ y:[0,-12,0] }} transition={{ duration:5, repeat:Infinity, ease:'easeInOut' }}
                className="hidden sm:flex absolute top-4 -right-2 md:-right-4
                  w-11 h-11 md:w-14 md:h-14 rounded-2xl backdrop-blur-xl
                  items-center justify-center border border-white/10"
                style={{ backgroundColor:'rgba(253,111,0,.2)' }}>
                <Ico name="Figma" className="text-orange-500" size={20} />
              </motion.div>

              <motion.div
                animate={{ y:[0,12,0] }} transition={{ duration:6, repeat:Infinity, ease:'easeInOut', delay:1 }}
                className="hidden sm:flex absolute bottom-8 -left-2 md:-left-4
                  w-11 h-11 md:w-14 md:h-14 rounded-2xl backdrop-blur-xl
                  items-center justify-center border border-white/10"
                style={{ backgroundColor:'rgba(230,0,38,.2)' }}>
                <Ico name="PenTool" className="text-red-400" size={20} />
              </motion.div>
            </div>
          </motion.div>

          {/* ── النص ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            className="w-full lg:order-1 text-center lg:text-left">

            <motion.p initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }}
              transition={{ delay:.2 }}
              className="inline-flex items-center gap-2 text-sm sm:text-base text-gray-500 font-semibold mb-3">
              {PERSONAL.greeting} <Sparkles className="text-orange-500" size={16} />
            </motion.p>

            <motion.h2 initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }}
              transition={{ delay:.3 }}
              className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-300 mb-3 tracking-wide">
              {PERSONAL.name}
            </motion.h2>

            <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
              transition={{ delay:.4 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] xl:text-7xl
                font-black leading-[1.1] mb-6 sm:mb-8"
              style={{ background:COLORS.gradientHero,
                WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
              {PERSONAL.title}
            </motion.h1>

            {/* أيقونات التواصل */}
            <motion.div initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }}
              transition={{ delay:.5 }}
              className="flex gap-2.5 mb-6 justify-center lg:justify-start">
              {socials.map(({ I, href, label }) => (
                <motion.a key={label} href={href} target="_blank" rel="noreferrer"
                  whileHover={{ y:-3, borderColor:'#FD6F00', backgroundColor:'rgba(253,111,0,.1)' }}
                  whileTap={{ scale:.9 }}
                  aria-label={label}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center
                    justify-center text-gray-400 hover:text-orange-500 transition-colors"
                  style={{ backgroundColor:'rgba(255,255,255,.04)', borderColor:'#575757' }}>
                  <I size={16} />
                </motion.a>
              ))}
            </motion.div>

            {/* أزرار CTA */}
            <motion.div initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }}
              transition={{ delay:.6 }}
              className="flex flex-col sm:flex-row gap-3 mb-8 items-center lg:items-start">
              <motion.button
                whileHover={{ scale:1.04, boxShadow:'0 10px 40px rgba(253,111,0,.4)' }}
                whileTap={{ scale:.95 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior:'smooth' })}
                className="w-full sm:w-auto flex items-center justify-center gap-2
                  px-6 sm:px-8 py-3.5 rounded-xl font-bold text-white text-sm sm:text-base"
                style={{ background: COLORS.gradientMain }}>
                {LABELS.hireMe} <ArrowRight size={16} />
              </motion.button>

              <motion.a href={PERSONAL.cvFile} download
                whileHover={{ scale:1.04, borderColor:'#FD6F00', color:'#FD6F00' }}
                whileTap={{ scale:.95 }}
                className="w-full sm:w-auto flex items-center justify-center gap-2
                  px-6 sm:px-8 py-3.5 rounded-xl font-bold border-2 text-gray-400
                  transition-colors no-underline text-sm sm:text-base"
                style={{ borderColor:'#959595' }}>
                <Download size={16} /> {LABELS.downloadCV}
              </motion.a>
            </motion.div>

            {/* إحصائيات */}
            <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
              transition={{ delay:.7 }}
              className="grid grid-cols-3 p-4 sm:p-5 rounded-2xl backdrop-blur-xl border border-white/5"
              style={{ backgroundColor:'rgba(255,255,255,.04)' }}>
              {STATS.map((s, i) => (
                <div key={s.label}
                  className={`px-2 sm:px-4 text-center lg:text-left
                    ${i < STATS.length - 1 ? 'border-r border-gray-700' : ''}`}>
                  <div className="text-xl sm:text-2xl md:text-3xl font-extrabold text-orange-500 mb-0.5">
                    {s.value}
                  </div>
                  <div className="text-[11px] sm:text-sm font-semibold text-gray-400 leading-tight">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION TITLE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const SectionTitle = ({ title, subtitle }) => (
  <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
    viewport={{ once:true }} transition={{ duration:.6 }}
    className="text-center mb-10 sm:mb-14 max-w-2xl mx-auto px-4">
    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">
      {title}
    </h2>
    <p className="text-sm sm:text-base md:text-lg text-gray-500 leading-relaxed">
      {subtitle}
    </p>
  </motion.div>
);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SERVICES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const ServicesSection = () => (
  <section id="services" className="relative py-16 sm:py-24 md:py-32 overflow-hidden">
    <div className="pointer-events-none absolute top-1/3 right-0 w-64 sm:w-96 h-64 sm:h-96
      rounded-full blur-[100px] opacity-15 -z-10"
      style={{ background:'radial-gradient(circle,#FD6F00,transparent 70%)' }} />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20">
      <SectionTitle title={LABELS.servicesTitle} subtitle={LABELS.servicesSubtitle} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {SERVICES.map((s, i) => (
          <motion.div key={s.title}
            initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:.5, delay: i * .08 }}
            whileHover={{ y:-6, scale:1.02 }}
            className="group relative p-6 sm:p-8 rounded-3xl backdrop-blur-xl
              border border-white/5 overflow-hidden cursor-pointer"
            style={{ backgroundColor:'rgba(255,255,255,.04)' }}>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100
              transition-opacity duration-500 -z-10"
              style={{ background:s.gradient }} />
            <div className="flex flex-col items-center text-center">
              <motion.div whileHover={{ rotate:10, scale:1.1 }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mb-5"
                style={{ background:s.gradient }}>
                <Ico name={s.icon} className="text-white" size={30} />
              </motion.div>
              <h3 className="text-xl sm:text-2xl font-bold text-orange-500 mb-2
                group-hover:text-white transition-colors">
                {s.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-500 leading-relaxed
                group-hover:text-gray-300 transition-colors">
                {s.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ABOUT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const AboutSection = () => {
  const circ = 2 * Math.PI * 54;

  return (
    <section id="about" className="relative py-16 sm:py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20">
        <SectionTitle title={LABELS.aboutTitle} subtitle={LABELS.aboutSubtitle} />

        {/* بايو + صورة */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center mb-16 sm:mb-24">

          {/* الصورة */}
          <motion.div initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} transition={{ duration:.8 }}
            className="relative flex justify-center order-first lg:order-none">
            <div className="relative w-[240px] sm:w-[300px] md:w-[360px]">
              {/* الخلفية المقوسة */}
              <div className="absolute inset-0 backdrop-blur-xl border border-white/5"
                style={{ backgroundColor:'rgba(255,255,255,.04)',
                  borderRadius:'180px 180px 12px 12px' }} />
              {/* الصورة */}
              <div className="relative flex items-end justify-center overflow-hidden"
                style={{ height:'380px', borderRadius:'180px 180px 12px 12px' }}>
                <SmartPhoto
                  src={PERSONAL.aboutPhoto}
                  emoji={PERSONAL.aboutEmoji}
                  imgClass="w-full h-full object-cover object-top"
                  emojiClass="text-[160px] sm:text-[200px] mb-4"
                />
              </div>
              {/* شارة التقييم */}
              <motion.div
                initial={{ scale:0, rotate:-180 }} whileInView={{ scale:1, rotate:0 }}
                viewport={{ once:true }} transition={{ duration:.6, delay:.4 }}
                className="absolute top-6 -right-3 sm:-right-6 px-3 py-1.5 rounded-2xl
                  backdrop-blur-xl border border-orange-500/30 flex items-center gap-1.5"
                style={{ backgroundColor:'rgba(253,111,0,.15)' }}>
                <Star className="text-yellow-400 fill-yellow-400" size={14} />
                <span className="text-white font-bold text-xs sm:text-sm">{PERSONAL.rating}</span>
              </motion.div>
            </div>
          </motion.div>

          {/* النص */}
          <motion.div initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} transition={{ duration:.8 }}
            className="flex flex-col gap-6">
            <p className="text-sm sm:text-base lg:text-lg text-gray-400 leading-[1.9] whitespace-pre-line">
              {PERSONAL.bio}
            </p>
            <motion.a href={PERSONAL.cvFile} download
              whileHover={{ scale:1.04, boxShadow:'0 10px 40px rgba(253,111,0,.4)' }}
              whileTap={{ scale:.95 }}
              className="self-start flex items-center gap-2.5
                px-6 sm:px-8 py-3 rounded-xl font-bold text-white no-underline text-sm sm:text-base"
              style={{ background: COLORS.gradientMain }}>
              <Download size={18} /> {LABELS.downloadCV}
            </motion.a>
          </motion.div>
        </div>

        {/* المهارات */}
        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white text-center mb-10">
          {LABELS.skillsTitle.split(' ')[0]}{' '}
          <span style={{ background:COLORS.gradientMain,
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
            {LABELS.skillsTitle.split(' ').slice(1).join(' ')}
          </span>
        </h3>

        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6 justify-items-center">
          {SKILLS.map((sk, i) => {
            const off = circ - (sk.percentage / 100) * circ;
            return (
              <motion.div key={sk.name}
                initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ duration:.5, delay: i * .1 }}
                whileHover={{ y:-6 }}
                className="flex flex-col items-center gap-3 cursor-pointer group">

                {/* حلقة المهارة */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28">
                  <div className="absolute inset-0 rounded-full"
                    style={{ backgroundColor:'rgba(217,217,217,.1)' }} />
                  <svg className="absolute inset-0 -rotate-90 w-full h-full"
                    viewBox="0 0 120 120">
                    <defs>
                      <linearGradient id={`g${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="3%"  stopColor="#FD6F00" />
                        <stop offset="95%" stopColor="#E46400" />
                      </linearGradient>
                    </defs>
                    <motion.circle cx="60" cy="60" r="54" fill="none"
                      stroke={`url(#g${i})`} strokeWidth="5" strokeLinecap="round"
                      initial={{ strokeDashoffset: circ }}
                      whileInView={{ strokeDashoffset: off }}
                      viewport={{ once:true }}
                      transition={{ duration:1.5, ease:'easeOut', delay: i * .1 }}
                      strokeDasharray={circ} />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center"
                      style={{ background: COLORS.gradientMain }}>
                      <Ico name={sk.icon} className="text-white" size={20} />
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-base sm:text-xl font-bold"
                    style={{ background:COLORS.gradientMain,
                      WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
                    {sk.percentage}%
                  </div>
                  <div className="text-[11px] sm:text-sm font-bold text-gray-500
                    group-hover:text-white transition-colors leading-tight mt-0.5">
                    {sk.name}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PORTFOLIO
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const PortfolioSection = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const list = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  return (
    <section id="portfolio" className="relative py-16 sm:py-24 md:py-32 overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96
        rounded-full blur-[100px] opacity-15 -z-10"
        style={{ background:'radial-gradient(circle,#E60026,transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20">
        <motion.h2 initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-center mb-8 sm:mb-12">
          {LABELS.portfolioTitle}
        </motion.h2>

        {/* فلاتر — تمرير أفقي على الجوال */}
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          className="flex gap-2 sm:gap-3 mb-8 sm:mb-12 overflow-x-auto pb-2
            scrollbar-none justify-start sm:justify-center">
          {PORTFOLIO_FILTERS.map(f => (
            <motion.button key={f}
              whileTap={{ scale:.95 }}
              onClick={() => setActiveFilter(f)}
              className={`shrink-0 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm
                font-bold transition-all whitespace-nowrap
                ${activeFilter === f ? 'text-white' : 'text-gray-400 hover:text-white'}`}
              style={{
                background: activeFilter === f ? COLORS.gradientMain : 'rgba(255,255,255,.08)',
                boxShadow: activeFilter === f ? '0 8px 25px rgba(253,111,0,.3)' : 'none',
              }}>
              {f}
            </motion.button>
          ))}
        </motion.div>

        {/* شبكة المشاريع */}
        <motion.div layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.a key={p.title} href={p.link} target="_blank" rel="noreferrer"
                layout
                initial={{ opacity:0, y:40, scale:.95 }}
                animate={{ opacity:1, y:0, scale:1 }}
                exit={{ opacity:0, scale:.9 }}
                transition={{ duration:.4, delay:(i % 3) * .08 }}
                whileHover={{ y:-8 }}
                className="group cursor-pointer block rounded-3xl overflow-hidden
                  border border-white/5 no-underline">

                {/* صورة المشروع */}
                <div className="relative aspect-[4/3] sm:aspect-square flex items-center
                  justify-center overflow-hidden"
                  style={{ background: p.gradient }}>
                  {p.image
                    ? <img src={p.image} alt={p.title}
                        onError={e => { e.target.style.display='none'; }}
                        className="w-full h-full object-cover" />
                    : <motion.span
                        whileHover={{ scale:1.1, rotate:5 }}
                        transition={{ duration:.4 }}
                        className="text-[80px] sm:text-[110px] select-none">
                        {p.emoji}
                      </motion.span>
                  }
                  {/* طبقة hover */}
                  <motion.div initial={{ opacity:0 }} whileHover={{ opacity:1 }}
                    className="absolute inset-0 flex items-center justify-center
                      bg-black/60 backdrop-blur-sm">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center"
                      style={{ background: COLORS.gradientMain }}>
                      <ArrowUpRight className="text-white" size={22} />
                    </div>
                  </motion.div>
                </div>

                {/* شريط المعلومات */}
                <div className="flex justify-between items-center px-4 sm:px-5 py-3 sm:py-4"
                  style={{ backgroundColor:'rgba(255,255,255,.08)' }}>
                  <span className="text-xs sm:text-sm font-bold text-gray-300
                    group-hover:text-white transition-colors truncate mr-2">
                    {p.title}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-gray-500
                    group-hover:text-orange-500 transition-colors shrink-0">
                    {p.category}
                  </span>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CONTACT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const ContactSection = () => {
  const [form, setForm] = useState({
    name:'', email:'', phone:'', service:'', timeline:'', details:'',
  });
  const set = e => setForm({ ...form, [e.target.name]: e.target.value });

  const iC = `w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl text-white
    placeholder-gray-500 border border-white/5
    focus:border-orange-500 focus:outline-none transition-colors text-sm sm:text-base`;
  const iS = { backgroundColor:'rgba(255,255,255,.04)' };

  return (
    <section id="contact" className="relative py-16 sm:py-24 md:py-32 overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96
        rounded-full blur-[100px] opacity-15 -z-10"
        style={{ background:'radial-gradient(circle,#FD6F00,transparent 70%)' }} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-20">
        <SectionTitle title={LABELS.contactTitle} subtitle={LABELS.contactSubtitle} />

        <motion.form onSubmit={e => e.preventDefault()}
          initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:.6 }}
          className="flex flex-col gap-4 sm:gap-5">

          {/* صف 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <input type="text"  name="name"  placeholder={LABELS.formName}
              value={form.name}  onChange={set} className={iC} style={iS} />
            <input type="email" name="email" placeholder={LABELS.formEmail}
              value={form.email} onChange={set} className={iC} style={iS} />
          </div>

          {/* صف 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <input type="tel" name="phone" placeholder={LABELS.formPhone}
              value={form.phone} onChange={set} className={iC} style={iS} />
            <div className="relative">
              <select name="service" value={form.service} onChange={set}
                className={`${iC} appearance-none cursor-pointer pr-10`} style={iS}>
                <option value="" className="bg-neutral-900">{LABELS.formService}</option>
                {CONTACT.serviceOptions.map(o => (
                  <option key={o.value} value={o.value} className="bg-neutral-900">{o.label}</option>
                ))}
              </select>
              <ChevronDown size={18}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* صف 3 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <input type="text" name="timeline" placeholder={LABELS.formTimeline}
              value={form.timeline} onChange={set} className={iC} style={iS} />
            <textarea name="details" placeholder={LABELS.formDetails}
              value={form.details} onChange={set} rows={3}
              className={`${iC} resize-none`} style={iS} />
          </div>

          {/* زر الإرسال */}
          <motion.button type="submit"
            whileHover={{ scale:1.04, borderColor:'#FD6F00', color:'#FD6F00' }}
            whileTap={{ scale:.95 }}
            className="self-stretch sm:self-end flex items-center justify-center gap-2
              px-8 py-3 rounded-xl font-bold text-gray-400 border-2 transition-colors
              text-sm sm:text-base"
            style={{ borderColor:'#959595' }}>
            {LABELS.sendLabel} <Send size={17} />
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FOOTER
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const Footer = () => {
  const socials = [
    { I: Instagram, href: SOCIAL.instagram },
    { I: Linkedin,  href: SOCIAL.linkedin  },
    { I: Dribbble,  href: SOCIAL.dribbble  },
    { I: Github,    href: SOCIAL.github    },
  ].filter(s => s.href);

  return (
    <footer className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-20
      backdrop-blur-xl border-t border-white/5"
      style={{ backgroundColor:'rgba(255,255,255,.04)' }}>
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">

        {/* شعار */}
        <div className="text-3xl sm:text-4xl font-black tracking-wider"
          style={{ fontFamily:"'K2D',sans-serif", background:COLORS.gradientLogo,
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
          {PERSONAL.logoText}
        </div>

        {/* روابط التنقل */}
        <div className="hidden md:flex flex-wrap justify-center gap-8 text-gray-400">
          {NAV_ITEMS.map(n => (
            <motion.button key={n.id}
              onClick={() => document.getElementById(n.id)?.scrollIntoView({ behavior:'smooth' })}
              whileHover={{ color:'#FD6F00', y:-2 }}
              className="font-medium text-sm cursor-pointer transition-colors">
              {n.label}
            </motion.button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 w-full">
          {/* أيقونات التواصل */}
          <div className="flex gap-3">
            {socials.map(({ I, href }, i) => (
              <motion.a key={i} href={href} target="_blank" rel="noreferrer"
                whileHover={{ y:-3, borderColor:'#FD6F00', color:'#FD6F00' }}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center
                  justify-center text-gray-400 transition-colors"
                style={{ backgroundColor:'rgba(255,255,255,.04)', borderColor:'#575757' }}>
                <I size={15} />
              </motion.a>
            ))}
          </div>

          {/* معلومات التواصل */}
          <div className="flex flex-col sm:flex-row gap-4 font-bold text-gray-400">
            <motion.a href={`mailto:${CONTACT.email}`} whileHover={{ color:'#FD6F00' }}
              className="flex items-center gap-2 transition-colors text-xs sm:text-sm break-all">
              <Mail size={16} className="shrink-0" />
              <span>{CONTACT.email}</span>
            </motion.a>
            <motion.a href={`tel:${CONTACT.phone}`} whileHover={{ color:'#FD6F00' }}
              className="flex items-center gap-2 transition-colors text-xs sm:text-sm">
              <Phone size={16} className="shrink-0" />
              <span>{CONTACT.phone}</span>
            </motion.a>
          </div>
        </div>

        {/* حقوق النشر */}
        <div className="w-full pt-5 border-t border-gray-800 text-center">
          <p className="text-xs sm:text-sm text-gray-600 font-semibold">
            {LABELS.footerCredit.split('@')[0]}
            <span className="text-orange-500/70">@{LABELS.footerCredit.split('@')[1]}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION MAP
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const SECTION_MAP = {
  hero:      <HeroSection      key="hero"      />,
  services:  <ServicesSection  key="services"  />,
  about:     <AboutSection     key="about"     />,
  portfolio: <PortfolioSection key="portfolio" />,
  contact:   <ContactSection   key="contact"   />,
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// APP ROOT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default function App() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const ids = NAV_ITEMS.map(n => n.id);
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: .35, rootMargin:'-60px 0px 0px 0px' }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen text-white relative overflow-x-hidden"
      style={{ background: COLORS.background, fontFamily:"'Lato',system-ui,sans-serif" }}>

      {/* طبقة texture */}
      <div className="pointer-events-none fixed inset-0 opacity-[.025] z-[1] mix-blend-overlay"
        style={{ backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200'
          xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence
          type='fractalNoise' baseFrequency='0.85' numOctaves='3'
          stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25'
          filter='url(%23n)'/%3E%3C/svg%3E")` }} />

      <Navbar active={active} setActive={setActive} />

      <main className="relative z-10">
        {SECTION_ORDER.map(k => SECTION_MAP[k])}
      </main>

      <Footer />
    </div>
  );
}
