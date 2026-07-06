import React, { useState, useEffect } from 'react';
import { 
  Satellite, 
  Activity, 
  AlertTriangle, 
  Cpu, 
  BatteryCharging, 
  Thermometer, 
  Zap, 
  Clock, 
  ShieldAlert,
  Globe,
  Radio,
  ServerCrash
} from 'lucide-react';

// --- THEME CONSTANTS (From PGSMIP Blueprint) ---
const COLORS = {
  spaceBlack: '#0A0F1E',
  navy: '#0D1B3E',
  orbitalBlue: '#1A3A6B',
  cyan: '#00D4FF',
  green: '#00FF94',
  amber: '#FF6B35',
  red: '#FF3366',
  purple: '#7B61FF',
  white: '#E2E8F0',
  gray: '#94A3B8'
};

// --- MOCK DATA GENERATORS ---
const generateTelemetry = () => ({
  power: (Math.random() * (100 - 95) + 95).toFixed(1),
  aocs: (Math.random() * 0.05).toFixed(4),
  thermal: (Math.random() * (50 - 45) + 45).toFixed(1),
  transponder: (Math.random() * (99 - 90) + 90).toFixed(1),
  obcLoad: (Math.random() * (60 - 30) + 30).toFixed(0),
});

const initialFleet = [
  { id: 'SAT-01', type: 'GEO-COM', status: 'optimal', health: 98, nextMaint: '144h', rmp: 1240 },
  { id: 'SAT-02', type: 'LEO-IMG', status: 'warning', health: 76, nextMaint: '12h', anomaly: 'AOCS Drift Detected' },
  { id: 'SAT-03', type: 'GEO-BBS', status: 'optimal', health: 94, nextMaint: '320h' },
  { id: 'SAT-04', type: 'MEO-NAV', status: 'critical', health: 42, nextMaint: 'IMMEDIATE', anomaly: 'Thermal Cascade Risk' },
  { id: 'SAT-05', type: 'LEO-COM', status: 'optimal', health: 99, nextMaint: '500h' },
];

const anomalyTimeline = [
  { time: '-12:00', sat: 'SAT-04', subsystem: 'Thermal', type: 'historical', desc: 'Heater H2 stuck off', color: COLORS.amber },
  { time: '-04:30', sat: 'SAT-02', subsystem: 'AOCS', type: 'historical', desc: 'Momentum wheel friction spike', color: COLORS.amber },
  { time: 'LIVE', sat: 'SAT-04', subsystem: 'Thermal', type: 'critical', desc: 'Radiator efficiency dropping >15%', color: COLORS.red },
  { time: '+24:00', sat: 'SAT-04', subsystem: 'Power', type: 'predicted', desc: 'Predicted battery capacity loss', color: COLORS.purple },
  { time: '+72:00', sat: 'SAT-02', subsystem: 'AOCS', type: 'predicted', desc: '90% prob of safe-mode trigger', color: COLORS.purple },
];

