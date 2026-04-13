import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Activity,
  MapPin,
  Plus,
  Bell,
  Eye,
  ChevronRight,
  AlertTriangle,
  Droplets,
  Wind,
  Thermometer,
  Shield,
  RefreshCw,
  ArrowRight,
  Users,
  Zap,
  TrendingUp,
  Clock,
} from "lucide-react";
import {
  MUNICIPALITIES,
  SEVERITY_COLORS,
  SEVERITY_BG,
  SEVERITY_LABEL,
  Municipality,
} from "../data/municipalities";
import { FIVE_DAY_SEVERITY } from "../data/weather";
import { SharqiyahMap } from "../components/SharqiyahMap";
import { useLanguage } from "../context/LanguageContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
  LineChart,
  Line,
} from "recharts";

const DAYS = [
  {
    key: 0,
    short: "MON",
    date: "07",
    label: "Mon 7/4",
    full: "Monday 07/04",
  },
  {
    key: 1,
    short: "TUE",
    date: "08",
    label: "Tue 8/4",
    full: "Tuesday 08/04",
  },
  {
    key: 2,
    short: "WED",
    date: "09",
    label: "Wed 9/4",
    full: "Wednesday 09/04",
  },
  {
    key: 3,
    short: "THU",
    date: "10",
    label: "Thu 10/4",
    full: "Thursday 10/04",
  },
  {
    key: 4,
    short: "FRI",
    date: "11",
    label: "Fri 11/4",
    full: "Friday 11/04",
  },
];

const PRECIP_CHART = [
  {
    time: "00:00",
    dammam: 0.0,
    qatif: 0.2,
    jubail: 0.1,
    rasTanura: 0.3,
  },
  {
    time: "03:00",
    dammam: 0.0,
    qatif: 0.1,
    jubail: 0.0,
    rasTanura: 0.2,
  },
  {
    time: "06:00",
    dammam: 0.2,
    qatif: 0.4,
    jubail: 0.3,
    rasTanura: 0.5,
  },
  {
    time: "09:00",
    dammam: 0.8,
    qatif: 1.2,
    jubail: 1.0,
    rasTanura: 1.5,
  },
  {
    time: "12:00",
    dammam: 0.5,
    qatif: 0.8,
    jubail: 0.7,
    rasTanura: 1.0,
  },
  {
    time: "15:00",
    dammam: 1.2,
    qatif: 1.8,
    jubail: 1.2,
    rasTanura: 2.1,
  },
  {
    time: "18:00",
    dammam: 0.8,
    qatif: 1.0,
    jubail: 0.9,
    rasTanura: 1.3,
  },
  {
    time: "21:00",
    dammam: 0.1,
    qatif: 0.2,
    jubail: 0.1,
    rasTanura: 0.3,
  },
];

const DRAINAGE_TREND = [
  { time: "06:00", avg: 48 },
  { time: "07:00", avg: 52 },
  { time: "08:00", avg: 58 },
  { time: "09:00", avg: 64 },
  { time: "10:00", avg: 70 },
  { time: "11:00", avg: 69 },
  { time: "12:00", avg: 65 },
];

const DEPLOYED = [
  {
    unit: "Civil Defense",
    deployed: 140,
    required: 180,
    color: "#EF4444",
  },
  {
    unit: "Drainage Teams",
    deployed: 82,
    required: 100,
    color: "#EAB308",
  },
  {
    unit: "Traffic Control",
    deployed: 60,
    required: 80,
    color: "#3B82F6",
  },
  {
    unit: "Medical Units",
    deployed: 28,
    required: 40,
    color: "#22C55E",
  },
  {
    unit: "Search & Rescue",
    deployed: 52,
    required: 80,
    color: "#F97316",
  },
];

const SEV_ORDER = [
  "very-high",
  "high",
  "medium",
  "low",
  "none",
] as const;
type SevKey = (typeof SEV_ORDER)[number];

const SEV_ACCENT: Record<
  SevKey,
  { border: string; glow: string; label: string }
