'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Landmark, 
  Briefcase, 
  Cpu, 
  Key, 
  Mail, 
  MapPin, 
  Phone, 
  ArrowRight, 
  Loader2, 
  CheckCheck, 
  Home, 
  Users, 
  Award,
  Menu,
  X,
  ImageOff,
  Instagram
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: editorial
// Depth Treatment: glassmorphic
// Divider Style: D-QUOTE
// Typography Personality: refined

const brand = {
  name: "Imperial Luxury Properties",
  tagline: "Where vision meets prestige",
  description: "Redefining the skyline of Lagos through bespoke real estate developments and elite advisory services tailored for the visionary investor.",
  industry: "Real Estate Advisory",
  region: "Nigeria",
  currency: "₦"
};

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1745725427804-4d94df0c5eb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  gallery: [
    "https://images.unsplash.com/photo-1583953458882-302655b5c376?q=80&w=800",
    "https://images.unsplash.com/photo-1677129667171-92abd8740fa3?q=80&w=800",
    "https://images.unsplash.com/photo-1505410603994-c3ac6269711f?q=80&w=800",
    "https://images.unsplash.com/photo-1625244695851-1fc873f942bc?q=80&w=800",
    "https://images.unsplash.com/photo-1668911128139-4db2cc34aa5f?q=80&w=800"
  ]
};

const products = [
  { 
    name: "The Emerald Penthouse", 
    description: "A four-bedroom masterpiece with panoramic Atlantic views and private elevator access.", 
    price: "₦850,000,000",
    url: "https://images.unsplash.com/photo-1666943356164-71f2bea29f79?q=80&w=800"
  },
  { 
    name: "Prestige Heights Duplex", 
    description: "Contemporary semi-detached home in a gated Ikoyi estate featuring smart home automation.", 
    price: "₦420,000,000",
    url: "https://images.unsplash.com/photo-1643297551340-19d8ad4f20ad?q=80&w=800"
  },
  { 
    name: "Zenith Court Apartments", 
    description: "Sophisticated three-bedroom apartments with integrated premium amenities and 24/7 concierge.", 
    price: "₦280,000,000",
    url: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=800"
  },
  { 
    name: "Majestic Villa Victoria", 
    description: "An sprawling 6-bedroom estate with private cinema and olympic-sized swimming pool.", 
    price: "₦1,200,000,000",
    url: "https://images.unsplash.com/photo-1668911128139-4db2cc34aa5f?q=80&w=800"
  }
];

const features = [
  { title: "Elite Management", description: "Bespoke concierge and maintenance services for discerning landlords.", icon: Landmark },
  { title: "Strategic Advisory", description: "Expert guidance for maximizing investment returns in Lagos' premium markets.", icon: Briefcase },
  { title: "Smart Integration", description: "Future-proofed living spaces with state-of-the-art security and automation.", icon: Cpu },
  { title: "Exclusive Access", description: "Priority viewing of off-market properties and upcoming developments.", icon: Key }
];

const testimonials = [
  { name: "Chief Adebayo Ogunlesi", text: "The attention to detail and professional integrity shown by Imperial is unmatched in the Lagos market.", role: "Investor" },
  { name: "Mrs. Ifeoma Nwachukwu", text: "They found us our dream home in Ikoyi within weeks. The glassmorphic design of their spaces is breathtaking.", role: "Homeowner" },
  { name: "Tunde Ayeni", text: "Their investment advisory helped me diversify my portfolio with high-yield luxury assets.", role: "CEO, Ayeni Group" }
];

const stats = [
  { number: "50+", label: "Units Sold", icon: Home },
  { number: "17k+", label: "Community", icon: Users },
  { number: "12+", label: "Years Active", icon: Award }
];

// --- HOOKS ---

