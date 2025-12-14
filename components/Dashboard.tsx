import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { CyberCard, CyberBadge } from './CyberComponents';
import { MOCK_ALERTS } from '../constants';
import { RiskBrain } from './RiskBrain';
import { RiskLevel } from '../types';
import { ShieldCheck, Activity, Users, AlertTriangle } from 'lucide-react';

const data = [
  { name: '00:00', threats: 10 },
  { name: '04:00', threats: 25 },
  { name: '08:00', threats: 60 },
  { name: '12:00', threats: 45 },
  { name: '16:00', threats: 80 },
  { name: '20:00', threats: 30 },
  { name: '24:00', threats: 55 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-3xl font-bold text-white mb-2">Hello, Administrator</h2>
           <p className="text-slate-400">Your digital ecosystem is <span className="text-green-400 font-bold">Secure</span>. Monitoring 7 active modules.</p>
        </div>
        <div className="hidden md:flex gap-3">
          <div className="text-right">
            <div className="text-xs text-slate-500 uppercase font-bold">System Load</div>
            <div className="text-cyan-400 font-mono">12%</div>
          </div>
          <div className="w-px h-8 bg-slate-700"></div>
          <div className="text-right">
            <div className="text-xs text-slate-500 uppercase font-bold">Uptime</div>
            <div className="text-green-400 font-mono">99.9%</div>
          </div>
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <CyberCard className="flex items-center gap-4 p-5">
          <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
            <ShieldCheck size={28} />
          </div>
          <div>
            <div className="text-slate-400 text-xs uppercase font-bold tracking-wider">Trust Score</div>
            <div className="text-3xl font-bold text-white">84<span className="text-base text-slate-500 font-normal">/100</span></div>
          </div>
        </CyberCard>
        
        <CyberCard className="flex items-center gap-4 p-5 relative overflow-hidden">
          {/* Subtle pulse background */}
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-red-500/20 rounded-full blur-xl animate-pulse"></div>
          <div className="p-3 bg-red-500/10 rounded-xl text-red-400 relative z-10">
            <AlertTriangle size={28} />
          </div>
          <div className="relative z-10">
            <div className="text-slate-400 text-xs uppercase font-bold tracking-wider">Active Threats</div>
            <div className="text-3xl font-bold text-red-500">3</div>
          </div>
        </CyberCard>

        <CyberCard className="flex items-center gap-4 p-5">
          <div className="p-3 bg-green-500/10 rounded-xl text-green-400">
            <Activity size={28} />
          </div>
          <div>
            <div className="text-slate-400 text-xs uppercase font-bold tracking-wider">Scans Today</div>
            <div className="text-3xl font-bold text-white">1,402</div>
          </div>
        </CyberCard>
        
        <CyberCard className="flex items-center gap-4 p-5">
          <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
            <Users size={28} />
          </div>
          <div>
            <div className="text-slate-400 text-xs uppercase font-bold tracking-wider">Users Safe</div>
            <div className="text-3xl font-bold text-white">892</div>
          </div>
        </CyberCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 space-y-8">
          <CyberCard title="Threat Velocity" subtitle="Real-time detection rate over last 24 hours">
            <div className="h-72 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#94a3b8', fontSize: 12}} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" tick={{fill: '#94a3b8', fontSize: 12}} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }}
                    itemStyle={{ color: '#22d3ee' }}
                  />
                  <Area type="monotone" dataKey="threats" stroke="#22d3ee" strokeWidth={3} fillOpacity={1} fill="url(#colorThreats)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CyberCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CyberCard title="Recent Alerts">
              <div className="space-y-4">
                {MOCK_ALERTS.map(alert => (
                  <div key={alert.id} className="flex items-start gap-3 pb-3 border-b border-white/5 last:border-0 last:pb-0">
                    <div className={`mt-1 w-2 h-2 rounded-full ${
                       alert.severity === RiskLevel.CRITICAL ? 'bg-red-500 animate-pulse' : 
                       alert.severity === RiskLevel.HIGH ? 'bg-orange-500' : 'bg-blue-500'
                    }`}></div>
                    <div>
                      <div className="text-sm text-slate-200 font-medium">{alert.message}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-500">{alert.timestamp}</span>
                        <CyberBadge 
                          status={alert.severity === RiskLevel.CRITICAL || alert.severity === RiskLevel.HIGH ? 'danger' : 'warning'} 
                          text={alert.type} 
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CyberCard>
            
            <CyberCard title="System Tips" className="bg-gradient-to-br from-indigo-900/20 to-slate-900/50">
               <div className="space-y-4">
                 <div className="flex gap-3">
                   <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400 h-fit"><ShieldCheck size={18}/></div>
                   <div>
                     <h4 className="text-sm font-bold text-white">Enable 2FA</h4>
                     <p className="text-xs text-slate-400">Reduce login risks by 99%.</p>
                   </div>
                 </div>
                 <div className="flex gap-3">
                   <div className="bg-purple-500/20 p-2 rounded-lg text-purple-400 h-fit"><Activity size={18}/></div>
                   <div>
                     <h4 className="text-sm font-bold text-white">Update Dependencies</h4>
                     <p className="text-xs text-slate-400">3 libraries have new patches.</p>
                   </div>
                 </div>
               </div>
            </CyberCard>
          </div>
        </div>

        {/* Risk Brain Side Panel */}
        <div className="lg:col-span-1">
          <CyberCard title="CyberCop Brain" subtitle="Central AI Intelligence" className="h-full flex flex-col">
            <div className="flex-1 flex flex-col items-center justify-center min-h-[300px]">
              <RiskBrain overallRisk={RiskLevel.HIGH} />
            </div>
            
            <div className="mt-6 space-y-4">
              <div className="p-4 bg-slate-800/50 rounded-xl border border-white/5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-300">Fake News NLP</span>
                  <span className="text-xs font-bold text-green-400 px-2 py-0.5 bg-green-500/10 rounded">ONLINE</span>
                </div>
                <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-green-500 h-full w-full rounded-full shadow-[0_0_10px_lime]"></div>
                </div>
              </div>
              
              <div className="p-4 bg-slate-800/50 rounded-xl border border-white/5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-300">Fraud Neural Net</span>
                  <span className="text-xs font-bold text-yellow-400 px-2 py-0.5 bg-yellow-500/10 rounded">LEARNING</span>
                </div>
                <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-yellow-500 h-full w-[75%] rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
          </CyberCard>
        </div>
      </div>
    </div>
  );
};
