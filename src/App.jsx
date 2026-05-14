import { useState } from "react";

const C = {
  bg: "#06080f", surface: "#0d1320", surface2: "#131c2e", border: "#1c2e48",
  text: "#ddeaf8", dim: "#6a92b5", muted: "#3a5a78",
  green: "#00d98a", blue: "#00c8f5", gold: "#f0c040",
  purple: "#9b6dff", foundry: "#c060ff", orange: "#ff8c42", red: "#ff4060",
};

const layers = [
  {
    id: "raw", color: C.green, badge: "IEEE-CIS · Kaggle",
    label: "LAYER 1 — RAW DATA",
    sublabel: "590,540 e-commerce transactions · 3.5% real fraud · Uploaded to OneLake Files/raw/ieee-cis/",
    boxes: [
      { icon: "📁", name: "train_transaction.csv", sub: "590K rows · 394 columns · ~500MB" },
      { icon: "📁", name: "train_identity.csv", sub: "144K rows · 41 columns · ~50MB" },
    ]
  },
  {
    id: "bronze", color: C.blue, badge: "NB-01 · Fabric Spark",
    label: "LAYER 2 — BRONZE",
    sublabel: "Load · Merge · Validate · Cast types · Add metadata",
    boxes: [
      { icon: "⚡", name: "Fabric Spark Notebook", sub: "Left join on TransactionID · Schema validation · Null audit" },
      { icon: "🗄️", name: "bronze_transactions", sub: "Delta Lake · 590,540 rows · 437 cols · partitioned by isFraud" },
    ]
  },
  {
    id: "silver", color: C.blue, badge: "NB-02v2 · No SMOTE",
    label: "LAYER 3 — SILVER",
    sublabel: "Feature selection · Null imputation · Label encode · Partition into 3 bank silos",
    boxes: [
      { icon: "🔬", name: "Feature Engineering", sub: "55 features · Median impute numeric · UNKNOWN for categoricals · StringIndexer" },
      { icon: "✂️", name: "Non-IID Bank Partition", sub: "Bank A <$200 · Bank B $200–$2K · Bank C >$2K" },
      { icon: "🗄️", name: "silver_bank_a/b/c", sub: "Real fraud rates: 3.28% / 4.60% / 2.06% · No SMOTE" },
    ]
  },
  {
    id: "gold", color: C.blue, badge: "FIX_Gold_Tables · Pandas",
    label: "LAYER 4 — GOLD",
    sublabel: "Pandas split (deterministic) → SMOTE train only → MinMaxScaler → Delta + registered in metastore",
    boxes: [
      { icon: "📊", name: "Stratified Split", sub: "sklearn 70/15/15 · Deterministic seed · Real fraud in val/test" },
      { icon: "⚖️", name: "SMOTE (Train Only)", sub: "Train: 20% fraud · Val/Test: real 3–5% · No data leakage" },
      { icon: "📐", name: "Min-Max Normalize", sub: "Fit on SMOTE'd train · Applied to all splits" },
      { icon: "🗄️", name: "gold_bank_a/b/c", sub: "Delta Lake · Registered in Lakehouse metastore · FL_Fraud_Demo semantic model" },
    ]
  },
  {
    id: "fl", color: C.gold, badge: "nb04_fl_training.py · Local WSL · $0 Azure",
    label: "LAYER 5 — FEDERATED LEARNING",
    sublabel: "Reads OneLake via delta-rs + AzureCliCredential · NVFlare Simulator · XGBoost FedAvg",
    boxes: [
      { icon: "🏦", name: "Bank A Local Baseline", sub: "XGBoost · 414,726 train rows · AUC 0.8837" },
      { icon: "🏛️", name: "Bank B Local Baseline", sub: "XGBoost · 82,167 train rows · AUC 0.8661" },
      { icon: "💳", name: "Bank C Local Baseline", sub: "XGBoost · 1,748 train rows · AUC 0.6961 ← data-sparse" },
      { icon: "🧠", name: "FedAvg Global Model", sub: "498,641 combined rows · Bank C AUC → 0.7322 (+3.6pts)" },
    ]
  },
  {
    id: "export", color: C.orange, badge: "nb05_mlflow_upload.py · Azure CLI Auth",
    label: "LAYER 6 — METRIC EXPORT",
    sublabel: "WSL → OneLake Files/fl_outputs · DataLakeServiceClient",
    boxes: [
      { icon: "📈", name: "per_round_metrics.csv", sub: "10 FL rounds · local vs global AUC per bank" },
      { icon: "🔍", name: "shap_importance.csv", sub: "53 features · mean |SHAP| · top: card3, V69, card6" },
      { icon: "📋", name: "test_results.json", sub: "Final local vs federated AUC · 3 banks" },
      { icon: "🤖", name: "global_model.json", sub: "Federated XGBoost artifact · loaded by scoring_api.py" },
    ]
  },
  {
    id: "api", color: C.purple, badge: "scoring_api.py · Flask · localhost:5000 · ngrok",
    label: "LAYER 7 — LIVE SCORING API",
    sublabel: "Hosts global_model.json · Real XGBoost predictions · Exposed via ngrok HTTPS tunnel",
    boxes: [
      { icon: "🔌", name: "GET /health", sub: "Model health check · 53 features · top SHAP feature" },
      { icon: "⚡", name: "POST /score", sub: "Real XGBoost probability · risk_tier · top_risk_factors" },
      { icon: "📊", name: "GET /model/info", sub: "AUC by bank · training rows · risk thresholds" },
    ]
  },
  {
    id: "surface", color: C.foundry, badge: "Full Integrity — Real XGBoost + GPT-5-mini",
    label: "LAYER 8 — DEMO SURFACE",
    sublabel: "web_demo.py (Flask, localhost:5001) · Power BI Dashboard · Microsoft Foundry GPT-5-mini (PAYG Tenant)",
    boxes: [
      { icon: "🌐", name: "Web UI (localhost:5001)", sub: "Professional chat interface · Quick scenario buttons · Score badges · SAR button on HIGH" },
      { icon: "📊", name: "Power BI Dashboard", sub: "Direct Lake · 4 visuals · AUC by round · SHAP · Bank comparison" },
      { icon: "🔴", name: "Risk Assessment", sub: "XGBoost score → GPT-5-mini grounded response · HIGH/MED/LOW" },
      { icon: "📋", name: "SAR Narrative", sub: "FinCEN-formatted · References real model probability · One-click generation" },
    ]
  },
];