const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean; fallbackClassName?: string;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-secondary/20 ${fallbackClassName ?? className ?? ''}`}>
        <ImageOff size={28} className="text-white/10" />
      </div>
    );
  }
  return (
    <Image src={src} alt={alt} fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} priority={priority}
      onError={() => setError(true)} />
  );
}

// --- COMPONENTS ---

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled ? 'bg-primary/90 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 border-2 border-accent flex items-center justify-center font-heading text-xl font-bold text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-300">
              IL
            </div>
            <span className="font-heading text-xl font-bold tracking-widest uppercase hidden sm:block">Imperial</span>
          </a>

          <div className="hidden md:flex items-center gap-10">
            {['Portfolio', 'Advisory', 'Gallery', 'Contact'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} 
                className="text-xs uppercase tracking-[0.3em] text-white/60 hover:text-accent transition-colors">
                {link}
              </a>
            ))}
            <a href="#contact" className="bg-accent text-primary px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all rounded-sm">
              Request Advisory
            </a>
          </div>

          <button onClick={() => setMobileOpen(true)} className="md:hidden text-white">
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[110] bg-primary transition-transform duration-500 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex justify-between items-center border-b border-white/5">
          <div className="w-10 h-10 border-2 border-accent flex items-center justify-center font-heading text-xl font-bold text-accent">IL</div>
          <button onClick={() => setMobileOpen(false)}><X size={32} /></button>
        </div>
        <div className="flex flex-col items-center justify-center h-[70vh] gap-8">
          {['Portfolio', 'Advisory', 'Gallery', 'Contact'].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileOpen(false)}
              className="font-heading text-4xl font-light hover:text-accent transition-colors">
              {link}
            </a>
          ))}
          <a href="#contact" onClick={() => setMobileOpen(false)}
            className="mt-8 bg-accent text-primary px-10 py-4 font-bold uppercase tracking-widest">
            Request Advisory
          </a>
        </div>
      </div>
    </>
  );
};

export default function Page() {
  const heroReveal = useScrollReveal();
  const featuresReveal = useScrollReveal();
  const galleryReveal = useScrollReveal();
  const productsReveal = useScrollReveal();
  const aboutReveal = useScrollReveal();
  const testimonialsReveal = useScrollReveal();
  const contactReveal = useScrollReveal();

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <main className="relative">
      <Navigation />

      {/* HERO SECTION - HR-A Variant (V1 Reveal) */}
      <section id="hero" ref={heroReveal.ref} className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-primary via-primary/95 to-secondary/20 px-6 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-accent/5 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10 max-w-6xl max-h-[70vh] rounded-[4rem] overflow-hidden rotate-2">
          <SafeImage src={IMAGES.hero} alt="Luxury Property" fill className="object-cover" priority />
        </div>

        <div className={`relative z-10 text-center max-w-5xl transition-all duration-1000 ${heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <h1 className="font-heading text-6xl md:text-[7rem] font-medium text-white leading-[0.9] tracking-tight">
            Elegance Defined <br /> <span className="text-accent italic">by Architecture</span>
          </h1>
          <p className="text-white/50 mt-10 text-xl max-w-2xl mx-auto leading-relaxed font-light">
            Curating the finest residential and commercial assets in the heart of Nigeria. {brand.tagline}.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mt-14">
            <a href="#portfolio" className="bg-accent text-primary px-12 py-5 font-bold text-sm uppercase tracking-widest
              hover:brightness-110 hover:scale-105 transition-all duration-300 shadow-2xl">View Portfolio</a>
            <a href="#contact" className="border border-white/20 text-white px-12 py-5 font-medium text-sm uppercase tracking-widest
              hover:bg-white/5 transition-all duration-300">Consultation</a>
          </div>
        </div>
      </section>

      {/* D-RULE DIVIDER */}
      <div className="py-20 flex items-center gap-8 px-8 max-w-6xl mx-auto">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
        <span className="text-accent font-heading text-sm tracking-[0.5em] uppercase opacity-50">Est. 2012</span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      </div>

      {/* FEATURES SECTION - F-STICKY Variant (V4 Reveal) */}
      <section id="advisory" ref={featuresReveal.ref} className="py-28 bg-primary px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-20 text-center">
            <h2 className="font-heading text-5xl md:text-6xl font-light text-white mb-6">The Imperial Standard</h2>
            <div className="w-24 h-1 bg-accent mx-auto opacity-40" />
          </div>
          <div className="space-y-6">
            {features.map((f, idx) => (
              <div key={idx} className={`sticky group transition-all duration-700 ${featuresReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} 
                style={{ top: `${100 + idx * 30}px`, transitionDelay: `${idx * 150}ms` }}>
                <div className="bg-white/[0.03] backdrop-blur-md rounded-2xl p-10 border border-white/10
                  shadow-2xl group-hover:-translate-y-1 transition-all duration-500 flex flex-col md:flex-row items-start gap-8">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center shrink-0
                    group-hover:bg-accent transition-all duration-500 text-accent group-hover:text-primary">
                    {f.icon === 'Landmark' && <Landmark size={32} />}
                    {f.icon === 'Briefcase' && <Briefcase size={32} />}
                    {f.icon === 'Cpu' && <Cpu size={32} />}
                    {f.icon === 'Key' && <Key size={32} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-heading text-3xl font-medium text-white">{f.title}</h3>
                      <span className="text-accent/30 font-heading text-xl">0{idx + 1}</span>
                    </div>
                    <p className="text-white/40 text-lg leading-relaxed font-light">{f.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY SECTION (V6 Clip Reveal) */}
      <section id="gallery" ref={galleryReveal.ref} className="py-28 px-6 bg-secondary/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-5xl font-light text-white mb-16 text-center">Visionary Spaces</h2>
          <div className={`grid grid-cols-1 md:grid-cols-12 gap-4 h-[800px] transition-all duration-1000 ${galleryReveal.isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className={`md:col-span-8 relative overflow-hidden group ${galleryReveal.isVisible ? 'animate-clipReveal' : ''}`}>
              <SafeImage src={IMAGES.gallery[0]} alt="Interior" fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
            </div>
            <div className="md:col-span-4 grid grid-rows-2 gap-4">
              <div className={`relative overflow-hidden group transition-all duration-1000 delay-300 ${galleryReveal.isVisible ? 'animate-clipReveal' : ''}`}>
                <SafeImage src={IMAGES.gallery[1]} alt="Lobby" fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
              </div>
              <div className={`relative overflow-hidden group transition-all duration-1000 delay-500 ${galleryReveal.isVisible ? 'animate-clipReveal' : ''}`}>
                <SafeImage src={IMAGES.gallery[2]} alt="Dining" fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION - P-STAGGER Variant (V2 Scale Reveal) */}
      <section id="portfolio" ref={productsReveal.ref} className="py-28 px-6 bg-primary overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="mb-28 text-center">
            <p className="text-accent uppercase tracking-[0.4em] text-xs mb-4">Curated Collection</p>
            <h2 className="font-heading text-6xl font-light text-white">Featured Listings</h2>
          </div>
          <div className="space-y-32">
            {products.map((p, i) => (
              <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-20 transition-all duration-1000 ${productsReveal.isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
                style={{ transitionDelay: `${i * 200}ms` }}>
                <div className="w-full md:w-1/2 relative">
                  <div className="aspect-[4/5] relative overflow-hidden group shadow-2xl border border-white/5">
                    <SafeImage src={p.url} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500" />
                  </div>
                  <div className={`absolute -bottom-10 ${i % 2 === 0 ? '-right-10' : '-left-10'} w-2/3 h-1/2 bg-secondary/20 -z-10 blur-3xl`} />
                </div>
                <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'text-left' : 'md:text-right'}`}>
                  <span className="font-heading text-accent text-xl italic mb-4 block">Exclusive Opportunity</span>
                  <h3 className="font-heading text-5xl md:text-6xl font-medium text-white leading-tight mb-6">{p.name}</h3>
                  <p className="text-white/50 text-xl font-light leading-relaxed mb-8">{p.description}</p>
                  <div className="flex flex-col gap-6">
                    <span className="text-4xl font-heading font-bold text-accent">{p.price}</span>
                    <a href="#contact" className={`flex items-center gap-3 text-white uppercase tracking-[0.3em] text-xs font-bold group ${i % 2 === 0 ? 'justify-start' : 'md:justify-end'}`}>
                      Inquire Details <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D-STAT DIVIDER */}
      <div className="bg-accent py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-primary/10 text-center">
          {stats.map((s, i) => (
            <div key={i} className="px-8 py-6">
              <p className="text-5xl font-heading font-bold text-primary tracking-tight">{s.number}</p>
              <p className="text-primary/60 text-sm mt-2 font-bold uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT SECTION (V9 Counter Rise) */}
      <section id="about" ref={aboutReveal.ref} className="py-28 px-6 bg-primary">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className={`transition-all duration-1000 ${aboutReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <h2 className="font-heading text-5xl md:text-6xl font-light text-white mb-8">Our Legacy</h2>
            <p className="text-white/60 text-xl leading-relaxed font-light mb-8">
              {brand.description} Sharp delivery, nationwide. We believe real estate is more than just property; it is an architectural legacy that defines its surroundings.
            </p>
            <div className="grid grid-cols-2 gap-10">
              <div className="border-l border-accent/30 pl-6">
                <h4 className="text-accent font-heading text-4xl mb-1">12+</h4>
                <p className="text-white/40 text-xs uppercase tracking-widest">Years of Excellence</p>
              </div>
              <div className="border-l border-accent/30 pl-6">
                <h4 className="text-accent font-heading text-4xl mb-1">500+</h4>
                <p className="text-white/40 text-xs uppercase tracking-widest">Properties Managed</p>
              </div>
            </div>
          </div>
          <div className="relative h-[600px] group overflow-hidden border border-white/10">
             <SafeImage src={IMAGES.gallery[4]} alt="Architectural Shot" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
             <div className="absolute inset-0 bg-secondary/10 mix-blend-overlay" />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS - T-MASONRY Variant (V7 Blur Cascade) */}
      <section id="testimonials" ref={testimonialsReveal.ref} className="py-28 px-6 bg-secondary/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-5xl font-light text-white text-center mb-20">Voices of Prestige</h2>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {testimonials.map((t, i) => (
              <div key={i} className={`break-inside-avoid bg-primary border border-white/5 p-10 rounded-sm relative overflow-hidden group hover:border-accent/40 transition-all duration-700 ${testimonialsReveal.isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-sm'}`}
                style={{ transitionDelay: `${i * 150}ms` }}>
                <p className="text-white/70 text-xl leading-relaxed italic mb-8 relative z-10">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-6">
                  <div>
                    <p className="font-heading text-xl font-medium text-accent">{t.name}</p>
                    <p className="text-white/30 text-xs uppercase tracking-[0.2em] mt-1">{t.role}</p>
                  </div>
                  <div className="w-10 h-10 border border-accent/20 flex items-center justify-center text-accent/40 font-heading">IL</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION - C2 Variant (V5 Slant Reveal) */}
      <section id="contact" ref={contactReveal.ref} className="py-28 px-6 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/5 -skew-x-12 translate-x-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-20 items-center">
          <div className={`transition-all duration-1000 ${contactReveal.isVisible ? 'opacity-100 skew-y-0 translate-y-0' : 'opacity-0 skew-y-2 translate-y-8'}`}>
            <div className="bg-white/[0.02] backdrop-blur-3xl p-10 md:p-14 border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)]">
              {sent ? (
                <div className="text-center py-12 animate-scaleIn">
                  <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mb-8 mx-auto border border-accent/40">
                    <CheckCheck size={40} className="text-accent" />
                  </div>
                  <h3 className="font-heading text-4xl font-light text-white mb-4">Request Received</h3>
                  <p className="text-white/50 text-lg">Our elite advisory team will contact you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="font-heading text-4xl font-light text-white mb-10">Secure Your Vision</h3>
                  <div className="space-y-5">
                    <input
                      type="text"
                      placeholder="Full Name"
                      required
                      className="w-full bg-white/5 border border-white/10 px-6 py-4 text-white placeholder-white/30 outline-none focus:border-accent/60 transition-all font-light"
                      onChange={e => setForm({...form, name: e.target.value})}
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      required
                      className="w-full bg-white/5 border border-white/10 px-6 py-4 text-white placeholder-white/30 outline-none focus:border-accent/60 transition-all font-light"
                      onChange={e => setForm({...form, email: e.target.value})}
                    />
                    <textarea
                      rows={4}
                      placeholder="Investment Profile / Property Interest"
                      required
                      className="w-full bg-white/5 border border-white/10 px-6 py-4 text-white placeholder-white/30 outline-none focus:border-accent/60 transition-all resize-none font-light"
                      onChange={e => setForm({...form, message: e.target.value})}
                    />
                  </div>
                  <button type="submit" disabled={loading}
                    className="w-full bg-accent text-primary py-5 font-bold uppercase tracking-[0.3em] hover:brightness-110 transition-all disabled:opacity-50 flex justify-center items-center gap-4">
                    {loading ? <Loader2 className="animate-spin" /> : "Initiate Consultation"}
                  </button>
                </form>
              )}
            </div>
          </div>
          <div className="text-left">
            <p className="text-accent uppercase tracking-[0.4em] text-xs mb-6">Connect with Us</p>
            <h2 className="font-heading text-6xl md:text-7xl font-light text-white mb-10 leading-tight">Elite <br /> Advisory</h2>
            <div className="space-y-10">
              <div className="flex items-start gap-6 group cursor-pointer">
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Office</h4>
                  <p className="text-white/40 font-light">Victoria Island, Lagos, Nigeria</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group cursor-pointer">
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Inquiries</h4>
                  <p className="text-white/40 font-light">prestige@imperialluxury.ng</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER - F1 Variant */}
      <footer className="bg-primary border-t border-white/5 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="md:col-span-2">
              <a href="#hero" className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 border-2 border-accent flex items-center justify-center font-heading text-2xl font-bold text-accent">IL</div>
                <span className="font-heading text-2xl font-bold tracking-widest uppercase text-white">Imperial</span>
              </a>
              <p className="text-white/30 text-lg max-w-sm leading-relaxed font-light italic">
                &ldquo;Architecture should speak of its time and place, but yearn for timelessness.&rdquo;
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-8">Quick Links</h4>
              <ul className="space-y-4">
                {['Portfolio', 'Advisory', 'Gallery', 'Testimonials'].map(link => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase()}`} className="text-white/40 hover:text-accent transition-colors text-sm font-light">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-8">Follow</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/40 hover:text-accent hover:border-accent transition-all">
                  <Instagram size={18} />
                </a>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/20 text-xs tracking-widest uppercase">
              &copy; {new Date().getFullYear()} Imperial Luxury Properties. All rights reserved.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-white/20 text-xs tracking-widest uppercase hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/20 text-xs tracking-widest uppercase hover:text-accent transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}