import React, { useState, useEffect } from 'react';
import { View, LogEntry, FileNode, Deployment } from './types';
import { PROJECT_SOURCE, MOCK_DEPLOYMENTS, DEMO_VIDEO_SCRIPT } from './constants';
import { Terminal } from './components/Terminal';
import { FileExplorer } from './components/FileExplorer';
import { generateAgentResponse } from './services/geminiService';
import { 
  LayoutDashboard, 
  Bot, 
  Workflow, 
  BrainCircuit, 
  Code2, 
  Rocket, 
  Play, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle,
  GitPullRequest,
  Network,
  ArrowRight,
  Database,
  Github,
  Search,
  Zap,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

export default function App() {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);
  const [agentInput, setAgentInput] = useState('');
  const [agentThinking, setAgentThinking] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [rlData, setRlData] = useState<{epoch: number, reward: number}[]>([
    { epoch: 1, reward: 0.1 },
    { epoch: 2, reward: 0.25 },
    { epoch: 3, reward: 0.4 },
    { epoch: 4, reward: 0.55 },
    { epoch: 5, reward: 0.68 },
  ]);

  const addLog = (source: LogEntry['source'], message: string, type: LogEntry['type'] = 'info') => {
    setLogs(prev => [...prev, {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
      source,
      message,
      type
    }]);
  };

  useEffect(() => {
    addLog('SYSTEM', 'Initializing AutoDev 2.0 Kernel...', 'info');
    setTimeout(() => addLog('KESTRA', 'Orchestration Engine: ONLINE', 'success'), 500);
    setTimeout(() => addLog('OUMI', 'RL Reward Model v2.5: LOADED', 'success'), 800);
    setTimeout(() => addLog('VERCEL', 'Deployment Pipeline: CONNECTED', 'success'), 1200);
    setTimeout(() => addLog('SYSTEM', 'System Ready. Awaiting instructions.', 'success'), 1500);
  }, []);

  const handleAgentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agentInput.trim()) return;

    const userMsg = agentInput;
    setAgentInput('');
    addLog('CLINE', `User Request: ${userMsg}`, 'info');
    setAgentThinking(true);

    const response = await generateAgentResponse(userMsg);
    setAgentThinking(false);
    
    addLog('CLINE', 'Processing logic...', 'warning');
    setTimeout(() => addLog('CLINE', `Plan: \n${response}`, 'success'), 500);
    setTimeout(() => addLog('CLINE', 'Applying codebase mutations...', 'info'), 1500);
    setTimeout(() => addLog('VERCEL', 'Preview deployment triggered...', 'info'), 2500);
    setTimeout(() => addLog('KESTRA', 'Generating PR summary...', 'info'), 3500);
  };

  const handleRunWorkflow = () => {
    addLog('KESTRA', 'Triggering "Decision Engine"...', 'info');
    setTimeout(() => addLog('KESTRA', 'Scanning repository state...', 'info'), 1000);
    setTimeout(() => addLog('KESTRA', 'Analysis Complete: 98% Health Score.', 'success'), 2500);
  };

  const handleRunTraining = () => {
    addLog('OUMI', 'Initiating PPO Training Loop...', 'warning');
    let epoch = rlData.length + 1;
    const interval = setInterval(() => {
      if (epoch > rlData.length + 5) {
        clearInterval(interval);
        addLog('OUMI', 'Training Complete. Weights updated.', 'success');
        return;
      }
      const newReward = Math.min(0.95, (rlData[rlData.length - 1]?.reward || 0) + (Math.random() * 0.1));
      setRlData(prev => [...prev, { epoch, reward: Number(newReward.toFixed(2)) }]);
      addLog('OUMI', `Epoch ${epoch}: Reward = ${newReward.toFixed(2)}`, 'info');
      epoch++;
    }, 1000);
  };

  const handleDeploy = () => {
    addLog('VERCEL', 'Queuing Production Build...', 'info');
    setTimeout(() => addLog('VERCEL', 'Building static assets...', 'info'), 1000);
    setTimeout(() => addLog('VERCEL', 'Optimizing edge functions...', 'info'), 2500);
    setTimeout(() => addLog('VERCEL', 'Deployed: https://autodev-prod.vercel.app', 'success'), 4000);
  };

  /* --- RENDERERS --- */

  const renderDashboard = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
      {/* Stats */}
      <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
        <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl group-hover:bg-blue-500/30 transition-all"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
             <div>
               <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold">Active Agents</p>
               <h3 className="text-4xl font-bold text-white mt-1">3</h3>
             </div>
             <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 border border-blue-500/20">
               <Bot size={20} />
             </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 w-fit px-2 py-1 rounded-full border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Operational
          </div>
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
         <div className="absolute -right-6 -top-6 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl group-hover:bg-purple-500/30 transition-all"></div>
         <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
             <div>
               <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold">Model Accuracy</p>
               <h3 className="text-4xl font-bold text-white mt-1">94.2%</h3>
             </div>
             <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400 border border-purple-500/20">
               <BrainCircuit size={20} />
             </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
             <ArrowRight size={12} className="-rotate-45 text-emerald-400" /> 
             <span className="text-emerald-400">+2.4%</span> vs last epoch
          </div>
         </div>
      </div>

      <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
         <div className="absolute -right-6 -top-6 w-24 h-24 bg-orange-500/20 rounded-full blur-2xl group-hover:bg-orange-500/30 transition-all"></div>
         <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
             <div>
               <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold">Pending PRs</p>
               <h3 className="text-4xl font-bold text-white mt-1">2</h3>
             </div>
             <div className="p-3 bg-orange-500/10 rounded-xl text-orange-400 border border-orange-500/20">
               <GitPullRequest size={20} />
             </div>
          </div>
          <div className="text-xs text-slate-400">
             CodeRabbit review in progress...
          </div>
         </div>
      </div>

      {/* Main Feed */}
      <div className="col-span-1 md:col-span-2 lg:col-span-2 glass-panel rounded-2xl flex flex-col">
        <div className="p-5 border-b border-white/5 flex justify-between items-center">
          <h3 className="font-semibold text-slate-200">System Activity</h3>
          <button className="text-xs text-blue-400 hover:text-blue-300 transition">View Full Logs</button>
        </div>
        <div className="p-5 space-y-6">
          <div className="flex gap-4 relative">
             <div className="absolute left-[19px] top-8 bottom-[-24px] w-0.5 bg-slate-800"></div>
             <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0 z-10">
               <Code2 size={18} className="text-blue-400" />
             </div>
             <div>
                <div className="flex items-center gap-2">
                   <h4 className="text-sm font-medium text-slate-200">Component Generated</h4>
                   <span className="text-[10px] text-slate-500">10m ago</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">Cline created <code className="bg-white/5 px-1 py-0.5 rounded text-blue-200">Header.tsx</code> and updated routing configuration.</p>
             </div>
          </div>
          <div className="flex gap-4 relative">
             <div className="w-10 h-10 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center shrink-0 z-10">
               <Zap size={18} className="text-purple-400" />
             </div>
             <div>
                <div className="flex items-center gap-2">
                   <h4 className="text-sm font-medium text-slate-200">Auto-Fix Applied</h4>
                   <span className="text-[10px] text-slate-500">45m ago</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">Kestra detected type mismatch in <code className="bg-white/5 px-1 py-0.5 rounded text-purple-200">user.ts</code>. Patch applied.</p>
             </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-panel rounded-2xl p-5">
        <h3 className="font-semibold text-slate-200 mb-4">Quick Commands</h3>
        <div className="space-y-3">
           <button onClick={() => setCurrentView(View.AGENT)} className="w-full group relative overflow-hidden rounded-xl bg-slate-800/50 hover:bg-blue-600/20 border border-white/5 hover:border-blue-500/30 transition-all p-4 text-left">
              <div className="flex items-center gap-3 relative z-10">
                 <Bot size={18} className="text-slate-400 group-hover:text-blue-400 transition-colors" />
                 <div>
                    <div className="text-sm font-medium text-slate-200">New Feature Task</div>
                    <div className="text-[10px] text-slate-500">Assign task to Cline</div>
                 </div>
              </div>
           </button>
           <button onClick={handleRunWorkflow} className="w-full group relative overflow-hidden rounded-xl bg-slate-800/50 hover:bg-purple-600/20 border border-white/5 hover:border-purple-500/30 transition-all p-4 text-left">
              <div className="flex items-center gap-3 relative z-10">
                 <Play size={18} className="text-slate-400 group-hover:text-purple-400 transition-colors" />
                 <div>
                    <div className="text-sm font-medium text-slate-200">Run Decision Engine</div>
                    <div className="text-[10px] text-slate-500">Trigger Kestra Analysis</div>
                 </div>
              </div>
           </button>
           <button onClick={handleDeploy} className="w-full group relative overflow-hidden rounded-xl bg-slate-800/50 hover:bg-emerald-600/20 border border-white/5 hover:border-emerald-500/30 transition-all p-4 text-left">
              <div className="flex items-center gap-3 relative z-10">
                 <Rocket size={18} className="text-slate-400 group-hover:text-emerald-400 transition-colors" />
                 <div>
                    <div className="text-sm font-medium text-slate-200">Deploy to Vercel</div>
                    <div className="text-[10px] text-slate-500">Ship to Production</div>
                 </div>
              </div>
           </button>
        </div>
      </div>
    </div>
  );

  const renderAgent = () => (
    <div className="h-full flex flex-col animate-fade-in">
      <div className="glass-panel p-6 rounded-t-2xl flex-1 flex flex-col min-h-0">
        <div className="flex items-center justify-between mb-6">
           <h2 className="text-xl font-bold flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
               <Bot className="text-blue-400" size={18} />
             </div>
             Cline Agent
           </h2>
           <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded border border-blue-500/20">v2.5.0-beta</span>
        </div>
        
        <div className="flex-1 bg-black/20 rounded-xl p-4 mb-4 overflow-y-auto border border-white/5 space-y-6">
           <div className="flex gap-4">
             <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0 shadow-lg shadow-blue-900/50">
               <Bot size={16} className="text-white" />
             </div>
             <div className="bg-slate-800/80 backdrop-blur border border-white/10 p-4 rounded-2xl rounded-tl-none max-w-[85%] shadow-sm">
               <p className="text-slate-300 text-sm leading-relaxed">
                 AutoDev 2.0 system initialized. I have full access to the codebase, workflows, and deployment pipeline. 
                 <br/><br/>
                 What would you like me to build today?
               </p>
             </div>
           </div>

           {logs.filter(l => l.source === 'CLINE').map(l => (
             <div key={l.id} className={`flex gap-4 ${l.message.startsWith('User') ? 'flex-row-reverse' : ''}`}>
               <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-lg ${l.message.startsWith('User') ? 'bg-slate-600' : 'bg-blue-600 shadow-blue-900/50'}`}>
                 {l.message.startsWith('User') ? <span className="text-xs font-bold text-white">ME</span> : <Bot size={16} className="text-white" />}
               </div>
               <div className={`p-4 rounded-2xl max-w-[85%] text-sm leading-relaxed border ${
                 l.message.startsWith('User') 
                  ? 'bg-blue-600/20 border-blue-500/30 text-blue-100 rounded-tr-none' 
                  : 'bg-slate-800/80 border-white/10 text-slate-300 rounded-tl-none backdrop-blur'
               }`}>
                 <p className="whitespace-pre-wrap">{l.message.replace('User Request: ', '')}</p>
               </div>
             </div>
           ))}

           {agentThinking && (
             <div className="flex gap-4">
               <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0 shadow-lg shadow-blue-900/50">
                 <Bot size={16} className="text-white" />
               </div>
               <div className="bg-slate-800/80 border border-white/10 p-4 rounded-2xl rounded-tl-none">
                 <div className="flex gap-1.5">
                   <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"></div>
                   <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce delay-75"></div>
                   <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce delay-150"></div>
                 </div>
               </div>
             </div>
           )}
        </div>

        <form onSubmit={handleAgentSubmit} className="relative">
          <input 
            type="text" 
            value={agentInput}
            onChange={(e) => setAgentInput(e.target.value)}
            placeholder="Type your instructions here..."
            className="w-full bg-slate-900/50 border border-white/10 rounded-xl pl-5 pr-32 py-4 text-slate-200 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-slate-600"
          />
          <button 
            type="submit"
            className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-500 text-white px-6 rounded-lg font-medium transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-900/20"
            disabled={agentThinking || !agentInput}
          >
            {agentThinking ? <RefreshCw className="animate-spin" size={18}/> : <Rocket size={18} />}
            <span className="text-sm">Run</span>
          </button>
        </form>
      </div>
    </div>
  );

  const renderSource = () => (
    <div className="h-full flex flex-col glass-panel rounded-xl overflow-hidden animate-fade-in">
      <div className="bg-slate-900/50 px-4 py-3 border-b border-white/5 flex justify-between items-center backdrop-blur">
        <h3 className="font-semibold text-slate-300 flex items-center gap-2 text-sm">
          <Code2 size={16} className="text-blue-400" /> Source Browser
        </h3>
        <span className="text-[10px] bg-white/5 px-2 py-1 rounded text-slate-500 border border-white/5">READ ONLY</span>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <FileExplorer 
          files={PROJECT_SOURCE} 
          onSelect={setSelectedFile} 
          selectedFile={selectedFile} 
        />
        <div className="flex-1 bg-[#0d1117] overflow-auto relative">
          {selectedFile ? (
             <div className="min-h-full">
                <div className="sticky top-0 bg-[#0d1117]/90 backdrop-blur px-6 py-3 border-b border-white/5 text-xs text-slate-400 font-mono z-10 flex items-center gap-2">
                   <span className="opacity-50">src /</span> 
                   <span className="text-blue-400">{selectedFile.name}</span>
                </div>
                <pre className="p-6 text-sm font-mono text-slate-300 leading-relaxed selection:bg-blue-500/30">
                  <code>{selectedFile.content}</code>
                </pre>
             </div>
          ) : (
            <div className="flex items-center justify-center h-full flex-col gap-4 text-slate-700">
              <Code2 size={64} strokeWidth={1} />
              <p className="text-sm">Select a file to inspect source</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderWorkflows = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
               <Workflow className="text-purple-400" size={18} />
            </div>
            Workflow Orchestration
          </h2>
          <button 
            onClick={handleRunWorkflow} 
            className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg text-sm transition shadow-lg shadow-purple-900/20 flex items-center gap-2"
          >
            <Play size={14} /> Run Manually
          </button>
        </div>
        
        <div className="grid gap-4">
           {[
             { name: 'Repo Summary', cron: 'Daily 09:00 UTC', icon: RefreshCw, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', status: 'Success' },
             { name: 'Decision Engine', cron: 'Event Triggered', icon: BrainCircuit, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', status: 'Success' },
             { name: 'Auto PR Creation', cron: 'On-Demand', icon: GitPullRequest, color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20', status: 'Idle' }
           ].map((wf, i) => (
             <div key={i} className="bg-slate-800/40 border border-white/5 rounded-xl p-4 flex items-center justify-between hover:bg-slate-800/60 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className={`p-2.5 rounded-lg ${wf.bg} ${wf.border} border`}>
                    <wf.icon className={wf.color} size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-200 group-hover:text-white transition-colors">{wf.name}</h3>
                    <p className="text-xs text-slate-500">{wf.cron}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full border ${
                      wf.status === 'Success' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/10' : 'bg-slate-700/30 text-slate-400 border-slate-600/30'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${wf.status === 'Success' ? 'bg-emerald-400' : 'bg-slate-400'}`}></div>
                    {wf.status}
                  </div>
                  <ChevronRight size={16} className="text-slate-600" />
                </div>
             </div>
           ))}
        </div>
      </div>
      
      {/* Visual Workflow Diagram */}
      <div className="glass-panel rounded-2xl p-8 overflow-hidden relative">
         <h3 className="font-semibold mb-8 text-slate-300">Live Execution Graph</h3>
         <div className="flex items-center justify-center gap-4 md:gap-12 relative z-10">
             
             <div className="flex flex-col items-center gap-3">
               <div className="w-16 h-16 glass-card rounded-2xl flex items-center justify-center relative">
                 <Github size={28} className="text-white" />
                 <div className="absolute -bottom-1 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
               </div>
               <span className="text-xs font-mono text-slate-400">Trigger</span>
             </div>

             <div className="flex-1 h-px bg-slate-700 relative max-w-[100px]">
               <div className="absolute inset-0 bg-blue-500 w-1/2 animate-[slide_1.5s_infinite]"></div>
             </div>

             <div className="flex flex-col items-center gap-3">
               <div className="w-20 h-20 bg-purple-900/20 rounded-2xl border border-purple-500/40 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.15)] relative">
                 <div className="absolute inset-0 rounded-2xl border border-purple-400/20 animate-pulse"></div>
                 <Workflow size={32} className="text-purple-400" />
               </div>
               <span className="text-xs font-mono text-purple-400 font-bold">Kestra</span>
             </div>

             <div className="flex-1 h-px bg-slate-700 relative max-w-[100px]"></div>

             <div className="flex flex-col items-center gap-3 opacity-60">
               <div className="w-16 h-16 glass-card rounded-2xl flex items-center justify-center border-dashed border-slate-600">
                 <Bot size={28} className="text-slate-300" />
               </div>
               <span className="text-xs font-mono text-slate-500">Agent</span>
             </div>
         </div>
      </div>
    </div>
  );

  const renderTraining = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold flex items-center gap-3">
               <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center border border-orange-500/30">
                <BrainCircuit className="text-orange-400" size={18} />
               </div>
               RLHF Training
            </h2>
            <button 
              onClick={handleRunTraining}
              className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-lg text-sm transition shadow-lg shadow-orange-900/20"
            >
              Start Fine-Tuning
            </button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={rlData}>
                <defs>
                  <linearGradient id="colorReward" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="epoch" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis stroke="#64748b" domain={[0, 1]} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: 'rgba(255,255,255,0.1)', color: '#f1f5f9', borderRadius: '8px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="reward" 
                  stroke="#f97316" 
                  fillOpacity={1} 
                  fill="url(#colorReward)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 flex flex-col">
          <h3 className="font-semibold text-slate-200 mb-6 flex items-center gap-2">
            <Zap size={16} className="text-yellow-400" />
            Config Parameters
          </h3>
          <div className="space-y-0 flex-1">
             {[
               {k: 'Base Model', v: 'Gemini 2.5 Flash'},
               {k: 'Algorithm', v: 'PPO'},
               {k: 'Learning Rate', v: '1e-5'},
               {k: 'Batch Size', v: '32'},
               {k: 'Dataset', v: '1.2k Samples'}
             ].map((item, i) => (
                <div key={i} className="flex justify-between py-3 border-b border-white/5 last:border-0 text-sm">
                   <span className="text-slate-500">{item.k}</span>
                   <span className="text-slate-200 font-mono">{item.v}</span>
                </div>
             ))}
          </div>
          <div className="mt-6 bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 text-xs text-orange-200 flex items-start gap-3">
             <AlertCircle size={16} className="shrink-0 mt-0.5" />
             <p>Training consumes Oumi compute credits. Ensure your budget allows for continuous fine-tuning.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDeployments = () => (
     <div className="glass-panel rounded-2xl overflow-hidden animate-fade-in">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
           <h2 className="text-xl font-bold flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center border border-green-500/30">
                <Rocket className="text-green-400" size={18} />
              </div>
              Deployments
           </h2>
           <button onClick={handleDeploy} className="bg-slate-100 hover:bg-white text-slate-900 px-4 py-2 rounded-lg text-sm font-bold transition shadow-lg shadow-white/10">
             New Deployment
           </button>
        </div>
        <div>
           {MOCK_DEPLOYMENTS.map((deploy) => (
             <div key={deploy.id} className="p-5 border-b border-white/5 hover:bg-white/5 transition flex items-center justify-between group">
                <div className="flex items-center gap-5">
                   <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
                     deploy.status === 'READY' ? 'bg-green-500/10 border-green-500/20 text-green-400' :
                     deploy.status === 'BUILDING' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' :
                     'bg-red-500/10 border-red-500/20 text-red-400'
                   }`}>
                     {deploy.status === 'BUILDING' ? <RefreshCw className="animate-spin" size={20}/> : <Rocket size={20} />}
                   </div>
                   <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{deploy.name}</h4>
                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-1.5 font-mono">
                        <span className="flex items-center gap-1.5"><GitPullRequest size={12}/> {deploy.branch}</span>
                        <span className="text-slate-700">|</span>
                        <span>{deploy.commit}</span>
                        <span className="text-slate-700">|</span>
                        <span>{deploy.time}</span>
                      </div>
                   </div>
                </div>
                <div className="flex items-center gap-6">
                  {deploy.status === 'READY' && (
                     <a href={deploy.url} target="_blank" rel="noreferrer" className="text-xs font-medium text-slate-400 hover:text-white flex items-center gap-1 transition-colors">
                        Visit <ArrowRight size={10} -rotate-45 />
                     </a>
                  )}
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                     deploy.status === 'READY' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                     deploy.status === 'BUILDING' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                     'bg-red-500/10 text-red-400 border-red-500/20'
                  }`}>
                    {deploy.status}
                  </span>
                </div>
             </div>
           ))}
        </div>
     </div>
  );

  const renderArchitecture = () => (
    <div className="h-full flex flex-col glass-panel rounded-2xl overflow-hidden animate-fade-in">
      <div className="p-6 border-b border-white/5 bg-slate-900/50 backdrop-blur">
        <h2 className="text-xl font-bold flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
            <Network className="text-indigo-400" size={18} />
          </div>
          Architecture
        </h2>
      </div>
      <div className="flex-1 p-8 overflow-y-auto flex flex-col items-center justify-center relative">
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-20"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-y-12 gap-x-8 max-w-6xl w-full relative z-10">
          
          {[
            { id: 1, icon: LayoutDashboard, label: 'User / Dashboard', sub: 'Input Goals', color: 'bg-slate-700' },
            { id: 2, icon: Bot, label: 'Cline Agent', sub: 'Generates Code', color: 'bg-blue-600', ring: 'ring-blue-500/40' },
            { id: 3, icon: Workflow, label: 'Kestra', sub: 'Orchestration', color: 'bg-purple-600', ring: 'ring-purple-500/40' },
            { id: 4, icon: Github, label: 'GitHub', sub: 'Version Control', color: 'bg-slate-800' },
            { id: 8, icon: BrainCircuit, label: 'Oumi RL', sub: 'Model Training', color: 'bg-orange-600', ring: 'ring-orange-500/40', order: 'order-last md:order-none' },
            { id: 7, icon: Database, label: 'Feedback Loop', sub: 'Metrics', color: 'bg-indigo-600', order: 'md:col-start-2' },
            { id: 6, icon: Rocket, label: 'Vercel', sub: 'Deployment', color: 'bg-black border border-white/20' },
            { id: 5, icon: Search, label: 'CodeRabbit', sub: 'AI Review', color: 'bg-red-600', ring: 'ring-red-500/40' },
          ].map((node) => (
             <div key={node.id} className={`flex flex-col items-center text-center space-y-4 group relative ${node.order || ''}`}>
                <div className={`w-20 h-20 rounded-3xl ${node.color} flex items-center justify-center shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-2 relative z-10 ${node.ring ? `ring-4 ${node.ring}` : ''}`}>
                   <div className="absolute -top-3 -right-3 bg-slate-900 border border-slate-700 text-slate-400 text-xs font-bold w-8 h-8 rounded-full flex items-center justify-center z-20">
                     {node.id}
                   </div>
                   <node.icon className="text-white" size={36} />
                </div>
                
                {/* Connecting Lines for Grid Flow */}
                {(node.id !== 4 && node.id !== 5 && node.id !== 8) && (
                   <div className="hidden md:block absolute top-10 -right-[50%] w-full h-0.5 bg-slate-700 -z-10">
                      <div className="absolute inset-0 bg-white w-1/2 animate-[slide_2s_infinite] opacity-50"></div>
                   </div>
                )}
                
                <div>
                  <h3 className="font-bold text-white text-lg tracking-tight">{node.label}</h3>
                  <p className="text-xs text-slate-400 font-mono mt-1 uppercase tracking-wider">{node.sub}</p>
                </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full bg-[#030712] text-slate-200 overflow-hidden font-sans selection:bg-blue-500/30">
      
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-72' : 'w-20'} bg-[#0B0F19]/80 backdrop-blur-xl border-r border-white/5 flex flex-col shrink-0 transition-all duration-300 relative z-50`}>
        <div className="p-6 border-b border-white/5 flex items-center gap-4">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20">
            <span className="font-bold text-white">A</span>
          </div>
          {sidebarOpen && (
             <div className="animate-fade-in">
               <h1 className="text-lg font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
                 AutoDev 2.0
               </h1>
               <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Autonomous Core</p>
             </div>
          )}
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {[
            { id: View.DASHBOARD, icon: LayoutDashboard, label: 'Dashboard' },
            { type: 'label', label: 'Engines' },
            { id: View.AGENT, icon: Bot, label: 'Cline Agent' },
            { id: View.WORKFLOWS, icon: Workflow, label: 'Kestra Flows' },
            { id: View.TRAINING, icon: BrainCircuit, label: 'Oumi Training' },
            { type: 'label', label: 'Artifacts' },
            { id: View.DEPLOYMENTS, icon: Rocket, label: 'Deployments' },
            { id: View.SOURCE, icon: Code2, label: 'Source Browser' },
            { id: View.ARCHITECTURE, icon: Network, label: 'Architecture' },
          ].map((item, idx) => {
             if (item.type === 'label') {
               return sidebarOpen ? (
                 <div key={idx} className="pt-6 pb-2 px-3 text-[10px] font-bold text-slate-600 uppercase tracking-widest animate-fade-in">
                   {item.label}
                 </div>
               ) : <div key={idx} className="h-4"></div>
             }
             return (
              <button 
                key={item.id}
                onClick={() => setCurrentView(item.id as View)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${
                  currentView === item.id 
                  ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' 
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                }`}
              >
                {currentView === item.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>}
                <item.icon size={20} className={currentView === item.id ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'} />
                {sidebarOpen && <span className="font-medium text-sm animate-fade-in">{item.label}</span>}
                {!sidebarOpen && currentView === item.id && <div className="absolute right-2 w-1.5 h-1.5 rounded-full bg-blue-400"></div>}
              </button>
             )
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
           <button onClick={() => setSidebarOpen(!sidebarOpen)} className="absolute -right-3 top-20 bg-slate-800 border border-slate-700 rounded-full p-1 text-slate-400 hover:text-white transition shadow-lg">
              {sidebarOpen ? <X size={12} /> : <Menu size={12} />}
           </button>
           <div className={`flex items-center gap-3 p-2 rounded-xl bg-white/5 border border-white/5 ${!sidebarOpen && 'justify-center'}`}>
             <div className="w-8 h-8 rounded-full bg-slate-700 border border-slate-500 overflow-hidden shrink-0">
                <img src="https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff" alt="User" />
             </div>
             {sidebarOpen && (
               <div className="overflow-hidden">
                 <p className="text-sm font-medium text-white truncate">Admin User</p>
                 <div className="flex items-center gap-1.5 mt-0.5">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                   <p className="text-xs text-slate-400">Online</p>
                 </div>
               </div>
             )}
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Ambient background glow */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
            <div className="absolute top-[-20%] left-[20%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[128px]"></div>
            <div className="absolute bottom-[-20%] right-[10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[128px]"></div>
        </div>

        {/* View Content */}
        <div className="flex-1 p-4 md:p-8 overflow-y-auto relative z-10 scrollbar-hide">
           <header className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  {currentView === View.DASHBOARD && 'Mission Control'}
                  {currentView === View.AGENT && 'Autonomous Agent'}
                  {currentView === View.WORKFLOWS && 'Orchestration'}
                  {currentView === View.TRAINING && 'Reinforcement Learning'}
                  {currentView === View.SOURCE && 'Project Source'}
                  {currentView === View.DEPLOYMENTS && 'Deployment Status'}
                  {currentView === View.ARCHITECTURE && 'System Architecture'}
                </h2>
                <p className="text-slate-500 text-sm mt-1">Overview of system performance and active tasks</p>
              </div>
              
              <div className="flex items-center gap-4">
                <a 
                  href="#" 
                  onClick={(e) => {
                    e.preventDefault(); 
                    const blob = new Blob([DEMO_VIDEO_SCRIPT], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'demo_script.txt';
                    a.click();
                  }}
                  className="text-xs font-mono text-slate-400 hover:text-white transition border-b border-dashed border-slate-600 hover:border-white pb-0.5"
                >
                  DOWNLOAD_SCRIPT
                </a>
              </div>
           </header>

           <div className="min-h-[calc(100vh-250px)]">
            {currentView === View.DASHBOARD && renderDashboard()}
            {currentView === View.AGENT && renderAgent()}
            {currentView === View.WORKFLOWS && renderWorkflows()}
            {currentView === View.TRAINING && renderTraining()}
            {currentView === View.SOURCE && renderSource()}
            {currentView === View.DEPLOYMENTS && renderDeployments()}
            {currentView === View.ARCHITECTURE && renderArchitecture()}
           </div>
        </div>

        {/* Floating Terminal Console */}
        {(currentView !== View.SOURCE && currentView !== View.ARCHITECTURE) && (
          <div className="h-48 shrink-0 relative z-20 px-4 md:px-8 pb-4">
             <Terminal logs={logs} />
          </div>
        )}
      </main>
    </div>
  );
}