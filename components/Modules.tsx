import React, { useState, useEffect } from 'react';
import { CyberCard, CyberButton, ScanOverlay, CyberBadge } from './CyberComponents';
import { MOCK_NEWS_SCENARIOS, MOCK_EMAIL_SCENARIOS, CODE_SNIPPET_BAD, CODE_SNIPPET_GOOD } from '../constants';
import { 
  AlertTriangle, CheckCircle, ShieldAlert, FileCode, Lock, Globe, Server, 
  Search, RefreshCw, Mail, ArrowRight, User, AlertOctagon, Smartphone
} from 'lucide-react';

// --- Fake News Detector ---
export const FakeNewsDetector: React.FC<{ isDemo: boolean }> = ({ isDemo }) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [text, setText] = useState(MOCK_NEWS_SCENARIOS[0].content);

  useEffect(() => {
    if (isDemo) {
      const interval = setInterval(() => handleAnalyze(), 8000);
      return () => clearInterval(interval);
    }
  }, [isDemo]);

  const handleAnalyze = () => {
    setAnalyzing(true);
    setResult(null);
    setTimeout(() => {
      setAnalyzing(false);
      const scenario = Math.random() > 0.5 ? MOCK_NEWS_SCENARIOS[0] : MOCK_NEWS_SCENARIOS[1];
      setText(scenario.content);
      setResult(scenario);
    }, 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      <div className="space-y-6">
        <div className="bg-slate-900/50 p-4 rounded-xl border border-white/5">
           <h4 className="text-sm font-medium text-slate-400 mb-3 flex items-center gap-2">
             <Search size={16} /> Source Input
           </h4>
           <textarea
            className="w-full h-48 bg-transparent border-none text-slate-200 focus:ring-0 resize-none placeholder:text-slate-600 font-sans text-lg leading-relaxed"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste article text or URL here..."
          />
        </div>
        <div className="flex justify-end">
          <CyberButton onClick={handleAnalyze} disabled={analyzing} size="lg" className="w-full md:w-auto">
            {analyzing ? 'Analyzing Content...' : 'Verify Authenticity'}
          </CyberButton>
        </div>
      </div>

      <CyberCard className="relative min-h-[300px] flex items-center justify-center">
        {analyzing && <ScanOverlay />}
        {!analyzing && !result && (
          <div className="text-center text-slate-500">
            <Globe className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p className="text-lg">Ready to analyze</p>
          </div>
        )}
        
        {result && !analyzing && (
          <div className="w-full space-y-8 animate-fade-in">
            <div className="text-center">
              <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${result.isFake ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
                {result.isFake ? <AlertOctagon size={40} /> : <CheckCircle size={40} />}
              </div>
              <h2 className={`text-4xl font-bold mb-2 ${result.isFake ? 'text-red-400' : 'text-green-400'}`}>
                {result.isFake ? 'Misinformation Detected' : 'Credible Source'}
              </h2>
              <p className="text-slate-400 max-w-md mx-auto">
                {result.isFake 
                  ? "This content shows strong signs of manipulation and lacks verifiable sources." 
                  : "This content appears to be factual and aligns with trusted sources."}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 p-4 rounded-xl text-center">
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">AI Confidence</div>
                <div className="text-2xl font-mono text-white">{result.confidence}%</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-xl text-center">
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Source Rating</div>
                <div className={`text-xl font-bold ${result.isFake ? 'text-red-400' : 'text-green-400'}`}>
                  {result.source}
                </div>
              </div>
            </div>
          </div>
        )}
      </CyberCard>
    </div>
  );
};

// --- Phishing Detector (Email Client Style) ---
export const PhishingDetector: React.FC<{ isDemo: boolean }> = ({ isDemo }) => {
  const [scenario, setScenario] = useState(MOCK_EMAIL_SCENARIOS[0]);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    if (isDemo) {
      const interval = setInterval(() => {
        setScanning(true);
        setTimeout(() => {
          setScenario(prev => prev === MOCK_EMAIL_SCENARIOS[0] ? MOCK_EMAIL_SCENARIOS[1] : MOCK_EMAIL_SCENARIOS[0]);
          setScanning(false);
        }, 2000);
      }, 7000);
      return () => clearInterval(interval);
    }
  }, [isDemo]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
      <div className="md:col-span-2 flex flex-col h-full">
        <div className="bg-slate-900 rounded-t-xl p-3 border border-slate-700 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
          </div>
          <div className="ml-4 text-xs text-slate-500 font-mono flex-1 text-center">Secure Mail Client v4.0</div>
        </div>
        <div className="flex-1 bg-slate-800/30 border-x border-b border-slate-700 rounded-b-xl p-8 relative overflow-hidden">
          {scanning && <ScanOverlay />}
          
          <div className="bg-white text-slate-900 rounded-lg shadow-2xl overflow-hidden max-w-2xl mx-auto">
            <div className="bg-slate-100 p-4 border-b border-slate-200">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg">{scenario.subject}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-8 h-8 bg-slate-300 rounded-full flex items-center justify-center text-slate-600 font-bold">
                      {scenario.sender[0].toUpperCase()}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{scenario.sender.split('@')[0]}</div>
                      <div className="text-xs text-slate-500">{scenario.sender}</div>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-400">Today, 10:42 AM</div>
              </div>
            </div>
            <div className="p-6 text-sm leading-relaxed text-slate-700">
              {scenario.body}
              {scenario.isPhishing && (
                <div className="mt-6 p-3 bg-blue-50 text-blue-600 rounded text-center cursor-pointer hover:bg-blue-100 transition-colors">
                  [Link] Verify Account
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="md:col-span-1">
        <CyberCard title="Safety Analysis" className="h-full">
          <div className="flex flex-col items-center justify-center h-full space-y-6">
            <div className={`relative w-40 h-40 flex items-center justify-center rounded-full border-[6px] ${scenario.isPhishing ? 'border-red-500/30 text-red-500' : 'border-green-500/30 text-green-500'}`}>
              <div className={`absolute inset-0 rounded-full ${scenario.isPhishing ? 'bg-red-500/10' : 'bg-green-500/10'} animate-pulse`}></div>
              <div className="text-center z-10">
                <div className="text-4xl font-bold">{scenario.riskScore}%</div>
                <div className="text-xs uppercase tracking-wider font-semibold mt-1">Risk Score</div>
              </div>
            </div>

            <div className="w-full">
              <h3 className={`text-xl font-bold text-center mb-4 ${scenario.isPhishing ? 'text-red-400' : 'text-green-400'}`}>
                {scenario.isPhishing ? 'MALICIOUS EMAIL' : 'SAFE TO OPEN'}
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm p-3 bg-slate-800/50 rounded-lg">
                  <span className="text-slate-400">Sender Reputation</span>
                  <CyberBadge status={scenario.isPhishing ? 'danger' : 'safe'} text={scenario.isPhishing ? 'Unknown' : 'Verified'} />
                </div>
                <div className="flex justify-between items-center text-sm p-3 bg-slate-800/50 rounded-lg">
                  <span className="text-slate-400">Link Analysis</span>
                  <CyberBadge status={scenario.isPhishing ? 'danger' : 'safe'} text={scenario.isPhishing ? 'Suspicious' : 'Safe'} />
                </div>
                <div className="flex justify-between items-center text-sm p-3 bg-slate-800/50 rounded-lg">
                  <span className="text-slate-400">Urgency Triggers</span>
                  <CyberBadge status={scenario.isPhishing ? 'warning' : 'safe'} text={scenario.isPhishing ? 'Detected' : 'None'} />
                </div>
              </div>
            </div>

            {scenario.isPhishing && (
              <CyberButton variant="danger" className="w-full">
                Delete & Block Sender
              </CyberButton>
            )}
          </div>
        </CyberCard>
      </div>
    </div>
  );
};

// --- Fraud Pattern Analyzer (New Visuals) ---
export const FraudAnalyzer: React.FC = () => {
  const transactions = [
    { id: 'TX-9921', user: 'Alice M.', amount: '$4,200.00', location: 'Nigeria', risk: 'high', time: '2 min ago' },
    { id: 'TX-9922', user: 'Bob D.', amount: '$24.50', location: 'USA', risk: 'low', time: '5 min ago' },
    { id: 'TX-9923', user: 'Charlie', amount: '$12,000.00', location: 'Russia', risk: 'critical', time: '12 min ago' },
    { id: 'TX-9924', user: 'Sarah J.', amount: '$150.00', location: 'USA', risk: 'low', time: '15 min ago' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <CyberCard title="Real-Time Transaction Stream" subtitle="Monitoring payment gateway for anomalies">
          <div className="overflow-hidden rounded-xl border border-slate-700/50">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-800/50 text-slate-400">
                <tr>
                  <th className="p-4 font-medium">Transaction ID</th>
                  <th className="p-4 font-medium">User</th>
                  <th className="p-4 font-medium">Amount</th>
                  <th className="p-4 font-medium">Location</th>
                  <th className="p-4 font-medium">Risk Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/5 transition-colors group cursor-pointer">
                    <td className="p-4 font-mono text-slate-300">{tx.id}</td>
                    <td className="p-4 text-white font-medium">{tx.user}</td>
                    <td className="p-4 text-slate-300">{tx.amount}</td>
                    <td className="p-4 text-slate-300">{tx.location}</td>
                    <td className="p-4">
                      <CyberBadge 
                        status={tx.risk === 'critical' || tx.risk === 'high' ? 'danger' : 'safe'} 
                        text={tx.risk === 'critical' ? 'CRITICAL' : tx.risk === 'high' ? 'HIGH RISK' : 'CLEAN'} 
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CyberCard>
        
        <div className="grid grid-cols-2 gap-4">
          <CyberCard>
            <div className="text-slate-400 text-sm mb-1">Blocked Value (24h)</div>
            <div className="text-3xl font-bold text-white">$142,590.00</div>
          </CyberCard>
          <CyberCard>
            <div className="text-slate-400 text-sm mb-1">False Positive Rate</div>
            <div className="text-3xl font-bold text-green-400">0.02%</div>
          </CyberCard>
        </div>
      </div>

      <div className="lg:col-span-1">
        <CyberCard title="Live Anomaly Map" className="h-full">
           <div className="h-64 rounded-xl bg-slate-800/50 border border-slate-700 flex items-center justify-center relative overflow-hidden mb-6">
             {/* Abstract Map Nodes */}
             <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-700 via-slate-900 to-slate-900"></div>
             <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_20px_white]"></div>
             
             {/* Ping Effects */}
             <div className="absolute top-1/3 left-1/3 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
             <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-red-500 rounded-full animate-ping delay-700"></div>
             
             <div className="absolute bottom-4 right-4 text-xs text-slate-500 font-mono">GLOBAL MONITOR ACTIVE</div>
           </div>
           
           <h4 className="font-bold text-white mb-2">Pattern Detected: Velocity Attack</h4>
           <p className="text-sm text-slate-400 mb-4">
             Multiple high-value transactions from varying IPs within 60 seconds on account 'Charlie'.
           </p>
           
           <CyberButton variant="danger" className="w-full">
             Freeze Account 'Charlie'
           </CyberButton>
        </CyberCard>
      </div>
    </div>
  );
};

// --- Code Security ---
export const CodeSecurity: React.FC<{ type: 'CORRECTOR' | 'SANITIZER'; isDemo: boolean }> = ({ type, isDemo }) => {
  const [fixed, setFixed] = useState(false);
  const [processing, setProcessing] = useState(false);

  const handleFix = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setFixed(true);
    }, 2000);
  };

  useEffect(() => {
    if (isDemo) {
      const interval = setInterval(() => {
        handleFix();
        setTimeout(() => setFixed(false), 5000);
      }, 7000);
      return () => clearInterval(interval);
    }
  }, [isDemo]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            {type === 'CORRECTOR' ? <FileCode className="text-cyan-400" size={28} /> : <Lock className="text-cyan-400" size={28} />}
            {type === 'CORRECTOR' ? 'Intelligent Code Repair' : 'Vulnerability Sanitizer'}
          </h2>
          <p className="text-slate-400 mt-1">AI automatically detects and patches security flaws in your codebase.</p>
        </div>
        <CyberButton onClick={handleFix} disabled={processing || fixed} variant="primary">
          {processing ? <RefreshCw className="animate-spin mr-2" /> : <ShieldAlert className="mr-2" />}
          {processing ? 'Patching...' : 'Auto-Remediate Vulnerability'}
        </CyberButton>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative">
        {/* Connector Line */}
        <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-slate-900 p-2 rounded-full border border-slate-700">
           <ArrowRight className="text-slate-500" />
        </div>

        <CyberCard title="Original Code (Unsafe)" className="border-red-500/20">
          <div className="bg-red-500/5 border border-red-500/10 rounded-lg p-4 mb-4">
             <div className="flex items-center gap-2 text-red-400 font-bold mb-1">
               <AlertTriangle size={18} /> Critical: SQL Injection
             </div>
             <p className="text-xs text-red-300/70">
               User input is concatenated directly into the query, allowing attackers to manipulate the database.
             </p>
          </div>
          <pre className="font-mono text-sm text-slate-300 bg-slate-950 p-6 rounded-lg overflow-x-auto border-l-4 border-red-500">
            {CODE_SNIPPET_BAD}
          </pre>
        </CyberCard>

        <CyberCard title="Secure Patched Version" className={fixed ? "border-green-500/20" : ""}>
           {processing ? (
            <div className="h-64 flex flex-col items-center justify-center text-cyan-400 space-y-4">
              <RefreshCw size={40} className="animate-spin" />
              <div className="text-sm font-mono tracking-widest">REWRITING LOGIC...</div>
            </div>
          ) : fixed ? (
            <div className="animate-fade-in h-full flex flex-col">
              <div className="bg-green-500/5 border border-green-500/10 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2 text-green-400 font-bold mb-1">
                  <CheckCircle size={18} /> Fixed: Parameterized Query
                </div>
                <p className="text-xs text-green-300/70">
                  Input is now treated as data, not code. The database is secure from injection attacks.
                </p>
              </div>
              <pre className="font-mono text-sm text-slate-300 bg-slate-950 p-6 rounded-lg overflow-x-auto border-l-4 border-green-500 flex-1">
                {CODE_SNIPPET_GOOD}
              </pre>
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-slate-600 border-2 border-dashed border-slate-800 rounded-lg">
              <p>Waiting for remediation action...</p>
            </div>
          )}
        </CyberCard>
      </div>
    </div>
  );
};

