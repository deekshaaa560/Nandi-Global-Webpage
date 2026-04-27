/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Home, 
  Building2, 
  Armchair, 
  Phone, 
  Sparkles, 
  Globe, 
  Instagram, 
  ArrowRight,
  MoveRight,
  Layout,
  Instagram as InstagramIcon,
  Twitter,
  Facebook
} from 'lucide-react';
import React, { useState, useEffect } from 'react';

const navLinks = [
  { name: 'Portfolio', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' }
];

const services = [
  {
    title: 'Residential Design',
    description: 'Creating private sanctuaries that reflect the unique narratives of those who inhabit them.',
    icon: <Home className="w-10 h-10 text-gold-primary stroke-[1.5]" />,
    bgIcon: <Home className="absolute bottom-0 right-0 p-8 text-gold-dark/10 w-48 h-48 -rotate-12 translate-x-12 translate-y-12" />
  },
  {
    title: 'Commercial Spaces',
    description: 'Elevating brand identities through high-performance environments and sculptural spatial planning.',
    icon: <Building2 className="w-10 h-10 text-gold-primary stroke-[1.5]" />,
    bgIcon: <Building2 className="absolute bottom-0 right-0 p-8 text-gold-dark/10 w-48 h-48 -rotate-12 translate-x-12 translate-y-12" />
  },
  {
    title: 'Bespoke Furnishing',
    description: 'Commissioning custom artisanal pieces that serve as functional art within the architectural context.',
    icon: <Armchair className="w-10 h-10 text-gold-primary stroke-[1.5]" />,
    bgIcon: <Armchair className="absolute bottom-0 right-0 p-8 text-gold-dark/10 w-48 h-48 -rotate-12 translate-x-12 translate-y-12" />
  }
];

const Logo = ({ className = "w-12 h-12" }: { className?: string }) => (
  <div className={`${className} flex items-center justify-center relative group rounded-lg overflow-hidden`}>
    <img 
      src="https://raw.githubusercontent.com/deekshaaa560/image-logo/main/logo.jpeg" 
      alt="Nandi Global Logo" 
      className="w-full h-full object-cover"
      referrerPolicy="no-referrer"
    />
  </div>
);

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('Portfolio');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | 'success' | 'error'>(null);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const scriptURL = 'https://script.google.com/macros/s/AKfycbw_hIHha9cGlARxs6X7rzvkgJgI6Y1p1bVxmc1rcqTXDnUh8D9JHTvhC0Cv-gGzMob8fg/exec';
    
    try {
      const formElement = e.currentTarget as HTMLFormElement;
      const response = await fetch(scriptURL, { 
        method: 'POST', 
        mode: 'no-cors',
        body: new FormData(formElement)
      });

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      // alert("Thanks for reaching out!"); // Use the visual status instead of alert for better UX
    } catch (error) {
      console.error('Error!', error instanceof Error ? error.message : 'Unknown error');
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Offset for fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active nav based on scroll position
      const sections = ['home', 'services', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            const navName = section === 'home' ? 'Portfolio' : 
                            section === 'services' ? 'Services' : 'Contact';
            setActiveNav(navName);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <header className={`fixed top-0 w-full z-50 px-6 md:px-12 py-6 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-gold-dark/10 py-4' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button 
            onClick={() => scrollToSection('top')}
            className="flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <Logo className="w-12 h-12 md:w-14 md:h-14" />
            <div className="font-serif text-xl md:text-2xl tracking-tighter text-gold-dark font-bold uppercase">
              NANDI GLOBAL
            </div>
          </button>
          
          <nav className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveNav(link.name);
                  scrollToSection(link.href.replace('#', ''));
                }}
                className={`font-serif tracking-[0.2em] uppercase text-[10px] transition-colors relative group ${
                  activeNav === link.name ? 'text-gold-dark' : 'text-neutral-400 hover:text-gold-dark'
                }`}
              >
                {link.name}
                {activeNav === link.name && (
                  <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold-dark rounded-full" />
                )}
                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold-dark rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
              </a>
            ))}
          </nav>

          <button 
            onClick={() => {
              setActiveNav('Contact');
              scrollToSection('contact');
            }}
            className="bg-gold-dark text-black px-8 py-2.5 font-sans font-bold text-xs uppercase tracking-widest hover:bg-gold-primary transition-all active:scale-95"
          >
            Inquire
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center overflow-hidden" id="home">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvkomol14WkwkbDTa3xS3ltQyMc743LaC-tggo3GhpnmbLaOwnA3Vn-YEc66M848VNTNqCTlC2YpA9FqgmGvMQN5dgW5k_fnTn9yBG09mIxEINCPOrvbMwxSyRiLUYs-Pq8Ue9cjD2HKv8IBZQQmPVX7LR-8_X8JlNnsqNEPCMrA8DkgSW6zOuLU7vNjqorD9SEsZOLgXQoeOWDaYvoQGTO-1lpR0BwsysD-ENRwtRaDc_se_5gAx5m-EDSEtjeHeCmWaPHT3-Yv4"
              alt="Luxury Interior" 
              className="w-full h-full object-cover brightness-50"
            />
          </div>
          
          <div className="container mx-auto px-6 md:px-12 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="max-w-4xl"
            >
              <span className="font-sans text-[10px] text-gold-primary mb-6 block tracking-widest-extra uppercase font-bold">
                ESTABLISHED 2026
              </span>
              <h1 className="font-serif text-4xl md:text-7xl lg:text-[80px] text-white mb-10 leading-[1.1] font-light">
                Redefining Space with <br/>
                <span className="italic text-gradient-gold">Timeless Elegance</span>
              </h1>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button 
                  whileHover={{ gap: '2rem' }}
                  className="bg-gold-primary text-black px-10 py-5 font-sans font-bold text-xs tracking-widest flex items-center gap-6 group uppercase transition-all"
                >
                  Explore our portfolio
                  <MoveRight className="w-5 h-5 transition-transform" />
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  onClick={() => scrollToSection('contact')}
                  className="border border-gold-primary text-gold-primary px-10 py-5 font-sans font-bold text-xs tracking-widest uppercase hover:bg-gold-primary/10 transition-all cursor-pointer"
                >
                  Inquire Now
                </motion.button>
              </div>
            </motion.div>
          </div>

          <div className="absolute bottom-12 left-6 md:left-12 flex gap-6 items-center">
            <span className="font-serif text-4xl text-gold-dark/40">01</span>
            <div className="h-[1px] w-24 bg-gold-dark/20" />
            <span className="font-sans text-[10px] tracking-widest text-neutral-500 uppercase font-bold">
              RESIDENTIAL EXCELLENCE
            </span>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 md:py-40 bg-obsidian px-6 md:px-12 overflow-hidden" id="services">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="max-w-2xl"
              >
                <h2 className="font-serif text-4xl md:text-5xl mb-8">Our Bespoke Services</h2>
                <p className="font-sans text-lg text-neutral-400 leading-relaxed">
                  Crafting environments that resonate with the soul. We translate your vision into architectural poetry through meticulous attention to detail and material honesty.
                </p>
              </motion.div>
              <motion.a 
                href="#services"
                whileHover={{ x: 5 }}
                className="font-sans text-[10px] tracking-widest text-gold-primary border-b border-gold-primary/30 pb-2 uppercase font-bold hover:border-gold-primary transition-all"
              >
                View all services
              </motion.a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="group bg-charcoal p-12 border border-white/5 transition-all duration-700 relative overflow-hidden h-full flex flex-col justify-start"
                >
                  <div className="mb-12 relative z-10 transition-transform group-hover:-translate-y-2">
                    {service.icon}
                  </div>
                  <h3 className="font-serif text-2xl mb-6 relative z-10">{service.title}</h3>
                  <p className="text-neutral-400 font-sans leading-relaxed mb-8 relative z-10">{service.description}</p>
                  
                  {/* Decorative background icon */}
                  <div className="absolute bottom-0 right-0 overflow-hidden w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                    {service.bgIcon}
                  </div>

                  {/* Border glow effect */}
                  <div className="absolute inset-0 border border-gold-dark/0 group-hover:border-gold-dark/30 transition-colors duration-700" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Exhibition Section */}
        <section className="py-24 md:py-40 bg-black px-6 md:px-12" id="portfolio">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24">
              <span className="font-sans text-[10px] text-gold-primary tracking-[0.4em] mb-4 block uppercase font-bold">
                THE EXHIBITION
              </span>
              <h2 className="font-serif text-4xl md:text-6xl text-white">Curated Spaces</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {[
                {
                  title: "Reside in Art",
                  category: "Residential",
                  image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop",
                },
                {
                  title: "Executive Clarity",
                  category: "Commercial",
                  image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
                },
                {
                  title: "The Hand-Crafted Narrative",
                  category: "Bespoke Furnishing",
                  image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=2000&auto=format&fit=crop",
                },
                {
                  title: "Sanctuary of Light",
                  category: "Residential",
                  image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop",
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-[4/5] overflow-hidden mb-8 golden-rim">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                      <span className="text-white font-sans text-xs tracking-widest uppercase">View Project</span>
                    </div>
                  </div>
                  <span className="text-gold-primary font-sans text-[10px] tracking-widest uppercase block mb-2">{item.category}</span>
                  <h3 className="font-serif text-2xl text-white group-hover:text-gold-primary transition-colors">{item.title}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact/Inquiry Section */}
        <section className="py-24 md:py-40 bg-[#131313] relative overflow-hidden px-6 md:px-12" id="contact">
          {/* Decorative Texture Image */}
          <div className="absolute top-0 right-0 w-full h-full lg:w-1/2 opacity-10 pointer-events-none">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDA7YD1P8WbTg30agMovkqWY6YbFG_fzZCgat9paw1pXY76pgiGNzHXqT_wj-p9ZJQws6SAd5QRXgs6_Rr0eboHCf8CMc2_TTFAVvbQpf8lKE3hikYIQMeaOlfLP7S7ql9NcQD2PVwoR9LKufG81QvH0znK07Uow3y86vHfbhiOEu2etpDH3i0-cYQwY6y1QUrFrskuqxHJPb3YTceAqrHgVr0N8e0QvKhR3fudI1arjc_tUuoJwn-ITMrHGpY0bWAmk2Po8E50tsg" 
              alt="Texture Detail" 
              className="w-full h-full object-cover grayscale"
            />
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
              <div>
                <span className="font-sans text-[10px] text-gold-primary tracking-[0.4em] mb-6 block uppercase font-bold">
                  CONNECT WITH US
                </span>
                <h2 className="font-serif text-4xl md:text-6xl italic leading-tight text-white mb-12">
                  Let us transform your <br/>
                  vision into reality.
                </h2>
                
                <div className="space-y-12">
                  <div className="flex items-center gap-6 group cursor-pointer">
                    <div className="w-14 h-14 rounded-full border border-gold-dark/30 flex items-center justify-center group-hover:border-gold-dark transition-colors duration-500">
                      <Phone className="w-5 h-5 text-gold-primary" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-neutral-300 font-sans text-xl">+91 9205330889</span>
                      <span className="text-neutral-300 font-sans text-xl">+91 8826210800</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group cursor-pointer">
                    <div className="w-14 h-14 rounded-full border border-gold-dark/30 flex items-center justify-center group-hover:border-gold-dark transition-colors duration-500">
                      <Instagram className="w-5 h-5 text-gold-primary" />
                    </div>
                    <span className="text-neutral-300 font-sans text-xl">@nandiglobal</span>
                  </div>
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="golden-rim p-8 md:p-12 shadow-2xl relative"
              >
                <form className="space-y-10" onSubmit={handleFormSubmit}>
                  <div className="space-y-1">
                    <label className="font-sans text-[10px] text-gold-primary tracking-widest uppercase font-bold">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full bg-transparent border-b border-gold-dark/30 py-4 focus:outline-hidden focus:border-gold-primary transition-colors text-white placeholder:text-neutral-700" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-sans text-[10px] text-gold-primary tracking-widest uppercase font-bold">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@example.com"
                      className="w-full bg-transparent border-b border-gold-dark/30 py-4 focus:outline-hidden focus:border-gold-primary transition-colors text-white placeholder:text-neutral-700" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-sans text-[10px] text-gold-primary tracking-widest uppercase font-bold">Project Description</label>
                    <textarea 
                      rows={4}
                      name="message"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe your space and vision..."
                      className="w-full bg-transparent border-b border-gold-dark/30 py-4 focus:outline-hidden focus:border-gold-primary transition-colors text-white placeholder:text-neutral-700 resize-none" 
                    />
                  </div>

                  {submitStatus === 'success' && (
                    <p className="text-green-500 text-sm font-sans">Thank you! Your inquiry has been recorded.</p>
                  )}
                  {submitStatus === 'error' && (
                    <p className="text-red-500 text-sm font-sans">Something went wrong. Please try again.</p>
                  )}

                  <button 
                    disabled={isSubmitting}
                    className="w-full bg-gold-dark text-black py-5 font-sans font-bold text-xs tracking-widest uppercase hover:bg-gold-primary transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Thank You Section */}
        <section className="py-24 md:py-40 bg-obsidian text-center px-6 border-t border-white/5">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <Logo className="w-16 h-16 mx-auto mb-10" />
            <h2 className="font-serif text-4xl md:text-6xl mb-10 leading-tight">
              We look forward to <br/>
              <span className="italic text-gradient-gold">Working with You</span>
            </h2>
            <p className="text-neutral-400 font-sans text-lg max-w-xl mx-auto leading-relaxed">
              Our team of design consultants will review your inquiry with the utmost care. Expect a personal response within 48 hours to begin our creative journey together.
            </p>
            
            <div className="mt-16 flex items-center justify-center gap-6">
              <div className="h-[1px] w-12 bg-gold-dark/20" />
              <span className="font-sans text-[10px] tracking-widest text-gold-primary/60 uppercase font-bold">Nandi Global Standards</span>
              <div className="h-[1px] w-12 bg-gold-dark/20" />
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-obsidian border-t border-gold-dark/10 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center lg:items-start gap-12">
          <div className="space-y-6 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
              <Logo className="w-16 h-16" />
              <div className="font-serif text-xl tracking-tight text-gold-dark font-bold uppercase">NANDI GLOBAL</div>
            </div>
            <p className="font-serif text-[10px] tracking-widest text-neutral-500 uppercase">
              © 2026 NANDI GLOBAL. BESPOKE ARCHITECTURAL SOLUTIONS.
            </p>
          </div>

          <div className="space-y-4 text-center lg:text-left max-w-xs">
            <span className="font-sans text-[10px] text-neutral-600 tracking-widest uppercase font-bold">Address</span>
            <p className="text-neutral-400 text-sm leading-relaxed">
              S-221/92 Street no. 4 Vishnu Garden <br/>
              New Delhi - 110018
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-8 md:gap-12">
            <a href="#" className="font-serif text-[10px] tracking-widest text-neutral-500 uppercase hover:text-gold-dark transition-colors">Privacy Policy</a>
            <a href="#" className="font-serif text-[10px] tracking-widest text-neutral-500 uppercase hover:text-gold-dark transition-colors">Terms of Service</a>
            <a href="#" className="font-serif text-[10px] tracking-widest text-neutral-500 uppercase hover:text-gold-dark transition-colors">Press Enquiries</a>
          </nav>

          <div className="flex gap-6">
            <a href="#" className="text-neutral-600 hover:text-gold-primary transition-colors duration-300">
              <Globe className="w-5 h-5" />
            </a>
            <a href="#" className="text-neutral-600 hover:text-gold-primary transition-colors duration-300">
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a href="#" className="text-neutral-600 hover:text-gold-primary transition-colors duration-300">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
