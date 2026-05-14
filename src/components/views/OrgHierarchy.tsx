import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  ShieldCheck, 
  UserSquare2, 
  Group, 
  Box,
  ChevronRight,
  CheckCircle2,
  Workflow
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Level = 1 | 2 | 3 | 4 | 5 | 6;

interface Node {
  id: string;
  label: string;
  level: Level;
  sub: string;
  icon: any;
  color: string;
  responsibilities: string[];
}

const NODES: Node[] = [
  { 
    id: 'hod', 
    label: 'Head of Department', 
    level: 1, 
    sub: 'Strategy', 
    icon: Building2, 
    color: 'bg-purple-600',
    responsibilities: [
      'Owns departmental strategy and 3-year roadmap',
      'Drives client relationships and new business growth',
      'Allocates budget envelopes to Principal Engineers',
      'Develops senior leadership pipeline'
    ]
  },
  { 
    id: 'dhod', 
    label: 'Deputy HOD', 
    level: 2, 
    sub: 'Oversight', 
    icon: ShieldCheck, 
    color: 'bg-teal-600',
    responsibilities: [
      'Backbone of technical quality and operational execution',
      'Arbitrates technical disputes across 3 PE clusters',
      'Runs the PE-to-PE cross-check program',
      'Identify and develop high-potential talent'
    ]
  },
  { 
    id: 'pe1', 
    label: 'PE - Tier 1 Projects', 
    level: 3, 
    sub: 'Delivery', 
    icon: UserSquare2, 
    color: 'bg-orange-600',
    responsibilities: [
      'Own end-to-end lifecycle for Tier 1 projects',
      'Direct mentor to Lead Engineers',
      'Technical accountability for cluster output',
      'Client relationship lead for Tier 1'
    ]
  },
  { 
    id: 'pe2', 
    label: 'PE - Tier 2 Projects', 
    level: 3, 
    sub: 'Delivery', 
    icon: UserSquare2, 
    color: 'bg-pink-600',
    responsibilities: [
      'Own end-to-end lifecycle for Tier 2 projects',
      'Manage cluster budget and resource efficiency',
      'Oversee technical standards implementation',
      'Drive cluster innovation and R&D'
    ]
  },
  { 
    id: 'pe3', 
    label: 'PE - Tier 3 Projects', 
    level: 3, 
    sub: 'Delivery', 
    icon: UserSquare2, 
    color: 'bg-emerald-600',
    responsibilities: [
      'Own end-to-end lifecycle for Tier 3 projects',
      'Coordinate with Deputy HOD on resourcing',
      'Sign off on significant design milestones',
      'Empower engineering teams through mentorship'
    ]
  },
  { 
    id: 'lead', 
    label: 'Lead Engineers (6)', 
    level: 4, 
    sub: '2 per PE', 
    icon: Group, 
    color: 'bg-indigo-600',
    responsibilities: [
      'Lead design packages under PE supervision',
      'Coach Senior and Junior engineers',
      'Direct technical owner for major scopes',
      'Represent PE on internal reviews'
    ]
  },
  { 
    id: 'sr', 
    label: 'Senior Engineers (6)', 
    level: 5, 
    sub: '2 per PE', 
    icon: Users, 
    color: 'bg-[#12a5c5]',
    responsibilities: [
      'Execute complex design tasks independently',
      'Support Leads on multi-discipline coordination',
      'Mentor Junior engineers daily',
      'Own technical deliverables for assigned scope'
    ]
  },
  { 
    id: 'jr', 
    label: 'Junior Engineers (6)', 
    level: 5, 
    sub: '2 per PE', 
    icon: UserSquare2, 
    color: 'bg-amber-600',
    responsibilities: [
      'Executes modeling, detailing and analysis tasks',
      'Rotates exposure across cluster projects',
      'Participates in structured training plan',
      'Protected learning time each week'
    ]
  },
  { 
    id: 'bim', 
    label: 'BIM Technicians (6)', 
    level: 6, 
    sub: '2 per PE', 
    icon: Box, 
    color: 'bg-rose-600',
    responsibilities: [
      'Produce and maintain BIM models',
      'Coordinate clash detection with engineers',
      'Deliver schedules and BIM outputs',
      'Champion BIM standards and workflows'
    ]
  },
];

