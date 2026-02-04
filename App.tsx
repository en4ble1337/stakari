
import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  Rocket,
  ShieldCheck,
  FileSearch,
  Database,
  AlertTriangle,
  Hospital,
  Building2,
  Laptop,
  Lock,
  CheckCircle2,
  Plug,
  ArrowRight,
  Languages,
  ArrowDown
} from 'lucide-react';
import { Language, translations } from './translations';

// --- STAKARI Logo Component ---
const Logo: React.FC<{ light?: boolean; iconOnly?: boolean }> = ({ light = false, iconOnly = false }) => {
  const color = light ? '#ffffff' : '#1e3a5f';
  return (
    <div className="flex items-center gap-2 group">
      <div className="relative w-10 h-10 flex items-center justify-center">
        {/* Hexagon Outline */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
          <polygon points="50,5 90,25 90,75 50,95 10,75 10,25" fill="none" stroke={color} strokeWidth="4" />
        </svg>
        {/* Abstract Arrow with Circuit Elements */}
        <div className="relative z-10 w-6 h-6">
          <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l9 18-9-6-9 6z" fill={light ? "white" : "#0ea5e9"} stroke={color} />
          </svg>
        </div>
      </div>
      {!iconOnly && (
        <span className={`text-2xl font-bold tracking-tight ${light ? 'text-white' : 'text-stakari-blue'}`}>
          STAKARI
        </span>
      )}
    </div>
  );
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('nl');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLang(prev => (prev === 'nl' ? 'en' : 'nl'));
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false); // Close mobile menu if open
    }
  };

  return (
    <div className="min-h-screen bg-white font-inter selection:bg-stakari-cyan/30">
      {/* Navigation */}
      {/* Floating Navbar - UI/UX Pro Max: top-4 spacing for premium look */}
      <nav className={`fixed top-4 left-4 right-4 z-50 transition-all duration-300 rounded-2xl ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-white/80 backdrop-blur-sm py-4'}`}>
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <Logo />

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="group relative">
              <button className="flex items-center gap-1 font-medium text-stakari-blue hover:text-stakari-cyan transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stakari-cyan focus-visible:ring-offset-2 rounded-md px-2 py-1">
                {t.nav.sectors} <ChevronDown size={16} />
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-white shadow-xl rounded-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all py-2">
                <a href="#zorg" onClick={(e) => scrollToSection(e, 'zorg')} className="block px-4 py-2 hover:bg-stakari-bg-gray text-stakari-text transition-colors duration-200 cursor-pointer focus-visible:bg-stakari-bg-gray focus-visible:outline-none">{t.nav.sectorsMenu.zorg}</a>
                <a href="#overheid" onClick={(e) => scrollToSection(e, 'overheid')} className="block px-4 py-2 hover:bg-stakari-bg-gray text-stakari-text transition-colors duration-200 cursor-pointer focus-visible:bg-stakari-bg-gray focus-visible:outline-none">{t.nav.sectorsMenu.overheid}</a>
                <a href="#partners" onClick={(e) => scrollToSection(e, 'partners')} className="block px-4 py-2 hover:bg-stakari-bg-gray text-stakari-text transition-colors duration-200 cursor-pointer focus-visible:bg-stakari-bg-gray focus-visible:outline-none">{t.nav.sectorsMenu.partners}</a>
              </div>
            </div>

            <div className="group relative">
              <button className="flex items-center gap-1 font-medium text-stakari-blue hover:text-stakari-cyan transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stakari-cyan focus-visible:ring-offset-2 rounded-md px-2 py-1">
                {t.nav.solutions} <ChevronDown size={16} />
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-white shadow-xl rounded-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all py-2">
                <a href="#database-ai" onClick={(e) => scrollToSection(e, 'database-ai')} className="block px-4 py-2 hover:bg-stakari-bg-gray text-stakari-text transition-colors duration-200 cursor-pointer focus-visible:bg-stakari-bg-gray focus-visible:outline-none">{t.nav.solutionsMenu.database}</a>
                <a href="#document-ai" onClick={(e) => scrollToSection(e, 'document-ai')} className="block px-4 py-2 hover:bg-stakari-bg-gray text-stakari-text transition-colors duration-200 cursor-pointer focus-visible:bg-stakari-bg-gray focus-visible:outline-none">{t.nav.solutionsMenu.document}</a>
              </div>
            </div>

            <a href="#over-ons" onClick={(e) => scrollToSection(e, 'over-ons')} className="font-medium text-stakari-blue hover:text-stakari-cyan transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stakari-cyan focus-visible:ring-offset-2 rounded-md px-2 py-1">{t.nav.about}</a>
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="font-medium text-stakari-blue hover:text-stakari-cyan transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stakari-cyan focus-visible:ring-offset-2 rounded-md px-2 py-1">{t.nav.contact}</a>

            <button onClick={toggleLang} className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors duration-200 uppercase cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stakari-cyan focus-visible:ring-offset-2">
              <Languages size={14} /> {lang}
            </button>

            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="bg-stakari-cyan text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-stakari-cyan/90 transition-all duration-200 shadow-lg shadow-stakari-cyan/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stakari-cyan focus-visible:ring-offset-2">
              {t.nav.cta}
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-4">
            <button onClick={toggleLang} className="p-2 text-stakari-blue uppercase font-bold text-sm">
              {lang}
            </button>
            <button onClick={() => setIsMenuOpen(true)} className="p-2 text-stakari-blue">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div className={`fixed inset-0 z-[100] bg-stakari-blue transition-transform duration-500 transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center justify-between mb-12">
            <Logo light iconOnly />
            <button onClick={() => setIsMenuOpen(false)} className="text-white p-2">
              <X size={32} />
            </button>
          </div>

          <div className="flex flex-col gap-6 text-2xl font-semibold text-white">
            <a href="#zorg" onClick={(e) => scrollToSection(e, 'zorg')}>{t.nav.sectorsMenu.zorg}</a>
            <a href="#overheid" onClick={(e) => scrollToSection(e, 'overheid')}>{t.nav.sectorsMenu.overheid}</a>
            <a href="#partners" onClick={(e) => scrollToSection(e, 'partners')}>{t.nav.sectorsMenu.partners}</a>
            <hr className="border-white/20 my-2" />
            <a href="#database-ai" onClick={(e) => scrollToSection(e, 'database-ai')}>{t.nav.solutionsMenu.database}</a>
            <a href="#document-ai" onClick={(e) => scrollToSection(e, 'document-ai')}>{t.nav.solutionsMenu.document}</a>
            <hr className="border-white/20 my-2" />
            <a href="#over-ons" onClick={(e) => scrollToSection(e, 'over-ons')}>{t.nav.about}</a>
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')}>{t.nav.contact}</a>
          </div>

          <div className="mt-auto pb-8">
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="block w-full text-center bg-stakari-cyan text-white py-4 rounded-xl text-lg font-bold shadow-xl shadow-stakari-cyan/30">
              {t.nav.cta}
            </a>
          </div>
        </div>
      </div>

      {/* Hero Section - UI/UX Pro Max: Added pt-28 for floating navbar, responsive animations */}
      <section className="relative min-h-screen flex items-center justify-center pt-28 pb-12 bg-gradient-to-b from-stakari-bg-hero to-white overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-stakari-cyan/10 rounded-full blur-3xl animate-pulse motion-reduce:animate-none"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-stakari-teal/10 rounded-full blur-3xl animate-pulse motion-reduce:animate-none" style={{ animationDelay: '2s' }}></div>

        <div className="container mx-auto px-6 md:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-stakari-cyan/10 text-stakari-cyan px-4 py-2 rounded-full mb-8 font-semibold shadow-sm border border-stakari-cyan/20">
            <Rocket size={18} /> {t.credibility.badge}
          </div>
          {/* Responsive typography: Mobile-first scaling */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-stakari-blue mb-6 max-w-5xl mx-auto leading-tight">
            {t.hero.headline}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-stakari-text-gray mb-10 max-w-3xl mx-auto leading-relaxed">
            {t.hero.subheadline}
          </p>
          <div className="flex flex-col items-center gap-4 mb-16">
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="bg-stakari-cyan text-white px-8 sm:px-10 py-4 sm:py-5 rounded-xl text-base sm:text-lg md:text-xl font-bold hover:scale-105 motion-reduce:hover:scale-100 transition-all duration-200 shadow-2xl shadow-stakari-cyan/40 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-stakari-cyan/50">
              {t.hero.cta}
            </a>
            <span className="text-stakari-text-gray text-sm md:text-base font-medium">
              {t.hero.subtext}
            </span>
          </div>

          <a href="#credibility" onClick={(e) => scrollToSection(e, 'credibility')} className="flex flex-col items-center gap-2 text-stakari-cyan animate-bounce motion-reduce:animate-none cursor-pointer opacity-70 hover:opacity-100 transition-opacity duration-200 focus-visible:outline-none focus-visible:opacity-100">
            <span className="text-sm font-bold tracking-widest uppercase">{t.hero.scroll}</span>
            <ArrowDown size={24} />
          </a>
        </div>
      </section>

      {/* Credibility / Trust Section */}
      <section id="credibility" className="py-24 bg-stakari-bg-gray border-y border-gray-100 scroll-mt-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-white text-stakari-blue border border-stakari-blue/10 px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              {t.credibility.badge}
            </div>
            <h2 className="text-2xl md:text-4xl font-semibold text-stakari-blue leading-snug">
              {t.credibility.mainText}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
            {[
              { label: t.credibility.certs.qts, icon: <Building2 className="text-stakari-teal" /> },
              { label: t.credibility.certs.iso, icon: <ShieldCheck className="text-stakari-teal" /> },
              { label: t.credibility.certs.nen, icon: <CheckCircle2 className="text-stakari-teal" /> },
              { label: t.credibility.certs.eu, icon: <Rocket className="text-stakari-teal" /> }
            ].map((cert, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center gap-4 hover:shadow-md transition-all duration-300 group cursor-pointer">
                <div className="p-3 bg-stakari-teal/5 rounded-xl group-hover:bg-stakari-teal/10 transition-colors">
                  {cert.icon}
                </div>
                <span className="text-sm font-semibold text-stakari-blue">{cert.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-stakari-bg-orange scroll-mt-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/2">
              <div className="flex items-center gap-3 text-stakari-orange mb-6 font-bold uppercase tracking-widest text-sm">
                <AlertTriangle size={20} /> {t.problem.title}
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-stakari-blue mb-8 leading-tight">
                {t.problem.headline}
              </h2>
              <div className="space-y-6">
                {t.problem.risks.map((risk, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-stakari-orange/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-stakari-orange"></div>
                    </div>
                    <p className="text-lg text-stakari-text font-medium">{risk}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 bg-white/50 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-stakari-orange/20">
              <p className="text-lg md:text-xl text-stakari-blue leading-relaxed mb-8 italic">
                {t.problem.closing}
              </p>
              <div className="bg-stakari-orange/10 p-6 rounded-2xl border-l-4 border-stakari-orange">
                <p className="text-stakari-blue font-bold">
                  {lang === 'nl' ? 'Belangrijke deadline:' : 'Critical deadline:'}
                  <span className="block text-2xl mt-1 text-stakari-orange">{lang === 'nl' ? 'Augustus 2026' : 'August 2026'}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-20">
            <h2 className="text-base text-stakari-cyan font-bold tracking-widest uppercase mb-4">{t.solution.title}</h2>
            <p className="text-3xl md:text-5xl font-bold text-stakari-blue max-w-3xl mx-auto">{t.solution.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Database AI */}
            <div id="database-ai" className="group bg-stakari-bg-gray rounded-3xl p-8 md:p-10 border border-gray-100 hover:border-stakari-cyan/50 hover:bg-white transition-all duration-300 shadow-sm hover:shadow-2xl hover:shadow-stakari-cyan/10 scroll-mt-28 cursor-pointer">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-8 group-hover:bg-stakari-cyan group-hover:text-white transition-all">
                <Database size={32} />
              </div>
              <h3 className="text-3xl font-bold text-stakari-blue mb-2">{t.solution.card1.title}</h3>
              <p className="text-stakari-cyan font-bold text-lg mb-6">{t.solution.card1.tagline}</p>
              <p className="text-lg text-stakari-text-gray mb-8 leading-relaxed">
                {t.solution.card1.description}
              </p>
              <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="inline-flex items-center gap-2 text-stakari-blue font-bold hover:text-stakari-cyan transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stakari-cyan focus-visible:ring-offset-2 rounded-md">
                {t.solution.card1.link} <ArrowRight size={20} />
              </a>
            </div>

            {/* Document AI */}
            <div id="document-ai" className="group bg-stakari-bg-gray rounded-3xl p-8 md:p-10 border border-gray-100 hover:border-stakari-cyan/50 hover:bg-white transition-all duration-300 shadow-sm hover:shadow-2xl hover:shadow-stakari-cyan/10 scroll-mt-28 cursor-pointer">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-8 group-hover:bg-stakari-cyan group-hover:text-white transition-all">
                <FileSearch size={32} />
              </div>
              <h3 className="text-3xl font-bold text-stakari-blue mb-2">{t.solution.card2.title}</h3>
              <p className="text-stakari-cyan font-bold text-lg mb-6">{t.solution.card2.tagline}</p>
              <p className="text-lg text-stakari-text-gray mb-8 leading-relaxed">
                {t.solution.card2.description}
              </p>
              <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="inline-flex items-center gap-2 text-stakari-blue font-bold hover:text-stakari-cyan transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stakari-cyan focus-visible:ring-offset-2 rounded-md">
                {t.solution.card2.link} <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sector Navigation */}
      <section className="py-24 bg-stakari-bg-gray">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-stakari-blue">{t.sectors.title}</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div id="zorg" className="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full scroll-mt-28 cursor-pointer">
              <Hospital className="text-stakari-teal mb-6" size={48} />
              <h3 className="text-2xl font-bold text-stakari-blue mb-2">{t.sectors.zorg.title}</h3>
              <p className="text-stakari-text-gray font-medium mb-8">{t.sectors.zorg.subtitle}</p>
              <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="mt-auto inline-flex items-center gap-2 text-stakari-blue font-bold group-hover:text-stakari-cyan transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stakari-cyan focus-visible:ring-offset-2 rounded-md">
                {t.sectors.zorg.link} <ArrowRight size={18} />
              </a>
            </div>

            <div id="overheid" className="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full scroll-mt-28 cursor-pointer">
              <Building2 className="text-stakari-teal mb-6" size={48} />
              <h3 className="text-2xl font-bold text-stakari-blue mb-2">{t.sectors.overheid.title}</h3>
              <p className="text-stakari-text-gray font-medium mb-8">{t.sectors.overheid.subtitle}</p>
              <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="mt-auto inline-flex items-center gap-2 text-stakari-blue font-bold group-hover:text-stakari-cyan transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stakari-cyan focus-visible:ring-offset-2 rounded-md">
                {t.sectors.overheid.link} <ArrowRight size={18} />
              </a>
            </div>

            <div id="partners" className="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full scroll-mt-28 cursor-pointer">
              <Laptop className="text-stakari-teal mb-6" size={48} />
              <h3 className="text-2xl font-bold text-stakari-blue mb-2">{t.sectors.software.title}</h3>
              <p className="text-stakari-text-gray font-medium mb-8">{t.sectors.software.subtitle}</p>
              <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="mt-auto inline-flex items-center gap-2 text-stakari-blue font-bold group-hover:text-stakari-cyan transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stakari-cyan focus-visible:ring-offset-2 rounded-md">
                {t.sectors.software.link} <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why STAKARI */}
      <section id="over-ons" className="py-24 bg-white overflow-hidden scroll-mt-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-stakari-blue mb-4">{t.why.title}</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Languages size={32} />, title: t.why.pillar1.title, desc: t.why.pillar1.description },
              { icon: <Lock size={32} />, title: t.why.pillar2.title, desc: t.why.pillar2.description },
              { icon: <ShieldCheck size={32} />, title: t.why.pillar3.title, desc: t.why.pillar3.description },
              { icon: <Plug size={32} />, title: t.why.pillar4.title, desc: t.why.pillar4.description }
            ].map((p, i) => (
              <div key={i} className="flex flex-col gap-6 items-start p-6 md:p-8 rounded-3xl bg-stakari-bg-gray border border-gray-100 group hover:bg-stakari-blue hover:text-white transition-all duration-300 cursor-pointer">
                <div className="p-4 bg-white rounded-2xl group-hover:bg-white/10 transition-colors text-stakari-teal group-hover:text-stakari-cyan">
                  {p.icon}
                </div>
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="group-hover:text-white/80 transition-colors leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Block */}
      <section className="py-24 bg-stakari-blue text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-stakari-cyan/10 blur-[100px] pointer-events-none"></div>
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 max-w-4xl mx-auto leading-tight">{t.ctaBlock.headline}</h2>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">{t.ctaBlock.body}</p>
          <div className="flex flex-col items-center gap-4">
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="bg-stakari-cyan text-white px-8 sm:px-12 py-4 sm:py-5 rounded-2xl text-lg sm:text-xl font-bold hover:bg-stakari-cyan/90 transition-all duration-200 shadow-2xl shadow-stakari-cyan/30 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50">
              {t.ctaBlock.cta}
            </a>
            <span className="text-white/60 text-sm font-medium">{t.ctaBlock.subtext}</span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-stakari-bg-gray scroll-mt-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-5xl mx-auto bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-10 md:p-16 bg-stakari-blue text-white">
              <h2 className="text-4xl font-bold mb-6">{lang === 'nl' ? 'Neem contact op' : 'Get in touch'}</h2>
              <p className="text-white/70 text-lg mb-10 leading-relaxed">
                {lang === 'nl' ? 'We reageren binnen 1 werkdag op uw bericht.' : 'We respond to your message within 1 business day.'}
              </p>
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <CheckCircle2 size={24} className="text-stakari-cyan" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">Email</p>
                    <a href="mailto:info@stakari.nl" className="text-white/60 hover:text-white transition-colors">info@stakari.nl</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <Building2 size={24} className="text-stakari-cyan" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">{lang === 'nl' ? 'Adres' : 'Address'}</p>
                    <p className="text-white/60">QTS Datacenter Groningen</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 p-10 md:p-16">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-bold text-stakari-blue mb-2 uppercase tracking-wide">{lang === 'nl' ? 'Naam*' : 'Name*'}</label>
                    <input id="contact-name" type="text" className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-stakari-cyan focus:ring-2 focus:ring-stakari-cyan/20 outline-none transition-all duration-200" />
                  </div>
                  <div>
                    <label htmlFor="contact-org" className="block text-sm font-bold text-stakari-blue mb-2 uppercase tracking-wide">{lang === 'nl' ? 'Organisatie*' : 'Organization*'}</label>
                    <input id="contact-org" type="text" className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-stakari-cyan focus:ring-2 focus:ring-stakari-cyan/20 outline-none transition-all duration-200" />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-bold text-stakari-blue mb-2 uppercase tracking-wide">{lang === 'nl' ? 'E-mailadres*' : 'Email*'}</label>
                  <input id="contact-email" type="email" className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-stakari-cyan focus:ring-2 focus:ring-stakari-cyan/20 outline-none transition-all duration-200" />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-bold text-stakari-blue mb-2 uppercase tracking-wide">{lang === 'nl' ? 'Bericht' : 'Message'}</label>
                  <textarea id="contact-message" rows={4} className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-stakari-cyan focus:ring-2 focus:ring-stakari-cyan/20 outline-none transition-all duration-200 resize-none"></textarea>
                </div>
                <button type="submit" className="w-full bg-stakari-cyan text-white py-4 sm:py-5 rounded-xl font-bold text-lg shadow-xl shadow-stakari-cyan/30 hover:bg-stakari-cyan/90 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-stakari-cyan/50">
                  {lang === 'nl' ? 'Verstuur' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
        <div className="container mx-auto px-4 md:px-8 text-sm text-stakari-text-gray font-medium">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <Logo />
            <div>
              <h4 className="font-bold text-stakari-blue mb-4 uppercase">{t.nav.sectors}</h4>
              <ul className="space-y-2">
                <li><a href="#zorg" onClick={(e) => scrollToSection(e, 'zorg')} className="hover:text-stakari-cyan transition-colors duration-200 cursor-pointer">{t.nav.sectorsMenu.zorg}</a></li>
                <li><a href="#overheid" onClick={(e) => scrollToSection(e, 'overheid')} className="hover:text-stakari-cyan transition-colors duration-200 cursor-pointer">{t.nav.sectorsMenu.overheid}</a></li>
                <li><a href="#partners" onClick={(e) => scrollToSection(e, 'partners')} className="hover:text-stakari-cyan transition-colors duration-200 cursor-pointer">{t.nav.sectorsMenu.partners}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-stakari-blue mb-4 uppercase">{t.nav.solutions}</h4>
              <ul className="space-y-2">
                <li><a href="#database-ai" onClick={(e) => scrollToSection(e, 'database-ai')} className="hover:text-stakari-cyan transition-colors duration-200 cursor-pointer">{t.nav.solutionsMenu.database}</a></li>
                <li><a href="#document-ai" onClick={(e) => scrollToSection(e, 'document-ai')} className="hover:text-stakari-cyan transition-colors duration-200 cursor-pointer">{t.nav.solutionsMenu.document}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-stakari-blue mb-4 uppercase">{t.nav.contact}</h4>
              <p>info@stakari.nl</p>
              <p>QTS Groningen</p>
            </div>
          </div>
          <div className="pt-10 border-t border-gray-100 flex justify-between items-center">
            <p>{t.footer.copyright}</p>
            <div className="flex gap-4">
              <div className="bg-stakari-bg-gray px-3 py-1 rounded-full border border-gray-200">ISO 27001</div>
              <div className="bg-stakari-bg-gray px-3 py-1 rounded-full border border-gray-200">NEN 7510</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
