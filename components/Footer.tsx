
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#030712] border-t border-white/5 py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-blue-500/20">A</div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-white tracking-tighter">AIP <span className="text-blue-500">SFAX</span></span>
                <span className="text-[10px] font-bold text-slate-500 tracking-[0.3em] uppercase">Excellence Pro</span>
              </div>
            </div>
            <p className="text-slate-400 max-w-sm mb-8 leading-relaxed font-light">
              L'excellence au service de la performance. Nous formons les leaders de demain à Sfax et dans toute l'Afrique du Nord avec des standards internationaux.
            </p>
            <div className="flex gap-4">
              {['FB', 'LN', 'IG'].map(s => (
                <a key={s} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-black text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all">
                  {s}
                </a>
              ))}
            </div>
          </div>
          
          {/* Navigation Columns */}
          <div>
            <h4 className="font-black text-white text-[11px] tracking-[0.2em] uppercase mb-8">Navigation</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li><a href="#home" className="hover:text-blue-500 transition-colors">Accueil</a></li>
              <li><a href="#courses" className="hover:text-blue-500 transition-colors">Formations</a></li>
              <li><a href="#about" className="hover:text-blue-500 transition-colors">L'Académie</a></li>
              <li><a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white text-[11px] tracking-[0.2em] uppercase mb-8">Support</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li><a href="#" className="hover:text-blue-500 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Certifications</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Espace Candidat</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Confidentialité</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} AIP Académie Internationale - Sfax, Tunisie.
          </p>
          <div className="flex items-center gap-8">
            <span className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">Design d'Excellence</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">Systèmes Opérationnels</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
