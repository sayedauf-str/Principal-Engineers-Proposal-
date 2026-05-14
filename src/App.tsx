/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BarChart3, 
  ChevronRight, 
  LayoutDashboard, 
  Users, 
  UserCog, 
  ShieldCheck, 
  UserSquare2, 
  Group, 
  RefreshCcw, 
  Workflow, 
  PieChart, 
  Award,
  Building2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Overview from './components/views/Overview';
import OrgHierarchy from './components/views/OrgHierarchy';
import HeadOfDepartment from './components/views/HeadOfDepartment';
import DeputyHOD from './components/views/DeputyHOD';
import PrincipalEngineers from './components/views/PrincipalEngineers';
import EngineeringTeams from './components/views/EngineeringTeams';
import CrossCheckSystem from './components/views/CrossCheckSystem';
import ResourceDistribution from './components/views/ResourceDistribution';
import KPIFramework from './components/views/KPIFramework';
import StrategicBenefits from './components/views/StrategicBenefits';

export type TabId = 
  | 'overview' 
  | 'hierarchy' 
  | 'hod' 
  | 'dhod' 
  | 'pe' 
  | 'teams' 
  | 'crosscheck' 
  | 'resource' 
  | 'kpi' 
  | 'benefits';

const MENU_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'hierarchy', label: 'Org Hierarchy', icon: Users },
  { id: 'hod', label: 'Head of Department', icon: UserCog },
  { id: 'dhod', label: 'Deputy HOD', icon: ShieldCheck },
  { id: 'pe', label: 'Principal Engineers', icon: UserSquare2 },
  { id: 'teams', label: 'Engineering Teams', icon: Group },
  { id: 'crosscheck', label: 'Cross-Check System', icon: RefreshCcw },
  { id: 'resource', label: 'Resource Distribution', icon: Workflow },
  { id: 'kpi', label: 'KPI Framework', icon: PieChart },
  { id: 'benefits', label: 'Strategic Benefits', icon: Award },
] as const;

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <Overview />;
      case 'hierarchy': return <OrgHierarchy />;
      case 'hod': return <HeadOfDepartment />;
      case 'dhod': return <DeputyHOD />;
      case 'pe': return <PrincipalEngineers />;
      case 'teams': return <EngineeringTeams />;
      case 'crosscheck': return <CrossCheckSystem />;
      case 'resource': return <ResourceDistribution />;
      case 'kpi': return <KPIFramework />;
      case 'benefits': return <StrategicBenefits />;
      default: return <Overview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0b0e14] text-slate-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#1e232d] bg-[#0f1219] flex flex-col sticky top-0 h-screen shrink-0">
        <div className="p-6 border-b border-[#1e232d]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <Building2 size={24} />
            </div>
            <div>
              <h1 className="font-bold text-sm">Structural Eng.</h1>
              <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Distributed Model</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
          {MENU_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                activeTab === item.id 
                  ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 shadow-sm shadow-indigo-500/5' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
              }`}
            >
              <item.icon size={18} className={activeTab === item.id ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'} />
              <span className="text-sm font-semibold">{item.label}</span>
              {activeTab === item.id && (
                <motion.div layoutId="active-indicator" className="ml-auto">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                </motion.div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#1e232d] bg-[#0d1016]">
          <div className="text-[10px] text-slate-600 font-bold uppercase tracking-widest px-2 mb-2">System Status</div>
          <div className="px-2 py-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-500/80">LIVE: 15 Projects Mode</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 border-b border-[#1e232d] bg-[#0b0e14]/80 backdrop-blur-xl flex items-center justify-between px-8 z-10">
          <div className="flex flex-col">
            <h2 className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Structural Engineering Dashboard</h2>
            <p className="text-[10px] text-slate-500 font-medium">Principal-Engineer-Led Distributed Org Model</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/50">
               <div className="w-2 h-2 rounded-full bg-emerald-500" />
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Published</span>
             </div>
             <button className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black uppercase tracking-widest transition-colors shadow-lg shadow-indigo-600/20">
               Live Proposal
             </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="mx-auto max-w-7xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
