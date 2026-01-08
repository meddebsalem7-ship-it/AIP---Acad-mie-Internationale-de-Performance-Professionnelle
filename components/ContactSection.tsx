
import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-5 border border-slate-100">
        <div className="lg:col-span-2 bg-blue-600 p-12 text-white">
          <h2 className="text-4xl font-bold mb-8">Contactez l'AIP</h2>
          <p className="opacity-80 mb-12 text-lg">Nos conseillers sont disponibles pour répondre à vos questions et planifier votre parcours de formation.</p>
          
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <div>
                <p className="font-bold">Notre Siège</p>
                <p className="opacity-80">Km 0.5, Rue de l'Aéroport, Sfax, Tunisie</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              </div>
              <div>
                <p className="font-bold">Téléphone</p>
                <p className="opacity-80">+216 74 222 333 / +216 22 111 222</p>
              </div>
            </div>
          </div>

          <div className="mt-20 flex gap-4">
            {['Facebook', 'LinkedIn', 'Instagram'].map((social) => (
              <a key={social} href="#" className="px-4 py-2 bg-white/10 rounded-full text-xs font-bold hover:bg-white/20 transition-all">{social}</a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 p-12 bg-white">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Nom Complet</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="Dr. Ahmed" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Email Professionnel</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="ahmed@compagnie.tn" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Sujet d'intérêt</label>
              <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white">
                <option>Sélectionner une formation</option>
                <option>Management & Leadership</option>
                <option>Lean Manufacturing</option>
                <option>RH & Soft Skills</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Votre Message</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="Comment pouvons-nous vous aider ?"></textarea>
            </div>

            <button className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-all shadow-xl">
              Envoyer la demande
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
