/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Building2, 
  Phone, 
  Sparkles, 
  Globe, 
  Instagram, 
  MoveRight,
  Layout,
  Instagram as InstagramIcon,
  Facebook,
  Wind,
  ThermometerSnowflake,
  Settings,
  ShieldCheck,
  CheckCircle2,
  Factory,
  Hotel,
  Hospital,
  ShoppingBag,
  Briefcase,
  Mail,
  MapPin
} from 'lucide-react';
import React, { useState, useEffect } from 'react';

const navLinks = [
  { name: 'Home', href: '#top' },
  { name: 'About Us', href: '#about' },
  { name: 'Industries', href: '#industries' },
  { name: 'Contact Us', href: '#contact' }
];

const serviceCategories = [
  {
    category: "HVAC Engineering",
    icon: <Wind className="w-6 h-6 text-gold-primary/80" />,
    items: [
      "VRV / VRF Technology",
      "Precision Ducting",
      "Industrial Ventilation",
      "Climate Control Control"
    ]
  },
  {
    category: "Infrastructure",
    icon: <Settings className="w-6 h-6 text-gold-primary/80" />,
    items: [
      "Heavy-Duty Support",
      "Installation Systems",
      "Unit Shielding",
      "Structural Accessory"
    ]
  },
  {
    category: "Technical Support",
    icon: <ShieldCheck className="w-6 h-6 text-gold-primary/80" />,
    items: [
      "Site Calibration",
      "Systems Coordination",
      "Execution Management",
      "Maintenance Sched."
    ]
  }
];

const industries = [
  { name: "Residential", icon: <Home className="w-6 h-6" /> },
  { name: "Commercial", icon: <Building2 className="w-6 h-6" /> },
  { name: "Retail", icon: <ShoppingBag className="w-6 h-6" /> },
  { name: "Hospitality", icon: <Hotel className="w-6 h-6" /> },
  { name: "Offices", icon: <Briefcase className="w-6 h-6" /> },
  { name: "Healthcare", icon: <Hospital className="w-6 h-6" /> }
];

const whyUs = [
  { title: "Premium Quality Standards", description: "Uncompromising precision in every installation and component." },
  { title: "Reliable Project Support", description: "Dedicated coordination from site assessment to final execution." },
  { title: "Precision-Crafted Infrastructure", description: "Bespoke mounting and protection systems designed for longevity." },
  { title: "Timely Execution", description: "Meeting project milestones with professional efficiency and accuracy." }
];

