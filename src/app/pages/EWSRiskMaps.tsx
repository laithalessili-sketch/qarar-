import { useState } from 'react';
import {
  Play, Pause, Maximize2, Clock, Layers, Sliders,
  ZoomIn, ZoomOut, Map, Eye, Satellite, Radio, Shield,
  Waves, AlertTriangle, Settings, ChevronRight, X,
  Thermometer, Wind, Droplets, Activity,
} from 'lucide-react';
import { SharqiyahMap } from '../components/SharqiyahMap';
import { useLanguage } from '../context/LanguageContext';
import { MUNICIPALITIES, SEVERITY_COLORS, SEVERITY_BG, SEVERITY_LABEL } from '../data/municipalities';
import { MODEL_FORECASTS } from '../data/weather';

// ─── Constants ────────────────────────────────────────────────────────────────
const TIMELINE_DATES = ['Mon 07/04', 'Tue 08/04', 'Wed 09/04', 'Thu 10/04', 'Fri 11/04', 'Sat 12/04'];
const MODELS = ['ARDME1', 'ARDME2', 'EC25', 'GFS', 'ICON'];

const TAB_CONFIG = [
  { id: 'Models',         icon: Layers,      label: 'Models' },
  { id: 'Satellite',      icon: Satellite,   label: 'Satellite' },
  { id: 'Stations',       icon: Radio,       label: 'Stations' },
  { id: 'Infrastructure', icon: Shield,      label: 'Infra' },
  { id: 'Flood',          icon: Waves,       label: 'Flood' },
  { id: 'Risk',           icon: AlertTriangle,label: 'Risk' },
  { id: 'Settings',       icon: Settings,    label: 'Settings' },
];

const MODEL_LAYERS = [
  { id: 'pcp',    label: 'Precipitation (mm)', color: '#0EA5E9', active: true },
  { id: 'wind10', label: '10m Wind (KT)',       color: '#3B82F6', active: false },
  { id: 'gusts',  label: '10m Gusts (KT)',      color: '#8B5CF6', active: false },
  { id: 'mslp',   label: 'MSLP (hPa)',          color: '#22C55E', active: true },
  { id: '500hgt', label: '500 HGT',             color: '#EAB308', active: false },
  { id: '2mtmp',  label: '2m Temperature (°C)', color: '#F97316', active: false },
  { id: '2mrh',   label: '2m Humidity (%)',      color: '#00E5AA', active: false },
];

const SATELLITE_LAYERS = [
  { id: 'cloud_temp', label: 'Cloud Temperature',      color: '#0EA5E9' },
  { id: 'infrared',   label: 'Infrared',               color: '#EF4444' },
  { id: 'fog',        label: 'Fog Detection',           color: '#9CA3AF' },
  { id: 'dust',       label: 'Dust Formation Areas',   color: '#F97316' },
  { id: 'air_mass',   label: 'Air Mass Distribution',  color: '#8B5CF6' },
  { id: 'natural',    label: 'Natural Color',           color: '#22C55E' },
];

const STATION_LAYERS = [
  { id: 'temp',       label: 'Temperature',   icon: Thermometer, color: '#F97316', active: true },
  { id: 'wind',       label: 'Wind',          icon: Wind,        color: '#3B82F6', active: true },
  { id: 'visibility', label: 'Visibility',    icon: Eye,         color: '#9CA3AF', active: false },
  { id: 'lightning',  label: 'Lightning',     icon: Activity,    color: '#EAB308', active: false },
];

const INFRA_LAYERS = [
  { id: 'roads',    label: 'Roads',               color: '#6B7280' },
  { id: 'drainage', label: 'Drainage Networks',   color: '#0EA5E9' },
  { id: 'schools',  label: 'Schools',             color: '#22C55E' },
  { id: 'hospitals',label: 'Hospitals',           color: '#EF4444' },
  { id: 'airports', label: 'Airports',            color: '#8B5CF6' },
  { id: 'critical', label: 'Critical Facilities', color: '#F97316' },
];

