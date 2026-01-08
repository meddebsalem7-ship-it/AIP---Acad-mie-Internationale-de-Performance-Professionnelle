
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  activeSection: string;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#home', id: 'home' },
    { name: 'Formations', href: '#courses', id: 'courses' },
    { name: 'À Propos', href: '#about', id: 'about' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed w-full z-[70] transition-all duration-500 ${scrolled ? 'top-2' : 'top-0'}`}>
      <div className="container mx-auto px-4 lg:px-12">
        <div className={`transition-all duration-500 rounded-[1.5rem] border ${
          scrolled 
          ? 'bg-[#030712]/80 border-white/10 shadow-2xl backdrop-blur-xl px-8 py-3' 
          : 'bg-transparent border-transparent px-0 py-6'
        } flex justify-between items-center h-20`}>
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/30 group-hover:rotate-12 transition-transform">A</div>
            <div className="flex flex-col">
              <span className="text-xl font-black text-white leading-none tracking-tighter">AIP</span>
              <span className="text-[10px] font-bold text-blue-500 tracking-[0.3em] uppercase">Sfax</span>
            </div>
          </a>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-5 py-2 rounded-xl text-[11px] font-black tracking-widest uppercase transition-all duration-300 ${
                  activeSection === link.id 
                    ? 'text-white bg-blue-600 shadow-lg shadow-blue-600/20' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-6">
             <button className="bg-white text-black px-8 py-3 rounded-xl text-[10px] font-black tracking-widest uppercase hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-95">
               Candidature
             </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white transition-all active:scale-90"
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu Overlay */}
      <div className={`md:hidden absolute w-full px-4 transition-all duration-500 ${isOpen ? 'top-24 opacity-100' : '-top-[500px] opacity-0'}`}>
        <div className="bg-[#030712]/95 border border-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden p-6 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block px-6 py-4 rounded-2xl text-xs font-black tracking-widest uppercase transition-all ${
                activeSection === link.id 
                  ? 'bg-blue-600 text-white' 
                  : 'text-slate-400 hover:bg-white/5'
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-white/10">
            <button className="w-full bg-white text-black py-5 rounded-2xl font-black text-xs tracking-widest uppercase shadow-xl active:scale-95">
              S'inscrire Maintenant
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