const heroBackgrounds = [
  "https://raw.githubusercontent.com/deekshaaa560/Product-Images/main/Screenshot%202026-05-20%20133017.png",
  "https://raw.githubusercontent.com/deekshaaa560/Product-Images/main/Screenshot%202026-05-20%20132937.png",
  "https://raw.githubusercontent.com/deekshaaa560/Product-Images/main/Screenshot%202026-05-20%20132916.png",
  "https://raw.githubusercontent.com/deekshaaa560/Product-Images/main/Screenshot%202026-05-07%20112421.png"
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
  const [activeNav, setActiveNav] = useState('Home');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | 'success' | 'error'>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroBackgrounds.length);
    }, 6000); // cycle every 6 seconds for a comfortable read/view
    return () => clearInterval(timer);
  }, []);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const scriptURL = 'https://script.google.com/macros/s/AKfycbwtKOLGw1nTF2bWsU0q5gPWyBAamb519ZWOWTxn6xV3MZpqI97I7-m1ATvTYTJaH7owqA/exec';
    
    try {
      const formElement = e.currentTarget as HTMLFormElement;
      const data = new FormData(formElement);
      
      const phoneValue = formData.phone;
      const phoneKeys = [
        'phone', 'Phone', 'Phone Number', 'phone number', 'Phone_Number', 'phone_number',
        'phoneNumber', 'PhoneNumber', 'Contact', 'contact', 'Mobile', 'mobile',
        'Mobile Number', 'mobile number', 'Mobile_Number', 'mobile_number',
        'mobileNumber', 'MobileNumber', 'tel', 'Tel', 'telephone', 'Telephone',
        'phone_no', 'Phone_No', 'phoneNo', 'PhoneNo', 'ph', 'Ph', 'ph_no', 'Ph_No'
      ];
      
      phoneKeys.forEach(key => {
        data.set(key, phoneValue);
      });
      
      // Ensure other fields also support popular sheet header schemas
      const messageValue = formData.message;
      const messageKeys = ['message', 'Message', 'Project Details', 'project details', 'Project_Details', 'project_details', 'details', 'Details'];
      messageKeys.forEach(key => {
        data.set(key, messageValue);
      });

      const nameValue = formData.name;
      const nameKeys = ['name', 'Name', 'FullName', 'Full Name', 'full name', 'fullname'];
      nameKeys.forEach(key => {
        data.set(key, nameValue);
      });

      const emailValue = formData.email;
      const emailKeys = ['email', 'Email', 'Email Address', 'email address', 'Email_Address', 'email_address'];
      emailKeys.forEach(key => {
        data.set(key, emailValue);
      });

      // Convert FormData to URLSearchParams (application/x-www-form-urlencoded) for maximum Google Sheet App Script compatibility
      const urlEncodedData = new URLSearchParams();
      data.forEach((value, key) => {
        urlEncodedData.append(key, value as string);
      });

      await fetch(scriptURL, { 
        method: 'POST', 
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: urlEncodedData
      });

      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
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
      const sections = ['top', 'about', 'industries', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            const navName = section === 'top' ? 'Home' : 
                            section === 'about' ? 'About Us' : 
                            section === 'industries' ? 'Industries' : 'Contact Us';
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
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${scrolled ? 'bg-black/90 backdrop-blur-md border-gold-dark/10 shadow-lg' : 'bg-black/45 border-white/5'}`}>
        {/* Top Info Bar */}
        <div className="border-b border-white/5 bg-black/40 py-2.5 px-6 md:px-12">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-2 text-neutral-400 font-sans text-[10px] tracking-wider uppercase font-medium">
            <a 
              href="https://www.google.com/maps/search/?api=1&query=S-221%2F92+Street+no.+4+Vishnu+Garden+New+Delhi+110018"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-center lg:text-left hover:text-white transition-colors duration-300"
            >
              <MapPin className="w-3.5 h-3.5 text-gold-primary shrink-0" />
              <span>S-221/92 Street no. 4 Vishnu Garden, New Delhi - 110018</span>
            </a>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              <a href="tel:+919205330889" className="flex items-center gap-1.5 hover:text-white transition-colors duration-300">
                <Phone className="w-3.5 h-3.5 text-gold-primary" />
                +91 9205330889
              </a>
              <span className="text-white/10 hidden md:inline">|</span>
              <a href="tel:+918826210800" className="flex items-center gap-1.5 hover:text-white transition-colors duration-300">
                <Phone className="w-3.5 h-3.5 text-gold-primary" />
                +91 8826210800
              </a>
              <span className="text-white/10 hidden md:inline">|</span>
              <a href="https://instagram.com/nandiglobal" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors duration-300 font-sans text-[10px] select-all uppercase tracking-wider">
                <Instagram className="w-3.5 h-3.5 text-gold-primary shrink-0" />
                @nandiglobal
              </a>
            </div>
          </div>
        </div>

        {/* Main Nav Bar */}
        <div className={`px-6 md:px-12 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}>
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <button 
              onClick={() => scrollToSection('top')}
              className="flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <Logo className="w-10 h-10 md:w-12 md:h-12" />
              <div className="font-serif text-lg md:text-xl tracking-[0.25em] text-neutral-200 font-light uppercase transition-colors hover:text-white">
                NANDI GLOBAL
              </div>
            </button>
            
            <nav className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveNav(link.name);
                    scrollToSection(link.href.replace('#', ''));
                  }}
                  className={`font-sans tracking-[0.25em] uppercase text-[11px] md:text-xs font-light transition-colors relative py-1.5 group ${
                    activeNav === link.name ? 'text-gold-primary' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {link.name}
                  {activeNav === link.name && (
                    <span className="absolute -bottom-2 left-0 right-0 h-[1.5px] bg-gold-primary" />
                  )}
                  <span className="absolute -bottom-2 left-0 right-0 h-[1.5px] bg-gold-primary/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center overflow-hidden" id="top">
          <div className="absolute inset-0 z-0 overflow-hidden select-none">
            <AnimatePresence initial={false}>
              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0, x: "100%" }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: "-100%" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 w-full h-full"
              >
                <img 
                  src={heroBackgrounds[currentImageIndex]}
                  alt="Premium HVAC Solutions and Turnkey Infrastructure" 
                  className="w-full h-full object-cover brightness-[0.65]"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </AnimatePresence>
            {/* Elegant dark overlay gradients to guarantee premium styling and high-contrast text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/20 to-transparent z-[1]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10 z-[1]" />
          </div>
          
          <div className="container mx-auto px-6 md:px-12 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="max-w-4xl"
            >
              <span className="font-sans text-[10px] text-gold-primary/80 mb-8 block tracking-[0.6em] uppercase font-semibold">
                NANDI GLOBAL
              </span>
              <h1 className="font-serif text-5xl md:text-8xl lg:text-[92px] text-white mb-12 leading-[1.05] font-extralight tracking-tight">
                Premium HVAC Solutions & <br/>
                <span className="italic text-neutral-300 font-light">Climate Infrastructure</span>
              </h1>
              
              <p className="text-neutral-400 font-sans text-lg md:text-xl max-w-3xl mb-16 leading-relaxed font-light tracking-wide">
                Delivering refined HVAC solutions, installation systems, and climate support infrastructure for residential, commercial, and industrial spaces.
              </p>

              <div className="flex">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  onClick={() => scrollToSection('contact')}
                  className="bg-gold-primary hover:bg-gold-primary/95 text-black px-14 py-6 font-sans font-light text-xs tracking-[0.3em] flex items-center gap-8 group uppercase transition-all cursor-pointer rounded-sm"
                >
                  Contact Us
                  <MoveRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </div>
            </motion.div>
          </div>



          {/* Premium Slideshow Carousel Pagination Control */}
          <div className="absolute bottom-12 right-6 md:right-12 flex gap-3 items-center z-20">
            {heroBackgrounds.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className="group flex flex-col items-center focus:outline-hidden py-2 cursor-pointer"
                aria-label={`Go to slide ${idx + 1}`}
              >
                <div className="h-[3px] w-10 md:w-14 bg-white/10 rounded-full overflow-hidden transition-all duration-300 relative">
                  <div 
                    className={`absolute inset-0 bg-gold-primary transition-all duration-700 origin-left ${
                      idx === currentImageIndex ? 'scale-x-100' : 'scale-x-0'
                    }`} 
                  />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Solutions Section */}
        <section className="py-32 md:py-52 bg-obsidian px-6 md:px-12 overflow-hidden" id="solutions">
          <div className="max-w-7xl mx-auto flex flex-col gap-32">
            <div className="flex flex-col items-end gap-10 w-full col-span-full">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="max-w-4xl flex flex-col md:flex-row gap-8 md:gap-16 items-start text-left ml-auto"
              >
                <div className="shrink-0">
                  <Logo className="w-20 h-20 md:w-28 md:h-28 rounded-xl shadow-2xl border border-white/10" />
                </div>
                <div className="flex-1">
                  <span className="font-sans text-[10px] text-neutral-500 tracking-[0.6em] mb-6 block uppercase font-semibold">OUR SPECIALIZATION</span>
                  <h2 className="font-serif text-5xl md:text-7xl mb-10 text-white font-extralight tracking-tight leading-none">Refined HVAC Infrastructure</h2>
                  <p className="font-sans text-lg md:text-xl text-neutral-400 font-light leading-relaxed max-w-2xl">
                    We handle serious climate infrastructure with project-focused precision. Committed to delivering modern HVAC solutions with a focus on durability, technical reliability, and long-term performance standards.
                  </p>
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {serviceCategories.map((cat, index) => (
                <motion.div
                  key={cat.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-charcoal/50 p-12 md:p-14 border border-white/5 transition-all duration-500 relative overflow-hidden h-full flex flex-col justify-start min-h-[400px]"
                >
                  <div className="mb-12 text-neutral-400 group-hover:text-gold-primary transition-colors duration-500">
                    {cat.icon}
                  </div>
                  <h3 className="font-serif text-2xl mb-10 text-neutral-200 group-hover:text-white transition-colors font-light tracking-wide">{cat.category}</h3>
                  <ul className="space-y-5">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-center gap-4 text-neutral-500 font-sans text-sm group-hover:text-neutral-300 transition-colors font-light tracking-wide">
                        <div className="w-1 h-[1px] bg-gold-primary/20 group-hover:bg-gold-primary/60 transition-colors" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="absolute top-0 right-0 p-4 font-mono text-[8px] text-neutral-800 tracking-widest uppercase">
                    Spec 0{index + 1}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="py-32 md:py-52 bg-black px-6 md:px-12 border-t border-white/5 whitespace-normal">
          <div className="max-w-7xl mx-auto">
            {/* Main Brand Story Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
              {/* Left Column: Title & Founder Legacy */}
              <div className="lg:col-span-5 space-y-12">
                <div>
                  <span className="font-sans text-[10px] text-neutral-500 tracking-[0.6em] mb-6 block uppercase font-semibold text-left">ESTABLISHED 2026</span>
                  <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-extralight tracking-tight leading-[1.05] mb-10">About <br className="hidden lg:inline"/>Nandi Global</h2>
                </div>
                
                {/* Founder Tribute Card */}
                <div className="bg-charcoal/30 border border-white/5 p-8 relative overflow-hidden rounded-lg">
                  <div className="absolute top-0 left-0 w-[2px] h-full bg-gold-primary/40" />
                  <span className="text-[9px] font-mono text-gold-primary/60 tracking-wider block mb-3 uppercase font-medium">FOUNDATIONAL HERITAGE</span>
                  <p className="text-neutral-400 font-serif italic text-base leading-relaxed mb-4">
                    "Carrying forward the vision and foundational values of our founder, Late Shri Gyanender, by bringing world-class turnkey infrastructure and lifestyle solutions to modern spaces."
                  </p>
                  <span className="text-neutral-500 font-sans text-xs font-semibold block">— Late Shri Gyanender, Founder</span>
                </div>
              </div>

              {/* Right Column: Full Professional Text */}
              <div className="lg:col-span-7 space-y-12">
                <p className="font-sans text-lg md:text-2xl text-neutral-300 leading-relaxed font-light text-left tracking-wide">
                  Welcome to <strong className="text-white font-medium">Nandi Global</strong>, where engineering precision meets sophisticated design. Established in 2026 as a specialized venture of our esteemed parent company, <strong className="text-white font-medium">Nandi International</strong>, we proudly carry forward the vision and foundational values of our founder, Late Shri Gyanender, by bringing world-class turnkey infrastructure and lifestyle solutions to modern spaces.
                </p>
                
                <p className="font-sans text-base md:text-lg text-neutral-400 leading-relaxed font-light text-left tracking-wide">
                  With an absolute commitment to quality, efficiency, and professional execution, we have rapidly positioned ourselves as a trusted partner for premium residences, hospitality venues, and commercial developments. By leveraging the deep industry heritage of Nandi International, we have forged strategic partnerships with the world's most elite brands, showcasing a curated portfolio of global leaders including Mitsubishi Electric, Mitsubishi Heavy Industries, Daikin, and Jaquar.
                </p>

                <p className="font-sans text-base md:text-lg text-neutral-400 leading-relaxed border-l border-gold-primary/20 pl-6 italic text-left font-light tracking-wide">
                  Whether you are looking for advanced air conditioning, ventilation systems, or comprehensive turnkey solutions, Nandi Global integrates high-performance technology with timeless elegance to deliver flawless, complete space transformations.
                </p>
              </div>
            </div>

            {/* Strategic Brand Partners Showcase */}
            <div className="mt-36 pt-24 border-t border-white/5">
              <span className="font-sans text-[10px] text-neutral-500 tracking-[0.6em] mb-14 block uppercase font-semibold text-center">STRATEGIC BRAND PARTNERS</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch justify-items-center">
                {[
                  { 
                    name: "Mitsubishi Electric", 
                    detail: "Advanced Climate Systems",
                    logo: (
                      <div className="h-10 flex items-center justify-center mb-3">
                        <img 
                          src="https://raw.githubusercontent.com/deekshaaa560/Product-Images/main/Screenshot%202026-05-20%20140755.png" 
                          alt="Mitsubishi Electric" 
                          className="max-h-8 w-auto object-contain transition-all duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )
                  },
                  { 
                    name: "Mitsubishi Heavy Industries", 
                    detail: "Heavy-Duty HVAC Tech",
                    logo: (
                      <div className="h-10 flex items-center justify-center mb-3">
                        <img 
                          src="https://raw.githubusercontent.com/deekshaaa560/Product-Images/main/Screenshot%202026-05-20%20140826.png" 
                          alt="Mitsubishi Heavy Industries" 
                          className="max-h-8 w-auto object-contain transition-all duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )
                  },
                  { 
                    name: "Daikin", 
                    detail: "VRV & VRF Climate",
                    logo: (
                      <div className="h-10 flex items-center justify-center mb-3">
                        <img 
                          src="https://raw.githubusercontent.com/deekshaaa560/Product-Images/main/Screenshot%202026-05-20%20140847.png" 
                          alt="Daikin" 
                          className="max-h-8 w-auto object-contain transition-all duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )
                  },
                  { 
                    name: "Jaquar", 
                    detail: "Premium Sanitary & Spas",
                    logo: (
                      <div className="h-10 flex items-center justify-center mb-3">
                        <img 
                          src="https://raw.githubusercontent.com/deekshaaa560/Product-Images/main/Screenshot%202026-05-20%20140957.png" 
                          alt="Jaquar" 
                          className="max-h-8 w-auto object-contain transition-all duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )
                  }
                ].map((partner) => (
                  <div key={partner.name} className="flex flex-col items-center justify-center p-6 bg-charcoal/30 border border-white/5 w-full text-center hover:border-gold-primary/20 hover:bg-charcoal/40 transition-all duration-300 group rounded-lg">
                    {partner.logo}
                    <span className="font-mono text-[9px] text-neutral-500 uppercase mt-2 tracking-wider group-hover:text-gold-primary transition-colors">
                      {partner.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* In-view Performance Standard section */}
            <div className="mt-44 pt-32 border-t border-white/5">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-32 items-center">
                <div>
                  <span className="font-sans text-[10px] text-neutral-500 tracking-[0.6em] mb-6 block uppercase font-semibold text-left">THE ADVANTAGE</span>
                  <h2 className="font-serif text-5xl md:text-7xl text-white mb-16 text-left font-light tracking-tight leading-tight">Performance Standards</h2>
                  <div className="space-y-12">
                    {whyUs.map((item, idx) => (
                      <motion.div 
                        key={item.title}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex gap-8"
                      >
                        <div className="w-6 h-6 border border-gold-primary/25 flex items-center justify-center shrink-0 mt-1.5">
                          <div className="w-1.5 h-1.5 bg-gold-primary/80" />
                        </div>
                        <div>
                          <h4 className="text-neutral-100 font-serif text-2xl mb-3 text-left font-light tracking-wide">{item.title}</h4>
                          <p className="text-neutral-400 font-sans text-[15px] leading-relaxed text-left font-light tracking-wide">{item.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <div className="relative group">
                  <div className="aspect-square golden-rim overflow-hidden border border-white/5 ring-1 ring-white/5 rounded-lg">
                    <img 
                      src="https://raw.githubusercontent.com/deekshaaa560/Product-Images/main/Screenshot%202026-05-20%20153710.png" 
                      alt="Industrial Cooling Infrastructure" 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gold-dark/5 mix-blend-overlay group-hover:bg-transparent transition-all duration-700" />
                  </div>
                  

                  <div className="hidden">
                     <div className="space-y-6">
                        <div>
                          <span className="text-gold-primary/60 font-mono text-[10px] tracking-widest block mb-1">TOLERANCE</span>
                          <div className="text-white font-serif text-2xl font-bold">±0.2mm</div>
                          <div className="h-[1px] w-full bg-white/5 mt-2" />
                        </div>
                        <div>
                          <span className="text-gold-primary/60 font-mono text-[10px] tracking-widest block mb-1">DURABILITY</span>
                          <div className="text-white font-serif text-2xl font-bold">25Y+</div>
                          <div className="h-[1px] w-full bg-white/5 mt-2" />
                        </div>
                        <div>
                          <p className="text-neutral-500 font-mono text-[10px] font-normal tracking-widest leading-tight">
                            ENGINEERED FOR <br/>
                            <span className="text-gold-primary/80">MAXIMUM RELIABILITY</span>
                          </p>
                        </div>
                     </div>
                  </div>

                  {/* Second overlay to fill top right */}
                  <div className="absolute -top-6 -right-6 h-32 w-32 border-t border-r border-gold-primary/10 -z-0" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who We Serve Section */}
        <section className="py-32 md:py-52 bg-obsidian px-6 md:px-12 border-t border-white/5" id="industries">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32 items-start">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-left"
              >
                <span className="font-sans text-[10px] text-neutral-500 tracking-[0.6em] mb-6 block uppercase font-semibold">CLIENTELE FOCUS</span>
                <h2 className="font-serif text-5xl md:text-7xl text-white mb-8 font-light tracking-tight leading-none">Who We Serve</h2>
                <div className="h-[1px] w-24 bg-gold-primary/30 mb-8" />
              </motion.div>
              <div className="text-left space-y-6">
                <p className="text-neutral-300 font-sans text-lg md:text-xl leading-relaxed mb-8 font-light tracking-wide">
                  Nandi Global provides specialized HVAC expertise to a broad spectrum of stakeholders who demand more than just standard cooling. We cater to those prioritizing technical integrity and long-term asset value.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 text-sm text-neutral-500 font-sans">
                  <div className="flex items-start gap-4">
                     <span className="text-gold-primary font-bold">01.</span>
                     <p><span className="text-neutral-300 font-bold block mb-1">Facility Managers</span> Seeking reliable maintenance and energy-efficient cooling infrastructure.</p>
                  </div>
                  <div className="flex items-start gap-4">
                     <span className="text-gold-primary font-bold">02.</span>
                     <p><span className="text-neutral-300 font-bold block mb-1">Architects & Engineers</span> Requiring precision coordination for complex HVAC layouts.</p>
                  </div>
                  <div className="flex items-start gap-4">
                     <span className="text-gold-primary font-bold">03.</span>
                     <p><span className="text-neutral-300 font-bold block mb-1">Development Firms</span> Aiming for premium climate solutions in high-end residential and commercial builds.</p>
                  </div>
                  <div className="flex items-start gap-4">
                     <span className="text-gold-primary font-bold">04.</span>
                     <p><span className="text-neutral-300 font-bold block mb-1">Hospitality Groups</span> Demanding discreet, high-performance ventilation and guest comfort systems.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {industries.map((ind, idx) => (
                <motion.div
                  key={ind.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.02)" }}
                  className="bg-charcoal/30 p-8 border border-white/5 group transition-all duration-300 flex flex-col items-center justify-center"
                >
                  <div className="mb-6 flex justify-center text-neutral-600 group-hover:text-gold-primary/80 transition-colors duration-500">
                    {ind.icon}
                  </div>
                  <span className="font-sans text-[10px] tracking-widest uppercase text-neutral-500 group-hover:text-neutral-200 transition-colors">{ind.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Project Section (Redesigned as Infrastructure/Execution) */}
        <section className="py-32 md:py-52 bg-black px-6 md:px-12" id="execution">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-10">
              <div className="text-left">
                <span className="font-sans text-[10px] text-gold-primary tracking-[0.6em] mb-6 block uppercase font-semibold">
                  PROJECT EXECUTION
                </span>
                <h2 className="font-serif text-5xl md:text-[68px] lg:text-[80px] text-white font-extralight tracking-tight leading-none">Execution Standards</h2>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {[
                {
                  title: "Outdoor Ventilation",
                  category: "Engineering Integration",
                  spec: "EXT-VEN-09",
                  image: "https://raw.githubusercontent.com/deekshaaa560/Product-Images/main/Screenshot%202026-05-20%20143619.png",
                },
                {
                  title: "Commercial Ducting",
                  category: "Precision Installation",
                  spec: "DCT-SYS-22",
                  image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
                },
                {
                  title: "Rooftop Infrastructure",
                  category: "Structural Execution",
                  spec: "EXT-PLT-14",
                  image: "https://raw.githubusercontent.com/deekshaaa560/Product-Images/main/Screenshot%202026-05-20%20143505.png",
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-video overflow-hidden mb-8 border border-white/5">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-neutral-500 font-sans text-[10px] tracking-[0.25em] uppercase block mb-3">{item.category}</span>
                  <h3 className="font-serif text-2xl text-neutral-200 group-hover:text-white transition-colors font-light tracking-wide">{item.title}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact/Inquiry Section */}
        <section className="py-32 md:py-52 bg-[#131313] relative overflow-hidden px-6 md:px-12" id="contact">
          {/* Decorative Texture Image */}
          <div className="absolute top-0 right-0 w-full h-full lg:w-1/2 opacity-10 pointer-events-none">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDA7YD1P8WbTg30agMovkqWY6YbFG_fzZCgat9paw1pXY76pgiGNzHXqT_wj-p9ZJQws6SAd5QRXgs6_Rr0eboHCf8CMc2_TTFAVvbQpf8lKE3hikYIQMeaOlfLP7S7ql9NcQD2PVwoR9LKufG81QvH0znK07Uow3y86vHfbhiOEu2etpDH3i0-cYQwY6y1QUrFrskuqxHJPb3YTceAqrHgVr0N8e0QvKhR3fudI1arjc_tUuoJwn-ITMrHGpY0bWAmk2Po8E50tsg" 
              alt="Texture Detail" 
              className="w-full h-full object-cover grayscale"
            />
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-32 items-center">
              <div>
                <span className="font-sans text-[10px] text-neutral-500 tracking-[0.6em] mb-8 block uppercase font-semibold">
                  CONNECT WITH US
                </span>
                <h2 className="font-serif text-5xl md:text-7xl leading-[1.1] text-white mb-16 font-light tracking-tight">
                  Technical climate support <br/>
                  starting with a brief.
                </h2>
                
                <div className="space-y-12">
                  <div className="flex items-center gap-6 group cursor-pointer">
                    <div className="w-14 h-14 rounded-full border border-white/5 flex items-center justify-center group-hover:border-gold-primary/30 transition-colors duration-500">
                      <Phone className="w-5 h-5 text-neutral-500 group-hover:text-gold-primary/80" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-neutral-400 font-sans text-lg group-hover:text-neutral-200">+91 9205330889</span>
                      <span className="text-neutral-400 font-sans text-lg group-hover:text-neutral-200">+91 8826210800</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group cursor-pointer">
                    <div className="w-14 h-14 rounded-full border border-white/5 flex items-center justify-center group-hover:border-gold-primary/30 transition-colors duration-500">
                      <Instagram className="w-5 h-5 text-neutral-500 group-hover:text-gold-primary/80" />
                    </div>
                    <span className="text-neutral-400 font-sans text-lg group-hover:text-neutral-200">@nandiglobal</span>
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
                    <label className="font-sans text-[10px] text-gold-primary tracking-widest uppercase font-bold">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full bg-transparent border-b border-gold-dark/30 py-4 focus:outline-hidden focus:border-gold-primary transition-colors text-white placeholder:text-neutral-700" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-sans text-[10px] text-gold-primary tracking-widest uppercase font-bold">How can we help you?</label>
                    <textarea 
                      rows={4}
                      name="message"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe your site requirements..."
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
        <section className="py-32 md:py-52 bg-obsidian text-center px-6 border-t border-white/5">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <Logo className="w-16 h-16 mx-auto mb-12" />
            <h2 className="font-serif text-5xl md:text-8xl mb-12 leading-tight font-extralight tracking-tight">
              We look forward to <br/>
              <span className="italic text-gradient-gold font-light">Working with You</span>
            </h2>
            <p className="text-neutral-400 font-sans text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light tracking-wide">
              Our technical team will review your project requirements with precision. Expect a detailed response within 48 hours to begin our professional collaboration.
            </p>
            
            <div className="mt-16 flex items-center justify-center gap-6">
              <div className="h-[1px] w-12 bg-white/5" />
              <span className="font-sans text-[10px] tracking-widest text-neutral-600 uppercase font-bold">Nandi Global Process Standards</span>
              <div className="h-[1px] w-12 bg-white/5" />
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
              © 2026 NANDI GLOBAL. PREMIUM HVAC SOLUTIONS & CLIMATE INFRASTRUCTURE.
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
