import React from 'react';
import { 
  PieChart as PieIcon, 
  Target, 
  TrendingUp, 
  BarChart3,
  CheckCircle2
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { motion } from 'motion/react';

const PE_KPI_WEIGHTS = [
  { name: 'Technical Quality', value: 35, color: '#4f46e5' },
  { name: 'Project P&L', value: 25, color: '#0d9488' },
  { name: 'Team Utilization', value: 20, color: '#ca8a04' },
  { name: 'Leadership Dev', value: 20, color: '#9333ea' },
];

const HOD_KPI_WEIGHTS = [
  { name: 'Business Growth', value: 40, color: '#10b981' },
  { name: 'Org Strategy', value: 30, color: '#6366f1' },
  { name: 'Budget Health', value: 20, color: '#f59e0b' },
  { name: 'Client CSAT', value: 10, color: '#ec4899' },
];

export default function KPIFramework() {
  return (
    <div className="space-y-12 pb-12">
      <div className="flex items-center gap-6">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500 shadow-lg shadow-indigo-500/10">
          <PieIcon size={24} />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">Accountability Matrix</span>
          </div>
          <h2 className="text-3xl font-black text-white">KPI Framework</h2>
          <p className="text-sm text-slate-500 font-medium mt-1 max-w-2xl">
            Success is measured differently across levels. PEs are delivery-focused, while HOD is growth-focused.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* PE Weights */}
        <div className="glass-panel p-8 rounded-[2.5rem] bg-slate-900/40 space-y-8">
           <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white uppercase tracking-widest">Principal Engineer Weights</h3>
              <div className="px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-[10px] font-black uppercase tracking-widest">Level 3</div>
           </div>
           
           <div className="h-64 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={PE_KPI_WEIGHTS} layout="vertical" margin={{ left: 20, right: 40 }}>
                 <XAxis type="number" hide />
                 <YAxis 
                   dataKey="name" 
                   type="category" 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
                   width={120}
                 />
                 <Tooltip 
                   cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                   contentStyle={{ backgroundColor: '#0b0e14', border: '1px solid #1e232d', borderRadius: '12px', fontSize: '10px' }}
                 />
                 <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                    {PE_KPI_WEIGHTS.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                 </Bar>
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* HOD Weights */}
        <div className="glass-panel p-8 rounded-[2.5rem] bg-slate-900/40 space-y-8">
           <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white uppercase tracking-widest">HOD Weights</h3>
              <div className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-500 text-[10px] font-black uppercase tracking-widest">Level 1</div>
           </div>
           
           <div className="h-64 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={HOD_KPI_WEIGHTS} layout="vertical" margin={{ left: 20, right: 40 }}>
                 <XAxis type="number" hide />
                 <YAxis 
                   dataKey="name" 
                   type="category" 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
                   width={120}
                 />
                 <Tooltip 
                   cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                   contentStyle={{ backgroundColor: '#0b0e14', border: '1px solid #1e232d', borderRadius: '12px', fontSize: '10px' }}
                 />
                 <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                    {HOD_KPI_WEIGHTS.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                 </Bar>
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>

      {/* KPI Table */}
      <div className="glass-panel p-8 rounded-[2.5rem] overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="pb-4 text-[10px] font-black text-slate-500 uppercase tracking-widest px-4">KPI Metric</th>
              <th className="pb-4 text-[10px] font-black text-slate-500 uppercase tracking-widest px-4">Target Frequency</th>
              <th className="pb-4 text-[10px] font-black text-slate-500 uppercase tracking-widest px-4">Accountability</th>
              <th className="pb-4 text-[10px] font-black text-slate-500 uppercase tracking-widest px-4">Success Threshold</th>
            </tr>
          </thead>
          <tbody>
            {[
              { metric: 'Tech Quality Audit', freq: 'Monthly', acc: 'Deputy HOD', goal: '> 95% Pass' },
              { metric: 'Cluster Portfolio P&L', freq: 'Quarterly', acc: 'PEs', goal: '± 5% Margin' },
              { metric: 'RFI Density Rate', freq: 'Per Project', acc: 'Lead / PE', goal: '< 10 per month' },
              { metric: 'Mentorship Hours', freq: 'Weekly', acc: 'All Levels', goal: 'Min. 2 hr/eng' },
              { metric: 'New Talent Pipeline', freq: 'Monthly', acc: 'HOD', goal: '1 hire per qt' }
            ].map((row, i) => (
              <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-800/20 transition-colors group">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    <span className="text-sm font-black text-slate-200 uppercase tracking-tighter group-hover:text-white transition-colors">{row.metric}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-xs font-bold text-slate-500 uppercase">{row.freq}</td>
                <td className="py-4 px-4 text-xs font-bold text-slate-300 uppercase">{row.acc}</td>
                <td className="py-4 px-4">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase">{row.goal}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
