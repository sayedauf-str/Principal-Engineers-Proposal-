import React from 'react';
import { 
  RefreshCcw, 
  UserSquare2, 
  ShieldCheck, 
  ArrowRight,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';

const MATRIX = [
  { from: 'PE 1', to: 'PE 2', task: 'Review Tier 1 Core milestone' },
  { from: 'PE 2', to: 'PE 3', task: 'Audit Tier 2 stability calc' },
  { from: 'PE 3', to: 'PE 1', task: 'Cross-check Tier 3 material spec' },
];

const BENEFITS = [
  'Reduces unconscious bias in design decisions',
  'Encourages standardization across all 3 clusters',
  'Provides "Fresh Eyes" on critical project milestones',
  'Ensures PE accountability beyond their own cluster',
  'Builds departmental culture of peer-mentorship'
];

export default function CrossCheckSystem() {
  return (
    <div className="space-y-12 pb-12">
      <div className="flex items-center gap-6">
        <div className="w-12 h-12 rounded-2xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-500 shadow-lg shadow-pink-500/10">
          <RefreshCcw size={24} />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-pink-500 uppercase tracking-[0.2em]">Quality Control</span>
          </div>
          <h2 className="text-3xl font-black text-white">Cross-Check System</h2>
          <p className="text-sm text-slate-500 font-medium mt-1 max-w-2xl">
            A peer-to-peer review governance program managed by the Deputy HOD. Accountability isn't vertical; it's circular.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Visual Matrix */}
        <div className="space-y-8">
          <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest">Primary Matrix (PE-to-PE)</h3>
          <div className="space-y-4">
            {MATRIX.map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-6 rounded-[2rem] flex items-center justify-between border-slate-800/60 hover:border-pink-500/20 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <UserSquare2 size={20} />
                  </div>
                  <div className="text-xs font-black text-white uppercase tracking-widest">{row.from}</div>
                </div>
                
                <div className="flex flex-col items-center gap-1 group-hover:scale-110 transition-transform">
                  <ArrowRight size={16} className="text-pink-500" />
                  <span className="text-[8px] font-bold text-slate-600 uppercase tracking-tighter">Reviews</span>
                </div>

                <div className="flex items-center gap-4 text-right">
                  <div className="text-xs font-black text-white uppercase tracking-widest">{row.to}</div>
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <UserSquare2 size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="glass-panel p-8 rounded-[2.5rem] bg-indigo-500/5 border-indigo-500/10 space-y-4">
            <div className="flex items-center gap-3">
              <ShieldCheck size={20} className="text-indigo-400" />
              <h4 className="text-sm font-black text-white uppercase tracking-widest">Secondary Review (Oversight)</h4>
            </div>
            <p className="text-xs text-slate-500 font-bold leading-relaxed uppercase">
              HOD & DHOD randomly audit 10% of peer-reviews each month to ensure the Cross-Check system is rigorous 
              and uncovering meaningful technical risks.
            </p>
          </div>
        </div>

        {/* Benefits List */}
        <div className="glass-panel rounded-[2.5rem] p-12 space-y-8 bg-slate-900/40 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
            <RefreshCcw size={240} />
          </div>
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-black uppercase tracking-[0.2em]">
            Strategic Value
          </div>
          <h3 className="text-3xl font-black text-white leading-tight">Why the cross-check <br/>matters</h3>
          
          <div className="space-y-4 relative z-10">
            {BENEFITS.map((benefit, i) => (
              <div key={i} className="flex gap-4 group">
                <div className="mt-1 w-5 h-5 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500 shrink-0 group-hover:bg-pink-500 group-hover:text-white transition-all">
                  <CheckCircle2 size={12} />
                </div>
                <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors uppercase tracking-tight leading-tight">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-500">
               <AlertCircle size={16} />
             </div>
             <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">MANDATORY FOR ALL 15 PROJECTS</p>
          </div>
        </div>
      </div>
    </div>
  );
}
