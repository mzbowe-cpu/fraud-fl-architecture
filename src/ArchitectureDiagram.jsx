import { useState } from "react";

// ── Microsoft-style vendor icons as SVG paths ──────────────────────────────────

const Icons = {
  // Microsoft Fabric — abstract F with squares
  Fabric: ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="2" y="2" width="16" height="16" rx="2" fill="#0F6CBD"/>
      <rect x="22" y="2" width="16" height="16" rx="2" fill="#7B83EB"/>
      <rect x="2" y="22" width="16" height="16" rx="2" fill="#00BCF2"/>
      <rect x="22" y="22" width="16" height="16" rx="2" fill="#0078D4"/>
    </svg>
  ),
  // OneLake — lake/water shape
  OneLake: ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <ellipse cx="20" cy="28" rx="16" ry="8" fill="#0078D4" opacity="0.2"/>
      <ellipse cx="20" cy="24" rx="16" ry="8" fill="#0078D4" opacity="0.4"/>
      <ellipse cx="20" cy="20" rx="16" ry="8" fill="#0078D4"/>
      <ellipse cx="20" cy="20" rx="10" ry="4" fill="#00BCF2"/>
    </svg>
  ),
  // Delta Lake — triangle (delta symbol)
  Delta: ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <polygon points="20,4 36,34 4,34" fill="#E87722" opacity="0.15"/>
      <polygon points="20,4 36,34 4,34" fill="none" stroke="#E87722" strokeWidth="2.5"/>
      <polygon points="20,14 29,30 11,30" fill="#E87722"/>
    </svg>
  ),
  // PySpark — lightning bolt
  PySpark: ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <polygon points="24,4 14,22 22,22 16,36 30,16 22,16" fill="#E25A1C"/>
      <polygon points="24,4 14,22 22,22 16,36 30,16 22,16" fill="#FFB347" opacity="0.5"/>
    </svg>
  ),
  // NVFlare — network nodes
  NVFlare: ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="8" r="5" fill="#76B900"/>
      <circle cx="8" cy="28" r="5" fill="#76B900"/>
      <circle cx="32" cy="28" r="5" fill="#76B900"/>
      <line x1="20" y1="13" x2="8" y2="23" stroke="#76B900" strokeWidth="2" strokeDasharray="3,2"/>
      <line x1="20" y1="13" x2="32" y2="23" stroke="#76B900" strokeWidth="2" strokeDasharray="3,2"/>
      <line x1="13" y1="28" x2="27" y2="28" stroke="#76B900" strokeWidth="2" strokeDasharray="3,2"/>
    </svg>
  ),
  // XGBoost — tree/boost symbol
  XGBoost: ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="17" y="4" width="6" height="14" rx="1" fill="#0066CC"/>
      <rect x="6" y="20" width="12" height="6" rx="1" fill="#0066CC"/>
      <rect x="22" y="20" width="12" height="6" rx="1" fill="#0066CC"/>
      <rect x="4" y="28" width="8" height="8" rx="1" fill="#4499FF"/>
      <rect x="16" y="28" width="8" height="8" rx="1" fill="#4499FF"/>
      <rect x="28" y="28" width="8" height="8" rx="1" fill="#4499FF"/>
    </svg>
  ),
  // Power BI — bar chart with yellow
  PowerBI: ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="4" y="24" width="8" height="12" rx="1" fill="#F2C811"/>
      <rect x="16" y="16" width="8" height="20" rx="1" fill="#F2C811"/>
      <rect x="28" y="8" width="8" height="28" rx="1" fill="#F2C811"/>
      <rect x="4" y="24" width="8" height="4" rx="1" fill="#E8B000"/>
      <rect x="16" y="16" width="8" height="4" rx="1" fill="#E8B000"/>
      <rect x="28" y="8" width="8" height="4" rx="1" fill="#E8B000"/>
    </svg>
  ),
  // Microsoft Foundry — abstract F with AI dots
  Foundry: ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="6" y="6" width="28" height="28" rx="6" fill="#7B2FBE" opacity="0.15"/>
      <rect x="6" y="6" width="28" height="28" rx="6" fill="none" stroke="#7B2FBE" strokeWidth="2"/>
      <text x="20" y="27" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#7B2FBE" fontFamily="Arial">F</text>
      <circle cx="30" cy="10" r="4" fill="#7B2FBE"/>
      <circle cx="28" cy="16" r="2" fill="#7B2FBE" opacity="0.6"/>
    </svg>
  ),
  // Flask — flask/beaker
  Flask: ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path d="M15 6 L15 18 L6 32 Q4 36 8 36 L32 36 Q36 36 34 32 L25 18 L25 6 Z" fill="#3B82F6" opacity="0.15"/>
      <path d="M15 6 L15 18 L6 32 Q4 36 8 36 L32 36 Q36 36 34 32 L25 18 L25 6" fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeLinejoin="round"/>
      <line x1="12" y1="6" x2="28" y2="6" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="14" cy="28" r="3" fill="#3B82F6"/>
      <circle cx="22" cy="32" r="2" fill="#60A5FA"/>
    </svg>
  ),
  // Database / CSV
  Database: ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <ellipse cx="20" cy="12" rx="14" ry="6" fill="#6B7280" opacity="0.3"/>
      <ellipse cx="20" cy="12" rx="14" ry="6" fill="none" stroke="#6B7280" strokeWidth="2"/>
      <path d="M6 12 L6 28 Q6 34 20 34 Q34 34 34 28 L34 12" fill="#6B7280" opacity="0.1" stroke="#6B7280" strokeWidth="2"/>
      <path d="M6 20 Q6 26 20 26 Q34 26 34 20" fill="none" stroke="#6B7280" strokeWidth="1.5" strokeDasharray="3,2"/>
    </svg>
  ),
  // ngrok — tunnel
  Ngrok: ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path d="M4 20 Q4 8 20 8 Q36 8 36 20" fill="none" stroke="#1F2937" strokeWidth="3" strokeLinecap="round"/>
      <path d="M8 20 Q8 12 20 12 Q32 12 32 20" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M12 20 Q12 16 20 16 Q28 16 28 20" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="20" cy="20" r="4" fill="#111827"/>
      <circle cx="4" cy="20" r="3" fill="#1F2937"/>
      <circle cx="36" cy="20" r="3" fill="#1F2937"/>
    </svg>
  ),
  // Web UI — browser window
  WebUI: ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="3" y="6" width="34" height="28" rx="3" fill="#0EA5E9" opacity="0.1"/>
      <rect x="3" y="6" width="34" height="28" rx="3" fill="none" stroke="#0EA5E9" strokeWidth="2"/>
      <line x1="3" y1="14" x2="37" y2="14" stroke="#0EA5E9" strokeWidth="1.5"/>
      <circle cx="9" cy="10" r="2" fill="#FF4060"/>
      <circle cx="16" cy="10" r="2" fill="#F0C040"/>
      <circle cx="23" cy="10" r="2" fill="#00D98A"/>
      <rect x="8" y="18" width="18" height="3" rx="1.5" fill="#0EA5E9" opacity="0.5"/>
      <rect x="8" y="24" width="24" height="2" rx="1" fill="#0EA5E9" opacity="0.3"/>
      <rect x="8" y="29" width="16" height="2" rx="1" fill="#0EA5E9" opacity="0.3"/>
    </svg>
  ),
  // Kaggle dataset
  Kaggle: ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="4" y="4" width="32" height="32" rx="4" fill="#20BEFF" opacity="0.15"/>
      <text x="20" y="27" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#20BEFF" fontFamily="Arial">K</text>
    </svg>
  ),
  // SHAP — explainability
  SHAP: ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <polygon points="20,4 36,12 36,28 20,36 4,28 4,12" fill="#8B5CF6" opacity="0.15"/>
      <polygon points="20,4 36,12 36,28 20,36 4,28 4,12" fill="none" stroke="#8B5CF6" strokeWidth="2"/>
      <polygon points="20,12 28,16 28,24 20,28 12,24 12,16" fill="#8B5CF6" opacity="0.4"/>
      <circle cx="20" cy="20" r="4" fill="#8B5CF6"/>
    </svg>
  ),
};

