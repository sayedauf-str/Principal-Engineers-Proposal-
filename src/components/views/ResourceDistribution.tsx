import React from 'react';
import { 
  Workflow, 
  Building2, 
  UserSquare2, 
  Group, 
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  Target
} from 'lucide-react';
import { motion } from 'motion/react';

const PRINCIPLES = [
  { title: 'Fairness', desc: 'Junior rotation ensures even exposure across all 3 tiers of project complexity.', icon: ShieldCheck },
  { title: 'Balance', desc: 'Maintain ~85% utilization target by dynamic sharing between clusters.', icon: TrendingUp },
  { title: 'Scalability', desc: 'New PE clusters can be added without disrupting existing pod stability.', icon: Zap },
  { title: 'Efficiency', desc: 'Centralized BIM hub provides non-redundant support to all 3 clusters.', icon: Target },
];

export default function ResourceDistribution() {
  return (
    <div className="space-y-12 pb-12">
      <div className="flex items-center gap-6">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500 shadow-lg shadow-indigo-500/10">
          <Workflow size={24} />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">Flow & Logistics</span>
          </div>
          <h2 className="text-3xl font-black text-white">Resource Distribution</h2>
          <p className="text-sm text-slate-500 font-medium mt-1 max-w-2xl">
            A dynamic workflow ensuring accountability at the top and fairness at the delivery layer.
          </p>
        </div>
      </div>

      {/* Visual Workflow */}
      <div className="glass-panel rounded-[2.5rem] p-12 overflow-x-auto">
        <div className="min-w-[800px] py-8">
           <div className="flex items-center justify-between relative px-20">
              {/* Vertical connector lines for clarity */}
              <div className="absolute top-[88px] left-[calc(20%+80px)] right-[calc(20%+80px)] h-0.5 bg-slate-800" />
              
              {/* Level 1: HOD */}
              <div className="flex flex-col items-center gap-4 relative z-10 w-1/5">
                <div className="w-16 h-16 rounded-2xl bg-purple-600 flex items-center justify-center text-white shadow-xl shadow-purple-600/20 mb-2">
                  <Building2 size={32} />
                </div>
                <div className="text-center">
                  <h4 className="text-xs font-black text-white uppercase tracking-widest">HOD</h4>
                  <p className="text-[9px] font-bold text-slate-500 uppercase mt-1">Strategy & Budget</p>
                </div>
              </div>

              {/* Arrow */}
              <div className="w-1/5 flex justify-center">
                 <ArrowRight className="text-slate-700" />
              </div>

              {/* Level 3: PEs */}
              <div className="w-1/5 flex flex-col gap-4 relative z-10">
                {[1, 2, 3].map(pe => (
                  <div key={pe} className="flex items-center gap-3 bg-[#151a25] border border-slate-800 p-2 rounded-xl">
                    <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center text-white shrink-0">
                      <UserSquare2 size={16} />
                    </div>
                    <div className="text-[10px] font-black text-slate-300 uppercase tracking-tight">PE {pe} (5 Proj)</div>
                  </div>
                ))}
              </div>

              {/* Arrow */}
              <div className="w-1/5 flex justify-center">
                 <ArrowRight className="text-slate-700" />
              </div>

              {/* Level 4-6: Teams */}
              <div className="flex flex-col items-center gap-4 relative z-10 w-1/5">
                <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-xl shadow-indigo-600/20 mb-2">
                  <Group size={32} />
                </div>
                <div className="text-center">
                  <h4 className="text-xs font-black text-white uppercase tracking-widest">Team Clusters</h4>
                  <p className="text-[9px] font-bold text-slate-500 uppercase mt-1">Delivery Specialists</p>
                </div>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRINCIPLES.map((prin, i) => (
          <motion.div
            key={prin.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel rounded-3xl p-8 space-y-4 border-slate-800/40"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-indigo-400">
               <prin.icon size={20} />
            </div>
            <h4 className="text-lg font-black text-white uppercase tracking-tight">{prin.title}</h4>
            <p className="text-sm text-slate-500 font-medium leading-relaxed uppercase tracking-tight">{prin.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