// --- Config Analyzer (Visual Checklist) ---
export const ConfigAnalyzer: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      <CyberCard title="Infrastructure Config">
        <div className="bg-slate-950 p-6 rounded-xl font-mono text-sm text-slate-400 border border-white/5 h-full overflow-auto">
          <div className="text-purple-400">apiVersion:</div> <span className="text-green-300">v1</span><br/>
          <div className="text-purple-400">kind:</div> <span className="text-green-300">Pod</span><br/>
          <div className="text-purple-400">metadata:</div><br/>
          &nbsp;&nbsp;<div className="text-blue-300">name:</div> frontend<br/>
          <div className="text-purple-400">spec:</div><br/>
          &nbsp;&nbsp;<div className="text-purple-400">containers:</div><br/>
          &nbsp;&nbsp;- <div className="text-blue-300">name:</div> app<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;<div className="text-blue-300">image:</div> my-app:latest<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;<div className="text-purple-400">securityContext:</div><br/>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<div className="text-red-400 bg-red-900/20 inline-block px-1 rounded">privileged: true</div> <span className="text-slate-600 ml-2"># 🚨 RISK DETECTED</span><br/>
          &nbsp;&nbsp;&nbsp;&nbsp;<div className="text-purple-400">ports:</div><br/>
          &nbsp;&nbsp;&nbsp;&nbsp;- <div className="text-blue-300">containerPort:</div> <span className="text-yellow-400">80</span>
        </div>
      </CyberCard>

      <div className="space-y-6">
        <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/10">
          <h3 className="text-xl font-bold text-white mb-6">Security Compliance Scan</h3>
          
          <div className="space-y-4">
            {/* Risk Item 1 */}
            <div className="flex items-start gap-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
               <div className="p-2 bg-red-500/20 rounded-lg text-red-500 mt-1">
                 <ShieldAlert size={20} />
               </div>
               <div className="flex-1">
                 <div className="flex justify-between items-center mb-1">
                    <h4 className="font-bold text-red-400 text-lg">Privileged Container</h4>
                    <CyberBadge status="danger" text="Critical" />
                 </div>
                 <p className="text-sm text-slate-400 mb-3">
                   The container is running as root (privileged), which gives it full access to the host machine. If compromised, the attacker takes over the server.
                 </p>
                 <CyberButton variant="ghost" size="sm" className="w-full">
                   Fix: Set privileged to 'false'
                 </CyberButton>
               </div>
            </div>

            {/* Risk Item 2 */}
            <div className="flex items-start gap-4 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
               <div className="p-2 bg-yellow-500/20 rounded-lg text-yellow-500 mt-1">
                 <Globe size={20} />
               </div>
               <div className="flex-1">
                 <div className="flex justify-between items-center mb-1">
                    <h4 className="font-bold text-yellow-400 text-lg">Insecure Port 80</h4>
                    <CyberBadge status="warning" text="Medium" />
                 </div>
                 <p className="text-sm text-slate-400 mb-3">
                   Traffic on port 80 is unencrypted (HTTP). Sensitive data can be intercepted by man-in-the-middle attacks.
                 </p>
                 <CyberButton variant="ghost" size="sm" className="w-full">
                   Fix: Enforce Port 443 (HTTPS)
                 </CyberButton>
               </div>
            </div>

            {/* Safe Item */}
            <div className="flex items-center gap-4 p-4 bg-green-500/5 border border-green-500/10 rounded-xl opacity-60">
               <div className="p-2 bg-green-500/20 rounded-lg text-green-500">
                 <CheckCircle size={20} />
               </div>
               <div>
                 <h4 className="font-bold text-green-400">Image Tagging</h4>
                 <p className="text-xs text-slate-500">Valid image source format.</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