// ── Arrow component ───────────────────────────────────────────────────────────
const Arrow = ({ x1, y1, x2, y2, dashed = true, color = "#94A3B8", label = "" }) => {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.sqrt(dx*dx + dy*dy);
  const ux = dx/len, uy = dy/len;
  const ex = x2 - ux*8, ey = y2 - uy*8;
  const mid = { x: (x1+x2)/2, y: (y1+y2)/2 };

  return (
    <g>
      <line x1={x1} y1={y1} x2={ex} y2={ey}
        stroke={color} strokeWidth="1.5"
        strokeDasharray={dashed ? "5,4" : "none"}
        markerEnd={`url(#arrow-${color.replace('#','')})`}
      />
      {label && (
        <text x={mid.x} y={mid.y - 5} textAnchor="middle"
          fontSize="9" fill={color} fontFamily="'JetBrains Mono', monospace">{label}</text>
      )}
    </g>
  );
};

// ── Node component ────────────────────────────────────────────────────────────
const Node = ({ x, y, w = 100, h = 80, icon: IconComp, label, sublabel, color = "#0078D4", onClick, active }) => (
  <g onClick={onClick} style={{ cursor: onClick ? "pointer" : "default" }}>
    <rect x={x} y={y} width={w} height={h} rx="8"
      fill="white" stroke={active ? color : "#CBD5E1"} strokeWidth={active ? 2 : 1.5}
      filter="url(#shadow)"
    />
    {active && <rect x={x} y={y} width={w} height={h} rx="8" fill={color} opacity="0.05"/>}
    <foreignObject x={x+w/2-20} y={y+8} width="40" height="40">
      <div xmlns="http://www.w3.org/1999/xhtml">
        <IconComp size={40}/>
      </div>
    </foreignObject>
    <text x={x+w/2} y={y+h-22} textAnchor="middle"
      fontSize="11" fontWeight="600" fill="#1E293B" fontFamily="'Segoe UI', Arial">
      {label}
    </text>
    {sublabel && (
      <text x={x+w/2} y={y+h-10} textAnchor="middle"
        fontSize="9" fill="#64748B" fontFamily="'Segoe UI', Arial">
        {sublabel}
      </text>
    )}
  </g>
);

