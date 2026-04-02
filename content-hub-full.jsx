import { useState, useEffect, useRef } from "react";

// ─── THEME ───────────────────────────────────────────────────────────────────
const T = {
  bg: "#07070f",
  surface: "#0e0e1a",
  card: "#13131f",
  cardHover: "#18182a",
  border: "#222238",
  borderHover: "#3a3a5c",
  accent: "#ff4d2e",
  accentGlow: "#ff4d2e40",
  teal: "#00e5b0",
  tealGlow: "#00e5b030",
  purple: "#9b6dff",
  purpleGlow: "#9b6dff30",
  gold: "#f5a623",
  goldGlow: "#f5a62330",
  text: "#eeeef8",
  muted: "#6b6b8e",
  dimmed: "#3a3a5c",
};

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');

*{box-sizing:border-box;margin:0;padding:0}
body{background:${T.bg};color:${T.text};font-family:'DM Sans',sans-serif;min-height:100vh}
::-webkit-scrollbar{width:5px;height:5px}
::-webkit-scrollbar-track{background:${T.bg}}
::-webkit-scrollbar-thumb{background:${T.border};border-radius:3px}

.hub{display:flex;min-height:100vh}

/* SIDEBAR */
.sb{width:220px;min-height:100vh;background:${T.surface};border-right:1px solid ${T.border};
  display:flex;flex-direction:column;padding:24px 0;position:fixed;top:0;left:0;z-index:20}
.sb-logo{font-family:'Syne',sans-serif;font-size:17px;font-weight:800;
  padding:0 20px 24px;border-bottom:1px solid ${T.border};display:flex;align-items:center;gap:9px}
.sb-dot{width:9px;height:9px;border-radius:50%;background:${T.accent};box-shadow:0 0 10px ${T.accent}}
.sb-nav{padding:18px 0;flex:1}
.sb-section{font-size:9px;letter-spacing:2.5px;text-transform:uppercase;color:${T.muted};
  padding:6px 20px 4px}
.sb-item{display:flex;align-items:center;gap:10px;padding:9px 20px;cursor:pointer;
  font-size:13px;color:${T.muted};transition:all .15s;border-left:3px solid transparent}
.sb-item:hover{color:${T.text};background:${T.card}}
.sb-item.on{color:${T.text};background:${T.accentGlow};border-left-color:${T.accent};font-weight:500}
.sb-item .ico{font-size:15px;min-width:18px;text-align:center}
.sb-foot{padding:14px 20px;border-top:1px solid ${T.border};display:flex;align-items:center;gap:9px}
.avatar{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,${T.accent},${T.purple});
  display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#fff;flex-shrink:0}
.uname{font-size:12px;font-weight:500}
.urole{font-size:10px;color:${T.muted}}

/* MAIN */
.main{margin-left:220px;flex:1;padding:32px 36px;overflow-x:hidden}
.ph{display:flex;align-items:center;justify-content:space-between;margin-bottom:28px}
.ptitle{font-family:'Syne',sans-serif;font-size:24px;font-weight:800;letter-spacing:-.5px}
.psub{color:${T.muted};font-size:12px;margin-top:3px}

/* BUTTONS */
.btn{display:inline-flex;align-items:center;gap:6px;padding:9px 18px;border-radius:8px;
  font-size:12.5px;font-weight:500;border:none;cursor:pointer;transition:all .15s;
  font-family:'DM Sans',sans-serif}