export default function App() {
  const [telemetry, setTelemetry] = useState(generateTelemetry());
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isPulsing, setIsPulsing] = useState(false);

  // Simulate real-time data stream (1Hz as per blueprint)
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(generateTelemetry());
      setIsPulsing(true);
      setTimeout(() => setIsPulsing(false), 200);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex text-sm" style={{ backgroundColor: COLORS.spaceBlack, color: COLORS.white, fontFamily: "'Inter', sans-serif" }}>
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-64 border-r flex flex-col" style={{ borderColor: COLORS.orbitalBlue, backgroundColor: COLORS.navy }}>
        <div className="p-6 border-b" style={{ borderColor: COLORS.orbitalBlue }}>
          <div className="flex items-center gap-3">
            <Radio size={28} style={{ color: COLORS.cyan }} />
            <div>
              <h1 className="font-bold text-lg tracking-wider" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>PGSMIP</h1>
              <p className="text-xs" style={{ color: COLORS.cyan }}>INTEL PLATFORM v2.4</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-2">
          <NavItem icon={<Activity />} label="Fleet Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <NavItem icon={<Satellite />} label="Asset Deep Dive" />
          <NavItem icon={<Cpu />} label="Predictive Analytics" indicator="AI" />
          <NavItem icon={<Globe />} label="Space Weather" />
          <NavItem icon={<ShieldAlert />} label="Alert Center" alert={2} />
        </nav>

        <div className="p-4 m-4 border rounded bg-opacity-20" style={{ borderColor: COLORS.orbitalBlue, backgroundColor: COLORS.orbitalBlue }}>
          <div className="text-xs mb-2" style={{ color: COLORS.gray }}>SYSTEM STATUS</div>
          <div className="flex justify-between items-center mb-1">
            <span className="font-mono text-xs">INGESTION</span>
            <span className="font-mono text-xs" style={{ color: COLORS.green }}>100%</span>
          </div>
          <div className="flex justify-between items-center mb-1">
            <span className="font-mono text-xs">ML PIPELINE</span>
            <span className="font-mono text-xs" style={{ color: COLORS.green }}>ONLINE</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-mono text-xs">LATENCY</span>
            <span className="font-mono text-xs" style={{ color: COLORS.cyan }}>14ms</span>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* TOP COMMAND BAR */}
        <header className="h-16 border-b flex items-center justify-between px-6" style={{ borderColor: COLORS.orbitalBlue, backgroundColor: COLORS.spaceBlack }}>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: COLORS.green }}></span>
              <span className="font-mono text-xs" style={{ color: COLORS.gray }}>CONN: SC-LINK-PROXIMA</span>
            </div>
          </div>
          <div className="flex items-center gap-6 font-mono text-xs">
            <div className="flex items-center gap-2 border px-3 py-1 rounded" style={{ borderColor: COLORS.red, backgroundColor: `${COLORS.red}20` }}>
              <AlertTriangle size={14} style={{ color: COLORS.red }} />
              <span style={{ color: COLORS.red }}>2 ACTIVE ALERTS</span>
            </div>
            <div className="flex items-center gap-2 border px-3 py-1 rounded" style={{ borderColor: COLORS.amber, backgroundColor: `${COLORS.amber}20` }}>
              <Clock size={14} style={{ color: COLORS.amber }} />
              <span style={{ color: COLORS.amber }}>NEXT MAINT: SAT-02 (12h)</span>
            </div>
          </div>
        </header>

        {/* DASHBOARD CONTENT */}
        <div className="flex-1 p-6 overflow-y-auto" style={{ 
          backgroundImage: `linear-gradient(${COLORS.orbitalBlue}10 1px, transparent 1px), linear-gradient(90deg, ${COLORS.orbitalBlue}10 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}>
          
          <div className="grid grid-cols-12 gap-6">
            
            {/* HERO: LIVE ORBITAL GLOBE (STYLED PLACEHOLDER) & METRICS */}
            <div className="col-span-8 flex flex-col gap-6">
              <div className="border rounded-lg relative overflow-hidden flex items-center justify-center p-8 min-h-[300px]" style={{ borderColor: COLORS.orbitalBlue, backgroundColor: COLORS.navy }}>
                
                {/* Simulated Radar / Globe visual */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                   <div className="w-64 h-64 border rounded-full animate-ping" style={{ borderColor: COLORS.cyan, animationDuration: '4s' }}></div>
                   <div className="w-48 h-48 border rounded-full absolute" style={{ borderColor: COLORS.orbitalBlue }}></div>
                   <div className="w-32 h-32 border border-dashed rounded-full absolute animate-spin-slow" style={{ borderColor: COLORS.cyan, animationDuration: '20s' }}></div>
                </div>

                <div className="z-10 w-full flex justify-between">
                  <div className="space-y-4">
                    <h2 className="text-2xl font-bold uppercase" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Constellation Overview</h2>
                    <div className="flex gap-4">
                      <MetricBadge label="TOTAL ASSETS" value="24" color={COLORS.cyan} />
                      <MetricBadge label="HEALTHY" value="22" color={COLORS.green} />
                      <MetricBadge label="AT RISK" value="2" color={COLORS.red} />
                    </div>
                  </div>
                  
                  {/* Live Telemetry Stream */}
                  <div className="border rounded p-4 w-64 backdrop-blur-sm" style={{ borderColor: COLORS.orbitalBlue, backgroundColor: `${COLORS.spaceBlack}80` }}>
                    <div className="flex items-center justify-between mb-3 border-b pb-2" style={{ borderColor: COLORS.orbitalBlue }}>
                      <span className="text-xs font-bold" style={{ color: COLORS.cyan }}>LIVE TELEMETRY</span>
                      <Activity size={14} className={isPulsing ? 'opacity-100' : 'opacity-30'} style={{ color: COLORS.cyan }} />
                    </div>
                    <div className="space-y-2 font-mono text-xs">
                      <TelemetryRow icon={<Zap size={12}/>} label="PWR.SOC" value={`${telemetry.power}%`} />
                      <TelemetryRow icon={<Activity size={12}/>} label="AOCS.VEL" value={`${telemetry.aocs} rad/s`} />
                      <TelemetryRow icon={<Thermometer size={12}/>} label="THRM.AVG" value={`${telemetry.thermal}°C`} />
                      <TelemetryRow icon={<Radio size={12}/>} label="TX.GAIN" value={`${telemetry.transponder}dB`} />
                      <TelemetryRow icon={<Cpu size={12}/>} label="OBC.LOAD" value={`${telemetry.obcLoad}%`} />
                    </div>
                  </div>
                </div>
              </div>

              {/* SATELLITE HEALTH GRID */}
              <div className="border rounded-lg p-6" style={{ borderColor: COLORS.orbitalBlue, backgroundColor: COLORS.navy }}>
                <h3 className="font-bold mb-4 uppercase text-sm tracking-wider" style={{ fontFamily: "'Space Grotesk', sans-serif", color: COLORS.gray }}>Satellite Health Grid</h3>
                <div className="grid grid-cols-2 gap-4">
                  {initialFleet.map(sat => (
                    <SatCard key={sat.id} sat={sat} />
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT SIDEBAR: AI ANOMALY TIMELINE */}
            <div className="col-span-4 flex flex-col gap-6">
              <div className="border rounded-lg p-6 flex-1" style={{ borderColor: COLORS.orbitalBlue, backgroundColor: COLORS.navy }}>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold uppercase text-sm tracking-wider" style={{ fontFamily: "'Space Grotesk', sans-serif", color: COLORS.purple }}>
                    AI Prediction Timeline
                  </h3>
                  <span className="border px-2 py-1 text-xs rounded font-mono" style={{ borderColor: COLORS.purple, color: COLORS.purple }}>LSTM ACTIVE</span>
                </div>

                <div className="relative border-l ml-3 space-y-6" style={{ borderColor: COLORS.orbitalBlue }}>
                  {anomalyTimeline.map((item, i) => (
                    <div key={i} className="pl-6 relative">
                      {/* Timeline Node */}
                      <div className="absolute w-3 h-3 rounded-full -left-[6.5px] top-1" style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}` }}></div>
                      
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-mono text-xs font-bold" style={{ color: item.color }}>{item.time}</span>
                        <span className="text-xs px-2 rounded border" style={{ color: COLORS.gray, borderColor: COLORS.orbitalBlue }}>{item.sat}</span>
                      </div>
                      
                      <div className="border rounded p-3 mt-2" style={{ backgroundColor: `${item.color}10`, borderColor: `${item.color}40` }}>
                        <div className="text-xs font-bold mb-1" style={{ color: COLORS.white }}>{item.subsystem} Subsystem</div>
                        <div className="text-xs" style={{ color: COLORS.gray }}>{item.desc}</div>
                        {item.type === 'predicted' && (
                          <div className="mt-2 text-[10px] font-mono flex items-center gap-1" style={{ color: COLORS.purple }}>
                            <Cpu size={10} /> RUL CONFIDENCE: 87%
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* MAINTENANCE PLANNER SUMMARY */}
              <div className="border rounded-lg p-6" style={{ borderColor: COLORS.orbitalBlue, backgroundColor: COLORS.navy }}>
                 <h3 className="font-bold uppercase text-sm tracking-wider mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", color: COLORS.cyan }}>
                    Prescriptive Actions
                 </h3>
                 <button className="w-full py-3 rounded border font-mono text-xs mb-3 flex items-center justify-center gap-2 transition-colors hover:bg-opacity-20" style={{ borderColor: COLORS.red, backgroundColor: `${COLORS.red}10`, color: COLORS.red }}>
                   <ServerCrash size={14} /> INITIATE THERMAL SHUNT (SAT-04)
                 </button>
                 <button className="w-full py-3 rounded border font-mono text-xs flex items-center justify-center gap-2 transition-colors hover:bg-opacity-20" style={{ borderColor: COLORS.amber, backgroundColor: `${COLORS.amber}10`, color: COLORS.amber }}>
                   <Activity size={14} /> QUEUE AOCS CALIBRATION (SAT-02)
                 </button>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function NavItem({ icon, label, active, indicator, alert, onClick }) {
  const activeStyles = active 
    ? { backgroundColor: `${COLORS.orbitalBlue}50`, borderRight: `4px solid ${COLORS.cyan}`, color: COLORS.white }
    : { color: COLORS.gray };

  return (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-3 rounded-l transition-all hover:bg-opacity-50"
      style={{ ...activeStyles, ':hover': { backgroundColor: `${COLORS.orbitalBlue}30` } }}
    >
      <div className="flex items-center gap-3">
        {React.cloneElement(icon, { size: 18 })}
        <span className="font-medium text-sm">{label}</span>
      </div>
      {indicator && <span className="text-[10px] font-mono px-1.5 py-0.5 rounded" style={{ backgroundColor: `${COLORS.purple}30`, color: COLORS.purple }}>{indicator}</span>}
      {alert && <span className="text-[10px] font-mono px-1.5 py-0.5 rounded" style={{ backgroundColor: `${COLORS.red}30`, color: COLORS.red }}>{alert}</span>}
    </button>
  );
}

