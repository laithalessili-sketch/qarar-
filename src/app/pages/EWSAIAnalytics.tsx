import { useState } from 'react';
import { Zap, AlertCircle, Send, Bot } from 'lucide-react';
import { MODEL_FORECASTS } from '../data/weather';
import { MUNICIPALITIES } from '../data/municipalities';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useLanguage } from '../context/LanguageContext';

const ANOMALIES = [
  { id: 'ANO-001', param: 'Precipitation Rate', location: 'Ras Tanura', deviation: '+340%', magnitude: 92, alert: true, description: '2.1 mm/h vs 0.5 mm/h climatological mean for April' },
  { id: 'ANO-002', param: 'Wind Speed', location: 'Hafr Al-Batin', deviation: '+85%', magnitude: 68, alert: false, description: '30 km/h vs 16 km/h mean — Shamal wind development' },
  { id: 'ANO-003', param: 'Sea Level Pressure', location: 'Gulf Coast', deviation: '-2.8 hPa', magnitude: 55, alert: false, description: 'Low pressure trough intensifying over Arabian Gulf' },
  { id: 'ANO-004', param: 'Humidity', location: 'Al Qatif', deviation: '+27%', magnitude: 71, alert: true, description: '71% vs 56% climatological average — elevated coastal moisture' },
];

const AI_NARRATIVE = `Based on ensemble model consensus (87% agreement across ARDME1, EC25, ICON), Al Sharqiyah faces a significant multi-hazard weather event between 07–11 April 2026. The primary threats are:

1. THUNDERSTORM EVENT (Wed 09/04): A deep trough of low pressure moving from the northwest will generate intense convective activity across coastal municipalities. Peak rainfall expected 09:00–15:00 with rates of 4–5 mm/h in Ras Tanura and Al Qatif. Flash flood risk is HIGH for drainage-stressed areas.

2. DUST STORM (Thu 10/04): Following the rain system, Shamal winds will strengthen significantly (50–55 km/h sustained, gusts to 70 km/h). Visibility expected below 200m in northern municipalities. Highway 65 and Highway 75 closures anticipated.

3. COASTAL FLOODING RISK: High tide on Wed 09/04 (0.9m above mean) combined with rainfall-driven runoff increases flood risk along Al Qatif Corniche and Ras Tanura Terminal approach roads.

Recommended pre-positioning of emergency response teams to Dammam, Al Qatif, and Al Jubail by Tuesday evening.`;

const RECOMMENDED_ACTIONS = [
  { priority: 'HIGH', action: 'Deploy civil defense teams to Ras Tanura and Al Qatif (pre-positioned by Tue 18:00)', done: false },
  { priority: 'HIGH', action: 'Issue public alert for flash flood risk — Wednesday thunderstorm event', done: false },
  { priority: 'HIGH', action: 'Activate flood SOP for Al Qatif and Jubail municipalities', done: false },
  { priority: 'MED', action: 'Issue dust storm watch for northern municipalities — Thursday', done: false },
  { priority: 'MED', action: 'Coordinate with ARAMCO for Ras Tanura terminal access restrictions', done: true },
  { priority: 'MED', action: 'Pre-stage water pumps at Dammam King Abdulaziz Road low points', done: true },
  { priority: 'LOW', action: 'Issue advisory to King Fahd Causeway operators — reduced visibility Thu', done: false },
];

const RELIABILITY_DATA = MUNICIPALITIES.map(m => ({
  name: m.nameEn.length > 8 ? m.nameEn.slice(0, 8) : m.nameEn,
  ardme1: 78 + Math.floor(Math.random() * 15),
  ec25: 80 + Math.floor(Math.random() * 14),
  gfs: 65 + Math.floor(Math.random() * 20),
}));

const CHAT_INITIAL = [
  { role: 'assistant', text: 'Hello! I am the Qarar AI assistant for Al Sharqiyah EWS. I can answer questions about current risk conditions, forecast data, and operational recommendations. How can I assist you?' },
];