const dataFlow = [
  { color: C.red, label: "NEVER SHARED", items: ["Raw transaction records", "Customer PII", "Account balances", "Bank-specific feature distributions"] },
  { color: C.gold, label: "FL ONLY — ENCRYPTED GRADIENTS", items: ["XGBoost gradient updates (not data)", "Global model weights (server → clients)", "Per-round aggregate AUC metrics"] },
  { color: C.blue, label: "STAYS IN FABRIC / ONELAKE", items: ["Bronze/Silver/Gold Delta tables", "fl_round_metrics, fl_shap_importance, fl_test_results", "global_model.json artifact", "FL_Fraud_Demo Power BI semantic model"] },
  { color: C.purple, label: "LOCAL WSL ONLY", items: ["NVFlare FL Simulator training", "Scoring API (scoring_api.py)", "Web UI (web_demo.py)", "Output CSVs + model JSON"] },
  { color: C.foundry, label: "SURFACES TO DEMO AUDIENCE", items: ["Web UI: chat interface at localhost:5001", "Power BI: AUC by round, bank comparison, SHAP", "Risk assessment with real XGBoost probability", "FinCEN SAR narrative with model evidence"] },
];

const stack = [
  { layer: "Data Storage", tech: "Microsoft Fabric F64 · OneLake · Delta Lake · Trial Tenant", color: C.blue },
  { layer: "Processing", tech: "PySpark 3.5.5 · Fabric Spark Notebooks · pandas sklearn", color: C.blue },
  { layer: "FL Training", tech: "NVFlare Simulator · XGBoost 3.2.0 · SHAP 0.51 · Python 3.14 WSL", color: C.gold },
  { layer: "OneLake Auth", tech: "AzureCliCredential · delta-rs · DataLakeServiceClient", color: C.purple },
  { layer: "Scoring API", tech: "Flask · global_model.json · ngrok HTTPS tunnel · localhost:5000", color: C.purple },
  { layer: "Web Demo UI", tech: "Flask · Space Grotesk · JetBrains Mono · localhost:5001", color: C.purple },
  { layer: "AI Model", tech: "Microsoft Foundry · GPT-5-mini (East US 2) · PAYG Tenant", color: C.foundry },
  { layer: "Analytics", tech: "Power BI Direct Lake · FL_Fraud_Demo semantic model · 6 tables", color: C.orange },
  { layer: "Security", tech: "Microsoft Entra ID · Azure CLI auth · Zero Trust · Dual tenant", color: C.purple },
];