function MetricBadge({ label, value, color }) {
  return (
    <div className="border rounded p-3 min-w-[100px]" style={{ borderColor: COLORS.orbitalBlue, backgroundColor: `${COLORS.spaceBlack}50` }}>
      <div className="text-[10px] font-mono mb-1" style={{ color: COLORS.gray }}>{label}</div>
      <div className="text-xl font-bold" style={{ color: color }}>{value}</div>
    </div>
  );
}

function TelemetryRow({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2" style={{ color: COLORS.gray }}>
        {icon}
        <span>{label}</span>
      </div>
      <span style={{ color: COLORS.white }}>{value}</span>
    </div>
  );
}

function SatCard({ sat }) {
  let statusColor = COLORS.green;
  if (sat.status === 'warning') statusColor = COLORS.amber;
  if (sat.status === 'critical') statusColor = COLORS.red;

  return (
    <div className="border rounded p-4 flex flex-col gap-3 transition-transform hover:-translate-y-1 cursor-pointer" style={{ borderColor: statusColor === COLORS.green ? COLORS.orbitalBlue : statusColor, backgroundColor: COLORS.spaceBlack }}>
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg" style={{ color: COLORS.white }}>{sat.id}</span>
            <span className="text-[10px] px-1.5 py-0.5 border rounded font-mono" style={{ borderColor: COLORS.orbitalBlue, color: COLORS.gray }}>{sat.type}</span>
          </div>
          {sat.anomaly && (
            <div className="text-xs font-mono mt-1" style={{ color: statusColor }}>{sat.anomaly}</div>
          )}
        </div>
        <div className="flex flex-col items-end">
          <span className="text-2xl font-bold font-mono" style={{ color: statusColor }}>{sat.health}</span>
          <span className="text-[10px] font-mono" style={{ color: COLORS.gray }}>HLTH SCR</span>
        </div>
      </div>
      
      <div className="h-1.5 w-full rounded overflow-hidden" style={{ backgroundColor: COLORS.navy }}>
        <div className="h-full rounded" style={{ width: `${sat.health}%`, backgroundColor: statusColor }}></div>
      </div>
    </div>
  );
}
