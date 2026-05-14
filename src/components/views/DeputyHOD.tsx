import React from 'react';
import { 
  ShieldCheck, 
  Settings, 
  ClipboardCheck, 
  Network, 
  GraduationCap,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';

const SECTIONS = [
  {
    title: 'Technical Oversight',
    icon: Settings,
    color: 'bg-purple-600',
    items: [
      'Arbitrate technical disputes across the 3 PE clusters',
      'Approve significant design assumptions and methodologies',
      'Chair the technical review board',
      'Maintain departmental design standards and templates'
    ]
  },
  {
    title: 'Quality Assurance',
    icon: ClipboardCheck,
    color: 'bg-teal-600',
    items: [
      'Run the PE-to-PE cross-check governance program',
      'Track and trend technical non-conformances',
      'Audit project deliverables against QA gates',
      'Drive continuous improvement of QA process'
    ]
  },
  {
    title: 'Operational Support',
    icon: Network,
    color: 'bg-orange-600',
    items: [
      'Unblock Principal Engineers on operational issues',
      'Coordinate cross-cluster resource sharing',
      'Own tooling rollout and BIM training programs',
      'Liaise with PMO on portfolio health (15 projects)'
    ]
  },
  {
    title: 'Leadership Development',
    icon: GraduationCap,
    color: 'bg-pink-600',
    items: [
      'Coach the 3 Principal Engineers on leadership skills',
      'Run the Lead → PE promotion track',
      'Facilitate peer-learning forums across PEs',
      'Identify and develop high-potential talent across all LEVELS'
    ]
  }
];

export default function DeputyHOD() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center gap-6">
        <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-500 shadow-lg shadow-teal-500/10">
          <ShieldCheck size={24} />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-teal-500 uppercase tracking-[0.2em]">Level 2 Role</span>
          </div>
          <h2 className="text-3xl font-black text-white">Deputy HOD</h2>
          <p className="text-sm text-slate-500 font-medium mt-1 max-w-2xl">
            The backbone of technical quality and operational execution — spanning four distinct domains that keep the 
            distributed model healthy.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {SECTIONS.map((section, idx) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel rounded-[2rem] p-8 space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl ${section.color} flex items-center justify-center text-white shadow-lg`}>
                <section.icon size={20} />
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight">{section.title}</h3>
            </div>
            
            <div className="space-y-4">
              {section.items.map((item, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className={`mt-1 w-5 h-5 rounded-full ${section.color}/10 flex items-center justify-center shrink-0 group-hover:${section.color} transition-all`}>
                    <CheckCircle2 size={12} className={section.color.replace('bg-', 'text-')} />
                  </div>
                  <span className="text-sm font-semibold text-slate-400 group-hover:text-slate-200 transition-colors uppercase tracking-tight">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
