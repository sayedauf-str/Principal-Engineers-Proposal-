import React, { useState } from 'react';
import { 
  UserSquare2, 
  Workflow, 
  Users, 
  Wallet, 
  TrendingUp, 
  UserCircle,
  Box,
  CheckCircle2,
  Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PE_TIERS = [
  { 
    id: 't1', 
    label: 'PE - Tier 1 Projects', 
    icon: UserSquare2, 
    color: 'bg-purple-600',
    border: 'border-purple-500/20',
    glow: 'shadow-purple-500/10'
  },
  { 
    id: 't2', 
    label: 'PE - Tier 2 Projects', 
    icon: UserSquare2, 
    color: 'bg-teal-600',
    border: 'border-teal-500/20',
    glow: 'shadow-teal-500/10'
  },
  { 
    id: 't3', 
    label: 'PE - Tier 3 Projects', 
    icon: UserSquare2, 
    color: 'bg-orange-600',
    border: 'border-orange-500/20',
    glow: 'shadow-orange-500/10'
  },
];

const DOMAINS = [
  { id: 'lifecycle', label: 'Project Lifecycle', icon: Workflow },
  { id: 'team', label: 'Team Management', icon: Users },
  { id: 'budget', label: 'Budget', icon: Wallet },
  { id: 'utilization', label: 'Utilization', icon: TrendingUp },
  { id: 'client', label: 'Client Exposure', icon: UserCircle },
] as const;

const DOMAIN_CONTENT = {
  lifecycle: [
    'Own concept-to-handover for each of the 5 cluster projects',
    'Approve all major design milestones and gate reviews',
    'Final sign-off on calculations, drawings and reports',
    'Manage risk register and constructability reviews',
    'Closeout: lessons learned and reusable assets'
  ],
  team: [
    'Line managers for the 2 Lead Engineers in their cluster',
    'Final authority on resource allocation within the cluster',
    'Mentors team on complex technical design challenges',
    'Responsible for career progression tracks (Jr → Sr → Lead)',
    'Foster a collaborative, cross-project cluster culture'
  ],
  budget: [
    'Manage the P&L for the assigned 5-project portfolio',
    'Monitor fee burn-down and scope creep mitigation',
    'Review and approve project-specific subcontractor spend',
    'Ensure cluster activities align with allocated budget',
    'Report financial variances to HOD & DHOD'
  ],
  utilization: [
    'Maintain cluster utilization rate targets (avg. 85%)',
    'Balance workload between Lead, Senior, Junior & BIM',
    'Manage peaks and troughs through cross-cluster lending',
    'Ensure non-project time (L&D, Innovation) is protected',
    'Monitor RFI density and rework to optimize efficiency'
  ],
  client: [
    'Primary technical advisor for project-specific clients',
    'Ensure brand value and quality perception is maintained',
    'Identify business development opportunities within projects',
    'Present technical solutions to high-level stakeholders',
    'Manage client feedback and corrective actions'
  ]
};

export default function PrincipalEngineers() {
  const [activeDomain, setActiveDomain] = useState<keyof typeof DOMAIN_CONTENT>('lifecycle');

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center gap-6">
        <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 shadow-lg shadow-orange-500/10">
          <UserSquare2 size={24} />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em]">Level 3 Role</span>
          </div>
          <h2 className="text-3xl font-black text-white">Principal Engineers</h2>
          <p className="text-sm text-slate-500 font-medium mt-1 max-w-2xl">
            The engine of the distributed model. 3 PEs each run a portfolio of 5 projects end-to-end with autonomy on 
            lifecycle, team, budget and clients.
          </p>
        </div>
      </div>

      {/* Cluster Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {PE_TIERS.map((tier) => (
          <div key={tier.id} className={`glass-panel rounded-3xl p-8 border hover:border-slate-600 transition-all group ${tier.glow}`}>
            <div className="flex items-center gap-4 mb-8">
              <div className={`w-10 h-10 rounded-xl ${tier.color} flex items-center justify-center text-white shadow-lg`}>
                <tier.icon size={20} />
              </div>
              <h3 className="text-lg font-black text-white leading-tight uppercase tracking-tight">{tier.label}</h3>
            </div>
            
            <div className="space-y-4">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Cluster composition</div>
              <div className="flex flex-wrap gap-2">
                {['5 Projects', '2 Lead Eng.', '2 Sr. Eng.', '2 Jr. Eng.', '2 BIM Tech.'].map((tag) => (
                  <span key={tag} className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight whitespace-nowrap ${
                    tag.includes('Projects') ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-slate-800/60 text-slate-400 border border-slate-700/50 hover:bg-slate-700 transition-colors cursor-default'
                  }`}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Strategic Pillars Selection */}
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

      {/* Content Area */}
      <div className="glass-panel rounded-[2.5rem] p-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
          <Settings size={320} />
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