export default function OrgHierarchy() {
  const [selectedNode, setSelectedNode] = useState<Node>(NODES[0]);

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center gap-6">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shadow-lg shadow-emerald-500/10">
          <Workflow size={24} />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em]">Level 1 → 6</span>
          </div>
          <h2 className="text-3xl font-black text-white">Org Hierarchy</h2>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Click any node to inspect responsibilities. Six levels form the distributed leadership chain.
          </p>
        </div>
      </div>

      {/* Visual Tree */}
      <div className="glass-panel rounded-[2.5rem] p-12 overflow-x-auto min-h-[600px] flex items-center justify-center">
        <div className="relative flex flex-col items-center gap-16 min-w-[800px]">
          <HierarchyNode node={NODES[0]} active={selectedNode.id === 'hod'} onClick={setSelectedNode} />
          <div className="absolute top-[80px] w-0.5 h-8 bg-slate-800" />
          <HierarchyNode node={NODES[1]} active={selectedNode.id === 'dhod'} onClick={setSelectedNode} />
          <div className="absolute top-[224px] w-[600px] h-0.5 bg-slate-800" />
          <div className="absolute top-[224px] left-[100px] w-0.5 h-8 bg-slate-800" />
          <div className="absolute top-[224px] right-[100px] w-0.5 h-8 bg-slate-800" />
          <div className="absolute top-[224px] w-0.5 h-8 bg-slate-800" />
          <div className="flex gap-12 pt-8">
            <HierarchyNode node={NODES[2]} active={selectedNode.id === 'pe1'} onClick={setSelectedNode} />
            <HierarchyNode node={NODES[3]} active={selectedNode.id === 'pe2'} onClick={setSelectedNode} />
            <HierarchyNode node={NODES[4]} active={selectedNode.id === 'pe3'} onClick={setSelectedNode} />
          </div>
          <div className="w-0.5 h-8 bg-slate-800" />
          <HierarchyNode node={NODES[5]} active={selectedNode.id === 'lead'} onClick={setSelectedNode} />
          <div className="flex gap-12 pt-8 relative">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-0.5 h-12 bg-slate-800" />
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-[240px] h-0.5 bg-slate-800" />
            <div className="absolute -top-4 left-0 w-0.5 h-8 bg-slate-800" />
            <div className="absolute -top-4 right-0 w-0.5 h-8 bg-slate-800" />
            <HierarchyNode node={NODES[6]} active={selectedNode.id === 'sr'} onClick={setSelectedNode} />
            <HierarchyNode node={NODES[7]} active={selectedNode.id === 'jr'} onClick={setSelectedNode} />
          </div>
          <div className="w-0.5 h-8 bg-slate-800" />
          <HierarchyNode node={NODES[8]} active={selectedNode.id === 'bim'} onClick={setSelectedNode} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedNode.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="glass-panel rounded-3xl p-8 border-slate-700/50 bg-slate-900/60"
        >
          <div className="flex items-start gap-8 flex-col md:flex-row">
            <div className={`w-16 h-16 rounded-2xl ${selectedNode.color} flex items-center justify-center text-white shadow-xl shrink-0`}>
              <selectedNode.icon size={32} />
            </div>
            <div className="flex-1 space-y-6">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-black text-white">{selectedNode.label}</h3>
                  <div className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold text-slate-400">
                    LEVEL {selectedNode.level}
                  </div>
                </div>
                <p className="text-sm font-bold text-slate-500 mt-1 uppercase tracking-widest">{selectedNode.sub}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedNode.responsibilities.map((resp, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="mt-1 w-5 h-5 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                      <CheckCircle2 size={12} />
                    </div>
                    <span className="text-sm font-semibold text-slate-400 group-hover:text-slate-200 transition-colors uppercase tracking-tight">{resp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function HierarchyNode({ node, active, onClick }: { node: Node, active: boolean, onClick: (n: Node) => void }) {
  return (
    <button
      onClick={() => onClick(node)}
      className={`relative w-[220px] rounded-2xl p-4 border transition-all duration-300 flex items-center gap-4 group ${
        active 
          ? 'bg-[#151a25] border-indigo-500/50 shadow-lg shadow-indigo-500/10 scale-105 z-10' 
          : 'bg-[#10141d] border-slate-800 hover:border-slate-600'
      }`}
    >
      <div className={`w-10 h-10 rounded-xl ${node.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}>
        <node.icon size={20} />
      </div>
      <div className="text-left overflow-hidden">
        <h4 className="text-xs font-black text-white truncate leading-tight tracking-tight">{node.label}</h4>
        <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5 truncate shrink-0">LEVEL {node.level} · {node.sub}</div>
      </div>
      {active && (
        <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center text-white border-4 border-[#0b0e14]">
          <ChevronRight size={10} />
        </div>
      )}
    </button>
  );
}
