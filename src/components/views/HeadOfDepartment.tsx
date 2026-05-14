import React, { useState } from 'react';
import { 
  Building2, 
  Target, 
  Users, 
  Briefcase, 
  Wallet, 
  CheckCircle2,
  Rocket
} from 'lucide-react';
import { motion } from 'motion/react';

const DOMAINS = [
  { id: 'strategy', label: 'Strategy', icon: Target },
  { id: 'leadership', label: 'Leadership', icon: Users },
  { id: 'resource', label: 'Resource', icon: Briefcase },
  { id: 'budget', label: 'Budget', icon: Wallet },
  { id: 'business', label: 'Business / Clients', icon: Rocket },
] as const;

const DOMAIN_CONTENT = {
  strategy: [
    'Set the 3-year departmental vision and growth roadmap',
    'Define service offerings across Tier 1, 2 and 3 project markets',
    'Drive technology and digital-delivery transformation',
    'Align engineering capability with organisational strategy',
    'Sponsor R&D and standards modernization'
  ],
  leadership: [
    'Directly manages and mentors the 3 Principal Engineers',
    'Sets performance expectations for the entire department',
    'Champions a culture of technical excellence and safety',
    'Final authority on senior-level hiring and promotions',
    'Builds high-potential leadership pipeline'
  ],
  resource: [
    'Validates high-level resource plans for all project clusters',
    'Approves significant changes to team structure or headcount',
    'Arbitrates resource conflicts across different PE portfolios',
    'Signs off on major technical partnership agreements',
    'Oversees departmental software and tooling investment'
  ],
  budget: [
    'Allocates annual budget envelopes to each PE cluster',
    'Monitors overall departmental P&L and utilization',
    'Approves major capex investments for design technology',
    'Reviews financial performance against 3-year plan',
    'Ensures alignment between resource spend and project fees'
  ],
  business: [
    'Lead account manager for tier-1 strategic clients',
    'Drives growth in new technical domains and markets',
    'Oversees high-value proposal and bidding strategy',
    'Final sign-off on contracts exceeding PE authority limits',
    'Monitors client satisfaction and market positioning'
  ]
};

export default function HeadOfDepartment() {
  const [activeDomain, setActiveDomain] = useState<keyof typeof DOMAIN_CONTENT>('strategy');

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center gap-6">
        <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500 shadow-lg shadow-purple-500/10">
          <Building2 size={24} />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-purple-500 uppercase tracking-[0.2em]">Level 1 Role</span>
          </div>
          <h2 className="text-3xl font-black text-white">Head of Department</h2>
          <p className="text-sm text-slate-500 font-medium mt-1 max-w-2xl">
            Five strategic domains define how the HOD operates in the distributed model. Less day-to-day execution, 
            more direction-setting and growth across 3 PE clusters and 15 projects.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {DOMAINS.map((domain) => (
          <button
            key={domain.id}
            onClick={() => setActiveDomain(domain.id)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold transition-all duration-300 border ${
              activeDomain === domain.id 
                ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-600/20' 
                : 'bg-slate-800/40 text-slate-400 border-slate-700/50 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <domain.icon size={16} />
            {domain.label}
          </button>
        ))}
      </div>

      <div className="glass-panel rounded-[2.5rem] p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
          <Building2 size={320} />
        </div>
        
        <div className="relative z-10 grid grid-cols-1 gap-6">
          {DOMAIN_CONTENT[activeDomain].map((item, i) => (
            <motion.div
              key={activeDomain + i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-6 group"
            >
              <div className="w-6 h-6 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 group-hover:bg-purple-600 group-hover:text-white transition-all">
                <CheckCircle2 size={14} />
              </div>
              <span className="text-base font-semibold text-slate-300 group-hover:text-white transition-colors uppercase tracking-tight">
                {item}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