> = {
  "very-high": {
    border: "#7F1D1D",
    glow: "rgba(127,29,29,0.4)",
    label: "CRITICAL",
  },
  high: {
    border: "#EF4444",
    glow: "rgba(239,68,68,0.3)",
    label: "HIGH",
  },
  medium: {
    border: "#EAB308",
    glow: "rgba(234,179,8,0.25)",
    label: "MEDIUM",
  },
  low: {
    border: "#22C55E",
    glow: "rgba(34,197,94,0.2)",
    label: "LOW",
  },
  none: { border: "#374151", glow: "none", label: "CLEAR" },
};

function MunicipalityCard({
  mun,
  dayIndex,
}: {
  mun: Municipality;
  dayIndex: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();
  const sev = (FIVE_DAY_SEVERITY[mun.id]?.[dayIndex] ||
    "none") as SevKey;
  const accent = SEV_ACCENT[sev];
  const isAlert = sev === "high" || sev === "very-high";

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      className="rounded-xl border transition-all duration-200 cursor-pointer hover:scale-[1.01] overflow-hidden"
      style={{
        background: "#0A2E31",
        borderColor: accent.border,
        boxShadow: isAlert ? `0 0 12px ${accent.glow}` : "none",
      }}
    >
      {/* Top accent line */}
      <div
        className="h-0.5"
        style={{ background: SEVERITY_COLORS[sev] }}
      />

      <div className="p-3">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5">
            <MapPin
              size={10}
              style={{ color: SEVERITY_COLORS[sev] }}
              className="shrink-0"
            />
            <span className="text-xs text-white font-semibold">
              {mun.nameEn}
            </span>
          </div>
          <span
            className={`text-[9px] px-1.5 py-0.5 rounded-full border font-bold ${SEVERITY_BG[sev]}`}
          >
            {accent.label}
          </span>
        </div>

        <p className="text-[9px] text-[#4A7A7D] mb-2">
          {mun.nameAr} · Pop.{" "}
          {(mun.population / 1000).toFixed(0)}k
        </p>

        <div className="flex gap-3">
          <div className="flex items-center gap-0.5 text-[10px] text-[#6AACAD]">
            <Thermometer size={9} />
            <span>{mun.temperature}°</span>
          </div>
          <div className="flex items-center gap-0.5 text-[10px] text-[#6AACAD]">
            <Droplets size={9} />
            <span>{mun.precipitation}mm/h</span>
          </div>
          <div className="flex items-center gap-0.5 text-[10px] text-[#6AACAD]">
            <Wind size={9} />
            <span>{mun.windSpeed}km/h</span>
          </div>
        </div>

        {/* Drainage mini-bar */}
        <div className="mt-2">
          <div className="h-1 rounded-full bg-[#1A4A4D] overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${mun.drainageCapacity}%`,
                background:
                  mun.drainageCapacity > 70
                    ? "#EF4444"
                    : mun.drainageCapacity > 55
                      ? "#EAB308"
                      : "#22C55E",
              }}
            />
          </div>
          <div className="flex justify-between mt-0.5">
            <span className="text-[9px] text-[#3A6A6D]">
              Drainage
            </span>
            <span
              className="text-[9px] font-bold"
              style={{
                color:
                  mun.drainageCapacity > 70
                    ? "#EF4444"
                    : mun.drainageCapacity > 55
                      ? "#EAB308"
                      : "#22C55E",
              }}
            >
              {mun.drainageCapacity}%
            </span>
          </div>
        </div>

        {/* Expanded actions */}
        {expanded && (
          <div className="flex gap-1.5 mt-2.5 pt-2.5 border-t border-[#1A4A4D]">
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate("/incidents");
              }}
              className="flex items-center gap-1 px-2 py-1 rounded text-[9px] font-medium bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
            >
              <Plus size={9} />
              Log Incident
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate("/alerts");
              }}
              className="flex items-center gap-1 px-2 py-1 rounded text-[9px] font-medium bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30 transition-colors"
            >
              <Bell size={9} />
              Issue Alert
            </button>
            <button
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1 px-2 py-1 rounded text-[9px] font-medium bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors"
            >
              <Eye size={9} />
              Details
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function EWSOperations() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [selectedDay, setSelectedDay] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [activeChart, setActiveChart] = useState<
    "precip" | "drainage" | "resources"
  >("precip");

  const sevGroups: Record<string, Municipality[]> = {
    "very-high": [],
    high: [],
    medium: [],
    low: [],
    none: [],
  };
  MUNICIPALITIES.forEach((m) => {
    const sev =
      FIVE_DAY_SEVERITY[m.id]?.[selectedDay] || "none";
    sevGroups[sev].push(m);
  });

  const highCount =
    sevGroups["high"].length + sevGroups["very-high"].length;
  const atRisk = highCount + sevGroups["medium"].length;
  const totalDeployed = DEPLOYED.reduce(
    (a, d) => a + d.deployed,
    0,
  );
  const totalRequired = DEPLOYED.reduce(
    (a, d) => a + d.required,
    0,
  );

  return (
    <div
      className="flex flex-col h-full overflow-hidden"
      style={{
        background: "#071A1C",
        fontFamily: "Cairo, sans-serif",
      }}
    >
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {/* ── Header ── */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-[#00E5AA]" />
              <h2 className="text-white text-base font-black tracking-wide uppercase">
                {t.ewsOperations.title}
              </h2>
            </div>
            <p className="text-[#4A8A8D] text-xs mt-0.5">
              {t.ewsOperations.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1A4A4D]"
              style={{ background: "#0A2E31" }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" />
              <span className="text-[#5A9A9D] text-xs">
                Live · 09:28 AST
              </span>
            </div>
            <button
              onClick={() => {
                setRefreshing(true);
                setTimeout(() => setRefreshing(false), 1200);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1A4A4D] text-[#5A9A9D] hover:text-white text-xs transition-all"
              style={{ background: "#0A2E31" }}
            >
              <RefreshCw
                size={11}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>
            <button
              onClick={() => navigate("/ews/overview")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
              style={{
                background: "#1A4A4D",
                color: "#00E5AA",
              }}
            >
              <Zap size={11} />
              EWS Overview
            </button>
          </div>
        </div>

        {/* ── KPI Strip ── */}
        <div className="grid grid-cols-5 gap-3">
          {[
            {
              label: "HIGH RISK MUN.",
              value: highCount,
              sub: "high or critical",
              color: "#EF4444",
              icon: AlertTriangle,
            },
            {
              label: "AT RISK TOTAL",
              value: atRisk,
              sub: "medium or above",
              color: "#EAB308",
              icon: Shield,
            },
            {
              label: "ACTIVE INCIDENTS",
              value: 4,
              sub: "ongoing today",
              color: "#F97316",
              icon: Activity,
            },
            {
              label: "PERSONNEL DEPLOYED",
              value: `${totalDeployed}`,
              sub: `of ${totalRequired} required`,
              color: "#00E5AA",
              icon: Users,
            },
            {
              label: "ALERTS ISSUED",
              value: 5,
              sub: "today",
              color: "#3B82F6",
              icon: Bell,
            },
          ].map((k) => {
            const Icon = k.icon;
            return (
              <div
                key={k.label}
                className="rounded-xl border border-[#1A4A4D] p-3.5 relative overflow-hidden"
                style={{ background: "#0A2E31" }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{ background: k.color }}
                />
                <div className="flex items-start justify-between mb-1">
                  <span className="text-[9px] tracking-widest text-[#4A8A8D] uppercase">
                    {k.label}
                  </span>
                  <Icon size={12} style={{ color: k.color }} />
                </div>
                <p
                  className="text-2xl font-black text-white"
                  style={{
                    fontFamily: "monospace",
                    color: k.color,
                  }}
                >
                  {k.value}
                </p>
                <p className="text-[9px] text-[#4A7A7D] mt-0.5">
                  {k.sub}
                </p>
              </div>
            );
          })}
        </div>

        {/* ── Day Selector ── */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Clock size={11} className="text-[#4A8A8D]" />
            <span className="text-[10px] text-[#4A8A8D] uppercase tracking-widest">
              Select Forecast Day
            </span>
          </div>
          <div className="flex gap-2">
            {DAYS.map((d) => {
              const daySevs = MUNICIPALITIES.map(
                (m) =>
                  FIVE_DAY_SEVERITY[m.id]?.[d.key] || "none",
              ) as SevKey[];
              const worst =
                SEV_ORDER.find((o) => daySevs.includes(o)) ??
                "none";
              const active = selectedDay === d.key;
              return (
                <button
                  key={d.key}
                  onClick={() => setSelectedDay(d.key)}
                  className={`flex-1 rounded-xl border p-3 text-center transition-all duration-200 relative overflow-hidden
                    ${active ? "border-[#00E5AA]" : "border-[#1A4A4D] hover:border-[#2A6A6D]"}`}
                  style={{
                    background: active
                      ? "rgba(0,229,170,0.07)"
                      : "#0A2E31",
                    boxShadow: active
                      ? "0 0 16px rgba(0,229,170,0.12)"
                      : "none",
                  }}
                >
                  {active && (
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#00E5AA]" />
                  )}
                  {d.key === 2 && (
                    <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                  )}
                  <p className="text-[10px] font-bold tracking-widest text-[#4A8A8D]">
                    {d.short}
                  </p>
                  <p
                    className="text-xl font-black text-white"
                    style={{ fontFamily: "monospace" }}
                  >
                    {d.date}
                  </p>
                  <div className="mt-1.5 flex justify-center">
                    <span
                      className={`text-[9px] px-2 py-0.5 rounded-full border font-bold ${SEVERITY_BG[worst]}`}
                    >
                      {SEVERITY_LABEL[worst]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Main Layout: Kanban + Map ── */}
        <div className="grid grid-cols-12 gap-4">
          {/* Kanban severity columns */}
          <div className="col-span-7 space-y-3">
            <div className="flex items-center gap-2">
              <Shield size={12} className="text-[#4A8A8D]" />
              <span className="text-[11px] text-[#4A8A8D] uppercase tracking-widest">
                {t.ewsOperations.riskKanban} —{" "}
                {DAYS[selectedDay].full}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {SEV_ORDER.map((sev) => {
                const count = sevGroups[sev].length;
                const color = SEVERITY_COLORS[sev];
                return (
                  <div
                    key={sev}
                    className="flex flex-col gap-2"
                  >
                    {/* Column header */}
                    <div
                      className="flex items-center justify-between px-2 py-1.5 rounded-lg border border-[#1A4A4D]"
                      style={{ background: "#0A2E31" }}
                    >
                      <span
                        className={`text-[9px] font-bold ${SEVERITY_BG[sev].split(" ")[1]}`}
                      >
                        {SEVERITY_LABEL[sev].toUpperCase()}
                      </span>
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black text-white"
                        style={{ background: color }}
                      >
                        {count}
                      </div>
                    </div>

                    {count === 0 ? (
                      <div className="flex flex-col items-center justify-center py-8 rounded-xl border border-dashed border-[#1A4A4D] text-[#2A5A5D]">
                        <div className="w-6 h-6 rounded-full border border-dashed border-[#1A4A4D] flex items-center justify-center mb-1">
                          <span className="text-xs">—</span>
                        </div>
                        <span className="text-[9px]">
                          Clear
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {sevGroups[sev].map((m) => (
                          <MunicipalityCard
                            key={m.id}
                            mun={m}
                            dayIndex={selectedDay}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Map + deployment */}
          <div className="col-span-5 space-y-3">
            {/* Map mini */}
            <div
              className="rounded-xl border border-[#1A4A4D] overflow-hidden"
              style={{ background: "#0A2E31", height: 260 }}
            >
              <div className="px-3 py-2.5 border-b border-[#1A4A4D] flex items-center justify-between">
                <span className="text-white text-xs font-bold">
                  {t.ewsOperations.liveRiskMap}
                </span>
                <button
                  onClick={() => navigate("/ews/risk-maps")}
                  className="flex items-center gap-1 text-[#00E5AA] text-[10px] hover:underline"
                >
                  Full Map <ArrowRight size={10} />
                </button>
              </div>
              <div className="h-[calc(100%-38px)]">
                <SharqiyahMap compact />
              </div>
            </div>

            {/* Resource Deployment */}
            <div
              className="rounded-xl border border-[#1A4A4D] overflow-hidden"
              style={{ background: "#0A2E31" }}
            >
              <div className="px-3 py-2.5 border-b border-[#1A4A4D] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users size={12} className="text-[#4A8A8D]" />
                  <span className="text-white text-xs font-bold">
                    {t.ewsOperations.deployment}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-[#00E5AA]">
                  {totalDeployed}/{totalRequired}
                </span>
              </div>
              <div className="p-3 space-y-2.5">
                {DEPLOYED.map((d) => (
                  <div key={d.unit}>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span className="text-[#8AACAD]">
                        {d.unit}
                      </span>
                      <span
                        className="font-bold"
                        style={{ color: d.color }}
                      >
                        {d.deployed}/{d.required}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#1A4A4D] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${(d.deployed / d.required) * 100}%`,
                          background: d.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Chart Section ── */}
        <div
          className="rounded-xl border border-[#1A4A4D] overflow-hidden"
          style={{ background: "#0A2E31" }}
        >
          <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp
                size={13}
                className="text-[#4A8A8D]"
              />
              <span className="text-white text-sm font-bold">
                {t.ewsOperations.liveCharts}
              </span>
            </div>
            <div className="flex gap-1">
              {[
                {
                  key: "precip",
                  label: t.ewsOperations.precipitation,
                },
                {
                  key: "drainage",
                  label: t.ewsOperations.drainageTrend,
                },
                {
                  key: "resources",
                  label: t.ewsOperations.resources,
                },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() =>
                    setActiveChart(
                      tab.key as typeof activeChart,
                    )
                  }
                  className={`px-3 py-1 rounded text-[10px] transition-all ${activeChart === tab.key ? "bg-[#1A6B6E] text-white" : "text-[#5A9A9D] hover:text-white"}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            key={activeChart}
            className="p-4"
            style={{ height: 200 }}
          >
            <ResponsiveContainer width="100%" height="100%">
              {activeChart === "precip" ? (
                <BarChart
                  data={PRECIP_CHART}
                  margin={{
                    top: 0,
                    right: 10,
                    left: -20,
                    bottom: 0,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#1A4A4D"
                  />
                  <XAxis
                    dataKey="time"
                    tick={{ fill: "#5A9A9D", fontSize: 9 }}
                  />
                  <YAxis
                    tick={{ fill: "#5A9A9D", fontSize: 9 }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#0D3B3E",
                      border: "1px solid #1A4A4D",
                      borderRadius: 8,
                      color: "white",
                      fontSize: 11,
                    }}
                  />
                  <Legend
                    wrapperStyle={{
                      fontSize: 10,
                      color: "#8CCACC",
                    }}
                  />
                  <ReferenceLine
                    key="ref-threshold"
                    y={1.0}
                    stroke="#EF4444"
                    strokeDasharray="4 2"
                    label={{
                      value: "Threshold",
                      fill: "#EF4444",
                      fontSize: 9,
                    }}
                  />
                  <Bar
                    key="bar-dammam"
                    dataKey="dammam"
                    name="Dammam"
                    fill="#1A6B6E"
                    radius={[2, 2, 0, 0]}
                  />
                  <Bar
                    key="bar-qatif"
                    dataKey="qatif"
                    name="Al Qatif"
                    fill="#EF4444"
                    radius={[2, 2, 0, 0]}
                  />
                  <Bar
                    key="bar-jubail"
                    dataKey="jubail"
                    name="Al Jubail"
                    fill="#EAB308"
                    radius={[2, 2, 0, 0]}
                  />
                  <Bar
                    key="bar-rasTanura"
                    dataKey="rasTanura"
                    name="Ras Tanura"
                    fill="#A855F7"
                    radius={[2, 2, 0, 0]}
                  />
                </BarChart>
              ) : activeChart === "drainage" ? (
                <LineChart
                  data={DRAINAGE_TREND}
                  margin={{
                    top: 0,
                    right: 10,
                    left: -20,
                    bottom: 0,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#1A4A4D"
                  />
                  <XAxis
                    dataKey="time"
                    tick={{ fill: "#5A9A9D", fontSize: 9 }}
                  />
                  <YAxis
                    domain={[40, 80]}
                    tick={{ fill: "#5A9A9D", fontSize: 9 }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#0D3B3E",
                      border: "1px solid #1A4A4D",
                      borderRadius: 8,
                      color: "white",
                      fontSize: 11,
                    }}
                    formatter={(v: number) => [
                      `${v}%`,
                      "Avg Drainage",
                    ]}
                  />
                  <ReferenceLine
                    key="ref-alert70"
                    y={70}
                    stroke="#EF4444"
                    strokeDasharray="4 2"
                    label={{
                      value: "Alert 70%",
                      fill: "#EF4444",
                      fontSize: 9,
                    }}
                  />
                  <Line
                    key="line-avg"
                    type="monotone"
                    dataKey="avg"
                    name="Avg Drainage %"
                    stroke="#EAB308"
                    strokeWidth={2}
                    dot={{ r: 3, fill: "#EAB308" }}
                  />
                </LineChart>
              ) : (
                <BarChart
                  data={DEPLOYED.map((d) => ({
                    name: d.unit.split(" ")[0],
                    deployed: d.deployed,
                    gap: d.required - d.deployed,
                  }))}
                  layout="vertical"
                  margin={{
                    top: 0,
                    right: 10,
                    left: 60,
                    bottom: 0,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#1A4A4D"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    tick={{ fill: "#5A9A9D", fontSize: 9 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fill: "#8CCACC", fontSize: 9 }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#0D3B3E",
                      border: "1px solid #1A4A4D",
                      borderRadius: 8,
                      color: "white",
                      fontSize: 11,
                    }}
                  />
                  <Bar
                    key="bar-deployed"
                    dataKey="deployed"
                    name="Deployed"
                    stackId="a"
                    fill="#00E5AA"
                    radius={[0, 0, 0, 0]}
                  />
                  <Bar
                    key="bar-gap"
                    dataKey="gap"
                    name="Gap"
                    stackId="a"
                    fill="#1A4A4D"
                    radius={[0, 3, 3, 0]}
                  />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>

          {activeChart === "precip" && (
            <div className="px-4 pb-3 flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div
                  className="w-3 h-1 rounded"
                  style={{
                    background: "#EF4444",
                    border: "1px dashed #EF4444",
                  }}
                />
                <span className="text-[9px] text-[#5A9A9D]">
                  Alert threshold (1.0 mm/h)
                </span>
              </div>
              <span className="text-[9px] text-[#3A6A6D]">
                Monday 07/04/2026 · Asia/Riyadh
              </span>
            </div>
          )}
        </div>

        {/* ── 5-Day Summary Row ── */}
        <div
          className="rounded-xl border border-[#1A4A4D] overflow-hidden"
          style={{ background: "#0A2E31" }}
        >
          <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center gap-2">
            <ChevronRight
              size={12}
              className="text-[#4A8A8D]"
            />
            <span className="text-white text-sm font-bold">
              5-Day Quick Overview
            </span>
            <span className="text-[10px] text-[#3A6A6D]">
              07–11 April 2026 · Click a day to drill down
            </span>
          </div>
          <div className="grid grid-cols-5 divide-x divide-[#1A4A4D]">
            {DAYS.map((d) => {
              const daySevs = MUNICIPALITIES.map(
                (m) =>
                  FIVE_DAY_SEVERITY[m.id]?.[d.key] || "none",
              ) as SevKey[];
              const gc: Record<string, number> = {
                "very-high": 0,
                high: 0,
                medium: 0,
                low: 0,
                none: 0,
              };
              daySevs.forEach((s) => gc[s]++);
              const active = selectedDay === d.key;
              return (
                <button
                  key={d.key}
                  onClick={() => setSelectedDay(d.key)}
                  className={`p-3 text-left transition-colors hover:bg-[#1A4A4D]/20 ${active ? "bg-[#1A4A4D]/30" : ""}`}
                >
                  <p
                    className={`text-[10px] font-bold mb-2 ${active ? "text-[#00E5AA]" : "text-[#4A8A8D]"}`}
                  >
                    {d.label}
                  </p>
                  {SEV_ORDER.filter((s) => gc[s] > 0).map(
                    (s) => (
                      <div
                        key={s}
                        className="flex items-center gap-1.5 mb-1"
                      >
                        <div
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{
                            background: SEVERITY_COLORS[s],
                          }}
                        />
                        <span className="text-[9px] text-[#5A9A9D]">
                          {SEVERITY_LABEL[s]} ({gc[s]})
                        </span>
                      </div>
                    ),
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}