const results = [
  { bank: "Bank A (Retail <$200)", train: "414,726", local: "0.8837", fed: "0.8836", delta: "-0.0001", fraud: "2,415" },
  { bank: "Bank B (Commercial $200–$2K)", train: "82,167", local: "0.8661", fed: "0.8385", delta: "-0.0276", fraud: "679" },
  { bank: "Bank C (Digital >$2K)", train: "1,748", local: "0.6961", fed: "0.7322", delta: "+0.0361 ✓", fraud: "6" },
];

const files = [
  { file: "NB-01_Bronze_Load_Merge.ipynb", where: "Fabric", purpose: "Load, merge, validate IEEE-CIS CSVs → bronze_transactions Delta" },
  { file: "NB-02v2_Silver_NoSMOTE.ipynb", where: "Fabric", purpose: "Feature eng, partition 3 bank silos → silver_bank_a/b/c Delta" },
  { file: "FIX_Gold_Tables (notebook)", where: "Fabric", purpose: "Pandas split, SMOTE train only, normalize → gold_bank_a/b/c Delta" },
  { file: "LOAD_Metrics_to_Delta (notebook)", where: "Fabric", purpose: "Load FL output CSVs → fl_round_metrics, fl_shap_importance, fl_test_results Delta" },
  { file: "Register Delta Files (notebook)", where: "Fabric", purpose: "Register tables in metastore → visible to FL_Fraud_Demo semantic model" },
  { file: "nb04_fl_training.py", where: "WSL", purpose: "FL simulator training, SHAP, export 4 output files to output/" },
  { file: "nb05_mlflow_upload.py", where: "WSL", purpose: "Upload output files to OneLake Files/fl_outputs/ via Azure CLI" },
  { file: "scoring_api.py", where: "WSL Terminal 1", purpose: "Flask API hosting XGBoost model on localhost:5000" },
  { file: "ngrok http 5000", where: "WSL Terminal 2", purpose: "HTTPS tunnel exposing scoring API publicly" },
  { file: "web_demo.py", where: "WSL Terminal 3", purpose: "Flask web UI at localhost:5001 — demo interface" },
];

