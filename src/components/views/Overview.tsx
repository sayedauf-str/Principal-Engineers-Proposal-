import React from 'react';
import { 
  Users, 
  TrendingUp, 
  RefreshCcw, 
  Workflow,
  CheckCircle2,
  XCircle,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Overview() {
  return (
    <div className="space-y-8 pb-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#121620] to-[#0d1016] border border-slate-800/50 p-12">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <Workflow size={400} strokeWidth={0.5} className="text-slate-400 -mr-20 -mt-20 transform rotate-12" />
        </div>
        
        <div className="relative z-10 space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em]">
            Executive Summary
          </div>
          <h1 className="text-5xl font-black tracking-tight text-white leading-[1.1]">
            Distributed Engineering <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Leadership</span>
          </h1>
          <p className="text-lg text-slate-400 font-medium leading-relaxed">
            A modern, scalable model for the Structural Engineering department — empowering Principal Engineers, 
            freeing the HOD for strategy, and embedding quality through cross-checks.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Users, label: 'Principal Engineers', value: '3', sub: 'Distributed leadership', color: 'bg-purple-600' },
          { icon: TrendingUp, label: 'Active Projects', value: '15', sub: '5 per PE across 3 tiers', color: 'bg-teal-600' },
          { icon: Workflow, label: 'Engineers + BIM', value: '24', sub: 'Lead, Sr, Jr & BIM Tech', color: 'bg-orange-600' },
          { icon: RefreshCcw, label: 'Cross-Checks / Mo.', value: '15', sub: '1 per project · peer-reviewed', color: 'bg-pink-600' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel rounded-3xl p-6 flex flex-col gap-4 group hover:border-slate-700 transition-all"
          >
            <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center text-white shadow-lg shadow-black/20`}>
              <stat.icon size={20} />
            </div>
            <div>
              <div className="text-3xl font-black text-white">{stat.value}</div>
              <div className="text-xs font-bold text-slate-200 mt-1">{stat.label}</div>
              <p className="text-[10px] text-slate-500 font-medium mt-1">{stat.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Comparison Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Traditional Model */}
        <div className="glass-panel rounded-[2rem] p-8 border-red-500/10 bg-red-500/2">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
              <XCircle size={24} />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">Traditional Model</h3>
              <p className="text-xs font-medium text-slate-500">HOD-centric, hierarchical decision flow</p>
            </div>
          </div>
          <ul className="space-y-4">
            {[
              'All decisions funnel through HOD—single bottleneck',
              'Limited leadership development pipeline',
              'PEs operate primarily as senior individual contributors',
              'Cross-team quality checks happen ad-hoc',
              'Budget visibility centralized at the top'
            ].map((item, i) => (
              <li key={i} className="flex gap-4 group">
                <div className="mt-1 w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 shrink-0 group-hover:bg-red-500 group-hover:text-white transition-colors">
                  <XCircle size={12} />
                </div>
                <span className="text-sm font-medium text-slate-400 group-hover:text-slate-200 transition-colors">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Distributed Model */}
        <div className="glass-panel rounded-[2rem] p-8 border-emerald-500/10 bg-emerald-500/2">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">Distributed Model</h3>
              <p className="text-xs font-medium text-slate-500">PE-led, layered accountability & quality</p>
            </div>
          </div>
          <ul className="space-y-4">
            {[
              'HOD focuses on strategy, business & growth',
              'Principal Engineers own end-to-end project lifecycle',
              'Structured PE-to-PE cross-check governance',
              'Clear path: Jr → Sr → Lead → PE progression',
              'Budget ownership delegated with clear KPIs'
            ].map((item, i) => (
              <li key={i} className="flex gap-4 group">
                <div className="mt-1 w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <CheckCircle2 size={12} />
                </div>
                <span className="text-sm font-medium text-slate-400 group-hover:text-slate-200 transition-colors">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Explore Footer */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-600 to-fuchsia-600 p-8 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden relative group">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.3),rgba(255,255,255,0))] mix-blend-overlay" />
        <div className="flex items-center gap-6 relative z-10 text-center sm:text-left flex-col sm:flex-row">
          <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform duration-500">
            <Workflow size={32} />
          </div>
          <div>
            <h3 className="text-xl font-black text-white">Explore the full proposal</h3>
            <p className="text-white/60 text-xs font-bold mt-1">10 sections, interactive org chart, KPI framework, and strategic benefits.</p>
          </div>
        </div>
        <div className="flex items-center gap-3 relative z-10 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 text-white text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2">
            Org Hierarchy <ArrowRight size={14} />
          </button>
          <button className="flex-1 sm:flex-none px-6 py-3 rounded-full bg-white text-indigo-600 text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-xl shadow-black/20">
            KPI Framework <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