const FLOOD_LAYERS = [
  { id: 'wadi',     label: 'Wadi Flow Prediction',   color: '#0EA5E9', desc: 'Live wadi flow rates from sensor network' },
  { id: 'inundate', label: 'Flood Inundation Map',   color: '#3B82F6', desc: 'Modeled flood extent for 25mm/day scenario' },
  { id: 'soil_sat', label: 'Soil Saturation Index',  color: '#22C55E', desc: 'Antecedent soil moisture conditions' },
  { id: 'flash',    label: 'Flash Flood Risk',        color: '#EF4444', desc: 'Composite flash flood risk zones (FFPI)' },
];

type LayerState = Record<string, boolean>;

function Toggle({ active, onToggle, color = '#00E5AA' }: { active: boolean; onToggle: () => void; color?: string }) {
  return (
    <button onClick={onToggle}
      className="relative w-9 h-5 rounded-full transition-all duration-200 shrink-0"
      style={{ background: active ? color : '#1A4A4D' }}>
      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200 ${active ? 'left-[18px]' : 'left-0.5'}`} />
    </button>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[9px] text-[#4A8A8D] uppercase tracking-[0.2em] mb-2 font-semibold flex items-center gap-1.5">
      <ChevronRight size={9} />{children}
    </p>
  );
}

export default function EWSRiskMaps() {
  const [activeTab, setActiveTab] = useState('Models');
  const [selectedModel, setSelectedModel] = useState('ARDME1');
  const [opacity, setOpacity] = useState(70);
  const [modelLayers, setModelLayers] = useState<LayerState>(
    Object.fromEntries(MODEL_LAYERS.map(l => [l.id, l.active]))
  );
  const [floodLayers, setFloodLayers] = useState<LayerState>(
    Object.fromEntries(FLOOD_LAYERS.map(l => [l.id, l.active]))
  );
  const [selectedMuni, setSelectedMuni] = useState<string | null>(null);
  const { t } = useLanguage();

  // Additional state
  const [timelinePos, setTimelinePos] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [satLayers, setSatLayers] = useState<LayerState>(
    Object.fromEntries(SATELLITE_LAYERS.map(l => [l.id, false]))
  );
  const [stationLayers, setStationLayers] = useState<LayerState>(
    Object.fromEntries(STATION_LAYERS.map(l => [l.id, l.active]))
  );
  const [infraLayers, setInfraLayers] = useState<LayerState>(
    Object.fromEntries(INFRA_LAYERS.map(l => [l.id, false]))
  );
  const [showLabels, setShowLabels] = useState(true);
  const [showBoundaries, setShowBoundaries] = useState(true);

  const selectedMuniData = selectedMuni ? MUNICIPALITIES.find(m => m.id === selectedMuni) : null;
  const modelMeta = MODEL_FORECASTS.find(m => m.model === selectedModel);

  const activeLayerCount =
    Object.values(modelLayers).filter(Boolean).length +
    Object.values(floodLayers).filter(Boolean).length;

  return (
    <div className="flex h-full overflow-hidden" style={{ fontFamily: 'Cairo, sans-serif', background: '#030E0F' }}>

      {/* ── Full-area Map ── */}
      <div className="relative flex-1 min-w-0">
        <div className="absolute inset-0">
          <SharqiyahMap
            onMunicipalityClick={m => setSelectedMuni(m.id === selectedMuni ? null : m.id)}
            selectedId={selectedMuni ?? undefined}
          />
        </div>

        {/* Overlay effects */}
        {floodLayers['inundate'] && (
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 75% 45%, rgba(30,100,220,0.18) 0%, transparent 65%)' }} />
        )}
        {floodLayers['flash'] && (
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 60% 55%, rgba(220,30,30,0.12) 0%, transparent 50%)' }} />
        )}
        {modelLayers['pcp'] && (
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 70% 38%, rgba(0,180,100,0.07) 0%, transparent 55%)' }} />
        )}

        {/* ── Top HUD bar ── */}
        <div className="absolute top-0 left-0 right-0 px-3 py-2 flex items-center gap-3"
          style={{ background: 'linear-gradient(180deg, rgba(7,26,28,0.95) 0%, transparent 100%)' }}>
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#1A4A4D]/60" style={{ background: 'rgba(10,46,49,0.85)' }}>
            <Map size={11} className="text-[#00E5AA]" />
            <span className="text-[10px] text-white font-bold">RISK MAPS</span>
            <span className="text-[10px] text-[#4A8A8D]">Al Sharqiyah</span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#1A4A4D]/60" style={{ background: 'rgba(10,46,49,0.85)' }}>
            <span className="text-[10px] font-bold text-[#00E5AA]">{selectedModel}</span>
            <span className="text-[10px] text-[#4A8A8D]">· {modelMeta?.confidence}% confidence</span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#1A4A4D]/60" style={{ background: 'rgba(10,46,49,0.85)' }}>
            <Layers size={11} className="text-[#4A8A8D]" />
            <span className="text-[10px] text-white">{activeLayerCount} active layer{activeLayerCount !== 1 ? 's' : ''}</span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#1A4A4D]/60" style={{ background: 'rgba(10,46,49,0.85)' }}>
            <div className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" />
            <span className="text-[10px] text-[#5A9A9D]">Live · {TIMELINE_DATES[timelinePos]}</span>
          </div>

          <div className="ml-auto flex items-center gap-1">
            {[
              { icon: Maximize2, tip: 'Fullscreen' },
              { icon: ZoomIn,    tip: 'Zoom In' },
              { icon: ZoomOut,   tip: 'Zoom Out' },
            ].map(({ icon: Icon, tip }) => (
              <button key={tip} title={tip}
                className="w-7 h-7 flex items-center justify-center rounded border border-[#1A4A4D]/60 text-[#5A9A9D] hover:text-white transition-colors"
                style={{ background: 'rgba(10,46,49,0.85)' }}>
                <Icon size={13} />
              </button>
            ))}
          </div>
        </div>

        {/* ── Drawing toolbar ── */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 flex flex-col gap-1.5">
          {[{ icon: '✏️', tip: 'Draw' }, { icon: '📍', tip: 'Pin' }, { icon: 'T', tip: 'Label' }, { icon: '🗑️', tip: 'Clear' }].map((t, i) => (
            <button key={i} title={t.tip}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#1A4A4D]/60 text-[#5A9A9D] hover:text-white text-xs transition-all"
              style={{ background: 'rgba(10,46,49,0.9)' }}>
              {t.icon}
            </button>
          ))}
        </div>

        {/* ── Color scale ── */}
        <div className="absolute bottom-20 right-3 p-2 rounded-lg border border-[#1A4A4D]/60"
          style={{ background: 'rgba(10,46,49,0.9)' }}>
          <p className="text-[8px] text-[#4A7A7D] mb-1 uppercase tracking-widest">Precip (mm/day)</p>
          <div className="h-2.5 w-36 rounded" style={{ background: 'linear-gradient(90deg, #1E3A8A, #2563EB, #16A34A, #EAB308, #EF4444, #7F1D1D)' }} />
          <div className="flex justify-between text-[8px] text-[#4A7A7D] mt-0.5 w-36">
            {['0', '5', '15', '30', '60', '100+'].map(v => <span key={v}>{v}</span>)}
          </div>
        </div>

        {/* ── Municipality info panel ── */}
        {selectedMuniData && (
          <div className="absolute top-12 left-16 rounded-xl border border-[#1A6B6E] overflow-hidden min-w-60 max-w-72"
            style={{ background: 'rgba(10,46,49,0.97)', boxShadow: '0 0 24px rgba(0,229,170,0.15)' }}>
            <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#1A4A4D]">
              <div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: SEVERITY_COLORS[selectedMuniData.severity] }} />
                  <p className="text-white text-sm font-bold">{selectedMuniData.nameEn}</p>
                </div>
                <p className="text-[#5A9A9D] text-[10px]">{selectedMuniData.nameAr} · {selectedMuniData.type}</p>
              </div>
              <button onClick={() => setSelectedMuni(null)} className="w-6 h-6 flex items-center justify-center rounded text-[#4A7A7D] hover:text-white hover:bg-[#1A4A4D] transition-colors">
                <X size={12} />
              </button>
            </div>

            <div className="p-3">
              <div className={`flex items-center justify-between mb-3 px-2 py-1.5 rounded-lg border ${SEVERITY_BG[selectedMuniData.severity]}`}>
                <span className="text-[10px] font-bold uppercase tracking-wider">Risk Level</span>
                <span className="text-sm font-black">{SEVERITY_LABEL[selectedMuniData.severity]}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3">
                {[
                  { icon: Thermometer, label: 'Temperature', value: `${selectedMuniData.temperature}°C`, color: '#F97316' },
                  { icon: Droplets,    label: 'Humidity',    value: `${selectedMuniData.humidity}%`,     color: '#0EA5E9' },
                  { icon: Wind,        label: 'Wind',        value: `${selectedMuniData.windSpeed} km/h ${selectedMuniData.windDir}`, color: '#3B82F6' },
                  { icon: Droplets,    label: 'Precip',      value: `${selectedMuniData.precipitation} mm/h`, color: '#00E5AA' },
                ].map(item => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="rounded-lg p-2" style={{ background: '#0D3B3E' }}>
                      <div className="flex items-center gap-1 mb-0.5">
                        <Icon size={9} style={{ color: item.color }} />
                        <span className="text-[9px] text-[#4A8A8D]">{item.label}</span>
                      </div>
                      <p className="text-xs font-bold text-white">{item.value}</p>
                    </div>
                  );
                })}
              </div>

              {/* Drainage bar */}
              <div>
                <div className="flex justify-between text-[9px] mb-1">
                  <span className="text-[#4A8A8D]">Drainage Capacity</span>
                  <span className="font-bold" style={{ color: selectedMuniData.drainageCapacity > 70 ? '#EF4444' : selectedMuniData.drainageCapacity > 55 ? '#EAB308' : '#22C55E' }}>
                    {selectedMuniData.drainageCapacity}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[#1A4A4D] overflow-hidden">
                  <div className="h-full rounded-full" style={{
                    width: `${selectedMuniData.drainageCapacity}%`,
                    background: selectedMuniData.drainageCapacity > 70 ? '#EF4444' : selectedMuniData.drainageCapacity > 55 ? '#EAB308' : '#22C55E',
                  }} />
                </div>
              </div>

              <div className="mt-2 pt-2 border-t border-[#1A4A4D] grid grid-cols-2 gap-1">
                <div className="text-[9px] text-[#4A7A7D]">Population: <span className="text-white">{(selectedMuniData.population / 1000).toFixed(0)}k</span></div>
                <div className="text-[9px] text-[#4A7A7D]">Area: <span className="text-white">{selectedMuniData.area.toLocaleString()} km²</span></div>
              </div>
            </div>
          </div>
        )}

        {/* ── Timeline ── */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-[#1A4A4D]/60 px-4 py-3"
          style={{ background: 'rgba(7,26,28,0.97)' }}>
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setIsPlaying(!isPlaying)}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all shrink-0"
              style={{ background: isPlaying ? '#EF4444' : '#1A6B6E' }}>
              {isPlaying ? <Pause size={13} className="text-white" /> : <Play size={13} className="text-white ml-0.5" />}
            </button>
            <div className="flex-1">
              <div className="flex justify-between mb-1.5">
                {TIMELINE_DATES.map((d, i) => (
                  <button key={d} onClick={() => setTimelinePos(i)}
                    className={`text-[10px] font-medium transition-colors ${timelinePos === i ? 'text-[#00E5AA]' : 'text-[#4A8A8D] hover:text-white'}`}>
                    {d}
                    {i === 2 && <span className="ml-1 text-[8px] text-red-400">⚠</span>}
                  </button>
                ))}
              </div>
              <div className="h-2 rounded-full bg-[#1A4A4D] relative overflow-hidden cursor-pointer">
                <div className="h-full rounded-full bg-gradient-to-r from-[#1A6B6E] to-[#00E5AA] transition-all"
                  style={{ width: `${(timelinePos / (TIMELINE_DATES.length - 1)) * 100}%` }} />
                {/* Storm marker */}
                <div className="absolute top-0 bottom-0 w-0.5 bg-red-500" style={{ left: `${(2 / (TIMELINE_DATES.length - 1)) * 100}%` }} />
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[10px] text-white font-mono">{TIMELINE_DATES[timelinePos]}</p>
              <p className="text-[9px] text-[#4A7A7D]">{selectedModel}</p>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] text-[#3A6A6D]">
            <span>Last model run: {TIMELINE_DATES[0]} 00:00 UTC</span>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
              <span className="text-[#5A9A9D]">Storm event Wed 09/04</span>
            </div>
            <span>Forecast horizon: +120h</span>
          </div>
        </div>
      </div>

      {/* ── Right Control Panel ── */}
      <div className="w-[260px] border-l border-[#1A4A4D] flex flex-col shrink-0" style={{ background: '#0A2E31' }}>

        {/* Tab bar */}
        <div className="flex border-b border-[#1A4A4D] shrink-0 overflow-x-auto">
          {TAB_CONFIG.map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                title={tab.id}
                className={`flex flex-col items-center gap-0.5 px-2.5 py-2 text-[9px] font-medium transition-all shrink-0 border-b-2 ${active ? 'text-[#00E5AA] border-[#00E5AA]' : 'text-[#4A8A8D] border-transparent hover:text-white'}`}>
                <Icon size={13} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-4">

          {/* ── Models ── */}
          {activeTab === 'Models' && (
            <>
              <div>
                <SectionLabel>Model Source</SectionLabel>
                <div className="flex flex-wrap gap-1 mb-3">
                  {MODELS.map(m => {
                    const meta = MODEL_FORECASTS.find(f => f.model === m);
                    return (
                      <button key={m} onClick={() => setSelectedModel(m)}
                        className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition-all border ${selectedModel === m ? 'bg-[#1A6B6E] text-white border-[#00E5AA]' : 'text-[#5A9A9D] border-[#1A4A4D] hover:text-white hover:border-[#2A6A6D]'}`}>
                        {m}
                        {meta && <span className="ml-1 text-[8px] opacity-70">{meta.confidence}%</span>}
                      </button>
                    );
                  })}
                </div>
                {modelMeta && (
                  <div className="rounded-lg p-2.5 border border-[#1A4A4D]" style={{ background: '#0D3B3E' }}>
                    <p className="text-[9px] text-[#4A8A8D] mb-1">{selectedModel} Summary</p>
                    <p className="text-[10px] text-[#8CCACC] leading-relaxed">{modelMeta.summary}</p>
                    <div className="flex gap-3 mt-1.5 pt-1.5 border-t border-[#1A4A4D]">
                      <div><p className="text-[8px] text-[#4A7A7D]">RMSE</p><p className="text-[10px] text-white font-bold">{modelMeta.rmse}</p></div>
                      <div><p className="text-[8px] text-[#4A7A7D]">MAE</p><p className="text-[10px] text-white font-bold">{modelMeta.mae}</p></div>
                      <div><p className="text-[8px] text-[#4A7A7D]">Skill</p><p className="text-[10px] text-[#00E5AA] font-bold">{modelMeta.skill}</p></div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <SectionLabel>Layer Opacity</SectionLabel>
                  <span className="text-[10px] font-bold text-white">{opacity}%</span>
                </div>
                <input type="range" min={0} max={100} value={opacity}
                  onChange={e => setOpacity(+e.target.value)}
                  className="w-full h-2 rounded-full cursor-pointer appearance-none"
                  style={{ accentColor: '#00E5AA' }} />
              </div>

              <div>
                <SectionLabel>Active Layers</SectionLabel>
                <div className="space-y-1">
                  {MODEL_LAYERS.map(layer => (
                    <div key={layer.id} className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-[#1A4A4D]/30 transition-colors">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: layer.color }} />
                        <span className="text-[11px] text-[#8CCACC]">{layer.label}</span>
                      </div>
                      <Toggle active={modelLayers[layer.id] ?? false} color={layer.color}
                        onToggle={() => setModelLayers(p => ({ ...p, [layer.id]: !p[layer.id] }))} />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ── Satellite ── */}
          {activeTab === 'Satellite' && (
            <div>
              <SectionLabel>Satellite Layers</SectionLabel>
              <div className="space-y-1">
                {SATELLITE_LAYERS.map(layer => (
                  <div key={layer.id} className="flex items-center justify-between py-2 px-2 rounded-lg hover:bg-[#1A4A4D]/30 transition-colors">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: layer.color }} />
                      <span className="text-[11px] text-[#8CCACC]">{layer.label}</span>
                    </div>
                    <Toggle active={satLayers[layer.id] ?? false} color={layer.color}
                      onToggle={() => setSatLayers(p => ({ ...p, [layer.id]: !p[layer.id] }))} />
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-lg p-2.5 border border-[#1A4A4D]" style={{ background: '#0D3B3E' }}>
                <p className="text-[9px] text-[#4A7A7D]">Source: Meteosat-12 · Refresh: 15 min</p>
              </div>
            </div>
          )}

          {/* ── Stations ── */}
          {activeTab === 'Stations' && (
            <div>
              <SectionLabel>Station Display</SectionLabel>
              <div className="space-y-1 mb-4">
                {STATION_LAYERS.map(layer => {
                  const Icon = layer.icon;
                  return (
                    <div key={layer.id} className="flex items-center justify-between py-2 px-2 rounded-lg hover:bg-[#1A4A4D]/30 transition-colors">
                      <div className="flex items-center gap-2">
                        <Icon size={12} style={{ color: layer.color }} />
                        <span className="text-[11px] text-[#8CCACC]">{layer.label}</span>
                      </div>
                      <Toggle active={stationLayers[layer.id] ?? false} color={layer.color}
                        onToggle={() => setStationLayers(p => ({ ...p, [layer.id]: !p[layer.id] }))} />
                    </div>
                  );
                })}
              </div>
              <SectionLabel>Station Network</SectionLabel>
              <div className="space-y-1.5">
                {[
                  { name: 'Dammam AWS', status: 'online', temp: '32°C', wind: '22 km/h' },
                  { name: 'Al Jubail AWS', status: 'online', temp: '30°C', wind: '27 km/h' },
                  { name: 'Ras Tanura AWS', status: 'online', temp: '30°C', wind: '26 km/h' },
                  { name: 'Al Khafji AWS', status: 'degraded', temp: '28°C', wind: '32 km/h' },
                ].map(s => (
                  <div key={s.name} className="flex items-center justify-between py-1.5 px-2 rounded-lg" style={{ background: '#0D3B3E' }}>
                    <div className="flex items-center gap-1.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${s.status === 'online' ? 'bg-[#00E676]' : 'bg-yellow-400'} animate-pulse`} />
                      <span className="text-[10px] text-[#8CCACC]">{s.name}</span>
                    </div>
                    <div className="flex gap-2 text-[9px] text-[#4A8A8D]">
                      <span>{s.temp}</span>
                      <span>{s.wind}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Infrastructure ── */}
          {activeTab === 'Infrastructure' && (
            <div>
              <SectionLabel>GIS Infrastructure Layers</SectionLabel>
              <div className="space-y-1">
                {INFRA_LAYERS.map(layer => (
                  <div key={layer.id} className="flex items-center justify-between py-2 px-2 rounded-lg hover:bg-[#1A4A4D]/30 transition-colors">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: layer.color }} />
                      <span className="text-[11px] text-[#8CCACC]">{layer.label}</span>
                    </div>
                    <Toggle active={infraLayers[layer.id] ?? false} color={layer.color}
                      onToggle={() => setInfraLayers(p => ({ ...p, [layer.id]: !p[layer.id] }))} />
                  </div>
                ))}
              </div>
              {Object.values(infraLayers).some(Boolean) && (
                <div className="mt-3 rounded-lg p-2.5 border border-[#1A4A4D]" style={{ background: '#0D3B3E' }}>
                  <p className="text-[9px] text-[#4A8A8D] mb-1.5">Active Layers</p>
                  {INFRA_LAYERS.filter(l => infraLayers[l.id]).map(l => (
                    <div key={l.id} className="flex items-center gap-1.5 mb-1">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: l.color }} />
                      <p className="text-[10px] text-[#00E5AA]">{l.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Flood ── */}
          {activeTab === 'Flood' && (
            <div>
              <SectionLabel>Flood Modeling Layers</SectionLabel>
              <div className="space-y-2">
                {FLOOD_LAYERS.map(layer => (
                  <div key={layer.id} className="rounded-lg overflow-hidden border border-[#1A4A4D] hover:border-[#2A6A6D] transition-colors" style={{ background: '#0D3B3E' }}>
                    <div className="flex items-center justify-between p-2.5">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: layer.color }} />
                        <span className="text-[11px] text-[#8CCACC] font-medium">{layer.label}</span>
                      </div>
                      <Toggle active={floodLayers[layer.id] ?? false} color={layer.color}
                        onToggle={() => setFloodLayers(p => ({ ...p, [layer.id]: !p[layer.id] }))} />
                    </div>
                    <p className="px-2.5 pb-2 text-[9px] text-[#4A7A7D] leading-relaxed">{layer.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-lg p-2.5 border border-yellow-700/40 bg-yellow-900/10">
                <div className="flex items-center gap-1.5 mb-1">
                  <AlertTriangle size={10} className="text-yellow-400" />
                  <span className="text-[10px] text-yellow-400 font-bold">Flash Flood Watch</span>
                </div>
                <p className="text-[9px] text-[#8AACAD]">High flash flood risk expected Wed 09/04. Wadi Al Batin & Coastal lowlands at elevated risk.</p>
              </div>
            </div>
          )}

          {/* ── Risk ── */}
          {activeTab === 'Risk' && (
            <div>
              <SectionLabel>Risk Overlay — Current</SectionLabel>
              <div className="space-y-2 mb-4">
                {MUNICIPALITIES.map(m => (
                  <button key={m.id} onClick={() => setSelectedMuni(m.id === selectedMuni ? null : m.id)}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg border transition-all
                      ${selectedMuni === m.id ? 'border-[#00E5AA] bg-[#1A4A4D]/40' : 'border-[#1A4A4D] hover:border-[#2A6A6D]'}`}
                    style={{ background: selectedMuni === m.id ? 'rgba(0,229,170,0.05)' : '#0D3B3E' }}>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: SEVERITY_COLORS[m.severity] }} />
                      <span className="text-[10px] text-white">{m.nameEn}</span>
                    </div>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-bold ${SEVERITY_BG[m.severity]}`}>
                      {SEVERITY_LABEL[m.severity]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── Settings ── */}
          {activeTab === 'Settings' && (
            <div className="space-y-4">
              <div>
                <SectionLabel>Map Display</SectionLabel>
                <div className="space-y-1">
                  {[
                    { label: 'Show Labels', key: 'labels', value: showLabels, toggle: () => setShowLabels(!showLabels) },
                    { label: 'Show Boundaries', key: 'bounds', value: showBoundaries, toggle: () => setShowBoundaries(!showBoundaries) },
                  ].map(item => (
                    <div key={item.key} className="flex items-center justify-between py-2 px-2 rounded-lg hover:bg-[#1A4A4D]/30">
                      <span className="text-[11px] text-[#8CCACC]">{item.label}</span>
                      <Toggle active={item.value} onToggle={item.toggle} />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <SectionLabel>Saved Presets</SectionLabel>
                <div className="space-y-1.5">
                  {['Default View', 'Flood Focus', 'Dust Storm Mode', 'Coastal Monitor', 'Industrial Risk'].map(preset => (
                    <button key={preset}
                      className="w-full text-left px-3 py-2 rounded-lg text-[11px] text-[#6DB5B8] border border-[#1A4A4D] hover:border-[#1A6B6E] hover:text-white transition-all"
                      style={{ background: '#0D3B3E' }}>
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <SectionLabel>Coordinate System</SectionLabel>
                <div className="rounded-lg p-2.5 border border-[#1A4A4D]" style={{ background: '#0D3B3E' }}>
                  <p className="text-[10px] text-white font-bold">WGS84 / UTM Zone 38N</p>
                  <p className="text-[9px] text-[#4A7A7D] mt-0.5">Projection: Mercator · Datum: WGS84</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Panel footer */}
        <div className="px-3 py-2.5 border-t border-[#1A4A4D] flex items-center justify-between shrink-0" style={{ background: '#071A1C' }}>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" />
            <span className="text-[9px] text-[#4A8A8D]">Live · {activeLayerCount} layer{activeLayerCount !== 1 ? 's' : ''} active</span>
          </div>
          <button className="flex items-center gap-1 text-[9px] text-[#4A7A7D] hover:text-white transition-colors">
            <Sliders size={9} />Export
          </button>
        </div>
      </div>
    </div>
  );
}