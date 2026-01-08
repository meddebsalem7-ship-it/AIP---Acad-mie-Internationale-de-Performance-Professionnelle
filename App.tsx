
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CourseGrid from './components/CourseGrid';
import StatsSection from './components/StatsSection';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import AIAdvisor from './components/AIAdvisor';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Barre de progression
    const updateProgressBar = () => {
      const progressBar = document.getElementById('progress-bar');
      if (progressBar) {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
      }
    };

    // Animation au défilement
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Détection précise de la section active
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.5, rootMargin: "-10% 0px -70% 0px" });

    const sections = ['home', 'courses', 'about', 'contact'];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    window.addEventListener('scroll', updateProgressBar);
    
    return () => {
      window.removeEventListener('scroll', updateProgressBar);
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#030712] selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar activeSection={activeSection} />
      
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>

        <section id="stats" className="py-20 relative reveal">
          <div className="container mx-auto px-4">
            <StatsSection />
          </div>
        </section>

        <section id="courses" className="py-32 reveal">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <div className="max-w-2xl">
                <span className="text-blue-500 font-black tracking-widest uppercase text-[10px] bg-blue-500/10 px-4 py-1 rounded-full border border-blue-500/20">
                  Innovation & Savoir
                </span>
                <h2 className="text-5xl md:text-7xl font-bold mt-6 text-white leading-[1.1]">Dominez votre <br/><span className="text-gradient">Futur</span></h2>
              </div>
              <p className="text-slate-400 text-lg max-w-sm font-light">
                Des programmes certifiés conçus par des experts pour répondre aux exigences du marché tunisien.
              </p>
            </div>
            <CourseGrid />
          </div>
        </section>

        <section id="about" className="py-32 bg-slate-900/30 reveal">
          <div className="container mx-auto px-4">
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 glass-card rounded-[3rem] p-10 md:p-16 border border-white/5 relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-blue-600/20 transition-all duration-1000"></div>
                   <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">L'Excellence à Sfax</h2>
                   <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-10 font-light">
                     L'AIP Sfax redéfinit l'apprentissage professionnel en fusionnant rigueur académique et immersion pratique. Notre mission : transformer vos ambitions en succès tangibles.
                   </p>
                   <div className="grid grid-cols-2 gap-10">
                      <div>
                        <p className="text-4xl font-black text-blue-500 mb-2">98%</p>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Taux d'Employabilité</p>
                      </div>
                      <div>
                        <p className="text-4xl font-black text-blue-500 mb-2">Certifié</p>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Qualité Européenne</p>
                      </div>
                   </div>
                </div>
                <div className="lg:col-span-5 relative group">
                   <div className="absolute inset-0 bg-blue-600 rounded-[3rem] rotate-3 -z-10 group-hover:rotate-1 transition-transform duration-500 shadow-[0_0_50px_rgba(37,99,235,0.2)]"></div>
                   <div className="h-[500px] bg-slate-800 rounded-[3rem] overflow-hidden shadow-2xl relative">
                      <img 
                        src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200" 
                        alt="AIP Sfax Excellence"
                        className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:rotate-2" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/60 to-transparent"></div>
                   </div>
                </div>
             </div>
          </div>
        </section>

        <section id="testimonials" className="reveal">
          <Testimonials />
        </section>

        <section id="contact" className="py-32 reveal">
          <ContactSection />
        </section>
      </main>

      <AIAdvisor />
      <Footer />
    </div>
  );
};

export default App;
