import React from 'react';
import { 
  Group, 
  Users, 
  UserSquare2, 
  Box, 
  Target, 
  ShieldCheck,
  CheckCircle2,
  Zap
} from 'lucide-react';
import { motion } from 'motion/react';

const ROLES = [
  {
    level: 'LEVEL 4',
    title: 'Lead Engineers (6)',
    sub: 'Portfolio Delivery Lead',
    icon: Group,
    color: 'bg-indigo-600',
    resp: 'Manage project delivery teams, primary technical solver for day-to-day challenges.'
  },
  {
    level: 'LEVEL 5',
    title: 'Senior Engineers (6)',
    sub: 'Design Execution Specialist',
    icon: Users,
    color: 'bg-teal-600',
    resp: 'Execute complex analysis, coordinate with other BIM disciplines, mentor juniors.'
  },
  {
    level: 'LEVEL 5',
    title: 'Junior Engineers (6)',
    sub: 'Graduate & Foundation',
    icon: UserSquare2,
    color: 'bg-amber-600',
    resp: 'Learn through doing, rotation through project types, modeling and member design.'
  },
  {
    level: 'LEVEL 6',
    title: 'BIM Technicians (6)',
    sub: 'Design Technology Deliverer',
    icon: Box,
    color: 'bg-rose-600',
    resp: 'Own the visual and data output, clash detection, digital twin management.'
  }
];

const ALLOCATION_PRINCIPLES = [
  {
    title: 'Fixed Portfolios',
    desc: 'Each PE owns 5 projects. Each Lead owns specific projects within that. Reduces switching costs.',
    icon: Target
  },
  {
    title: 'Fairness Guarantee',
    desc: 'Junior rotation every 6 months to ensure exposure to Tiers 1, 2 and 3 projects evenly.',
    icon: ShieldCheck
  },
  {
    title: 'Dynamic Overflow',
    desc: 'Deputy HOD facilitates resource sharing between clusters during peak deadlines.',
    icon: Zap
  }
];

export default function EngineeringTeams() {
  return (
    <div className="space-y-12 pb-12">
      <div className="flex items-center gap-6">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500 shadow-lg shadow-indigo-500/10">
          <Group size={24} />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">Levels 4 → 6</span>
          </div>
          <h2 className="text-3xl font-black text-white">Engineering Teams</h2>
          <p className="text-sm text-slate-500 font-medium mt-1 max-w-2xl">
            Roles definition and the guiding principles for how talent is allocated across 3 PE-led clusters.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ROLES.map((role, i) => (
          <motion.div
            key={role.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel rounded-3xl p-8 border hover:border-slate-700 transition-all flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left"
          >
            <div className={`w-16 h-16 rounded-2xl ${role.color} flex items-center justify-center text-white shadow-lg shrink-0`}>
              <role.icon size={32} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3 justify-center sm:justify-start">
                <span className="text-[10px] font-black text-slate-500 tracking-widest">{role.level}</span>
                <div className="w-1 h-1 rounded-full bg-slate-700" />
                <span className="text-[10px] font-black text-slate-200 tracking-widest uppercase">{role.sub}</span>
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight">{role.title}</h3>
              <p className="text-sm text-slate-400 font-medium leading-relaxed">{role.resp}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="space-y-6">
        <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest text-center">Allocation Principles & Fairness Guarantees</h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ALLOCATION_PRINCIPLES.map((prin, i) => (
            <div key={prin.title} className="glass-panel rounded-[2rem] p-8 space-y-4 border-slate-800/40 hover:border-indigo-500/20 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-slate-800/80 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                <prin.icon size={20} />
              </div>
              <h4 className="text-lg font-black text-white uppercase tracking-tight">{prin.title}</h4>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">{prin.desc}</p>
              <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500 uppercase tracking-widest pt-2">
                <CheckCircle2 size={12} />
                Enforced by DHOD
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
