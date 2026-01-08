
import React, { useState, useEffect } from 'react';
import { COURSES } from '../constants';
import { Course } from '../types';

const CourseGrid: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // Verrouiller le scroll quand le modal est ouvert
  useEffect(() => {
    if (selectedCourse) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [selectedCourse]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {COURSES.map((course) => (
          <div 
            key={course.id} 
            onClick={() => setSelectedCourse(course)}
            className="group glass-card rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_40px_80px_-15px_rgba(37,99,235,0.25)] flex flex-col cursor-pointer"
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={course.image} 
                alt={course.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-60"></div>
              <div className="absolute top-6 left-6">
                <span className="px-4 py-1.5 bg-blue-600/90 backdrop-blur-md rounded-full text-[10px] font-black text-white tracking-widest uppercase shadow-xl">
                  {course.category}
                </span>
              </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex items-center gap-4 mb-4 text-slate-500 text-[10px] font-bold tracking-widest uppercase">
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  {course.duration}
                </span>
                <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                <span>{course.level}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors leading-tight">
                {course.title}
              </h3>
              <p className="text-slate-400 text-sm mb-8 leading-relaxed font-light line-clamp-2">
                {course.description}
              </p>
              <div className="mt-auto">
                <button className="flex items-center gap-3 text-white font-black text-xs tracking-widest uppercase group-hover:gap-5 transition-all">
                  VOIR LES DÉTAILS
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedCourse(null)}
        >
          <div className="absolute inset-0 bg-[#030712]/80 backdrop-blur-[40px] transition-opacity duration-500 animate-in fade-in"></div>
          
          <div 
            className="relative w-full max-w-6xl max-h-[90vh] bg-[#080d1a] border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] animate-in zoom-in duration-300 flex flex-col lg:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={() => setSelectedCourse(null)}
              className="absolute top-8 right-8 z-20 w-12 h-12 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl flex items-center justify-center text-white transition-all hover:rotate-90"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            {/* Modal Image Section */}
            <div className="lg:w-1/2 h-64 lg:h-auto relative overflow-hidden">
              <img 
                src={selectedCourse.image} 
                className="w-full h-full object-cover" 
                alt={selectedCourse.title}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#080d1a] via-transparent to-transparent hidden lg:block"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-transparent to-transparent lg:hidden"></div>
              
              <div className="absolute bottom-10 left-10 text-white z-10">
                <span className="px-5 py-2 bg-blue-600 rounded-full text-[10px] font-black tracking-[0.2em] uppercase shadow-2xl">
                  {selectedCourse.category}
                </span>
              </div>
            </div>

            {/* Modal Content Section */}
            <div className="lg:w-1/2 p-10 md:p-16 overflow-y-auto">
              <div className="flex items-center gap-6 mb-8 text-slate-500 text-xs font-bold tracking-widest uppercase">
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  {selectedCourse.duration}
                </span>
                <span className="w-1.5 h-1.5 bg-slate-800 rounded-full"></span>
                <span>{selectedCourse.level}</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-white mb-10 leading-tight">
                {selectedCourse.title}
              </h2>

              <div className="space-y-8">
                <div>
                  <h4 className="text-blue-500 font-black text-[10px] tracking-widest uppercase mb-4">Aperçu du Programme</h4>
                  <p className="text-slate-300 text-lg leading-relaxed font-light italic border-l-2 border-blue-500/30 pl-6">
                    "{selectedCourse.description}"
                  </p>
                </div>

                <div>
                  <h4 className="text-blue-500 font-black text-[10px] tracking-widest uppercase mb-4">Détails de la Formation</h4>
                  <p className="text-slate-400 text-base leading-loose font-light">
                    {selectedCourse.longDescription}
                  </p>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row gap-6">
                  <button className="px-12 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black text-xs tracking-widest uppercase transition-all shadow-xl shadow-blue-600/20 active:scale-95">
                    S'inscrire à cette session
                  </button>
                  <button className="px-12 py-5 border border-slate-800 hover:border-slate-700 text-white rounded-2xl font-black text-xs tracking-widest uppercase transition-all bg-white/5 active:scale-95">
                    Télécharger le PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CourseGrid;