// ── Group container ───────────────────────────────────────────────────────────
const Group = ({ x, y, w, h, label, color, children }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="12"
      fill={color} opacity="0.08"
      stroke={color} strokeWidth="1.5" strokeDasharray="6,4"
    />
    <text x={x+12} y={y+18} fontSize="10" fontWeight="700"
      fill={color} fontFamily="'Segoe UI', Arial" letterSpacing="1">
      {label}
    </text>
    {children}
  </g>
);

// ── Main Diagram ──────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState(null);
  const toggle = (id) => setActive(active === id ? null : id);

  const tooltips = {
    kaggle: { title: "IEEE-CIS Dataset", body: "590,540 e-commerce transactions\n3.5% real fraud rate\ntrain_transaction.csv + train_identity.csv\nUploaded to OneLake Files/raw/ieee-cis/" },
    fabric: { title: "Microsoft Fabric Ingest", body: "NB-01_Bronze_Load_Merge.ipynb\nFabric Spark (PySpark 3.5.5)\nLeft-join on TransactionID\nABSS path authentication" },
    bronze: { title: "Bronze Layer — Delta Lake", body: "590,540 rows · 437 columns\nPartitioned by isFraud\nMetadata: _ingest_timestamp, _source\nNB-01 output" },
    silver: { title: "Silver Layer — Delta Lake", body: "55 features selected\nMedian imputation · UNKNOWN for categoricals\nStringIndexer encoding\nNB-02v2 · Real fraud rates preserved\n490K / 98K / 2K rows per bank" },
    gold: { title: "Gold Layer — Delta Lake", body: "sklearn 70/15/15 stratified split\nSMOTE train only (20% target)\nMinMaxScaler fit on train\nRegistered in Lakehouse metastore\nFIX_Gold_Tables notebook" },
    pyspark: { title: "PySpark Processing", body: "Fabric Spark 3.5.5\nShuffle partitions: 8\nAdaptive execution enabled\nMedallion architecture pipeline" },
    onelake: { title: "OneLake — Microsoft Fabric", body: "Central data lake\nDelta Lake format\nWorkspace: FL_Orchestration\n6 tables in FL_Fraud_Demo semantic model" },
    nvflare: { title: "NVFlare FL Simulator", body: "Local WSL · Python 3.14 · .venv\n3 bank clients as threads\nFedAvg aggregation\n10 federated rounds\nZero Azure compute cost" },
    xgboost: { title: "XGBoost + SHAP", body: "XGBoost 3.2.0 · SHAP 0.51\nbinary:logistic · AUC metric\nmax_depth=5 · lr=0.05\n498,641 combined training rows\nBank C: 0.6961 → 0.7322 AUC" },
    powerbi: { title: "Power BI Dashboard", body: "Direct Lake mode\nFL_Fraud_Demo semantic model\n4 visuals: AUC by round, bank comparison,\nSHAP importance, Bank C story cards" },
    scoring: { title: "Flask Scoring API", body: "scoring_api.py · localhost:5000\nglobal_model.json loaded\nPOST /score → real XGBoost probability\nGET /health · GET /model/info" },
    ngrok: { title: "ngrok HTTPS Tunnel", body: "Free tier · WSL Terminal 2\nExposes localhost:5000 publicly\nURL changes on restart\nRequired for web_demo.py" },
    foundry: { title: "Microsoft Foundry", body: "PAYG Azure Tenant\nGPT-5-mini deployment (East US 2)\nDirect Azure OpenAI API call\nmax_completion_tokens: 4000\nGrounded narrative generation" },
    webui: { title: "Web Demo UI", body: "web_demo.py · Flask · localhost:5001\nProfessional chat interface\nQuick scenario buttons\nXGBoost score badges\nSAR button on HIGH risk" },
  };

  const W = 900, H = 620;
  const nW = 110, nH = 82;

  return (
    <div style={{
      minHeight: "100vh", background: "#F1F5F9",
      fontFamily: "'Segoe UI', Arial, sans-serif",
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "24px 16px"
    }}>
      <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet"/>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <div style={{ fontSize: "11px", color: "#64748B", letterSpacing: "3px", marginBottom: "6px", fontWeight: "600" }}>
          CROSS-BANK FEDERATED FRAUD DETECTION
        </div>
        <h1 style={{ fontSize: "22px", fontWeight: "700", color: "#0F172A", margin: "0 0 4px" }}>
          Solution Architecture — Technology Stack
        </h1>
        <div style={{ fontSize: "12px", color: "#64748B" }}>
          Microsoft Fabric · NVFlare · XGBoost · Flask · Microsoft Foundry · Power BI
        </div>
      </div>

      {/* Diagram */}
      <div style={{ background: "white", borderRadius: "16px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", padding: "20px", maxWidth: "960px", width: "100%", overflowX: "auto" }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block", maxWidth: "100%", height: "auto" }}>
          <defs>
            <filter id="shadow">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.10"/>
            </filter>
            {["#94A3B8","#0078D4","#E87722","#76B900","#F2C811","#7B2FBE","#0EA5E9","#8B5CF6"].map(c => (
              <marker key={c} id={`arrow-${c.replace('#','')}`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill={c}/>
              </marker>
            ))}
          </defs>

          {/* ── GROUP: DATA INGESTION ── */}
          <Group x={20} y={60} w={260} h={200} label="DATA INGESTION" color="#475569">
          </Group>

          {/* ── GROUP: ONELAKE MEDALLION ── */}
          <Group x={300} y={60} w={290} h={200} label="MICROSOFT FABRIC · ONELAKE" color="#0078D4">
          </Group>

          {/* ── GROUP: FEDERATED LEARNING ── */}
          <Group x={300} y={290} w={290} h={170} label="FEDERATED LEARNING · LOCAL WSL" color="#76B900">
          </Group>

          {/* ── GROUP: DEMO SURFACE ── */}
          <Group x={610} y={200} w={270} h={260} label="DEMO SURFACE" color="#7B2FBE">
          </Group>

          {/* ── NODES ── */}

          {/* Data Source */}
          <Node x={30} y={90} w={nW} h={nH} icon={Icons.Kaggle} label="IEEE-CIS" sublabel="Kaggle" color="#20BEFF"
            active={active==="kaggle"} onClick={() => toggle("kaggle")}/>

          {/* Fabric Ingest */}
          <Node x={155} y={90} w={nW} h={nH} icon={Icons.Fabric} label="Fabric" sublabel="Ingest / Spark" color="#0078D4"
            active={active==="fabric"} onClick={() => toggle("fabric")}/>

          {/* PySpark — below ingest */}
          <Node x={155} y={185} w={nW} h={nH} icon={Icons.PySpark} label="PySpark" sublabel="Orchestration" color="#E25A1C"
            active={active==="pyspark"} onClick={() => toggle("pyspark")}/>

          {/* Bronze */}
          <Node x={310} y={90} w={nW} h={nH} icon={Icons.Delta} label="Bronze" sublabel="Delta Lake" color="#E87722"
            active={active==="bronze"} onClick={() => toggle("bronze")}/>

          {/* Silver */}
          <Node x={430} y={90} w={nW} h={nH} icon={Icons.Delta} label="Silver" sublabel="Delta Lake" color="#E87722"
            active={active==="silver"} onClick={() => toggle("silver")}/>

          {/* Gold — below silver */}
          <Node x={370} y={185} w={nW} h={nH} icon={Icons.OneLake} label="Gold" sublabel="OneLake" color="#0078D4"
            active={active==="gold"} onClick={() => toggle("gold")}/>

          {/* NVFlare */}
          <Node x={310} y={310} w={nW} h={nH} icon={Icons.NVFlare} label="NVFlare" sublabel="FL Simulator" color="#76B900"
            active={active==="nvflare"} onClick={() => toggle("nvflare")}/>

          {/* XGBoost + SHAP */}
          <Node x={445} y={310} w={nW} h={nH} icon={Icons.XGBoost} label="XGBoost" sublabel="+ SHAP" color="#0066CC"
            active={active==="xgboost"} onClick={() => toggle("xgboost")}/>

          {/* Scoring API */}
          <Node x={445} y={415} w={nW} h={nH} icon={Icons.Flask} label="Scoring API" sublabel="Flask :5000" color="#3B82F6"
            active={active==="scoring"} onClick={() => toggle("scoring")}/>

          {/* ngrok */}
          <Node x={310} y={415} w={nW} h={nH} icon={Icons.Ngrok} label="ngrok" sublabel="HTTPS Tunnel" color="#1F2937"
            active={active==="ngrok"} onClick={() => toggle("ngrok")}/>

          {/* Power BI */}
          <Node x={620} y={210} w={nW} h={nH} icon={Icons.PowerBI} label="Power BI" sublabel="Dashboard" color="#F2C811"
            active={active==="powerbi"} onClick={() => toggle("powerbi")}/>

          {/* Foundry GPT */}
          <Node x={750} y={210} w={nW} h={nH} icon={Icons.Foundry} label="Foundry" sublabel="GPT-5-mini" color="#7B2FBE"
            active={active==="foundry"} onClick={() => toggle("foundry")}/>

          {/* Web UI */}
          <Node x={685} y={340} w={nW} h={nH} icon={Icons.WebUI} label="Web Demo" sublabel="localhost:5001" color="#0EA5E9"
            active={active==="webui"} onClick={() => toggle("webui")}/>

          {/* ── ARROWS ── */}

          {/* Kaggle → Fabric */}
          <Arrow x1={140} y1={131} x2={155} y2={131} color="#94A3B8"/>

          {/* Fabric → Bronze */}
          <Arrow x1={265} y1={120} x2={310} y2={120} color="#0078D4"/>

          {/* Fabric → PySpark */}
          <Arrow x1={210} y1={172} x2={210} y2={185} color="#E25A1C"/>

          {/* PySpark → Silver */}
          <Arrow x1={265} y1={220} x2={430} y2={160} color="#E25A1C" label="feature eng"/>

          {/* Bronze → Silver */}
          <Arrow x1={420} y1={131} x2={430} y2={131} color="#E87722"/>

          {/* Silver → Gold */}
          <Arrow x1={485} y1={172} x2={450} y2={185} color="#0078D4"/>

          {/* Bronze → Gold */}
          <Arrow x1={365} y1={172} x2={390} y2={185} color="#E87722"/>

          {/* Gold → NVFlare */}
          <Arrow x1={390} y1={267} x2={365} y2={310} color="#0078D4" label="delta-rs"/>

          {/* NVFlare → XGBoost */}
          <Arrow x1={420} y1={351} x2={445} y2={351} color="#76B900" label="FedAvg"/>

          {/* XGBoost → Scoring API */}
          <Arrow x1={500} y1={392} x2={500} y2={415} color="#0066CC" label="model.json"/>

          {/* Scoring API → ngrok */}
          <Arrow x1={445} y1={456} x2={420} y2={456} color="#3B82F6"/>

          {/* Gold → Power BI */}
          <Arrow x1={590} y1={220} x2={620} y2={240} color="#F2C811" label="Direct Lake"/>

          {/* ngrok → Web UI */}
          <Arrow x1={365} y1={495} x2={685} y2={400} color="#1F2937" label="HTTPS"/>

          {/* Web UI → Foundry */}
          <Arrow x1={795} y1={340} x2={795} y2={292} color="#7B2FBE"/>

          {/* Foundry → Web UI (response) */}
          <Arrow x1={740} y1={380} x2={795} y2={380} color="#0EA5E9" dashed={false} label="grounded response"/>

          {/* ── LEGEND ── */}
          <g transform="translate(20, 540)">
            <text fontSize="9" fill="#94A3B8" fontFamily="'Segoe UI', Arial" fontWeight="600" letterSpacing="1">LEGEND</text>
            <line x1="60" y1="4" x2="90" y2="4" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5,4"/>
            <text x="95" y="8" fontSize="9" fill="#64748B" fontFamily="'Segoe UI', Arial">Data flow</text>
            <line x1="160" y1="4" x2="190" y2="4" stroke="#0078D4" strokeWidth="2"/>
            <text x="195" y="8" fontSize="9" fill="#64748B" fontFamily="'Segoe UI', Arial">Live API call</text>
            <text x="280" y="8" fontSize="9" fill="#64748B" fontFamily="'Segoe UI', Arial">Click any node for details</text>
          </g>
        </svg>
      </div>

      {/* Tooltip panel */}
      {active && tooltips[active] && (
        <div style={{
          marginTop: "16px", background: "white", borderRadius: "10px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.10)", padding: "16px 20px",
          maxWidth: "500px", width: "100%", borderLeft: "4px solid #0078D4"
        }}>
          <div style={{ fontWeight: "700", fontSize: "14px", color: "#0F172A", marginBottom: "8px" }}>
            {tooltips[active].title}
          </div>
          <div style={{ fontSize: "12px", color: "#475569", whiteSpace: "pre-line", lineHeight: "1.8", fontFamily: "'JetBrains Mono', monospace" }}>
            {tooltips[active].body}
          </div>
          <button onClick={() => setActive(null)} style={{ marginTop: "10px", fontSize: "11px", color: "#94A3B8", background: "none", border: "none", cursor: "pointer" }}>
            ✕ Close
          </button>
        </div>
      )}

      {/* Footer */}
      <div style={{ marginTop: "20px", fontSize: "10px", color: "#94A3B8", textAlign: "center" }}>
        Cross-Bank Federated Fraud Detection · Architecture Diagram · May 2026
      </div>
    </div>
  );
}
