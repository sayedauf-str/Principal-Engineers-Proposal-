import React from 'react';
import { 
  Award, 
  Building2, 
  Users, 
  TrendingUp, 
  ShieldCheck,
  CheckCircle2,
  Rocket,
  Target,
  Zap,
  Workflow
} from 'lucide-react';
import { motion } from 'motion/react';

const OUTCOMES = [
  {
    category: 'Departmental',
    title: 'Reduced Single Point of Failure',
    desc: 'Knowledge is decentralized across 3 PE-led clusters. HOD absence no longer stops production.',
    icon: ShieldCheck,
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10'
  },
  {
    category: 'Leadership',
    title: 'Accelerated Mentorship',
    desc: 'Junior and Senior engineers get direct, daily technical steering from PEs and Lead Engineers.',
    icon: Users,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10'
  },
  {
    category: 'Business',
    title: 'Scalability for Growth',
    desc: 'New market tiers can be added by simply creating a new PE cluster without impacting existing pods.',
    icon: TrendingUp,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10'
  },
  {
    category: 'Technical',
    title: 'Quality-First Culture',
    desc: 'Cross-check system forces a peer-review culture that catches risks before they leave the office.',
    icon: Award,
    color: 'text-pink-400',
    bg: 'bg-pink-500/10'
  }
];

export default function StrategicBenefits() {
  return (
    <div className="space-y-12 pb-12">
      <div className="flex items-center gap-6">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500 shadow-lg shadow-indigo-500/10">
          <Award size={24} />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">Final Outcomes</span>
          </div>
          <h2 className="text-3xl font-black text-white">Strategic Benefits</h2>
          <p className="text-sm text-slate-500 font-medium mt-1 max-w-2xl">
            Why this model wins. Structural Engineering redefined as a distributed, high-performance capability.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {OUTCOMES.map((outcome, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel rounded-[2.5rem] p-10 flex flex-col space-y-6 group hover:border-slate-700 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className={`w-14 h-14 rounded-2xl ${outcome.bg} flex items-center justify-center ${outcome.color} shadow-lg shrink-0 group-hover:scale-110 transition-transform`}>
                <outcome.icon size={28} />
              </div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{outcome.category}</span>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-2xl font-black text-white leading-tight uppercase tracking-tight">{outcome.title}</h3>
              <p className="text-sm text-slate-400 font-medium leading-relaxed uppercase tracking-tight">
                {outcome.desc}
              </p>
            </div>
            
            <div className="pt-2 flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
               <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Validated for Implementation</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Call to Action Callout */}
      <div className="glass-panel p-12 rounded-[3rem] bg-indigo-600/5 border-indigo-500/10 flex flex-col items-center text-center space-y-8 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none group-hover:rotate-12 transition-transform duration-1000">
          <Rocket size={400} />
        </div>
        
        <div className="space-y-4 max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em]">
            Next Steps
          </div>
          <h2 className="text-4xl font-black text-white tracking-tight leading-[1.1]">
            Ready to <span className="text-indigo-400">Transform</span> <br/>the Department?
          </h2>
          <p className="text-slate-400 font-medium text-lg leading-relaxed px-8">
            The Distributed Engineering Model is ready for a phased pilot. Start with Cluster 1 (PE-led Tier 1) 
            to validate the cross-check governance and budget delegation mechanics.
          </p>
        </div>

        <div className="flex gap-4 relative z-10 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20 transition-all flex items-center justify-center gap-3">
             <Workflow size={16} /> View Implementation Roadmap
          </button>
          <button className="flex-1 sm:flex-none px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-black uppercase tracking-widest border border-white/10 transition-all flex items-center justify-center gap-3 backdrop-blur-md">
             <Building2 size={16} /> Contact HOD for Briefing
          </button>
        </div>
      </div>
    </div>
  );
}