.btn-a{background:${T.accent};color:#fff}
.btn-a:hover{background:#ff6b50;transform:translateY(-1px);box-shadow:0 4px 16px ${T.accentGlow}}
.btn-g{background:${T.card};color:${T.text};border:1px solid ${T.border}}
.btn-g:hover{border-color:${T.accent};color:${T.accent}}
.btn-t{background:${T.tealGlow};color:${T.teal};border:1px solid ${T.teal}44}
.btn-t:hover{background:${T.teal};color:#000}
.btn-p{background:${T.purpleGlow};color:${T.purple};border:1px solid ${T.purple}44}

/* CARDS */
.card{background:${T.card};border:1px solid ${T.border};border-radius:14px;padding:20px}
.card:hover{border-color:${T.borderHover}}
.card-title{font-family:'Syne',sans-serif;font-size:14px;font-weight:700;
  margin-bottom:14px;display:flex;align-items:center;justify-content:space-between}
.card-sub{color:${T.muted};font-size:11px;font-weight:400;font-family:'DM Sans',sans-serif}

/* STATS */
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:24px}
.stat{background:${T.card};border:1px solid ${T.border};border-radius:12px;padding:18px;
  transition:border-color .2s;cursor:default}
.stat:hover{border-color:${T.borderHover}}
.stat-lbl{font-size:10px;text-transform:uppercase;letter-spacing:1.2px;color:${T.muted}}
.stat-val{font-family:'Syne',sans-serif;font-size:26px;font-weight:800;margin:5px 0 3px;letter-spacing:-1px}
.stat-chg{font-size:11px;display:flex;align-items:center;gap:3px}
.up{color:${T.teal}}.down{color:${T.accent}}

/* GRID */
.g2{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:18px}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}

/* STATUS BADGES */
.badge{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;
  padding:2px 8px;border-radius:100px}
.b-live{background:${T.tealGlow};color:${T.teal}}
.b-draft{background:${T.purpleGlow};color:${T.purple}}
.b-review{background:${T.goldGlow};color:${T.gold}}
.b-sched{background:#3a3a5c50;color:${T.muted}}

/* CONTENT LIST */
.ci{display:flex;align-items:center;gap:10px;padding:10px;border-radius:9px;
  background:${T.surface};border:1px solid ${T.border};transition:all .15s;cursor:pointer;margin-bottom:8px}
.ci:hover{border-color:${T.borderHover};background:${T.cardHover}}
.ci-ico{width:34px;height:34px;border-radius:8px;display:flex;align-items:center;
  justify-content:center;font-size:15px;flex-shrink:0}
.ci-title{font-size:12.5px;font-weight:500}
.ci-info{font-size:10.5px;color:${T.muted};margin-top:1px}

/* CHANNEL BARS */
.ch-row{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.ch-ico{width:30px;height:30px;border-radius:7px;display:flex;align-items:center;
  justify-content:center;font-size:13px;flex-shrink:0}
.ch-name{font-size:12px;font-weight:500;flex:1}
.bar-wrap{width:90px;height:4px;background:${T.border};border-radius:2px;overflow:hidden}
.bar-fill{height:100%;border-radius:2px}
.ch-num{font-size:11px;color:${T.muted};min-width:32px;text-align:right}

/* TABS */
.tabs{display:flex;gap:3px;background:${T.card};border-radius:9px;padding:3px;
  border:1px solid ${T.border};width:fit-content;margin-bottom:20px}
.tab{padding:7px 15px;border-radius:6px;cursor:pointer;font-size:12px;color:${T.muted};
  transition:all .15s;border:none;background:none;font-family:'DM Sans',sans-serif}
.tab.on{background:${T.accent};color:#fff;font-weight:500}

/* CALENDAR */
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin-top:10px}
.cal-hdr{font-size:9px;text-align:center;color:${T.muted};text-transform:uppercase;
  letter-spacing:1px;padding:4px 0}
.cal-day{aspect-ratio:1;border-radius:7px;display:flex;flex-direction:column;
  align-items:center;justify-content:center;font-size:11px;cursor:pointer;
  transition:all .15s;background:${T.surface};border:1.5px solid transparent;
  gap:2px;padding:3px;position:relative}
.cal-day:hover{border-color:${T.border}}
.cal-day.has{background:${T.accentGlow};border-color:${T.accent}44}
.cal-day.today{border-color:${T.accent}!important}
.cal-day.sel{border-color:${T.teal}!important;background:${T.tealGlow}}
.cal-dot{width:4px;height:4px;border-radius:50%}
.cal-count{font-size:8px;color:${T.muted}}

/* MODAL */
.modal-bg{position:fixed;inset:0;background:#00000099;z-index:100;
  display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px)}
.modal{background:${T.card};border:1px solid ${T.border};border-radius:16px;
  padding:28px;width:460px;max-width:95vw;animation:pop .2s ease}
@keyframes pop{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}
.modal-title{font-family:'Syne',sans-serif;font-size:18px;font-weight:800;margin-bottom:20px;
  display:flex;align-items:center;justify-content:space-between}
.input{width:100%;padding:10px 13px;background:${T.surface};border:1px solid ${T.border};
  border-radius:8px;color:${T.text};font-size:13px;font-family:'DM Sans',sans-serif;
  transition:border-color .15s;outline:none;margin-bottom:12px}
.input:focus{border-color:${T.accent}}
.input::placeholder{color:${T.muted}}
select.input option{background:${T.surface}}
textarea.input{resize:vertical;min-height:80px}
.input-label{font-size:11px;color:${T.muted};text-transform:uppercase;letter-spacing:1px;
  margin-bottom:5px;display:block}

/* AI GENERATOR */
.ai-box{background:${T.surface};border:1px solid ${T.border};border-radius:12px;padding:20px;margin-bottom:14px}
.ai-output{background:${T.bg};border:1px solid ${T.border};border-radius:10px;padding:16px;
  font-size:13px;line-height:1.7;color:${T.text};min-height:120px;white-space:pre-wrap;
  font-family:'DM Sans',sans-serif;max-height:340px;overflow-y:auto}
.ai-output.loading{display:flex;align-items:center;justify-content:center;
  color:${T.muted};font-style:italic}
.type-pill{padding:6px 14px;border-radius:100px;font-size:11.5px;font-weight:500;
  cursor:pointer;border:1px solid ${T.border};background:${T.surface};color:${T.muted};
  transition:all .15s}
.type-pill.on{border-color:${T.accent};background:${T.accentGlow};color:${T.accent}}
.type-pills{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:16px}

/* ANALYTICS */
.chart-wrap{position:relative;height:180px;margin-top:10px}
canvas{border-radius:8px}
.metric-row{display:flex;gap:12px;margin-bottom:16px}
.metric{flex:1;background:${T.surface};border-radius:10px;padding:14px;border:1px solid ${T.border};text-align:center}
.metric-val{font-family:'Syne',sans-serif;font-size:22px;font-weight:800;letter-spacing:-1px}
.metric-lbl{font-size:10px;color:${T.muted};text-transform:uppercase;letter-spacing:1px;margin-top:3px}

/* FUNNEL */
.funnel-row{display:flex;align-items:center;gap:10px;margin-bottom:8px}
.funnel-lbl{font-size:11px;color:${T.muted};width:90px;text-align:right}
.funnel-bar-w{flex:1;height:26px;background:${T.surface};border-radius:5px;overflow:hidden}
.funnel-bar{height:100%;border-radius:5px;display:flex;align-items:center;
  padding:0 10px;font-size:11px;font-weight:600;color:#fff;transition:width .8s ease}
.funnel-n{font-size:11px;color:${T.muted};width:40px}

/* ACTIVITY */
.act-item{display:flex;gap:10px;padding:10px 0;border-bottom:1px solid ${T.border}}
.act-item:last-child{border-bottom:none}
.act-dot{width:7px;height:7px;border-radius:50%;margin-top:5px;flex-shrink:0}
.act-text{font-size:12.5px;line-height:1.5}
.act-time{font-size:10.5px;color:${T.muted};margin-top:1px}

/* REPURPOSE */
.rp-node{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 14px;
  border-radius:9px;background:${T.surface};border:1px solid ${T.border};
  font-size:10.5px;text-align:center;min-width:74px;cursor:pointer;transition:all .15s}
.rp-node:hover{border-color:${T.accent};transform:translateY(-2px)}
.rp-node.root{border-color:${T.accent};background:${T.accentGlow}}
.rp-flow{display:flex;align-items:center;flex-wrap:wrap;gap:6px}

/* SPINNER */
@keyframes spin{to{transform:rotate(360deg)}}
.spinner{width:20px;height:20px;border:2px solid ${T.border};border-top-color:${T.accent};
  border-radius:50%;animation:spin .7s linear infinite;display:inline-block}

/* NOTIFY */
.notify{position:fixed;bottom:24px;right:24px;background:${T.teal};color:#000;
  padding:10px 18px;border-radius:9px;font-size:13px;font-weight:600;z-index:200;
  animation:slideup .3s ease}
@keyframes slideup{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}

/* FADE IN */
@keyframes fadein{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
.fade{animation:fadein .3s ease}

.divider{height:1px;background:${T.border};margin:16px 0}
`;

// ─── DATA ─────────────────────────────────────────────────────────────────────
const initContent = [
  { id:1, icon:"📝", type:"Blog",    title:"10 SEO Trends for 2025",              info:"Apr 8 · blog.site.com",          status:"live",  date:8  },
  { id:2, icon:"📧", type:"Email",   title:"April Newsletter — Growth Tips",       info:"Apr 10 · 12.1K recipients",      status:"review",date:10 },
  { id:3, icon:"▶️", type:"Video",   title:"How to Build a Content Strategy",      info:"Draft · YouTube",                status:"draft", date:15 },
  { id:4, icon:"🎙", type:"Podcast", title:"Ep. 10 — Content Repurposing",         info:"Live · Spotify, Apple",          status:"live",  date:5  },
  { id:5, icon:"📊", type:"Social",  title:"LinkedIn Carousel: Content ROI Stats", info:"Apr 7 · LinkedIn",               status:"review",date:7  },
  { id:6, icon:"📝", type:"Blog",    title:"Beginner's Guide to Email Marketing",  info:"Apr 19 · blog.site.com",         status:"draft", date:19 },
  { id:7, icon:"📧", type:"Email",   title:"Weekly Digest — Week 14",             info:"Apr 14 · 12.1K recipients",      status:"sched", date:14 },
];

const channels = [
  { icon:"📝", label:"Blog / SEO",  pct:85, val:"128 posts",  color:T.accent },
  { icon:"📧", label:"Email",       pct:70, val:"12.1K subs", color:T.teal },
  { icon:"🎙", label:"Podcast",     pct:55, val:"9 episodes", color:T.purple },
  { icon:"▶️", label:"YouTube",     pct:40, val:"24 videos",  color:T.gold },
  { icon:"🐦", label:"Social",      pct:65, val:"3.2K follows",color:"#06b6d4"},
];

const activities = [
  { color:T.teal,   text:'"10 SEO Trends" hit 1,000 organic visits', time:"2h ago" },
  { color:T.accent, text:"Newsletter open rate: 34% — above average!", time:"5h ago" },
  { color:T.purple, text:"3 new keyword opportunities flagged",        time:"Yesterday" },
  { color:T.gold,   text:'YouTube "Content Strategy" at 500 views',   time:"Yesterday" },
  { color:T.teal,   text:"Email list crossed 12,000 subscribers",      time:"2 days ago" },
];

const CONTENT_TYPES = ["Blog Post","Email Newsletter","Social Post","Video Script","Podcast Outline","Product Description"];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const typeIcon = t => ({ Blog:"📝", Email:"📧", Video:"▶️", Podcast:"🎙", Social:"📊" }[t] || "📄");
const typeBg   = t => ({ Blog:T.accentGlow, Email:T.tealGlow, Video:T.goldGlow, Podcast:T.purpleGlow, Social:"#06b6d430" }[t] || T.card);

function StatusBadge({ s }) {
  const map = { live:"b-live Live", draft:"b-draft Draft", review:"b-review Review", sched:"b-sched Scheduled" };
  const [cls, lbl] = (map[s] || "b-sched Unknown").split(" ");
  return <span className={`badge ${cls}`}>{lbl}</span>;
}

function Notify({ msg, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 2200); return () => clearTimeout(t); }, []);
  return <div className="notify">✓ {msg}</div>;
}

// ─── SIMPLE BAR CHART (Canvas) ────────────────────────────────────────────────
function BarChart({ data, labels, color }) {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const max = Math.max(...data);
    const pad = { t:10, r:10, b:30, l:36 };
    const bw = (W - pad.l - pad.r) / data.length;
    ctx.clearRect(0, 0, W, H);
    // grid lines
    for (let i = 0; i <= 4; i++) {
      const y = pad.t + (H - pad.t - pad.b) * (1 - i / 4);
      ctx.strokeStyle = T.border;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
      ctx.fillStyle = T.muted; ctx.font = "10px DM Sans"; ctx.textAlign = "right";
      ctx.fillText(Math.round(max * i / 4 / 1000) + "k", pad.l - 4, y + 3);
    }
    // bars
    data.forEach((v, i) => {
      const x = pad.l + i * bw + bw * 0.15;
      const bh = (v / max) * (H - pad.t - pad.b);
      const y = H - pad.b - bh;
      const grad = ctx.createLinearGradient(0, y, 0, H - pad.b);
      grad.addColorStop(0, color);
      grad.addColorStop(1, color + "44");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(x, y, bw * 0.7, bh, [4, 4, 0, 0]);
      ctx.fill();
      ctx.fillStyle = T.muted; ctx.font = "9px DM Sans"; ctx.textAlign = "center";
      ctx.fillText(labels[i], pad.l + i * bw + bw / 2, H - 8);
    });
  }, [data, labels, color]);
  return <canvas ref={ref} width={520} height={180} style={{ width:"100%", height:180 }} />;
}

function LineChart({ data, labels, color }) {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const max = Math.max(...data) * 1.1;
    const pad = { t:10, r:10, b:28, l:40 };
    ctx.clearRect(0, 0, W, H);
    const xStep = (W - pad.l - pad.r) / (data.length - 1);
    const yScale = (H - pad.t - pad.b) / max;
    const pts = data.map((v, i) => [pad.l + i * xStep, H - pad.b - v * yScale]);
    // fill
    const grad = ctx.createLinearGradient(0, pad.t, 0, H - pad.b);
    grad.addColorStop(0, color + "55"); grad.addColorStop(1, color + "00");
    ctx.beginPath();
    ctx.moveTo(pts[0][0], H - pad.b);
    pts.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.lineTo(pts[pts.length-1][0], H - pad.b);
    ctx.closePath(); ctx.fillStyle = grad; ctx.fill();
    // line
    ctx.beginPath(); ctx.moveTo(...pts[0]);
    pts.forEach(p => ctx.lineTo(...p));
    ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.stroke();
    // dots + labels
    pts.forEach(([x, y], i) => {
      ctx.beginPath(); ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = color; ctx.fill();
      ctx.fillStyle = T.muted; ctx.font = "9px DM Sans"; ctx.textAlign = "center";
      ctx.fillText(labels[i], x, H - 8);
    });
  }, [data, labels, color]);
  return <canvas ref={ref} width={520} height={180} style={{ width:"100%", height:180 }} />;
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({ content }) {
  const stats = [
    { label:"Total Content", value: content.length.toString(), change:"+12%", up:true },
    { label:"Monthly Visitors", value:"48.2K", change:"+8.4%", up:true },
    { label:"Email Subscribers", value:"12.1K", change:"+3.1%", up:true },
    { label:"Conversion Rate", value:"3.7%", change:"-0.2%", up:false },
  ];
  return (
    <div className="fade">
      <div className="stats">
        {stats.map(s => (
          <div className="stat" key={s.label}>
            <div className="stat-lbl">{s.label}</div>
            <div className="stat-val">{s.value}</div>
            <div className={`stat-chg ${s.up?"up":"down"}`}>{s.up?"▲":"▼"} {s.change} this month</div>
          </div>
        ))}
      </div>
      <div className="g2">
        <div className="card">
          <div className="card-title">Recent Content <span className="card-sub">{content.length} items</span></div>
          {content.slice(0,5).map(item => (
            <div className="ci" key={item.id}>
              <div className="ci-ico" style={{ background: typeBg(item.type) }}>{item.icon}</div>
              <div style={{ flex:1 }}>
                <div className="ci-title">{item.title}</div>
                <div className="ci-info">{item.info}</div>
              </div>
              <StatusBadge s={item.status} />
            </div>
          ))}
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div className="card">
            <div className="card-title">Channel Performance</div>
            {channels.map(ch => (
              <div className="ch-row" key={ch.label}>
                <div className="ch-ico" style={{ background: ch.color + "20" }}>{ch.icon}</div>
                <div className="ch-name">{ch.label}</div>
                <div className="bar-wrap"><div className="bar-fill" style={{ width:`${ch.pct}%`, background:ch.color }} /></div>
                <div className="ch-num">{ch.val}</div>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-title">Activity Feed</div>
            {activities.slice(0,4).map((a,i) => (
              <div className="act-item" key={i}>
                <div className="act-dot" style={{ background:a.color }} />
                <div><div className="act-text">{a.text}</div><div className="act-time">{a.time}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="card" style={{ marginBottom:16 }}>
        <div className="card-title">Buyer Journey Funnel</div>
        {[
          { label:"Awareness",     pct:100, count:"48,200", color:T.accent },
          { label:"Interest",      pct:62,  count:"29,800", color:T.purple },
          { label:"Consideration", pct:34,  count:"16,400", color:T.gold },
          { label:"Decision",      pct:12,  count:"5,800",  color:T.teal },
          { label:"Converted",     pct:4,   count:"1,784",  color:"#10b981" },
        ].map(row => (
          <div className="funnel-row" key={row.label}>
            <div className="funnel-lbl">{row.label}</div>
            <div className="funnel-bar-w"><div className="funnel-bar" style={{ width:`${row.pct}%`, background:row.color }}>{row.count}</div></div>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="card-title">Repurposing Framework <span className="card-sub">1 pillar → many formats</span></div>
        <div className="rp-flow">
          <div className="rp-node root"><span style={{ fontSize:20 }}>📝</span><strong>Pillar Post</strong><span style={{ color:T.muted }}>2,000+ words</span></div>
          <span style={{ color:T.muted, fontSize:18, padding:"0 2px" }}>→</span>
          {[{i:"📱",l:"Social",s:"3–5 posts"},{i:"📧",l:"Email",s:"newsletter"},{i:"▶️",l:"Video",s:"Reels/Shorts"},{i:"📊",l:"Infographic",s:"visual"},{i:"🎙",l:"Podcast",s:"outline"}].map((n,i) => (
            <div key={n.l} style={{ display:"flex", alignItems:"center" }}>
              {i > 0 && <span style={{ color:T.muted, padding:"0 3px" }}>·</span>}
              <div className="rp-node"><span style={{ fontSize:18 }}>{n.i}</span><strong>{n.l}</strong><span style={{ color:T.muted }}>{n.s}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CONTENT PAGE ─────────────────────────────────────────────────────────────
function ContentPage({ content, onAdd }) {
  const [filter, setFilter] = useState("All");
  const types = ["All","Blog","Email","Video","Podcast","Social"];
  const filtered = filter === "All" ? content : content.filter(c => c.type === filter);
  return (
    <div className="fade">
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
        <div className="tabs">
          {types.map(t => <button key={t} className={`tab${filter===t?" on":""}`} onClick={() => setFilter(t)}>{t}</button>)}
        </div>
        <button className="btn btn-a" onClick={onAdd}>＋ New Content</button>
      </div>
      <div className="card">
        <div className="card-title">Content Library <span className="card-sub">{filtered.length} items</span></div>
        {filtered.length === 0 && <div style={{ color:T.muted, fontSize:13, textAlign:"center", padding:"32px 0" }}>No content yet. Add some! ✨</div>}
        {filtered.map(item => (
          <div className="ci" key={item.id}>
            <div className="ci-ico" style={{ background: typeBg(item.type), fontSize:18 }}>{item.icon}</div>
            <div style={{ flex:1 }}>
              <div className="ci-title">{item.title}</div>
              <div className="ci-info">{item.info}</div>
            </div>
            <StatusBadge s={item.status} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── CALENDAR PAGE ────────────────────────────────────────────────────────────
function CalendarPage({ content, onAdd }) {
  const [sel, setSel] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const today = 2;
  const dotColors = [T.accent, T.teal, T.purple, T.gold];
  const byDay = {};
  content.forEach(c => { if (c.date) { byDay[c.date] = byDay[c.date] || []; byDay[c.date].push(c); } });

  return (
    <div className="fade">
      <div style={{ display:"flex", gap:16, marginBottom:16 }}>
        {[{color:T.accent,label:"Blog"},{color:T.teal,label:"Email"},{color:T.purple,label:"Video/Podcast"},{color:T.gold,label:"Social"}].map(({color,label}) => (
          <div key={label} style={{ display:"flex", alignItems:"center", gap:5, fontSize:11, color:T.muted }}>
            <div style={{ width:7, height:7, borderRadius:"50%", background:color }} />{label}
          </div>
        ))}
        <button className="btn btn-a" style={{ marginLeft:"auto" }} onClick={() => { setSel(null); setShowModal(true); }}>＋ Schedule Content</button>
      </div>
      <div className="card" style={{ marginBottom:16 }}>
        <div className="card-title">April 2025</div>
        <div className="cal-grid">
          {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d => <div key={d} className="cal-hdr">{d}</div>)}
          {days.map(d => (
            <div key={d}
              className={`cal-day${byDay[d]?" has":""}${d===today?" today":""}${sel===d?" sel":""}`}
              onClick={() => setSel(sel===d ? null : d)}
            >
              <span>{d}</span>
              {byDay[d] && <div className="cal-dot" style={{ background: dotColors[d % 4] }} />}
              {byDay[d] && <span className="cal-count">{byDay[d].length}</span>}
            </div>
          ))}
        </div>
      </div>
      {sel && byDay[sel] && (
        <div className="card fade">
          <div className="card-title">April {sel} <span className="card-sub">{byDay[sel].length} item{byDay[sel].length>1?"s":""}</span></div>
          {byDay[sel].map(item => (
            <div className="ci" key={item.id}>
              <div className="ci-ico" style={{ background: typeBg(item.type) }}>{item.icon}</div>
              <div style={{ flex:1 }}><div className="ci-title">{item.title}</div><div className="ci-info">{item.info}</div></div>
              <StatusBadge s={item.status} />
            </div>
          ))}
        </div>
      )}
      {sel && !byDay[sel] && (
        <div className="card fade" style={{ textAlign:"center", padding:"28px 20px", color:T.muted }}>
          <div style={{ fontSize:28, marginBottom:8 }}>📅</div>
          <div>No content scheduled for April {sel}</div>
          <button className="btn btn-a" style={{ marginTop:14 }} onClick={() => setShowModal(true)}>＋ Add Content</button>
        </div>
      )}
      {showModal && <AddContentModal onClose={() => setShowModal(false)} onSave={item => { onAdd({...item, date: sel || today}); setShowModal(false); }} prefillDate={sel} />}
    </div>
  );
}

// ─── ADD CONTENT MODAL ────────────────────────────────────────────────────────
function AddContentModal({ onClose, onSave, prefillDate }) {
  const [form, setForm] = useState({ title:"", type:"Blog", status:"draft", date: prefillDate || "" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const save = () => {
    if (!form.title.trim()) return;
    onSave({ ...form, icon: typeIcon(form.type), info: `Apr ${form.date||"?"} · ${form.type}`, id: Date.now() });
  };
  return (
    <div className="modal-bg" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-title">New Content <span style={{ cursor:"pointer", fontSize:20, color:T.muted }} onClick={onClose}>×</span></div>
        <label className="input-label">Title</label>
        <input className="input" placeholder="e.g. 10 SEO Tips for 2025" value={form.title} onChange={e => set("title", e.target.value)} />
        <label className="input-label">Type</label>
        <select className="input" value={form.type} onChange={e => set("type", e.target.value)}>
          {["Blog","Email","Video","Podcast","Social"].map(t => <option key={t}>{t}</option>)}
        </select>
        <label className="input-label">Status</label>
        <select className="input" value={form.status} onChange={e => set("status", e.target.value)}>
          {["draft","review","live","sched"].map(s => <option key={s}>{s}</option>)}
        </select>
        <label className="input-label">Date (April)</label>
        <input className="input" type="number" min={1} max={30} placeholder="e.g. 15" value={form.date} onChange={e => set("date", +e.target.value)} />
        <div style={{ display:"flex", gap:10, marginTop:8 }}>
          <button className="btn btn-g" style={{ flex:1 }} onClick={onClose}>Cancel</button>
          <button className="btn btn-a" style={{ flex:1 }} onClick={save}>Save Content</button>
        </div>
      </div>
    </div>
  );
}

// ─── AI GENERATOR ─────────────────────────────────────────────────────────────
function AIGenerator() {
  const [type, setType] = useState("Blog Post");
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Professional");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    if (!topic.trim()) return;
    setLoading(true); setOutput("");
    const prompt = `You are a professional content marketing expert. Write a compelling ${type} about: "${topic}".
Tone: ${tone}. 
Requirements:
- For Blog Post: write a title, intro paragraph, 3 key sections with headers, and conclusion (around 300 words)
- For Email Newsletter: write subject line, preview text, greeting, body with 2-3 sections, CTA, sign-off
- For Social Post: write 3 platform variants (LinkedIn, Twitter/X, Instagram) with hashtags
- For Video Script: write hook, intro, 3 main points, outro with CTA
- For Podcast Outline: write episode title, description, timestamps, talking points
- For Product Description: write headline, benefits list, features, CTA

Make it engaging, specific, and actionable. Format clearly.`;
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:1000,
          messages:[{ role:"user", content: prompt }]
        })
      });
      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("") || "Error generating content.";
      setOutput(text);
    } catch (e) {
      setOutput("Error: Could not connect to AI. Please try again.");
    }
    setLoading(false);
  };

  const copy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); });
  };

  return (
    <div className="fade">
      <div className="card" style={{ marginBottom:16 }}>
        <div className="card-title">Content Type</div>
        <div className="type-pills">
          {CONTENT_TYPES.map(t => (
            <div key={t} className={`type-pill${type===t?" on":""}`} onClick={() => setType(t)}>{t}</div>
          ))}
        </div>
        <label className="input-label">Topic / Keyword</label>
        <input className="input" placeholder={`e.g. "email marketing tips for SaaS startups"`} value={topic} onChange={e => setTopic(e.target.value)}
          onKeyDown={e => e.key === "Enter" && generate()} />
        <label className="input-label">Tone</label>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:16 }}>
          {["Professional","Casual","Witty","Authoritative","Friendly"].map(t => (
            <div key={t} className={`type-pill${tone===t?" on":""}`} style={{ fontSize:11 }} onClick={() => setTone(t)}>{t}</div>
          ))}
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <button className="btn btn-a" style={{ flex:1 }} onClick={generate} disabled={loading || !topic.trim()}>
            {loading ? <><span className="spinner" />Generating…</> : "✦ Generate with AI"}
          </button>
          {output && <button className="btn btn-g" onClick={copy}>{copied ? "✓ Copied!" : "⎘ Copy"}</button>}
        </div>
      </div>
      {(loading || output) && (
        <div className="card fade">
          <div className="card-title">Generated {type} <span className="card-sub">{type} · {tone}</span></div>
          <div className={`ai-output${loading?" loading":""}`}>
            {loading ? <><span className="spinner" style={{ marginRight:10 }} />Writing your content…</> : output}
          </div>
        </div>
      )}
      {!loading && !output && (
        <div className="card" style={{ textAlign:"center", padding:"40px 20px", color:T.muted }}>
          <div style={{ fontSize:36, marginBottom:10 }}>✦</div>
          <div style={{ fontSize:14, fontWeight:500, color:T.text, marginBottom:6 }}>AI Content Generator</div>
          <div style={{ fontSize:12 }}>Pick a content type, enter your topic, and click Generate.</div>
        </div>
      )}
    </div>
  );
}

// ─── ANALYTICS PAGE ───────────────────────────────────────────────────────────
function Analytics() {
  const months = ["Jan","Feb","Mar","Apr","May","Jun"];
  const traffic = [18400, 22100, 27800, 31200, 38900, 48200];
  const subscribers = [8200, 9100, 9800, 10400, 11200, 12100];
  const [chartTab, setChartTab] = useState("Traffic");
  return (
    <div className="fade">
      <div className="metric-row">
        {[
          { val:"48.2K", lbl:"Monthly Visitors",  color:T.accent  },
          { val:"12.1K", lbl:"Email Subscribers", color:T.teal   },
          { val:"34%",   lbl:"Email Open Rate",   color:T.purple  },
          { val:"3.7%",  lbl:"Conversion Rate",   color:T.gold    },
        ].map(m => (
          <div className="metric" key={m.lbl}>
            <div className="metric-val" style={{ color:m.color }}>{m.val}</div>
            <div className="metric-lbl">{m.lbl}</div>
          </div>
        ))}
      </div>
      <div className="card" style={{ marginBottom:16 }}>
        <div className="card-title">
          Growth Over Time
          <div className="tabs" style={{ margin:0 }}>
            {["Traffic","Subscribers"].map(t => <button key={t} className={`tab${chartTab===t?" on":""}`} onClick={() => setChartTab(t)}>{t}</button>)}
          </div>
        </div>
        {chartTab === "Traffic"
          ? <LineChart data={traffic}      labels={months} color={T.accent}  />
          : <LineChart data={subscribers}  labels={months} color={T.teal}    />}
      </div>
      <div className="g2">
        <div className="card">
          <div className="card-title">Content by Type</div>
          <BarChart data={[28,18,14,9,12]} labels={["Blog","Email","Social","Video","Podcast"]} color={T.purple} />
        </div>
        <div className="card">
          <div className="card-title">Traffic by Channel</div>
          <BarChart data={[48, 22, 15, 9, 6]} labels={["Organic","Email","Social","Paid","Direct"]} color={T.teal} />
        </div>
      </div>
      <div className="card" style={{ marginTop:16 }}>
        <div className="card-title">Top Performing Content</div>
        {[
          { title:"10 SEO Trends for 2025",        views:"12,400", ctr:"4.8%", type:"Blog"  },
          { title:"Beginner's Guide: Email Marketing",views:"8,200", ctr:"3.2%", type:"Blog"  },
          { title:"April Newsletter",              views:"11,100", ctr:"34%",  type:"Email" },
          { title:"Content Strategy Video",        views:"6,800",  ctr:"5.1%", type:"Video" },
        ].map(item => (
          <div className="ci" key={item.title}>
            <div className="ci-ico" style={{ background: typeBg(item.type) }}>{typeIcon(item.type)}</div>
            <div style={{ flex:1 }}><div className="ci-title">{item.title}</div><div className="ci-info">{item.type}</div></div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:12, fontWeight:600, color:T.text }}>{item.views} views</div>
              <div style={{ fontSize:10, color:T.teal }}>{item.ctr} CTR</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── CHANNELS PAGE ────────────────────────────────────────────────────────────
function ChannelsPage() {
  return (
    <div className="fade">
      <div className="g2">
        {channels.map(ch => (
          <div className="card" key={ch.label} style={{ display:"flex", flexDirection:"column", gap:14 }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div className="ch-ico" style={{ background:ch.color+"20", width:44, height:44, fontSize:20 }}>{ch.icon}</div>
              <div>
                <div style={{ fontWeight:700, fontSize:15 }}>{ch.label}</div>
                <div style={{ fontSize:11, color:T.muted }}>{ch.val}</div>
              </div>
              <div style={{ marginLeft:"auto", fontSize:20, fontWeight:800, color:ch.color, fontFamily:"Syne" }}>{ch.pct}%</div>
            </div>
            <div style={{ height:6, background:T.surface, borderRadius:3, overflow:"hidden" }}>
              <div style={{ width:`${ch.pct}%`, height:"100%", background:ch.color, borderRadius:3 }} />
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <button className="btn btn-g" style={{ flex:1, fontSize:11 }}>View Posts</button>
              <button className="btn btn-g" style={{ flex:1, fontSize:11 }}>Analytics</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SETTINGS PAGE ────────────────────────────────────────────────────────────
function Settings() {
  const [name, setName] = useState("Jane Doe");
  const [brand, setBrand] = useState("ContentHub");
  const [email, setEmail] = useState("jane@yourbrand.com");
  const [notify, setNotify] = useState(false);
  const save = () => setNotify(true);
  return (
    <div className="fade">
      <div className="card" style={{ maxWidth:520 }}>
        <div className="card-title">Profile Settings</div>
        <label className="input-label">Your Name</label>
        <input className="input" value={name} onChange={e => setName(e.target.value)} />
        <label className="input-label">Brand Name</label>
        <input className="input" value={brand} onChange={e => setBrand(e.target.value)} />
        <label className="input-label">Email</label>
        <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} />
        <div className="divider" />
        <div className="card-title">Preferences</div>
        <label className="input-label">Default Content Type</label>
        <select className="input"><option>Blog Post</option><option>Email Newsletter</option><option>Social Post</option></select>
        <label className="input-label">Primary Channel</label>
        <select className="input"><option>Blog / SEO</option><option>Email</option><option>Social</option></select>
        <button className="btn btn-a" style={{ marginTop:4 }} onClick={save}>Save Settings</button>
      </div>
      {notify && <Notify msg="Settings saved!" onDone={() => setNotify(false)} />}
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
const NAV = [
  { ico:"⬡", label:"Dashboard",  page:"Dashboard" },
  { ico:"✦", label:"Content",    page:"Content"   },
  { ico:"◫", label:"Calendar",   page:"Calendar"  },
  { ico:"◈", label:"Channels",   page:"Channels"  },
  { ico:"◬", label:"Analytics",  page:"Analytics" },
  { ico:"🤖", label:"AI Generator",page:"AI"      },
  { ico:"⊙", label:"Settings",   page:"Settings"  },
];

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const [content, setContent] = useState(initContent);
  const [showAdd, setShowAdd] = useState(false);
  const [notify, setNotify] = useState("");

  const addContent = item => {
    setContent(c => [...c, item]);
    setNotify("Content added!");
    setTimeout(() => setNotify(""), 2200);
  };

  const subtitles = {
    Dashboard:"Your content marketing overview",
    Content:"Manage your content library",
    Calendar:"Plan your publishing schedule",
    Channels:"Distribution channel performance",
    Analytics:"Track growth and performance",
    AI:"Generate content with AI",
    Settings:"Preferences and configuration",
  };

  return (
    <>
      <style>{CSS}</style>
      <div className="hub">
        <aside className="sb">
          <div className="sb-logo"><div className="sb-dot" />ContentHub</div>
          <nav className="sb-nav">
            <div className="sb-section">Navigation</div>
            {NAV.map(n => (
              <div key={n.page} className={`sb-item${page===n.page?" on":""}`} onClick={() => setPage(n.page)}>
                <span className="ico">{n.ico}</span>{n.label}
              </div>
            ))}
          </nav>
          <div className="sb-foot">
            <div className="avatar">JD</div>
            <div><div className="uname">Jane Doe</div><div className="urole">Content Strategist</div></div>
          </div>
        </aside>

        <main className="main">
          <div className="ph">
            <div>
              <div className="ptitle">{page === "AI" ? "AI Generator" : page}</div>
              <div className="psub">{subtitles[page]}</div>
            </div>
            {(page === "Dashboard" || page === "Content") && (
              <button className="btn btn-a" onClick={() => setShowAdd(true)}>＋ New Content</button>
            )}
          </div>

          {page === "Dashboard"  && <Dashboard content={content} />}
          {page === "Content"    && <ContentPage content={content} onAdd={() => setShowAdd(true)} />}
          {page === "Calendar"   && <CalendarPage content={content} onAdd={addContent} />}
          {page === "Channels"   && <ChannelsPage />}
          {page === "Analytics"  && <Analytics />}
          {page === "AI"         && <AIGenerator />}
          {page === "Settings"   && <Settings />}
        </main>
      </div>

      {showAdd && (
        <AddContentModal
          onClose={() => setShowAdd(false)}
          onSave={item => { addContent(item); setShowAdd(false); }}
        />
      )}
      {notify && <Notify msg={notify} onDone={() => setNotify("")} />}
    </>
  );
}
