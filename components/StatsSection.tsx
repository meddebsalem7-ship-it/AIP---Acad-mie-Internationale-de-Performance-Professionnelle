
import React from 'react';
import { STATS } from '../constants';

const StatsSection: React.FC = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
      {STATS.map((stat, idx) => (
        <div key={idx} className="glass-card p-10 rounded-[2.5rem] border-slate-800/50 hover:border-blue-500/30 transition-all group">
          <div className="flex flex-col items-center text-center">
            <p className="text-5xl md:text-6xl font-black text-white mb-2 group-hover:scale-110 transition-transform">
              {stat.value.includes('+') ? (
                <>
                  {stat.value.replace('+', '')}<span className="text-blue-500">+</span>
                </>
              ) : stat.value}
            </p>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-2">
              {stat.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsSection;