export default function App() {
  const [tab, setTab] = useState("flow");
  const [expanded, setExpanded] = useState(null);
  const toggle = (id) => setExpanded(expanded === id ? null : id);

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Courier New', monospace", color: C.text, padding: "20px", boxSizing: "border-box" }}>

      {/* Header */}
      <div style={{ borderBottom: `1px solid ${C.border}`, paddingBottom: "14px", marginBottom: "20px" }}>
        <div style={{ fontSize: "9px", color: C.blue, letterSpacing: "3px", marginBottom: "6px" }}>CROSS-BANK FEDERATED FRAUD DETECTION · FINAL ARCHITECTURE</div>
        <div style={{ fontSize: "clamp(16px, 2.5vw, 22px)", fontFamily: "Georgia, serif", color: "#fff" }}>End-to-End Architecture — Complete Build</div>
        <div style={{ fontSize: "11px", color: C.dim, marginTop: "4px" }}>Microsoft Fabric · NVFlare · Flask Scoring API · Web UI · Microsoft Foundry GPT-5-mini · Power BI</div>
      </div>

      {/* Key metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "8px", marginBottom: "20px" }}>
        {[
          { label: "Training Rows", value: "590,540", color: C.green },
          { label: "FL Rounds", value: "10", color: C.gold },
          { label: "Bank C AUC Gain", value: "+3.6pts", color: C.blue },
          { label: "Scoring API", value: "Live", color: C.purple },
          { label: "Demo Interface", value: "Web UI", color: C.foundry },
          { label: "Azure Credits", value: "<$15", color: C.orange },
        ].map(m => (
          <div key={m.label} style={{ background: C.surface, border: `1px solid ${m.color}25`, borderLeft: `3px solid ${m.color}`, borderRadius: "4px", padding: "8px 10px" }}>
            <div style={{ fontSize: "9px", color: C.muted, letterSpacing: "1px" }}>{m.label}</div>
            <div style={{ fontSize: "16px", color: m.color, fontWeight: "bold" }}>{m.value}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "2px", borderBottom: `1px solid ${C.border}`, marginBottom: "20px" }}>
        {[
          { id: "flow", label: "ARCHITECTURE" },
          { id: "results", label: "FL RESULTS" },
          { id: "dataflow", label: "DATA FLOW" },
          { id: "files", label: "FILE INVENTORY" },
          { id: "stack", label: "TECH STACK" },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            background: "none", border: "none",
            borderBottom: tab === t.id ? `2px solid ${C.blue}` : "2px solid transparent",
            color: tab === t.id ? C.blue : C.muted,
            cursor: "pointer", fontSize: "10px", letterSpacing: "2px",
            padding: "8px 12px", fontFamily: "'Courier New', monospace"
          }}>{t.label}</button>
        ))}
      </div>

      {/* ARCHITECTURE TAB */}
      {tab === "flow" && (
        <div>
          <div style={{ fontSize: "10px", color: C.muted, marginBottom: "14px" }}>Click any layer to expand · 8 layers · Raw data → Web demo UI</div>
          {layers.map((layer, li) => (
            <div key={layer.id} style={{ marginBottom: "8px" }}>
              <div onClick={() => toggle(layer.id)} style={{
                background: C.surface, border: `1px solid ${expanded === layer.id ? layer.color : C.border}`,
                borderLeft: `4px solid ${layer.color}`, borderRadius: "4px", padding: "9px 14px",
                cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center"
              }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                    <span style={{ fontSize: "11px", color: layer.color, letterSpacing: "2px", fontWeight: "bold" }}>{layer.label}</span>
                    <span style={{ fontSize: "9px", background: layer.color + "18", border: `1px solid ${layer.color}40`, color: layer.color, padding: "1px 8px", borderRadius: "10px" }}>{layer.badge}</span>
                  </div>
                  <div style={{ fontSize: "10px", color: C.dim, marginTop: "3px" }}>{layer.sublabel}</div>
                </div>
                <span style={{ color: C.muted, fontSize: "12px" }}>{expanded === layer.id ? "▲" : "▼"}</span>
              </div>
              {expanded === layer.id && (
                <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(layer.boxes.length, 4)}, 1fr)`, gap: "6px", padding: "8px", background: C.surface, border: `1px solid ${layer.color}30`, borderRadius: "0 0 4px 4px", marginTop: "-1px" }}>
                  {layer.boxes.map((b, bi) => (
                    <div key={bi} style={{ background: C.surface2, border: `1px solid ${C.border}`, borderTop: `2px solid ${layer.color}`, borderRadius: "4px", padding: "10px" }}>
                      <div style={{ fontSize: "18px", marginBottom: "4px" }}>{b.icon}</div>
                      <div style={{ fontSize: "11px", color: C.text, fontWeight: "bold", marginBottom: "4px" }}>{b.name}</div>
                      <div style={{ fontSize: "10px", color: C.dim, lineHeight: "1.6" }}>{b.sub}</div>
                    </div>
                  ))}
                </div>
              )}
              {li < layers.length - 1 && <div style={{ textAlign: "center", color: C.border, fontSize: "16px", margin: "3px 0", lineHeight: 1 }}>↓</div>}
            </div>
          ))}
        </div>
      )}

      {/* FL RESULTS TAB */}
      {tab === "results" && (
        <div>
          <div style={{ fontSize: "10px", color: C.muted, marginBottom: "16px" }}>Final test set evaluation · Real class distribution · Not SMOTE-balanced</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
              <thead>
                <tr style={{ background: "#1a3a5c" }}>
                  {["Bank", "Train Rows", "Local AUC", "Federated AUC", "Delta", "Real Fraud in Test"].map(h => (
                    <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#fff", fontSize: "10px", letterSpacing: "1px", border: `1px solid ${C.border}` }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {results.map((r, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? C.surface : C.surface2 }}>
                    <td style={{ padding: "10px 14px", border: `1px solid ${C.border}`, color: C.text }}>{r.bank}</td>
                    <td style={{ padding: "10px 14px", border: `1px solid ${C.border}`, color: C.dim, fontFamily: "monospace" }}>{r.train}</td>
                    <td style={{ padding: "10px 14px", border: `1px solid ${C.border}`, color: C.dim, fontFamily: "monospace" }}>{r.local}</td>
                    <td style={{ padding: "10px 14px", border: `1px solid ${C.border}`, color: r.bank.includes("C") ? C.green : C.dim, fontFamily: "monospace", fontWeight: r.bank.includes("C") ? "bold" : "normal" }}>{r.fed}</td>
                    <td style={{ padding: "10px 14px", border: `1px solid ${C.border}`, color: r.delta.includes("+") ? C.green : C.muted, fontFamily: "monospace" }}>{r.delta}</td>
                    <td style={{ padding: "10px 14px", border: `1px solid ${C.border}`, color: C.dim }}>{r.fraud}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: "16px", background: C.surface, border: `1px solid ${C.green}30`, borderLeft: `3px solid ${C.green}`, borderRadius: "4px", padding: "14px 16px" }}>
            <div style={{ fontSize: "10px", color: C.green, letterSpacing: "2px", marginBottom: "8px" }}>DEMO HEADLINE — BANK C</div>
            <div style={{ fontSize: "13px", color: C.text, lineHeight: "1.8" }}>
              Bank C had <strong style={{ color: C.gold }}>29 real fraud cases</strong> in training. The local model — seeing only Bank C's data — achieved AUC <strong style={{ color: C.red }}>0.6961</strong>.
              The federated model — trained on patterns from 498,641 combined transactions across all three banks — achieved AUC <strong style={{ color: C.green }}>0.7322</strong>.
              That is a <strong style={{ color: C.green }}>+3.6 point improvement</strong> from cross-bank fraud pattern learning, without any bank sharing a single customer record.
            </div>
          </div>
          <div style={{ marginTop: "12px", background: C.surface, border: `1px solid ${C.purple}30`, borderLeft: `3px solid ${C.purple}`, borderRadius: "4px", padding: "14px 16px" }}>
            <div style={{ fontSize: "10px", color: C.purple, letterSpacing: "2px", marginBottom: "8px" }}>INTEGRITY GUARANTEE</div>
            <div style={{ fontSize: "12px", color: C.dim, lineHeight: "1.8" }}>
              Every risk score shown in the demo is a genuine XGBoost probability from global_model.json loaded by scoring_api.py.
              GPT-5-mini receives the real model output (e.g. 73.0%) and generates a grounded narrative — it does not estimate risk tiers.
              The fraud probability shown in every SAR narrative is the actual model output, not generated text.
            </div>
          </div>
        </div>
      )}

      {/* DATA FLOW TAB */}
      {tab === "dataflow" && (
        <div style={{ display: "grid", gap: "10px" }}>
          {dataFlow.map(group => (
            <div key={group.label} style={{ background: C.surface, border: `1px solid ${group.color}30`, borderLeft: `4px solid ${group.color}`, borderRadius: "4px", padding: "14px 16px" }}>
              <div style={{ fontSize: "10px", color: group.color, letterSpacing: "2px", marginBottom: "10px", fontWeight: "bold" }}>{group.label}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "6px" }}>
                {group.items.map((item, i) => (
                  <div key={i} style={{ fontSize: "11px", color: C.dim, display: "flex", gap: "6px" }}>
                    <span style={{ color: group.color, flexShrink: 0 }}>›</span>{item}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: "4px", padding: "14px 16px" }}>
            <div style={{ fontSize: "10px", color: C.blue, letterSpacing: "2px", marginBottom: "12px" }}>FULL INTEGRITY PIPELINE — WHAT HAPPENS ON EVERY CHAT MESSAGE</div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap", fontSize: "11px" }}>
              {[
                { label: "User types\ntransaction", color: C.dim },
                { arrow: "→" },
                { label: "web_demo.py\nextracts features", color: C.purple },
                { arrow: "→" },
                { label: "scoring_api.py\nXGBoost score", color: C.purple },
                { arrow: "→" },
                { label: "Real probability\n73.0% HIGH", color: C.red },
                { arrow: "→" },
                { label: "GPT-5-mini\ngrounded response", color: C.foundry },
                { arrow: "→" },
                { label: "Chat bubble\n+ SAR button", color: C.green },
              ].map((item, i) => item.arrow
                ? <span key={i} style={{ color: C.muted }}>{item.arrow}</span>
                : <div key={i} style={{ background: C.surface2, border: `1px solid ${item.color}40`, borderRadius: "4px", padding: "6px 10px", textAlign: "center", color: item.color, whiteSpace: "pre-line", lineHeight: "1.5", fontSize: "10px" }}>{item.label}</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* FILE INVENTORY TAB */}
      {tab === "files" && (
        <div>
          <div style={{ fontSize: "10px", color: C.muted, marginBottom: "14px" }}>Complete build artifact inventory in execution order</div>
          <div style={{ display: "grid", gap: "6px" }}>
            {files.map((f, i) => (
              <div key={i} style={{ background: i % 2 === 0 ? C.surface : C.surface2, border: `1px solid ${C.border}`, borderRadius: "4px", padding: "10px 14px", display: "grid", gridTemplateColumns: "300px 120px 1fr", gap: "12px", alignItems: "center" }}>
                <div style={{ fontSize: "11px", color: C.blue, fontFamily: "monospace" }}>{f.file}</div>
                <div style={{ fontSize: "10px", color: f.where.includes("Fabric") ? C.blue : f.where.includes("Terminal") ? C.purple : C.gold, letterSpacing: "1px" }}>{f.where}</div>
                <div style={{ fontSize: "10px", color: C.dim }}>{f.purpose}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TECH STACK TAB */}
      {tab === "stack" && (
        <div>
          <div style={{ display: "grid", gap: "6px", marginBottom: "16px" }}>
            {stack.map((s, i) => (
              <div key={i} style={{ background: C.surface, border: `1px solid ${C.border}`, borderLeft: `3px solid ${s.color}`, borderRadius: "4px", padding: "10px 16px", display: "grid", gridTemplateColumns: "180px 1fr", gap: "16px", alignItems: "center" }}>
                <div style={{ fontSize: "10px", color: s.color, letterSpacing: "1px" }}>{s.layer}</div>
                <div style={{ fontSize: "11px", color: C.dim }}>{s.tech}</div>
              </div>
            ))}
          </div>
          <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: "4px", padding: "14px 16px" }}>
            <div style={{ fontSize: "10px", color: C.blue, letterSpacing: "2px", marginBottom: "12px" }}>DUAL TENANT TOPOLOGY</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {[
                { label: "Fabric Trial Tenant", color: C.blue, items: ["Microsoft Fabric F64 (60-day trial)", "OneLake · Delta Lake · 6 registered tables", "FL_Fraud_Demo Power BI semantic model", "FL Fraud Detection Demo report", "~49 days remaining at build time"] },
                { label: "PAYG Tenant", color: C.foundry, items: ["Microsoft Foundry resource (East US 2)", "GPT-5-mini deployment", "Fraud-Investigation-Assistant agent", "Azure OpenAI endpoint", "~$5–15 total token cost"] },
              ].map(t => (
                <div key={t.label} style={{ border: `1px solid ${t.color}40`, borderRadius: "4px", padding: "12px" }}>
                  <div style={{ fontSize: "10px", color: t.color, letterSpacing: "1px", marginBottom: "8px" }}>{t.label}</div>
                  {t.items.map((item, i) => (
                    <div key={i} style={{ fontSize: "10px", color: C.dim, display: "flex", gap: "5px", marginBottom: "4px" }}>
                      <span style={{ color: t.color }}>›</span>{item}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div style={{ marginTop: "20px", paddingTop: "12px", borderTop: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "6px" }}>
        <span style={{ fontSize: "9px", color: C.muted }}>CROSS-BANK FEDERATED FRAUD DETECTION · FINAL ARCHITECTURE · MAY 2026</span>
        <span style={{ fontSize: "9px", color: C.muted }}>Mark Grimes</span>
      </div>
    </div>
  );
}