export default function EWSAIAnalytics() {
  const [chatMessages, setChatMessages] = useState(CHAT_INITIAL);
  const [chatInput, setChatInput] = useState('');
  const [completedActions, setCompletedActions] = useState<number[]>([5, 6]);
  const { t } = useLanguage();

  const handleChat = () => {
    if (!chatInput.trim()) return;
    const userMsg = { role: 'user', text: chatInput };
    const responses: Record<string, string> = {
      'flood': 'Based on current forecast data, Al Qatif and Ras Tanura face HIGH flood risk on Wednesday 09/04. Expected peak precipitation of 4.2 mm/h at 12:00 AST. Drainage capacity at Al Qatif is currently at 78% utilization — overflow likely during peak event.',
      'wind': 'Highest wind speeds expected Thursday 10/04 in Hafr Al-Batin (sustained 50-55 km/h, gusts up to 70 km/h). Dust storm conditions anticipated. Highway 75 closure advisory has been prepared.',
      'dammam': 'Dammam currently shows MEDIUM severity. Drainage capacity at 72%. King Abdulaziz Road flash flood incident (INC-2026-0874) is active. Recommend monitoring precipitation threshold of 1.0 mm/h.',
      'model': 'EC25 currently shows highest confidence (91%) and lowest RMSE (0.9). Model agreement is strong (94%) for the Wednesday thunderstorm event. GFS shows slight eastward displacement of the rain band — difference of approximately 30km.',
    };
    const lower = chatInput.toLowerCase();
    const reply = Object.entries(responses).find(([k]) => lower.includes(k))?.[1]
      || 'I have analyzed the current EWS data for Al Sharqiyah. Based on the active forecast for 07-11 April 2026, I recommend reviewing the Operations Center for real-time risk levels across all 10 municipalities. Would you like details on a specific municipality or hazard type?';
    setChatMessages(prev => [...prev, userMsg, { role: 'assistant', text: reply }]);
    setChatInput('');
  };

  const radarData = MODEL_FORECASTS.map(m => ({
    model: m.model,
    confidence: m.confidence,
    agreement: m.agreement,
    skill: Math.round(m.skill * 100),
  }));

  return (
    <div className="p-5 space-y-5" style={{ fontFamily: 'Cairo, sans-serif' }}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white text-lg font-bold">{t.ewsAI.title}</h2>
          <p className="text-[#5A9A9D] text-sm">{t.ewsAI.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Ensemble Model Cards */}
        <div className="col-span-2 space-y-4">
          <h3 className="text-white text-sm font-bold">Ensemble Confidence Dashboard</h3>
          <div className="grid grid-cols-5 gap-3">
            {MODEL_FORECASTS.map(m => (
              <div key={m.model} className="p-3 rounded-xl border border-[#1A4A4D] text-center" style={{ background: '#0A2E31' }}>
                <p className="text-[#00E5AA] text-xs font-bold mb-1">{m.model}</p>
                <div className="text-3xl font-bold text-white my-2">{m.confidence}%</div>
                <p className="text-[9px] text-[#4A8A8D]">Confidence</p>
                <div className="mt-2 pt-2 border-t border-[#1A4A4D] space-y-1">
                  <div className="flex justify-between text-[9px]">
                    <span className="text-[#4A8A8D]">RMSE</span>
                    <span className="text-[#8CCACC]">{m.rmse}</span>
                  </div>
                  <div className="flex justify-between text-[9px]">
                    <span className="text-[#4A8A8D]">MAE</span>
                    <span className="text-[#8CCACC]">{m.mae}</span>
                  </div>
                  <div className="flex justify-between text-[9px]">
                    <span className="text-[#4A8A8D]">Skill</span>
                    <span className="text-[#8CCACC]">{Math.round(m.skill * 100)}%</span>
                  </div>
                </div>
                <p className="text-[9px] text-[#4A7A7D] mt-2 leading-tight text-left">{m.summary}</p>
              </div>
            ))}
          </div>

          {/* Anomaly Detection */}
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center gap-2">
              <AlertCircle size={15} className="text-orange-400" />
              <h3 className="text-white text-sm font-bold">Active Anomalies Detected</h3>
            </div>
            <div className="divide-y divide-[#1A4A4D]/50">
              {ANOMALIES.map(anomaly => (
                <div key={anomaly.id} className="px-4 py-3 hover:bg-[#1A4A4D]/20 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        {anomaly.alert && <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />}
                        <span className="text-xs text-white font-bold">{anomaly.param}</span>
                        <span className="text-[10px] text-[#4A8A8D]">· {anomaly.location}</span>
                      </div>
                      <p className="text-[11px] text-[#5A9A9D] mt-0.5">{anomaly.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className={`text-sm font-bold ${anomaly.alert ? 'text-red-400' : 'text-yellow-400'}`}>{anomaly.deviation}</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="h-1.5 rounded-full bg-[#1A4A4D] overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{
                        width: `${anomaly.magnitude}%`,
                        background: anomaly.magnitude > 80 ? '#EF4444' : anomaly.magnitude > 60 ? '#EAB308' : '#22C55E'
                      }} />
                    </div>
                    <p className="text-[9px] text-[#4A7A7D] mt-0.5">Deviation magnitude: {anomaly.magnitude}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Risk Narrative */}
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center gap-2">
              <Zap size={15} className="text-[#00E5AA]" />
              <h3 className="text-white text-sm font-bold">AI Daily Risk Summary — Auto-Generated</h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#00E5AA]/20 text-[#00E5AA] ml-auto">Generated 07/04/2026 06:00 AST</span>
            </div>
            <div className="px-4 py-4">
              <p className="text-xs text-[#8CCACC] leading-relaxed whitespace-pre-line">{AI_NARRATIVE}</p>
            </div>
            <div className="px-4 pb-4 pt-0 border-t border-[#1A4A4D]">
              <h4 className="text-white text-xs font-bold mb-3 mt-3">Recommended Actions</h4>
              <div className="space-y-2">
                {RECOMMENDED_ACTIONS.map((action, i) => (
                  <div key={i} className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-colors ${action.done ? 'opacity-50' : ''}`}
                    style={{ background: '#0D3B3E' }}>
                    <input type="checkbox" checked={completedActions.includes(i) || action.done} readOnly
                      className="mt-0.5 shrink-0 accent-[#00E5AA]" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${action.priority === 'HIGH' ? 'bg-red-500/20 text-red-400' : action.priority === 'MED' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-blue-500/20 text-blue-400'}`}>
                          {action.priority}
                        </span>
                        <span className="text-[11px] text-[#8CCACC] leading-tight">{action.action}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Reliability + Chat */}
        <div className="space-y-4">
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="px-4 py-3 border-b border-[#1A4A4D]">
              <h3 className="text-white text-sm font-bold">Forecast Reliability by Municipality</h3>
            </div>
            <div className="p-3" style={{ height: 220 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={RELIABILITY_DATA.slice(0, 6)} layout="vertical" margin={{ top: 0, right: 10, left: 40, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" horizontal={false} />
                  <XAxis type="number" domain={[60, 100]} tick={{ fill: '#5A9A9D', fontSize: 9 }} />
                  <YAxis type="category" dataKey="name" tick={{ fill: '#8CCACC', fontSize: 9 }} />
                  <Tooltip contentStyle={{ background: '#0D3B3E', border: '1px solid #1A4A4D', borderRadius: 8, color: 'white', fontSize: 11 }} />
                  <Bar dataKey="ardme1" name="ARDME1" fill="#1A6B6E" radius={[0,2,2,0]} />
                  <Bar dataKey="ec25" name="EC25" fill="#00A8AA" radius={[0,2,2,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Chatbot */}
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden flex flex-col" style={{ background: '#0A2E31', height: 380 }}>
            <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center gap-2 shrink-0">
              <Bot size={15} className="text-[#00E5AA]" />
              <h3 className="text-white text-sm font-bold">Qarar AI Assistant</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] px-3 py-2 rounded-xl text-xs leading-relaxed ${msg.role === 'user' ? 'bg-[#1A6B6E] text-white' : 'text-[#8CCACC]'}`}
                    style={{ background: msg.role === 'assistant' ? '#0D3B3E' : undefined }}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 border-t border-[#1A4A4D] shrink-0">
              <div className="flex gap-2">
                <input value={chatInput} onChange={e => setChatInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleChat()}
                  placeholder="Ask about current risk conditions... (try: flood, wind, dammam)"
                  className="flex-1 px-3 py-2 rounded-lg text-xs bg-[#0D3B3E] border border-[#1A4A4D] text-white placeholder-[#3A6A6D] outline-none focus:border-[#1A6B6E]"
                  style={{ fontFamily: 'Cairo, sans-serif' }} />
                <button onClick={handleChat}
                  className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#1A6B6E] hover:bg-[#00A8AA] transition-colors">
                  <Send size={13} className="text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}